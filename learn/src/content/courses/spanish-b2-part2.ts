import type { Bi, Lesson, Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/* Spanish — B2, for Mongolian speakers. Modules 6–10. DRAFT, unpublished until reviewed by a Spanish teacher. */

const mod = (number: number, slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number, title, summary, lessons });
/** A Spanish answer option, the same in both platform languages. */
const s = (x: string): Bi => bi(x, x);

/* ───────────── Module 6 — Media and opinion ───────────── */

const prensa = lesson(
  "b2x-medios-y-prensa",
  bi("The media: news, press and opinion", "Хэвлэл мэдээлэл: мэдээ, хэвлэл, байр суурь"),
  bi("Vocabulary of the media and how to give an opinion with the right mood.", "Хэвлэл мэдээллийн үгсийн сан ба байр сууриа зөв замаар илэрхийлэх нь."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Talking about the media", "Хэвлэл мэдээллийн тухай ярих нь"),
        bi(
          "At B2 you must describe the news, not only read it. Key words: la noticia (news item), el titular (headline), el reportaje (feature), la rueda de prensa (press conference), el periodista (journalist), la fuente (source), la censura (censorship), la desinformación (misinformation), el bulo (fake rumour), la audiencia (audience).\n\nUseful verbs: informar de/sobre, publicar, difundir (to spread), desmentir (to deny, debunk), contrastar (to verify), suscribirse a, retransmitir (to broadcast).\n\nEl periódico informó de la dimisión del ministro. / La televisión retransmitió el partido en directo.",
          "B2 түвшинд мэдээг зөвхөн унших биш, тайлбарлаж чаддаг байх ёстой. Үндсэн үгс: la noticia (мэдээ), el titular (гарчиг), el reportaje (сурвалжлага), la rueda de prensa (хэвлэлийн бага хурал), el periodista (сэтгүүлч), la fuente (эх сурвалж), la censura (цензур), la desinformación (худал мэдээлэл), el bulo (тархсан хуурамч цуурхал), la audiencia (үзэгчид).\n\nХэрэгтэй үйл үгс: informar de/sobre (мэдээлэх), publicar (нийтлэх), difundir (тараах), desmentir (няцаах), contrastar (баталгаажуулах), suscribirse a (захиалагч болох), retransmitir (шууд дамжуулах).\n\nEl periódico informó de la dimisión del ministro (Сонин сайдын огцролын тухай мэдээлсэн). La televisión retransmitió el partido en directo (Телевиз тэмцээнийг шууд дамжуулсан).",
        ),
      ),
      text(
        bi("Opinion: indicative or subjunctive?", "Байр суурь: илэрхий уу, субъюнктив уу?"),
        bi(
          "Affirmative opinion verbs take the indicative: creo que, pienso que, me parece que, está claro que. Negative opinion takes the subjunctive: no creo que, no me parece que, no es verdad que, dudo que.\n\nCreo que la prensa dice la verdad. / No creo que la prensa diga siempre la verdad.\n\nQuestions can go either way: ¿Crees que los periódicos son objetivos? (neutral) / ¿Crees que sean objetivos? (you doubt it, rare). Impersonal expressions of evidence (es evidente que, es cierto que) use the indicative; es posible que, es una lástima que, es increíble que use the subjunctive.",
          "Батлах байр суурийн үйл үг илэрхий (indicativo) хэлбэр авна: creo que, pienso que, me parece que, está claro que. Үгүйсгэсэн байр суурь subjuntivo авна: no creo que, no me parece que, no es verdad que, dudo que.\n\nCreo que la prensa dice la verdad (Хэвлэл үнэнийг хэлдэг гэж боддог). No creo que la prensa diga siempre la verdad (Хэвлэл үргэлж үнэнийг хэлдэг гэж би бодохгүй байна).\n\nАсуулт хоёр хэлбэртэй байж болно: ¿Crees que los periódicos son objetivos? (төвийг сахисан асуулт). Нотолгоог илэрхийлэх хэллэг (es evidente que, es cierto que) indicativo авна; es posible que, es una lástima que, es increíble que нь subjuntivo авна.",
        ),
      ),
      note(bi("Dudar que + subjunctive, but no dudar que + indicative: No dudo que es verdad.", "Dudar que + subjuntivo, харин no dudar que + indicativo: No dudo que es verdad (Үнэн гэдэгт эргэлзэхгүй байна).")),
    ],
    vocabulary: [
      w("el titular", "эль титулар", "headline", "гарчиг"),
      w("el reportaje", "эль рэпортахэ", "feature report", "сурвалжлага"),
      w("la rueda de prensa", "ла руэда дэ прэнса", "press conference", "хэвлэлийн бага хурал"),
      w("la fuente", "ла фуэнтэ", "source", "эх сурвалж"),
      w("el bulo", "эль були", "fake rumour", "худал цуурхал"),
      w("desmentir", "дэсмэнтир", "to deny, debunk", "няцаах"),
      w("difundir", "дифундир", "to spread, broadcast", "тараах"),
      w("contrastar", "контрастар", "to verify (a source)", "баталгаажуулах"),
      w("la audiencia", "ла аудиэнсиа", "audience", "үзэгчид, чагнагчид"),
    ],
    examples: [
      ex("El gobierno desmintió la noticia en una rueda de prensa.", "эль гобиэрно дэсминтио ла ноутисия эн уна руэда дэ прэнса", "Засгийн газар мэдээг хэвлэлийн бага хурал дээр няцаасан."),
      ex("No creo que todas las fuentes sean fiables.", "но крэо кэ тодас лас фуэнтэс сэан фиаблэс", "Бүх эх сурвалж найдвартай гэдэгт би итгэхгүй байна."),
      ex("Está claro que los bulos se difunden muy rápido.", "эста кларо кэ лос булос сэ дифундэн муй рапидо", "Хуурамч цуурхал маш хурдан тархдаг нь тодорхой."),
      ex("Es una lástima que haya tanta desinformación.", "эс уна ластима кэ айа танта дэсинформасион", "Ийм их худал мэдээлэл байгаа нь харамсалтай."),
    ],
    quiz: quiz([
      q("q1", s("No creo que este periodista ___ la verdad."), [s("dice"), s("diga"), s("dirá")], 1, bi("Negative opinion + subjunctive.", "Үгүйсгэсэн байр суурь + subjuntivo.")),
      q("q2", s("Está claro que la noticia ___ falsa."), [s("sea"), s("fuera"), s("es")], 2, bi("Evidence expressions take the indicative.", "Нотолгооны хэллэг indicativo авна.")),
      q("q3", bi("“Desmentir” means…", "“Desmentir” гэдэг нь…"), [bi("to publish", "нийтлэх"), bi("to deny or debunk", "няцаах"), bi("to subscribe", "захиалагч болох")], 1),
      q("q4", s("No dudo que ___ razón."), [s("tienes"), s("tengas"), s("tuvieras")], 0, bi("No dudar que takes the indicative.", "No dudar que нь indicativo авна.")),
    ]),
  },
);

const indirectoCompleto = lesson(
  "b2x-estilo-indirecto-completo",
  bi("Reported speech: the full tense table", "Шууд бус яриа: цагийн бүрэн хүснэгт"),
  bi("Every tense shift, plus subjunctive, pronouns and time words.", "Бүх цагийн шилжилт, субъюнктив, төлөөний үг ба цагийн үгс."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("Tense shifts when the reporting verb is past", "Дамжуулагч үйл үг өнгөрсөн үед цаг хэрхэн шилжих"),
        bi(
          "With dijo que, explicó que, afirmó que the verbs shift back:\n\npresente → imperfecto: “Vivo en Lima.” → Dijo que vivía en Lima.\npretérito perfecto → pluscuamperfecto: “He visto el reportaje.” → Dijo que había visto el reportaje.\npretérito indefinido → pluscuamperfecto (or stays indefinido): “Llegué tarde.” → Dijo que había llegado tarde.\nfuturo → condicional: “Publicaremos la lista.” → Dijo que publicarían la lista.\nfuturo perfecto → condicional compuesto: “Habré terminado.” → Dijo que habría terminado.\npresente de subjuntivo → imperfecto de subjuntivo: “Quiero que vengas.” → Dijo que quería que viniera.\n\nThese do not change: imperfecto, pluscuamperfecto, condicional, imperfecto de subjuntivo (they are already far from the present).",
          "Dijo que, explicó que, afirmó que гэх мэт өнгөрсөн цагийн үйл үгийн дараа үйл үгс нэг шатаар ухарна:\n\npresente → imperfecto: “Vivo en Lima.” → Dijo que vivía en Lima (Лимад амьдардаг гэж хэлсэн).\npretérito perfecto → pluscuamperfecto: “He visto el reportaje.” → Dijo que había visto el reportaje (Сурвалжлагыг үзсэн гэж хэлсэн).\nindefinido → pluscuamperfecto (эсвэл indefinido хэвээр): “Llegué tarde.” → Dijo que había llegado tarde (Хоцорч ирсэн гэж хэлсэн).\nfuturo → condicional: “Publicaremos la lista.” → Dijo que publicarían la lista (Жагсаалтыг нийтэлнэ гэж хэлсэн).\nfuturo perfecto → condicional compuesto: “Habré terminado.” → Dijo que habría terminado.\npresente de subjuntivo → imperfecto de subjuntivo: “Quiero que vengas.” → Dijo que quería que viniera (Чамайг ирээсэй гэж хүссэн гэсэн).\n\nДараахи цагууд өөрчлөгдөхгүй: imperfecto, pluscuamperfecto, condicional, imperfecto de subjuntivo (аль хэдийн одоогоос хол цагууд).",
        ),
      ),
      text(
        bi("Questions, commands and deixis", "Асуулт, тушаал, заагч үгс"),
        bi(
          "Questions: keep the question word, no question marks, si for yes/no. “¿Cuándo sales?” → Me preguntó cuándo salía. “¿Has leído el libro?” → Me preguntó si había leído el libro.\n\nCommands: imperative → que + imperfect subjunctive. “Entrega el informe.” → Me ordenó que entregara el informe. “No digas nada.” → Me pidió que no dijera nada.\n\nDeixis: hoy → ese día; mañana → al día siguiente; ayer → el día anterior / la víspera; esta semana → aquella semana; aquí → allí; este → ese/aquel; ahora → entonces. Pronouns follow the new speaker: “Te lo envío yo.” → Dijo que me lo enviaba él.",
          "Асуулт: асуух үгээ хэвээр үлдээнэ, асуултын тэмдэг тавихгүй, тийм/үгүй асуулт si-гээр. “¿Cuándo sales?” → Me preguntó cuándo salía (Хэзээ гарахыг минь асуусан). “¿Has leído el libro?” → Me preguntó si había leído el libro.\n\nТушаал: тушаах хэлбэр → que + imperfecto de subjuntivo. “Entrega el informe.” → Me ordenó que entregara el informe (Тайлангаа өгөхийг тушаасан). “No digas nada.” → Me pidió que no dijera nada.\n\nЗаагч үгс: hoy → ese día; mañana → al día siguiente; ayer → el día anterior / la víspera; esta semana → aquella semana; aquí → allí; este → ese/aquel; ahora → entonces. Төлөөний үг шинэ ярьж буй хүнийг дагана: “Te lo envío yo.” → Dijo que me lo enviaba él.",
        ),
      ),
      note(bi("If the reporting verb is present (dice que) or the fact is still true, no shift is needed.", "Дамжуулагч үйл үг одоо цагт (dice que) эсвэл баримт одоо ч үнэн бол цаг шилжүүлэх шаардлагагүй.")),
    ],
    vocabulary: [
      w("afirmar", "афирмар", "to state, claim", "батлан хэлэх"),
      w("explicar", "эксплисар", "to explain", "тайлбарлах"),
      w("ordenar que", "ордэнар кэ", "to order that", "тушаах"),
      w("la víspera", "ла биспэра", "the day before", "өмнөх өдөр"),
      w("aquel día", "акэль диа", "that day", "тэр өдөр"),
      w("entonces", "энтонсэс", "then", "тэр үед"),
      w("añadir", "аньядир", "to add", "нэмж хэлэх"),
      w("anunciar", "анунсиар", "to announce", "зарлах"),
    ],
    examples: [
      ex("La ministra anunció que publicarían los datos al día siguiente.", "ла министра анунсио кэ публикариан лос датос аль диа сигиэнтэ", "Сайд маргааш нь өгөгдлийг нийтэлнэ гэж зарласан."),
      ex("Me preguntó si había leído el reportaje.", "мэ прэгунто си абиа лэидо эль рэпортахэ", "Тэр надаас сурвалжлагыг уншсан эсэхийг асуусан."),
      ex("Nos pidió que no difundiéramos el vídeo.", "нос пидио кэ но дифундиэрамос эль бидэо", "Тэр бидэнд видеог бүү тарааж гэж гуйсан."),
      ex("Dijo que estaba cansada porque había trabajado toda la noche.", "дихо кэ эстаба кансада порко абиа трабахадо тода ла ночэ", "Тэр шөнөжин ажилласан тул ядарсан гэж хэлсэн."),
    ],
    quiz: quiz([
      q("q1", bi("“Mañana hablaré con él.” → Dijo que ___ con él al día siguiente.", "“Mañana hablaré con él.” → Dijo que ___ con él al día siguiente."), [s("hablará"), s("hablaría"), s("habló")], 1),
      q("q2", bi("“Cierra la ventana.” → Me pidió que ___ la ventana.", "“Cierra la ventana.” → Me pidió que ___ la ventana."), [s("cierro"), s("cerraba"), s("cerrara")], 2),
      q("q3", bi("“¿Dónde has estado?” → Preguntó dónde ___ .", "“¿Dónde has estado?” → Preguntó dónde ___ ."), [s("había estado"), s("ha estado"), s("estaba")], 0),
      q("q4", bi("Which word does NOT change when reporting in the past?", "Өнгөрсөн цагт дамжуулахад аль нь өөрчлөгдөхгүй вэ?"), [s("el futuro"), s("el pretérito perfecto"), s("el imperfecto")], 2),
    ]),
  },
);

const verbosComunicacion = lesson(
  "b2x-verbos-de-comunicacion",
  bi("Reporting verbs: aconsejar que, negar que…", "Дамжуулагч үйл үгс: aconsejar que, negar que…"),
  bi("Choose the right verb, and the right mood after it.", "Зөв үйл үгийг сонгож, дараа нь зөв хэлбэрийг хэрэглэх."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Verbs that need the subjunctive", "Subjuntivo шаарддаг үйл үгс"),
        bi(
          "Verbs of influence introduce a wish, advice or order, so que + subjunctive:\n\naconsejar que, recomendar que, sugerir que, pedir que, exigir que, prohibir que, permitir que, insistir en que, proponer que.\n\nMi jefa me aconsejó que hablara con el director. / Insistió en que firmáramos hoy.\n\nNegar is special: negar que + subjunctive (he denies the fact): Niega que haya mentido. But afirmar que, asegurar que, reconocer que, admitir que + indicative: Reconoció que había mentido.",
          "Нөлөөлөх үйл үгс хүсэл, зөвлөгөө, тушаалыг оруулдаг тул que + subjuntivo:\n\naconsejar que (зөвлөх), recomendar que, sugerir que (санал болгох), pedir que (гуйх), exigir que (шаардах), prohibir que (хориглох), permitir que (зөвшөөрөх), insistir en que (шаардан дэмжих), proponer que.\n\nMi jefa me aconsejó que hablara con el director (Дарга маань захирлтай ярь гэж зөвлөсөн). Insistió en que firmáramos hoy (Бид өнөөдөр гарын үсэг зурахыг шаардсан).\n\nNegar онцгой: negar que + subjuntivo (баримтыг үгүйсгэнэ): Niega que haya mentido (Тэр худал хэлснийг үгүйсгэж байна). Харин afirmar que, asegurar que, reconocer que, admitir que + indicativo: Reconoció que había mentido (Худал хэлснээ хүлээн зөвшөөрсөн).",
        ),
      ),
      text(
        bi("Verbs with a different structure", "Өөр бүтэцтэй үйл үгс"),
        bi(
          "Some verbs take a preposition or an infinitive instead of que:\n\nacusar a alguien de + infinitive: Lo acusaron de mentir.\nnegarse a + infinitive (to refuse): Se negó a contestar.\nprometer + infinitive or que: Prometió llegar pronto / Prometió que llegaría pronto.\nadvertir de/que: Nos advirtió del peligro / Nos advirtió que no entráramos.\nsugerir, aconsejar + infinitive with an indirect object: Me aconsejó dormir más.\n\nIf the subject is the same, an infinitive is natural. If it is different, use que + subjunctive.",
          "Зарим үйл үг que-ийн оронд угтвар үг эсвэл инфинитив авна:\n\nacusar a alguien de + инфинитив (буруутгах): Lo acusaron de mentir (Түүнийг худал хэлсэн гэж буруутгасан).\nnegarse a + инфинитив (татгалзах): Se negó a contestar (Хариулахаас татгалзсан).\nprometer + инфинитив эсвэл que: Prometió llegar pronto (Удахгүй ирнэ гэж амласан).\nadvertir de/que (анхааруулах): Nos advirtió del peligro.\naconsejar + шууд бус обьект + инфинитив: Me aconsejó dormir más (Илүү унт гэж зөвлөсөн).\n\nИжил субъект бол инфинитив, өөр субъект бол que + subjuntivo.",
        ),
      ),
    ],
    vocabulary: [
      w("aconsejar", "аконсэхар", "to advise", "зөвлөх"),
      w("negar", "нэгар", "to deny", "үгүйсгэх"),
      w("negarse a", "нэгарсэ а", "to refuse to", "татгалзах"),
      w("exigir", "эксихир", "to demand", "шаардах"),
      w("sugerir", "сухэрир", "to suggest", "санал болгох"),
      w("advertir", "адбэртир", "to warn", "анхааруулах"),
      w("reconocer", "рэконосэр", "to admit, acknowledge", "хүлээн зөвшөөрөх"),
      w("acusar de", "акусар дэ", "to accuse of", "…гэж буруутгах"),
      w("insistir en", "иниситир эн", "to insist on", "шаардах, зүтгэх"),
    ],
    examples: [
      ex("El médico me aconsejó que descansara.", "эль мэдико мэ аконсэхо кэ дэскансара", "Эмч надад амрах хэрэгтэй гэж зөвлөсөн."),
      ex("El político negó que hubiera recibido dinero.", "эль политико нэго кэ убиэра рэсибидо динэро", "Улс төрч мөнгө авсан гэдгийг үгүйсгэсэн."),
      ex("Reconoció que se había equivocado.", "рэконосио кэ сэ абиа экибокадо", "Тэр алдсанаа хүлээн зөвшөөрсөн."),
      ex("Se negó a dar su nombre.", "сэ нэго а дар су номбрэ", "Тэр нэрээ хэлэхээс татгалзсан."),
    ],
    quiz: quiz([
      q("q1", s("Mi profesor me sugirió que ___ más libros."), [s("leo"), s("leyera"), s("leer")], 1),
      q("q2", s("Niega que ___ responsable."), [s("sea"), s("es"), s("era")], 0, bi("Negar que + subjunctive.", "Negar que + subjuntivo.")),
      q("q3", s("Admitió que ___ un error."), [s("cometiera"), s("había cometido"), s("cometa")], 1, bi("Admitir que + indicative.", "Admitir que + indicativo.")),
      q("q4", bi("“Se negó a hablar” means…", "“Se negó a hablar” гэдэг нь…"), [bi("He refused to speak", "Тэр ярихаас татгалзсан"), bi("He denied speaking", "Тэр ярьснаа үгүйсгэсэн"), bi("He insisted on speaking", "Тэр ярихыг шаардсан")], 0),
    ]),
  },
);

