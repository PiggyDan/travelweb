import type { Bi, Lesson, Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/* Spanish — B1, for Mongolian speakers. Modules 6–10. DRAFT, unpublished until reviewed by a Spanish teacher. */

const mod = (number: number, slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number, title, summary, lessons });
/** A Spanish answer option, the same in both platform languages. */
const s = (x: string): Bi => bi(x, x);

/* ───────────── Module 6 — Media and technology ───────────── */

const tech = lesson(
  "tecnologia-y-perifrasis",
  bi("Technology and everyday periphrases", "Технологи ба өдөр тутмын perífrasis"),
  bi("Acabar de, volver a, llevar + gerundio and technology words.", "Acabar de, volver a, llevar + gerundio ба технологийн үгс."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Verb + infinitive / gerund", "Үйл үг + инфинитив / gerundio"),
        bi(
          "Spanish often joins two verbs to add a nuance of time:\n\nacabar de + infinitive = to have just done: Acabo de enviar el correo (I have just sent the email).\nvolver a + infinitive = to do again: Volví a llamarte, pero no contestaste (I called you again).\nllevar + time + gerund = to have been doing for…: Llevo dos horas esperando (I have been waiting for two hours).\nseguir + gerund = to still be doing: Sigo usando el mismo móvil.\ndejar de + infinitive = to stop doing: Dejé de usar esa aplicación.",
          "Испани хэлэнд хоёр үйл үгийг холбож цагийн өнгө аяс нэмдэг:\n\nacabar de + инфинитив = саяхан …сан: Acabo de enviar el correo (Би саяхан имэйл илгээлээ).\nvolver a + инфинитив = дахин …х: Volví a llamarte, pero no contestaste (Би чам руу дахин залгасан ч чи авсангүй).\nllevar + хугацаа + gerundio = …-аас хойш …саар байна: Llevo dos horas esperando (Би хоёр цаг хүлээсээр байна).\nseguir + gerundio = одоо ч …сээр байна: Sigo usando el mismo móvil (Би нэг л утсаа хэрэглэсээр байна).\ndejar de + инфинитив = …хийхээ болих: Dejé de usar esa aplicación (Би тэр аппликейшнийг ашиглахаа больсон).",
        ),
      ),
      note(bi("After acabar de use the present or the imperfect: Acabo de llegar / Acababa de llegar cuando sonó el teléfono.", "acabar de-ийн дараа одоо цаг эсвэл imperfecto хэрэглэнэ: Acabo de llegar / Acababa de llegar cuando sonó el teléfono.")),
    ],
    vocabulary: [
      w("el ordenador", "эль ордэнадор", "computer", "компьютер"),
      w("la contraseña", "ла контрасэнья", "password", "нууц үг"),
      w("descargar", "дэскаргар", "to download", "татаж авах"),
      w("el archivo", "эль арчибо", "file", "файл"),
      w("la pantalla", "ла пантайя", "screen", "дэлгэц"),
      w("el cargador", "эль каргадор", "charger", "цэнэглэгч"),
      w("acabar de", "акабар дэ", "to have just", "саяхан …сан"),
      w("volver a", "болбэр а", "to do again", "дахин …х"),
      w("llevar + gerundio", "йэбар + хэрундио", "to have been doing", "…саар байх"),
    ],
    examples: [
      ex("Acabo de descargar la aplicación.", "акабо дэ дэскаргар ла апликасион", "Би аппликейшнийг саяхан татаж авлаа."),
      ex("Volví a escribir la contraseña, pero no funcionó.", "болби а эскрибир ла контрасэнья, пэро но фунсионо", "Би нууц үгээ дахин бичсэн ч болоогүй."),
      ex("Llevo una hora esperando el wifi.", "йэбо уна ора эспэрандо эль уифи", "Би вайфай нэг цаг хүлээсээр байна."),
      ex("Mi hermana sigue usando un móvil muy viejo.", "ми эрмана сигэ усандо ун мобиль муй биэхо", "Дүү маань маш хуучин утсаа хэрэглэсээр байна."),
    ],
    quiz: quiz([
      q("q1", bi("“Acabo de llegar” means…", "“Acabo de llegar” гэдэг нь…"), [bi("I am about to arrive", "Би удахгүй ирнэ"), bi("I have just arrived", "Би саяхан ирлээ"), bi("I never arrive", "Би хэзээ ч ирдэггүй")], 1),
      q("q2", s("___ dos años estudiando español."), [s("Hago"), s("Llevo"), s("Acabo")], 1),
      q("q3", bi("“Volví a intentarlo” means…", "“Volví a intentarlo” гэдэг нь…"), [bi("I tried again", "Би дахин оролдсон"), bi("I gave up", "Би бууж өгсөн"), bi("I returned home", "Би гэртээ буцсан")], 0),
      q("q4", bi("“Dejé de usar redes sociales” means…", "“Dejé de usar redes sociales” гэдэг нь…"), [bi("I started using social media", "Би сошиал ашиглаж эхэлсэн"), bi("I use social media a lot", "Би сошиал их ашигладаг"), bi("I stopped using social media", "Би сошиал ашиглахаа больсон")], 2),
    ]),
  },
);

const emotions = lesson(
  "me-alegra-que",
  bi("Feelings about others: me alegra que…", "Бусдын талаарх мэдрэмж: me alegra que…"),
  bi("Emotions + que + subjunctive when the subjects are different.", "Мэдрэмж + que + subjuntivo (өөр өөр субьект үед)."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Emotion + que + subjunctive", "Мэдрэмж + que + subjuntivo"),
        bi(
          "When you react emotionally to what someone else does or what happens, the second verb goes in the subjunctive:\n\nMe alegra que vengas a la fiesta.\nMe sorprende que no tengas redes sociales.\nTemo que el vídeo no se cargue.\nMe molesta que la gente hable por teléfono en el tren.\n\nSame subject → infinitive, no que: Me alegra estar aquí (I'm glad to be here). Different subject → que + subjunctive.",
          "Өөр хүний үйлдэл, эсвэл болсон явдалд сэтгэл хөдлөлөөр хандахад хоёр дахь үйл үг subjuntivo-д орно:\n\nMe alegra que vengas a la fiesta (Чамайг үдэшлэгт ирж байгаад баяртай байна).\nMe sorprende que no tengas redes sociales (Чамд сошиал сүлжээ байхгүй нь гайхмаар).\nTemo que el vídeo no se cargue (Видео ачаалахгүй байх вий гэж айж байна).\nMe molesta que la gente hable por teléfono en el tren (Галт тэргэнд хүмүүс утсаар ярьдаг нь надад таагүй).\n\nИжил субьект → инфинитив, que байхгүй: Me alegra estar aquí (Энд байгаадаа баяртай байна). Өөр субьект → que + subjuntivo.",
        ),
      ),
      text(
        bi("Useful emotion verbs", "Хэрэгтэй мэдрэмжийн үйл үгс"),
        bi(
          "Like gustar, many work with me/te/le: me encanta, me molesta, me sorprende, me preocupa, me da pena, me da miedo. Others are regular: alegrarse de, temer, esperar.",
          "gustar шиг олонх нь me/te/le-тэй хэрэглэгдэнэ: me encanta, me molesta, me sorprende, me preocupa, me da pena, me da miedo. Бусад нь энгийн үйл үг: alegrarse de, temer, esperar.",
        ),
      ),
    ],
    vocabulary: [
      w("alegrarse de que", "алэграрсэ дэ кэ", "to be glad that", "…гэдэгт баярлах"),
      w("sorprender", "сорпрэндэр", "to surprise", "гайхшруулах"),
      w("molestar", "молэстар", "to bother", "төвөг удах, уцаарлуулах"),
      w("preocupar", "прэокупар", "to worry", "санаа зовоох"),
      w("temer", "тэмэр", "to fear", "айх"),
      w("dar pena", "дар пэна", "to be a pity", "харамсалтай байх"),
      w("las redes sociales", "лас рэдэс сосиалэс", "social media", "сошиал сүлжээ"),
      w("el vídeo", "эль бидэо", "video", "видео"),
    ],
    examples: [
      ex("Me alegra que puedas venir.", "мэ алэгра кэ пуэдас бэнир", "Чамайг ирж чадаж байгаад баяртай байна."),
      ex("Me molesta que nadie conteste mis mensajes.", "мэ молэста кэ надиэ контэстэ мис мэнсахэс", "Хэн ч миний мессежид хариулдаггүй нь надад таагүй."),
      ex("Me da pena que no nos veamos más.", "мэ да пэна кэ но нос бэамос мас", "Бид арай ховор уулздаг болсон нь харамсалтай."),
      ex("Me alegra estar aquí.", "мэ алэгра эстар аки", "Энд байгаадаа баяртай байна."),
    ],
    quiz: quiz([
      q("q1", s("Me sorprende que Pedro no ___ móvil."), [s("tiene"), s("tenga"), s("tener")], 1),
      q("q2", bi("Which sentence is correct?", "Аль өгүүлбэр зөв бэ?"), [s("Me alegra que estoy aquí."), s("Me alegra que estés aquí."), s("Me alegra que estar aquí.")], 1),
      q("q3", s("Me alegra ___ contigo. (same subject)"), [s("hablar"), s("que hable"), s("que hablo")], 0),
      q("q4", bi("“Me molesta que hagas ruido” means…", "“Me molesta que hagas ruido” гэдэг нь…"), [bi("I like your noise", "Чиний чимээ надад таалагдана"), bi("It bothers me that you make noise", "Чамайг чимээ гаргадаг нь надад төвөгтэй"), bi("I make noise", "Би чимээ гаргадаг")], 1),
    ]),
  },
);

const reported = lesson(
  "estilo-indirecto-presente",
  bi("Reported speech: dice que…", "Шууд бус яриа: dice que…"),
  bi("Pass on what someone says, asks or orders.", "Хэн нэгний хэлсэн, асуусан, тушаасныг дамжуулах."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("When the reporting verb is in the present", "Дамжуулагч үйл үг одоо цагт байвал"),
        bi(
          "If you report with dice / pregunta / pide (present), the tense of the original does not change:\n\n“Estoy cansado.” → Dice que está cansado.\n“Voy a llegar tarde.” → Dice que va a llegar tarde.\n“¿Dónde vives?” → Pregunta dónde vives.\n“¿Tienes hora?” → Pregunta si tienes hora. (yes/no question → si)\n“Cierra la puerta.” → Pide que cierres la puerta. (order → que + subjunctive)",
          "Dice / pregunta / pide (одоо цаг)-ээр дамжуулбал эх өгүүлбэрийн цаг өөрчлөгдөхгүй:\n\n“Estoy cansado.” → Dice que está cansado (Ядарсан гэж байна).\n“Voy a llegar tarde.” → Dice que va a llegar tarde.\n“¿Dónde vives?” → Pregunta dónde vives (Хаана амьдардгийг чинь асууж байна).\n“¿Tienes hora?” → Pregunta si tienes hora (Цаг байгаа эсэхийг асууж байна). (тийм/үгүй асуулт → si)\n“Cierra la puerta.” → Pide que cierres la puerta (Хаалгаа хаахыг гуйж байна). (хүсэлт → que + subjuntivo)",
        ),
      ),
      text(
        bi("Pronouns and places change", "Төлөөний үг, газар өөрчлөгдөнө"),
        bi(
          "Look at it from the speaker's new point of view: “Mi casa” → su casa; “aquí” → allí; “yo” → él/ella. Ana: “Te llamo mañana.” → Ana dice que me llama mañana.",
          "Шинэ ярьж буй хүний өнцгөөс хар: “Mi casa” → su casa; “aquí” → allí; “yo” → él/ella. Ana: “Te llamo mañana.” → Ana dice que me llama mañana (Ана маргааш надруу залгана гэж байна).",
        ),
      ),
    ],
    vocabulary: [
      w("decir que", "дэсир кэ", "to say that", "…гэж хэлэх"),
      w("preguntar si", "прэгунтар си", "to ask if", "…эсэхийг асуух"),
      w("pedir que", "пэдир кэ", "to ask someone to", "…ахыг гуйх"),
      w("contar que", "контар кэ", "to tell that", "…гэж ярих"),
      w("avisar", "абисар", "to warn, let know", "мэдэгдэх"),
      w("el mensaje", "эль мэнсахэ", "message", "мессеж"),
      w("llegar tarde", "йэгар тардэ", "to arrive late", "хоцорч ирэх"),
      w("la hora", "ла ора", "time (of day)", "цаг"),
    ],
    examples: [
      ex("Ana dice que está en el metro.", "ана дисэ кэ эста эн эль мэтро", "Ана метронд байна гэж байна."),
      ex("Pregunta si puedes ayudarle.", "прэгунта си пуэдэс айударлэ", "Түүнд туслаж чадах эсэхийг чинь асууж байна."),
      ex("Mi madre pide que la llames hoy.", "ми мадрэ пидэ кэ ла йамэс ой", "Ээж маань өнөөдөр түүн рүү залгахыг хүсч байна."),
      ex("Dicen que mañana lloverá.", "дисэн кэ маньяна йобэра", "Маргааш бороо орно гэж байна."),
    ],
    quiz: quiz([
      q("q1", bi("“¿Tienes tiempo?” → Pregunta ___ tienes tiempo.", "“¿Tienes tiempo?” → Pregunta ___ tienes tiempo."), [s("que"), s("si"), s("qué")], 1),
      q("q2", bi("“Ven aquí.” → Pide que ___ allí.", "“Ven aquí.” → Pide que ___ allí."), [s("vienes"), s("vengas"), s("venir")], 1),
      q("q3", bi("“Estoy enfermo.” → Dice que ___ enfermo.", "“Estoy enfermo.” → Dice que ___ enfermo."), [s("estoy"), s("estás"), s("está")], 2),
    ]),
  },
);

