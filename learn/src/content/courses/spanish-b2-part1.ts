import type { Bi, Lesson, Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/* Spanish — B2, for Mongolian speakers. Modules 1–5. DRAFT, unpublished until reviewed by a Spanish teacher. */

const mod = (number: number, slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number, title, summary, lessons });
/** A Spanish answer option, the same in both platform languages. */
const s = (x: string): Bi => bi(x, x);

/* ───────────── Module 1 — Identity and relationships ───────────── */

const impForms = lesson(
  "b2-imperfecto-de-subjuntivo-formas",
  bi("Imperfect subjunctive: forms", "Imperfecto de subjuntivo: хэлбэрүүд"),
  bi("Build the -ra form from the ellos preterite stem, with irregulars.", "Ellos-ийн indefinido-ийн үндсээс -ra хэлбэрийг бүтээх, дүрмийн бус үйл үгс."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("One rule for every verb", "Бүх үйл үгэнд нэг дүрэм"),
        bi(
          "Take the ellos/ellas form of the preterite (indefinido), remove -ron, and add the endings -ra, -ras, -ra, -ramos, -rais, -ran.\n\nhablaron → hablara, hablaras, hablara, habláramos, hablarais, hablaran\ncomieron → comiera, comieras, comiera, comiéramos, comierais, comieran\nvivieron → viviera…\n\nBecause the stem comes from the preterite, every irregular preterite passes into the subjunctive: tuvieron → tuviera; hicieron → hiciera; dijeron → dijera; pusieron → pusiera; fueron → fuera (ser and ir); estuvieron → estuviera; pidieron → pidiera; durmieron → durmiera; leyeron → leyera.\n\nThe nosotros form always has a written accent on the stressed vowel before -ramos: habláramos, tuviéramos.",
          "Indefinido-ийн ellos/ellas хэлбэрээс -ron-ыг авч, -ra, -ras, -ra, -ramos, -rais, -ran гэсэн нөхцөл залгана.\n\nhablaron → hablara, hablaras, hablara, habláramos, hablarais, hablaran\ncomieron → comiera, comieras, comiera, comiéramos, comierais, comieran\nvivieron → viviera…\n\nҮндэс нь indefinido-оос гардаг учир дүрмийн бус indefinido бүр subjuntivo-д шилжинэ: tuvieron → tuviera; hicieron → hiciera; dijeron → dijera; pusieron → pusiera; fueron → fuera (ser ба ir хоёр ижил); estuvieron → estuviera; pidieron → pidiera; durmieron → durmiera; leyeron → leyera.\n\nNosotros хэлбэр үргэлж ’-ramos’-ийн өмнөх өргөлттэй эгшиг дээр тэмдэг авна: habláramos, tuviéramos.",
        ),
      ),
      text(
        bi("The -se variant", "-se хэлбэр"),
        bi(
          "There is a second, equivalent form: hablase, hablases, hablase, hablásemos, hablaseis, hablasen. It is common in literature and parts of Spain; in speech -ra is far more usual. Learn to recognise both, produce -ra.",
          "Ижил утгатай хоёр дахь хэлбэр бий: hablase, hablases, hablase, hablásemos, hablaseis, hablasen. Уран зохиол болон Испанийн зарим нутагт түгээмэл; яриандаа -ra илүү түгээмэл. Хоёуланг нь таньж, өөрөө -ra хэрэглэ.",
        ),
      ),
      note(bi("Check: ellos preterite of traer is trajeron (the j absorbs the i) → trajera, not traiera.", "Шалгах: traer-ийн ellos indefinido нь trajeron (j нь i-г залгидаг) → trajera, traiera биш.")),
    ],
    vocabulary: [
      w("la identidad", "ла идэнтидад", "identity", "өөрийн мөн чанар, нэр хэлбэр"),
      w("el carácter", "эль карактэр", "personality, character", "зан араншин"),
      w("pertenecer", "пэртэнэсэр", "to belong", "харъяалагдах"),
      w("el apodo", "эль апого", "nickname", "хоч"),
      w("la raíz", "ла раис", "root", "угсаа, үндэс"),
      w("parecerse a", "парэсэрсэ а", "to resemble", "төстэй байх"),
      w("sentirse", "сэнтирсэ", "to feel (oneself)", "өөрийгөө …гэж мэдрэх"),
      w("el orgullo", "эль оргуйо", "pride", "бахархал"),
    ],
    examples: [
      ex("Si tuviera más tiempo, aprendería mongol.", "си туби эра мас тиэмпо, апрэндэриа монгол", "Надад илүү цаг байсан бол монгол хэл сурна."),
      ex("Me pidieron que dijera la verdad.", "мэ пидиэрон кэ дихэра ла бэрдад", "Надаас үнэнийг хэлэхийг хүссэн."),
      ex("Esperábamos que vinieras con nosotros.", "эспэрабамос кэ бинья эрас кон носотрос", "Бид чамайг бидэнтэй хамт ирнэ гэж найдаж байсан."),
      ex("No creía que fuera tan difícil.", "но креиа кэ фуэра тан дифисиль", "Энэ ийм хэцүү байна гэж би бодоогүй."),
    ],
    quiz: quiz([
      q("q1", bi("Imperfect subjunctive of “tener” (yo):", "“tener”-ийн imperfecto de subjuntivo (yo):"), [s("tenía"), s("tuviera"), s("tenga")], 1, bi("tuvieron → tuviera.", "tuvieron → tuviera.")),
      q("q2", bi("Which verb has the same subjunctive form for ser and ir?", "Ser ба ir-ийн ижил хэлбэр аль нь вэ?"), [s("fuera"), s("sea"), s("iba")], 0),
      q("q3", bi("Correct nosotros form of “hablar”:", "“hablar”-ийн nosotros хэлбэр:"), [s("hablaramos"), s("habláramos"), s("hablaremos")], 1),
      q("q4", bi("Imperfect subjunctive of “traer” (ella):", "“traer”-ийн imperfecto de subjuntivo (ella):"), [s("traiera"), s("trajera"), s("traería")], 1, bi("trajeron → trajera.", "trajeron → trajera.")),
    ]),
  },
);

const impUses = lesson(
  "b2-subjuntivo-tras-verbos-en-pasado",
  bi("Subjunctive after past triggers", "Өнгөрсөн цагийн үйл үгийн дараах subjuntivo"),
  bi("Querer, pedir, dudar, esperar… in the past take the imperfect subjunctive.", "Querer, pedir, dudar, esperar… өнгөрсөн цагт imperfecto de subjuntivo авна."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Sequence of tenses", "Цагуудын зохицол"),
        bi(
          "The same triggers that need the present subjunctive (wish, request, doubt, emotion, opinion) need the imperfect subjunctive when the main verb is in the past or the conditional:\n\nQuiero que vengas. → Quería / Quise / Querría que vinieras.\nMe pide que hable. → Me pidió que hablara.\nDudo que lo sepa. → Dudaba que lo supiera.\nMe alegra que estés. → Me alegró que estuvieras.\nNo creo que sea fácil. → No creía que fuera fácil.\n\nThe imperfect subjunctive says the second action is seen from the past; it does not mean it happened before or after, only that the frame is past.",
          "Одоо цагийн subjuntivo шаарддаг ижил үйл үгс (хүсэл, хүсэлт, эргэлзээ, сэтгэл хөдлөл, үзэл бодол) гол үйл үг өнгөрсөн цаг эсвэл condicional-д байвал imperfecto de subjuntivo шаарддаг:\n\nQuiero que vengas. → Quería / Quise / Querría que vinieras (Чамайг ирээсэй гэж хүсч байсан).\nMe pide que hable. → Me pidió que hablara (Намайг ярихыг хүссэн).\nDudo que lo sepa. → Dudaba que lo supiera (Тэр мэднэ гэдэгт эргэлзэж байсан).\nMe alegra que estés. → Me alegró que estuvieras (Чамайг байгаад баяртай байсан).\nNo creo que sea fácil. → No creía que fuera fácil (Амархан гэж бодоогүй).\n\nImperfecto de subjuntivo нь хоёр дахь үйлдэл өнгөрсөн цагийн өнцгөөс харагдаж байгааг илтгэнэ.",
        ),
      ),
      text(
        bi("Present or imperfect after a present-perfect verb?", "Perfecto-ийн дараа одоо уу, imperfecto уу?"),
        bi(
          "After the present perfect the choice depends on the connection with now:\n\nHe pedido que me ayuden. (still relevant) / Me han pedido que viniera. (the request was made in the past)\n\nAlso remember: same subject → infinitive. Quería ir. Quería que fueras tú.",
          "Perfecto-ийн дараа одоотой холбоотой эсэхээс шалтгаална:\n\nHe pedido que me ayuden (Надад тусална уу гэж хүссэн; одоо ч хамаатай). / Me han pedido que viniera (Ирэхийг хүссэн байсан; хүсэлт өнгөрсөнд).\n\nИжил субьект бол инфинитив: Quería ir. Quería que fueras tú (Чамайг очоосой гэж хүсч байсан).",
        ),
      ),
    ],
    vocabulary: [
      w("exigir", "экситир", "to demand", "шаардах"),
      w("aconsejar", "аконсэхар", "to advise", "зөвлөх"),
      w("prohibir", "про ибир", "to forbid", "хориглох"),
      w("permitir", "пэрмитир", "to allow", "зөвшөөрөх"),
      w("dudar", "дудар", "to doubt", "эргэлзэх"),
      w("lamentar", "ламэнтар", "to regret, be sorry", "харамсах"),
      w("insistir en", "иисистир эн", "to insist on", "тууштай шаардах"),
      w("sugerir", "сухэрир", "to suggest", "санал болгох"),
    ],
    examples: [
      ex("Mis padres querían que estudiara medicina.", "мис падрэс кэриан кэ эстудиара мэдисина", "Эцэг эх маань намайг анагаах ухаан сурахыг хүсч байсан."),
      ex("Mi abuela me aconsejó que no olvidara mis raíces.", "ми абуэла мэ аконсэхо кэ но олбидара мис раисэс", "Эмээ маань үндсээ мартахгүй байхыг надад зөвлөсөн."),
      ex("Dudábamos que nos entendieran.", "дубабамос кэ нос энтэндиэран", "Тэднийг биднийг ойлгоно гэдэгт бид эргэлзэж байсан."),
      ex("Lamenté que no pudieras venir.", "ламэнтэ кэ но пудиэрас бэнир", "Чамайг ирж чадаагүйд харамссан."),
    ],
    quiz: quiz([
      q("q1", s("Mi jefe exigió que (yo) ___ el informe antes del viernes."), [s("entregue"), s("entregara"), s("entregué")], 1),
      q("q2", s("Dudaba que ellos ___ la verdad."), [s("dijeran"), s("dicen"), s("digan")], 0),
      q("q3", bi("Which sentence is correct?", "Аль өгүүлбэр зөв бэ?"), [s("Quería que vienes."), s("Quería que vinieras."), s("Quería que vengas.")], 1),
      q("q4", bi("“Era imposible que lo supiera” means…", "“Era imposible que lo supiera” гэдэг нь…"), [bi("It was impossible for him/her to know it", "Түүнийг мэдэх боломжгүй байсан"), bi("He/she will know it", "Тэр мэдэх болно"), bi("I know it", "Би мэднэ")], 0),
    ]),
  },
);

const relationships = lesson(
  "b2-relaciones-personales",
  bi("Relationships and feelings", "Харилцаа ба мэдрэмж"),
  bi("Vocabulary of friendship, family and conflict, with imperfect subjunctive in reactions.", "Нөхөрлөл, гэр бүл, зөрчлийн үгсийн сан ба imperfecto de subjuntivo-той хариу үйлдэл."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Talking about people close to you", "Ойр дотны хүмүүсийн тухай ярих нь"),
        bi(
          "At B2 you describe relationships with nuance:\n\nllevarse bien / mal con alguien (to get on well/badly), tener confianza en, fiarse de, echar de menos, discutir (to argue), reconciliarse, perder el contacto, mantener el contacto, ser uña y carne (to be inseparable).\n\nReactions to something someone did in the past:\nMe dolió que no me llamaras.\nMe sentó fatal que se burlaran de mí.\nFue una pena que se mudaran tan lejos.\nNo soportaba que me mintieran.",
          "B2 түвшинд харилцааг нарийн ялгаатайгаар дүрсэлнэ:\n\nllevarse bien / mal con alguien (сайн / муу эвтэй байх), tener confianza en (итгэх), fiarse de (найдах), echar de menos (санах), discutir (маргах), reconciliarse (эвлэрэх), perder el contacto (холбоо тасрах), mantener el contacto (холбоотой байх), ser uña y carne (салшгүй дотно байх).\n\nӨнгөрсөн дэх хэн нэгний үйлдэлд үзүүлэх хариу үйлдэл:\nMe dolió que no me llamaras (Чамайг залгаагүй нь надад зовлонтой байсан).\nMe sentó fatal que se burlaran de mí (Тэднийг намайг шоолсон нь надад маш муу санагдсан).\nFue una pena que se mudaran tan lejos (Тэд ийм холдож нүүсэн нь харамсалтай).\nNo soportaba que me mintieran (Намайг худлаа хэлэхийг тэвчдэггүй байсан).",
        ),
      ),
      text(
        bi("Reflexive and reciprocal verbs", "Өөртөө ба харилцан үйл үгс"),
        bi(
          "Reciprocal actions use nos/os/se: Nos conocimos en la universidad. Se escriben cada semana. Nos llevamos genial. Use entre sí for emphasis: Se ayudan entre sí.",
          "Харилцан үйлдэл nos/os/se ашиглана: Nos conocimos en la universidad (Бид их сургуульд танилцсан). Se escriben cada semana (Тэд долоо хоног бүр бичилцдэг). Nos llevamos genial (Бид маш сайн эвтэй). Онцлохдоо entre sí: Se ayudan entre sí (Тэд бие биедээ тусалдаг).",
        ),
      ),
    ],
    vocabulary: [
      w("llevarse bien", "йэбарсэ биэн", "to get on well", "сайн эвтэй байх"),
      w("discutir", "дискутир", "to argue", "маргах"),
      w("reconciliarse", "рэконсилиарсэ", "to make up", "эвлэрэх"),
      w("fiarse de", "фиарсэ дэ", "to trust", "найдах, итгэх"),
      w("echar de menos", "этчар дэ мэнос", "to miss", "санах"),
      w("el vínculo", "эль бинкуло", "bond", "холбоо, уялдаа"),
      w("la amistad", "ла амистад", "friendship", "нөхөрлөл"),
      w("burlarse de", "бурларсэ дэ", "to mock", "шоолох"),
      w("soportar", "сопортар", "to put up with", "тэвчих"),
    ],
    examples: [
      ex("Me dolió que no me llamaras.", "мэ долио кэ но мэ йамарас", "Чамайг залгаагүй нь надад зовлонтой байсан."),
      ex("Nos llevamos genial desde el primer día.", "нос йэбамос хэниаль дэсдэ эль примэр диа", "Бид эхний өдрөөс л маш сайн эвтэй байсан."),
      ex("Se reconciliaron después de años sin hablarse.", "сэ рэконсилиарон дэспуэс дэ аньос син аблар сэ", "Тэд олон жил ярилцалгүй явснаас хойш эвлэрсэн."),
      ex("Echo de menos a mi familia, aunque hablamos cada día.", "этчо дэ мэнос а ми фамилиа, аункэ абламос када диа", "Бид өдөр бүр ярьдаг ч би гэр бүлээ санаж байна."),
    ],
    quiz: quiz([
      q("q1", bi("“Perder el contacto” means…", "“Perder el contacto” гэдэг нь…"), [bi("to lose touch", "холбоо тасрах"), bi("to find a friend", "найз олох"), bi("to argue", "маргах")], 0),
      q("q2", s("Me molestó que mi amigo no me ___ la verdad."), [s("dijera"), s("dijo"), s("diga")], 0),
      q("q3", bi("“Ser uña y carne” describes…", "“Ser uña y carne” нь юуг дүрслэх вэ?"), [bi("two inseparable friends", "салшгүй хоёр найз"), bi("an argument", "маргаан"), bi("a stranger", "танихгүй хүн")], 0),
      q("q4", s("Mis primos y yo ___ cada verano."), [s("nos vemos"), s("se ven"), s("me veo")], 0),
    ]),
  },
);