const debate = lesson(
  "b2x-debate-y-opinion",
  bi("Debate: arguing, agreeing and disagreeing", "Мэтгэлцээн: нотлох, зөвшөөрөх, эсэргүүцэх"),
  bi("Structure a spoken argument with the right phrases.", "Амаар үгээ зөв хэллэгээр бүтэцлэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Phrases for a debate", "Мэтгэлцээний хэллэгүүд"),
        bi(
          "Opening: Desde mi punto de vista…, En mi opinión…, Personalmente creo que…\nAgreeing: Estoy totalmente de acuerdo, Tienes toda la razón, Eso es cierto.\nPartly agreeing: Hasta cierto punto sí, pero…, Tienes razón en parte, aunque…\nDisagreeing: No estoy de acuerdo, Me parece que te equivocas, No lo veo así.\nAdding: Además, Por otro lado, Asimismo.\nGiving examples: Por ejemplo, Es el caso de…\nClosing: En conclusión, En resumen, Para terminar.\n\nTaking the floor: ¿Puedo decir algo?, Perdona que te interrumpa, pero…, Déjame terminar.",
          "Эхлэх: Desde mi punto de vista… (миний үүднээс), En mi opinión… (миний бодлоор), Personalmente creo que… (би хувьдаа …гэж боддог).\nЗөвшөөрөх: Estoy totalmente de acuerdo (бүрэн санал нэг), Tienes toda la razón (чиний зөв), Eso es cierto (үнэн).\nХэсэгчлэн зөвшөөрөх: Hasta cierto punto sí, pero… (тодорхой хэмжээгээр тийм, гэхдээ), Tienes razón en parte, aunque…\nЭсэргүүцэх: No estoy de acuerdo (санал нийлэхгүй), Me parece que te equivocas (чи андуурч байна гэж бодож байна), No lo veo así (би тэгж харахгүй байна).\nНэмэх: Además, Por otro lado (нөгөө талаас), Asimismo.\nЖишээ өгөх: Por ejemplo, Es el caso de…\nДуусгах: En conclusión, En resumen, Para terminar.\n\nЭрх авах: ¿Puedo decir algo? (нэг зүйл хэлж болох уу?), Perdona que te interrumpa, pero… (таслахад уучлаарай), Déjame terminar (дуусгаж өгөөч).",
        ),
      ),
      text(
        bi("Softening and strengthening", "Зөөлрүүлэх ба хүчитгэх"),
        bi(
          "Soften a disagreement with the conditional or a hedge: Yo diría que no es tan sencillo. Quizá no sea del todo así. Podría ser, pero…\n\nStrengthen with: Sin duda…, Es evidente que…, No cabe duda de que… (indicative). After quizá(s), tal vez, a lo mejor: quizá/tal vez + subjunctive (doubt) or indicative (more certain); a lo mejor always indicative.",
          "Санал зөрөлдөөнийг conditional эсвэл зөөлрүүлэгч үгээр зөөлрүүл: Yo diría que no es tan sencillo (би тийм амар биш гэж хэлэх байсан). Quizá no sea del todo así (тэгж бүр ч биш байх). Podría ser, pero… (болох л юм, гэхдээ).\n\nХүчитгэх: Sin duda… (эргэлзээгүй), Es evidente que… (илт), No cabe duda de que… (эргэлзэх зүйлгүй) — indicativo. Quizá(s), tal vez-ийн дараа: subjuntivo (эргэлзээтэй) эсвэл indicativo (илүү итгэлтэй); a lo mejor үргэлж indicativo.",
        ),
      ),
    ],
    vocabulary: [
      w("estar de acuerdo", "эстар дэ акуэрдо", "to agree", "санал нэг байх"),
      w("tener razón", "тэнэр расон", "to be right", "зөв байх"),
      w("equivocarse", "экибокарсэ", "to be mistaken", "андуурах"),
      w("el argumento", "эль аргумэнто", "argument", "аргумент"),
      w("a favor / en contra", "а фабор / эн контра", "for / against", "талд / эсрэг"),
      w("por otro lado", "пор отро ладо", "on the other hand", "нөгөө талаас"),
      w("sin duda", "син дуда", "without doubt", "эргэлзээгүй"),
      w("a lo mejor", "а ло мэхор", "maybe", "магадгүй"),
      w("interrumpir", "интэррумпир", "to interrupt", "таслах"),
    ],
    examples: [
      ex("Desde mi punto de vista, la educación es lo más importante.", "дэсдэ ми пунто дэ биста, ла эдукасион эс ло мас импортантэ", "Миний бодлоор боловсрол бол хамгийн чухал зүйл."),
      ex("Tienes razón en parte, aunque yo lo veo de otra manera.", "тиэнэс расон эн партэ, аункэ йо ло бэо дэ отра манэра", "Чиний зарим талаар зөв, гэхдээ би өөрөөр харж байна."),
      ex("Quizá no sea tan fácil como parece.", "киса но сэа тан фасиль комо парэсэ", "Харагдаж байгаа шигээ амар биш байж магадгүй."),
      ex("No cabe duda de que internet ha cambiado el periodismo.", "но кабэ дуда дэ кэ интэрнэт а камбиадо эль пэриодисмо", "Интернет сэтгүүл зүйг өөрчилсөн нь эргэлзээгүй."),
    ],
    quiz: quiz([
      q("q1", s("A lo mejor ___ razón."), [s("tengas"), s("tienes"), s("tuvieras")], 1, bi("A lo mejor always takes the indicative.", "A lo mejor үргэлж indicativo авна.")),
      q("q2", bi("Which phrase softens a disagreement?", "Аль хэллэг санал зөрөлдөөнийг зөөлрүүлж байна вэ?"), [s("Eso es falso."), s("Yo diría que no es tan sencillo."), s("Estás equivocado.")], 1),
      q("q3", bi("“Estar a favor” is the opposite of…", "“Estar a favor”-ын эсрэг утга нь…"), [s("estar de acuerdo"), s("tener razón"), s("estar en contra")], 2),
      q("q4", s("No cabe duda de que la tecnología ___ la vida."), [s("cambie"), s("ha cambiado"), s("cambiara")], 1),
    ]),
  },
);

const radio = lesson(
  "b2x-dialogo-programa-de-radio",
  bi("Dialogue: a radio debate on social media", "Яриа: сошиал сүлжээний тухай радио мэтгэлцээн"),
  bi("A presenter, a journalist and a teacher argue and report what others said.", "Хөтлөгч, сэтгүүлч, багш гурав мэтгэж, бусдын хэлснийг дамжуулна."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Presentadora: Buenas tardes. Hoy debatimos si las redes sociales informan o desinforman. Con nosotros, la periodista Lucía Rojas y el profesor Andrés Vega.\nLucía: Gracias. Yo creo que las redes han democratizado la información. Ayer mismo, un vecino contó que había grabado el accidente y la noticia llegó antes que a la televisión.\nAndrés: Hasta cierto punto sí, pero no creo que eso sea siempre positivo. Un estudio reciente afirmaba que la mayoría de los jóvenes no contrastaba las fuentes.\nLucía: Reconozco que hay muchos bulos. Sin embargo, mi periódico desmintió ayer tres rumores en pocas horas.\nAndrés: Me alegra que lo hagan, pero el bulo ya se había difundido. Mis alumnos me preguntaron si era cierto que habían cerrado el colegio.\nPresentadora: ¿Y qué les aconsejó usted?\nAndrés: Les recomendé que esperaran a un comunicado oficial antes de compartir nada.\nLucía: Estoy de acuerdo. Propongo que las plataformas etiqueten las noticias dudosas.\nPresentadora: Un tema para seguir debatiendo. Gracias a los dos.",
          "Presentadora: Buenas tardes. Hoy debatimos si las redes sociales informan o desinforman. Con nosotros, la periodista Lucía Rojas y el profesor Andrés Vega. (Оройн мэнд. Өнөөдөр сошиал сүлжээ мэдээлдэг үү, төөрөгдүүлдэг үү гэдгийг мэтгэнэ. Манайд сэтгүүлч Лусиа Рохас, багш Андрес Вега ирсэн байна.)\nLucía: Gracias. Yo creo que las redes han democratizado la información. Ayer mismo, un vecino contó que había grabado el accidente y la noticia llegó antes que a la televisión. (Баярлалаа. Сошиал сүлжээ мэдээллийг ардчилсан гэж би үздэг. Өчигдөр нэг хөрш осолыг бичсэн гэж ярьсан бөгөөд мэдээ телевизээс түрүүлж гарсан.)\nAndrés: Hasta cierto punto sí, pero no creo que eso sea siempre positivo. Un estudio reciente afirmaba que la mayoría de los jóvenes no contrastaba las fuentes. (Тодорхой хэмжээгээр тийм, гэхдээ энэ үргэлж сайн гэж бодохгүй байна. Саяхны судалгаанд залуучуудын дийлэнх нь эх сурвалжийг шалгадаггүй гэж дурдсан.)\nLucía: Reconozco que hay muchos bulos. Sin embargo, mi periódico desmintió ayer tres rumores en pocas horas. (Хуурамч цуурхал их байгааг хүлээн зөвшөөрнө. Гэхдээ манай сонин өчигдөр хэдхэн цагт гурван цуурхлыг няцаасан.)\nAndrés: Me alegra que lo hagan, pero el bulo ya se había difundido. Mis alumnos me preguntaron si era cierto que habían cerrado el colegio. (Тэгж байгаад баяртай байна, гэхдээ цуурхал аль хэдийн тархсан байсан. Сурагчид маань сургууль хаагдсан нь үнэн үү гэж асуусан.)\nPresentadora: ¿Y qué les aconsejó usted? (Та тэдэнд юу гэж зөвлөсөн бэ?)\nAndrés: Les recomendé que esperaran a un comunicado oficial antes de compartir nada. (Юуг ч хуваалцахаас өмнө албан ёсны мэдэгдлийг хүлээ гэж зөвлөсөн.)\nLucía: Estoy de acuerdo. Propongo que las plataformas etiqueten las noticias dudosas. (Санал нэг. Платформууд эргэлзээтэй мэдээг тэмдэглэхийг санал болгоно.)\nPresentadora: Un tema para seguir debatiendo. Gracias a los dos. (Үргэлжлүүлэн мэтгэх сэдэв. Хоёуланд тань баярлалаа.)",
        ),
      ),
    ],
    vocabulary: [
      w("democratizar", "дэмократисар", "to democratize", "ардчилах"),
      w("grabar", "грабар", "to record", "бичих, хальслах"),
      w("el comunicado", "эль комуникадо", "official statement", "албан мэдэгдэл"),
      w("etiquetar", "этикэтар", "to label, tag", "шошгодох"),
      w("dudoso", "дудосо", "doubtful", "эргэлзээтэй"),
      w("compartir", "компартир", "to share", "хуваалцах"),
      w("el rumor", "эль румор", "rumour", "цуурхал"),
      w("sin embargo", "син эмбарго", "however", "гэсэн хэдий ч"),
    ],
    examples: [
      ex("Lucía contó que había grabado el accidente.", "лусиа конто кэ абиа грабадо эль аксидэнтэ", "Лусиа осолыг бичсэн гэж ярьсан."),
      ex("Andrés les recomendó que esperaran un comunicado.", "андрэс лэс рэкомэндо кэ эспэраран ун комуникадо", "Андрес тэдэнд албан мэдэгдэл хүлээхийг зөвлөсөн."),
      ex("Me preguntaron si habían cerrado el colegio.", "мэ прэгунтарон си абиан сэрадо эль колэхио", "Тэд надаас сургууль хаагдсан эсэхийг асуусан."),
      ex("Propone que se etiqueten las noticias dudosas.", "пропонэ кэ сэ этикэтэн лас нотисиас дудосас", "Тэр эргэлзээтэй мэдээг тэмдэглэхийг санал болгож байна."),
    ],
    quiz: quiz([
      q("q1", bi("What did Andrés recommend his students do?", "Андрес сурагчиддаа юу хийхийг зөвлөсөн бэ?"), [bi("Share the news quickly", "Мэдээг хурдан хуваалцах"), bi("Wait for an official statement", "Албан мэдэгдлийг хүлээх"), bi("Close their accounts", "Бүртгэлээ хаах")], 1),
      q("q2", bi("Why does the journalist say “sin embargo”?", "Сэтгүүлч яагаад “sin embargo” гэж хэлсэн бэ?"), [bi("To contrast: there are bulos, but her paper debunks them", "Эсэргүүцэх: цуурхал байгаа ч сонин нь няцаадаг"), bi("To add a second example", "Хоёр дахь жишээ нэмэх"), bi("To end the debate", "Мэтгэлцээнийг дуусгах")], 0),
      q("q3", bi("Which mood follows “no creo que”?", "“No creo que”-ийн дараа ямар хэлбэр орох вэ?"), [s("indicativo"), s("subjuntivo"), s("infinitivo")], 1),
      q("q4", bi("“Les recomendé que esperaran” — tense of “esperaran”?", "“Les recomendé que esperaran” — “esperaran” ямар цаг вэ?"), [bi("Imperfect subjunctive", "Imperfecto de subjuntivo"), bi("Present subjunctive", "Presente de subjuntivo"), bi("Conditional", "Condicional")], 0),
    ]),
  },
);

const module6 = mod(
  6,
  "medios-y-opinion",
  bi("Media and opinion", "Хэвлэл мэдээлэл ба байр суурь"),
  bi("Media vocabulary, debate language and complete reported speech with reporting verbs.", "Хэвлэл мэдээллийн үгс, мэтгэлцээний хэллэг, дамжуулагч үйл үгтэй бүрэн шууд бус яриа."),
  [prensa, indirectoCompleto, verbosComunicacion, debate, radio],
);

/* ───────────── Module 7 — The environment ───────────── */

const pasivaSer = lesson(
  "b2x-pasiva-con-ser",
  bi("The passive with ser", "Ser-тэй үйлт үг: сул хэв"),
  bi("Ser + past participle + por, in every tense.", "Ser + өнгөрсөн цагийн хэлбэрт + por, бүх цагт."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Form and meaning", "Хэлбэр ба утга"),
        bi(
          "The passive puts the receiver of the action first: ser + past participle (agreeing in gender and number) + por + agent.\n\nActive: El gobierno aprobó la ley. → Passive: La ley fue aprobada por el gobierno.\nLos bosques son destruidos por los incendios. (present)\nLa ciudad será protegida por un nuevo plan. (future)\nLos ríos habían sido contaminados por la fábrica. (pluperfect)\n\nThe participle agrees with the subject: la ley fue aprobada, los planes fueron aprobados.",
          "Сул хэвд үйлдлийг хүлээн авагч эхэнд гарна: ser + өнгөрсөн цагийн хэлбэрт (хүйс, тоогоор зохицно) + por + үйлдэгч.\n\nИдэвхтэй: El gobierno aprobó la ley (Засгийн газар хуулийг баталсан). → Сул: La ley fue aprobada por el gobierno (Хуулийг засгийн газар баталсан).\nLos bosques son destruidos por los incendios (Ой хээрийн түймэрт сүйдэж байна). (одоо цаг)\nLa ciudad será protegida por un nuevo plan (Хотыг шинэ төлөвлөгөө хамгаална). (ирээдүй)\nLos ríos habían sido contaminados por la fábrica (Голуудыг үйлдвэр бохирдуулсан байсан).\n\nӨнгөрсөн цагийн хэлбэрт нь эзэнтэйгээ зохицно: la ley fue aprobada, los planes fueron aprobados.",
        ),
      ),
      text(
        bi("When to use it", "Хэзээ хэрэглэх вэ"),
        bi(
          "The ser passive is mainly written and formal (news, reports, law, science). In speech Spanish prefers the active voice or the pasiva refleja. Use it when the agent is unknown, obvious or less important, or when you want to highlight the receiver. The agent with por is often omitted: Fue declarada zona protegida.\n\nIt is used mainly with action verbs in the preterite, present or future. With states, use estar + participle (see module 8).",
          "Ser-тэй сул хэв голдуу бичгийн, албан ёсны хэллэг (мэдээ, тайлан, хууль, шинжлэх ухаан). Ярианд испани хэл идэвхтэй хэв эсвэл pasiva refleja-г илүүд үздэг. Үйлдэгч мэдэгдэхгүй, ойлгомжтой, эсвэл чухал биш үед, мөн хүлээн авагчийг онцлох үед хэрэглэнэ. Por-той үйлдэгчийг ихэнхдээ орхидог: Fue declarada zona protegida (Хамгаалалттай бүс болгон зарласан).\n\nГол төлөв indefinido, одоо, ирээдүй цагт үйлдлийн үйл үгтэй хэрэглэнэ. Төлөв байдлыг estar + participio-оор илэрхийлнэ (8-р модульд).",
        ),
      ),
      note(bi("Irregular participles: hecho, escrito, roto, puesto, visto, vuelto, abierto, resuelto.", "Тэгшхэн биш participio-ууд: hecho, escrito, roto, puesto, visto, vuelto, abierto, resuelto.")),
    ],
    vocabulary: [
      w("el medio ambiente", "эль мэдио амбиэнтэ", "environment", "хүрээлэн буй орчин"),
      w("el incendio forestal", "эль инсэндио форэстал", "wildfire", "ой хээрийн түймэр"),
      w("contaminar", "контаминар", "to pollute", "бохирдуулах"),
      w("aprobar una ley", "апробар уна лэй", "to pass a law", "хууль батлах"),
      w("proteger", "протэхэр", "to protect", "хамгаалах"),
      w("destruir", "дэструир", "to destroy", "сүйтгэх"),
      w("declarar", "дэкларар", "to declare", "зарлах"),
      w("la fábrica", "ла фабрика", "factory", "үйлдвэр"),
    ],
    examples: [
      ex("El parque fue declarado reserva natural en 1990.", "эль парке фуэ дэкларадо рэсэрба натураль эн миль новэсиэнтос новэнта", "Тус цэцэрлэгт хүрээлэнг 1990 онд байгалийн нөөц газар болгон зарласан."),
      ex("Los residuos serán recogidos por una empresa privada.", "лос рэсидуос сэран рэкохидос пор уна эмпрэса привада", "Хог хаягдлыг хувийн компани цуглуулна."),
      ex("La ley ha sido aprobada por el parlamento.", "ла лэй а сидо апробада пор эль парламэнто", "Хуулийг парламент баталсан."),
      ex("Miles de árboles fueron plantados por voluntarios.", "милэс дэ арболэс фуэрон плантадос пор болунтариос", "Мянга мянган модыг сайн дурынхан тарьсан."),
    ],
    quiz: quiz([
      q("q1", bi("Passive of “Plantaron los árboles”:", "“Plantaron los árboles”-ийн сул хэв:"), [s("Los árboles fueron plantados."), s("Los árboles fue plantado."), s("Los árboles son plantó.")], 0),
      q("q2", s("La ciudad ___ contaminada por los coches."), [s("estaba"), s("era"), s("fueron")], 1, bi("Ser passive, imperfect, singular feminine.", "Ser-тэй сул хэв, imperfecto, эмэгтэй хүйс, ганц тоо.")),
      q("q3", bi("The participle in a ser passive agrees with…", "Ser-тэй сул хэвд participio хэнтэй зохицох вэ?"), [bi("the subject (receiver)", "эзэн (хүлээн авагч)"), bi("the agent after por", "por-ийн дараах үйлдэгч"), bi("nobody", "хэнтэй ч үгүй")], 0),
      q("q4", s("Las medidas serán ___ la semana próxima. (aprobar)"), [s("aprobado"), s("aprobadas"), s("aprobando")], 1),
    ]),
  },
);