const reportedPast = lesson(
  "estilo-indirecto-pasado",
  bi("Reported speech in the past: dijo que…", "Өнгөрсөн цаг дахь шууд бус яриа: dijo que…"),
  bi("How the tenses shift when you report with dijo, preguntó, pidió.", "Dijo, preguntó, pidió-оор дамжуулахад цагууд хэрхэн шилжих вэ."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("The tense moves back", "Цаг нэг шатаар ухарна"),
        bi(
          "If the reporting verb is in the past (dijo, preguntó, contó), the original tense usually moves one step back:\n\npresente → imperfecto: “Estoy cansado.” → Dijo que estaba cansado.\nfuturo → condicional: “Llegaré tarde.” → Dijo que llegaría tarde.\nindefinido / perfecto → pluscuamperfecto: “He terminado.” → Dijo que había terminado.\nimperativo → imperfecto de subjuntivo (a recognition form at B1): “Cierra la puerta.” → Pidió que cerrara la puerta.",
          "Дамжуулагч үйл үг өнгөрсөн цагт (dijo, preguntó, contó) байвал эх цаг ихэвчлэн нэг шатаар ухарна:\n\npresente → imperfecto: “Estoy cansado.” → Dijo que estaba cansado (Ядарсан гэж хэлсэн).\nfuturo → condicional: “Llegaré tarde.” → Dijo que llegaría tarde (Хоцорч ирнэ гэж хэлсэн).\nindefinido / perfecto → pluscuamperfecto: “He terminado.” → Dijo que había terminado (Дуусгасан гэж хэлсэн).\nтушаах → imperfecto de subjuntivo (B1 түвшинд таних хэлбэр): “Cierra la puerta.” → Pidió que cerrara la puerta (Хаалгаа хаахыг гуйсан).",
        ),
      ),
      text(
        bi("Time words change too", "Цагийн үгс бас өөрчлөгдөнө"),
        bi(
          "hoy → ese día; mañana → al día siguiente; ayer → el día anterior; ahora → entonces; aquí → allí.\n\n“Mañana te llamo.” → Dijo que me llamaba al día siguiente.",
          "hoy → ese día; mañana → al día siguiente; ayer → el día anterior; ahora → entonces; aquí → allí.\n\n“Mañana te llamo.” → Dijo que me llamaba al día siguiente (Маргааш нь надруу залгана гэж хэлсэн).",
        ),
      ),
      note(bi("In everyday speech people often keep the present when the news is still true: Me dijo que vive en Sevilla.", "Өдөр тутмын ярианд мэдээ одоо ч үнэн бол одоо цагийг хэвээр үлдээдэг: Me dijo que vive en Sevilla.")),
    ],
    vocabulary: [
      w("dijo que", "дихо кэ", "he/she said that", "тэр …гэж хэлсэн"),
      w("preguntó si", "прэгунто си", "he/she asked if", "тэр …эсэхийг асуусан"),
      w("contó que", "конто кэ", "he/she told that", "тэр …гэж ярьсан"),
      w("al día siguiente", "аль диа сигиэнтэ", "the next day", "маргааш нь"),
      w("el día anterior", "эль диа антэриор", "the day before", "өмнөх өдөр нь"),
      w("entonces", "энтонсэс", "then, at that time", "тэр үед"),
      w("prometer que", "промэтэр кэ", "to promise that", "…гэж амлах"),
      w("explicar que", "эксплисар кэ", "to explain that", "…гэж тайлбарлах"),
    ],
    examples: [
      ex("Dijo que estaba cansado.", "дихо кэ эстаба кансадо", "Тэр ядарсан гэж хэлсэн."),
      ex("Prometió que llegaría temprano.", "промэтио кэ йэгариа тэмпрано", "Тэр эрт ирнэ гэж амласан."),
      ex("Me preguntó si había visto la película.", "мэ прэгунто си абиа бисто ла пэликула", "Тэр надаас кино үзсэн эсэхийг асуусан."),
      ex("Dijo que me llamaría al día siguiente.", "дихо кэ мэ йамариа аль диа сигиэнтэ", "Тэр маргааш нь надруу залгана гэж хэлсэн."),
    ],
    quiz: quiz([
      q("q1", bi("“Voy a estudiar.” → Dijo que ___ a estudiar.", "“Voy a estudiar.” → Dijo que ___ a estudiar."), [s("iba"), s("va"), s("fue")], 0),
      q("q2", bi("“Llegaré mañana.” → Dijo que ___ al día siguiente.", "“Llegaré mañana.” → Dijo que ___ al día siguiente."), [s("llegará"), s("llegaría"), s("llegó")], 1),
      q("q3", bi("“Ya he comido.” → Dijo que ya ___.", "“Ya he comido.” → Dijo que ya ___."), [s("había comido"), s("ha comido"), s("comió")], 0),
      q("q4", bi("“ayer” becomes…", "“ayer” нь … болно"), [s("mañana"), s("el día anterior"), s("ahora")], 1),
    ]),
  },
);

const phoneProblem = lesson(
  "dialogo-problema-con-el-movil",
  bi("Dialogue: a problem with the phone", "Яриа: утасны асуудал"),
  bi("Tamir takes a broken phone to a shop and reports what happened.", "Тамир эвдэрсэн утсаа дэлгүүрт аваачиж юу болсоныг ярина."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Dependiente: Hola, buenos días. ¿Qué le pasa al móvil?\nTamir: Acabo de comprarlo hace dos semanas y ya no se enciende. Ayer se me cayó al suelo, pero la pantalla estaba bien.\nDependiente: ¿Ha probado a cargarlo?\nTamir: Sí, llevo toda la mañana intentándolo. El cargador funciona con otros móviles.\nDependiente: Entiendo. Me alegra que haya traído el ticket. Lo enviaremos al servicio técnico.\nTamir: ¿Cuánto tardarán en arreglarlo?\nDependiente: El técnico dice que tardará una semana, pero le avisaremos por mensaje.\nTamir: ¿Y si no se puede arreglar?\nDependiente: Entonces le daremos uno nuevo. Antes de dejarlo, le recomiendo que haga una copia de seguridad… ah, pero si no se enciende, no podrá.\nTamir: Bueno, volveré a casa y esperaré su mensaje.",
          "Dependiente: Hola, buenos días. ¿Qué le pasa al móvil? (Сайн байна уу. Утсанд тань юу болсон бэ?)\nTamir: Acabo de comprarlo hace dos semanas y ya no se enciende. Ayer se me cayó al suelo, pero la pantalla estaba bien. (Хоёр долоо хоногийн өмнө л авсан, одоо асахаа больсон. Өчигдөр газар унагасан ч дэлгэц нь сайн байсан.)\nDependiente: ¿Ha probado a cargarlo? (Цэнэглэж үзсэн үү?)\nTamir: Sí, llevo toda la mañana intentándolo. El cargador funciona con otros móviles. (Тийм, өглөөнөөс хойш оролдсоор байна. Цэнэглэгч нь бусад утсанд ажилладаг.)\nDependiente: Entiendo. Me alegra que haya traído el ticket. Lo enviaremos al servicio técnico. (Ойлголоо. Баримтаа авчирсанд баяртай байна. Засварын үйлчилгээнд явуулъя.)\nTamir: ¿Cuánto tardarán en arreglarlo? (Засахад хэр удах бол?)\nDependiente: El técnico dice que tardará una semana, pero le avisaremos por mensaje. (Техникч нэг долоо хоног болно гэж байна, бид мессежээр мэдэгдэнэ.)\nTamir: ¿Y si no se puede arreglar? (Засаж болохгүй бол?)\nDependiente: Entonces le daremos uno nuevo. Antes de dejarlo, le recomiendo que haga una copia de seguridad… ah, pero si no se enciende, no podrá. (Тэгвэл шинийг өгнө. Үлдээхээсээ өмнө нөөц хуулбар хийхийг зөвлөе... аа, асахгүй бол чадахгүй дээ.)\nTamir: Bueno, volveré a casa y esperaré su mensaje. (За, гэртээ харьж мессежийг тань хүлээнэ.)",
        ),
      ),
    ],
    vocabulary: [
      w("encenderse", "энсэндэрсэ", "to switch on", "асах"),
      w("caerse", "каэрсэ", "to fall", "унах"),
      w("arreglar", "аррэглар", "to repair", "засах"),
      w("el servicio técnico", "эль сэрбисио тэкнико", "repair service", "засварын үйлчилгээ"),
      w("la copia de seguridad", "ла копиа дэ сэгуридад", "backup", "нөөц хуулбар"),
      w("el ticket", "эль тикэт", "receipt", "баримт"),
      w("probar a", "пробар а", "to try to", "оролдож үзэх"),
      w("avisar", "абисар", "to let know", "мэдэгдэх"),
    ],
    examples: [
      ex("Ya no se enciende.", "йа но сэ энсиэндэ", "Энэ асахаа больсон."),
      ex("Llevo toda la mañana intentándolo.", "йэбо тода ла маньяна интэнтандо", "Өглөөнөөс хойш оролдсоор байна."),
      ex("Le recomiendo que haga una copia de seguridad.", "лэ рэкомиэндо кэ ага уна копиа дэ сэгуридад", "Нөөц хуулбар хийхийг танд зөвлөе."),
    ],
    quiz: quiz([
      q("q1", bi("How long ago did Tamir buy the phone?", "Тамир утсаа хэзээ авсан бэ?"), [bi("Two days ago", "Хоёр хоногийн өмнө"), bi("Two weeks ago", "Хоёр долоо хоногийн өмнө"), bi("Two months ago", "Хоёр сарын өмнө")], 1),
      q("q2", bi("How long will the repair take?", "Засвар хэр удах вэ?"), [bi("One week", "Нэг долоо хоног"), bi("One day", "Нэг өдөр"), bi("One month", "Нэг сар")], 0),
      q("q3", bi("What happens if it can't be repaired?", "Засаж болохгүй бол юу болох вэ?"), [bi("He gets a refund in cash", "Бэлнээр мөнгө буцаана"), bi("They give him a new one", "Шинийг нь өгнө"), bi("Nothing", "Юу ч болохгүй")], 1),
    ]),
  },
);

/* ───────────── Module 7 — Education and work ───────────── */

const relatives = lesson(
  "oraciones-de-relativo",
  bi("Relative clauses: que, donde, quien", "Харьяа өгүүлбэр: que, donde, quien"),
  bi("Describe people, things and places with relative clauses.", "Хүн, юм, газрыг харьяа өгүүлбэрээр дүрслэх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Que, donde, quien", "Que, donde, quien"),
        bi(
          "que = who / which / that (the most common): El profesor que me enseña español es de Sevilla. La universidad que elegí es pública.\ndonde = where: La ciudad donde nací es pequeña. El colegio donde estudié está cerca.\nquien / quienes = who (after a preposition or in a comma clause): La amiga con quien viajé vive en Lima. Mi tío, quien es médico, vive en Seúl.\n\nUnlike Mongolian, where the clause comes before the noun (миний сурдаг сургууль), Spanish puts the noun first and the clause after it.",
          "que = who / which / that (хамгийн түгээмэл): El profesor que me enseña español es de Sevilla (Надад испани хэл заадаг багш Севильяас). La universidad que elegí es pública (Миний сонгосон их сургууль улсынх).\ndonde = хаана: La ciudad donde nací es pequeña (Миний төрсөн хот жижиг). El colegio donde estudié está cerca.\nquien / quienes = хэн (угтвар үгийн дараа эсвэл таслалтай өгүүлбэрт): La amiga con quien viajé vive en Lima. Mi tío, quien es médico, vive en Seúl.\n\nМонгол хэлэнд өгүүлбэр нэрийн өмнө ордог (миний сурдаг сургууль), харин испани хэлэнд нэр түрүүлж, харьяа өгүүлбэр араас нь орно.",
        ),
      ),
      text(
        bi("Indicative or subjunctive?", "Indicativo уу, subjuntivo уу?"),
        bi(
          "If the thing or person exists and is known → indicative: Tengo un amigo que habla chino.\nIf it may not exist or you are only looking for it → subjunctive: Busco un amigo que hable chino. No hay nadie que sepa la respuesta.",
          "Тухайн зүйл, хүн байгаа бөгөөд тодорхой бол → indicativo: Tengo un amigo que habla chino (Надад хятадаар ярьдаг найз бий).\nБайгаа эсэх нь тодорхойгүй, эсвэл зөвхөн хайж байгаа бол → subjuntivo: Busco un amigo que hable chino (Хятадаар ярьдаг найз хайж байна). No hay nadie que sepa la respuesta (Хариуг мэдэх хүн алга).",
        ),
      ),
    ],
    vocabulary: [
      w("el colegio", "эль колэхио", "school", "сургууль"),
      w("la universidad", "ла унибэрсидад", "university", "их сургууль"),
      w("el profesor", "эль профэсор", "teacher, professor", "багш"),
      w("la asignatura", "ла асигнатура", "subject", "хичээл"),
      w("el compañero", "эль компаньэро", "classmate", "хамтран суралцагч"),
      w("la beca", "ла бэка", "scholarship", "тэтгэлэг"),
      w("elegir", "элэхир", "to choose", "сонгох"),
      w("buscar", "бускар", "to look for", "хайх"),
    ],
    examples: [
      ex("La universidad donde estudio está en el centro.", "ла унибэрсидад дондэ эстудио эста эн эль сэнтро", "Миний сурдаг их сургууль төвд байдаг."),
      ex("El profesor que nos enseña historia es muy divertido.", "эль профэсор кэ нос энсэнья историа эс муй дибэртидо", "Бидэнд түүх заадаг багш их хөгжилтэй."),
      ex("Busco una beca que cubra la matrícula.", "буско уна бэка кэ кубра ла матрикула", "Сургалтын төлбөрийг хариуцах тэтгэлэг хайж байна."),
      ex("No conozco a nadie que viva allí.", "но коноско а надиэ кэ бибa айи", "Тэнд амьдардаг хүн би танихгүй."),
    ],
    quiz: quiz([
      q("q1", s("La ciudad ___ nací se llama Erdenet."), [s("que"), s("donde"), s("quien")], 1),
      q("q2", s("Busco un profesor que ___ chino."), [s("enseña"), s("enseñe"), s("enseñar")], 1),
      q("q3", s("Tengo una compañera que ___ tres idiomas."), [s("habla"), s("hable"), s("hablar")], 0),
      q("q4", bi("In “el libro que leí”, que means…", "“el libro que leí” дахь que нь…"), [bi("which / that", "аль нь, тэр"), bi("what?", "юу?"), bi("because", "учир нь")], 0),
    ]),
  },
);