const comoSi = lesson(
  "b2-como-si-y-cortesia",
  bi("Como si… and polite requests", "Como si… ба эелдэг хүсэлт"),
  bi("Imperfect subjunctive in comparisons and softened wishes: quisiera, pudiera, debiera.", "Харьцуулалт ба зөөлрүүлсэн хүсэлд imperfecto de subjuntivo."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Como si", "Como si"),
        bi(
          "Como si always takes the imperfect subjunctive (or pluperfect for past) because the comparison is imaginary:\n\nHabla como si fuera el jefe.\nMe trata como si no me conociera.\nSe comportó como si nada hubiera pasado.\n\nIt does not matter whether the main verb is present or past.",
          "Como si нь зөв санаа зөвхөн төсөөлөл учир үргэлж imperfecto de subjuntivo (өнгөрсөнд pluscuamperfecto) авна:\n\nHabla como si fuera el jefe (Тэр дарга шигээ ярьдаг).\nMe trata como si no me conociera (Намайг танихгүй юм шиг харьцдаг).\nSe comportó como si nada hubiera pasado (Юу ч болоогүй юм шиг аашилсан).\n\nГол үйл үг одоо эсвэл өнгөрсөн байх нь хамаагүй.",
        ),
      ),
      text(
        bi("Quisiera, pudiera, debiera: politeness", "Quisiera, pudiera, debiera: эелдэг байдал"),
        bi(
          "The -ra form of querer, poder and deber works as a soft present:\n\nQuisiera pedirle un favor. (I would like to ask you a favour.)\n¿Pudiera ayudarme? (Could you help me?) — formal.\nDebieras descansar más. (You ought to rest more.)\n\nThese sound more polite and formal than quiero or puedes. Most common in speech: quisiera.",
          "Querer, poder, deber-ийн -ra хэлбэр зөөлрүүлсэн одоо цаг болдог:\n\nQuisiera pedirle un favor (Танаас нэг юм гуйя гэж бодож байна).\n¿Pudiera ayudarme? (Надад тусалж чадах уу? — албан ёсны).\nDebieras descansar más (Чи илүү амрах хэрэгтэй).\n\nЭдгээр нь quiero, puedes-ээс илүү эелдэг. Ярианд хамгийн түгээмэл нь quisiera.",
        ),
      ),
    ],
    vocabulary: [
      w("comportarse", "компортарсэ", "to behave", "биеэ авч явах"),
      w("tratar", "тратар", "to treat", "харьцах"),
      w("fingir", "финхир", "to pretend", "дүр эсгэх"),
      w("aparentar", "апарэнтар", "to seem, to feign", "харагдуулах"),
      w("como si nada", "комо си нада", "as if nothing", "юу ч болоогүй юм шиг"),
      w("el favor", "эль фабор", "favour", "ээлж, тусламж"),
      w("disculpar", "дискулпар", "to excuse", "уучлах"),
      w("la actitud", "ла актитуд", "attitude", "хандлага"),
    ],
    examples: [
      ex("Me trata como si fuéramos desconocidos.", "мэ трата комо си фуэрамос дэсконосидос", "Тэр биднийг танихгүй хүмүүс шиг харьцдаг."),
      ex("Se comportó como si nada hubiera pasado.", "сэ компорто комо си нада убиэра пасадо", "Тэр юу ч болоогүй юм шиг аашилсан."),
      ex("Quisiera hablar con la directora.", "кисиэра аблар кон ла дирэктора", "Захирлтай ярья гэж бодож байна."),
      ex("Habla español como si hubiera nacido en Madrid.", "абла эспаньоль комо си убиэра насидо эн мадрид", "Тэр Мадридад төрсөн юм шиг испаниар ярьдаг."),
    ],
    quiz: quiz([
      q("q1", s("Me mira como si no me ___."), [s("conoce"), s("conociera"), s("conozca")], 1),
      q("q2", bi("Which is the most polite?", "Аль нь хамгийн эелдэг вэ?"), [s("Quiero un café."), s("Quisiera un café."), s("Dame un café.")], 1),
      q("q3", s("Actúa como si ___ el dueño de todo."), [s("es"), s("fuera"), s("sea")], 1),
      q("q4", bi("“Como si nada hubiera pasado” means…", "“Como si nada hubiera pasado” гэдэг нь…"), [bi("as if nothing had happened", "юу ч болоогүй юм шиг"), bi("because nothing happens", "юу ч болдоггүй учраас"), bi("if nothing happens", "юу ч болохгүй бол")], 0),
    ]),
  },
);

const reunion = lesson(
  "b2-dialogo-el-reencuentro",
  bi("Dialogue: meeting an old friend", "Яриа: хуучин найзтайгаа учрах"),
  bi("Two friends meet after years and talk about what they wished and expected.", "Хоёр найз олон жилийн дараа уулзаж, хүссэн, найдсанаа ярина."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Lucía: ¡Tamir! No me lo puedo creer. Hace diez años que no nos veíamos.\nTamir: ¡Lucía! Te veo igual. Siempre quise que te quedaras en Ulán Bator, pero entiendo que tuvieras que irte.\nLucía: Mis padres querían que estudiara en España, y yo dudaba que fuera a gustarme. Al final me quedé.\nTamir: Me dolió que dejaras de escribirme.\nLucía: Lo siento. Me comportaba como si no tuviera tiempo para nadie. Fue una época difícil.\nTamir: Bueno, ahora estás aquí. Mi abuela siempre decía que los buenos amigos vuelven.\nLucía: Qué sabia es. ¿Y tú? ¿Querías que tu vida fuera así?\nTamir: No exactamente. Quisiera viajar más, pero no me quejo.\nLucía: Pues quedemos mañana. Me encantaría que me enseñaras tu barrio.",
          "Lucía: ¡Tamir! No me lo puedo creer. Hace diez años que no nos veíamos. (Тамир! Итгэхийн аргагүй. Бид арван жил уулзаагүй байсан.)\nTamir: ¡Lucía! Te veo igual. Siempre quise que te quedaras en Ulán Bator, pero entiendo que tuvieras que irte. (Лусиа! Чи огт өөрчлөгдөөгүй. Чамайг Улаанбаатарт үлдээсэй гэж үргэлж хүсдэг байсан ч явах шаардлагатай байсныг ойлгож байна.)\nLucía: Mis padres querían que estudiara en España, y yo dudaba que fuera a gustarme. Al final me quedé. (Эцэг эх маань намайг Испанид сурахыг хүсч, надад таалагдах болов уу гэж эргэлзэж байсан. Эцэст нь үлдсэн.)\nTamir: Me dolió que dejaras de escribirme. (Чамайг надад бичихээ больсон нь миний сэтгэлийг шархлуулсан.)\nLucía: Lo siento. Me comportaba como si no tuviera tiempo para nadie. Fue una época difícil. (Уучлаарай. Би хэнд ч цаг байхгүй юм шиг аашилдаг байсан. Хэцүү үе байсан.)\nTamir: Bueno, ahora estás aquí. Mi abuela siempre decía que los buenos amigos vuelven. (За, одоо чи энд байна. Эмээ маань сайн найзууд буцаж ирдэг гэж үргэлж хэлдэг байсан.)\nLucía: Qué sabia es. ¿Y tú? ¿Querías que tu vida fuera así? (Ямар ухаалаг эмээ вэ. Харин чи? Амьдралаа ийм байгаасай гэж хүсч байсан уу?)\nTamir: No exactamente. Quisiera viajar más, pero no me quejo. (Яг тийм биш. Илүү аялмаар байна, гэхдээ гомддоггүй.)\nLucía: Pues quedemos mañana. Me encantaría que me enseñaras tu barrio. (Тэгвэл маргааш уулзъя. Чиний хороолол үзүүлбэл би маш их баярлана.)",
        ),
      ),
    ],
    vocabulary: [
      w("el reencuentro", "эль рээнкуэнтро", "reunion", "дахин учрал"),
      w("quedar", "кэдар", "to arrange to meet", "уулзахаар тохиролцох"),
      w("quejarse", "кэхарсэ", "to complain", "гомдоллох"),
      w("la época", "ла эпока", "period, time", "үе"),
      w("el barrio", "эль баррио", "neighbourhood", "хороолол"),
      w("sabio", "сабио", "wise", "ухаалаг"),
      w("al final", "аль финаль", "in the end", "эцэст нь"),
      w("dejar de", "дэхар дэ", "to stop doing", "…хийхээ болих"),
    ],
    examples: [
      ex("Mis padres querían que estudiara en España.", "мис падрэс кэриан кэ эстудиара эн эспанья", "Эцэг эх маань намайг Испанид сурахыг хүсч байсан."),
      ex("Me dolió que dejaras de escribirme.", "мэ долио кэ дэхарас дэ эскрибирмэ", "Чамайг надад бичихээ больсон нь надад зовлонтой байсан."),
      ex("Me encantaría que me enseñaras tu barrio.", "мэ энкантариа кэ мэ энсэньярас ту баррио", "Чи надад хороолол чинь үзүүлбэл маш их баярлана."),
    ],
    quiz: quiz([
      q("q1", bi("How long had they not seen each other?", "Тэд хэр удаан уулзаагүй байсан бэ?"), [bi("Ten years", "Арван жил"), bi("Two years", "Хоёр жил"), bi("One year", "Нэг жил")], 0),
      q("q2", bi("Why did Tamir feel hurt?", "Тамир яагаад гомдсон бэ?"), [bi("Lucía stopped writing to him", "Лусиа бичихээ больсон"), bi("Lucía was late", "Лусиа хоцорсон"), bi("Lucía lied", "Лусиа худлаа хэлсэн")], 0),
      q("q3", bi("What does Tamir wish he could do more?", "Тамир юуг илүү хийхийг хүсдэг вэ?"), [bi("Travel", "Аялах"), bi("Study", "Суралцах"), bi("Cook", "Хоол хийх")], 0),
      q("q4", bi("What does Lucía ask for at the end?", "Лусиа эцэст нь юу хүссэн бэ?"), [bi("To see his neighbourhood", "Хорооллыг нь үзэхийг"), bi("Money", "Мөнгө"), bi("A phone number", "Утасны дугаар")], 0),
    ]),
  },
);

/* ───────────── Module 2 — Work and the future ───────────── */

const futPerf = lesson(
  "b2-futuro-perfecto",
  bi("Future perfect: habré + participle", "Futuro perfecto: habré + причастие"),
  bi("Say what will have been done by a future moment.", "Ирээдүйн тодорхой мөчид юу хийгдсэн байхыг хэлэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Form and use", "Хэлбэр ба хэрэглээ"),
        bi(
          "Form: future of haber (habré, habrás, habrá, habremos, habréis, habrán) + past participle.\n\nPara diciembre habré terminado la carrera.\nCuando llegues, ya habremos cenado.\nEn 2030 habrá cambiado mucho el mercado laboral.\n\nIt looks at the future from a later point: an action completed before another future moment. Typical time markers: para + date, antes de que, cuando + subjunctive, ya, dentro de.",
          "Хэлбэр: haber-ийн futuro (habré, habrás, habrá, habremos, habréis, habrán) + өнгөрсөн цагийн причастие.\n\nPara diciembre habré terminado la carrera (Арванхоёрдугаар сар гэхэд би их сургуулиа төгссөн байна).\nCuando llegues, ya habremos cenado (Чи ирэхэд бид хоол идсэн байх болно).\nEn 2030 habrá cambiado mucho el mercado laboral (2030 он гэхэд хөдөлмөрийн зах зээл их өөрчлөгдсөн байх болно).\n\nИрээдүйн дараагийн мөчөөс харахад өмнө нь дууссан үйлдлийг илэрхийлнэ. Түгээмэл цагийн үгс: para + огноо, antes de que, cuando + subjuntivo, ya, dentro de.",
        ),
      ),
      text(
        bi("Irregular participles to review", "Давтах дүрмийн бус причастие"),
        bi(
          "abrir → abierto, decir → dicho, escribir → escrito, hacer → hecho, poner → puesto, ver → visto, volver → vuelto, romper → roto, resolver → resuelto, descubrir → descubierto.",
          "abrir → abierto, decir → dicho, escribir → escrito, hacer → hecho, poner → puesto, ver → visto, volver → vuelto, romper → roto, resolver → resuelto, descubrir → descubierto.",
        ),
      ),
    ],
    vocabulary: [
      w("el currículum", "эль курикулум", "CV", "анкет, намтар"),
      w("el empleo", "эль эмплэо", "employment, job", "ажил"),
      w("el objetivo", "эль обхэтибо", "goal", "зорилго"),
      w("alcanzar", "алкансар", "to reach", "хүрэх"),
      w("lograr", "лограр", "to achieve", "амжилт гаргах"),
      w("para entonces", "пара энтонсэс", "by then", "тэр үед гэхэд"),
      w("dentro de", "дэнтро дэ", "within, in (time)", "…дараа"),
      w("la meta", "ла мэта", "target", "зорилт"),
    ],
    examples: [
      ex("Para el año que viene habré ahorrado lo suficiente.", "пара эль аньо кэ бьенэ абрэ ахоррадо ло суфисиэнтэ", "Ирэх жил гэхэд би хангалттай хэмнэсэн байна."),
      ex("Cuando llegues, ya habré terminado el informe.", "куандо йэгэс, йа абрэ тэрминадо эль информэ", "Чамайг ирэхэд би тайлангаа дуусгасан байна."),
      ex("¿Habrán decidido ya los candidatos?", "абран дэсидидо йа лос кандидатос", "Нэр дэвшигчид аль хэдийн шийдсэн байх болов уу?"),
      ex("Dentro de diez años habremos cambiado de profesión.", "дэнтро дэ диэс аньос абрэмос камбиадо дэ профэсион", "Арван жилийн дараа бид мэргэжлээ солисон байх болно."),
    ],
    quiz: quiz([
      q("q1", s("Para junio, yo ___ el máster."), [s("habré terminado"), s("terminaré"), s("he terminado")], 0),
      q("q2", bi("Future perfect of “hacer” (nosotros):", "“hacer”-ийн futuro perfecto (nosotros):"), [s("habremos hacido"), s("habremos hecho"), s("hayamos hecho")], 1),
      q("q3", bi("“Habrá llegado ya” can mean…", "“Habrá llegado ya” гэдэг нь…"), [bi("He/she will have arrived by then", "Тэр тэр үед ирсэн байх болно"), bi("He/she arrives every day", "Тэр өдөр бүр ирдэг"), bi("He/she never arrived", "Тэр хэзээ ч ирээгүй")], 0),
      q("q4", s("Cuando vuelvas, ya ___ la reunión."), [s("habrá acabado"), s("habrá acabo"), s("acabaría")], 0),
    ]),
  },
);