const pasivaRefleja = lesson(
  "b2x-pasiva-refleja",
  bi("The reflexive passive: se venden, se habla", "Pasiva refleja: se venden, se habla"),
  bi("The most common passive in daily Spanish.", "Өдөр тутмын хэлний хамгийн түгээмэл сул хэв."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Form: se + third person", "Хэлбэр: se + гуравдагч этгээд"),
        bi(
          "Se + verb in the third person, agreeing with the thing (the real subject). No agent is stated.\n\nSe vende una casa. / Se venden casas.\nSe reciclan miles de toneladas de plástico.\nSe han plantado muchos árboles este año.\nAquí se habla español.\n\nThe verb agrees with the noun: singular → se vende, plural → se venden. Compare the ser passive: La casa es vendida por una agencia (formal).",
          "Se + гуравдагч этгээдийн үйл үг, зүйлтэйгээ (жинхэнэ эзэн) тохирно. Үйлдэгчийг заахгүй.\n\nSe vende una casa (Нэг байшин зарна). / Se venden casas (Байшингууд зарна).\nSe reciclan miles de toneladas de plástico (Мянга мянган тонн хуванцар дахин боловсруулдаг).\nSe han plantado muchos árboles este año (Энэ жил олон мод тарьсан).\nAquí se habla español (Энд испаниар ярьдаг).\n\nҮйл үг нэр үгтэйгээ тохирно: ганц тоо → se vende, олон тоо → se venden. Ser-тэй сул хэвтэй харьцуул: La casa es vendida por una agencia (албан ёсны).",
        ),
      ),
      text(
        bi("Where you see it", "Хаана тааралддаг вэ"),
        bi(
          "Signs and instructions: Se prohíbe fumar. Se alquila piso. Se ruega no tocar. Recipes: Se añade sal y se mezcla bien. News: Se estima que el nivel del mar subirá. Remember that the agent cannot be added with por; if you need an agent, switch to ser: La ley fue aprobada por el parlamento (not “se aprobó por”).",
          "Тэмдэг, зааварт: Se prohíbe fumar (Тамхи татахыг хориглоно). Se alquila piso (Байр түрээслэнэ). Se ruega no tocar (Хүрэхгүй байхыг хүсье). Жор: Se añade sal y se mezcla bien (Давс нэмж сайн хольно). Мэдээ: Se estima que el nivel del mar subirá (Далайн түвшин нэмэгдэнэ гэж тооцоолж байна). Por-оор үйлдэгч нэмж болохгүй; үйлдэгч хэрэгтэй бол ser рүү шилж: La ley fue aprobada por el parlamento.",
        ),
      ),
    ],
    vocabulary: [
      w("reciclar", "рэсиклар", "to recycle", "дахин боловсруулах"),
      w("el plástico", "эль пластико", "plastic", "хуванцар"),
      w("los residuos", "лос рэсидуос", "waste", "хаягдал"),
      w("prohibir", "прохибир", "to forbid", "хориглох"),
      w("alquilar", "алькилар", "to rent", "түрээслэх"),
      w("estimar", "эстимар", "to estimate", "тооцоолох"),
      w("el nivel del mar", "эль нибэль дэль мар", "sea level", "далайн түвшин"),
      w("la energía renovable", "ла энэрхиа рэнобабле", "renewable energy", "сэргээгдэх эрчим хүч"),
    ],
    examples: [
      ex("En esta ciudad se reciclan casi todos los envases.", "эн эста сиудад сэ рэсиклан касси тодос лос энбасэс", "Энэ хотод бараг бүх савыг дахин боловсруулдаг."),
      ex("Se necesitan más voluntarios para limpiar la playa.", "сэ нэсэситан мас болунтариос пара лимпиар ла плайа", "Далайн эргийг цэвэрлэхэд илүү олон сайн дурын хүн хэрэгтэй."),
      ex("Se prohíbe tirar basura al río.", "сэ прохибэ тирар басура аль рио", "Голд хог хаяхыг хориглоно."),
      ex("Se han instalado paneles solares en el colegio.", "сэ ан инсталадо панэлэс соларэс эн эль колэхио", "Сургуульд нарны хавтан суурилуулсан."),
    ],
    quiz: quiz([
      q("q1", s("Se ___ pisos en el centro."), [s("alquila"), s("alquilan"), s("alquilados")], 1),
      q("q2", s("¿Cómo se ___ esta palabra?"), [s("escriben"), s("escribe"), s("escriba")], 1),
      q("q3", bi("Which sentence is wrong?", "Аль өгүүлбэр буруу вэ?"), [s("Se vendió la casa."), s("Se vendió la casa por la agencia."), s("La casa fue vendida por la agencia.")], 1, bi("Pasiva refleja does not take an agent with por.", "Pasiva refleja por-той үйлдэгч авдаггүй.")),
      q("q4", s("Se ___ muchos árboles el año pasado."), [s("plantó"), s("plantaron"), s("plantaba")], 1),
    ]),
  },
);

const seImpersonal = lesson(
  "b2x-se-impersonal",
  bi("Impersonal se: se dice que, se vive bien", "Хүнгүй se: se dice que, se vive bien"),
  bi("Sentences with no subject: “people say”, “one lives”.", "Эзэнгүй өгүүлбэр: “хүмүүс хэлдэг”, “хүн амьдардаг”."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Impersonal se", "Хүнгүй se"),
        bi(
          "Impersonal se + singular verb means people in general: Se vive bien aquí. En España se come tarde. Se dice que va a llover. Se cree que el clima está cambiando.\n\nDifference from the pasiva refleja: the impersonal has no noun subject. With a direct object that is a PERSON, the “a” personal is kept and the verb stays singular: Se busca a los responsables (Responsible people are sought). With things, the verb agrees: Se buscan soluciones.\n\nCompare also: uno (Uno se cansa), la gente (La gente dice), or the 3rd plural (Dicen que…).",
          "Хүнгүй se + ганц тооны үйл үг нь ерөнхийдөө хүмүүсийг заана: Se vive bien aquí (Энд сайхан амьдардаг). En España se come tarde (Испанид оройтож хооллодог). Se dice que va a llover (Бороо орно гэж ярьдаг). Se cree que el clima está cambiando (Уур амьсгал өөрчлөгдөж байна гэж үздэг).\n\nPasiva refleja-аас ялгаа: нэр үгтэй эзэн байхгүй. Шууд обьект ХҮН бол “a”-г хэвээр хэрэглэж, үйл үг ганц тоонд үлдэнэ: Se busca a los responsables (Хариуцлагатай хүмүүсийг хайж байна). Зүйлтэй бол үйл үг тохирно: Se buscan soluciones.\n\nМөн харьцуул: uno (Uno se cansa), la gente (La gente dice), эсвэл гуравдагч олон тоо (Dicen que…).",
        ),
      ),
      text(
        bi("Se dice que… in reports", "Мэдээн дэх se dice que…"),
        bi(
          "To avoid saying who claims something, journalists write: Se dice que…, Se sabe que…, Se espera que… (+ subjunctive when the verb expresses a wish). It sounds careful and neutral.\n\nSe espera que el calor disminuya. Se sabe que la contaminación afecta a la salud. Se teme que las lluvias no lleguen.",
          "Хэн хэлснийг заахгүйн тулд сэтгүүлчид бичдэг: Se dice que… (хэлдэг), Se sabe que… (мэддэг), Se espera que… (хүсэлтэй үед subjuntivo). Болгоомжтой, төвийг сахисан сонсогдоно.\n\nSe espera que el calor disminuya (Халуун багасна гэж найдаж байна). Se sabe que la contaminación afecta a la salud (Бохирдол эрүүл мэндэд нөлөөлдгийг мэднэ). Se teme que las lluvias no lleguen (Бороо ирэхгүй байх вий гэж болгоомжилж байна).",
        ),
      ),
      note(bi("When se is already used in a reflexive verb, use uno: Uno se levanta temprano aquí.", "Se аль хэдийн буцах үйл үгэнд байгаа бол uno хэрэглэ: Uno se levanta temprano aquí.")),
    ],
    vocabulary: [
      w("se dice que", "сэ дисэ кэ", "it is said that", "хэлдэг, ярьдаг"),
      w("se sabe que", "сэ сабэ кэ", "it is known that", "мэддэг"),
      w("se espera que", "сэ эспэра кэ", "it is hoped that", "найдаж байна"),
      w("la gente", "ла хэнтэ", "people", "хүмүүс"),
      w("el clima", "эль клима", "climate/weather", "уур амьсгал"),
      w("disminuir", "дисминуир", "to decrease", "буурах"),
      w("afectar a", "афэктар а", "to affect", "нөлөөлөх"),
      w("buscar a alguien", "бускар а альгиэн", "to look for someone", "хэн нэгнийг хайх"),
    ],
    examples: [
      ex("Se vive mejor cuando hay menos ruido.", "сэ бибэ мэхор куандо ай мэнос руидо", "Чимээ цөөн байхад илүү сайхан амьдардаг."),
      ex("Se dice que el invierno será muy frío.", "сэ дисэ кэ эль инбиэрно сэра муй фрио", "Өвөл маш хүйтэн байна гэж ярьдаг."),
      ex("Se busca a los responsables del vertido.", "сэ буска а лос рэспонсаблэс дэль бэртидо", "Асгаралтын хариуцлагатай хүмүүсийг хайж байна."),
      ex("Se espera que las temperaturas bajen el fin de semana.", "сэ эспэра кэ лас тэмпэратурас бахэн эль фин дэ сэмана", "Амралтын өдрүүдэд температур буурна гэж найдаж байна."),
    ],
    quiz: quiz([
      q("q1", s("Se ___ a los culpables."), [s("buscan"), s("busca"), s("buscamos")], 1, bi("Person as object: “a” + singular verb.", "Хүн обьект: “a” + ганц тооны үйл үг.")),
      q("q2", bi("“Se dice que…” expresses…", "“Se dice que…” нь юуг илэрхийлэх вэ?"), [bi("an unnamed source", "нэргүй эх сурвалж"), bi("a command", "тушаал"), bi("a past habit", "өнгөрсөн зуршил")], 0),
      q("q3", s("Se espera que mañana ___ más fresco."), [s("hace"), s("haga"), s("hacer")], 1),
      q("q4", bi("To avoid two “se” in a row, use…", "Хоёр “se” дараалахаас зайлсхийх бол…"), [s("uno"), s("él"), s("aquel")], 0),
    ]),
  },
);

const ambiente = lesson(
  "b2x-cambio-climatico",
  bi("Climate change: vocabulary and cause & consequence", "Уур амьсгалын өөрчлөлт: үгс, шалтгаан ба үр дагавар"),
  bi("Talk about environmental problems with causes, effects and solutions.", "Байгаль орчны асуудлыг шалтгаан, үр дагавар, шийдэлтэй нь ярих."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Problems and solutions", "Асуудал ба шийдэл"),
        bi(
          "Problems: el calentamiento global (global warming), la sequía (drought), la deforestación, la contaminación atmosférica, la escasez de agua (water scarcity), el deshielo (melting), la extinción de especies.\nSolutions: las energías renovables, el transporte público, reducir las emisiones, reutilizar, ahorrar energía, la agricultura ecológica, la concienciación (awareness).\n\nCause and effect words: debido a, a causa de, gracias a + noun; porque, ya que, puesto que + clause; por eso, de ahí que + subjunctive, así que, por lo tanto.\n\nLa sequía se debe al cambio climático. Hay menos agua; por eso, se prohíbe regar los jardines.",
          "Асуудлууд: el calentamiento global (дэлхийн дулаарал), la sequía (ган), la deforestación (ой модыг устгах), la contaminación atmosférica (агаарын бохирдол), la escasez de agua (усны хомсдол), el deshielo (мөс хайлах), la extinción de especies (зүйл устах).\nШийдэл: las energías renovables (сэргээгдэх эрчим хүч), el transporte público, reducir las emisiones (ялгарлыг бууруулах), reutilizar (дахин ашиглах), ahorrar energía, la agricultura ecológica, la concienciación (ухамсар).\n\nШалтгаан, үр дагаврын үгс: debido a, a causa de, gracias a + нэр үг; porque, ya que, puesto que + өгүүлбэр; por eso, de ahí que + subjuntivo, así que, por lo tanto.\n\nLa sequía se debe al cambio climático (Ган уур амьсгалын өөрчлөлтөөс болсон). Hay menos agua; por eso, se prohíbe regar los jardines (Ус багассан тул цэцэрлэг услахыг хориглоно).",
        ),
      ),
      text(
        bi("Opinion about the future", "Ирээдүйн тухай байр суурь"),
        bi(
          "Use the subjunctive for hopes and doubts: Ojalá se tomen medidas pronto. Es necesario que reduzcamos las emisiones. Dudo que los gobiernos actúen a tiempo. Use the future or the conditional for predictions: Si no hacemos nada, subirá el nivel del mar. Si no hiciéramos nada, el planeta se calentaría aún más.",
          "Хүсэл, эргэлзээнд subjuntivo хэрэглэнэ: Ojalá se tomen medidas pronto (Удахгүй арга хэмжээ авсан болоосой). Es necesario que reduzcamos las emisiones (Бид ялгарлыг бууруулах шаардлагатай). Dudo que los gobiernos actúen a tiempo (Засгийн газрууд цагтаа ажиллана гэдэгт эргэлзэж байна). Таамаглалд future эсвэл condicional: Si no hacemos nada, subirá el nivel del mar (Юу ч хийхгүй бол далайн түвшин нэмэгдэнэ). Si no hiciéramos nada, el planeta se calentaría aún más.",
        ),
      ),
    ],
    vocabulary: [
      w("el calentamiento global", "эль каленталиэнто глобаль", "global warming", "дэлхийн дулаарал"),
      w("la sequía", "ла сэкиа", "drought", "ган"),
      w("el deshielo", "эль дэсиэло", "melting of ice", "мөс хайлах"),
      w("la escasez", "ла эскасэс", "scarcity", "хомсдол"),
      w("las emisiones", "лас эмисионэс", "emissions", "ялгарал"),
      w("reutilizar", "рэутилисар", "to reuse", "дахин ашиглах"),
      w("la concienciación", "ла консиэнсиасион", "awareness", "ухамсар"),
      w("debido a", "дэбидо а", "due to", "…шалтгаанаар"),
      w("de ahí que", "дэ аи кэ", "hence", "тиймээс"),
    ],
    examples: [
      ex("Debido a la sequía, hay escasez de agua.", "дэбидо а ла сэкиа, ай эскасэс дэ агуа", "Ганы улмаас усны хомсдол үүссэн."),
      ex("Es necesario que usemos más energía renovable.", "эс нэсэсарио кэ усэмос мас энэрхиа рэнобабле", "Бид илүү сэргээгдэх эрчим хүч хэрэглэх шаардлагатай."),
      ex("Ya que hay menos nieve, los glaciares retroceden.", "я кэ ай мэнос ниэбэ, лос глясиарэс рэтросэдэн", "Цас багассан тул мөсөн голууд ухарч байна."),
      ex("De ahí que se hable tanto del deshielo.", "дэ аи кэ сэ абле танто дэль дэсиэло", "Тиймээс мөс хайлах тухай ингэтлээ их ярьдаг."),
    ],
    quiz: quiz([
      q("q1", s("___ la contaminación, muchos niños tienen asma."), [s("Porque"), s("Debido a"), s("Ya que")], 1, bi("Debido a + noun.", "Debido a + нэр үг.")),
      q("q2", s("Dudo que el gobierno ___ pronto."), [s("actúa"), s("actúe"), s("actuará")], 1),
      q("q3", s("De ahí que la gente ___ más consciente."), [s("es"), s("fue"), s("sea")], 2, bi("De ahí que takes the subjunctive.", "De ahí que subjuntivo авна.")),
      q("q4", bi("“La escasez de agua” means…", "“La escasez de agua” гэдэг нь…"), [bi("water pollution", "усны бохирдол"), bi("lack of water", "усны хомсдол"), bi("a flood", "үер")], 1),
    ]),
  },
);