const loQue = lesson(
  "lo-que-y-lo-mejor",
  bi("Lo que, lo mejor, lo más…", "Lo que, lo mejor, lo más…"),
  bi("Talk about “what” and “the thing that” with lo.", "Lo-гоор “юу”, “тэр зүйл” гэж ярих."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Lo que = what / the thing that", "Lo que = юу / тэр зүйл"),
        bi(
          "lo que has no noun in front of it; it means “what” or “the thing that”:\nLo que más me gusta es leer.\nNo entiendo lo que dices.\nHaz lo que quieras. (quieras is subjunctive: whatever you want)\nTodo lo que necesito está aquí.",
          "lo que-ийн өмнө нэр үг байхгүй; “юу” эсвэл “тэр зүйл” гэсэн утгатай:\nLo que más me gusta es leer (Надад хамгийн их таалагддаг нь унших).\nNo entiendo lo que dices (Чиний хэлснийг ойлгохгүй байна).\nHaz lo que quieras (Хүссэнээрээ хий). (quieras нь subjuntivo: ямар ч хүссэн зүйл)\nTodo lo que necesito está aquí (Надад хэрэгтэй бүхэн энд байна).",
        ),
      ),
      text(
        bi("Lo + adjective", "Lo + тэмдэг нэр"),
        bi(
          "lo + adjective = the … thing / part: lo bueno (the good thing), lo malo (the bad thing), lo mejor, lo peor, lo importante, lo difícil.\nLo difícil de estudiar en otro país es la distancia.\nLo bueno es que los profesores son pacientes.",
          "lo + тэмдэг нэр = … зүйл / тал: lo bueno (сайн тал), lo malo (муу тал), lo mejor, lo peor, lo importante, lo difícil.\nLo difícil de estudiar en otro país es la distancia (Өөр улсад сурахад хэцүү нь зай холоос).\nLo bueno es que los profesores son pacientes (Сайн нь багш нар тэвчээртэй).",
        ),
      ),
    ],
    vocabulary: [
      w("lo que", "ло кэ", "what, the thing that", "юу, тэр зүйл"),
      w("lo bueno", "ло буэно", "the good thing", "сайн тал"),
      w("lo malo", "ло мало", "the bad thing", "муу тал"),
      w("lo mejor", "ло мэхор", "the best thing", "хамгийн сайн нь"),
      w("lo importante", "ло импортантэ", "the important thing", "чухал нь"),
      w("lo difícil", "ло дифисиль", "the hard thing", "хэцүү нь"),
      w("aprobar", "апробар", "to pass (an exam)", "шалгалтад тэнцэх"),
      w("suspender", "суспэндэр", "to fail", "шалгалтад унах"),
    ],
    examples: [
      ex("Lo que más me gusta es la clase de historia.", "ло кэ мас мэ густа эс ла класэ дэ историа", "Надад хамгийн их таалагддаг нь түүхийн хичээл."),
      ex("No entiendo lo que dice el profesor.", "но энтиэндо ло кэ дисэ эль профэсор", "Багшийн хэлж буйг ойлгохгүй байна."),
      ex("Lo mejor es estudiar un poco cada día.", "ло мэхор эс эстудиар ун по ко када диа", "Хамгийн сайн нь өдөр бүр бага багаар суралцах."),
      ex("Lo importante es que apruebes el examen.", "ло импортантэ эс кэ апруэбэс эль эксамэн", "Чухал нь чи шалгалтад тэнцэх."),
    ],
    quiz: quiz([
      q("q1", s("No sé ___ quiere."), [s("que"), s("lo que"), s("lo")], 1),
      q("q2", bi("“Lo malo es que no tengo tiempo” means…", "“Lo malo es que no tengo tiempo” гэдэг нь…"), [bi("The bad thing is that I have no time", "Муу нь надад цаг алга"), bi("I have a lot of time", "Надад маш их цаг бий"), bi("The time is bad", "Цаг муу")], 0),
      q("q3", s("Haz lo que ___."), [s("quieres"), s("quieras"), s("querer")], 1),
    ]),
  },
);

const porPara = lesson(
  "por-y-para",
  bi("Por or para?", "Por уу, para уу?"),
  bi("Purpose, deadline and recipient versus cause, duration and means.", "Зорилго, хугацаа, хүлээн авагч ба шалтгаан, үргэлжлэх хугацаа, хэрэгсэл."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Para: goal and destination", "Para: зорилго, чиглэл"),
        bi(
          "para = in order to / for / by (deadline) / destination / recipient / opinion:\nEstudio para ser médica. (purpose)\nEste regalo es para ti. (recipient)\nNecesito el informe para el viernes. (deadline)\nSalgo para Madrid mañana. (destination)\nPara mí, el examen fue fácil. (opinion)",
          "para = зорилгоор / төлөө / хүртэл (эцсийн хугацаа) / чиглэл / хүлээн авагч / үзэл бодол:\nEstudio para ser médica (Эмч болохын тулд сурч байна). (зорилго)\nEste regalo es para ti (Энэ бэлэг чамд). (хүлээн авагч)\nNecesito el informe para el viernes (Надад тайлан баасан гаригт хэрэгтэй). (эцсийн хугацаа)\nSalgo para Madrid mañana (Маргааш Мадрид руу явна). (чиглэл)\nPara mí, el examen fue fácil (Миний хувьд шалгалт хялбар байсан). (үзэл бодол)",
        ),
      ),
      text(
        bi("Por: cause, means, duration, exchange", "Por: шалтгаан, хэрэгсэл, хугацаа, солилцоо"),
        bi(
          "por = because of / through / during / in exchange for / per / on behalf of:\nLlegué tarde por el tráfico. (cause)\nHablamos por teléfono. (means)\nEstudié por la noche. / Viví allí por dos años. (time, duration)\nPagué veinte euros por el libro. (exchange)\nPasamos por el parque. (through, along)\nGracias por tu ayuda. (reason for thanks)\n¿Por qué? = why?",
          "por = учир нь / дундуур / үед / орлох, солилцох / тутамд / өмнөөс:\nLlegué tarde por el tráfico (Түгжрэлийн улмаас хоцорсон). (шалтгаан)\nHablamos por teléfono (Бид утсаар ярьсан). (хэрэгсэл)\nEstudié por la noche (Шөнө сурсан). / Viví allí por dos años (Тэнд хоёр жил амьдарсан). (хугацаа)\nPagué veinte euros por el libro (Номонд хорин евро төлсөн). (солилцоо)\nPasamos por el parque (Бид цэцэрлэгт хүрээлэнгээр дайрсан). (дундуур)\nGracias por tu ayuda (Тусламжид баярлалаа). (талархлын шалтгаан)\n¿Por qué? = яагаад?",
        ),
      ),
      note(bi("Quick test: if you can say “in order to / for the purpose of”, use para. If you can say “because of / through / during”, use por.", "Хурдан шалгах арга: “…хийхийн тулд / зорилгоор” гэж хэлж болбол para. “…ийн улмаас / дундуур / үед” гэж хэлж болбол por.")),
    ],
    vocabulary: [
      w("para", "пара", "for, in order to", "төлөө, …хийхийн тулд"),
      w("por", "пор", "because of, through, by", "улмаас, дундуур, -аар"),
      w("el plazo", "эль пласо", "deadline", "эцсийн хугацаа"),
      w("el informe", "эль информэ", "report", "тайлан"),
      w("la entrega", "ла энтрэга", "submission, delivery", "хүлээлгэн өгөх"),
      w("el tráfico", "эль трафико", "traffic", "түгжрэл"),
      w("por la mañana", "пор ла маньяна", "in the morning", "өглөө"),
      w("por ejemplo", "пор эхэмпло", "for example", "жишээлбэл"),
    ],
    examples: [
      ex("Estudio español para trabajar en España.", "эстудио эспаньоль пара трабахар эн эспанья", "Би Испанид ажиллахын тулд испани хэл сурч байна."),
      ex("Tengo que entregar el trabajo para el lunes.", "тэнго кэ энтрэгар эль трабахо пара эль лунэс", "Би ажлаа даваа гаригт хүртэл өгөх ёстой."),
      ex("Llegué tarde por la lluvia.", "йэгэ тардэ пор ла йубия", "Би борооны улмаас хоцорсон."),
      ex("Gracias por la beca.", "грасиас пор ла бэка", "Тэтгэлэгт баярлалаа."),
    ],
    quiz: quiz([
      q("q1", s("Este libro es ___ ti."), [s("por"), s("para"), s("de")], 1),
      q("q2", s("Llegué tarde ___ el tráfico."), [s("por"), s("para"), s("en")], 0),
      q("q3", s("Necesito el trabajo ___ el jueves."), [s("por"), s("para"), s("a")], 1),
      q("q4", s("Gracias ___ todo."), [s("para"), s("por"), s("con")], 1),
    ]),
  },
);

const cuandoSubj = lesson(
  "cuando-subjuntivo",
  bi("Future plans: cuando + subjunctive", "Ирээдүйн төлөвлөгөө: cuando + subjuntivo"),
  bi("Cuando, en cuanto, hasta que, antes de que when talking about the future.", "Ирээдүйн тухай ярихад cuando, en cuanto, hasta que, antes de que."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Not yet happened → subjunctive", "Хараахан болоогүй → subjuntivo"),
        bi(
          "After cuando, en cuanto (as soon as), hasta que (until), después de que (after) and mientras (as long as), use the subjunctive when the action is still in the future:\nCuando termine la carrera, buscaré trabajo.\nEn cuanto llegue a casa, te llamo.\nNo me iré hasta que me contestes.\n\nFor habits or the past, use the indicative: Cuando termino de estudiar, ceno. Cuando terminé, salí.",
          "cuando, en cuanto (…ангуутаа), hasta que (…хүртэл), después de que (…дараа), mientras (…байх л юм бол)-ийн дараа үйлдэл ирээдүйд байгаа бол subjuntivo хэрэглэнэ:\nCuando termine la carrera, buscaré trabajo (Их сургуулиа төгсөөд ажил хайна).\nEn cuanto llegue a casa, te llamo (Гэртээ ирээд шууд чам руу залгана).\nNo me iré hasta que me contestes (Чамайг хариулах хүртэл би явахгүй).\n\nЗуршил эсвэл өнгөрсөн цагт indicativo: Cuando termino de estudiar, ceno. Cuando terminé, salí.",
        ),
      ),
      text(
        bi("Antes de que", "Antes de que"),
        bi(
          "antes de que always takes the subjunctive: Quiero hablar contigo antes de que te vayas. With the same subject use antes de + infinitive: Antes de salir, apago la luz.",
          "antes de que үргэлж subjuntivo авна: Quiero hablar contigo antes de que te vayas (Чамайг явахаас өмнө чамтай ярихыг хүсэж байна). Ижил субьект үед antes de + инфинитив: Antes de salir, apago la luz (Гарахаасаа өмнө гэрлээ унтрааж гарна).",
        ),
      ),
    ],
    vocabulary: [
      w("cuando", "куандо", "when", "хэзээ, …үед"),
      w("en cuanto", "эн куанто", "as soon as", "…ангуутаа"),
      w("hasta que", "аста кэ", "until", "…хүртэл"),
      w("después de que", "дэспуэс дэ кэ", "after", "…-ийн дараа"),
      w("antes de que", "антэс дэ кэ", "before", "…-аас өмнө"),
      w("mientras", "миэнтрас", "as long as, while", "…байх хугацаанд"),
      w("graduarse", "градуарсэ", "to graduate", "төгсөх"),
      w("el título", "эль титуло", "degree, diploma", "диплом, зэрэг"),
    ],
    examples: [
      ex("Cuando me gradúe, buscaré trabajo.", "куандо мэ градуэ, бускарэ трабахо", "Би төгсөөд ажил хайна."),
      ex("En cuanto reciba el título, te aviso.", "эн куанто рэсиба эль титуло, тэ абисо", "Дипломоо авангуутаа чамд мэдэгдэнэ."),
      ex("Voy a estudiar hasta que termine el libro.", "бой а эстудиар аста кэ тэрмине эль либро", "Би номыг дуусгах хүртэл сурна."),
      ex("Cuando llego a clase, siempre saludo.", "куандо йэго а класэ, сиэмпрэ салудо", "Хичээлдээ ирэхэд би үргэлж мэндэлдэг."),
    ],
    quiz: quiz([
      q("q1", s("Cuando ___ (yo, terminar) el curso, viajaré."), [s("termino"), s("termine"), s("terminé")], 1),
      q("q2", s("Todos los días, cuando ___ a casa, ceno."), [s("llegue"), s("llego"), s("llegaré")], 1),
      q("q3", s("Esperaré hasta que ___ el autobús."), [s("llega"), s("llegó"), s("llegue")], 2),
      q("q4", s("Antes de que ___, quiero decirte algo."), [s("te vayas"), s("te vas"), s("irte")], 0),
    ]),
  },
);

const jobInterview = lesson(
  "lectura-entrevista-de-trabajo",
  bi("Reading: a job interview", "Уншлага: ажлын ярилцлага"),
  bi("A student answers questions in an interview for a part-time job.", "Оюутан цагийн ажлын ярилцлагад хариулна."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Text", "Эх"),
        bi(
          "Entrevistadora: ¿Por qué quiere trabajar en nuestra librería?\nSarnai: Porque lo que más me gusta es leer, y busco un trabajo que me permita seguir estudiando.\nEntrevistadora: ¿Qué estudia?\nSarnai: Estudio Filología Hispánica en la universidad donde también trabaja mi tía. Cuando termine, me gustaría ser traductora.\nEntrevistadora: ¿Tiene experiencia?\nSarnai: Llevo un año trabajando en una cafetería los fines de semana. Lo bueno de ese trabajo fue que aprendí a tratar con los clientes.\nEntrevistadora: Necesitamos a alguien que pueda trabajar por las tardes.\nSarnai: Sin problema. Por las mañanas tengo clase, pero por las tardes estoy libre.\nEntrevistadora: Perfecto. Le llamaremos antes de que acabe la semana.",
          "Entrevistadora: ¿Por qué quiere trabajar en nuestra librería? (Яагаад манай номын дэлгүүрт ажиллахыг хүсэж байна вэ?)\nSarnai: Porque lo que más me gusta es leer, y busco un trabajo que me permita seguir estudiando. (Надад хамгийн их таалагддаг нь унших, мөн сурсаар байхыг минь зөвшөөрөх ажил хайж байгаа учраас.)\nEntrevistadora: ¿Qué estudia? (Юу сурдаг вэ?)\nSarnai: Estudio Filología Hispánica en la universidad donde también trabaja mi tía. Cuando termine, me gustaría ser traductora. (Нагац эгч минь бас ажилладаг их сургуульд испани хэлний филологи сурдаг. Төгсөөд орчуулагч болмоор байна.)\nEntrevistadora: ¿Tiene experiencia? (Туршлагатай юу?)\nSarnai: Llevo un año trabajando en una cafetería los fines de semana. Lo bueno de ese trabajo fue que aprendí a tratar con los clientes. (Амралтын өдрүүдэд кафед нэг жил ажиллаж байна. Тэр ажлын сайн тал нь үйлчлүүлэгчтэй харьцаж сурсан.)\nEntrevistadora: Necesitamos a alguien que pueda trabajar por las tardes. (Бидэнд үдээс хойш ажиллаж чадах хүн хэрэгтэй.)\nSarnai: Sin problema. Por las mañanas tengo clase, pero por las tardes estoy libre. (Асуудалгүй. Өглөө хичээлтэй ч үдээс хойш чөлөөтэй.)\nEntrevistadora: Perfecto. Le llamaremos antes de que acabe la semana. (Сайн байна. Долоо хоног дуусахаас өмнө таньруу залгана.)",
        ),
      ),
      text(
        bi("What to notice", "Анхаарах зүйл"),
        bi(
          "Relatives: un trabajo que me permita (subjunctive: the job may not exist yet), la universidad donde trabaja (known place). Por + parts of the day: por las tardes. Cuando termine: future → subjunctive. Antes de que acabe: always subjunctive.",
          "Харьяа өгүүлбэр: un trabajo que me permita (subjuntivo: ийм ажил байгаа эсэх нь тодорхойгүй), la universidad donde trabaja (мэдэгдэж буй газар). Por + өдрийн хэсэг: por las tardes. Cuando termine: ирээдүй → subjuntivo. Antes de que acabe: үргэлж subjuntivo.",
        ),
      ),
    ],
    vocabulary: [
      w("la entrevista", "ла энтрэбиста", "interview", "ярилцлага"),
      w("la librería", "ла либрэриа", "bookshop", "номын дэлгүүр"),
      w("la experiencia", "ла экспэриэнсиа", "experience", "туршлага"),
      w("el cliente", "эль клиэнтэ", "customer", "үйлчлүүлэгч"),
      w("el traductor", "эль традуктор", "translator", "орчуулагч"),
      w("tratar con", "тратар кон", "to deal with", "харьцах"),
      w("por las tardes", "пор лас тардэс", "in the afternoons", "үдээс хойш"),
      w("permitir", "пэрмитир", "to allow", "зөвшөөрөх, боломж олгох"),
    ],
    examples: [
      ex("Busco un trabajo que me permita estudiar.", "буско ун трабахо кэ мэ пэрмита эстудиар", "Сурахыг минь зөвшөөрөх ажил хайж байна."),
      ex("Llevo un año trabajando en una cafetería.", "йэбо ун аньо трабахандо эн уна кафэтэриа", "Би кафед нэг жил ажиллаж байна."),
      ex("Por las tardes estoy libre.", "пор лас тардэс эстой либрэ", "Үдээс хойш би чөлөөтэй."),
    ],
    quiz: quiz([
      q("q1", bi("What does Sarnai study?", "Сарнай юу сурдаг вэ?"), [bi("Medicine", "Анагаах ухаан"), bi("Hispanic philology", "Испани хэлний филологи"), bi("Law", "Хууль")], 1),
      q("q2", bi("When is Sarnai free?", "Сарнай хэзээ чөлөөтэй вэ?"), [bi("In the mornings", "Өглөө"), bi("In the afternoons", "Үдээс хойш"), bi("Never", "Хэзээ ч үгүй")], 1),
      q("q3", bi("Why “un trabajo que me permita”?", "Яагаад “un trabajo que me permita”?"), [bi("The job is not known yet", "Ажил хараахан тодорхойгүй"), bi("It is in the past", "Өнгөрсөн цагт"), bi("It is a command", "Тушаал")], 0),
      q("q4", bi("How long has she worked at the cafe?", "Тэр кафед хэр удаан ажиллаж байна вэ?"), [bi("One month", "Нэг сар"), bi("One year", "Нэг жил"), bi("Ten years", "Арван жил")], 1),
    ]),
  },
);