const condPerf = lesson(
  "b2-condicional-compuesto",
  bi("Conditional perfect: habría + participle", "Condicional compuesto: habría + причастие"),
  bi("Say what would have happened, and the future seen from the past.", "Юу болох байсныг хэлэх; өнгөрсөнөөс харсан ирээдүй."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Form and meanings", "Хэлбэр ба утга"),
        bi(
          "Form: conditional of haber (habría, habrías, habría, habríamos, habríais, habrían) + participle.\n\n1. Unreal past results: Yo habría aceptado el puesto. (I would have accepted the job.)\n2. Advice about the past: Habrías ganado más en otra empresa.\n3. Future-in-the-past with a completed action: Dijo que para el viernes habría terminado. (the reported version of habré terminado)\n4. Probability in the past: Habría unas cien personas en la sala.\n\nIt often forms the main clause of a third conditional: Si me lo hubieran ofrecido, lo habría aceptado (next module).",
          "Хэлбэр: haber-ийн condicional (habría, habrías, habría, habríamos, habríais, habrían) + причастие.\n\n1. Өнгөрсөнд болоогүй үр дүн: Yo habría aceptado el puesto (Би тэр албан тушаалыг авах байсан).\n2. Өнгөрсөнд хамаарах зөвлөгөө: Habrías ganado más en otra empresa (Чи өөр компанид илүү олох байсан).\n3. Өнгөрсөнөөс харсан дууссан ирээдүй: Dijo que para el viernes habría terminado (Баасан гаригт дуусгасан байна гэж хэлсэн) — habré terminado-гийн дамжуулсан хэлбэр.\n4. Өнгөрсөн дэх таамаглал: Habría unas cien personas en la sala (Танхимд зуу орчим хүн байсан байх).\n\nИх төлөв гурав дахь нөхцөлийн гол өгүүлбэр болно: Si me lo hubieran ofrecido, lo habría aceptado (дараагийн модульд).",
        ),
      ),
      note(bi("Do not confuse with the simple conditional: Aceptaría (I would accept) vs Habría aceptado (I would have accepted).", "Энгийн condicional-тай бүү андуур: Aceptaría (Би зөвшөөрнө) ба Habría aceptado (Би зөвшөөрөх байсан).")),
    ],
    vocabulary: [
      w("el puesto", "эль пуэсто", "post, position", "албан тушаал"),
      w("aceptar", "аксэптар", "to accept", "зөвшөөрөх"),
      w("rechazar", "рэчасар", "to reject", "татгалзах"),
      w("ofrecer", "офрэсэр", "to offer", "санал болгох"),
      w("renunciar", "рэнунсиар", "to resign", "огцрох"),
      w("el sueldo", "эль суэлдо", "salary", "цалин"),
      w("el ascenso", "эль асэнсо", "promotion", "албан тушаалын дэвших"),
      w("arriesgarse", "арриэсгарсэ", "to take a risk", "эрсдэл хүлээх"),
    ],
    examples: [
      ex("Yo habría aceptado esa oferta.", "йо абриа аксэптадо эса офэрта", "Би тэр саналыг зөвшөөрөх байсан."),
      ex("Dijo que para el viernes habría terminado.", "дихо кэ пара эль биэрнэс абриа тэрминадо", "Тэр баасан гаригт дуусгасан байна гэж хэлсэн."),
      ex("Habrías ganado más si te hubieras quedado.", "абриас ганадо мас си тэ убиэрас кэдадо", "Чи үлдсэн бол илүү олох байсан."),
      ex("No sé cuánto cobraba; habría unos dos mil euros.", "но сэ куанто кобраба; абриа уносо дос мил эуросо", "Хэдийг авдгийг мэдэхгүй; хоёр мянга орчим евро байсан байх."),
    ],
    quiz: quiz([
      q("q1", s("En tu lugar, yo ___ el trabajo."), [s("habría rechazado"), s("había rechazado"), s("habré rechazado")], 0),
      q("q2", bi("“Dijo que habría terminado para el lunes” reports…", "“Dijo que habría terminado para el lunes” юуг дамжуулж байна вэ?"), [s("“Habré terminado para el lunes”"), s("“Terminé el lunes”"), s("“Termino el lunes”")], 0),
      q("q3", bi("Which is the conditional perfect of “ir” (ellos)?", "“ir”-ийн condicional compuesto (ellos):"), [s("habrían ido"), s("habrán ido"), s("hayan ido")], 0),
      q("q4", bi("“Habría ganado más” means…", "“Habría ganado más” гэдэг нь…"), [bi("I would have earned more", "Би илүү олох байсан"), bi("I earned more", "Би илүү олсон"), bi("I will earn more", "Би илүү олно")], 0),
    ]),
  },
);

const probability = lesson(
  "b2-probabilidad-y-suposicion",
  bi("Probability with future and conditional", "Таамаглал: futuro ба condicional"),
  bi("Guess about the present and the past with simple and compound forms.", "Одоо ба өнгөрсөн цагийн тухай таамаг дэвшүүлэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Four guessing forms", "Дөрвөн таамаглах хэлбэр"),
        bi(
          "Present guess → simple future: ¿Dónde está Ana? — Estará en la oficina. (Probably she is…)\nRecent past guess → future perfect: ¿Por qué no contesta? — Se habrá dormido. (Probably he has fallen asleep.)\nPast guess (background) → simple conditional: ¿Cuántos años tenía? — Tendría unos sesenta. (He was probably sixty.)\nPast guess (completed) → conditional perfect: ¿Por qué se fue? — Se habría enfadado. (Probably he had got angry.)\n\nSimilar meaning: seguramente, probablemente, a lo mejor + indicative; quizás / tal vez + subjunctive (more doubt).",
          "Одоогийн таамаг → энгийн futuro: ¿Dónde está Ana? — Estará en la oficina (Тэр оффист байгаа байх).\nСаяхны өнгөрсөн таамаг → futuro perfecto: ¿Por qué no contesta? — Se habrá dormido (Нойрмоглож орхисон байх).\nӨнгөрсөн дэх таамаг (дэвсгэр) → энгийн condicional: ¿Cuántos años tenía? — Tendría unos sesenta (Жаран орчим настай байсан байх).\nӨнгөрсөн дэх таамаг (дууссан) → condicional compuesto: ¿Por qué se fue? — Se habría enfadado (Уурласан байх).\n\nҮүнтэй төстэй: seguramente, probablemente, a lo mejor + indicativo; quizás / tal vez + subjuntivo (илүү эргэлзээтэй).",
        ),
      ),
      note(bi("A lo mejor never takes the subjunctive: A lo mejor viene. But Quizás venga / viene.", "A lo mejor subjuntivo авдаггүй: A lo mejor viene. Харин Quizás venga / viene.")),
    ],
    vocabulary: [
      w("seguramente", "сэгурамэнтэ", "surely, probably", "магадгүй, бараг л"),
      w("probablemente", "пробаблэмэнтэ", "probably", "магадгүй"),
      w("a lo mejor", "а ло мэхор", "maybe", "магадгүй"),
      w("quizás", "кисас", "perhaps", "магадгүй"),
      w("tal vez", "таль бэс", "perhaps", "магад"),
      w("suponer", "супонэр", "to suppose", "таамаглах"),
      w("supongo que", "супонго кэ", "I suppose", "би бодож байна"),
      w("la duda", "ла дуда", "doubt", "эргэлзээ"),
    ],
    examples: [
      ex("Serán las nueve; mi jefe ya habrá llegado.", "сэран лас нуэбэ; ми хэфэ йа абра йэгадо", "Есөн цаг болсон байх; даргамаа ирчихсэн байх."),
      ex("No contesta. Se habrá quedado sin batería.", "но контэста. сэ абра кэдадо син батэриа", "Тэр хариулахгүй байна. Цэнэггүй болсон байх."),
      ex("Entonces tendría unos treinta años.", "энтонсэс тэндриа унос трэинта аньос", "Тэр үед гучин нас орчим байсан байх."),
      ex("Quizás no haya entendido el correo.", "кисас но айа энтэндидо эль коррэо", "Тэр имэйлийг ойлгоогүй байж магадгүй."),
    ],
    quiz: quiz([
      q("q1", s("¿Dónde está Pablo? — ___ en la reunión."), [s("Estará"), s("Habrá estado"), s("Estaría")], 0),
      q("q2", s("Nadie contesta. Se ___ ido todos."), [s("habrán"), s("habían"), s("habrían")], 0),
      q("q3", bi("Which one takes the indicative?", "Аль нь indicativo авдаг вэ?"), [s("a lo mejor"), s("quizás"), s("tal vez")], 0),
      q("q4", s("En 1990 mi abuelo ___ unos cuarenta años."), [s("tendría"), s("tendrá"), s("habrá tenido")], 0),
    ]),
  },
);

const careers = lesson(
  "b2-trabajo-y-ambiciones",
  bi("Work and ambitions", "Ажил ба амбиц"),
  bi("Career vocabulary and time clauses about the future.", "Мэргэжлийн үгсийн сан ба ирээдүйн цагийн өгүүлбэр."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Career vocabulary", "Мэргэжлийн үгсийн сан"),
        bi(
          "Job-hunting: presentar la candidatura, la oferta de empleo, la entrevista, el contrato indefinido / temporal, la jornada completa / parcial, teletrabajar, la conciliación (work–life balance).\nAmbitions: aspirar a, ascender, emprender un negocio, formarse, labrarse un futuro, dedicarse a.\n\nExpressing ambition: Aspiro a dirigir mi propio equipo. Mi meta es que la empresa crezca. Me gustaría llegar a ser…",
          "Ажил хайх: presentar la candidatura (өргөдөл гаргах), la oferta de empleo (ажлын зар), la entrevista (ярилцлага), el contrato indefinido / temporal (байнгын / түр гэрээ), la jornada completa / parcial (бүтэн / хагас цагийн ажил), teletrabajar (зайнаас ажиллах), la conciliación (ажил ба амьдралын тэнцвэр).\nАмбиц: aspirar a (хүсэн мөрөөдөх), ascender (дэвших), emprender un negocio (бизнес эхлүүлэх), formarse (боловсрох), labrarse un futuro (ирээдүйгээ бүтээх), dedicarse a (…аар зорилго болгон ажиллах).\n\nАмбиц илэрхийлэх: Aspiro a dirigir mi propio equipo (Би өөрийн багийг удирдахыг хүсдэг). Mi meta es que la empresa crezca (Миний зорилго компани өсөх). Me gustaría llegar a ser… (…болохыг хүсдэг).",
        ),
      ),
      text(
        bi("Time clauses about the future", "Ирээдүйн цагийн өгүүлбэр"),
        bi(
          "With cuando, en cuanto, tan pronto como, hasta que, después de que, antes de que about the future, use the present subjunctive: Cuando termine el máster, buscaré trabajo. Antes de que acabe el mes habré firmado. Habitual present or past facts use indicative: Cuando termino, salgo. Cuando terminé, salí.",
          "Cuando, en cuanto, tan pronto como, hasta que, después de que, antes de que үгс ирээдүйн тухай үед одоо цагийн subjuntivo авна: Cuando termine el máster, buscaré trabajo (Магистраа дуусгаад ажил хайна). Antes de que acabe el mes habré firmado (Сар дуусахаас өмнө гарын үсэг зурсан байна). Байнгын эсвэл өнгөрсөн баримт бол indicativo: Cuando termino, salgo. Cuando terminé, salí.",
        ),
      ),
    ],
    vocabulary: [
      w("la entrevista", "ла энтрэбиста", "interview", "ярилцлага"),
      w("el contrato", "эль контрато", "contract", "гэрээ"),
      w("teletrabajar", "тэлэтрабахар", "to work remotely", "зайнаас ажиллах"),
      w("aspirar a", "аспирар а", "to aspire to", "хүсэн зорих"),
      w("ascender", "ассэндэр", "to be promoted", "дэвших"),
      w("emprender", "эмпрэндэр", "to start up", "эхлүүлэх"),
      w("dedicarse a", "дэдикарсэ а", "to work in/as", "…ажил эрхлэх"),
      w("la conciliación", "ла консилиасион", "work–life balance", "ажил ба амьдралын тэнцвэр"),
      w("la plantilla", "ла плантийя", "staff", "ажилтнуудын бүрэлдэхүүн"),
    ],
    examples: [
      ex("Cuando termine el máster, buscaré trabajo.", "куандо тэрмине эль мастэр, буксарэ трабахо", "Магистраа дуусгаад ажил хайна."),
      ex("Aspiro a dirigir mi propio equipo.", "аспиро а дирихир ми пропио экипо", "Би өөрийн багийг удирдахыг зорьдог."),
      ex("En cuanto me den el contrato, lo firmaré.", "эн куанто мэ дэн эль контрато, ло фирмарэ", "Гэрээг өгөнгүүт гарын үсэг зурна."),
      ex("Antes de que acabe el año habré cambiado de empleo.", "антэс дэ кэ акабэ эль аньо абрэ камбиадо дэ эмплэо", "Жил дуусахаас өмнө ажлаа сольсон байна."),
    ],
    quiz: quiz([
      q("q1", s("Cuando ___ el contrato, te llamaré."), [s("firmo"), s("firme"), s("firmé")], 1),
      q("q2", s("Siempre, cuando termino de trabajar, ___ a correr."), [s("salga"), s("salgo"), s("saldré")], 1),
      q("q3", bi("“La jornada parcial” means…", "“La jornada parcial” гэдэг нь…"), [bi("part-time work", "хагас цагийн ажил"), bi("full-time work", "бүтэн цагийн ажил"), bi("a holiday", "амралт")], 0),
      q("q4", s("No me iré ___ me den una respuesta."), [s("hasta que"), s("porque"), s("aunque")], 0),
    ]),
  },
);