const lecturaReciclaje = lesson(
  "b2x-lectura-ciudad-sostenible",
  bi("Reading: a sustainable city", "Унших: тогтвортой хот"),
  bi("A news article using the passive, the reflexive passive and impersonal se.", "Сул хэв, pasiva refleja, хүнгүй se ашигласан мэдээний нийтлэл."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Article: Vitoria, a green capital", "Нийтлэл: Витория, ногоон нийслэл"),
        bi(
          "La ciudad de Vitoria-Gasteiz fue nombrada Capital Verde Europea en 2012. Desde entonces se han plantado miles de árboles y se ha creado un anillo verde alrededor de la ciudad. Los coches son sustituidos poco a poco por bicicletas y autobuses eléctricos: en el centro se prohíbe aparcar y se multa a los conductores que no respetan las normas.\n\nSe estima que las emisiones han disminuido un veinte por ciento. Según el alcalde, el proyecto fue apoyado por los vecinos desde el principio, aunque al comienzo se dijo que sería demasiado caro. Hoy se recicla más de la mitad de los residuos y se espera que en 2030 se llegue al setenta por ciento.\n\nNo todo ha sido fácil. Algunos comerciantes se quejan de que se hayan reducido las plazas de aparcamiento. Sin embargo, se reconoce que el aire es ahora más limpio y que la ciudad es más agradable.",
          "La ciudad de Vitoria-Gasteiz fue nombrada Capital Verde Europea en 2012. Desde entonces se han plantado miles de árboles y se ha creado un anillo verde alrededor de la ciudad. (Витория-Гастейс хотыг 2012 онд Европын ногоон нийслэлээр нэрлэсэн. Тэр цагаас хойш мянга мянган мод тарьж, хотыг тойруулсан ногоон бүс бий болгосон.) Los coches son sustituidos poco a poco por bicicletas y autobuses eléctricos: en el centro se prohíbe aparcar y se multa a los conductores que no respetan las normas. (Машиныг аажмаар дугуй, цахилгаан автобусаар солиж байна: төвд зогсохыг хориглож, дүрэм зөрчигч жолоочид торгууль ногдуулдаг.)\n\nSe estima que las emisiones han disminuido un veinte por ciento. Según el alcalde, el proyecto fue apoyado por los vecinos desde el principio, aunque al comienzo se dijo que sería demasiado caro. Hoy se recicla más de la mitad de los residuos y se espera que en 2030 se llegue al setenta por ciento. (Ялгарал 20 хувиар буурсан гэж тооцоолж байна. Захирагчийн хэлснээр төслийг оршин суугчид эхнээс нь дэмжсэн ч эхэндээ хэтэрхий үнэтэй гэж ярьж байсан. Одоо хог хаягдлын талаас илүү хувийг дахин боловсруулж, 2030 онд далан хувьд хүрнэ гэж найдаж байна.)\n\nNo todo ha sido fácil. Algunos comerciantes se quejan de que se hayan reducido las plazas de aparcamiento. Sin embargo, se reconoce que el aire es ahora más limpio y que la ciudad es más agradable. (Бүх зүйл амар байгаагүй. Зарим худалдаачид зогсоолын байр цөөрснөөс гомдоллодог. Гэсэн хэдий ч агаар одоо илүү цэвэр, хот илүү тааламжтай болсныг хүлээн зөвшөөрдөг.)",
        ),
      ),
      note(bi("Find in the text: two ser passives, three reflexive passives and two impersonal se sentences.", "Текстээс ол: хоёр ser сул хэв, гурван pasiva refleja, хоёр хүнгүй se өгүүлбэр.")),
    ],
    vocabulary: [
      w("nombrar", "номбрар", "to name, appoint", "нэрлэх, томилох"),
      w("sustituir", "сустигуир", "to replace", "солих"),
      w("aparcar", "апаркар", "to park", "зогсоох (машин)"),
      w("multar", "мультар", "to fine", "торгох"),
      w("el alcalde", "эль алкальдэ", "mayor", "хотын дарга"),
      w("apoyar", "апойар", "to support", "дэмжих"),
      w("quejarse de", "кэхарсэ дэ", "to complain about", "гомдоллох"),
      w("agradable", "аградабле", "pleasant", "тааламжтай"),
    ],
    examples: [
      ex("Vitoria fue nombrada Capital Verde en 2012.", "битория фуэ номбрада капиталь бэрдэ эн дос миль доосэ", "Витория 2012 онд Ногоон нийслэл гэж нэрлэгдсэн."),
      ex("En el centro se prohíbe aparcar.", "эн эль сэнтро сэ прохибэ апаркар", "Төвд машин зогсоохыг хориглоно."),
      ex("Se estima que las emisiones han bajado.", "сэ эстима кэ лас эмисионэс ан бахадо", "Ялгарал буурсан гэж тооцоолж байна."),
      ex("Los comerciantes se quejan de que no haya aparcamiento.", "лос комэрсиантэс сэ кэхан дэ кэ но айа апаркамиэнто", "Худалдаачид зогсоол байхгүйд гомдоллодог."),
    ],
    quiz: quiz([
      q("q1", bi("What happened in Vitoria in 2012?", "2012 онд Виториад юу болсон бэ?"), [bi("It was named Green Capital of Europe", "Европын ногоон нийслэл болсон"), bi("It banned all cars", "Бүх машиныг хориглосон"), bi("It built a new airport", "Шинэ нисэх онгоцны буудал барьсан")], 0),
      q("q2", bi("“Se multa a los conductores” is…", "“Se multa a los conductores” нь…"), [s("pasiva refleja con plural"), s("se impersonal"), s("un reflexivo")], 1, bi("Impersonal: the object is people, so “a” and a singular verb.", "Хүнгүй: обьект нь хүн тул “a” ба ганц тооны үйл үг.")),
      q("q3", bi("Emissions have…", "Ялгарал…"), [bi("increased 20%", "20%-иар өссөн"), bi("decreased about 20%", "20 орчим хувиар буурсан"), bi("stayed the same", "хэвээрээ")], 1),
      q("q4", bi("Who complains?", "Хэн гомдоллож байна вэ?"), [bi("Some shopkeepers", "Зарим худалдаачид"), bi("The mayor", "Хотын дарга"), bi("Cyclists", "Дугуйчид")], 0),
    ]),
  },
);

const module7 = mod(
  7,
  "medio-ambiente",
  bi("The environment", "Байгаль орчин"),
  bi("The passive with ser, the reflexive passive and impersonal se, with environment vocabulary.", "Ser-тэй сул хэв, pasiva refleja, хүнгүй se ба байгаль орчны үгсийн сан."),
  [pasivaSer, pasivaRefleja, seImpersonal, ambiente, lecturaReciclaje],
);

/* ───────────── Module 8 — Art and culture ───────────── */

const serEstarAdj = lesson(
  "b2x-ser-estar-adjetivos",
  bi("Ser and estar: adjectives that change meaning", "Ser ба estar: утгаа өөрчилдөг дүрмийн нэр үгс"),
  bi("Ser listo / estar listo and a dozen pairs like it.", "Ser listo / estar listo болон түүн шиг арав гаруй хос."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Same adjective, different meaning", "Нэг нэр үг, өөр утга"),
        bi(
          "With ser the adjective describes a lasting quality; with estar, a state or a result. For many adjectives the meaning changes:\n\nser listo (clever) / estar listo (ready)\nser aburrido (boring) / estar aburrido (bored)\nser bueno (good) / estar bueno (tasty; attractive, informal)\nser malo (bad) / estar malo (ill)\nser rico (rich) / estar rico (delicious)\nser seguro (safe) / estar seguro (sure)\nser orgulloso (proud by nature, arrogant) / estar orgulloso (proud of something)\nser verde (green) / estar verde (unripe)\nser vivo (lively, sharp) / estar vivo (alive)\nser abierto (open-minded) / estar abierto (open, not closed)\nser despierto (alert) / estar despierto (awake)",
          "Ser-тэй үед нэр үг тогтвортой чанарыг, estar-тай үед төлөв эсвэл үр дүнг илэрхийлнэ. Олон нэр үгийн утга өөрчлөгдөнө:\n\nser listo (ухаалаг) / estar listo (бэлэн)\nser aburrido (уйтгартай) / estar aburrido (уйдсан)\nser bueno (сайн) / estar bueno (амттай; дур булаам, албан бус)\nser malo (муу) / estar malo (өвчтэй)\nser rico (баян) / estar rico (амттай)\nser seguro (аюулгүй) / estar seguro (итгэлтэй)\nser orgulloso (омголон зан) / estar orgulloso (ямар нэг зүйлээр бахархсан)\nser verde (ногоон өнгөтэй) / estar verde (боловсорч гүйцээгүй)\nser vivo (цовоо, самбаатай) / estar vivo (амьд)\nser abierto (нээлттэй сэтгэлгээтэй) / estar abierto (нээлттэй, хаагдаагүй)\nser despierto (сэргэлэн) / estar despierto (сэрүүн, унтаагүй)",
        ),
      ),
      text(
        bi("Other contrasts", "Бусад ялгаа"),
        bi(
          "Ser for events and where they take place: El concierto es en el teatro. Estar for the location of things and people: El teatro está en el centro. Ser for origin, material, profession and time; estar for temporary states, results and “looks/feels”: Estás muy guapa hoy (you look beautiful today, a change). Es muy guapa (she is beautiful). Fixed: ser de + material (Es de madera), estar de + temporary role (Está de vacaciones, está de camarero este verano).",
          "Ser нь үйл явдал ба түүний болох газрыг заана: El concierto es en el teatro (Концерт театрт болно). Estar нь юмс, хүмүүсийн байршлыг заана: El teatro está en el centro (Театр төвд байна). Ser — гарал, материал, мэргэжил, цаг; estar — түр зуурын төлөв, үр дүн, “харагдаж байна”: Estás muy guapa hoy (Чи өнөөдөр их үзэсгэлэнтэй харагдаж байна). Es muy guapa (Тэр үзэсгэлэнтэй хүн). Тогтсон хэлц: ser de + материал (Es de madera), estar de + түр үүрэг (Está de vacaciones, está de camarero este verano).",
        ),
      ),
    ],
    vocabulary: [
      w("listo", "листо", "clever / ready", "ухаалаг / бэлэн"),
      w("aburrido", "абурридо", "boring / bored", "уйтгартай / уйдсан"),
      w("rico", "рико", "rich / delicious", "баян / амттай"),
      w("seguro", "сэгуро", "safe / sure", "аюулгүй / итгэлтэй"),
      w("malo", "мало", "bad / ill", "муу / өвчтэй"),
      w("verde", "бэрдэ", "green / unripe", "ногоон / боловсроогүй"),
      w("vivo", "бибо", "lively / alive", "цовоо / амьд"),
      w("despierto", "дэспиэрто", "alert / awake", "сэргэлэн / сэрүүн"),
      w("orgulloso", "оргуйосо", "arrogant / proud of", "омог / бахархсан"),
    ],
    examples: [
      ex("Mi hermano es muy listo, pero hoy no está listo para el examen.", "ми эрмано эс муй листо, пэро ой но эста листо пара эль эксамэн", "Дүү маань их ухаалаг ч өнөөдөр шалгалтанд бэлэн биш байна."),
      ex("La película es aburrida y yo estoy aburrido.", "ла пэликула эс абуррида и йо эстой абурридо", "Кино уйтгартай, би уйдсан."),
      ex("Estoy seguro de que este barrio es seguro.", "эстой сэгуро дэ кэ эстэ баррио эс сэгуро", "Энэ хороолол аюулгүй гэдэгт би итгэлтэй байна."),
      ex("El plátano todavía está verde.", "эль платано тодавиа эста бэрдэ", "Гадил хараахан боловсроогүй байна."),
    ],
    quiz: quiz([
      q("q1", s("No puedo salir contigo: ___ malo."), [s("soy"), s("estoy"), s("eres")], 1),
      q("q2", bi("“Es muy rico” (about a man) most naturally means…", "“Es muy rico” (эрэгтэйн тухай) гол төлөв…"), [bi("he is very wealthy", "тэр маш баян"), bi("he is delicious", "тэр амттай"), bi("he is very tall", "тэр маш өндөр")], 0),
      q("q3", s("La cena ___ lista en cinco minutos."), [s("es"), s("está"), s("son")], 1),
      q("q4", bi("“Es un hombre muy abierto” means…", "“Es un hombre muy abierto” гэдэг нь…"), [bi("he is open-minded", "тэр нээлттэй сэтгэлгээтэй"), bi("he is not closed", "тэр хаагдаагүй"), bi("he is awake", "тэр сэрүүн")], 0),
    ]),
  },
);

const estarParticipio = lesson(
  "b2x-estar-mas-participio",
  bi("Estar + participle: result, and ser vs estar in the passive", "Estar + participio: үр дүн ба сул хэвийн ser/estar"),
  bi("La puerta está cerrada vs. La puerta fue cerrada.", "La puerta está cerrada ба La puerta fue cerrada."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Result of an action", "Үйлдлийн үр дүн"),
        bi(
          "Estar + participle (agreeing with the subject) describes the state that results from an action.\n\nSomeone closed the door → La puerta fue cerrada (action, passive with ser). The door is now closed → La puerta está cerrada (result).\n\nLa exposición está abierta hasta el domingo. El cuadro está pintado al óleo. Estoy cansado, la tienda está cerrada, la mesa está reservada.\n\nAdd tiempo: estaba escrito (it was written), estará terminado (it will be finished).",
          "Estar + participio (эзэнтэйгээ зохицно) нь үйлдлийн дараах төлөвийг илэрхийлнэ.\n\nХэн нэгэн хаалгыг хаасан → La puerta fue cerrada (үйлдэл, ser-тэй сул хэв). Хаалга одоо хаалттай → La puerta está cerrada (үр дүн).\n\nLa exposición está abierta hasta el domingo (Үзэсгэлэн ням гараг хүртэл нээлттэй). El cuadro está pintado al óleo (Зургийг тосон будгаар зурсан). Estoy cansado, la tienda está cerrada, la mesa está reservada.\n\nЦаг нэмж болно: estaba escrito (бичигдсэн байсан), estará terminado (дууссан байх болно).",
        ),
      ),
      text(
        bi("Choosing ser or estar", "Ser эсвэл estar сонгох"),
        bi(
          "Ask yourself: is it the action (ser) or its result (estar)?\n\nEl museo fue inaugurado en 1990. (event) / El museo está inaugurado desde 1990. (less common) → better: El museo está abierto al público.\nLa novela fue escrita en 1967. / La novela está escrita en tercera persona.\n\nWith estar the agent with por is almost never expressed. Participles used as adjectives with ser (es conocido, es admirado, es respetado) describe a general quality.",
          "Өөрөөсөө асуу: үйлдэл үү (ser), үр дүн үү (estar)?\n\nEl museo fue inaugurado en 1990 (Музейг 1990 онд нээсэн). (үйл явдал) / El museo está abierto al público (Музей олон нийтэд нээлттэй).\nLa novela fue escrita en 1967 (Роман 1967 онд бичигдсэн). / La novela está escrita en tercera persona (Роман гуравдагч этгээдээр бичигдсэн).\n\nEstar-тай үед por-той үйлдэгчийг бараг хэлдэггүй. Ser-тэй participio (es conocido, es admirado, es respetado) нь ерөнхий чанарыг илэрхийлнэ.",
        ),
      ),
    ],
    vocabulary: [
      w("la exposición", "ла эксписисион", "exhibition", "үзэсгэлэн"),
      w("el cuadro", "эль куадро", "painting", "зураг"),
      w("inaugurar", "инаугурар", "to open officially", "нээх (албан ёсоор)"),
      w("el óleo", "эль олэо", "oil paint", "тосон будаг"),
      w("reservado", "рэсэрбадо", "reserved", "захиалсан"),
      w("terminado", "тэрминадо", "finished", "дууссан"),
      w("conocido", "коносидо", "well-known", "алдартай"),
      w("el museo", "эль мусэо", "museum", "музей"),
    ],
    examples: [
      ex("La exposición fue inaugurada ayer y está abierta hasta junio.", "ла эксписисион фуэ инаугурада айэр и эста абиэрта аста хунио", "Үзэсгэлэнг өчигдөр нээсэн бөгөөд 6-р сар хүртэл нээлттэй."),
      ex("Este cuadro fue pintado en 1940.", "эстэ куадро фуэ пинтадо эн миль новэсиэнтос куарэнта", "Энэ зургийг 1940 онд зурсан."),
      ex("La biblioteca está cerrada por obras.", "ла библиотэка эста сэррада пор обрас", "Номын сан засварын улмаас хаалттай."),
      ex("La novela está escrita en primera persona.", "ла новэла эста эскрита эн примэра пэрсона", "Роман нэгдүгээр этгээдээр бичигдсэн."),
    ],
    quiz: quiz([
      q("q1", s("La puerta ___ cerrada; no puedo entrar."), [s("es"), s("fue"), s("está")], 2),
      q("q2", s("El Quijote ___ escrito por Cervantes."), [s("fue"), s("está"), s("estaba")], 0),
      q("q3", bi("“La tienda está cerrada” describes…", "“La tienda está cerrada” нь юуг илэрхийлэх вэ?"), [bi("a result", "үр дүн"), bi("an action", "үйлдэл"), bi("a habit", "зуршил")], 0),
      q("q4", s("Los cuadros ___ expuestos en la sala 3."), [s("son"), s("serán"), s("están")], 2),
    ]),
  },
);