/* ───────────── Module 8 — Culture and society ───────────── */

const dobles = lesson(
  "se-lo-doble-pronombre",
  bi("Two pronouns together: me lo, se lo", "Хоёр төлөөний үг хамт: me lo, se lo"),
  bi("Indirect + direct object pronouns, and why le becomes se.", "Шууд бус + шууд тусагдахуун төлөөний үг, le яагаад se болдог."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Order: indirect first, then direct", "Дараалал: эхлээд шууд бус, дараа нь шууд"),
        bi(
          "When both pronouns are used, the indirect one (me, te, le, nos, os, les) comes first, then the direct one (lo, la, los, las):\n¿Me das el libro? → ¿Me lo das?\nTe explico la regla → Te la explico.\nNos traen las bebidas → Nos las traen.\n\nThe two always sit together, before the conjugated verb. Nothing goes between them.",
          "Хоёр төлөөний үгийг хамт хэрэглэхэд шууд бус (me, te, le, nos, os, les) эхэлж, дараа нь шууд (lo, la, los, las) орно:\n¿Me das el libro? → ¿Me lo das? (Номоо надад өгөх үү? → Надад өгөх үү?)\nTe explico la regla → Te la explico (Дүрмийг чамд тайлбарлая → Чамд тайлбарлая).\nNos traen las bebidas → Nos las traen.\n\nХоёр үг үргэлж хамт, өөрчлөгдсөн үйл үгийн өмнө байна. Дунд нь юу ч орохгүй.",
        ),
      ),
      text(
        bi("Le / les → se", "Le / les → se"),
        bi(
          "le lo and les lo sound bad in Spanish, so le/les becomes se:\nLe doy el regalo a Ana → Se lo doy.\nLes cuento la historia a los niños → Se la cuento.\n\nTo be clear who se refers to, add: Se lo doy a ella / a ellos. With infinitives and gerunds, join them to the end: Quiero dártelo = Te lo quiero dar. Estoy explicándoselo = Se lo estoy explicando.",
          "le lo, les lo гэх нь испани хэлэнд эвгүй сонсогддог тул le/les нь se болно:\nLe doy el regalo a Ana → Se lo doy (Анад бэлгийг өгнө → Түүнд өгнө).\nLes cuento la historia a los niños → Se la cuento.\n\nse хэнийг заахыг тодорхой болгохдоо нэмнэ: Se lo doy a ella / a ellos. Инфинитив, gerundio-той бол төгсгөлд нь залгана: Quiero dártelo = Te lo quiero dar. Estoy explicándoselo = Se lo estoy explicando.",
        ),
      ),
    ],
    vocabulary: [
      w("me lo das", "мэ ло дас", "you give it to me", "чи надад өгнө"),
      w("se lo doy", "сэ ло дой", "I give it to him/her/them", "би түүнд өгнө"),
      w("te lo explico", "тэ ло эксплико", "I explain it to you", "би чамд тайлбарлана"),
      w("regalar", "рэгалар", "to give as a gift", "бэлэглэх"),
      w("prestar", "прэстар", "to lend", "зээлдүүлэх"),
      w("enseñar", "энсэньяр", "to show, teach", "үзүүлэх, заах"),
      w("mandar", "мандар", "to send", "илгээх"),
      w("traer", "траэр", "to bring", "авчрах"),
    ],
    examples: [
      ex("¿Me prestas el diccionario? — Claro, te lo presto.", "мэ прэстас эль диксионарио? — кларо, тэ ло прэсто", "Толь бичгээ надад зээлдүүлэх үү? — Мэдээж, чамд зээлдүүлнэ."),
      ex("Le mando el correo a mi jefe. → Se lo mando.", "лэ мандо эль коррэо а ми хэфэ. → сэ ло мандо", "Дарга руугаа имэйл илгээнэ. → Түүнд илгээнэ."),
      ex("Nos enseñan la ciudad. → Nos la enseñan.", "нос энсэньян ла сиудад. → нос ла энсэньян", "Тэд бидэнд хотыг үзүүлнэ."),
      ex("Quiero regalárselo por su cumpleaños.", "киэро рэгалар сэло пор су кумплэаньос", "Төрсөн өдрөөр нь түүнд үүнийг бэлэглэхийг хүсч байна."),
    ],
    quiz: quiz([
      q("q1", bi("Le doy el libro a Pedro. → ___ doy.", "Le doy el libro a Pedro. → ___ doy."), [s("Le lo"), s("Se lo"), s("Lo se")], 1),
      q("q2", bi("Te explico la lección. → ___ explico.", "Te explico la lección. → ___ explico."), [s("Te la"), s("La te"), s("Se la")], 0),
      q("q3", bi("Quiero ___ (dar + te + lo).", "Quiero ___ (dar + te + lo)."), [s("darlote"), s("dártelo"), s("dalotte")], 1),
      q("q4", bi("Which order is correct?", "Аль дараалал зөв бэ?"), [s("Lo me da"), s("Me lo da"), s("Me da lo")], 1),
    ]),
  },
);

const opiniones = lesson(
  "opinar-creo-que-no-creo-que",
  bi("Giving opinions: creo que / no creo que", "Санал бодол: creo que / no creo que"),
  bi("Indicative for affirmed opinions, subjunctive for doubt and denial.", "Батласан санал бодолд indicativo, эргэлзээ, үгүйсгэлд subjuntivo."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Certainty vs doubt", "Итгэл ба эргэлзээ"),
        bi(
          "Affirmed opinion or certainty → indicative: creo que, pienso que, me parece que, es verdad que, está claro que.\nCreo que la tradición es importante.\nEs verdad que hay mucha diferencia.\n\nDoubt or denial → subjunctive: no creo que, dudo que, no pienso que, no es verdad que, es posible que, quizás.\nNo creo que sea fácil.\nDudo que lleguen a tiempo.\nEs posible que llueva.",
          "Батласан санал бодол, итгэлтэй байдал → indicativo: creo que, pienso que, me parece que, es verdad que, está claro que.\nCreo que la tradición es importante (Уламжлал чухал гэж боддог).\nEs verdad que hay mucha diferencia (Маш их ялгаа байдаг нь үнэн).\n\nЭргэлзээ, үгүйсгэл → subjuntivo: no creo que, dudo que, no pienso que, no es verdad que, es posible que, quizás.\nNo creo que sea fácil (Хялбар гэж бодохгүй байна).\nDudo que lleguen a tiempo (Цагт нь ирнэ гэдэгт эргэлзэж байна).\nEs posible que llueva (Бороо орж магадгүй).",
        ),
      ),
      text(
        bi("Agreeing and disagreeing", "Санал нийлэх, нийлэхгүй байх"),
        bi(
          "Estoy de acuerdo (I agree). No estoy de acuerdo. Tienes razón (you are right). Depende. Por un lado… por otro lado… (On one hand… on the other…). En mi opinión… Desde mi punto de vista…",
          "Estoy de acuerdo (Би санал нэг байна). No estoy de acuerdo (Санал нэг биш). Tienes razón (Чиний зөв). Depende (Нөхцөлөөс шалтгаална). Por un lado… por otro lado… (Нэг талаас… нөгөө талаас…). En mi opinión… (Миний бодлоор…). Desde mi punto de vista… (Миний үзэж байгаагаар…).",
        ),
      ),
    ],
    vocabulary: [
      w("creer que", "крээр кэ", "to think that", "…гэж бодох, итгэх"),
      w("dudar que", "дудар кэ", "to doubt that", "…гэдэгт эргэлзэх"),
      w("estar de acuerdo", "эстар дэ акуэрдо", "to agree", "санал нэгдэх"),
      w("tener razón", "тэнэр расон", "to be right", "зөв байх"),
      w("en mi opinión", "эн ми опинион", "in my opinion", "миний бодлоор"),
      w("por un lado", "пор ун ладо", "on one hand", "нэг талаас"),
      w("quizás", "кисас", "maybe", "магадгүй"),
      w("depende", "дэпэндэ", "it depends", "нөхцөлөөс шалтгаална"),
    ],
    examples: [
      ex("Creo que las tradiciones son importantes.", "крэо кэ лас традисионэс сон импортантэс", "Уламжлал чухал гэж би боддог."),
      ex("No creo que sea una buena idea.", "но крэо кэ сэа уна буэна идэа", "Энэ сайн санаа гэж боддоггүй."),
      ex("Dudo que tengan tiempo.", "дудо кэ тэнган тиэмпо", "Тэднийг цагтай гэдэгт эргэлзэж байна."),
      ex("Quizás vayamos al festival.", "кисас байямос аль фэстибаль", "Магадгүй бид наадамд явна."),
    ],
    quiz: quiz([
      q("q1", s("Creo que Marta ___ razón."), [s("tenga"), s("tiene"), s("tuviera")], 1),
      q("q2", s("No creo que ___ posible."), [s("es"), s("sea"), s("fue")], 1),
      q("q3", bi("“Estoy de acuerdo” means…", "“Estoy de acuerdo” гэдэг нь…"), [bi("I disagree", "Би санал нийлэхгүй"), bi("I agree", "Би санал нэгтэй байна"), bi("I don't know", "Би мэдэхгүй")], 1),
      q("q4", s("Dudo que ___ a venir."), [s("van"), s("vayan"), s("ir")], 1),
    ]),
  },
);

const fiestas = lesson(
  "fiestas-y-tradiciones",
  bi("Festivals and traditions", "Баяр ёслол, уламжлал"),
  bi("Compare Naadam, Tsagaan Sar and Spanish fiestas; para que and a pesar de.", "Наадам, Цагаан сар болон Испанийн баярыг харьцуулах; para que, a pesar de."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Describing a celebration", "Баярыг дүрслэх"),
        bi(
          "Useful structures:\nSe celebra… / Se come… / Se baila… (impersonal se): En Mongolia se celebra el Naadam en julio.\nLa gente suele…: La gente suele visitar a la familia en Tsagaan Sar.\n\nGoals with para que + subjunctive: Se hace para que todos se sientan bienvenidos.\nContrast with a pesar de (que): A pesar de la lluvia, fuimos al desfile. A pesar de que hacía frío, salimos (a pesar de que + indicative for a fact).",
          "Хэрэгтэй бүтцүүд:\nSe celebra… / Se come… / Se baila… (хүн нэрлэхгүй se): En Mongolia se celebra el Naadam en julio (Монголд Наадмыг долдугаар сард тэмдэглэдэг).\nLa gente suele…: La gente suele visitar a la familia en Tsagaan Sar (Цагаан сараар хүмүүс ихэвчлэн ураг төрлийн хүмүүстээ золгодог).\n\nPara que + subjuntivo-оор зорилго: Se hace para que todos se sientan bienvenidos (Бүгд тавтай морилно гэж мэдрүүлэхийн тулд хийдэг).\nA pesar de (que)-ээр эсрэг тэмдэглэл: A pesar de la lluvia, fuimos al desfile (Бороо орж байсан ч парадад явсан). A pesar de que hacía frío, salimos (баримтад a pesar de que + indicativo).",
        ),
      ),
      note(bi("Famous Spanish fiestas: la Tomatina (Buñol), San Fermín (Pamplona), las Fallas (Valencia), la Semana Santa (Seville).", "Испанийн алдартай баяр: la Tomatina (Буньол), San Fermín (Памплона), las Fallas (Валенсия), la Semana Santa (Севилья).")),
    ],
    vocabulary: [
      w("la fiesta", "ла фиэста", "festival, party", "баяр, үдэшлэг"),
      w("la tradición", "ла традисион", "tradition", "уламжлал"),
      w("celebrar", "сэлэбрар", "to celebrate", "тэмдэглэх"),
      w("el desfile", "эль дэсфилэ", "parade", "жагсаал, парад"),
      w("el disfraz", "эль дисфрас", "costume", "хувцаслалт, маск"),
      w("los fuegos artificiales", "лос фуэгос артификиалэс", "fireworks", "салют"),
      w("a pesar de", "а пэсар дэ", "despite", "…хэдий ч"),
      w("para que", "пара кэ", "so that", "…гэж, …хийхийн тулд"),
    ],
    examples: [
      ex("En Mongolia se celebra el Naadam en julio.", "эн монголиа сэ сэлэбра эль наадам эн хулио", "Монголд Наадмыг долдугаар сард тэмдэглэдэг."),
      ex("En Tsagaan Sar la gente suele visitar a sus familiares.", "эн цагаан сар ла хэнтэ суэлэ биситар а сус фамилиарэс", "Цагаан сараар хүмүүс ихэвчлэн ураг төрөлтөнтэйгээ золгодог."),
      ex("Lo hacemos para que todos se sientan cómodos.", "ло асэмос пара кэ тодос сэ сиэнтан комодос", "Бид бүгд тухтай байлгахын тулд үүнийг хийдэг."),
      ex("A pesar de la lluvia, fuimos al desfile.", "а пэсар дэ ла йубия, фуимос аль дэсфилэ", "Бороо орж байсан ч бид парадад явсан."),
    ],
    quiz: quiz([
      q("q1", bi("“Se celebra en julio” means…", "“Se celebra en julio” гэдэг нь…"), [bi("It is celebrated in July", "Долдугаар сард тэмдэглэдэг"), bi("I celebrate in July", "Би долдугаар сард тэмдэглэнэ"), bi("They celebrated in July", "Тэд долдугаар сард тэмдэглэсэн")], 0),
      q("q2", s("Lo hago para que tú ___ feliz."), [s("eres"), s("seas"), s("ser")], 1),
      q("q3", bi("“A pesar de” means…", "“A pesar de” гэдэг нь…"), [bi("because of", "улмаас"), bi("despite", "хэдий ч"), bi("thanks to", "ачаар")], 1),
    ]),
  },
);