const interview = lesson(
  "b2-dialogo-entrevista-de-trabajo",
  bi("Dialogue: a job interview", "Яриа: ажлын ярилцлага"),
  bi("Naran answers questions about her goals and past choices.", "Наран зорилго, өнгөрсөн сонголтынхоо талаар асуултад хариулна."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Entrevistadora: Buenos días, Naran. Cuénteme: ¿dónde se ve dentro de cinco años?\nNaran: Para entonces espero haber ascendido a coordinadora. Cuando adquiera más experiencia, me gustaría dirigir un equipo.\nEntrevistadora: Veo que dejó su anterior empresa. ¿Por qué?\nNaran: Me ofrecieron un contrato temporal y, si hubiera aceptado, no habría podido formarme. Habría sido un error.\nEntrevistadora: ¿Habrá terminado usted el curso de gestión antes de empezar?\nNaran: Sí, lo habré terminado en marzo, antes de que empiece el nuevo proyecto.\nEntrevistadora: Perfecto. Seguramente tendrá otras entrevistas.\nNaran: Tendré dos más, pero esta empresa es mi primera opción.\nEntrevistadora: En cuanto tomemos una decisión, la llamaremos.",
          "Entrevistadora: Buenos días, Naran. Cuénteme: ¿dónde se ve dentro de cinco años? (Сайн байна уу, Наран. Хэлээрэй: таван жилийн дараа өөрийгөө хаана харж байна вэ?)\nNaran: Para entonces espero haber ascendido a coordinadora. Cuando adquiera más experiencia, me gustaría dirigir un equipo. (Тэр үед координатор болж дэвшсэн байна гэж найдаж байна. Илүү туршлага олоод багийг удирдахыг хүсч байна.)\nEntrevistadora: Veo que dejó su anterior empresa. ¿Por qué? (Өмнөх компаниа орхисныг харлаа. Яагаад?)\nNaran: Me ofrecieron un contrato temporal y, si hubiera aceptado, no habría podido formarme. Habría sido un error. (Надад түр гэрээ санал болгосон бөгөөд хэрэв зөвшөөрсөн бол боловсрох боломжгүй болох байсан. Алдаа болох байсан.)\nEntrevistadora: ¿Habrá terminado usted el curso de gestión antes de empezar? (Эхлэхээсээ өмнө менежментийн сургалтаа дуусгасан байх уу?)\nNaran: Sí, lo habré terminado en marzo, antes de que empiece el nuevo proyecto. (Тийм, гуравдугаар сард, шинэ төсөл эхлэхээс өмнө дуусгасан байна.)\nEntrevistadora: Perfecto. Seguramente tendrá otras entrevistas. (Сайн байна. Бусад ярилцлагууд бас байгаа байх.)\nNaran: Tendré dos más, pero esta empresa es mi primera opción. (Дахиад хоёр байна, гэхдээ энэ компани миний нэгдүгээр сонголт.)\nEntrevistadora: En cuanto tomemos una decisión, la llamaremos. (Шийдвэр гаргамагц таньд залгана.)",
        ),
      ),
    ],
    vocabulary: [
      w("la coordinadora", "ла коордынадора", "coordinator (f.)", "зохицуулагч"),
      w("la experiencia", "ла эксперьенсиа", "experience", "туршлага"),
      w("adquirir", "адкирир", "to acquire", "олж авах"),
      w("el curso de gestión", "эль курсо дэ хэстион", "management course", "менежментийн сургалт"),
      w("la primera opción", "ла примэра опсион", "first choice", "нэгдүгээр сонголт"),
      w("tomar una decisión", "томар уна дэсисион", "to make a decision", "шийдвэр гаргах"),
      w("el error", "эль эрроор", "mistake", "алдаа"),
      w("dirigir", "дирихир", "to lead", "удирдах"),
    ],
    examples: [
      ex("Para entonces espero haber ascendido.", "пара энтонсэс эспэро абэр ассэндидо", "Тэр үед гэхэд дэвшсэн байна гэж найдаж байна."),
      ex("Si hubiera aceptado, habría sido un error.", "си убиэра аксэптадо, абриа сидо ун эррор", "Хэрэв зөвшөөрсөн бол алдаа болох байсан."),
      ex("En cuanto tomemos una decisión, la llamaremos.", "эн куанто томэмос уна дэсисион, ла йамарэмос", "Шийдвэр гаргамагц танд залгана."),
    ],
    quiz: quiz([
      q("q1", bi("What does Naran hope to be in five years?", "Наран таван жилийн дараа юу болохыг хүсдэг вэ?"), [bi("A coordinator", "Координатор"), bi("A student", "Оюутан"), bi("Unemployed", "Ажилгүй")], 0),
      q("q2", bi("Why did she leave her last job?", "Яагаад өмнөх ажлаасаа гарсан бэ?"), [bi("She wanted to keep studying", "Сурахаа үргэлжлүүлэхийг хүссэн"), bi("She was fired", "Халагдсан"), bi("The salary was high", "Цалин өндөр байсан")], 0),
      q("q3", bi("When will she have finished the course?", "Сургалтаа хэзээ дуусгасан байх вэ?"), [bi("In March", "Гуравдугаар сард"), bi("In June", "Зургаадугаар сард"), bi("Never", "Хэзээ ч үгүй")], 0),
      q("q4", bi("Does she have other interviews?", "Өөр ярилцлага бий юу?"), [bi("Yes, two more", "Тийм, хоёр нэмэлт"), bi("No", "Үгүй"), bi("Ten more", "Арван нэмэлт")], 0),
    ]),
  },
);

/* ───────────── Module 3 — Science and health ───────────── */

const unrealPresent = lesson(
  "b2-si-tuviera-condicional",
  bi("Unreal conditions: si tuviera…, haría…", "Бодит бус нөхцөл: si tuviera…, haría…"),
  bi("Imagine present or future situations with si + imperfect subjunctive.", "Si + imperfecto de subjuntivo-оор одоо, ирээдүйн төсөөллийг илэрхийлэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Second conditional", "Хоёр дахь нөхцөл"),
        bi(
          "Structure: Si + imperfect subjunctive, conditional.\n\nSi tuviera más tiempo, haría deporte.\nSi pudiéramos curar esa enfermedad, salvaríamos millones de vidas.\nSi yo fuera tú, iría al médico.\n\nIt describes something unlikely or imaginary now or in the future. The order can be reversed: Haría deporte si tuviera más tiempo.\n\nNever use the conditional or the present subjunctive after si: ✗ Si tendría tiempo… ✗ Si tenga tiempo…",
          "Бүтэц: Si + imperfecto de subjuntivo, condicional.\n\nSi tuviera más tiempo, haría deporte (Илүү цаг байсан бол спортоор хичээллэх байсан).\nSi pudiéramos curar esa enfermedad, salvaríamos millones de vidas (Тэр өвчнийг эмчилж чадвал сая сая амь аврах байсан).\nSi yo fuera tú, iría al médico (Би чи байсан бол эмч дээр очих байсан).\n\nОдоо эсвэл ирээдүйд боломж багатай, төсөөллийн зүйлийг илэрхийлнэ. Дарааллыг сольж болно: Haría deporte si tuviera más tiempo.\n\nSi-ийн дараа condicional, одоо цагийн subjuntivo хэзээ ч бүү хэрэглэ: ✗ Si tendría tiempo… ✗ Si tenga tiempo…",
        ),
      ),
      text(
        bi("Real vs unreal", "Бодит ба бодит бус"),
        bi(
          "Real, likely: Si tengo tiempo, voy al gimnasio. (indicative)\nUnlikely: Si tuviera tiempo, iría al gimnasio.\nFixed advice: Yo que tú / Yo en tu lugar + conditional: Yo en tu lugar descansaría.",
          "Бодит, магадлалтай: Si tengo tiempo, voy al gimnasio (indicativo).\nМагадлал багатай: Si tuviera tiempo, iría al gimnasio.\nТогтсон зөвлөгөө: Yo que tú / Yo en tu lugar + condicional: Yo en tu lugar descansaría (Би чиний оронд байсан бол амрах байсан).",
        ),
      ),
    ],
    vocabulary: [
      w("la enfermedad", "ла энфэрмэдад", "illness", "өвчин"),
      w("curar", "курар", "to cure", "эмчлэх"),
      w("el investigador", "эль инбэстигадор", "researcher", "судлаач"),
      w("el descubrimiento", "эль дэскубримиэнто", "discovery", "нээлт"),
      w("la vacuna", "ла бакуна", "vaccine", "вакцин"),
      w("el tratamiento", "эль тратамиэнто", "treatment", "эмчилгээ"),
      w("salvar", "сальбар", "to save", "аврах"),
      w("el síntoma", "эль синтома", "symptom", "шинж тэмдэг"),
    ],
    examples: [
      ex("Si tuviera más tiempo, haría deporte.", "си туби эра мас тиэмпо, ариа дэпортэ", "Илүү цаг байсан бол спортоор хичээллэх байсан."),
      ex("Si encontraran una cura, cambiaría el mundo.", "си энконтраран уна кура, камбиариа эль мундо", "Эм олдвол ертөнц өөрчлөгдөх байсан."),
      ex("Yo en tu lugar iría al médico.", "йо эн ту лугар ирия аль мэдико", "Би чиний оронд байсан бол эмч дээр очих байсан."),
      ex("¿Qué harías si no hubiera hospitales cerca?", "кэ арияс си но убиэра оспиталэс сэрка", "Ойр эмнэлэг байхгүй бол чи яах вэ?"),
    ],
    quiz: quiz([
      q("q1", s("Si ___ más dinero, viajaría por el mundo."), [s("tendría"), s("tuviera"), s("tenga")], 1),
      q("q2", s("Si yo ___ médico, trabajaría en un pueblo."), [s("fuera"), s("sería"), s("soy")], 0),
      q("q3", bi("Which is correct?", "Аль нь зөв бэ?"), [s("Si sabría, te lo diría."), s("Si supiera, te lo diría."), s("Si sepa, te lo diría.")], 1),
      q("q4", bi("“Yo en tu lugar descansaría” is…", "“Yo en tu lugar descansaría” нь…"), [bi("advice", "зөвлөгөө"), bi("an order", "тушаал"), bi("a past fact", "өнгөрсөн баримт")], 0),
    ]),
  },
);

const pluperfSubj = lesson(
  "b2-pluscuamperfecto-de-subjuntivo",
  bi("Pluperfect subjunctive and the third conditional", "Pluscuamperfecto de subjuntivo ба гурав дахь нөхцөл"),
  bi("Si hubiera sabido…, habría… Imagine a different past.", "Si hubiera sabido…, habría… Өөр өнгөрсөн цагийг төсөөлөх."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Form", "Хэлбэр"),
        bi(
          "hubiera, hubieras, hubiera, hubiéramos, hubierais, hubieran + participle: hubiera estudiado, hubieras comido, hubiera hecho.\n(The -se variant: hubiese estudiado.)",
          "hubiera, hubieras, hubiera, hubiéramos, hubierais, hubieran + причастие: hubiera estudiado, hubieras comido, hubiera hecho.\n(-se хэлбэр: hubiese estudiado.)",
        ),
      ),
      text(
        bi("Third conditional", "Гурав дахь нөхцөл"),
        bi(
          "Si + pluperfect subjunctive, conditional perfect: Si hubiera estudiado medicina, habría sido médico. (I didn't study it.)\nSi me hubieras avisado, te habría ayudado.\nSi no hubieran descubierto la penicilina, muchos habrían muerto.\n\nIn the main clause you may also use hubiera instead of habría: Si lo hubiera sabido, lo hubiera dicho. Both are correct, especially in speech.",
          "Si + pluscuamperfecto de subjuntivo, condicional compuesto: Si hubiera estudiado medicina, habría sido médico (Анагаах ухаан сурсан бол эмч болох байсан; сураагүй).\nSi me hubieras avisado, te habría ayudado (Надад мэдэгдсэн бол чамд тусалах байсан).\nSi no hubieran descubierto la penicilina, muchos habrían muerto (Пенициллиныг нээгээгүй бол олон хүн үхэх байсан).\n\nГол өгүүлбэрт habría-ийн оронд hubiera хэрэглэж болно: Si lo hubiera sabido, lo hubiera dicho. Хоёулаа зөв, ялангуяа ярианд.",
        ),
      ),
      note(bi("It also follows triggers in the past that refer to a prior action: Me alegró que hubieras venido.", "Өмнө нь болсон үйлдэлд өнгөрсөн цагийн үйл үгийн дараа бас хэрэглэнэ: Me alegró que hubieras venido (Чамайг ирсэнд баяртай байсан).")),
    ],
    vocabulary: [
      w("descubrir", "дэскубрир", "to discover", "нээх"),
      w("la penicilina", "ла пэнисилина", "penicillin", "пенициллин"),
      w("el avance", "эль абансэ", "advance", "дэвшил"),
      w("el laboratorio", "эль лабораторио", "laboratory", "лаборатори"),
      w("el experimento", "эль эксперимэнто", "experiment", "туршилт"),
      w("la hipótesis", "ла ипотэсис", "hypothesis", "таамаглал"),
      w("el éxito", "эль эксито", "success", "амжилт"),
      w("fracasar", "фракасар", "to fail", "бүтэлгүйтэх"),
    ],
    examples: [
      ex("Si hubiera estudiado medicina, ahora sería médica.", "си убиэра эстудиадо мэдисина, аора сэриа мэдика", "Анагаах ухаан сурсан бол одоо эмч болох байсан."),
      ex("Si me hubieras avisado, te habría ayudado.", "си мэ убиэрас абисадо, тэ абриа айудадо", "Надад мэдэгдсэн бол чамд тусалах байсан."),
      ex("Si no hubieran descubierto la penicilina, habrían muerto millones.", "си но убиэран дэскубиэрто ла пэнисилина, абриан муэрто мийонэс", "Пенициллиныг нээгээгүй бол сая сая хүн нас барах байсан."),
      ex("Si lo hubiera sabido, no habría venido.", "си ло убиэра сабидо, но абриа бэнидо", "Мэдсэн бол ирэхгүй байсан."),
    ],
    quiz: quiz([
      q("q1", s("Si ___ más temprano, habríamos llegado a tiempo."), [s("saliéramos"), s("hubiéramos salido"), s("saldríamos")], 1),
      q("q2", s("Si hubieras tomado la medicina, ya ___ mejor."), [s("estarías"), s("habrías estado"), s("estuvieras")], 1),
      q("q3", bi("“Si hubiera sabido” refers to…", "“Si hubiera sabido” нь…"), [bi("an unreal past", "бодит бус өнгөрсөн"), bi("a real future", "бодит ирээдүй"), bi("a habit", "зуршил")], 0),
      q("q4", bi("Which is NOT possible?", "Аль нь болохгүй вэ?"), [s("Si lo hubiera sabido, habría venido."), s("Si lo hubiera sabido, hubiera venido."), s("Si lo habría sabido, habría venido.")], 2),
    ]),
  },
);