const arteLiteratura = lesson(
  "b2x-arte-y-literatura",
  bi("Art and literature of the Spanish-speaking world", "Испани хэлт ертөнцийн урлаг, уран зохиол"),
  bi("Writers, painters, genres and how to describe a work.", "Зохиолч, зураач, төрөл, бүтээлийг тайлбарлах арга."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("People and works", "Хүмүүс ба бүтээлүүд"),
        bi(
          "Spain: Miguel de Cervantes (Don Quijote, 1605), Federico García Lorca (Bodas de sangre), Pablo Picasso (Guernica), Salvador Dalí, Antoni Gaudí (architecture).\nLatin America: Gabriel García Márquez (Cien años de soledad, Colombia), Pablo Neruda (poet, Chile), Frida Kahlo (painter, Mexico), Jorge Luis Borges (Argentina), Isabel Allende (Chile), Mario Vargas Llosa (Peru).\n\nDescribing a work: es una novela / un poema / un cuadro; trata de… (it is about…); está ambientada en… (set in…); el argumento (plot), el protagonista, el narrador, el escritor/la escritora, el pintor/la pintora, el estilo, la obra maestra (masterpiece).",
          "Испани: Мигель де Сервантес (Дон Кихот, 1605), Федерико Гарсиа Лорка (Bodas de sangre), Пабло Пикассо (Герника), Сальвадор Дали, Антони Гауди (архитектур).\nЛатин Америк: Габриэль Гарсиа Маркес (Cien años de soledad, Колумб), Пабло Неруда (яруу найрагч, Чили), Фрида Кало (зураач, Мексик), Хорхе Луис Борхес (Аргентин), Исабель Альенде (Чили), Марио Варгас Льоса (Перу).\n\nБүтээлийг тайлбарлах: es una novela / un poema / un cuadro; trata de… (…-ын тухай); está ambientada en… (…д өрнөнө); el argumento (өрнөл), el protagonista (гол дүр), el narrador (өгүүлэгч), el escritor/la escritora (зохиолч), el pintor/la pintora (зураач), el estilo (хэв маяг), la obra maestra (шилдэг бүтээл).",
        ),
      ),
      text(
        bi("Language to use", "Хэрэглэх хэллэг"),
        bi(
          "Past tenses for the story, present for the work itself: La novela trata de una familia que vive en un pueblo imaginario. Se publicó en 1967 y fue traducida a más de cuarenta idiomas. Relative clauses with the subjunctive for hypothetical recommendations: Busco una novela que me haga reír. Opinion: Lo que más me gusta es…, Me parece una obra que merece la pena leer.",
          "Өгүүлэмжид өнгөрсөн цаг, бүтээлийг тайлбарлахдаа одоо цаг: La novela trata de una familia que vive en un pueblo imaginario (Роман нэгэн төсөөллийн тосгонд амьдардаг гэр бүлийн тухай). Se publicó en 1967 y fue traducida a más de cuarenta idiomas (1967 онд хэвлэгдэж, дөчөөс олон хэлээр орчуулагдсан). Таамаглалт санал болгоход subjuntivo-той харьяа өгүүлбэр: Busco una novela que me haga reír (Намайг инээлгэх роман хайж байна). Санаа бодол: Lo que más me gusta es… (надад хамгийн их таалагдах нь), Me parece una obra que merece la pena leer (Унших үнэ цэнэтэй бүтээл гэж үзэж байна).",
        ),
      ),
    ],
    vocabulary: [
      w("la novela", "ла новэла", "novel", "роман"),
      w("el poema", "эль поэма", "poem", "шүлэг"),
      w("el argumento", "эль аргумэнто", "plot", "өрнөл"),
      w("el pintor", "эль пинтор", "painter", "зураач"),
      w("la obra maestra", "ла обра маэстра", "masterpiece", "шилдэг бүтээл"),
      w("tratar de", "тратар дэ", "to be about", "…-ийн тухай байх"),
      w("ambientado en", "амбиэнтадо эн", "set in", "…д өрнөсөн"),
      w("traducir", "традусир", "to translate", "орчуулах"),
      w("merecer la pena", "мэрэсэр ла пэна", "to be worth it", "үнэ цэнэтэй байх"),
    ],
    examples: [
      ex("Cien años de soledad trata de la familia Buendía.", "сиэн аньос дэ соледад трата дэ ла фамилиа буэндиа", "“Нэг зуун жилийн ганцаардал” Буэндиа гэр бүлийн тухай."),
      ex("Guernica es una obra maestra de Picasso.", "гэрника эс уна обра маэстра дэ пикассо", "Герника бол Пикассогийн шилдэг бүтээл."),
      ex("La novela está ambientada en un pueblo imaginario.", "ла новэла эста амбиэнтада эн ун пуэбло имахинарио", "Роман нэгэн төсөөллийн тосгонд өрнөнө."),
      ex("Busco un libro que merezca la pena.", "буско ун либро кэ мэрэска ла пэна", "Унших үнэ цэнэтэй ном хайж байна."),
    ],
    quiz: quiz([
      q("q1", bi("Who wrote Don Quijote?", "Дон Кихотыг хэн бичсэн бэ?"), [s("Lorca"), s("Cervantes"), s("Borges")], 1),
      q("q2", s("Busco una novela que me ___ llorar."), [s("hace"), s("haga"), s("hizo")], 1),
      q("q3", bi("“Trata de…” means…", "“Trata de…” гэдэг нь…"), [bi("it is about…", "…-ийн тухай"), bi("it is treated…", "…-аар эмчилдэг"), bi("it tries…", "…оролддог")], 0),
      q("q4", bi("Frida Kahlo was a…", "Фрида Кало бол…"), [bi("Mexican painter", "Мексикийн зураач"), bi("Chilean poet", "Чилийн яруу найрагч"), bi("Spanish architect", "Испанийн архитектор")], 0),
    ]),
  },
);

const adjPosicion = lesson(
  "b2x-adjetivos-segun-posicion",
  bi("Adjectives that change meaning with position", "Байрлалаар утга нь өөрчлөгддөг нэр үгс"),
  bi("Un gran hombre vs. un hombre grande.", "Un gran hombre ба un hombre grande."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Before or after the noun", "Нэр үгийн өмнө үү, хойно уу"),
        bi(
          "Before the noun the adjective is often figurative or subjective; after it, literal or objective.\n\nun gran artista (great) / un artista grande (big in size)\nun antiguo profesor (former) / un edificio antiguo (old, ancient)\nun viejo amigo (long-time) / un amigo viejo (elderly)\nun pobre hombre (unfortunate) / un hombre pobre (without money)\nun nuevo coche (another, different) / un coche nuevo (brand new)\nla misma casa (the same) / la casa misma (the very house)\nciertas personas (some) / una noticia cierta (true)\nun simple problema (just a) / un problema simple (easy)\n\nBueno, malo, primero, tercero, alguno, ninguno drop the final -o before a masculine singular noun: un buen libro, el primer día. Grande becomes gran before any singular noun: una gran obra.",
          "Нэр үгийн өмнө байхад нэр үг ихэвчлэн зүйрлэлт, субъектив утгатай; хойно байхад шууд, объектив утгатай.\n\nun gran artista (агуу) / un artista grande (биеэрээ том)\nun antiguo profesor (хуучин, өмнөх) / un edificio antiguo (эртний)\nun viejo amigo (удаан хугацааны) / un amigo viejo (өвгөн)\nun pobre hombre (хөөрхий) / un hombre pobre (ядуу)\nun nuevo coche (өөр, өөр нэг) / un coche nuevo (шинэ)\nla misma casa (яг тэр) / la casa misma (байшин өөрөө)\nciertas personas (зарим) / una noticia cierta (үнэн)\nun simple problema (зүгээр л) / un problema simple (энгийн)\n\nBueno, malo, primero, tercero, alguno, ninguno нь эрэгтэй ганц тооны нэр үгийн өмнө төгсгөлийн -o-г хасна: un buen libro, el primer día. Grande нь аль ч ганц тооны нэр үгийн өмнө gran болно: una gran obra.",
        ),
      ),
    ],
    vocabulary: [
      w("gran / grande", "гран / грандэ", "great / big", "агуу / том"),
      w("antiguo", "антигуо", "former / ancient", "хуучин / эртний"),
      w("pobre", "побрэ", "poor / unfortunate", "ядуу / хөөрхий"),
      w("viejo", "бьехо", "old", "хөгшин, хуучин"),
      w("nuevo", "нуэбо", "new", "шинэ"),
      w("cierto", "сиэрто", "certain / true", "тодорхой / үнэн"),
      w("mismo", "мисмо", "same / very", "ижил / яг"),
      w("simple", "симплэ", "simple / mere", "энгийн / зүгээр л"),
    ],
    examples: [
      ex("Es un gran escritor, pero no es un hombre grande.", "эс ун гран эскритор, пэро но эс ун омбрэ грандэ", "Тэр агуу зохиолч боловч том биетэй хүн биш."),
      ex("Mi antiguo profesor vive en un edificio antiguo.", "ми антигуо профэсор бибэ эн ун эдификио антигуо", "Миний хуучин багш эртний барилгад амьдардаг."),
      ex("Pobre Juan, no tiene suerte. Es pobre, no tiene dinero.", "побрэ хуан, но тиэнэ суэртэ. эс побрэ, но тиэнэ динэро", "Хөөрхий Хуан, азгүй. Тэр ядуу, мөнгөгүй."),
      ex("Es un buen libro y una gran historia.", "эс ун буэн либро и уна гран историа", "Сайн ном бөгөөд агуу түүх."),
    ],
    quiz: quiz([
      q("q1", bi("“Un amigo viejo” means…", "“Un amigo viejo” гэдэг нь…"), [bi("an elderly friend", "настай найз"), bi("a friend of many years", "олон жилийн найз"), bi("a former friend", "хуучин найз")], 0),
      q("q2", s("Ha escrito una ___ novela."), [s("grande"), s("gran"), s("grandes")], 1),
      q("q3", s("Es el ___ día de clase."), [s("primero"), s("primer"), s("primeros")], 1),
      q("q4", bi("“Un coche nuevo” vs. “un nuevo coche”: the second means…", "“Un nuevo coche”-ийн утга…"), [bi("brand new", "шинэхэн"), bi("another car", "өөр нэг машин"), bi("an old car", "хуучин машин")], 1),
    ]),
  },
);

const lecturaFrida = lesson(
  "b2x-lectura-casa-azul",
  bi("Reading: Frida Kahlo and the Casa Azul", "Унших: Фрида Кало ба Хөх байшин"),
  bi("A museum guide text that practises ser and estar.", "Ser, estar-ыг дадлагажуулах музейн тайлбар."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Text", "Эх"),
        bi(
          "La Casa Azul está en Coyoacán, un barrio tranquilo de la Ciudad de México. Allí nació Frida Kahlo en 1907 y allí murió en 1954. La casa es de color azul intenso y hoy es un museo.\n\nFrida fue una pintora muy original. Su vida fue difícil: a los dieciocho años tuvo un grave accidente y estuvo muchos meses en la cama. Fue entonces cuando empezó a pintar; su madre le puso un espejo sobre la cama y así pudo pintarse a sí misma. Muchos de sus autorretratos están llenos de simbolismo.\n\nLa visita es muy interesante. La exposición está abierta de martes a domingo y las entradas están agotadas con frecuencia, así que es mejor comprarlas con antelación. Los cuadros más famosos no están en la casa, pero el jardín está lleno de plantas y la cocina está decorada con cerámica popular. Cuando salgas, seguro que estarás impresionado.",
          "La Casa Azul está en Coyoacán, un barrio tranquilo de la Ciudad de México. Allí nació Frida Kahlo en 1907 y allí murió en 1954. La casa es de color azul intenso y hoy es un museo. (Хөх байшин Мехико хотын тайван Койоакан хороололд байдаг. Фрида Кало 1907 онд тэнд төрж, 1954 онд тэнд нас барсан. Байшин хурц хөх өнгөтэй бөгөөд өнөөдөр музей болсон.)\n\nFrida fue una pintora muy original. Su vida fue difícil: a los dieciocho años tuvo un grave accidente y estuvo muchos meses en la cama. Fue entonces cuando empezó a pintar; su madre le puso un espejo sobre la cama y así pudo pintarse a sí misma. Muchos de sus autorretratos están llenos de simbolismo. (Фрида маш өвөрмөц зураач байсан. Амьдрал нь хэцүү байв: арван найман настайдаа хүнд осолд орж хэдэн сараар орондоо хэвтсэн. Тэр үеэс зурж эхэлсэн; ээж нь орон дээр нь толь тавьж өгснөөр өөрийгөө зурж чадсан. Түүний олон автопортрет бэлгэдлээр дүүрэн.)\n\nLa visita es muy interesante. La exposición está abierta de martes a domingo y las entradas están agotadas con frecuencia, así que es mejor comprarlas con antelación. Los cuadros más famosos no están en la casa, pero el jardín está lleno de plantas y la cocina está decorada con cerámica popular. Cuando salgas, seguro que estarás impresionado. (Айлчлал маш сонирхолтой. Үзэсгэлэн Мягмараас Ням гариг хүртэл нээлттэй, билет олонтоо дуусдаг тул урьдчилан авах нь дээр. Хамгийн алдартай зургууд байшинд байдаггүй ч цэцэрлэг ургамлаар дүүрэн, гал тогоо ардын керамикаар чимэглэгдсэн. Гарахдаа та гайхширсан байх нь лавтай.)",
        ),
      ),
      note(bi("Check each ser/estar: why is it ser (description, origin, event) or estar (location, result, state)?", "Ser/estar бүрийг шалга: яагаад ser (тодорхойлолт, гарал, үйл явдал) эсвэл estar (байршил, үр дүн, төлөв) вэ?")),
    ],
    vocabulary: [
      w("el barrio", "эль баррио", "neighbourhood", "хороолол"),
      w("el autorretrato", "эль ауторэтрато", "self-portrait", "автопортрет"),
      w("el espejo", "эль эспэхо", "mirror", "толь"),
      w("el simbolismo", "эль симболисмо", "symbolism", "бэлгэдэл"),
      w("agotado", "аготадо", "sold out / exhausted", "дууссан / ядарсан"),
      w("con antelación", "кон антэласион", "in advance", "урьдчилан"),
      w("lleno de", "йэно дэ", "full of", "…аар дүүрэн"),
      w("decorado", "дэкорадо", "decorated", "чимэглэсэн"),
    ],
    examples: [
      ex("La casa es azul y está en Coyoacán.", "ла каса эс асуль и эста эн койоакан", "Байшин хөх өнгөтэй бөгөөд Койоаканд байдаг."),
      ex("Las entradas están agotadas.", "лас энтрадас эстан аготадас", "Билет дууссан байна."),
      ex("Su vida fue difícil, pero su obra es inmortal.", "су бида фуэ дифисиль, пэро су обра эс иммортал", "Түүний амьдрал хэцүү байсан ч бүтээл нь мөнхийн."),
      ex("La cocina está decorada con cerámica.", "ла косина эста дэкорада кон сэрамика", "Гал тогоо керамикаар чимэглэгдсэн."),
    ],
    quiz: quiz([
      q("q1", bi("Where is the Casa Azul?", "Хөх байшин хаана байдаг вэ?"), [bi("Madrid", "Мадрид"), bi("Coyoacán, Mexico City", "Мехико хотын Койоакан"), bi("Lima", "Лима")], 1),
      q("q2", bi("Why did Frida start to paint?", "Фрида яагаад зурж эхэлсэн бэ?"), [bi("After an accident, in bed", "Осолын дараа орон дээрээ"), bi("Because of a school course", "Сургуулийн хичээлээс"), bi("Her father taught her", "Аав нь заасан")], 0),
      q("q3", s("Las entradas ___ agotadas."), [s("son"), s("están"), s("fueron")], 1),
      q("q4", bi("“La casa es de color azul” — why “es”?", "“La casa es de color azul” — яагаад “es”?"), [bi("lasting description", "тогтвортой тодорхойлолт"), bi("location", "байршил"), bi("result", "үр дүн")], 0),
    ]),
  },
);

const module8 = mod(
  8,
  "arte-y-cultura",
  bi("Art and culture", "Урлаг ба соёл"),
  bi("Advanced ser and estar, adjectives that change meaning, and the arts of Spain and Latin America.", "Ser, estar-ын гүнзгий хэрэглээ, утга өөрчилдөг нэр үгс, Испани ба Латин Америкийн урлаг."),
  [serEstarAdj, estarParticipio, arteLiteratura, adjPosicion, lecturaFrida],
);

/* ───────────── Module 9 — Society and change ───────────── */

const gerundioPerifrasis = lesson(
  "b2x-llevar-seguir-gerundio",
  bi("Periphrases with the gerund: llevar, seguir, ir, venir", "Gerundio-той perífrasis: llevar, seguir, ir, venir"),
  bi("Duration, continuation and gradual change.", "Үргэлжлэх хугацаа, үргэлжлэл, аажим өөрчлөлт."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Duration and continuity", "Үргэлжлэх хугацаа ба тасралтгүй байдал"),
        bi(
          "llevar + time + gerund: how long something has been going on. Llevo diez años viviendo en esta ciudad. (Also: Llevo diez años sin fumar = without smoking.)\nseguir + gerund: to continue. Sigue lloviendo. Mis padres siguen trabajando. Negative: seguir sin + infinitive: Sigo sin entender el problema.\nir + gerund: gradual process. La situación va mejorando. Voy aprendiendo poco a poco.\nvenir + gerund: a process that has been developing up to now. Vengo diciéndolo desde hace meses. Los precios vienen subiendo desde 2020.\nandar + gerund: moving around, often informal and negative: Anda buscando trabajo.",
          "llevar + хугацаа + gerundio: ямар нэг зүйл хэр удаан үргэлжилж байгааг. Llevo diez años viviendo en esta ciudad (Би энэ хотод арван жил амьдарсаар байна). (Мөн: Llevo diez años sin fumar = тамхи татаагүй арван жил.)\nseguir + gerundio: үргэлжлэх. Sigue lloviendo (Бороо орсоор л байна). Mis padres siguen trabajando (Эцэг эх маань ажилласаар байна). Сөрөг: seguir sin + инфинитив: Sigo sin entender el problema (Би асуудлыг одоо ч ойлгохгүй байна).\nir + gerundio: аажим үйл явц. La situación va mejorando (Байдал аажим сайжирч байна). Voy aprendiendo poco a poco.\nvenir + gerundio: одоог хүртэл хөгжиж ирсэн үйл явц. Vengo diciéndolo desde hace meses (Үүнийг хэдэн сараас хойш хэлж ирсэн). Los precios vienen subiendo desde 2020 (Үнэ 2020 оноос хойш өсөж ирсэн).\nandar + gerundio: тойрон явах, албан бус, ихэвчлэн сөрөг: Anda buscando trabajo (Ажил хайгаад яваа).",
        ),
      ),
      text(
        bi("Social change", "Нийгмийн өөрчлөлт"),
        bi(
          "These forms are perfect for describing trends: La población va envejeciendo. El número de estudiantes extranjeros viene aumentando. Mucha gente sigue creyendo que… Llevamos años hablando de este problema y seguimos sin soluciones.\n\nGerund + pronoun: pronouns attach to the gerund (diciéndolo, llamándome) or go before the first verb (Lo vengo diciendo).",
          "Эдгээр хэлбэр нь чиг хандлагыг тайлбарлахад тохиромжтой: La población va envejeciendo (Хүн ам аажим хөгшрөж байна). El número de estudiantes extranjeros viene aumentando (Гадаадын оюутны тоо нэмэгдсээр ирсэн). Mucha gente sigue creyendo que… (Олон хүн одоо ч …гэж итгэсээр байна). Llevamos años hablando de este problema y seguimos sin soluciones (Бид жилүүдээр энэ асуудлыг ярьсан ч шийдэлгүй хэвээр байна).\n\nГерундтай төлөөний үг: gerundio-д залгана (diciéndolo, llamándome) эсвэл эхний үйл үгийн өмнө орно (Lo vengo diciendo).",
        ),
      ),
    ],
    vocabulary: [
      w("llevar + gerundio", "йэбар + хэрундио", "to have been doing for", "…саар байх"),
      w("seguir + gerundio", "сэгир + хэрундио", "to keep doing", "үргэлжлүүлэн …х"),
      w("seguir sin", "сэгир син", "to still not", "одоо ч …гүй хэвээр"),
      w("ir + gerundio", "ир + хэрундио", "gradually doing", "аажим …х"),
      w("venir + gerundio", "бэнир + хэрундио", "to have been doing up to now", "…ж ирсэн"),
      w("envejecer", "энбэхэсэр", "to age", "хөгшрөх"),
      w("aumentar", "аументар", "to increase", "нэмэгдэх"),
      w("la tendencia", "ла тэндэнсиа", "trend", "чиг хандлага"),
    ],
    examples: [
      ex("Llevo tres años estudiando español.", "йэбо трэс аньос эстудиандо эспаньоль", "Би гурван жил испани хэл сурч байна."),
      ex("Sigo sin entender la política de vivienda.", "сиго син энтэндэр ла политика дэ бибиэнда", "Би орон сууцны бодлогыг одоо ч ойлгохгүй байна."),
      ex("La población va envejeciendo.", "ла побласион ба энбэхэсиэндо", "Хүн ам аажим хөгшрөж байна."),
      ex("Los alquileres vienen subiendo desde hace años.", "лос алькилэрэс бьенэн субиэндо дэсдэ асэ аньос", "Түрээс олон жилийн турш өсөж ирсэн."),
    ],
    quiz: quiz([
      q("q1", s("___ dos horas esperando el autobús."), [s("Voy"), s("Llevo"), s("Vengo")], 1),
      q("q2", bi("“Sigo sin saberlo” means…", "“Sigo sin saberlo” гэдэг нь…"), [bi("I still don't know", "Би одоо ч мэдэхгүй байна"), bi("I follow him", "Би түүнийг дагаж байна"), bi("I keep knowing", "Би мэдсээр байна")], 0),
      q("q3", s("La situación ___ empeorando poco a poco."), [s("va"), s("lleva"), s("sigue sin")], 0),
      q("q4", s("Mis abuelos ___ viviendo en el pueblo."), [s("llevan"), s("siguen"), s("vienen a")], 1),
    ]),
  },
);