const cultureShock = lesson(
  "choque-cultural-y-costumbres",
  bi("Culture differences and manners", "Соёлын ялгаа, ёс заншил"),
  bi("Compare customs and react to them politely.", "Заншил харьцуулж, эелдэгээр сэтгэгдлээ илэрхийлэх."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Comparing customs", "Заншил харьцуулах"),
        bi(
          "En España la gente cena más tarde que en Mongolia. Allí se saluda con dos besos. Aquí se da la mano. Lo normal es llegar un poco tarde a una fiesta. En Mongolia es costumbre ofrecer té con leche a los invitados.\n\nUseful: es costumbre / es normal / está bien visto (is well regarded) / está mal visto (is frowned upon) / es de mala educación (it is rude).",
          "En España la gente cena más tarde que en Mongolia (Испанид хүмүүс Монголоос оройтож оройн хоол иддэг). Allí se saluda con dos besos (Тэнд хоёр хацар үнсэж мэндэлдэг). Aquí se da la mano (Энд гар барьж мэндэлдэг). Lo normal es llegar un poco tarde a una fiesta (Үдэшлэгт бага зэрэг хоцорч очих нь хэвийн). En Mongolia es costumbre ofrecer té con leche a los invitados (Монголд зочдод сүүтэй цай өргөх заншилтай).\n\nХэрэгтэй: es costumbre (заншилтай) / es normal (хэвийн) / está bien visto (сайн хүлээн авдаг) / está mal visto (муугаар хардаг) / es de mala educación (бүдүүлэг).",
        ),
      ),
      text(
        bi("Reacting to a custom", "Заншилд хариу үйлдэл үзүүлэх"),
        bi(
          "Me sorprende que la gente hable tan alto. Me parece raro que cenen tan tarde. Lo que más me llamó la atención fue… (what struck me most was…). Me parece interesante / me parece una buena idea.",
          "Me sorprende que la gente hable tan alto (Хүмүүс ингэж чанга ярьдаг нь гайхмаар). Me parece raro que cenen tan tarde (Ингэж оройтож хоолложгүй гэж надад хачин санагддаг). Lo que más me llamó la atención fue… (Намайг хамгийн их гайхшруулсан нь…). Me parece interesante / me parece una buena idea (Сонирхолтой санагдаж байна / сайн санаа юм).",
        ),
      ),
    ],
    vocabulary: [
      w("la costumbre", "ла костумбрэ", "custom", "заншил"),
      w("saludar", "салудар", "to greet", "мэндлэх"),
      w("el beso", "эль бэсо", "kiss", "үнсэлт"),
      w("dar la mano", "дар ла мано", "to shake hands", "гар барих"),
      w("el invitado", "эль инбитадо", "guest", "зочин"),
      w("es de mala educación", "эс дэ мала эдукасион", "it is rude", "бүдүүлэг"),
      w("llamar la atención", "йамар ла атэнсион", "to strike, catch attention", "анхаарал татах"),
      w("raro", "рраро", "strange", "хачин"),
    ],
    examples: [
      ex("En España se saluda con dos besos.", "эн эспанья сэ салуда кон дос бэсос", "Испанид хоёр хацар үнсэж мэндэлдэг."),
      ex("Es de mala educación llegar sin avisar.", "эс дэ мала эдукасион йэгар син абисар", "Мэдэгдэлгүй очих нь бүдүүлэг."),
      ex("Lo que más me llamó la atención fue la hora de la cena.", "ло кэ мас мэ йамо ла атэнсион фуэ ла ора дэ ла сэна", "Намайг хамгийн их гайхшруулсан нь оройн хоолны цаг."),
      ex("Me parece raro que cenen tan tarde.", "мэ парэсэ рраро кэ сэнэн тан тардэ", "Ингэж оройтож хоолложгүй гэж надад хачин санагддаг."),
    ],
    quiz: quiz([
      q("q1", bi("“Está mal visto” means…", "“Está mal visto” гэдэг нь…"), [bi("It is well regarded", "Сайн хүлээн авдаг"), bi("It is frowned upon", "Муугаар хардаг"), bi("It is invisible", "Харагддаггүй")], 1),
      q("q2", s("Me parece raro que la gente ___ tan tarde."), [s("cena"), s("cene"), s("cenar")], 1),
      q("q3", bi("“dar la mano” means…", "“dar la mano” гэдэг нь…"), [bi("to shake hands", "гар барих"), bi("to help", "тусалах"), bi("to give a gift", "бэлэг өгөх")], 0),
    ]),
  },
);

const festivalChat = lesson(
  "conversacion-dos-culturas",
  bi("Conversation: two cultures", "Яриа: хоёр соёл"),
  bi("Zaya and her Spanish friend Lucía compare Tsagaan Sar and Nochebuena.", "Заяа, испани найз Лусиа хоёр Цагаан сар, Nochebuena-г харьцуулна."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Lucía: Zaya, cuéntame, ¿cómo celebráis el Año Nuevo en Mongolia?\nZaya: Lo llamamos Tsagaan Sar y es la fiesta más importante. Se celebra entre enero y marzo, según el calendario lunar. Cuando llega el primer día, la gente se pone el deel y visita a toda la familia.\nLucía: ¿Y qué se come?\nZaya: Se preparan muchísimos buuz. Hacemos cientos para que nadie se quede sin comer. Además, se saluda con un gesto especial: los jóvenes sostienen los brazos de los mayores.\nLucía: ¡Qué bonito! Aquí en España Nochebuena es la fiesta familiar más importante. Todos cenan juntos y no creo que haya una familia que no se reúna.\nZaya: ¿Y qué hacéis?\nLucía: Cenamos marisco y cordero, y los niños esperan los regalos. Mi abuela siempre nos los da el 6 de enero, el día de Reyes.\nZaya: Me gustaría vivirlo algún día.\nLucía: Pues cuando vengas a Madrid, te lo enseñaré todo.",
          "Lucía: Zaya, cuéntame, ¿cómo celebráis el Año Nuevo en Mongolia? (Заяа, хэлээч, Монголд Шинэ жилийг хэрхэн тэмдэглэдэг вэ?)\nZaya: Lo llamamos Tsagaan Sar y es la fiesta más importante. Se celebra entre enero y marzo, según el calendario lunar. Cuando llega el primer día, la gente se pone el deel y visita a toda la familia. (Бид Цагаан сар гэдэг, хамгийн чухал баяр. Сарны тооллоор нэгдүгээр сараас гуравдугаар сарын хооронд болно. Эхний өдөр хүмүүс дээлээ өмсөж бүх ураг төрөлтөндөө очдог.)\nLucía: ¿Y qué se come? (Юу иддэг вэ?)\nZaya: Se preparan muchísimos buuz. Hacemos cientos para que nadie se quede sin comer. Además, se saluda con un gesto especial: los jóvenes sostienen los brazos de los mayores. (Маш олон бууз хийдэг. Хэн ч өлсөхгүйн тулд хэдэн зуугаар хийнэ. Бас онцгой мэндчилгээтэй: залуучууд ахмадуудын гарыг тулж золгодог.)\nLucía: ¡Qué bonito! Aquí en España Nochebuena es la fiesta familiar más importante. Todos cenan juntos y no creo que haya una familia que no se reúna. (Ямар сайхан! Испанид Nochebuena (Христийн мэндэлсний баярын өмнөх орой) хамгийн чухал гэр бүлийн баяр. Бүгд хамт оройн хоол иддэг, цуглардаггүй гэр бүл байхгүй болов уу.)\nZaya: ¿Y qué hacéis? (Та нар юу хийдэг вэ?)\nLucía: Cenamos marisco y cordero, y los niños esperan los regalos. Mi abuela siempre nos los da el 6 de enero, el día de Reyes. (Далайн хоол, хурганы мах иддэг, хүүхдүүд бэлэг хүлээдэг. Эмээ маань бидэнд үргэлж 1 сарын 6-нд, Хаадын өдөр өгдөг.)\nZaya: Me gustaría vivirlo algún día. (Хэзээ нэгэн цагт үүнийг мэдэрмээр байна.)\nLucía: Pues cuando vengas a Madrid, te lo enseñaré todo. (Тэгвэл Мадрид ирэхэд чинь би бүгдийг үзүүлнэ.)",
        ),
      ),
    ],
    vocabulary: [
      w("el calendario lunar", "эль календарио лунар", "lunar calendar", "сарны тоолол"),
      w("el deel", "эль дээл", "traditional Mongolian coat", "дээл"),
      w("los buuz", "лос буус", "steamed dumplings", "бууз"),
      w("la Nochebuena", "ла ночэбуэна", "Christmas Eve", "Христийн мэндэлсний баярын өмнөх орой"),
      w("el cordero", "эль кордэро", "lamb", "хурганы мах"),
      w("reunirse", "рэунирсэ", "to get together", "цуглах"),
      w("el día de Reyes", "эль диа дэ рэйэс", "Epiphany, 6 January", "Хаадын өдөр"),
      w("el gesto", "эль хэсто", "gesture", "дохио, үйлдэл"),
    ],
    examples: [
      ex("Se celebra según el calendario lunar.", "сэ сэлэбра сэгун эль календарио лунар", "Сарны тооллоор тэмдэглэдэг."),
      ex("Hacemos cientos de buuz para que nadie se quede sin comer.", "асэмос сиэнтос дэ буус пара кэ надиэ сэ кэдэ син комэр", "Хэн ч өлсөхгүйн тулд бид хэдэн зуун бууз хийдэг."),
      ex("No creo que haya una familia que no se reúna.", "но крэо кэ ая уна фамилиа кэ но сэ рэуна", "Цуглардаггүй гэр бүл байхгүй болов уу."),
    ],
    quiz: quiz([
      q("q1", bi("When is Tsagaan Sar?", "Цагаан сар хэзээ вэ?"), [bi("Between January and March, by the lunar calendar", "Сарны тооллоор 1–3 сарын хооронд"), bi("Always on 25 December", "Үргэлж 12 сарын 25"), bi("In July", "Долдугаар сард")], 0),
      q("q2", bi("When does Lucía's grandmother give the presents?", "Лусиагийн эмээ бэлгийг хэзээ өгдөг вэ?"), [bi("On 24 December", "12 сарын 24-нд"), bi("On 6 January", "1 сарын 6-нд"), bi("On 1 May", "5 сарын 1-нд")], 1),
      q("q3", bi("Why do they make so many buuz?", "Яагаад маш олон бууз хийдэг вэ?"), [bi("To sell them", "Зарахын тулд"), bi("So that nobody goes without food", "Хэн ч өлсөхгүйн тулд"), bi("Because they are cheap", "Хямд учраас")], 1),
    ]),
  },
);

/* ───────────── Module 9 — Everyday problems ───────────── */

const complaints = lesson(
  "quejas-y-reclamaciones",
  bi("Complaints and claims", "Гомдол, нэхэмжлэл"),
  bi("Say what is wrong politely and ask for a solution.", "Юу буруу байгааг эелдэгээр хэлж, шийдэл хүсэх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Politely but clearly", "Эелдэг боловч тодорхой"),
        bi(
          "Describe the problem: No funciona la calefacción. El producto llegó roto. Me cobraron dos veces. La habitación no estaba limpia.\nSay what you want: Querría hablar con el encargado. Quiero que me devuelvan el dinero. Le pido que lo arregle hoy mismo. ¿Podría cambiármelo?\nSoften: Siento molestarle, pero… / Perdone, creo que ha habido un error.",
          "Асуудлыг тодорхойлох: No funciona la calefacción (Халаалт ажиллахгүй байна). El producto llegó roto (Бүтээгдэхүүн эвдэрсэн ирсэн). Me cobraron dos veces (Надаас хоёр удаа мөнгө авсан). La habitación no estaba limpia (Өрөө цэвэр биш байсан).\nХүссэнээ хэлэх: Querría hablar con el encargado (Менежертэй уулзмаар байна). Quiero que me devuelvan el dinero (Мөнгийг минь буцааж өгөхийг хүсч байна). Le pido que lo arregle hoy mismo (Өнөөдөр засахыг танаас хүсье). ¿Podría cambiármelo? (Солиулж болох уу?)\nЭелдэг болгох: Siento molestarle, pero… (Төвөг удаж байгаадаа уучлаарай, гэхдээ…) / Perdone, creo que ha habido un error (Уучлаарай, алдаа гарсан бололтой).",
        ),
      ),
      note(bi("Spanish shops and hotels often have a “hoja de reclamaciones”: a formal complaint form you can ask for.", "Испанийн дэлгүүр, зочид буудалд “hoja de reclamaciones” гэсэн албан ёсны гомдлын маягт байдаг, хүссэн үедээ гуйж болно.")),
    ],
    vocabulary: [
      w("la queja", "ла кэха", "complaint", "гомдол"),
      w("la reclamación", "ла рэкламасион", "formal claim", "албан ёсны гомдол"),
      w("el encargado", "эль энкаргадо", "manager", "менежер"),
      w("el reembolso", "эль рээмболсо", "refund", "мөнгө буцаалт"),
      w("cobrar", "кобрар", "to charge", "мөнгө авах"),
      w("roto", "рото", "broken", "эвдэрсэн"),
      w("cambiar", "камбиар", "to exchange", "солих"),
      w("funcionar", "фунсионар", "to work", "ажиллах"),
    ],
    examples: [
      ex("Perdone, me han cobrado dos veces.", "пэрдонэ, мэ ан кобрадо дос бэсэс", "Уучлаарай, надаас хоёр удаа мөнгө авсан байна."),
      ex("Querría hablar con el encargado.", "кэриа аблар кон эль энкаргадо", "Менежертэй уулзмаар байна."),
      ex("Quiero que me devuelvan el dinero.", "киэро кэ мэ дэбуэльван эль динэро", "Мөнгөө буцааж өгөхийг хүсч байна."),
      ex("El producto llegó roto.", "эль продукто йэго рото", "Бүтээгдэхүүн эвдэрсэн ирсэн."),
    ],
    quiz: quiz([
      q("q1", s("Quiero que me ___ el dinero."), [s("devuelven"), s("devuelvan"), s("devolver")], 1),
      q("q2", bi("“Me han cobrado dos veces” means…", "“Me han cobrado dos veces” гэдэг нь…"), [bi("I was charged twice", "Надаас хоёр удаа мөнгө авсан"), bi("I paid nothing", "Би юу ч төлөөгүй"), bi("I charged twice", "Би хоёр удаа мөнгө авсан")], 0),
      q("q3", bi("Which is the politest?", "Аль нь хамгийн эелдэг вэ?"), [s("Dame el dinero."), s("¿Podría devolverme el dinero?"), s("Devuelve el dinero ya.")], 1),
    ]),
  },
);