const mixed = lesson(
  "b2-condicionales-mixtos",
  bi("Mixed conditionals and alternatives to si", "Холимог нөхцөл ба si-ийн орлуулагч"),
  bi("Past cause, present result; also de + infinitive, como, a menos que.", "Өнгөрсөн шалтгаан, одоогийн үр дүн; de + инфинитив, como, a menos que."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Mixed conditionals", "Холимог нөхцөл"),
        bi(
          "Past condition → present result: Si hubiera hecho ejercicio de joven, ahora no tendría dolores de espalda.\nPresent state → past result: Si no fuera tan tímida, habría hablado en la conferencia.\n\nSo: Si + hubiera + participle, … -ría (now) and Si + -ra, … habría + participle (then).",
          "Өнгөрсөн нөхцөл → одоогийн үр дүн: Si hubiera hecho ejercicio de joven, ahora no tendría dolores de espalda (Залуудаа дасгал хийсэн бол одоо нурууны өвчин байхгүй байх байсан).\nОдоогийн төлөв → өнгөрсөн үр дүн: Si no fuera tan tímida, habría hablado en la conferencia (Тэр ийм ичимхий биш бол хурал дээр хэлэх байсан).\n\nИнгэхлээр: Si + hubiera + причастие, … -ría (одоо) ба Si + -ra, … habría + причастие (тэр үед).",
        ),
      ),
      text(
        bi("Other ways to say 'if'", "'Хэрэв' гэж хэлэх өөр аргууд"),
        bi(
          "De + infinitive: De haberlo sabido, habría ido. De tener tiempo, iría.\nComo + subjunctive (a threat): Como no estudies, suspenderás.\nA menos que + subjunctive: No iré a menos que me inviten.\nSiempre que / con tal de que + subjunctive: Te lo digo con tal de que no se lo cuentes a nadie.\nDe no ser por…: De no ser por la vacuna, habría más casos. (If it weren't for…)",
          "De + инфинитив: De haberlo sabido, habría ido (Мэдсэн бол очих байсан). De tener tiempo, iría.\nComo + subjuntivo (сэрэмжлүүлэг): Como no estudies, suspenderás (Хэрэв сураагүй бол унана).\nA menos que + subjuntivo: No iré a menos que me inviten (Намайг урихгүй бол очихгүй).\nSiempre que / con tal de que + subjuntivo: Te lo digo con tal de que no se lo cuentes a nadie.\nDe no ser por…: De no ser por la vacuna, habría más casos (Вакцин байгаагүй бол илүү олон тохиолдол байх байсан).",
        ),
      ),
    ],
    vocabulary: [
      w("el dolor de espalda", "эль долор дэ эспальда", "back pain", "нурууны өвдөлт"),
      w("tímido", "тимидо", "shy", "ичимхий"),
      w("suspender", "суспэндэр", "to fail (an exam)", "шалгалтанд унах"),
      w("a menos que", "а мэнос кэ", "unless", "…үгүй бол"),
      w("con tal de que", "кон таль дэ кэ", "provided that", "…нөхцөлд"),
      w("de no ser por", "дэ но сэр пор", "if it weren't for", "…байгаагүй бол"),
      w("el ejercicio", "эль эхэрсисио", "exercise", "дасгал"),
      w("el caso", "эль касо", "case", "тохиолдол"),
    ],
    examples: [
      ex("Si hubiera hecho deporte de joven, ahora estaría más sano.", "си убиэра этчо дэпортэ дэ хобэн, аора эстариа мас сано", "Залуудаа спортоор хичээллэсэн бол одоо илүү эрүүл байх байсан."),
      ex("De haberlo sabido, habría ido al médico antes.", "дэ абэрло сабидо, абриа идо аль мэдико антэс", "Мэдсэн бол эмч дээр өмнө нь очих байсан."),
      ex("Como no tomes la medicina, no mejorarás.", "комо но томэс ла мэдисина, но мэхорарас", "Хэрэв эм уухгүй бол сайжрахгүй."),
      ex("De no ser por los médicos, no estaría aquí.", "дэ но сэр пор лос мэдикос, но эстариа аки", "Эмч нар байгаагүй бол би энд байхгүй байх байсан."),
    ],
    quiz: quiz([
      q("q1", s("De ___ lo que pasaría, no lo habría hecho."), [s("saber"), s("sé"), s("sabía")], 0),
      q("q2", s("No iré al congreso a menos que me ___ el viaje."), [s("pagan"), s("paguen"), s("pagarán")], 1),
      q("q3", bi("Mixed conditional: “Si hubiera dormido, ahora ___ descansado.”", "Холимог: “Si hubiera dormido, ahora ___ descansado.”"), [s("estaría"), s("habría estado"), s("estoy")], 0),
      q("q4", bi("“Como no te cuides, enfermarás” expresses…", "“Como no te cuides, enfermarás” нь…"), [bi("a warning", "сэрэмжлүүлэг"), bi("a wish", "хүсэл"), bi("a past fact", "өнгөрсөн баримт")], 0),
    ]),
  },
);

const healthSci = lesson(
  "b2-salud-y-ciencia",
  bi("Health and science vocabulary", "Эрүүл мэнд ба шинжлэх ухааны үгсийн сан"),
  bi("Talk about illness, prevention, research and the news with precision.", "Өвчин, урьдчилан сэргийлэлт, судалгаа, мэдээг нарийн ярих."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("At the doctor and in the news", "Эмчийн өрөө ба мэдээ"),
        bi(
          "Symptoms and care: tener fiebre, toser, marearse, la receta, la baja médica, el análisis de sangre, estar en forma, recuperarse, ingresar en el hospital, la medicina preventiva.\nScience news: un estudio demuestra que…, según los investigadores, los datos indican que…, el ensayo clínico, financiar la investigación, un hallazgo.\n\nIndicative or subjunctive: Los expertos afirman que la vacuna es segura. No creo que el tratamiento sea peligroso. Es probable que haya efectos secundarios.",
          "Шинж тэмдэг ба тусламж: tener fiebre (халуурах), toser (ханиалгах), marearse (толгой эргэх), la receta (жор), la baja médica (өвчний чөлөө), el análisis de sangre (цусны шинжилгээ), estar en forma (бие сайн байх), recuperarse (эдгэрэх), ingresar en el hospital (эмнэлэгт хэвтэх), la medicina preventiva (урьдчилан сэргийлэх анагаах ухаан).\nШинжлэх ухааны мэдээ: un estudio demuestra que… (судалгаа харуулж байна), según los investigadores…, los datos indican que…, el ensayo clínico (эмнэлзүйн туршилт), financiar la investigación, un hallazgo (нээлт).\n\nIndicativo эсвэл subjuntivo: Los expertos afirman que la vacuna es segura. No creo que el tratamiento sea peligroso. Es probable que haya efectos secundarios.",
        ),
      ),
      note(bi("Affirmation (afirmar, demostrar, es evidente que) → indicative. Doubt, denial (dudar, no creer, es posible que) → subjunctive.", "Баталгаа (afirmar, demostrar, es evidente que) → indicativo. Эргэлзээ, үгүйсгэл (dudar, no creer, es posible que) → subjuntivo.")),
    ],
    vocabulary: [
      w("la fiebre", "ла фиэбрэ", "fever", "халуун"),
      w("la receta", "ла рэсэта", "prescription", "жор"),
      w("la baja médica", "ла баха мэдика", "sick leave", "өвчний чөлөө"),
      w("el efecto secundario", "эль эфэкто сэкундарио", "side effect", "гаж нөлөө"),
      w("el ensayo clínico", "эль энсайо клинико", "clinical trial", "эмнэлзүйн туршилт"),
      w("el hallazgo", "эль айасго", "finding", "олдвор, нээлт"),
      w("recuperarse", "рэкуперарсэ", "to recover", "эдгэрэх"),
      w("ingresar", "инхрэсар", "to be admitted", "эмнэлэгт хэвтэх"),
      w("la prevención", "ла прэбэнсион", "prevention", "урьдчилан сэргийлэлт"),
    ],
    examples: [
      ex("Un estudio demuestra que dormir poco afecta a la memoria.", "ун эстудио дэмуэстра кэ дормир поко афэкта а ла мэмориа", "Хангалтгүй унтах нь ой тогтоолтод нөлөөлдөг гэдгийг судалгаа харуулж байна."),
      ex("No creo que el tratamiento sea peligroso.", "но крэо кэ эль тратамиэнто сэа пэлигросо", "Эмчилгээ аюултай гэж би бодохгүй байна."),
      ex("Es probable que haya efectos secundarios.", "эс пробабле кэ айа эфэктос сэкундариос", "Гаж нөлөө гарах магадлалтай."),
      ex("Estuvo ingresada una semana y se recuperó del todo.", "эстубо инхрэсада уна сэмана и сэ рэкуперо дэль тодо", "Тэр нэг долоо хоног эмнэлэгт хэвтээд бүрэн эдгэрсэн."),
    ],
    quiz: quiz([
      q("q1", s("Los datos indican que la vacuna ___ eficaz."), [s("es"), s("sea"), s("fuera")], 0),
      q("q2", s("Dudo que el ensayo ___ resultados pronto."), [s("da"), s("dé"), s("dio")], 1),
      q("q3", bi("“La baja médica” is…", "“La baja médica” нь…"), [bi("sick leave", "өвчний чөлөө"), bi("a prescription", "жор"), bi("a fever", "халуун")], 0),
      q("q4", s("No es cierto que el tratamiento ___ efectos graves."), [s("tiene"), s("tenga"), s("tuvo")], 1),
    ]),
  },
);

const clinic = lesson(
  "b2-lectura-un-descubrimiento",
  bi("Reading: a medical breakthrough", "Уншлага: анагаахын нээлт"),
  bi("A short text on a research team and what would have happened otherwise.", "Судалгааны багийн тухай, өөрөөр болсон бол юу болох байсан тухай богино бичвэр."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Reading", "Уншлага"),
        bi(
          "La doctora Elena Ruiz dirigió el equipo que, tras diez años de trabajo, desarrolló un nuevo tratamiento contra una enfermedad rara. «Si hubiéramos tenido más financiación, habríamos terminado antes», explicó. Al principio nadie creía que el proyecto fuera posible. Muchos investigadores dudaban de que los resultados fueran fiables y le aconsejaron que lo dejara. Sin embargo, ella insistió. Hoy, los pacientes se recuperan en pocas semanas. «De no haber insistido, estos pacientes seguirían sufriendo», dice. Los expertos afirman que, aunque queda mucho por investigar, el hallazgo habrá cambiado la medicina para 2030. Elena sueña con que otros países puedan usar el tratamiento. Si tuviera más recursos, lo distribuiría gratis.",
          "La doctora Elena Ruiz dirigió el equipo que, tras diez años de trabajo, desarrolló un nuevo tratamiento contra una enfermedad rara. «Si hubiéramos tenido más financiación, habríamos terminado antes», explicó. (Доктор Элена Руис арван жил ажиллаж ховор өвчний эсрэг шинэ эмчилгээ боловсруулсан багийг удирдсан. «Илүү санхүүжилттэй байсан бол бид эртхэн дуусгах байсан» гэж тэр тайлбарлав.) Al principio nadie creía que el proyecto fuera posible. Muchos investigadores dudaban de que los resultados fueran fiables y le aconsejaron que lo dejara. (Эхэндээ төсөл бүтнэ гэж хэн ч бодоогүй. Олон судлаач үр дүнг найдвартай гэдэгт эргэлзэж, түүнд орхихыг зөвлөсөн.) Sin embargo, ella insistió. Hoy, los pacientes se recuperan en pocas semanas. (Гэсэн ч тэр тууштай байв. Одоо өвчтөнүүд хэдхэн долоо хоногт эдгэрдэг.) «De no haber insistido, estos pacientes seguirían sufriendo», dice. (Хэрэв тууштай байгаагүй бол эдгээр өвчтөнүүд зовсоор байх байсан гэж тэр хэлнэ.) Los expertos afirman que, aunque queda mucho por investigar, el hallazgo habrá cambiado la medicina para 2030. (Судлах зүйл их үлдсэн ч нээлт 2030 гэхэд анагаах ухааныг өөрчилсөн байна гэж мэргэжилтнүүд баталж байна.) Elena sueña con que otros países puedan usar el tratamiento. Si tuviera más recursos, lo distribuiría gratis. (Элена бусад улс эмчилгээг ашиглаж чаддаг болохыг мөрөөддөг. Илүү нөөцтэй байсан бол үнэгүй тараах байсан.)",
        ),
      ),
    ],
    vocabulary: [
      w("la financiación", "ла финансиасион", "funding", "санхүүжилт"),
      w("fiable", "фиабле", "reliable", "найдвартай"),
      w("desarrollar", "дэсаррояр", "to develop", "хөгжүүлэх, боловсруулах"),
      w("raro", "рраро", "rare", "ховор"),
      w("insistir", "инсистир", "to insist", "тууштай байх"),
      w("sufrir", "суфрир", "to suffer", "зовох"),
      w("distribuir", "дистрибуир", "to distribute", "тараах"),
      w("los recursos", "лос рэкурсос", "resources", "нөөц"),
    ],
    examples: [
      ex("Si hubiéramos tenido más financiación, habríamos terminado antes.", "си убиэрамос тэнидо мас финансиасион, абриамос тэрминадо антэс", "Илүү санхүүжилттэй байсан бол бид эртхэн дуусгах байсан."),
      ex("Le aconsejaron que lo dejara.", "лэ аконсэхарон кэ ло дэхара", "Түүнд орхихыг зөвлөсөн."),
      ex("De no haber insistido, seguirían sufriendo.", "дэ но абэр инсистидо, сэгириан суфриэндо", "Тууштай байгаагүй бол тэд зовсоор байх байсан."),
    ],
    quiz: quiz([
      q("q1", bi("How long did the research take?", "Судалгаа хэр удсан бэ?"), [bi("Ten years", "Арван жил"), bi("Two years", "Хоёр жил"), bi("A month", "Нэг сар")], 0),
      q("q2", bi("What did other researchers advise her?", "Бусад судлаачид түүнд юу зөвлөсөн бэ?"), [bi("To publish", "Нийтлэхийг"), bi("To give up", "Орхихыг"), bi("To sell it", "Зарахыг")], 1),
      q("q3", bi("What would Elena do with more resources?", "Илүү нөөцтэй бол Элена юу хийх байсан бэ?"), [bi("Sell it", "Зарах"), bi("Stop the project", "Төслийг зогсоох"), bi("Distribute it for free", "Үнэгүй тараах")], 2),
      q("q4", bi("How do patients recover today?", "Одоо өвчтөнүүд хэрхэн эдгэрдэг вэ?"), [bi("Never", "Хэзээ ч үгүй"), bi("In ten years", "Арван жилд"), bi("In a few weeks", "Хэдхэн долоо хоногт")], 2),
    ]),
  },
);

/* ───────────── Module 4 — Cities and housing ───────────── */