const llegarPonerse = lesson(
  "b2x-llegar-a-ponerse-a",
  bi("Beginnings, ends and limits: ponerse a, llegar a, estar a punto de", "Эхлэл, төгсгөл, хязгаар: ponerse a, llegar a, estar a punto de"),
  bi("Periphrases that tell the phase of an action.", "Үйлдлийн шатыг заадаг perífrasis."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Start, near-start and end", "Эхлэх, эхлэхийн өмнө, дуусах"),
        bi(
          "Start: empezar a / comenzar a (neutral), ponerse a (suddenly, with energy): De repente se puso a llover. echarse a (sudden: reír, llorar, correr): Se echó a reír. romper a: Rompió a llorar. ir a + infinitive: planned future.\nAbout to: estar a punto de + infinitive: Estoy a punto de salir. (also por poco + present: Por poco me caigo.)\nResult after effort: llegar a + infinitive (to reach the point of): Llegó a ser presidente. Llegué a pensar que no volvería. (Also: No llegó a terminar la carrera.)\nEnd: dejar de, terminar de, acabar de, acabar + gerund (to end up): Acabó viviendo en otro país. terminar por + infinitive: Terminó por aceptar.",
          "Эхлэх: empezar a / comenzar a (төвийг сахисан), ponerse a (гэнэт, эрч хүчтэй): De repente se puso a llover (Гэнэт бороо орж эхэлсэн). echarse a (гэнэт: инээх, уйлах, гүйх): Se echó a reír (Тэр инээж эхэлсэн). romper a: Rompió a llorar (Уйлж эхэлсэн). ir a + инфинитив: төлөвлөсөн ирээдүй.\nЭхлэх дөхсөн: estar a punto de + инфинитив: Estoy a punto de salir (Би гарах гэж байна). (Мөн por poco + одоо цаг: Por poco me caigo — унах дөхсөн.)\nЧармайсны дараа хүрэх: llegar a + инфинитив (…хүртэл хүрэх): Llegó a ser presidente (Ерөнхийлөгч хүртэл болсон). Llegué a pensar que no volvería (Тэр буцаж ирэхгүй гэж хүртэл бодсон). (Мөн: No llegó a terminar la carrera — их сургуулиа дүүргэж амжаагүй.)\nДуусах: dejar de, terminar de, acabar de, acabar + gerundio (эцэстээ …): Acabó viviendo en otro país (Эцэст нь өөр улсад амьдарсан). terminar por + инфинитив: Terminó por aceptar (Эцэст нь зөвшөөрсөн).",
        ),
      ),
      text(
        bi("Choosing the right one", "Зөв сонголт"),
        bi(
          "Empezar a describes any start; ponerse a stresses suddenness or decision. Llegar a implies a surprising limit; it often appears with a negative to say “didn't manage to”: No llegué a verlo. Estar a punto de is always a near future, never a distant plan. Compare: Voy a cenar (plan) / Estoy a punto de cenar (right now).",
          "Empezar a нь ямар ч эхлэлийг, ponerse a нь гэнэт эсвэл шийдэмгий эхлэхийг онцолно. Llegar a нь гайхмаар хязгаарт хүрэхийг заана; сөрөг хэлбэрээр “амжсангүй” гэсэн утга өгнө: No llegué a verlo (Би түүнийг хараад амжсангүй). Estar a punto de үргэлж ойрын ирээдүй, хол төлөвлөгөө биш. Харьцуул: Voy a cenar (төлөвлөгөө) / Estoy a punto de cenar (яг одоо).",
        ),
      ),
    ],
    vocabulary: [
      w("ponerse a", "понэрсэ а", "to start suddenly", "гэнэт эхлэх"),
      w("echarse a", "этчарсэ а", "to burst out", "тэсрэн эхлэх"),
      w("romper a", "ромпэр а", "to burst into", "хөдөлж эхлэх"),
      w("estar a punto de", "эстар а пунто дэ", "to be about to", "…х дөхсөн байх"),
      w("llegar a", "йэгар а", "to get to the point of", "…хүртэл хүрэх"),
      w("acabar + gerundio", "акабар + хэрундио", "to end up doing", "эцэстээ …х"),
      w("terminar por", "тэрминар пор", "to end by", "эцэст нь …х"),
      w("por poco", "пор поко", "almost", "бараг"),
    ],
    examples: [
      ex("Al oír la noticia, se echó a llorar.", "аль оир ла нотисиа, сэ этчо а йорар", "Мэдээг сонсоод тэр уйлж эхэлсэн."),
      ex("Estoy a punto de salir; llámame luego.", "эстой а пунто дэ салир; йамамэ луэго", "Би гарах дөхөж байна; дараа залга."),
      ex("Llegó a dirigir una gran empresa.", "йэго а дирихир уна гран эмпрэса", "Тэр том компанийг удирдах хүртлээ хүрсэн."),
      ex("Después de mucho dudar, terminó por aceptar el trabajo.", "дэспуэс дэ мучо дудар, тэрмино пор асэптар эль трабахо", "Нилээд эргэлзсэний эцэст тэр ажлыг зөвшөөрсөн."),
    ],
    quiz: quiz([
      q("q1", s("Cuando vio a su hermano, ___ reír."), [s("se echó a"), s("llegó a"), s("dejó de")], 0),
      q("q2", bi("“Estoy a punto de llamarte” means…", "“Estoy a punto de llamarte” гэдэг нь…"), [bi("I'm about to call you", "Би чам руу залгах дөхсөн"), bi("I have just called you", "Би чам руу саяхан залгасан"), bi("I'll never call you", "Би хэзээ ч залгахгүй")], 0),
      q("q3", s("No ___ a conocerlo bien."), [s("llegué"), s("fui"), s("puse")], 0),
      q("q4", s("De repente, el niño se ___ a correr."), [s("echó"), s("puso"), s("llegó")], 1),
    ]),
  },
);

const conectoresContraste = lesson(
  "b2x-conectores-contraste",
  bi("Connectors of contrast: sin embargo, no obstante, aunque", "Эсрэг холбоос үгс: sin embargo, no obstante, aunque"),
  bi("Link ideas that go against each other.", "Бие биедээ эсрэг санааг холбох."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Contrast and concession", "Эсэргүүцэл ба зөвшөөрөл"),
        bi(
          "Contrast between sentences (put a comma after): sin embargo, no obstante (more formal), en cambio (by contrast), por el contrario, ahora bien (however, let's be clear).\n\nLa migración aporta riqueza. Sin embargo, también plantea retos. / Los salarios han subido; no obstante, los precios han subido más.\n\nWithin a sentence: pero, aunque, a pesar de (que), si bien (although, formal). Aunque + indicative for a fact: Aunque llueve, salimos. Aunque + subjunctive for hypothetical/irrelevant: Aunque llueva, saldremos. A pesar de + noun/infinitive: A pesar del frío, salimos. A pesar de que + indicative: A pesar de que hacía frío, salimos.",
          "Өгүүлбэр хоорондын эсрэг: sin embargo (гэсэн хэдий ч), no obstante (албан), en cambio (харин), por el contrario (эсрэгээрээ), ahora bien (гэхдээ) — дараа нь таслал тавина.\n\nLa migración aporta riqueza. Sin embargo, también plantea retos (Цагаачлал баялаг нэмдэг. Гэсэн хэдий ч бэрхшээл ч дагуулдаг). Los salarios han subido; no obstante, los precios han subido más (Цалин нэмэгдсэн; гэвч үнэ илүү өссөн).\n\nӨгүүлбэр дотор: pero, aunque, a pesar de (que), si bien (хэдий ч, албан). Aunque + indicativo (баримт): Aunque llueve, salimos (Бороо орж байгаа ч бид гарна). Aunque + subjuntivo (таамаг/хамаагүй): Aunque llueva, saldremos (Бороо орсон ч гарна). A pesar de + нэр үг/инфинитив: A pesar del frío, salimos. A pesar de que + indicativo: A pesar de que hacía frío, salimos.",
        ),
      ),
      note(bi("Si bien + indicative: Si bien es cierto que hay problemas, también hay soluciones.", "Si bien + indicativo: Si bien es cierto que hay problemas, también hay soluciones.")),
    ],
    vocabulary: [
      w("sin embargo", "син эмбарго", "however", "гэсэн хэдий ч"),
      w("no obstante", "но обстантэ", "nevertheless", "гэвч"),
      w("en cambio", "эн камбио", "on the other hand, by contrast", "харин"),
      w("por el contrario", "пор эль контрарио", "on the contrary", "эсрэгээрээ"),
      w("a pesar de", "а пэсар дэ", "despite", "…хэдий ч"),
      w("si bien", "си биэн", "although", "хэдий ч"),
      w("el reto", "эль рэто", "challenge", "сорилт"),
      w("la desigualdad", "ла дэсигуальдад", "inequality", "тэгш бус байдал"),
    ],
    examples: [
      ex("La economía crece; sin embargo, la desigualdad aumenta.", "ла экономиа кросэ; син эмбарго, ла дэсигуальдад аумэнта", "Эдийн засаг өсч байна; гэсэн хэдий ч тэгш бус байдал нэмэгдэж байна."),
      ex("A pesar de las dificultades, muchos jóvenes emigran con ilusión.", "а пэсар дэ лас дификультадэс, мучос хобэнэс эмигран кон илюсион", "Хүндрэлийг үл харгалзан олон залуус итгэл найдвараар цагаачилдаг."),
      ex("Aunque sea difícil, merece la pena.", "аункэ сэа дифисиль, мэрэсэ ла пэна", "Хэцүү байсан ч үнэ цэнэтэй."),
      ex("En la ciudad hay trabajo; en cambio, en el campo hay poco.", "эн ла сиудад ай трабахо; эн камбио, эн эль кампо ай поко", "Хотод ажил бий; харин хөдөө бага."),
    ],
    quiz: quiz([
      q("q1", s("Hace sol; ___, hace mucho frío."), [s("por lo tanto"), s("no obstante"), s("es decir")], 1),
      q("q2", s("Aunque ___ mucho dinero, no sería feliz. (hypothetical)"), [s("tengo"), s("tuviera"), s("tendré")], 1),
      q("q3", s("A pesar ___ lluvia, fuimos a la manifestación."), [s("de la"), s("que la"), s("la")], 0),
      q("q4", bi("“En cambio” introduces…", "“En cambio” нь юуг оруулах вэ?"), [bi("a result", "үр дагавар"), bi("a contrast", "эсрэгцэл"), bi("an example", "жишээ")], 1),
    ]),
  },
);

const conectoresConsecuencia = lesson(
  "b2x-conectores-consecuencia",
  bi("Connectors of consequence and explanation: por lo tanto, es decir", "Үр дагавар, тайлбарын холбоос: por lo tanto, es decir"),
  bi("Draw conclusions, rephrase and organise your discourse.", "Дүгнэлт хийх, дахин илэрхийлэх, яриагаа бүтэцлэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Consequence and explanation", "Үр дагавар ба тайлбар"),
        bi(
          "Consequence: por lo tanto, por consiguiente (formal), así que (neutral), por eso, de modo que, en consecuencia, entonces (spoken).\nExplanation / rephrasing: es decir, o sea (spoken), esto es, en otras palabras.\nExemplifying: por ejemplo, en particular, sobre todo.\nOrdering: en primer lugar, en segundo lugar, por último, para empezar.\nConcluding: en definitiva, en resumen, en conclusión, a fin de cuentas, al fin y al cabo.\n\nLa natalidad baja; por lo tanto, la población envejece. Muchos jóvenes se van, es decir, emigran en busca de trabajo.",
          "Үр дагавар: por lo tanto (тиймээс), por consiguiente (албан), así que (төвийг сахисан), por eso, de modo que, en consecuencia, entonces (ярианы).\nТайлбар / өөрөөр хэлэх: es decir (өөрөөр хэлбэл), o sea (ярианы), esto es, en otras palabras.\nЖишээ: por ejemplo, en particular (тухайлбал), sobre todo (ялангуяа).\nДараалал: en primer lugar, en segundo lugar, por último, para empezar.\nДүгнэх: en definitiva, en resumen, en conclusión, a fin de cuentas, al fin y al cabo.\n\nLa natalidad baja; por lo tanto, la población envejece (Төрөлт буурч байна; тиймээс хүн ам хөгшрөх болно). Muchos jóvenes se van, es decir, emigran en busca de trabajo (Олон залуус явдаг, өөрөөр хэлбэл ажил хайж цагаачилдаг).",
        ),
      ),
      text(
        bi("Mood after connectors", "Холбоосын дараах хэлбэр"),
        bi(
          "Most of these take the indicative. But de modo que + subjunctive expresses purpose (Habla despacio de modo que te entiendan), while de modo que + indicative expresses result. De ahí que always takes the subjunctive. Punctuation: put a comma after the connector at the start of a sentence: Por lo tanto, debemos actuar.",
          "Ихэнх нь indicativo авна. Харин de modo que + subjuntivo нь зорилго (Habla despacio de modo que te entiendan — чамайг ойлгохоор удаан ярь), de modo que + indicativo нь үр дагавар илэрхийлнэ. De ahí que үргэлж subjuntivo авна. Өгүүлбэрийн эхэнд байвал холбоосын дараа таслал тавина: Por lo tanto, debemos actuar (Тиймээс бид үйлдэх ёстой).",
        ),
      ),
    ],
    vocabulary: [
      w("por lo tanto", "пор ло танто", "therefore", "тиймээс"),
      w("por consiguiente", "пор консигиэнтэ", "consequently", "иймээс"),
      w("es decir", "эс дэсир", "that is", "өөрөөр хэлбэл"),
      w("o sea", "о сэа", "I mean", "гэхдээ гэвэл"),
      w("en definitiva", "эн дэфинитиба", "in short", "эцэст нь"),
      w("al fin y al cabo", "аль фин и аль кабо", "after all", "эцсийн дүндээ"),
      w("la natalidad", "ла наталидад", "birth rate", "төрөлт"),
      w("emigrar", "эмиграр", "to emigrate", "цагаачлан гарах"),
      w("sobre todo", "собрэ тодо", "above all", "ялангуяа"),
    ],
    examples: [
      ex("La natalidad ha bajado; por lo tanto, la población envejece.", "ла наталидад а бахадо; пор ло танто, ла побласион энбэхэсэ", "Төрөлт буурсан; тиймээс хүн ам хөгшрөх болно."),
      ex("Es un trabajo temporal, es decir, no tiene contrato fijo.", "эс ун трабахо тэмпорал, эс дэсир, но тиэнэ контрато фихо", "Энэ бол түр ажил, өөрөөр хэлбэл байнгын гэрээгүй."),
      ex("En definitiva, la integración es cosa de todos.", "эн дэфинитиба, ла интэграсион эс коса дэ тодос", "Эцэст нь, нэгдэл бол бүгдийн хэрэг."),
      ex("Habla despacio de modo que todos te entiendan.", "абла дэспасио дэ модо кэ тодос тэ энтиэндан", "Бүгд чамайг ойлгохоор удаан ярь."),
    ],
    quiz: quiz([
      q("q1", bi("Which connector means “that is”?", "Аль холбоос “өөрөөр хэлбэл” гэсэн утгатай вэ?"), [s("sin embargo"), s("es decir"), s("sobre todo")], 1),
      q("q2", s("Llovía mucho; ___, cancelamos la excursión."), [s("no obstante"), s("a pesar de"), s("por consiguiente")], 2),
      q("q3", bi("Which one always takes the subjunctive?", "Аль нь үргэлж subjuntivo авдаг вэ?"), [s("así que"), s("de ahí que"), s("por eso")], 1),
      q("q4", bi("To conclude a text you could use…", "Бичвэрийг дүгнэхэд хэрэглэж болох нь…"), [s("en definitiva"), s("para empezar"), s("en cambio")], 0),
    ]),
  },
);