const perifrasis2 = lesson(
  "perifrasis-de-obligacion-y-cambio",
  bi("Obligation and gradual change: tener que, hay que, ir + gerundio", "Үүрэг ба аажим өөрчлөлт: tener que, hay que, ir + gerundio"),
  bi("Must, one has to, no need, and slow change.", "Ёстой, хийх хэрэгтэй, хэрэггүй, аажим өөрчлөлт."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Obligation", "Үүрэг"),
        bi(
          "tener que + infinitive = must (personal): Tengo que pagar el alquiler.\nhay que + infinitive = one must (general): Hay que avisar con un mes de antelación.\ndeber + infinitive = ought to: Debes llamar al casero.\nno hace falta + infinitive = no need to: No hace falta traer el original.",
          "tener que + инфинитив = ёстой (хувь хүн): Tengo que pagar el alquiler (Би түрээсээ төлөх ёстой).\nhay que + инфинитив = ерөнхийдөө хийх хэрэгтэй: Hay que avisar con un mes de antelación (Нэг сарын өмнө мэдэгдэх хэрэгтэй).\ndeber + инфинитив = хийх ёстой, зохистой: Debes llamar al casero (Чи байрны эзэнтэй холбогдох хэрэгтэй).\nno hace falta + инфинитив = хэрэггүй: No hace falta traer el original (Эх хувийг авчрах шаардлагагүй).",
        ),
      ),
      text(
        bi("Gradual change and keeping going", "Аажим өөрчлөлт, үргэлжлэх"),
        bi(
          "ir + gerund = gradually: El ruido va aumentando. Voy mejorando mi español poco a poco.\nseguir + gerund = to keep on: Sigue goteando el grifo (the tap is still dripping).\nllevar + sin + infinitive = for a while without: Llevamos una semana sin agua caliente.",
          "ir + gerundio = аажмаар: El ruido va aumentando (Дуу чимээ нэмэгдсээр байна). Voy mejorando mi español poco a poco (Испани хэлээ аажмаар сайжруулж байна).\nseguir + gerundio = үргэлжлэх: Sigue goteando el grifo (Усны цорго дусалсаар л байна).\nllevar + sin + инфинитив = хэсэг хугацаанд …гүй: Llevamos una semana sin agua caliente (Бид нэг долоо хоног халуун усгүй байна).",
        ),
      ),
    ],
    vocabulary: [
      w("tener que", "тэнэр кэ", "must, have to", "ёстой"),
      w("hay que", "ай кэ", "one has to", "хийх хэрэгтэй"),
      w("no hace falta", "но асэ фальта", "no need", "хэрэггүй"),
      w("el alquiler", "эль алькилэр", "rent", "түрээс"),
      w("el casero", "эль касэро", "landlord", "байрны эзэн"),
      w("el grifo", "эль грифо", "tap", "усны цорго"),
      w("gotear", "готэар", "to drip", "дусалах"),
      w("poco a poco", "поко а поко", "little by little", "аажмаар"),
    ],
    examples: [
      ex("Hay que avisar con un mes de antelación.", "ай кэ абисар кон ун мэс дэ антэласион", "Нэг сарын өмнө мэдэгдэх хэрэгтэй."),
      ex("Tengo que llamar al casero.", "тэнго кэ йамар аль касэро", "Би байрны эзэнтэй холбогдох ёстой."),
      ex("Sigue goteando el grifo.", "сигэ готэандо эль грифо", "Цорго дусалсаар л байна."),
      ex("Llevamos una semana sin agua caliente.", "йэбамос уна сэмана син агуа кальиэнтэ", "Бид нэг долоо хоног халуун усгүй байна."),
    ],
    quiz: quiz([
      q("q1", bi("“Hay que pagar” expresses…", "“Hay que pagar” нь юуг илэрхийлэх вэ?"), [bi("a general obligation", "ерөнхий үүрэг"), bi("a past habit", "өнгөрсөн зуршил"), bi("a wish", "хүсэл")], 0),
      q("q2", s("___ una semana sin internet."), [s("Voy"), s("Llevo"), s("Sigo")], 1),
      q("q3", bi("“No hace falta” means…", "“No hace falta” гэдэг нь…"), [bi("It's necessary", "Заавал хэрэгтэй"), bi("There is no need", "Хэрэггүй"), bi("It's missing", "Дутуу байна")], 1),
    ]),
  },
);

const porPara2 = lesson(
  "por-y-para-practica",
  bi("Por and para: more practice", "Por, para: нэмэлт дадлага"),
  bi("Common fixed phrases and mixed examples.", "Түгээмэл тогтвортой хэллэг, холимог жишээ."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Fixed phrases with por", "Por-той тогтвортой хэллэг"),
        bi(
          "por favor (please), por supuesto (of course), por ejemplo (for example), por fin (at last), por eso (that's why), por cierto (by the way), por lo menos (at least), por si acaso (just in case), por primera vez (for the first time), por teléfono / por correo (by phone / email).",
          "por favor (гуйя), por supuesto (мэдээж), por ejemplo (жишээлбэл), por fin (эцэст нь), por eso (тийм учраас), por cierto (дашрамд), por lo menos (наад зах нь), por si acaso (юу болох бол гэж), por primera vez (анх удаа), por teléfono / por correo (утсаар / имэйлээр).",
        ),
      ),
      text(
        bi("Para with a time, person or aim", "Para цаг, хүн, зорилготой"),
        bi(
          "Para cuándo: Lo necesito para mañana.\nPara quién: Es un regalo para mi madre.\nPara qué: Sirve para cortar papel. ¿Para qué estudias español?\nPara + infinitive: Uso el diccionario para buscar palabras.\n\nContrast: Trabajo por mi familia (for their sake) / Trabajo para mi familia (my goal, or I work in the family firm).",
          "Para cuándo (хэдэн цаг хүртэл): Lo necesito para mañana (Надад энэ маргааш хүртэл хэрэгтэй).\nPara quién: Es un regalo para mi madre (Ээждээ зориулсан бэлэг).\nPara qué: Sirve para cortar papel (Цаас таслахад хэрэглэнэ). ¿Para qué estudias español? (Юуны тулд испани хэл сурч байна вэ?)\nPara + инфинитив: Uso el diccionario para buscar palabras.\n\nХарьцуулалт: Trabajo por mi familia (гэр бүлийнхээ төлөө, тэдний нэрийн өмнөөс) / Trabajo para mi familia (гэр бүлд зориулж, эсвэл гэр бүлийн бизнест ажилладаг).",
        ),
      ),
    ],
    vocabulary: [
      w("por supuesto", "пор супуэсто", "of course", "мэдээж"),
      w("por cierto", "пор сиэрто", "by the way", "дашрамд хэлэхэд"),
      w("por lo menos", "пор ло мэнос", "at least", "наад зах нь"),
      w("por si acaso", "пор си акасо", "just in case", "юу болох бол гэж"),
      w("por primera vez", "пор примэра бэс", "for the first time", "анх удаа"),
      w("¿para qué?", "пара кэ", "what for?", "юуны тулд?"),
      w("servir para", "сэрбир пара", "to be used for", "…-д хэрэглэгдэх"),
      w("el botón", "эль ботон", "button", "товчлуур"),
    ],
    examples: [
      ex("Por cierto, ¿tienes mi dirección?", "пор сиэрто, тиэнэс ми дирэксион", "Дашрамд хэлэхэд, чамд миний хаяг байгаа юу?"),
      ex("Llévate un paraguas por si acaso.", "йэбатэ ун парагуас пор си акасо", "Юу болох бол гэж шүхэр аваарай."),
      ex("¿Para qué sirve este botón?", "пара кэ сирбэ эстэ ботон", "Энэ товчлуур юунд хэрэглэгддэг вэ?"),
      ex("Es la primera vez que viajo por Europa.", "эс ла примэра бэс кэ биахо пор эуропа", "Би Европоор анх удаа аялж байна."),
    ],
    quiz: quiz([
      q("q1", s("¿___ qué estudias español?"), [s("Por"), s("Para"), s("De")], 1),
      q("q2", bi("“Por si acaso” means…", "“Por si acaso” гэдэг нь…"), [bi("just in case", "юу болох бол гэж"), bi("of course", "мэдээж"), bi("by the way", "дашрамд")], 0),
      q("q3", s("Lo necesito ___ el martes."), [s("por"), s("para"), s("en")], 1),
      q("q4", s("Hablamos ___ teléfono."), [s("para"), s("por"), s("con")], 1),
    ]),
  },
);

const realConditions = lesson(
  "condiciones-reales-problemas",
  bi("If there's a problem…: real conditions", "Асуудал гарвал…: бодит нөхцөл"),
  bi("Si + present, then future, present or imperative; unless, as long as.", "Si + одоо цаг, дараа нь futuro, presente, imperativo; unless, as long as."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Possible situations", "Боломжит нөхцөл"),
        bi(
          "si + present → present / future / imperative:\nSi no funciona, lo cambiamos. (present)\nSi tienes un problema, te ayudaré. (future)\nSi llegas tarde, llama al hotel. (imperative)\n\nsi is not followed by the present subjunctive, and not by the future: Si llueve mañana, nos quedaremos en casa.",
          "si + presente → presente / futuro / imperativo:\nSi no funciona, lo cambiamos (Ажиллахгүй бол солино). (presente)\nSi tienes un problema, te ayudaré (Асуудал гарвал туслана). (futuro)\nSi llegas tarde, llama al hotel (Хоцрох бол зочид буудал руу залга). (imperativo)\n\nsi-ийн дараа presente de subjuntivo ч, futuro ч хэрэглэхгүй: Si llueve mañana, nos quedaremos en casa (Маргааш бороо орвол бид гэртээ үлдэнэ).",
        ),
      ),
      text(
        bi("Other conditional words", "Бусад нөхцөлт үгс"),
        bi(
          "a menos que + subjunctive (unless): No salgo a menos que pare de llover.\nsiempre que / con tal de que + subjunctive (as long as): Te presto el coche siempre que lo cuides.\nen caso de que + subjunctive (in case): Llévate el cargador en caso de que lo necesites.\nde lo contrario / si no (otherwise).",
          "a menos que + subjuntivo (…гэхээс бусад тохиолдолд): No salgo a menos que pare de llover (Бороо зогсохгүй бол гарахгүй).\nsiempre que / con tal de que + subjuntivo (…байх нөхцөлд): Te presto el coche siempre que lo cuides (Чи сайн хамгаалах нөхцөлд машинаа зээлдүүлнэ).\nen caso de que + subjuntivo (…тохиолдолд): Llévate el cargador en caso de que lo necesites.\nde lo contrario / si no (эс бөгөөс).",
        ),
      ),
    ],
    vocabulary: [
      w("si", "си", "if", "хэрэв"),
      w("a menos que", "а мэнос кэ", "unless", "…гэхээс бусад тохиолдолд"),
      w("siempre que", "сиэмпрэ кэ", "as long as", "…байх нөхцөлд"),
      w("en caso de que", "эн касо дэ кэ", "in case", "…тохиолдолд"),
      w("de lo contrario", "дэ ло контрарио", "otherwise", "эс бөгөөс"),
      w("la avería", "ла абэриа", "breakdown, fault", "эвдрэл"),
      w("cuidar", "куидар", "to take care of", "анхаарч хамгаалах"),
      w("parar de llover", "парар дэ йобэр", "to stop raining", "бороо зогсох"),
    ],
    examples: [
      ex("Si hay una avería, llama al casero.", "си ай уна абэриа, йама аль касэро", "Эвдрэл гарвал байрны эзэнд залга."),
      ex("Si no funciona, te devolvemos el dinero.", "си но фунсиона, тэ дэболбэмос эль динэро", "Ажиллахгүй бол бид мөнгийг чинь буцаана."),
      ex("Te dejo el coche siempre que lo cuides.", "тэ дэхо эль кочэ сиэмпрэ кэ ло куидэс", "Чи сайн анхаарах нөхцөлд би чамд машинаа өгнө."),
      ex("Llévate el abrigo en caso de que haga frío.", "йэбатэ эль абриго эн касо дэ кэ ага фрио", "Хүйтэн байх тохиолдолд пальтогоо ав."),
    ],
    quiz: quiz([
      q("q1", s("Si ___ mañana, no saldremos."), [s("llueva"), s("llueve"), s("lloverá")], 1),
      q("q2", s("No voy a menos que tú ___ también."), [s("vienes"), s("vengas"), s("vendrás")], 1),
      q("q3", bi("“siempre que” (+ subjunctive) means…", "“siempre que” (+ subjuntivo) гэдэг нь…"), [bi("always", "үргэлж"), bi("as long as", "…байх нөхцөлд"), bi("never", "хэзээ ч")], 1),
    ]),
  },
);