const relSubj = lesson(
  "b2-relativo-con-subjuntivo",
  bi("Relative clauses: busco un piso que tenga…", "Харьяа өгүүлбэр: busco un piso que tenga…"),
  bi("Indicative for known things, subjunctive for unknown or unreal ones.", "Мэдэгдэж буй зүйлд indicativo, үл мэдэгдэх, байхгүй зүйлд subjuntivo."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Known or unknown?", "Мэдэгдэж байна уу, үгүй юу?"),
        bi(
          "When the antecedent (the noun) is specific and exists, use the indicative. When it is unspecific, hypothetical or may not exist, use the subjunctive:\n\nTengo un piso que tiene balcón. (I have it.)\nBusco un piso que tenga balcón. (Any flat like that; I don't know if there is one.)\nNecesitamos una casa que esté cerca del metro.\nConozco a alguien que vive en el centro. / ¿Conoces a alguien que viva en el centro?\n\nAfter the past: Buscaba un piso que tuviera dos habitaciones.",
          "Нэрийн (antecedent) тодорхой, бодитоор байгаа бол indicativo. Тодорхойгүй, таамаглалтай, байхгүй байж болох бол subjuntivo:\n\nTengo un piso que tiene balcón (Балконтой байр надад бий).\nBusco un piso que tenga balcón (Аль ч байр байж болно; байгаа эсэхийг мэдэхгүй).\nNecesitamos una casa que esté cerca del metro (Метроны ойролцоо байшин хэрэгтэй).\nConozco a alguien que vive en el centro. / ¿Conoces a alguien que viva en el centro? (Төвд амьдардаг хүн таньдаг уу?)\n\nӨнгөрсөнд: Buscaba un piso que tuviera dos habitaciones.",
        ),
      ),
      note(bi("The personal 'a' often marks a specific person (Busco a una secretaria que conozco) vs not (Busco una secretaria que hable inglés).", "Хувийн 'a' нь тодорхой хүнийг заадаг (Busco a una secretaria que conozco) ба тодорхойгүй хүнд хэрэглэдэггүй (Busco una secretaria que hable inglés).")),
    ],
    vocabulary: [
      w("el piso", "эль писо", "flat", "орон сууц"),
      w("el alquiler", "эль алкилэр", "rent", "түрээс"),
      w("el balcón", "эль балкон", "balcony", "тагт"),
      w("el ascensor", "эль асэнсор", "lift", "лифт"),
      w("amueblado", "амуэблодо", "furnished", "тавилгатай"),
      w("el barrio", "эль баррио", "neighbourhood", "хороолол"),
      w("la zona", "ла сона", "area", "бүс нутаг"),
      w("el inquilino", "эль инкилино", "tenant", "түрээслэгч"),
    ],
    examples: [
      ex("Busco un piso que tenga ascensor.", "буско ун писо кэ тэнга асэнсор", "Лифттэй байр хайж байна."),
      ex("Tengo un piso que tiene dos baños.", "тэнго ун писо кэ тиэнэ дос баньос", "Надад хоёр угаалгын өрөөтэй байр бий."),
      ex("¿Hay algún barrio que sea tranquilo y barato?", "ай алгун баррио кэ сэа транкило и барато", "Нам гүм бас хямд хороолол байна уу?"),
      ex("Quería una casa que estuviera cerca del colegio.", "кэриа уна каса кэ эстубиэра сэрка дэль колэхио", "Сургуулийн ойролцоо байшин хүсч байсан."),
    ],
    quiz: quiz([
      q("q1", s("Busco un apartamento que ___ terraza."), [s("tiene"), s("tenga"), s("tendrá")], 1),
      q("q2", s("Vivo en un apartamento que ___ muy luminoso."), [s("es"), s("sea"), s("fuera")], 0),
      q("q3", s("No hay ningún piso que ___ por ese precio."), [s("hay"), s("haya"), s("había")], 1),
      q("q4", s("Necesitaba un compañero que ___ ordenado."), [s("era"), s("fuera"), s("sea")], 1),
    ]),
  },
);

const relNeg = lesson(
  "b2-relativos-indefinidos-y-negativos",
  bi("Negatives, 'lo que', 'el que' and -quiera words", "Үгүйсгэл, 'lo que', 'el que' ба -quiera үгс"),
  bi("Nothing/nobody that…, whoever, wherever, however.", "Юу ч, хэн ч…; хэн ч байсан, хаана ч, ямар ч."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Negatives and indefinites with subjunctive", "Subjuntivo-той үгүйсгэл, тодорхойгүй үгс"),
        bi(
          "No hay nada que me guste. / Aquí nadie sabe nada que sea útil. / Es el mejor piso que haya visto. (superlatives also take subjunctive) / el único que quede.\n\nCualquiera que + subjunctive: Cualquiera que sea tu decisión, te apoyaré.\nQuien / el que + subjunctive: Quien llegue primero, elige habitación. / El que quiera, que venga.\nDonde / como / cuando + subjunctive: Vive donde quieras. Hazlo como prefieras.\n-quiera: comoquiera que, dondequiera que, cuandoquiera que, quienquiera que + subjunctive.",
          "No hay nada que me guste (Надад таалагдах юм алга). / Aquí nadie sabe nada que sea útil. / Es el mejor piso que haya visto (Миний харсан хамгийн сайн байр; дээд зэрэг бас subjuntivo авна). / el único que quede.\n\nCualquiera que + subjuntivo: Cualquiera que sea tu decisión, te apoyaré (Чиний шийдвэр ямар ч байсан би дэмжинэ).\nQuien / el que + subjuntivo: Quien llegue primero, elige habitación (Хэн түрүүлж ирнэ тэр өрөө сонгоно). / El que quiera, que venga (Хүссэн хүн ирэг).\nDonde / como / cuando + subjuntivo: Vive donde quieras (Хүссэн газраа амьдар). Hazlo como prefieras (Дуртай аргаараа хий).\n-quiera: comoquiera que, dondequiera que, cuandoquiera que, quienquiera que + subjuntivo.",
        ),
      ),
      text(
        bi("Lo que, el que, el cual", "Lo que, el que, el cual"),
        bi(
          "lo que = what / which (a whole idea): Lo que me gusta es el parque. No entiendo lo que dices.\nel que / la que / los que = the one(s) who: La que vive arriba es mi tía.\nel cual / la cual / los cuales (formal, after prepositions): La ciudad en la cual nací… El edificio, el cual era muy antiguo, fue restaurado.",
          "lo que = юу / бүхэл санаа: Lo que me gusta es el parque (Надад таалагддаг зүйл бол цэцэрлэгт хүрээлэн). No entiendo lo que dices.\nel que / la que / los que = …гэсэн хүн(үүд): La que vive arriba es mi tía (Дээр амьдардаг нь миний нагац эгч).\nel cual / la cual / los cuales (албан ёсны, угтвар үгийн дараа): La ciudad en la cual nací… El edificio, el cual era muy antiguo, fue restaurado.",
        ),
      ),
    ],
    vocabulary: [
      w("cualquiera", "куалькиэра", "whoever, any", "ямар ч, хэн ч"),
      w("dondequiera", "дондэкиэра", "wherever", "хаана ч"),
      w("lo que", "ло кэ", "what, which", "юу, тэр нь"),
      w("el único", "эль унико", "the only one", "цорын ганц"),
      w("la vivienda", "ла бибиэнда", "dwelling", "орон сууц"),
      w("el edificio", "эль эдифисио", "building", "барилга"),
      w("restaurar", "рэстаурар", "to restore", "сэргээн засах"),
      w("el vecino", "эль бэсино", "neighbour", "хөрш"),
    ],
    examples: [
      ex("Cualquiera que sea tu decisión, te apoyaré.", "куалькиэра кэ сэа ту дэсисион, тэ апойарэ", "Чиний шийдвэр ямар ч байсан би дэмжинэ."),
      ex("Es la casa más bonita que haya visto.", "эс ла каса мас бонита кэ айа бисто", "Энэ миний харсан хамгийн сайхан байшин."),
      ex("Quien llegue primero, elige habitación.", "киэн йэгэ примэро, элэхэ абитасион", "Хэн түрүүлж ирнэ тэр өрөө сонгоно."),
      ex("No entiendo lo que dices.", "но энтиэндо ло кэ дисэс", "Чиний хэлснийг би ойлгохгүй байна."),
    ],
    quiz: quiz([
      q("q1", s("No hay nadie que ___ esa dirección."), [s("conoce"), s("conozca"), s("conocía")], 1),
      q("q2", s("Es el único piso que me ___."), [s("gusta"), s("guste"), s("gustó")], 1),
      q("q3", s("Cualquiera que ___ la oferta, tendrá que pagar la fianza."), [s("acepta"), s("acepte"), s("aceptó")], 1),
      q("q4", bi("“Lo que” refers to…", "“Lo que” нь юуг заадаг вэ?"), [bi("a person", "хүн"), bi("a place", "газар"), bi("an idea or thing in general", "ерөнхий санаа, зүйл")], 2),
    ]),
  },
);

const concessive = lesson(
  "b2-concesivas-aunque",
  bi("Concessive clauses: aunque + indicative/subjunctive", "Concesivas: aunque + indicativo/subjuntivo"),
  bi("Even if vs even though: fact versus hypothesis.", "Хэдийгээр / хэдий ч: баримт ба таамаглал."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Aunque", "Aunque"),
        bi(
          "Aunque + indicative = a real, known fact or a statement: Aunque hace frío, salgo a pasear. (It is cold. I go out anyway.)\nAunque + subjunctive = hypothetical or the speaker doesn't care whether it is true: Aunque haga frío, saldré a pasear. (Even if it is cold…)\nPast: Aunque llovía, salimos. (fact) / Aunque lloviera, saldríamos. (hypothetical)\n\nOther concessive connectors: a pesar de que, pese a que, si bien (+ indicative); por más que, por mucho que (+ subjunctive); aun así, sin embargo, no obstante.",
          "Aunque + indicativo = бодит, мэдэгдэж буй баримт: Aunque hace frío, salgo a pasear (Хүйтэн ч гэсэн алхахаар гарна).\nAunque + subjuntivo = таамаглал, эсвэл үнэн эсэх нь хамаагүй: Aunque haga frío, saldré a pasear (Хүйтэн байсан ч гарна).\nӨнгөрсөн: Aunque llovía, salimos (баримт) / Aunque lloviera, saldríamos (таамаглал).\n\nБусад холбоос: a pesar de que, pese a que, si bien (+ indicativo); por más que, por mucho que (+ subjuntivo); aun así, sin embargo, no obstante.",
        ),
      ),
      note(bi("A pesar de + noun/infinitive has no que: A pesar del ruido, me gusta mi barrio. A pesar de vivir lejos, voy a pie.", "A pesar de + нэр/инфинитив-д que байхгүй: A pesar del ruido, me gusta mi barrio.")),
    ],
    vocabulary: [
      w("aunque", "аункэ", "although, even if", "хэдий ч"),
      w("a pesar de", "а пэсар дэ", "despite", "…хэдий ч"),
      w("si bien", "си биэн", "although", "хэдий ч"),
      w("no obstante", "но обстантэ", "nevertheless", "гэсэн ч"),
      w("aun así", "аун аси", "even so", "гэсэн ч"),
      w("el ruido", "эль руйдо", "noise", "чимээ"),
      w("el tráfico", "эль трафико", "traffic", "хөдөлгөөн"),
      w("el centro", "эль сэнтро", "city centre", "хотын төв"),
    ],
    examples: [
      ex("Aunque el piso es caro, está muy bien situado.", "аункэ эль писо эс каро, эста муй биэн ситуадо", "Байр үнэтэй ч байршил нь маш сайн."),
      ex("Aunque sea caro, lo compraré.", "аункэ сэа каро, ло компрарэ", "Үнэтэй байсан ч худалдаж авна."),
      ex("A pesar del tráfico, llegamos a tiempo.", "а пэсар дэль трафико, йэгамос а тиэмпо", "Түгжрэл байсан ч бид цагтаа ирсэн."),
      ex("Aunque lloviera, iríamos al parque.", "аункэ йобиэра, ириамос аль парке", "Бороо орсон ч бид цэцэрлэгт хүрээлэн явна."),
    ],
    quiz: quiz([
      q("q1", s("Aunque ___ mucho, voy a pie. (fact, it rains)"), [s("llueva"), s("llueve"), s("lloviera")], 1),
      q("q2", s("Aunque ___ mucho, iré a pie. (hypothetical)"), [s("llueve"), s("llovía"), s("llueva")], 2),
      q("q3", bi("Which is correct?", "Аль нь зөв бэ?"), [s("A pesar que vivo lejos, voy andando."), s("A pesar de vivo lejos, voy andando."), s("A pesar de que vivo lejos, voy andando.")], 2),
      q("q4", bi("“Aun así” means…", "“Aun así” гэдэг нь…"), [bi("so that", "тиймээс"), bi("even so", "гэсэн ч"), bi("as soon as", "тэр даруй")], 1),
    ]),
  },
);

const porMucho = lesson(
  "b2-por-mucho-que-y-por-muy",
  bi("Por mucho que, por más que, por muy… que", "Por mucho que, por más que, por muy… que"),
  bi("Emphatic 'no matter how much' with the subjunctive.", "'Хичнээн ч …ч' гэсэн онцлох утга subjuntivo-той."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Patterns", "Загварууд"),
        bi(
          "por mucho que / por más que + subjunctive: Por mucho que busques, no encontrarás un piso barato en el centro.\npor muy + adjective + que + subjunctive: Por muy caro que sea, lo necesito.\npor poco que + subjunctive: Por poco que ganes, ahorra algo.\n\nWith a known fact in the past, indicative is possible: Por mucho que buscamos, no lo encontramos.\n\nMore: pese a, y eso que (+ indicative; “even though”), ni siquiera.",
          "por mucho que / por más que + subjuntivo: Por mucho que busques, no encontrarás un piso barato en el centro (Хичнээн хайсан ч төвд хямд байр олохгүй).\npor muy + нэр үг + que + subjuntivo: Por muy caro que sea, lo necesito (Хичнээн үнэтэй ч надад хэрэгтэй).\npor poco que + subjuntivo: Por poco que ganes, ahorra algo (Хичнээн бага олсон ч хэмнэ).\n\nӨнгөрсөн баримт бол indicativo боломжтой: Por mucho que buscamos, no lo encontramos.\n\nБусад: pese a, y eso que (+ indicativo; “хэдий ч”), ni siquiera.",
        ),
      ),
      note(bi("Don't say *por mucho difícil que sea*: with an adjective use por muy: por muy difícil que sea.", "Нэр үгтэй *por mucho difícil* гэж хэлэхгүй: por muy difícil que sea.")),
    ],
    vocabulary: [
      w("por más que", "пор мас кэ", "no matter how much", "хичнээн ч"),
      w("por mucho que", "пор мучо кэ", "however much", "хэдий их ч"),
      w("encontrar", "энконтрар", "to find", "олох"),
      w("ahorrar", "аоррар", "to save", "хэмнэх"),
      w("y eso que", "и эсо кэ", "even though", "хэдий ч"),
      w("conseguir", "консэхир", "to manage, obtain", "чадах, олж авах"),
      w("mudarse", "мударсэ", "to move house", "нүүх"),
      w("la mudanza", "ла муданса", "move, removal", "нүүлт"),
    ],
    examples: [
      ex("Por mucho que busques, no encontrarás nada barato.", "пор мучо кэ буськэс, но энконтрарас нада барато", "Хичнээн хайсан ч хямдхан юм олохгүй."),
      ex("Por muy caro que sea, lo necesito.", "пор муй каро кэ сэа, ло нэсэсито", "Хичнээн үнэтэй ч надад хэрэгтэй."),
      ex("Por más que le insistimos, no cambió de idea.", "пор мас кэ лэ инсистимос, но камбио дэ идэа", "Бид хичнээн шахсан ч тэр бодлоо өөрчлөөгүй."),
      ex("Por poco que ganes, intenta ahorrar.", "пор поко кэ ганэс, интэнта аоррар", "Хичнээн бага олсон ч хэмнэхийг хичээ."),
    ],
    quiz: quiz([
      q("q1", s("Por muy tarde que ___, te esperaré."), [s("llegues"), s("llegas"), s("llegarás")], 0),
      q("q2", s("Por mucho que ___, no conseguirás esa casa."), [s("trabajas"), s("trabajaste"), s("trabajes")], 2),
      q("q3", bi("Which is correct?", "Аль нь зөв бэ?"), [s("Por mucho difícil que sea…"), s("Por muy difícil que es…"), s("Por muy difícil que sea…")], 2),
      q("q4", bi("“Por poco que ganes” means…", "“Por poco que ganes” гэдэг нь…"), [bi("you earn a lot", "их олдог"), bi("you never earn", "хэзээ ч олохгүй"), bi("however little you earn", "хичнээн бага олсон ч")], 2),
    ]),
  },
);