const lecturaMigracion = lesson(
  "b2x-lectura-migracion",
  bi("Reading: a migration story", "Унших: цагаачлалын түүх"),
  bi("A first-person account using periphrases and connectors.", "Perífrasis, холбоос үг бүхий эхний хүний өгүүлэмж."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Text: “Llevo diez años aquí”", "Эх: “Llevo diez años aquí”"),
        bi(
          "Me llamo Naranchimeg y llevo diez años viviendo en Valencia. Cuando llegué, no hablaba ni una palabra de español; no obstante, a los pocos meses ya me había puesto a estudiar con una profesora del barrio. Al principio estaba a punto de volver a casa varias veces: echaba de menos a mi familia, el idioma me parecía imposible y el trabajo era duro. Sin embargo, fui mejorando poco a poco.\n\nHoy trabajo en una oficina y sigo estudiando por las tardes. Hay quien cree que los inmigrantes quitan puestos de trabajo; en cambio, los estudios demuestran que la mayoría aporta más de lo que recibe. Es decir, la migración no es un problema, sino una oportunidad, siempre que haya políticas de integración.\n\nLlegué a pensar que nunca me sentiría en casa. Ahora, en cambio, tengo amigos de muchos países y, aunque a veces añoro mi país, ya no me planteo volver. En definitiva, he terminado por sentirme de aquí y de allí.",
          "Me llamo Naranchimeg y llevo diez años viviendo en Valencia. Cuando llegué, no hablaba ni una palabra de español; no obstante, a los pocos meses ya me había puesto a estudiar con una profesora del barrio. Al principio estaba a punto de volver a casa varias veces: echaba de menos a mi familia, el idioma me parecía imposible y el trabajo era duro. Sin embargo, fui mejorando poco a poco. (Намайг Наранчимэг гэдэг, би Валенсид арван жил амьдарч байна. Ирэхдээ нэг ч үг испаниар мэддэггүй байв; гэвч хэдхэн сарын дараа хөршийн нэг багшаас сурч эхэлсэн. Эхэндээ хэд хэдэн удаа буцах дөхсөн: гэр бүлээ санасан, хэл нь боломжгүй мэт санагдаж, ажил хүнд байлаа. Гэсэн хэдий ч аажим сайжирсан.)\n\nHoy trabajo en una oficina y sigo estudiando por las tardes. Hay quien cree que los inmigrantes quitan puestos de trabajo; en cambio, los estudios demuestran que la mayoría aporta más de lo que recibe. Es decir, la migración no es un problema, sino una oportunidad, siempre que haya políticas de integración. (Одоо албан газар ажиллаж, үдээс хойш сурсаар байна. Цагаачид ажлын байр булаадаг гэж үздэг хүмүүс бий; харин судалгаагаар ихэнх нь авсанаасаа илүү өгдөг нь батлагдсан. Өөрөөр хэлбэл цагаачлал асуудал биш, нэгдлийн бодлого байвал боломж юм.)\n\nLlegué a pensar que nunca me sentiría en casa. Ahora, en cambio, tengo amigos de muchos países y, aunque a veces añoro mi país, ya no me planteo volver. En definitiva, he terminado por sentirme de aquí y de allí. (Хэзээ ч гэртээ байгаа мэт санагдахгүй гэж хүртэл бодож байсан. Одоо харин олон орны найзтай, заримдаа эх орноо санадаг ч буцахаа бодохоо больсон. Эцэст нь би энд ч, тэнд ч харьяалагдах мэт мэдрэх болсон.)",
        ),
      ),
    ],
    vocabulary: [
      w("el inmigrante", "эль иммиграйтэ", "immigrant", "цагаач"),
      w("echar de menos", "этчар дэ мэнос", "to miss", "санах"),
      w("añorar", "аньорар", "to long for", "санаж гуних"),
      w("aportar", "апортар", "to contribute", "хувь нэмэр оруулах"),
      w("la integración", "ла интэграсион", "integration", "нэгдэл, дасан зохицох"),
      w("plantearse", "плантэарсэ", "to consider", "бодож үзэх"),
      w("la oportunidad", "ла опортунидад", "opportunity", "боломж"),
      w("el puesto de trabajo", "эль пуэсто дэ трабахо", "job position", "ажлын байр"),
    ],
    examples: [
      ex("Llevo diez años viviendo aquí.", "йэбо диэс аньос бибиэндо аки", "Би энд арван жил амьдарч байна."),
      ex("Estuve a punto de volver, pero seguí adelante.", "эстубэ а пунто дэ болбэр, пэро сэги адэланте", "Буцах дөхсөн ч урагшилсан."),
      ex("La migración no es un problema, sino una oportunidad.", "ла мигрэсион но эс ун проблэма, сино уна опортунидад", "Цагаачлал асуудал биш, харин боломж юм."),
      ex("He terminado por sentirme de aquí.", "э тэрминадо пор сэнтирмэ дэ аки", "Би эцэстээ энд харьяалагдах мэт мэдэрсэн."),
    ],
    quiz: quiz([
      q("q1", bi("How long has Naranchimeg lived in Valencia?", "Наранчимэг Валенсид хэдэн жил амьдарсан бэ?"), [bi("Two years", "Хоёр жил"), bi("Ten years", "Арван жил"), bi("Twenty years", "Хорин жил")], 1),
      q("q2", bi("What does “es decir” do in the text?", "Эхэд “es decir” ямар үүрэгтэй вэ?"), [bi("It rephrases the previous idea", "Өмнөх санааг өөрөөр илэрхийлнэ"), bi("It introduces a contrast", "Эсрэг санаа оруулна"), bi("It starts a new topic", "Шинэ сэдэв эхлүүлнэ")], 0),
      q("q3", bi("“Estaba a punto de volver” means…", "“Estaba a punto de volver” гэдэг нь…"), [bi("she was about to go back", "тэр буцах дөхсөн байсан"), bi("she had just come back", "тэр саяхан буцсан"), bi("she never went back", "тэр хэзээ ч буцаагүй")], 0),
      q("q4", bi("What does she think now about feeling at home?", "Одоо гэртээ байгаа мэт мэдрэх талаар юу гэж бодож байна?"), [bi("She feels from here and there", "Энд ч тэнд ч харьяалагдах мэт"), bi("She wants to leave", "Явахыг хүсэж байна"), bi("She feels like a stranger", "Танихгүй хүн мэт")], 0),
    ]),
  },
);

const module9 = mod(
  9,
  "sociedad-y-cambio",
  bi("Society and change", "Нийгэм ба өөрчлөлт"),
  bi("Periphrases with the gerund and with a, and discourse connectors, applied to migration and social change.", "Gerundio болон a-тай perífrasis, яриаг холбох үгс — цагаачлал ба нийгмийн өөрчлөлтөд хэрэглэсэн."),
  [gerundioPerifrasis, llegarPonerse, conectoresContraste, conectoresConsecuencia, lecturaMigracion],
);

/* ───────────── Module 10 — Review and assessment ───────────── */

const repasoModos = lesson(
  "b2x-repaso-subjuntivo-y-condicionales",
  bi("Review 1: subjunctive, conditionals and wishes", "Давтлага 1: subjuntivo, нөхцөл ба хүсэл"),
  bi("Modules 1–5 in one page: imperfect subjunctive, perfect tenses of the future, unreal conditions, relatives, ojalá.", "1–5-р модуль нэг хуудсанд: imperfecto de subjuntivo, төгс ирээдүй, бодит бус нөхцөл, харьяа өгүүлбэр, ojalá."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("Summary table", "Товчоон хүснэгт"),
        bi(
          "Imperfect subjunctive: -ra form (hablara, comiera, tuviera). Used after past triggers and in si-clauses: Quería que vinieras.\nFuturo perfecto: habré + participle (assumption or future finished action): Para mayo habré terminado. Ya habrá llegado.\nCondicional compuesto: habría + participle (past in the future, regret): Habría ido, pero estaba enfermo.\nConditionals: real: si + present → present/future (Si llueve, nos quedamos). Unlikely: si + imperfect subjunctive → condicional (Si tuviera tiempo, viajaría). Impossible past: si + pluscuamperfecto de subjuntivo → condicional compuesto (Si hubiera estudiado, habría aprobado).\nRelatives: known → indicative (Tengo un amigo que habla chino); unknown or non-existent → subjunctive (Busco a alguien que hable chino. No hay nadie que sepa).\nConcessives: aunque + indicative (fact) / subjunctive (hypothetical or irrelevant).\nWishes: Ojalá + presente de subjuntivo (possible), + imperfecto (unlikely), + pluscuamperfecto (impossible past): Ojalá hubiera venido.",
          "Imperfecto de subjuntivo: -ra хэлбэр (hablara, comiera, tuviera). Өнгөрсөн цагийн гүйцэтгэгч үйл үг ба si өгүүлбэрт: Quería que vinieras (Чамайг ирээсэй гэж хүссэн).\nFuturo perfecto: habré + participio (таамаг эсвэл ирээдүйд дууссан үйлдэл): Para mayo habré terminado (5 сар гэхэд дуусгасан байх болно). Ya habrá llegado (Аль хэдийн ирсэн байх).\nCondicional compuesto: habría + participio (өнгөрсөн, харамсал): Habría ido, pero estaba enfermo (Явах байсан ч өвчтэй байсан).\nНөхцөл: бодит: si + presente → presente/futuro (Si llueve, nos quedamos). Магадлал багатай: si + imperfecto de subjuntivo → condicional (Si tuviera tiempo, viajaría). Өнгөрсөнд боломжгүй: si + pluscuamperfecto de subjuntivo → condicional compuesto (Si hubiera estudiado, habría aprobado).\nХарьяа өгүүлбэр: мэдэгдсэн → indicativo (Tengo un amigo que habla chino); үл мэдэгдэх эсвэл байхгүй → subjuntivo (Busco a alguien que hable chino. No hay nadie que sepa).\nЭсрэг өгүүлбэр: aunque + indicativo (баримт) / subjuntivo (таамаг, хамаагүй).\nХүсэл: Ojalá + presente de subjuntivo (болох боломжтой), + imperfecto (магадлал багатай), + pluscuamperfecto (өнгөрсөнд боломжгүй): Ojalá hubiera venido (Ирсэн бол ямар сайн байсан бол).",
        ),
      ),
      text(
        bi("Common mistakes", "Түгээмэл алдаа"),
        bi(
          "Never use the future or the conditional after si in a real or unreal condition: Si tendría tiempo is wrong; say Si tuviera tiempo. Do not use the indicative after no creo que. Do not forget the personal “a” in busco a alguien. Remember the accents: habría, habrá, tuviéramos.",
          "Бодит эсвэл бодит бус нөхцөлд si-ийн дараа future, conditional хэзээ ч хэрэглэж болохгүй: Si tendría tiempo буруу, Si tuviera tiempo гэж хэл. No creo que-ийн дараа indicativo хэрэглэж болохгүй. Busco a alguien-д “a”-г мартаж болохгүй. Өргөлтийг санаарай: habría, habrá, tuviéramos.",
        ),
      ),
    ],
    vocabulary: [
      w("si + imperfecto", "си + имперфэкто", "if + imperfect subjunctive", "хэрэв + imperfecto de subjuntivo"),
      w("habría + participio", "абриа + партисипио", "would have", "…сан байх байсан"),
      w("habré + participio", "абрэ + партисипио", "will have", "…сан байх болно"),
      w("ojalá", "охала", "I hope / if only", "…сан болоосой"),
      w("aunque", "аункэ", "although", "хэдий ч"),
      w("el arrepentimiento", "эль аррэпэнтимиэнто", "regret", "харамсал"),
      w("la hipótesis", "ла ипотэсис", "hypothesis", "таамаг"),
      w("el deseo", "эль дэсэо", "wish", "хүсэл"),
    ],
    examples: [
      ex("Si tuviera más tiempo, aprendería otro idioma.", "си тувиэра мас тиэмпо, апрэндэриа отро идиома", "Илүү цаг байсан бол өөр хэл сурах байсан."),
      ex("Si hubiera salido antes, habría llegado a tiempo.", "си убиэра салидо антэс, абриа йэгадо а тиэмпо", "Эрт гарсан бол цагтаа ирэх байсан."),
      ex("Busco un piso que tenga terraza.", "буско ун писо кэ тэнга тэрраса", "Тагттай байр хайж байна."),
      ex("Ojalá hubiera estudiado más.", "охала убиэра эстудиадо мас", "Илүү их сурсан бол ямар сайн байсан бол."),
    ],
    quiz: quiz([
      q("q1", s("Si ___ rico, daría la vuelta al mundo."), [s("soy"), s("fuera"), s("sería")], 1),
      q("q2", s("Si hubiera estudiado, ___ el examen."), [s("aprobaría"), s("aprobé"), s("habría aprobado")], 2),
      q("q3", s("No hay nadie que ___ hablar mongol aquí."), [s("sabe"), s("sepa"), s("sabrá")], 1),
      q("q4", bi("“Para junio habré terminado el curso” expresses…", "“Para junio habré terminado el curso” нь…"), [bi("a past habit", "өнгөрсөн зуршил"), bi("an action finished before a future point", "ирээдүйн цэгээс өмнө дууссан үйлдэл"), bi("a polite request", "эелдэг хүсэлт")], 1),
    ]),
  },
);

const repasoEstilo = lesson(
  "b2x-repaso-pasiva-estilo-y-perifrasis",
  bi("Review 2: reported speech, passives, ser/estar, periphrases, connectors", "Давтлага 2: шууд бус яриа, сул хэв, ser/estar, perífrasis, холбоос"),
  bi("Modules 6–9 in one page, plus a mixed practice.", "6–9-р модуль нэг хуудсанд, холимог дасгалтай."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("Summary", "Товчоон"),
        bi(
          "Reported speech: past reporting verb → tenses shift (presente → imperfecto, futuro → condicional, perfecto/indefinido → pluscuamperfecto, presente de subj. → imperfecto de subj.); time words change (mañana → al día siguiente).\nReporting verbs: aconsejar/pedir/exigir que + subjunctive; negar que + subjunctive; reconocer/afirmar que + indicative; negarse a + infinitive.\nPassive: ser + participle + por (written, formal); se + verb (reflexive passive, no agent); impersonal se (Se dice que… / Se busca a los culpables).\nSer/estar: ser listo/estar listo, ser aburrido/estar aburrido; estar + participle = result (La puerta está cerrada).\nPeriphrases: llevar + gerund, seguir + gerund/sin + infinitive, ir/venir + gerund, ponerse a, llegar a, estar a punto de, acabar + gerund.\nConnectors: sin embargo, no obstante, en cambio; por lo tanto, por consiguiente; es decir, o sea; en definitiva.",
          "Шууд бус яриа: өнгөрсөн цагийн дамжуулагч үйл үг → цаг шилжинэ (presente → imperfecto, futuro → condicional, perfecto/indefinido → pluscuamperfecto, presente de subj. → imperfecto de subj.); цагийн үгс өөрчлөгдөнө (mañana → al día siguiente).\nДамжуулагч үйл үгс: aconsejar/pedir/exigir que + subjuntivo; negar que + subjuntivo; reconocer/afirmar que + indicativo; negarse a + инфинитив.\nСул хэв: ser + participio + por (бичгийн, албан); se + үйл үг (pasiva refleja, үйлдэгчгүй); хүнгүй se (Se dice que… / Se busca a los culpables).\nSer/estar: ser listo/estar listo, ser aburrido/estar aburrido; estar + participio = үр дүн (La puerta está cerrada).\nPerífrasis: llevar + gerundio, seguir + gerundio/sin + инфинитив, ir/venir + gerundio, ponerse a, llegar a, estar a punto de, acabar + gerundio.\nХолбоос: sin embargo, no obstante, en cambio; por lo tanto, por consiguiente; es decir, o sea; en definitiva.",
        ),
      ),
      text(
        bi("Mixed practice", "Холимог дасгал"),
        bi(
          "Transform: “Mañana presentaré el informe” → Dijo que presentaría el informe al día siguiente. “Cerrad las ventanas” → Nos pidió que cerráramos las ventanas.\nChoose: La ley fue aprobada (action) / La ley está aprobada (result). Se venden pisos / Los pisos son vendidos por la agencia.\nLink: Llueve mucho. (+ sin embargo) No suspendemos el partido. → Llueve mucho; sin embargo, no suspendemos el partido.",
          "Хувиргах: “Mañana presentaré el informe” → Dijo que presentaría el informe al día siguiente (Маргааш нь тайланг танилцуулна гэж хэлсэн). “Cerrad las ventanas” → Nos pidió que cerráramos las ventanas.\nСонгох: La ley fue aprobada (үйлдэл) / La ley está aprobada (үр дүн). Se venden pisos / Los pisos son vendidos por la agencia.\nХолбох: Llueve mucho. (+ sin embargo) No suspendemos el partido. → Llueve mucho; sin embargo, no suspendemos el partido (Бороо их орж байна; гэсэн хэдий ч тэмцээнийг цуцлахгүй).",
        ),
      ),
    ],
    vocabulary: [
      w("al día siguiente", "аль диа сигиэнтэ", "the next day", "маргааш нь"),
      w("negarse a", "нэгарсэ а", "to refuse to", "татгалзах"),
      w("estar listo", "эстар листо", "to be ready", "бэлэн байх"),
      w("ser listo", "сэр листо", "to be clever", "ухаалаг байх"),
      w("llegar a", "йэгар а", "to get to the point of", "…хүртэл хүрэх"),
      w("sin embargo", "син эмбарго", "however", "гэсэн хэдий ч"),
      w("por consiguiente", "пор консигиэнтэ", "consequently", "иймээс"),
      w("en definitiva", "эн дэфинитиба", "in short", "эцэст нь"),
    ],
    examples: [
      ex("Me dijo que me llamaría al día siguiente.", "мэ дихо кэ мэ йамариа аль диа сигиэнтэ", "Тэр маргааш нь над руу залгана гэж хэлсэн."),
      ex("Se negó a firmar, aunque se lo pidieron varias veces.", "сэ нэго а фирмар, аункэ сэ ло пидиэрон бариас бэсэс", "Хэд хэдэн удаа гуйсан ч тэр гарын үсэг зурахаас татгалзсан."),
      ex("La tienda está cerrada porque fue vendida en enero.", "ла тиэнда эста сэррада паркэ фуэ бэндида эн энэро", "Дэлгүүр 1-р сард зарагдсан тул хаалттай байна."),
      ex("Llevo años sin viajar; por lo tanto, voy a ahorrar.", "йэбо аньос син биахар; пор ло танто, бой а ахоррар", "Би олон жил аялаагүй; тиймээс хадгалах гэж байна."),
    ],
    quiz: quiz([
      q("q1", bi("“Ayer perdí las llaves.” → Dijo que ___ las llaves el día anterior.", "“Ayer perdí las llaves.” → Dijo que ___ las llaves el día anterior."), [s("perdió"), s("había perdido"), s("perdía")], 1),
      q("q2", s("El museo ___ abierto hasta las ocho."), [s("es"), s("está"), s("fue")], 1),
      q("q3", s("Me aconsejó que ___ más agua."), [s("bebo"), s("beba"), s("bebiera")], 2),
      q("q4", bi("Which sentence uses the reflexive passive correctly?", "Аль өгүүлбэр pasiva refleja-г зөв хэрэглэсэн бэ?"), [s("Se habla varios idiomas."), s("Se hablan varios idiomas."), s("Se hablamos varios idiomas.")], 1),
    ]),
  },
);