const flatDialogue = lesson(
  "dialogo-problema-en-el-piso",
  bi("Dialogue: a problem in the flat", "Яриа: байрны асуудал"),
  bi("Erdene phones the landlord about broken heating.", "Эрдэнэ халаалт эвдэрсэн тухай байрны эзэнд залгана."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Erdene: Buenos días, señor Ruiz. Soy Erdene, la inquilina del tercero. Le llamo porque la calefacción no funciona.\nCasero: Vaya. ¿Desde cuándo?\nErdene: Llevo tres días sin calefacción. Se lo dije el lunes, pero todavía nadie ha venido.\nCasero: Perdone, se me olvidó llamar al técnico. Se lo digo hoy mismo.\nErdene: Hace mucho frío y tengo que trabajar en casa. Si no viene mañana, tendré que buscar otra solución.\nCasero: No hace falta. En cuanto hable con él, le aviso. Mientras tanto, ¿quiere que le lleve un radiador eléctrico?\nErdene: Se lo agradecería mucho. Y, por favor, dígale al técnico que llame antes de venir.\nCasero: Se lo diré. Acabo de apuntarlo en mi agenda.",
          "Erdene: Buenos días, señor Ruiz. Soy Erdene, la inquilina del tercero. Le llamo porque la calefacción no funciona. (Өглөөний мэнд, ноён Руис. Би гуравдугаар давхрын түрээслэгч Эрдэнэ байна. Халаалт ажиллахгүй байгаа тул залгаж байна.)\nCasero: Vaya. ¿Desde cuándo? (Өө. Хэзээнээс вэ?)\nErdene: Llevo tres días sin calefacción. Se lo dije el lunes, pero todavía nadie ha venido. (Гурван өдөр халаалтгүй байна. Даваа гарагт хэлсэн ч хараахан хэн ч ирээгүй.)\nCasero: Perdone, se me olvidó llamar al técnico. Se lo digo hoy mismo. (Уучлаарай, техникчид залгахаа мартчихсан. Өнөөдөр шууд хэлье.)\nErdene: Hace mucho frío y tengo que trabajar en casa. Si no viene mañana, tendré que buscar otra solución. (Маш хүйтэн, гэртээ ажиллах ёстой. Маргааш ирэхгүй бол өөр шийдэл хайх хэрэгтэй болно.)\nCasero: No hace falta. En cuanto hable con él, le aviso. Mientras tanto, ¿quiere que le lleve un radiador eléctrico? (Хэрэггүй. Түүнтэй ярьсан даруйдаа мэдэгдье. Тэр хооронд цахилгаан халаагуур авчирч өгөх үү?)\nErdene: Se lo agradecería mucho. Y, por favor, dígale al técnico que llame antes de venir. (Маш их талархах байсан. Мөн техникчид ирэхээсээ өмнө залгахыг хэлээрэй.)\nCasero: Se lo diré. Acabo de apuntarlo en mi agenda. (Хэлье. Саяхан дэвтэртээ тэмдэглэчихлээ.)",
        ),
      ),
    ],
    vocabulary: [
      w("el inquilino", "эль инкилино", "tenant", "түрээслэгч"),
      w("la calefacción", "ла калэфаксион", "heating", "халаалт"),
      w("el técnico", "эль тэкнико", "technician", "техникч"),
      w("el radiador", "эль рраиадор", "radiator", "халаагуур"),
      w("mientras tanto", "миэнтрас танто", "in the meantime", "тэр хооронд"),
      w("agradecer", "аградэсэр", "to be grateful for", "талархах"),
      w("apuntar", "апунтар", "to note down", "тэмдэглэх"),
      w("la solución", "ла солусион", "solution", "шийдэл"),
    ],
    examples: [
      ex("Llevo tres días sin calefacción.", "йэбо трэс диас син калэфаксион", "Би гурван өдөр халаалтгүй байна."),
      ex("Se lo dije el lunes.", "сэ ло дихэ эль лунэс", "Би үүнийг түүнд даваа гарагт хэлсэн."),
      ex("En cuanto hable con él, le aviso.", "эн куанто абле кон эль, лэ абисо", "Түүнтэй ярьсан даруйдаа танд мэдэгдье."),
    ],
    quiz: quiz([
      q("q1", bi("What is broken?", "Юу эвдэрсэн бэ?"), [bi("The heating", "Халаалт"), bi("The washing machine", "Угаалгын машин"), bi("The door", "Хаалга")], 0),
      q("q2", bi("How long has Erdene been without heating?", "Эрдэнэ хэр удаан халаалтгүй байна вэ?"), [bi("One day", "Нэг өдөр"), bi("Three days", "Гурван өдөр"), bi("One month", "Нэг сар")], 1),
      q("q3", bi("What does the landlord offer meanwhile?", "Байрны эзэн тэр хооронд юу санал болгов?"), [bi("A refund", "Мөнгө буцаалт"), bi("An electric heater", "Цахилгаан халаагуур"), bi("A new flat", "Шинэ байр")], 1),
      q("q4", bi("“Se lo diré”: who is the person se refers to?", "“Se lo diré” дахь se нь хэнийг заасан бэ?"), [bi("the technician", "техникч"), bi("nobody", "хэнийг ч биш"), bi("the tenant", "түрээслэгч")], 0),
    ]),
  },
);

/* ───────────── Module 10 — Review, practice and assessment ───────────── */

const reviewPast = lesson(
  "repaso-pasado-y-estilo-indirecto",
  bi("Review: the past and reported speech", "Давтлага: өнгөрсөн цаг ба шууд бус яриа"),
  bi("Imperfecto, indefinido, perfecto, pluscuamperfecto and dijo que.", "Imperfecto, indefinido, perfecto, pluscuamperfecto ба dijo que."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Which past tense?", "Аль өнгөрсөн цаг вэ?"),
        bi(
          "Indefinido: finished events with a time: Ayer compré un móvil.\nImperfecto: habits, descriptions, background: Antes vivía en Darkhan. Hacía frío.\nPerfecto: experiences or a period not finished: Nunca he estado en Chile. Esta semana he trabajado mucho.\nPluscuamperfecto: before another past moment: Cuando llegué, ya habían salido.\n\nReported speech in the past moves the tense one step back: “Estoy cansado” → Dijo que estaba cansado. “Llegaré tarde” → Dijo que llegaría tarde. “He terminado” → Dijo que había terminado.",
          "Indefinido: цагтай, дууссан үйл явдал: Ayer compré un móvil (Өчигдөр утас авсан).\nImperfecto: зуршил, дүрслэл, дэвсгэр: Antes vivía en Darkhan (Урьд нь Дарханд амьдардаг байсан). Hacía frío (Хүйтэн байсан).\nPerfecto: туршлага эсвэл дуусаагүй хугацаа: Nunca he estado en Chile (Чилид хэзээ ч очиж байгаагүй). Esta semana he trabajado mucho (Энэ долоо хоногт их ажилласан).\nPluscuamperfecto: өөр нэг өнгөрсөн мөчөөс өмнө: Cuando llegué, ya habían salido (Намайг ирэхэд тэд аль хэдийн явчихсан байсан).\n\nӨнгөрсөн цагийн шууд бус яриа цагийг нэг шатаар ухраана: “Estoy cansado” → Dijo que estaba cansado. “Llegaré tarde” → Dijo que llegaría tarde. “He terminado” → Dijo que había terminado.",
        ),
      ),
    ],
    vocabulary: [
      w("ayer", "аейр", "yesterday", "өчигдөр"),
      w("antes", "антэс", "before", "урьд нь"),
      w("nunca", "нунка", "never", "хэзээ ч"),
      w("ya", "йа", "already", "аль хэдийн"),
      w("esta semana", "эста сэмана", "this week", "энэ долоо хоногт"),
      w("dijo que", "дихо кэ", "he/she said that", "…гэж хэлсэн"),
      w("había salido", "абиа салидо", "had left", "явчихсан байсан"),
      w("llegaría", "йэгариа", "would arrive", "ирнэ гэж"),
    ],
    examples: [
      ex("Cuando era niño, vivía en el campo, pero a los diez años me mudé a la ciudad.", "куандо эра ниньо, бибиа эн эль кампо, пэро а лос диэс аньос мэ мудэ а ла сиудад", "Намайг бага байхад хөдөө амьдардаг байсан ч арван настайдаа хот руу нүүсэн."),
      ex("Nunca había visto el mar hasta ese viaje.", "нунка абиа бисто эль мар аста эсэ биахэ", "Тэр аяллаас өмнө би далай хэзээ ч харж байгаагүй."),
      ex("Me dijo que llegaría tarde.", "мэ дихо кэ йэгариа тардэ", "Тэр надад хоцорч ирнэ гэж хэлсэн."),
      ex("Esta semana he trabajado mucho.", "эста сэмана э трабахадо мучо", "Энэ долоо хоногт би их ажилласан."),
    ],
    quiz: quiz([
      q("q1", s("Cuando llegué al cine, la película ya ___."), [s("empezó"), s("había empezado"), s("empezaba")], 1),
      q("q2", s("“Hacía sol” is…"), [bi("a description", "дүрслэл"), bi("a finished event", "дууссан үйл явдал"), bi("a future plan", "ирээдүйн төлөвлөгөө")], 0),
      q("q3", bi("“Iré mañana.” → Dijo que ___ al día siguiente.", "“Iré mañana.” → Dijo que ___ al día siguiente."), [s("irá"), s("iría"), s("fue")], 1),
      q("q4", s("Esta mañana ___ café."), [s("tomé"), s("tomaba"), s("he tomado")], 2),
    ]),
  },
);

const reviewFuture = lesson(
  "repaso-futuro-y-subjuntivo",
  bi("Review: the future, the conditional and the subjunctive", "Давтлага: ирээдүй, condicional, subjuntivo"),
  bi("When to use the indicative, the subjunctive and the future.", "Indicativo, subjuntivo, futuro-г хэзээ хэрэглэх вэ."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Subjunctive checklist", "Subjuntivo-ийн жагсаалт"),
        bi(
          "Use the present subjunctive after:\n1) wishes and requests with a different subject: Quiero que vengas. Ojalá llueva.\n2) emotions: Me alegra que estés aquí.\n3) advice: Te recomiendo que descanses. Es importante que bebas agua.\n4) doubt and denial: No creo que sea verdad. Dudo que lleguen.\n5) future time: Cuando llegue, te llamo. Antes de que te vayas…\n6) unknown or non-existent things: Busco un piso que tenga balcón.\n7) purpose: para que todos entiendan.\n\nUse the indicative for facts and certainty: Creo que tiene razón. Sé que vive aquí. Si llueve, nos quedamos.",
          "Presente de subjuntivo-г дараах үед хэрэглэнэ:\n1) өөр субьекттэй хүсэл, хүсэлт: Quiero que vengas. Ojalá llueva.\n2) мэдрэмж: Me alegra que estés aquí.\n3) зөвлөгөө: Te recomiendo que descanses. Es importante que bebas agua.\n4) эргэлзээ, үгүйсгэл: No creo que sea verdad. Dudo que lleguen.\n5) ирээдүйн цаг: Cuando llegue, te llamo. Antes de que te vayas…\n6) тодорхойгүй эсвэл байхгүй зүйл: Busco un piso que tenga balcón (Тагттай байр хайж байна).\n7) зорилго: para que todos entiendan (бүгд ойлгохын тулд).\n\nБодит баримт, итгэлтэй зүйлд indicativo: Creo que tiene razón. Sé que vive aquí. Si llueve, nos quedamos.",
        ),
      ),
      text(
        bi("Future and conditional", "Futuro ба condicional"),
        bi(
          "Futuro: plans, predictions, guesses about now: Mañana lloverá. Estará en casa.\nCondicional: polite requests and advice: ¿Podrías ayudarme? Yo que tú, iría al médico.\nReal condition: si + present → future / present / imperative.",
          "Futuro: төлөвлөгөө, таамаг, одоогийн талаарх таамаглал: Mañana lloverá. Estará en casa (Гэртээ байгаа байх).\nCondicional: эелдэг хүсэлт, зөвлөгөө: ¿Podrías ayudarme? Yo que tú, iría al médico (Би чиний оронд эмчид очих байсан).\nБодит нөхцөл: si + presente → futuro / presente / imperativo.",
        ),
      ),
    ],
    vocabulary: [
      w("ojalá", "охала", "I hope, if only", "…аасай"),
      w("recomendar", "рэкомэндар", "to recommend", "зөвлөх"),
      w("es importante que", "эс импортантэ кэ", "it is important that", "…нь чухал"),
      w("dudar", "дудар", "to doubt", "эргэлзэх"),
      w("el balcón", "эль балькон", "balcony", "тагт"),
      w("descansar", "дэскансар", "to rest", "амрах"),
      w("yo que tú", "йо кэ ту", "if I were you", "би чиний оронд"),
      w("seguro", "сэгуро", "sure, certain", "итгэлтэй"),
    ],
    examples: [
      ex("Quiero que vengas a mi cumpleaños.", "киэро кэ бэнгас а ми кумплэаньос", "Чамайг миний төрсөн өдөрт ирээсэй гэж хүсэж байна."),
      ex("Cuando llegue a casa, te llamaré.", "куандо йэгэ а каса, тэ йамарэ", "Гэртээ ирээд би чам руу залгана."),
      ex("Busco un piso que tenga balcón.", "буско уна писо кэ тэнга балькон", "Би тагттай байр хайж байна."),
      ex("Yo que tú, iría al médico.", "йо кэ ту, ириа аль мэдико", "Би чиний оронд эмчид очих байсан."),
    ],
    quiz: quiz([
      q("q1", s("Es importante que tú ___ agua."), [s("bebes"), s("bebas"), s("beber")], 1),
      q("q2", s("Estoy seguro de que ___ razón."), [s("tiene"), s("tenga"), s("tuviera")], 0),
      q("q3", s("Cuando ___ el curso, te lo diré."), [s("termino"), s("terminaré"), s("termine")], 2),
      q("q4", s("“Ojalá ___ buen tiempo mañana.”"), [s("hace"), s("haga"), s("hará")], 1),
      q("q5", bi("Which is a polite request?", "Аль нь эелдэг хүсэлт вэ?"), [s("¿Podrías ayudarme?"), s("Ayúdame."), s("Me ayudas ahora.")], 0),
    ]),
  },
);