const moving = lesson(
  "b2-lectura-mudarse-a-la-ciudad",
  bi("Reading: moving to a big city", "Уншлага: том хот руу нүүх"),
  bi("A text about finding a flat and adapting to city life.", "Орон сууц хайж, хотын амьдралд дасах тухай бичвэр."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Reading", "Уншлага"),
        bi(
          "Cuando Sara se mudó a Madrid, buscaba un piso que estuviera cerca del metro y que no costara más de seiscientos euros. Por mucho que buscaba, todo era demasiado caro. Aunque la mayoría de los pisos eran pequeños, visitó muchos. Finalmente encontró uno que tenía balcón y estaba amueblado, aunque no tenía ascensor. «Por muy cansada que llegue, subiré las escaleras», pensó. Hoy dice que, a pesar del ruido del tráfico, le encanta su barrio. Cualquiera que quiera vivir en una ciudad grande debe tener paciencia. «Si hubiera sabido lo difícil que era, me habría preparado mejor, pero no me arrepiento», concluye.",
          "Cuando Sara se mudó a Madrid, buscaba un piso que estuviera cerca del metro y que no costara más de seiscientos euros. (Сара Мадрид руу нүүхдээ метроны ойролцоо, зургаан зуун еврогоос хэтрэхгүй байр хайж байсан.) Por mucho que buscaba, todo era demasiado caro. Aunque la mayoría de los pisos eran pequeños, visitó muchos. (Хичнээн хайсан ч бүх зүйл хэтэрхий үнэтэй байв. Ихэнх байр жижиг байсан ч олныг үзсэн.) Finalmente encontró uno que tenía balcón y estaba amueblado, aunque no tenía ascensor. (Эцэст нь тагттай, тавилгатай байр олсон ч лифтгүй байв.) «Por muy cansada que llegue, subiré las escaleras», pensó. (Хичнээн ядарч ирсэн ч шатаар өгсөнө гэж тэр бодов.) Hoy dice que, a pesar del ruido del tráfico, le encanta su barrio. (Одоо тэр замын хөдөлгөөний чимээ байсан ч хороололдоо дуртай гэдэг.) Cualquiera que quiera vivir en una ciudad grande debe tener paciencia. «Si hubiera sabido lo difícil que era, me habría preparado mejor, pero no me arrepiento», concluye. (Том хотод амьдрахыг хүссэн хэн бүхэн тэвчээртэй байх ёстой. «Ийм хэцүү гэдгийг мэдсэн бол илүү бэлдэх байсан ч харамсдаггүй» гэж тэр дүгнэв.)",
        ),
      ),
    ],
    vocabulary: [
      w("la escalera", "ла эскалэра", "stairs", "шат"),
      w("la fianza", "ла фианса", "deposit", "барьцаа"),
      w("la paciencia", "ла пасиэнсиа", "patience", "тэвчээр"),
      w("arrepentirse", "аррэпэнтирсэ", "to regret", "харамсах"),
      w("prepararse", "прэпарарсэ", "to prepare oneself", "бэлдэх"),
      w("la mayoría", "ла майория", "majority", "олонх"),
      w("finalmente", "финальмэнтэ", "finally", "эцэст нь"),
      w("costar", "костар", "to cost", "үнэтэй байх"),
    ],
    examples: [
      ex("Buscaba un piso que no costara más de seiscientos euros.", "бускаба ун писо кэ но костара мас дэ сэйсиэнтос эуросо", "Зургаан зуун еврогоос хэтрэхгүй байр хайж байсан."),
      ex("Por mucho que buscaba, todo era demasiado caro.", "пор мучо кэ бускаба, тодо эра дэмасиадо каро", "Хичнээн хайсан ч бүх зүйл хэтэрхий үнэтэй байсан."),
      ex("A pesar del ruido, le encanta su barrio.", "а пэсар дэль руйдо, лэ энканта су баррио", "Чимээ байсан ч тэр хороололдоо дуртай."),
    ],
    quiz: quiz([
      q("q1", bi("What did Sara's flat not have?", "Сарагийн байранд юу байгаагүй вэ?"), [bi("A balcony", "Тагт"), bi("Furniture", "Тавилга"), bi("A lift", "Лифт")], 2),
      q("q2", bi("What was the maximum rent she wanted?", "Тэр хамгийн ихдээ хэдийн түрээс хүссэн бэ?"), [bi("300 euros", "300 евро"), bi("600 euros", "600 евро"), bi("1000 euros", "1000 евро")], 1),
      q("q3", bi("What does she think of her neighbourhood?", "Тэр хорооллынхоо талаар юу гэж боддог вэ?"), [bi("It is silent", "Нам гүм"), bi("It is cheap", "Хямд"), bi("She loves it despite the noise", "Чимээ байсан ч дуртай")], 2),
      q("q4", bi("Does she regret moving?", "Тэр нүүснээ харамсдаг уу?"), [bi("Yes, very much", "Тийм, маш их"), bi("No", "Үгүй"), bi("She moved back", "Буцаж нүүсэн")], 1),
    ]),
  },
);

/* ───────────── Module 5 — Money and consumption ───────────── */

const ojala = lesson(
  "b2-ojala-y-deseos",
  bi("Ojalá and wishes about the present, future and past", "Ojalá ба одоо, ирээдүй, өнгөрсөн дэх хүсэл"),
  bi("Choose the right subjunctive tense after ojalá.", "Ojalá-ийн дараах зөв subjuntivo цагийг сонгох."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Three time frames", "Гурван цагийн хүрээ"),
        bi(
          "Ojalá (from Arabic, “may God will”) always takes the subjunctive:\n\nOjalá + present subjunctive = a possible wish about the future: Ojalá me suban el sueldo.\nOjalá + imperfect subjunctive = an unlikely or unreal wish about now: Ojalá tuviera más dinero. (I don't.)\nOjalá + pluperfect subjunctive = regret about the past: Ojalá hubiera ahorrado más. (I didn't.)\n\nOjalá can also stand alone as 'I hope so': ¿Te darán el préstamo? — ¡Ojalá!",
          "Ojalá (араб хэлнээс, “бурхан хүсвэл”) үргэлж subjuntivo авна:\n\nOjalá + одоо цагийн subjuntivo = ирээдүйн боломжит хүсэл: Ojalá me suban el sueldo (Цалинг маань нэмээсэй).\nOjalá + imperfecto de subjuntivo = одоогийн магадлал багатай, бодит бус хүсэл: Ojalá tuviera más dinero (Илүү мөнгөтэй байсан болоосой; байхгүй).\nOjalá + pluscuamperfecto de subjuntivo = өнгөрсөнд харамсах: Ojalá hubiera ahorrado más (Илүү хэмнэсэн бол болохсон; хэмнээгүй).\n\nOjalá ганцаараа ‘тэгээсэй’ гэсэн утгатай: ¿Te darán el préstamo? — ¡Ojalá! (Зээл өгөх болов уу? — Болоосой!)",
        ),
      ),
      text(
        bi("Other ways to wish", "Хүсэх бусад аргууд"),
        bi(
          "Que + subjunctive: ¡Que tengas suerte! ¡Que te vaya bien!\nOjalá vs espero que: Espero que apruebes (neutral hope) / Ojalá apruebes (stronger, fervent).",
          "Que + subjuntivo: ¡Que tengas suerte! (Азтай бай!) ¡Que te vaya bien! (Сайн яваарай!)\nOjalá ба espero que: Espero que apruebes (энгийн найдвар) / Ojalá apruebes (илүү хүчтэй, чин сэтгэлээс).",
        ),
      ),
    ],
    vocabulary: [
      w("ojalá", "охала", "I hope / if only", "болоосой"),
      w("el sueldo", "эль суэлдо", "salary", "цалин"),
      w("el préstamo", "эль прэстамо", "loan", "зээл"),
      w("ahorrar", "аоррар", "to save", "хэмнэх"),
      w("la suerte", "ла суэртэ", "luck", "аз"),
      w("aprobar", "апробар", "to pass", "тэнцэх"),
      w("subir", "субир", "to raise / go up", "нэмэх, өсөх"),
      w("la deuda", "ла дэуда", "debt", "өр"),
    ],
    examples: [
      ex("Ojalá me suban el sueldo este año.", "охала мэ субан эль суэлдо эстэ аньо", "Энэ жил цалинг минь нэмсэнсэн."),
      ex("Ojalá tuviera más dinero.", "охала туби эра мас динэро", "Илүү мөнгөтэй байсан болоосой."),
      ex("Ojalá hubiera ahorrado más.", "охала убиэра аоррадо мас", "Илүү хэмнэсэн бол болохсон."),
      ex("¡Que tengas mucha suerte!", "кэ тэнгас муча суэртэ", "Маш их азтай бай!"),
    ],
    quiz: quiz([
      q("q1", s("Ojalá ___ más tiempo libre. (now, I don't)"), [s("tengo"), s("tuviera"), s("tenga")], 1),
      q("q2", s("Ojalá me ___ el préstamo la semana que viene. (possible)"), [s("dieran"), s("hubieran dado"), s("den")], 2),
      q("q3", s("Ojalá no ___ gastado tanto el mes pasado."), [s("habría"), s("haya"), s("hubiera")], 2, bi("Past regret needs hubiera + participle.", "Өнгөрсөнд харамсахад hubiera + причастие хэрэгтэй.")),
      q("q4", bi("“Ojalá” is followed by…", "“Ojalá”-ийн дараа…"), [bi("the indicative", "indicativo"), bi("the subjunctive", "subjuntivo"), bi("the infinitive", "инфинитив")], 1),
    ]),
  },
);

const wishes = lesson(
  "b2-quisiera-me-habria-gustado",
  bi("Quisiera, me gustaría, me habría gustado", "Quisiera, me gustaría, me habría gustado"),
  bi("Wishes and unrealised wishes with conditional and infinitive perfect.", "Condicional ба инфинитив компуэсто-той хүсэл ба биелээгүй хүсэл."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Wish verbs", "Хүслийн үйл үгс"),
        bi(
          "Present, polite: Quisiera / Querría / Me gustaría + infinitive: Quisiera abrir una cuenta. Me gustaría comprar un coche.\nWith a different subject: Me gustaría que me aconsejaras. Querría que el banco me diera más tiempo.\nPast unrealised wish: Me habría gustado + infinitive / que + pluperfect subjunctive: Me habría gustado viajar más. Me habría gustado que me hubieran avisado.\nHabría querido ayudarte, pero no pude.",
          "Одоо, эелдэг: Quisiera / Querría / Me gustaría + инфинитив: Quisiera abrir una cuenta (Данс нээе гэж бодож байна). Me gustaría comprar un coche (Машин авахыг хүсч байна).\nӨөр субьектэй: Me gustaría que me aconsejaras (Надад зөвлөвөл дуртай). Querría que el banco me diera más tiempo (Банк надад илүү хугацаа өгөөсэй).\nӨнгөрсөн дэх биелээгүй хүсэл: Me habría gustado + инфинитив / que + pluscuamperfecto de subjuntivo: Me habría gustado viajar más (Илүү аялбал сайн байсан). Me habría gustado que me hubieran avisado (Надад мэдэгдсэн бол сайн байсан).\nHabría querido ayudarte, pero no pude (Чамд тусалмаар байсан ч чадсангүй).",
        ),
      ),
      note(bi("Quisiera + que + imperfect subjunctive for others: Quisiera que me explicaran las condiciones.", "Бусдад: Quisiera que me explicaran las condiciones.")),
    ],
    vocabulary: [
      w("abrir una cuenta", "абрир уна куэнта", "to open an account", "данс нээх"),
      w("la tarjeta", "ла тархэта", "card", "карт"),
      w("la comisión", "ла комисион", "fee", "шимтгэл"),
      w("los intereses", "лос интэрэсэс", "interest", "хүү"),
      w("el ahorro", "эль аорро", "saving", "хадгаламж"),
      w("solicitar", "солиситар", "to apply for", "хүсэлт гаргах"),
      w("las condiciones", "лас кондисионэс", "terms", "нөхцөл"),
      w("invertir", "инбэртир", "to invest", "хөрөнгө оруулах"),
    ],
    examples: [
      ex("Quisiera abrir una cuenta de ahorro.", "кисиэра абрир уна куэнта дэ аорро", "Хадгаламжийн данс нээе гэж бодож байна."),
      ex("Me gustaría que me explicaran las comisiones.", "мэ густариа кэ мэ эксплика ран лас комисионэс", "Шимтгэлийг надад тайлбарлавал сайн байна."),
      ex("Me habría gustado invertir antes.", "мэ абриа густадо инбэртир антэс", "Өмнө нь хөрөнгө оруулсан бол сайн байсан."),
      ex("Habría querido ayudarte, pero no tenía dinero.", "абриа кэридо аюдартэ, пэро но тэниа динэро", "Чамд туслахыг хүссэн ч мөнгө байгаагүй."),
    ],
    quiz: quiz([
      q("q1", bi("Which is the most polite request?", "Аль нь хамгийн эелдэг хүсэлт вэ?"), [s("Quiero un préstamo."), s("Quisiera solicitar un préstamo."), s("Dame un préstamo.")], 1),
      q("q2", s("Me ___ gustado pedir un aumento, pero tuve miedo."), [s("había"), s("hubiera"), s("habría")], 2),
      q("q3", s("Me gustaría que el banco me ___ más tiempo."), [s("diera"), s("da"), s("daría")], 0),
      q("q4", bi("“Habría querido ayudarte” means…", "“Habría querido ayudarte” гэдэг нь…"), [bi("I will help you", "Би чамд тусална"), bi("I wanted to help you (but didn't)", "Чамд туслахыг хүссэн (гэхдээ чадсангүй)"), bi("I help you", "Би чамд тусалдаг")], 1),
    ]),
  },
);