const textoArgumentativo = lesson(
  "b2x-texto-argumentativo",
  bi("Writing: the argumentative text (DELE B2 style)", "Бичих: аргументат бичвэр (DELE B2 хэлбэр)"),
  bi("Plan, write and check an opinion text of 150–200 words.", "150–200 үгтэй байр суурийн бичвэр төлөвлөх, бичих, шалгах."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("Structure", "Бүтэц"),
        bi(
          "A DELE B2 opinion text has four parts.\n1. Introduction: present the topic and your position. Hoy en día se discute mucho si… En mi opinión…\n2. Argument 1 with an example: En primer lugar, … Por ejemplo, …\n3. Argument 2 and a counter-argument: Por otro lado, … Es cierto que…, sin embargo, …\n4. Conclusion: En definitiva, … Por lo tanto, creo que…\n\nUse paragraphs, connectors, a variety of verb forms (subjunctive after opinions, conditionals, passives) and formal register: no contractions of speech, no slang.",
          "DELE B2 байр суурийн бичвэр дөрвөн хэсэгтэй.\n1. Оршил: сэдвийг танилцуулж, байр сууриа илэрхийл. Hoy en día se discute mucho si… (Өнөө үед …эсэхийг их мэтгэдэг) En mi opinión… (Миний бодлоор…)\n2. Эхний аргумент ба жишээ: En primer lugar, … Por ejemplo, …\n3. Хоёр дахь аргумент ба эсрэг аргумент: Por otro lado, … Es cierto que…, sin embargo, …\n4. Дүгнэлт: En definitiva, … Por lo tanto, creo que…\n\nМөр шилжүүл, холбоос үг, олон янзын үйл үгийн хэлбэр (бодол санааны дараа subjuntivo, conditional, сул хэв) хэрэглэ, албан ёсны хэлээр бич: ярианы товчлол, бүдүүлэг үг хэрэглэхгүй.",
        ),
      ),
      text(
        bi("Model text", "Загвар бичвэр"),
        bi(
          "¿Deberían los jóvenes estudiar en el extranjero?\n\nHoy en día se discute mucho si estudiar fuera es una buena decisión. En mi opinión, es una experiencia muy valiosa, aunque no está al alcance de todos.\n\nEn primer lugar, vivir en otro país permite aprender idiomas con rapidez. Por ejemplo, quien llega a un país sin hablar la lengua se ve obligado a usarla cada día.\n\nPor otro lado, es cierto que el coste es elevado y que muchos jóvenes echan de menos a su familia. Sin embargo, existen becas, de modo que más estudiantes puedan permitírselo si las instituciones las promueven.\n\nEn definitiva, creo que, si los gobiernos ofrecieran más ayudas, la mayoría de los jóvenes aprovecharía esta oportunidad. Por lo tanto, convendría aumentar las becas.",
          "¿Deberían los jóvenes estudiar en el extranjero? (Залуус гадаадад сурах ёстой юу?)\n\nHoy en día se discute mucho si estudiar fuera es una buena decisión. En mi opinión, es una experiencia muy valiosa, aunque no está al alcance de todos. (Өнөө үед гадаадад сурах нь зөв шийдвэр мөн эсэхийг их мэтгэдэг. Миний бодлоор үнэ цэнэтэй туршлага боловч бүх хүнд хүртээмжтэй биш.)\n\nEn primer lugar, vivir en otro país permite aprender idiomas con rapidez. Por ejemplo, quien llega a un país sin hablar la lengua se ve obligado a usarla cada día. (Нэгдүгээрт, өөр улсад амьдрах нь хэл хурдан сурахад тусалдаг. Жишээлбэл хэлгүй ирсэн хүн өдөр бүр хэлийг хэрэглэхээс аргагүй болдог.)\n\nPor otro lado, es cierto que el coste es elevado y que muchos jóvenes echan de menos a su familia. Sin embargo, existen becas, de modo que más estudiantes puedan permitírselo si las instituciones las promueven. (Нөгөө талаас зардал өндөр, олон залуу гэр бүлээ санадаг нь үнэн. Гэвч тэтгэлэг бий, байгууллагууд дэмжвэл илүү олон оюутан төлж чадна.)\n\nEn definitiva, creo que, si los gobiernos ofrecieran más ayudas, la mayoría de los jóvenes aprovecharía esta oportunidad. Por lo tanto, convendría aumentar las becas. (Эцэст нь засгийн газар илүү тусламж үзүүлбэл ихэнх залуус энэ боломжийг ашиглана гэж бодож байна. Тиймээс тэтгэлгийг нэмэгдүүлэх нь зүйтэй.)",
        ),
      ),
      note(bi("Checklist: topic + opinion, two arguments, a counter-argument, conclusion, connectors, 150–200 words, check accents and agreement.", "Шалгах жагсаалт: сэдэв + байр суурь, хоёр аргумент, эсрэг аргумент, дүгнэлт, холбоос үгс, 150–200 үг, өргөлт ба тохироо шалга.")),
    ],
    vocabulary: [
      w("hoy en día", "ой эн диа", "nowadays", "өнөө үед"),
      w("en primer lugar", "эн примэр лугар", "firstly", "нэгдүгээрт"),
      w("por otro lado", "пор отро ладо", "on the other hand", "нөгөө талаас"),
      w("es cierto que", "эс сиэрто кэ", "it is true that", "…нь үнэн"),
      w("al alcance de", "аль алкансэ дэ", "within reach of", "…-д хүртээмжтэй"),
      w("la beca", "ла бэка", "scholarship", "тэтгэлэг"),
      w("aprovechar", "апробэчар", "to take advantage of", "ашиглах"),
      w("convenir", "конбэнир", "to be advisable", "зүйтэй байх"),
    ],
    examples: [
      ex("En mi opinión, la educación debería ser gratuita.", "эн ми опинион, ла эдукасион дэбэриа сэр гратуита", "Миний бодлоор боловсрол үнэ төлбөргүй байх ёстой."),
      ex("Es cierto que cuesta dinero; sin embargo, merece la pena.", "эс сиэрто кэ куэста динэро; син эмбарго, мэрэсэ ла пэна", "Мөнгө зарцуулдаг нь үнэн; гэвч үнэ цэнэтэй."),
      ex("Por lo tanto, convendría aumentar las ayudas.", "пор ло танто, конбэндриа аументар лас айудас", "Тиймээс тусламжийг нэмэгдүүлэх нь зүйтэй."),
      ex("Quien estudia fuera suele volver con más recursos.", "киэн эстудиа фуэра суэлэ болбэр кон мас рэкурсос", "Гадаадад сурсан хүн ихэвчлэн илүү чадвартай буцдаг."),
    ],
    quiz: quiz([
      q("q1", bi("Where does a counter-argument go?", "Эсрэг аргумент хаана орох вэ?"), [bi("In the introduction", "Оршилд"), bi("In the body, with a connector like “sin embargo”", "Үндсэн хэсэгт, “sin embargo” зэрэг холбоостой"), bi("Never", "Хэзээ ч")], 1),
      q("q2", s("Si hubiera más becas, más jóvenes ___ estudiar fuera."), [s("pudieron"), s("podrían"), s("pueden")], 1),
      q("q3", bi("Which sentence is formal?", "Аль өгүүлбэр албан ёсны вэ?"), [s("Pues yo digo que mola mucho."), s("Resulta evidente que supone una ventaja."), s("Es súper guay, vale.")], 1),
      q("q4", bi("A good conclusion usually starts with…", "Сайн дүгнэлт ихэвчлэн ямар үгээр эхэлдэг вэ?"), [s("En primer lugar"), s("Por ejemplo"), s("En definitiva")], 2),
    ]),
  },
);

const expresionOral = lesson(
  "b2x-expresion-oral",
  bi("Speaking practice: presenting and debating", "Ярианы дадлага: илтгэл ба мэтгэлцээ"),
  bi("DELE-style monologue and a short debate, with model answers.", "DELE хэлбэрийн монолог ба богино мэтгэлцээн, загвар хариулттай."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("The monologue", "Монолог"),
        bi(
          "In the DELE B2 oral exam you speak for 4–5 minutes about a topic with a few prompts. Organise: Voy a hablar de… En primer lugar… Además… Para terminar… Use signposts and vary your sentences. If you forget a word, rephrase: Es una cosa que sirve para… / Es como un… pero más pequeño. Buy time: Déjame pensar un momento…, Lo que quiero decir es que…",
          "DELE B2-ийн ярианы шалгалтанд хэдэн санамжтайгаар сэдвийн талаар 4–5 минут ярина. Бүтэц: Voy a hablar de… (Би …-ийн тухай ярина) En primer lugar… Además… Para terminar… Заагч хэллэг ашиглаж, өгүүлбэрээ олон янз болго. Үг мартвал өөрөөр тайлбарла: Es una cosa que sirve para… (…-д хэрэглэдэг зүйл) / Es como un… pero más pequeño. Цаг хожих: Déjame pensar un momento… (Бодож үзье), Lo que quiero decir es que… (Миний хэлэх гээд байгаа нь…).",
        ),
      ),
      text(
        bi("Model answer and debate", "Загвар хариулт ба мэтгэлцээн"),
        bi(
          "Topic: working from home.\nVoy a hablar del teletrabajo. En primer lugar, ofrece flexibilidad: se ahorra tiempo en los desplazamientos y se concilia mejor la vida familiar. Sin embargo, también tiene inconvenientes: es fácil que uno se sienta aislado. Si yo tuviera que elegir, trabajaría desde casa dos o tres días a la semana. En definitiva, lo ideal sería combinar ambas modalidades.\n\nDebate question: “No creo que el teletrabajo sea bueno para todos.” — Hasta cierto punto tienes razón, pero depende del tipo de trabajo. Además, si las empresas organizaran reuniones presenciales, se evitaría ese problema.",
          "Сэдэв: гэрээс ажиллах.\nVoy a hablar del teletrabajo (Би зайнаас ажиллахын тухай ярина). En primer lugar, ofrece flexibilidad: se ahorra tiempo en los desplazamientos y se concilia mejor la vida familiar (Нэгдүгээрт уян хатан: зам хөдөлгөөнд цаг хэмнэж, гэр бүлтэйгээ илүү зохицуулна). Sin embargo, también tiene inconvenientes: es fácil que uno se sienta aislado (Гэвч сул тал ч бий: ганцаардмал мэдрэхэд амархан). Si yo tuviera que elegir, trabajaría desde casa dos o tres días a la semana (Сонгох ёстой бол долоо хоногт хоёр, гурав хоног гэрээс ажиллана). En definitiva, lo ideal sería combinar ambas modalidades (Эцэст нь хоёр хэлбэрийг хослуулах нь хамгийн тохиромжтой).\n\nМэтгэлцээний асуулт: “No creo que el teletrabajo sea bueno para todos.” — Hasta cierto punto tienes razón, pero depende del tipo de trabajo (Тодорхой хэмжээгээр чиний зөв, гэхдээ ажлын төрлөөс шалтгаална). Además, si las empresas organizaran reuniones presenciales, se evitaría ese problema (Мөн компаниуд биечлэн уулзалт зохион байгуулбал энэ асуудлаас сэргийлнэ).",
        ),
      ),
    ],
    vocabulary: [
      w("el teletrabajo", "эль тэлэтрабахо", "remote work", "зайнаас ажиллах"),
      w("el desplazamiento", "эль дэсплазамиэнто", "commute", "зам хөдөлгөөн"),
      w("conciliar", "консилиар", "to balance (work/family)", "зохицуулах"),
      w("el inconveniente", "эль инконбэниэнтэ", "drawback", "сул тал"),
      w("aislado", "аисладо", "isolated", "тусгаарлагдсан"),
      w("presencial", "прэсэнсиаль", "in person", "биечлэн"),
      w("lo ideal", "ло идэаль", "the ideal thing", "хамгийн тохиромжтой нь"),
      w("depender de", "дэпэндэр дэ", "to depend on", "…-аас шалтгаалах"),
      w("déjame pensar", "дэхамэ пэнсар", "let me think", "бодож үзье"),
    ],
    examples: [
      ex("Voy a hablar de las ventajas del teletrabajo.", "бой а аблар дэ лас бэнтахас дэль тэлэтрабахо", "Би зайнаас ажиллахын давуу талын тухай ярина."),
      ex("Lo que quiero decir es que depende de cada persona.", "ло кэ киэро дэсир эс кэ дэпэндэ дэ када пэрсона", "Миний хэлэх гээд байгаа нь хүн бүрээс шалтгаална."),
      ex("Hasta cierto punto tienes razón, pero hay excepciones.", "аста сиэрто пунто тиэнэс расон, пэро ай эксэпсионэс", "Тодорхой хэмжээгээр чиний зөв, гэхдээ үл хамаарах тохиолдол бий."),
      ex("Si pudiera elegir, trabajaría menos horas.", "си пудиэра элэхир, трабахариа мэнос орас", "Сонгож чадвал цөөн цаг ажиллана."),
    ],
    quiz: quiz([
      q("q1", bi("What can you say when you forget a word?", "Үг мартсан үед юу гэж хэлж болох вэ?"), [bi("Es una cosa que sirve para…", "Es una cosa que sirve para…"), bi("No hablo español.", "No hablo español."), bi("Nada.", "Nada.")], 0),
      q("q2", s("Si yo ___ que decidir, elegiría la opción B."), [s("tengo"), s("tuviera"), s("tendré")], 1),
      q("q3", bi("“Presencial” means…", "“Presencial” гэдэг нь…"), [bi("remote", "зайнаас"), bi("in person", "биечлэн"), bi("past", "өнгөрсөн")], 1),
      q("q4", bi("To buy time you can say…", "Цаг хожихын тулд хэлж болох нь…"), [s("Déjame pensar un momento."), s("¡Hasta luego!"), s("Estoy de acuerdo.")], 0),
    ]),
  },
);

const assessmentQuiz = quiz(
  [
    q("q1", s("Si ___ más tiempo, aprendería chino."), [s("tengo"), s("tuviera"), s("tendría")], 1, bi("Unlikely condition: si + imperfect subjunctive.", "Магадлал багатай нөхцөл: si + imperfecto de subjuntivo.")),
    q("q2", s("Si hubiera llegado antes, ___ el tren."), [s("habría cogido"), s("cogería"), s("cogí")], 0, bi("Impossible past condition: conditional perfect.", "Өнгөрсөнд боломжгүй нөхцөл: condicional compuesto.")),
    q("q3", s("Busco a alguien que ___ conducir camiones."), [s("sabe"), s("sepa"), s("sabrá")], 1, bi("Unknown antecedent: subjunctive.", "Үл мэдэгдэх эзэн: subjuntivo.")),
    q("q4", s("Ojalá ___ la lotería el año pasado."), [s("gane"), s("hubiera ganado"), s("ganara")], 1, bi("Impossible past wish: pluperfect subjunctive.", "Өнгөрсөнд боломжгүй хүсэл: pluscuamperfecto de subjuntivo.")),
    q("q5", bi("“Voy a llegar tarde.” → Dijo que ___ tarde.", "“Voy a llegar tarde.” → Dijo que ___ tarde."), [s("va a llegar"), s("iba a llegar"), s("fue a llegar")], 1, bi("Reported speech: present → imperfect.", "Шууд бус яриа: presente → imperfecto.")),
    q("q6", s("El médico me aconsejó que ___ más."), [s("duerma"), s("durmiera"), s("duermo")], 1, bi("Past reporting verb + que + imperfect subjunctive.", "Өнгөрсөн цагийн үйл үг + que + imperfecto de subjuntivo.")),
    q("q7", bi("Choose the correct reflexive passive.", "Зөв pasiva refleja-г сонго."), [s("Se vende pisos."), s("Se venden pisos."), s("Se vendemos pisos.")], 1, bi("The verb agrees with the plural noun.", "Үйл үг олон тооны нэр үгтэй тохирно.")),
    q("q8", s("La puerta ___ cerrada, no podemos entrar."), [s("es"), s("fue"), s("está")], 2, bi("Estar + participle = result.", "Estar + participio = үр дүн.")),
    q("q9", s("___ cinco años viviendo en Madrid."), [s("Voy"), s("Llevo"), s("Acabo")], 1, bi("Llevar + time + gerund.", "Llevar + хугацаа + gerundio.")),
    q("q10", s("Llueve mucho; ___, vamos a salir."), [s("por lo tanto"), s("es decir"), s("sin embargo")], 2, bi("Sin embargo contrasts two ideas.", "Sin embargo хоёр санааг эсэргүүцүүлнэ.")),
  ],
  70,
);

const assessment = lesson(
  "b2-assessment",
  bi("B2 assessment", "B2 түвшний үнэлгээ"),
  bi("Ten questions covering the whole level. 70% to pass.", "Бүх түвшнийг хамарсан арван асуулт. Тэнцэхийн тулд 70%."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("Before you start", "Эхлэхийн өмнө"),
        bi(
          "This final quiz covers the whole B2 course: the subjunctive and conditionals (modules 1–5), reported speech, passives, ser/estar, periphrases and connectors (modules 6–9). Read each sentence slowly, think about the tense or mood trigger, and choose the best answer. You need 70% to pass. If you miss a point, go back to the lesson it comes from and try again.",
          "Энэхүү эцсийн тест нь B2 курсийг бүхэлд нь хамарна: subjuntivo ба нөхцөл (1–5-р модуль), шууд бус яриа, сул хэв, ser/estar, perífrasis, холбоос үгс (6–9-р модуль). Өгүүлбэр бүрийг удаан уншиж, цаг эсвэл хэлбэрийн шалтгааныг бодож, хамгийн зөв хариултыг сонго. Тэнцэхийн тулд 70% хэрэгтэй. Алдсан бол холбогдох хичээлдээ эргэж очоод дахин оролд.",
        ),
      ),
      note(bi("Congratulations on reaching the end of B2. The next step is C1.", "B2-ийг дуусгасанд баяр хүргэе. Дараагийн алхам бол C1.")),
    ],
    vocabulary: [
      w("el nivel", "эль нибэль", "level", "түвшин"),
      w("aprobar", "апробар", "to pass", "тэнцэх"),
      w("suspender", "суспэндэр", "to fail", "унах"),
      w("el examen", "эль эксамэн", "exam", "шалгалт"),
      w("la puntuación", "ла пунтуасион", "score", "оноо"),
      w("el repaso", "эль рэпасо", "review", "давтлага"),
      w("la respuesta", "ла рэспуэста", "answer", "хариулт"),
    ],
    examples: [
      ex("Si repaso cada día, aprobaré el examen.", "си рэпасо када диа, апробарэ эль эксамэн", "Өдөр бүр давтвал шалгалтанд тэнцэнэ."),
      ex("Me dijo que había aprobado con buena nota.", "мэ дихо кэ абиа апробадо кон буэна нота", "Тэр сайн дүнтэй тэнцсэн гэж хэлсэн."),
      ex("Llevo meses preparando este examen.", "йэбо мэсэс прэпарандо эстэ эксамэн", "Би энэ шалгалтанд хэдэн сар бэлдсэн."),
      ex("Ojalá apruebe todas las preguntas.", "охала апруэбэ тодас лас прэгунтас", "Бүх асуултад зөв хариулсан болоосой."),
    ],
    quiz: assessmentQuiz,
  },
);

const module10 = mod(
  10,
  "repaso-y-evaluacion-b2",
  bi("B2 review and assessment", "B2 давтлага ба үнэлгээ"),
  bi("Review of the whole B2 grammar, argumentative writing, speaking practice and the final assessment.", "B2-ийн бүх дүрмийн давтлага, аргументат бичих, ярих дадлага, эцсийн үнэлгээ."),
  [repasoModos, repasoEstilo, textoArgumentativo, expresionOral, assessment],
);

export const spanishB2Part2: Module[] = [module6, module7, module8, module9, module10];