const reviewPronouns = lesson(
  "repaso-pronombres-relativos-por-para",
  bi("Review: pronouns, relatives, por and para", "Давтлага: төлөөний үг, харьяа өгүүлбэр, por, para"),
  bi("Se lo, lo que, donde, por or para, and the periphrases.", "Se lo, lo que, donde, por эсвэл para, perífrasis."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Quick reference", "Товч лавлах"),
        bi(
          "Double pronouns: indirect + direct; le/les → se: Se lo doy. ¿Me lo prestas? With infinitive: Quiero dártelo.\nRelatives: que (who, which), donde (where), quien (after a preposition), lo que (what).\nPor: cause, means, duration, exchange, through. Para: purpose, deadline, recipient, destination.\nPeriphrases: acabar de (just), volver a (again), seguir + gerund (still), llevar + gerund (for how long), dejar de (stop), ir + gerund (gradually), tener que / hay que (must).",
          "Хоёр төлөөний үг: шууд бус + шууд; le/les → se: Se lo doy. ¿Me lo prestas? Инфинитивтэй: Quiero dártelo.\nХарьяа өгүүлбэр: que (хэн, аль), donde (хаана), quien (угтвар үгийн дараа), lo que (юу).\nPor: шалтгаан, хэрэгсэл, хугацаа, солилцоо, дундуур. Para: зорилго, эцсийн хугацаа, хүлээн авагч, чиглэл.\nPerífrasis: acabar de (саяхан), volver a (дахин), seguir + gerundio (одоо ч), llevar + gerundio (хэр удаан), dejar de (болих), ir + gerundio (аажмаар), tener que / hay que (ёстой).",
        ),
      ),
      note(bi("Common mistakes: “le lo doy” (say se lo doy); “estudio por ser médico” (say para ser); “si llegue” (say si llego).", "Түгээмэл алдаа: “le lo doy” (se lo doy гэж хэл); “estudio por ser médico” (para ser гэж хэл); “si llegue” (si llego гэж хэл).")),
    ],
    vocabulary: [
      w("se lo doy", "сэ ло дой", "I give it to him/her", "би түүнд өгнө"),
      w("lo que", "ло кэ", "what", "юу, тэр зүйл"),
      w("donde", "дондэ", "where", "хаана"),
      w("por eso", "пор эсо", "that's why", "тийм учраас"),
      w("para que", "пара кэ", "so that", "…гэж"),
      w("acabar de", "акабар дэ", "to have just", "саяхан"),
      w("seguir + gerundio", "сэгир + хэрундио", "to still be doing", "…сээр байх"),
      w("hay que", "ай кэ", "one must", "хийх хэрэгтэй"),
    ],
    examples: [
      ex("Se lo expliqué ayer, pero no me escuchó.", "сэ ло эксплике аейр, пэро но мэ эскуто", "Би үүнийг түүнд өчигдөр тайлбарласан ч тэр надад чихэлсэнгүй."),
      ex("Lo que necesito es un poco de tiempo.", "ло кэ нэсэсито эс ун поко дэ тиэмпо", "Надад хэрэгтэй нь жаахан цаг."),
      ex("Estudio para ser traductora, no por dinero.", "эстудио пара сэр традуктора, но пор динэро", "Би мөнгөний төлөө биш, орчуулагч болохын тулд сурч байна."),
      ex("Acabo de enviártelo.", "акабо дэ эмбиартэло", "Би чамд үүнийг саяхан илгээлээ."),
    ],
    quiz: quiz([
      q("q1", s("Le doy la llave a María. → ___ doy."), [s("Se la"), s("Le la"), s("La se")], 0),
      q("q2", s("Es un regalo ___ mi hermana."), [s("por"), s("para"), s("de")], 1),
      q("q3", s("El pueblo ___ nací está en el norte."), [s("que"), s("donde"), s("quien")], 1),
      q("q4", s("___ una hora esperando el autobús."), [s("Acabo"), s("Llevo"), s("Vuelvo")], 1),
    ]),
  },
);

const writing = lesson(
  "practica-escribir-un-correo",
  bi("Practice: writing an email and a short opinion", "Дадлага: имэйл ба богино санал бичих"),
  bi("Formal and informal emails, linking words and a B1 opinion paragraph.", "Албан ба албан бус имэйл, холбоос үгс, B1 түвшний санал бодлын хэсэг."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("An email to a school", "Сургууль руу имэйл"),
        bi(
          "Asunto: Información sobre el curso de verano\n\nEstimada señora García:\nMe llamo Bolor y le escribo porque me gustaría hacer un curso de español este verano. Acabo de terminar el nivel A2 y busco un curso que me ayude a preparar el examen DELE B1. ¿Podría decirme cuánto cuesta y qué fechas hay? Además, quería saber si hace falta llevar un certificado de nivel.\nLe agradecería que me contestara antes del viernes, ya que debo reservar el vuelo.\nUn cordial saludo,\nBolor",
          "Asunto: Información sobre el curso de verano (Сэдэв: Зуны курсын мэдээлэл)\n\nEstimada señora García: (Эрхэм хатагтай Гарсиа:)\nMe llamo Bolor y le escribo porque me gustaría hacer un curso de español este verano. (Намайг Болор гэдэг, энэ зун испани хэлний курсэд суухыг хүсч байгаа тул бичиж байна.) Acabo de terminar el nivel A2 y busco un curso que me ayude a preparar el examen DELE B1. (A2 түвшнийг саяхан дуусгасан, DELE B1 шалгалтад бэлдэхэд тусалах курс хайж байна.) ¿Podría decirme cuánto cuesta y qué fechas hay? (Үнэ, огноог хэлж өгч болох уу?) Además, quería saber si hace falta llevar un certificado de nivel. (Мөн түвшний гэрчилгээ авч очих шаардлагатай эсэхийг мэдэхийг хүссэн.)\nLe agradecería que me contestara antes del viernes, ya que debo reservar el vuelo. (Нислэгээ захиалах ёстой тул баасан гарагаас өмнө хариу өгвөл талархах болно.)\nUn cordial saludo, Bolor (Хүндэтгэсэн, Болор)",
        ),
      ),
      text(
        bi("Linking words for B1", "B1 түвшний холбоос үгс"),
        bi(
          "Adding: además, también. Contrast: pero, sin embargo, aunque. Cause: porque, ya que, como. Result: por eso, así que, entonces. Order: en primer lugar, después, por último. Conclusion: en conclusión, en resumen.\n\nOpinion paragraph: En mi opinión, aprender idiomas es importante porque abre muchas puertas. Aunque es difícil al principio, creo que vale la pena. Por eso, recomiendo que se estudie un poco cada día.",
          "Нэмэх: además, también. Эсрэг: pero, sin embargo, aunque. Шалтгаан: porque, ya que, como. Үр дүн: por eso, así que, entonces. Дараалал: en primer lugar, después, por último. Дүгнэлт: en conclusión, en resumen.\n\nСанал бодлын хэсэг: En mi opinión, aprender idiomas es importante porque abre muchas puertas (Миний бодлоор хэл сурах нь олон хаалга нээдэг учраас чухал). Aunque es difícil al principio, creo que vale la pena (Эхэндээ хэцүү ч үнэ цэнтэй гэж боддог). Por eso, recomiendo que se estudie un poco cada día (Тиймээс өдөр бүр бага багаар суралцахыг зөвлөдөг).",
        ),
      ),
    ],
    vocabulary: [
      w("estimado", "эстимадо", "dear (formal)", "эрхэм"),
      w("un cordial saludo", "ун кордиаль салудо", "kind regards", "хүндэтгэсэн"),
      w("el asunto", "эль асунто", "subject (of email)", "сэдэв"),
      w("además", "адэмас", "besides", "нэмж хэлэхэд"),
      w("sin embargo", "син эмбарго", "however", "гэсэн ч"),
      w("ya que", "йа кэ", "since, as", "учир нь"),
      w("en resumen", "эн рэсумэн", "in short", "товчоор хэлбэл"),
      w("vale la pena", "балэ ла пэна", "it's worth it", "үнэ цэнтэй"),
    ],
    examples: [
      ex("Le escribo porque me gustaría hacer un curso.", "лэ эскрибо поркэ мэ густариа асэр ун курсо", "Курсэд суухыг хүсч байгаа тул танд бичиж байна."),
      ex("Le agradecería que me contestara pronto.", "лэ аградэсэриа кэ мэ контэстара пронто", "Тун удалгүй хариу өгвөл талархах болно."),
      ex("Aunque es difícil, vale la pena.", "аункэ эс дифисиль, балэ ла пэна", "Хэцүү ч гэсэн үнэ цэнтэй."),
      ex("Un cordial saludo.", "ун кордиаль салудо", "Хүндэтгэсэн."),
    ],
    quiz: quiz([
      q("q1", bi("How do you start a formal email to a woman?", "Эмэгтэйд албан имэйлийг яаж эхлэх вэ?"), [s("Hola, tía:"), s("Estimada señora García:"), s("Qué tal:")], 1),
      q("q2", bi("“Sin embargo” means…", "“Sin embargo” гэдэг нь…"), [bi("however", "гэсэн ч"), bi("besides", "нэмж хэлэхэд"), bi("therefore", "тиймээс")], 0),
      q("q3", bi("Which word gives a reason?", "Аль үг шалтгаан өгдөг вэ?"), [s("ya que"), s("por último"), s("sin embargo")], 0),
    ]),
  },
);

const assessmentQuestions = [
  q("q1", s("Cuando era niño, ___ al fútbol todos los días."), [s("jugué"), s("jugaba"), s("he jugado")], 1),
  q("q2", s("Cuando llegamos al cine, la película ya ___."), [s("empezó"), s("empezaba"), s("había empezado")], 2),
  q("q3", s("El año que viene ___ a Chile."), [s("viajaré"), s("viajé"), s("viajaba")], 0),
  q("q4", s("Me alegra que ___ venir a la fiesta."), [s("puedes"), s("puedas"), s("poder")], 1),
  q("q5", bi("“Ana dijo que estaba cansada.” The original words were…", "“Ana dijo que estaba cansada.” Эх хэлсэн үг нь…"), [s("“Estoy cansada.”"), s("“Estaré cansada.”"), s("“Estuve cansada.”")], 0),
  q("q6", s("Cuando ___ a casa, te llamo."), [s("llego"), s("llegue"), s("llegué")], 1),
  q("q7", bi("Le doy el regalo a Pedro. → ___ doy.", "Le doy el regalo a Pedro. → ___ doy."), [s("Le lo"), s("Se lo"), s("Lo le")], 1),
  q("q8", s("Este regalo es ___ mi madre; lo compré ___ internet."), [s("para / por"), s("por / para"), s("para / para")], 0),
  q("q9", s("Busco un profesor que ___ chino."), [s("habla"), s("hable"), s("hablar")], 1),
  q("q10", bi("“Acabo de llegar” means…", "“Acabo de llegar” гэдэг нь…"), [bi("I am going to arrive", "Би ирэх гэж байна"), bi("I have just arrived", "Би саяхан ирлээ"), bi("I never arrive", "Би хэзээ ч ирдэггүй")], 1),
];

const assessment = lesson(
  "b1-assessment",
  bi("B1 assessment", "B1 шалгалт"),
  bi("Ten questions on the grammar of the whole course.", "Курсийн бүх дүрмийг хамарсан арван асуулт."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("Before you start", "Эхлэхийн өмнө"),
        bi(
          "This final test covers the whole B1 course: past tenses, the future, the subjunctive, reported speech, pronouns, relatives, por and para, and the periphrases. Read each sentence carefully and choose the best option. A score of 8 out of 10 or more means you are ready for DELE B1 practice; with less, review the lessons in modules 6–10 and try again.",
          "Энэ төгсөлтийн шалгалт B1 курсийн бүх агуулгыг хамарна: өнгөрсөн цагууд, ирээдүй, subjuntivo, шууд бус яриа, төлөөний үгс, харьяа өгүүлбэр, por, para, perífrasis. Өгүүлбэр бүрийг анхааралтай уншаад хамгийн тохиромжтойг нь сонго. 10-аас 8 ба түүнээс дээш оноо авбал DELE B1-ийн дадлагад бэлэн гэсэн үг; бага бол 6–10-р модулийн хичээлүүдийг давтаад дахин оролд.",
        ),
      ),
      note(bi("Tip: look for signal words: ayer, antes, cuando + future, que + wish, and a pronoun before lo/la.", "Зөвлөмж: дохио үгсийг хар: ayer, antes, ирээдүйн cuando, хүсэл дэх que, lo/la-ийн өмнөх төлөөний үг.")),
    ],
    vocabulary: [
      w("el examen", "эль эксамэн", "exam", "шалгалт"),
      w("la pregunta", "ла прэгунта", "question", "асуулт"),
      w("la respuesta", "ла рэспуэста", "answer", "хариулт"),
      w("elegir", "элэхир", "to choose", "сонгох"),
      w("repasar", "рэпасар", "to review", "давтах"),
      w("aprobar", "апробар", "to pass", "тэнцэх"),
      w("la nota", "ла нота", "mark, grade", "дүн, оноо"),
      w("el nivel", "эль нибэль", "level", "түвшин"),
    ],
    examples: [
      ex("Voy a repasar los verbos antes del examen.", "бой а рэпасар лос бэрбос антэс дэль эксамэн", "Би шалгалтаас өмнө үйл үгсээ давтана."),
      ex("Quiero que apruebes el examen.", "киэро кэ апруэбэс эль эксамэн", "Чамайг шалгалтад тэнцээсэй гэж хүсэж байна."),
      ex("Acabo de terminar el nivel B1.", "акабо дэ тэрминар эль нибэль бэ уно", "Би B1 түвшнийг саяхан дуусгалаа."),
    ],
    quiz: quiz(assessmentQuestions),
  },
);

export const spanishB1Part2: Module[] = [
  mod(6, "medios-y-tecnologia", bi("Media and technology", "Хэвлэл мэдээлэл ба технологи"), bi("Periphrases, feelings with the subjunctive, reported speech and a repair shop dialogue.", "Perífrasis, subjuntivo-той мэдрэмж, шууд бус яриа, засварын газрын яриа."), [tech, emotions, reported, reportedPast, phoneProblem]),
  mod(7, "educacion-y-trabajo", bi("Education and work", "Боловсрол ба ажил"), bi("Relative clauses, lo que, por and para, cuando + subjunctive and a job interview.", "Харьяа өгүүлбэр, lo que, por ба para, cuando + subjuntivo, ажлын ярилцлага."), [relatives, loQue, porPara, cuandoSubj, jobInterview]),
  mod(8, "cultura-y-sociedad", bi("Culture and society", "Соёл ба нийгэм"), bi("Double pronouns, opinions, festivals and customs.", "Хоёр төлөөний үг, санал бодол, баяр ёслол, заншил."), [dobles, opiniones, fiestas, cultureShock, festivalChat]),
  mod(9, "problemas-cotidianos", bi("Everyday problems", "Өдөр тутмын асуудал"), bi("Complaints, obligation, por and para practice, real conditions and a flat dialogue.", "Гомдол, үүрэг, por ба para дадлага, бодит нөхцөл, байрны яриа."), [complaints, perifrasis2, porPara2, realConditions, flatDialogue]),
  mod(10, "repaso-y-evaluacion", bi("Review and assessment", "Давтлага ба шалгалт"), bi("Review of the B1 grammar, a writing task and the final assessment.", "B1 дүрмийн давтлага, бичгийн даалгавар, төгсөлтийн шалгалт."), [reviewPast, reviewFuture, reviewPronouns, writing, assessment]),
];