const regret = lesson(
  "b2-arrepentimiento-y-reproche",
  bi("Regret and reproach", "Харамсал ба зэмлэл"),
  bi("Debería haber…, tendría que haber…, lamentar, arrepentirse de.", "Debería haber…, tendría que haber…, lamentar, arrepentirse de."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Saying you regret", "Харамсаж байгаагаа хэлэх"),
        bi(
          "Verbs: arrepentirse de (+ infinitive / que + subjunctive), lamentar, sentir, dar pena.\nNo me arrepiento de haber comprado el coche.\nLamento que no hubiéramos hablado antes.\n\nShould have: Debería haber ahorrado más. / Tendría que haber leído el contrato. / Debiste haberme avisado.\nReproach: ¡Podrías haberlo dicho! (You could have said it!) / ¿Por qué no me lo dijiste? / Si me lo hubieras dicho…",
          "Үйл үгс: arrepentirse de (+ инфинитив / que + subjuntivo), lamentar, sentir, dar pena.\nNo me arrepiento de haber comprado el coche (Машин авсандаа харамсдаггүй).\nLamento que no hubiéramos hablado antes (Бид өмнө нь ярилцаагүйд харамсаж байна).\n\nХийх ёстой байсан: Debería haber ahorrado más (Илүү хэмнэх ёстой байсан). / Tendría que haber leído el contrato (Гэрээг уншсан байх ёстой байсан). / Debiste haberme avisado (Чи надад мэдэгдэх ёстой байсан).\nЗэмлэл: ¡Podrías haberlo dicho! (Хэлж болох байсан шүү!) / ¿Por qué no me lo dijiste? / Si me lo hubieras dicho…",
        ),
      ),
      note(bi("Infinitive perfect: haber + participle. Same subject: me arrepiento de haber gastado (no 'que').", "Инфинитив компуэсто: haber + причастие. Ижил субьект: me arrepiento de haber gastado ('que' байхгүй).")),
    ],
    vocabulary: [
      w("arrepentirse", "аррэпэнтирсэ", "to regret", "харамсах"),
      w("lamentar", "ламэнтар", "to be sorry", "харамсах"),
      w("el reproche", "эль рэпрочэ", "reproach", "зэмлэл"),
      w("el error", "эль эрроор", "mistake", "алдаа"),
      w("derrochar", "дэррочар", "to squander", "үрэх, шамшигдуулах"),
      w("malgastar", "малгастар", "to waste", "үрэн таран хийх"),
      w("la oportunidad", "ла опортунидад", "opportunity", "боломж"),
      w("aprovechar", "апровэчар", "to take advantage of", "ашиглах"),
    ],
    examples: [
      ex("Debería haber ahorrado más cuando era joven.", "дэбэриа абэр аоррадо мас куандо эра хобэн", "Залуу байхдаа илүү хэмнэх ёстой байсан."),
      ex("Me arrepiento de haber derrochado tanto.", "мэ аррэпиэнто дэ абэр дэррочадо танто", "Ийм их үрсэндээ харамсаж байна."),
      ex("Podrías haberme avisado antes.", "подриас абэрмэ абисадо антэс", "Чи надад өмнө нь мэдэгдэж болох байсан."),
      ex("Lamento que no hayamos aprovechado la oferta.", "ламэнто кэ но айамос апровэчадо ла офэрта", "Бид саналыг ашиглаагүйд харамсаж байна."),
    ],
    quiz: quiz([
      q("q1", s("Me arrepiento de ___ comprado ese móvil."), [s("que haya"), s("tener"), s("haber")], 2),
      q("q2", bi("“Debería haber ahorrado” means…", "“Debería haber ahorrado” гэдэг нь…"), [bi("I will save", "Би хэмнэнэ"), bi("I should have saved", "Би хэмнэх ёстой байсан"), bi("I saved", "Би хэмнэсэн")], 1),
      q("q3", s("¡___ haberlo dicho antes!"), [s("Puedes"), s("Pudieras"), s("Podrías")], 2),
      q("q4", s("Lamento que no ___ hablado antes. (past, still relevant)"), [s("hayamos"), s("habíamos"), s("habremos")], 0),
    ]),
  },
);

const consumption = lesson(
  "b2-dinero-y-consumo",
  bi("Money, banking and consumer habits", "Мөнгө, банк, хэрэглээний зуршил"),
  bi("Vocabulary for finance and consumption with nuanced structures.", "Санхүү ба хэрэглээний үгсийн сан, нарийн бүтэцтэй."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Finance and consumption", "Санхүү ба хэрэглээ"),
        bi(
          "Banking: la hipoteca, el préstamo, el tipo de interés, la cuenta corriente, domiciliar un recibo, el saldo, estar en números rojos (to be overdrawn), pagar a plazos, la factura.\nConsumption: el consumismo, las rebajas, el chollo (a bargain), la compra compulsiva, la obsolescencia programada, el consumo responsable, de segunda mano, la garantía, devolver un producto.\n\nUseful structures: Aunque cueste más, compro productos locales. Por mucho que ahorre, nunca llego a fin de mes. Si tuviera una hipoteca más barata, viviría mejor.",
          "Банк: la hipoteca (ипотек), el préstamo (зээл), el tipo de interés (хүүгийн хувь), la cuenta corriente (харилцах данс), domiciliar un recibo (автомат төлбөр), el saldo (үлдэгдэл), estar en números rojos (дансны үлдэгдэл хасах), pagar a plazos (хэсэгчлэн төлөх), la factura (нэхэмжлэх).\nХэрэглээ: el consumismo, las rebajas (хямдрал), el chollo (хямдхан бараа), la compra compulsiva (хяналтгүй худалдан авалт), la obsolescencia programada, el consumo responsable, de segunda mano (хуучин), la garantía (баталгаа), devolver un producto (бараа буцаах).\n\nХэрэгтэй бүтэц: Aunque cueste más, compro productos locales. Por mucho que ahorre, nunca llego a fin de mes (Хичнээн хэмнэсэн ч сарын эцэс хүртэл хүрдэггүй). Si tuviera una hipoteca más barata, viviría mejor.",
        ),
      ),
      note(bi("Llegar a fin de mes = to make ends meet. Cuesta un ojo de la cara = it costs an arm and a leg.", "Llegar a fin de mes = сарын эцэс хүртэл мөнгө хүрэх. Cuesta un ojo de la cara = маш үнэтэй.")),
    ],
    vocabulary: [
      w("la hipoteca", "ла ипотэка", "mortgage", "ипотек"),
      w("el tipo de interés", "эль типо дэ интэрэс", "interest rate", "хүүгийн хувь"),
      w("el saldo", "эль сальдо", "balance", "үлдэгдэл"),
      w("las rebajas", "лас рэбахас", "sales", "хямдрал"),
      w("el chollo", "эль чойо", "bargain", "хямд олдвор"),
      w("de segunda mano", "дэ сэгунда мано", "second-hand", "хуучин"),
      w("la garantía", "ла гаранти-а", "warranty", "баталгаа"),
      w("pagar a plazos", "пагар а плазос", "to pay in instalments", "хэсэгчлэн төлөх"),
      w("la factura", "ла фактура", "bill", "нэхэмжлэх"),
    ],
    examples: [
      ex("Aunque cueste más, prefiero comprar productos locales.", "аункэ куэсте мас, прэфиэро компрар продуктос локалэс", "Илүү үнэтэй байсан ч орон нутгийн бүтээгдэхүүн авахыг илүүд үздэг."),
      ex("Por mucho que ahorre, nunca llego a fin de mes.", "пор мучо кэ аорре, нунка йэго а фин дэ мэс", "Хичнээн хэмнэсэн ч сарын эцэс хүртэл хүрдэггүй."),
      ex("Si tuviera una hipoteca más barata, viviría mejor.", "си туби эра уна ипотэка мас барата, бибириа мэхор", "Илүү хямд ипотектой байсан бол илүү сайн амьдрах байсан."),
      ex("Compré un chollo en las rebajas.", "компрэ ун чойо эн лас рэбахас", "Хямдралаар хямд олдвор авсан."),
    ],
    quiz: quiz([
      q("q1", bi("“Estar en números rojos” means…", "“Estar en números rojos” гэдэг нь…"), [bi("to be rich", "баян байх"), bi("to be overdrawn", "дансны үлдэгдэл хасах"), bi("to save a lot", "их хэмнэх")], 1),
      q("q2", s("Por mucho que ___, no me alcanza el sueldo."), [s("ahorro"), s("ahorré"), s("ahorre")], 2),
      q("q3", bi("“Un chollo” is…", "“Un chollo” нь…"), [bi("a bargain", "хямд олдвор"), bi("a bill", "нэхэмжлэх"), bi("a loan", "зээл")], 0),
      q("q4", s("Si ___ más dinero, compraría una casa."), [s("tendría"), s("tengo"), s("tuviera")], 2),
    ]),
  },
);

const bankDialogue = lesson(
  "b2-dialogo-en-el-banco",
  bi("Dialogue: at the bank", "Яриа: банкинд"),
  bi("A customer asks about a loan and reflects on past money decisions.", "Үйлчлүүлэгч зээлийн талаар асууж, өнгөрсөн мөнгөний шийдвэрээ эргэцүүлнэ."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Empleada: Buenas tardes. ¿En qué puedo ayudarle?\nBat: Quisiera solicitar un préstamo para abrir una pequeña tienda.\nEmpleada: Muy bien. ¿Tiene ahorros?\nBat: Algunos. Ojalá hubiera ahorrado más cuando trabajaba en la ciudad. Me habría gustado empezar con más capital.\nEmpleada: No se preocupe. Aunque el importe sea pequeño, podemos estudiarlo. El tipo de interés es del cinco por ciento.\nBat: ¿Y si pidiera más plazo? Por mucho que trabaje, al principio no ganaré mucho.\nEmpleada: Le recomiendo que elija veinticuatro meses. Si hubiera pedido el préstamo hace un año, habría pagado un interés más alto.\nBat: Entonces ojalá me lo concedan pronto. ¿Cuándo tendré la respuesta?\nEmpleada: En cuanto revisemos su documentación, le llamaremos.\nBat: Gracias. Me alegra que haya sido tan clara.",
          "Empleada: Buenas tardes. ¿En qué puedo ayudarle? (Өдрийн мэнд. Танд яаж туслах вэ?)\nBat: Quisiera solicitar un préstamo para abrir una pequeña tienda. (Жижиг дэлгүүр нээхээр зээл авах хүсэлт гаргая гэж бодож байна.)\nEmpleada: Muy bien. ¿Tiene ahorros? (Сайн байна. Хадгаламж бий юу?)\nBat: Algunos. Ojalá hubiera ahorrado más cuando trabajaba en la ciudad. Me habría gustado empezar con más capital. (Бага зэрэг. Хотод ажиллаж байхдаа илүү хэмнэсэн бол болохсон. Илүү хөрөнгөөр эхэлбэл сайн байх байсан.)\nEmpleada: No se preocupe. Aunque el importe sea pequeño, podemos estudiarlo. El tipo de interés es del cinco por ciento. (Санаа зовох хэрэггүй. Дүн бага байсан ч судалж болно. Хүү таван хувь.)\nBat: ¿Y si pidiera más plazo? Por mucho que trabaje, al principio no ganaré mucho. (Хугацааг уртасгавал яах вэ? Хичнээн ажилласан ч эхэндээ их олохгүй.)\nEmpleada: Le recomiendo que elija veinticuatro meses. Si hubiera pedido el préstamo hace un año, habría pagado un interés más alto. (Хорин дөрвөн сарыг сонгохыг зөвлөе. Нэг жилийн өмнө зээл авсан бол илүү өндөр хүү төлөх байсан.)\nBat: Entonces ojalá me lo concedan pronto. ¿Cuándo tendré la respuesta? (Тэгвэл удахгүй олгоосой. Хариуг хэзээ авах вэ?)\nEmpleada: En cuanto revisemos su documentación, le llamaremos. (Бичиг баримтыг тань хянамагц залгана.)\nBat: Gracias. Me alegra que haya sido tan clara. (Баярлалаа. Ийм тодорхой тайлбарласанд баяртай байна.)",
        ),
      ),
    ],
    vocabulary: [
      w("solicitar", "солиситар", "to apply for", "хүсэлт гаргах"),
      w("el capital", "эль капиталь", "capital", "хөрөнгө"),
      w("el importe", "эль импортэ", "amount", "дүн"),
      w("el plazo", "эль плазо", "term, period", "хугацаа"),
      w("conceder", "консэдэр", "to grant", "олгох"),
      w("la documentación", "ла докумэнтасион", "documents", "бичиг баримт"),
      w("revisar", "рэбисар", "to review", "хянах"),
      w("la tienda", "ла тиэнда", "shop", "дэлгүүр"),
    ],
    examples: [
      ex("Quisiera solicitar un préstamo.", "кисиэра солиситар ун прэстамо", "Зээл авах хүсэлт гаргая гэж бодож байна."),
      ex("Ojalá hubiera ahorrado más.", "охала убиэра аоррадо мас", "Илүү хэмнэсэн бол болохсон."),
      ex("Aunque el importe sea pequeño, podemos estudiarlo.", "аункэ эль импортэ сэа пэкэньо, подэмос эстудиарло", "Дүн бага байсан ч судалж болно."),
    ],
    quiz: quiz([
      q("q1", bi("Why does Bat want a loan?", "Бат яагаад зээл авахыг хүсч байна вэ?"), [bi("To buy a car", "Машин авахад"), bi("To pay a debt", "Өр төлөхөд"), bi("To open a small shop", "Жижиг дэлгүүр нээхэд")], 2),
      q("q2", bi("What interest rate is mentioned?", "Хүүгийн хувь хэд вэ?"), [bi("15%", "15%"), bi("5%", "5%"), bi("0%", "0%")], 1),
      q("q3", bi("What term does the employee recommend?", "Ажилтан ямар хугацаа зөвлөсөн бэ?"), [bi("24 months", "24 сар"), bi("6 months", "6 сар"), bi("10 years", "10 жил")], 0),
      q("q4", bi("What does Bat regret?", "Бат юунд харамсдаг вэ?"), [bi("Moving to the city", "Хот руу нүүсэндээ"), bi("Not saving more", "Илүү хэмнээгүйдээ"), bi("Asking for a loan", "Зээл хүссэндээ")], 1),
    ]),
  },
);

/* ───────────── Modules ───────────── */

export const spanishB2Part1: Module[] = [
  mod(
    1,
    "identidad-y-relaciones",
    bi("Identity and relationships", "Өөрийн мөн чанар ба харилцаа"),
    bi("Imperfect subjunctive: forms and uses after past triggers.", "Imperfecto de subjuntivo: хэлбэр, өнгөрсөн цагийн үйл үгийн дараах хэрэглээ."),
    [impForms, impUses, relationships, comoSi, reunion],
  ),
  mod(
    2,
    "trabajo-y-futuro",
    bi("Work and the future", "Ажил ба ирээдүй"),
    bi("Future perfect and conditional perfect, including probability.", "Futuro perfecto ба condicional compuesto, таамаглал."),
    [futPerf, condPerf, probability, careers, interview],
  ),
  mod(
    3,
    "ciencia-y-salud",
    bi("Science and health", "Шинжлэх ухаан ба эрүүл мэнд"),
    bi("Unreal conditionals and the pluperfect subjunctive.", "Бодит бус нөхцөл ба pluscuamperfecto de subjuntivo."),
    [unrealPresent, pluperfSubj, mixed, healthSci, clinic],
  ),
  mod(
    4,
    "ciudad-y-vivienda",
    bi("Cities and housing", "Хот ба орон сууц"),
    bi("Subjunctive in relative clauses and concessive clauses.", "Харьяа ба concesiva өгүүлбэр дэх subjuntivo."),
    [relSubj, relNeg, concessive, porMucho, moving],
  ),
  mod(
    5,
    "dinero-y-consumo",
    bi("Money and consumption", "Мөнгө ба хэрэглээ"),
    bi("Ojalá, quisiera, me habría gustado: wishes and regret.", "Ojalá, quisiera, me habría gustado: хүсэл ба харамсал."),
    [ojala, wishes, regret, consumption, bankDialogue],
  ),
];
