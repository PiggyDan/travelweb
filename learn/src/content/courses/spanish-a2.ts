import { bi, ex, lesson, note, q, quiz, text, w } from "./build";
import { a2Course, mod } from "./a2-common";
import { spanishA2Part2 } from "./spanish-a2-part2";
import { spanishA2Part3 } from "./spanish-a2-part3";

/* Spanish — A2, for Mongolian speakers. To be checked by a Spanish teacher. */

const timeWords = lesson(
  "ayer-y-la-semana-pasada",
  bi("Ayer, la semana pasada, hace…", "Ayer, la semana pasada, hace…: өнгөрсөн цагийн үгс"),
  bi("The time words that go with the past.", "Өнгөрсөн цагтай хамт хэрэглэдэг үгс."),
  {
    minutes: 12,
    free: true,
    blocks: [
      text(
        bi("When?", "Хэзээ?"),
        bi(
          "ayer = yesterday, anteayer = the day before yesterday, anoche = last night, la semana pasada / el mes pasado / el año pasado = last week / month / year. hace + time = ago: hace dos días (two days ago).",
          "ayer = өчигдөр, anteayer = уржигдар, anoche = өчигдөр орой, la semana pasada / el mes pasado / el año pasado = өнгөрсөн долоо хоног / сар / жил. hace + хугацаа = “… өмнө”: hace dos días (хоёр өдрийн өмнө).",
        ),
      ),
    ],
    vocabulary: [
      w("ayer", "аейр", "yesterday", "өчигдөр"),
      w("anteayer", "антэаейр", "the day before yesterday", "уржигдар"),
      w("anoche", "аночэ", "last night", "өчигдөр орой"),
      w("la semana pasada", "ла сэмана пасада", "last week", "өнгөрсөн долоо хоног"),
      w("el año pasado", "эль аньо пасадо", "last year", "өнгөрсөн жил"),
      w("hace dos días", "асэ дос диас", "two days ago", "хоёр өдрийн өмнө"),
    ],
    examples: [
      ex("Ayer estuve en casa.", "аейр эстубэ эн каса", "Өчигдөр би гэртээ байсан."),
      ex("La semana pasada fui a Madrid.", "ла сэмана пасада фуи а мадрид", "Өнгөрсөн долоо хоногт би Мадрид явсан."),
      ex("Hace dos días hizo frío.", "асэ дос диас исо фрио", "Хоёр өдрийн өмнө хүйтэн байсан."),
    ],
    quiz: quiz([
      q("q1", bi("“Өчигдөр орой” in Spanish is…", "“Өчигдөр орой” испаниар…"), [bi("anoche", "anoche"), bi("mañana", "mañana"), bi("hoy", "hoy")], 0),
      q("q2", bi("“Хоёр өдрийн өмнө” is…", "“Хоёр өдрийн өмнө” нь…"), [bi("en dos días", "en dos días"), bi("hace dos días", "hace dos días"), bi("dos días pasado", "dos días pasado")], 1),
      q("q3", bi("“Өнгөрсөн жил” is…", "“Өнгөрсөн жил” нь…"), [bi("el año próximo", "el año próximo"), bi("este año", "este año"), bi("el año pasado", "el año pasado")], 2),
    ]),
  },
);

const arVerbs = lesson(
  "preterito-verbos-ar",
  bi("The past: -ar verbs", "Өнгөрсөн цаг: -ar үйл үг"),
  bi("Pretérito indefinido of hablar, trabajar, comprar…", "hablar, trabajar, comprar…-ын pretérito indefinido."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Endings", "Нөхцөлүүд"),
        bi(
          "For a finished action in the past, -ar verbs take these endings (hablar → habl-):\n\nyo hablé, tú hablaste, él/ella/usted habló, nosotros hablamos, vosotros hablasteis, ellos/ustedes hablaron.\n\nThe accents matter: hablo = I speak, habló = he spoke.",
          "Өнгөрсөнд дууссан үйлд -ar үйл үг дараах нөхцөл авна (hablar → habl-):\n\nyo hablé, tú hablaste, él/ella/usted habló, nosotros hablamos, vosotros hablasteis, ellos/ustedes hablaron.\n\nӨргөлтийн тэмдэг чухал: hablo = би ярьдаг, habló = тэр ярьсан.",
        ),
      ),
      note(bi("Spelling: llegar → llegué, buscar → busqué, empezar → empecé (only in the yo form).", "Бичлэгийн өөрчлөлт: llegar → llegué, buscar → busqué, empezar → empecé (зөвхөн yo хэлбэрт).")),
    ],
    vocabulary: [
      w("hablé", "аблэ", "I spoke", "би ярьсан"),
      w("trabajé", "трабахэ", "I worked", "би ажилласан"),
      w("compré", "компрэ", "I bought", "би худалдаж авсан"),
      w("visitamos", "бизитамос", "we visited", "бид очсон"),
      w("llegué", "ейгэ", "I arrived", "би ирсэн"),
      w("cenaron", "сэнарон", "they had dinner", "тэд оройн хоол идсэн"),
    ],
    examples: [
      ex("Ayer trabajé mucho.", "аейр трабахэ мучо", "Өчигдөр би их ажилласан."),
      ex("¿Compraste el pan?", "компрастэ эль пан?", "Чи талх авсан уу?"),
      ex("Visitamos el museo.", "бизитамос эль мусэо", "Бид музей үзсэн."),
      ex("Llegué tarde.", "ейгэ тардэ", "Би хоцорч ирсэн."),
    ],
    quiz: quiz([
      q("q1", bi("yo ___ (comprar)", "yo ___ (comprar)"), [bi("compré", "compré"), bi("compró", "compró"), bi("compro", "compro")], 0),
      q("q2", bi("“habló” means…", "“habló” гэдэг нь…"), [bi("I speak", "Би ярьдаг"), bi("he/she spoke", "Тэр ярьсан"), bi("we spoke", "Бид ярьсан")], 1),
      q("q3", bi("yo ___ (llegar)", "yo ___ (llegar)"), [bi("llegé", "llegé"), bi("llegó", "llegó"), bi("llegué", "llegué")], 2),
    ]),
  },
);

const erIrVerbs = lesson(
  "preterito-verbos-er-ir",
  bi("The past: -er and -ir verbs", "Өнгөрсөн цаг: -er, -ir үйл үг"),
  bi("comer, beber, vivir, salir in the past.", "comer, beber, vivir, salir-ийн өнгөрсөн цаг."),
  {
    minutes: 13,
    blocks: [
      text(
        bi("One set of endings for both", "Хоёуланд нэг нөхцөл"),
        bi(
          "-er and -ir verbs share the same endings (comer → com-):\n\nyo comí, tú comiste, él/ella/usted comió, nosotros comimos, vosotros comisteis, ellos/ustedes comieron.\n\nvivir → viví, viviste, vivió… salir → salí, saliste, salió…",
          "-er, -ir үйл үг ижил нөхцөлтэй (comer → com-):\n\nyo comí, tú comiste, él/ella/usted comió, nosotros comimos, vosotros comisteis, ellos/ustedes comieron.\n\nvivir → viví, viviste, vivió… salir → salí, saliste, salió…",
        ),
      ),
    ],
    vocabulary: [
      w("comí", "коми", "I ate", "би идсэн"),
      w("bebiste", "бэбистэ", "you drank", "чи уусан"),
      w("vivió", "бибио", "he/she lived", "тэр амьдарсан"),
      w("salimos", "салимос", "we went out", "бид гарсан"),
      w("aprendieron", "апрэндиэрон", "they learned", "тэд сурсан"),
      w("escribí", "эскриби", "I wrote", "би бичсэн"),
    ],
    examples: [
      ex("Comí paella en Valencia.", "коми паэйа эн валэнсиа", "Би Валенсид паэлья идсэн."),
      ex("Salimos a las ocho.", "салимос а лас очо", "Бид найман цагт гарсан."),
      ex("Mi abuela vivió en el campo.", "ми абуэла бибио эн эль кампо", "Эмээ маань хөдөө амьдарч байсан."),
    ],
    quiz: quiz([
      q("q1", bi("nosotros ___ (comer)", "nosotros ___ (comer)"), [bi("comimos", "comimos"), bi("comamos", "comamos"), bi("comemos", "comemos")], 0),
      q("q2", bi("él ___ (vivir)", "él ___ (vivir)"), [bi("vivé", "vivé"), bi("vivió", "vivió"), bi("vivía", "vivía")], 1),
      q("q3", bi("Do -er and -ir verbs share endings in this tense?", "Энэ цагт -er, -ir үйл үг ижил нөхцөлтэй юу?"), [bi("No", "Үгүй"), bi("Only for yo", "Зөвхөн yo-д"), bi("Yes", "Тийм")], 2),
    ]),
  },
);

const irregular = lesson(
  "preterito-irregulares",
  bi("Irregular: fui, hice, tuve", "Дүрмийн бус: fui, hice, tuve"),
  bi("ir / ser, hacer, tener, estar: the most useful irregular pasts.", "ir/ser, hacer, tener, estar: хамгийн хэрэгтэй дүрмийн бус хэлбэрүүд."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Learn these by heart", "Эдгээрийг цээжилнэ"),
        bi(
          "ir (to go) and ser (to be) share the same past: fui, fuiste, fue, fuimos, fuisteis, fueron. Fui a Madrid = I went to Madrid; Fue increíble = It was incredible.\n\nhacer: hice, hiciste, hizo, hicimos, hicisteis, hicieron\ntener: tuve, tuviste, tuvo, tuvimos, tuvisteis, tuvieron\nestar: estuve, estuviste, estuvo, estuvimos, estuvisteis, estuvieron",
          "ir (явах), ser (байх) хоёр ижил өнгөрсөн хэлбэртэй: fui, fuiste, fue, fuimos, fuisteis, fueron. Fui a Madrid = Би Мадрид явсан; Fue increíble = Гайхалтай байсан.\n\nhacer: hice, hiciste, hizo, hicimos, hicisteis, hicieron\ntener: tuve, tuviste, tuvo, tuvimos, tuvisteis, tuvieron\nestar: estuve, estuviste, estuvo, estuvimos, estuvisteis, estuvieron",
        ),
      ),
      note(bi("These irregular forms have no written accent: fui, fue, hizo, tuve.", "Эдгээр дүрмийн бус хэлбэрт өргөлтийн тэмдэг тавихгүй: fui, fue, hizo, tuve.")),
    ],
    vocabulary: [
      w("fui", "фуи", "I went / I was", "би явсан / байсан"),
      w("fue", "фуэ", "he went / it was", "тэр явсан / байсан"),
      w("hice", "исэ", "I did, made", "би хийсэн"),
      w("hizo", "исо", "he did, made", "тэр хийсэн"),
      w("tuve", "тубэ", "I had", "надад байсан"),
      w("estuve", "эстубэ", "I was (somewhere)", "би (хаа нэгтээ) байсан"),
    ],
    examples: [
      ex("¿Qué hiciste el fin de semana?", "кэ исистэ эль фин дэ сэмана?", "Чи амралтын өдрөөр юу хийсэн бэ?"),
      ex("Fuimos a la playa.", "фуимос а ла плайя", "Бид далайн эрэг явсан."),
      ex("Fue un día increíble.", "фуэ ун диа инкрэйбле", "Гайхалтай өдөр байсан."),
      ex("Tuve un examen.", "тубэ ун эксамэн", "Надад шалгалт байсан."),
    ],
    quiz: quiz([
      q("q1", bi("“Fui a Madrid” means…", "“Fui a Madrid” гэдэг нь…"), [bi("I went to Madrid", "Би Мадрид явсан"), bi("I go to Madrid", "Би Мадрид явдаг"), bi("I will go to Madrid", "Би Мадрид явна")], 0),
      q("q2", bi("él ___ (hacer)", "él ___ (hacer)"), [bi("hació", "hació"), bi("hizo", "hizo"), bi("hice", "hice")], 1),
      q("q3", bi("ir and ser in the past…", "Өнгөрсөн цагт ir, ser хоёр…"), [bi("are completely different", "огт өөр"), bi("are regular", "дүрмийн"), bi("have the same forms", "ижил хэлбэртэй")], 2),
    ]),
  },
);

const weekend = lesson(
  "conversacion-mi-fin-de-semana",
  bi("Conversation: my weekend", "Яриа: миний амралтын өдөр"),
  bi("Ask and tell what you did at the weekend.", "Амралтын өдрөөр юу хийснээ асууж, ярих."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Lucía: ¡Hola, Bat! ¿Qué tal el fin de semana?\nBat: ¡Muy bien! El sábado fui a Toledo con unos amigos.\nLucía: ¡Qué bonito! ¿Qué hicisteis?\nBat: Visitamos la catedral y comimos en un restaurante típico. ¿Y tú?\nLucía: Yo me quedé en casa. Leí un libro y por la noche vi una película.\nBat: ¡También está bien!",
          "Lucía: ¡Hola, Bat! ¿Qué tal el fin de semana? (Амралтын өдөр чинь ямар байв?)\nBat: ¡Muy bien! El sábado fui a Toledo con unos amigos. (Бямба гарагт хэдэн найзтайгаа Толедо явсан.)\nLucía: ¡Qué bonito! ¿Qué hicisteis? (Ямар гоё! Та нар юу хийсэн бэ?)\nBat: Visitamos la catedral y comimos en un restaurante típico. ¿Y tú? (Сүм үзэж, уламжлалт ресторанд хоол идсэн. Чи?)\nLucía: Yo me quedé en casa. Leí un libro y por la noche vi una película. (Гэртээ байсан. Ном уншаад, орой кино үзсэн.)\nBat: ¡También está bien! (Бас сайхан байна!)",
        ),
      ),
    ],
    vocabulary: [
      w("¿Qué tal el fin de semana?", "кэ таль эль фин дэ сэмана?", "How was the weekend?", "Амралтын өдөр ямар байв?"),
      w("el sábado", "эль сабадо", "on Saturday", "бямба гарагт"),
      w("me quedé", "мэ кэдэ", "I stayed", "би үлдсэн"),
      w("leí", "лэи", "I read", "би уншсан"),
      w("vi", "би", "I saw, watched", "би үзсэн"),
      w("¡Qué bonito!", "кэ бонито!", "How nice!", "Ямар гоё вэ!"),
    ],
    examples: [
      ex("¿Qué tal el fin de semana?", "кэ таль эль фин дэ сэмана?", "Амралтын өдөр ямар байв?"),
      ex("El sábado fui a Toledo.", "эль сабадо фуи а толэдо", "Бямба гарагт би Толедо явсан."),
      ex("Por la noche vi una película.", "пор ла ночэ би уна пэликула", "Орой нь би кино үзсэн."),
    ],
    quiz: quiz([
      q("q1", bi("Where did Bat go?", "Бат хаашаа явсан бэ?"), [bi("Toledo", "Толедо"), bi("Valencia", "Валенсиа"), bi("Nowhere", "Хаашаа ч")], 0),
      q("q2", bi("What did Lucía do in the evening?", "Люсиа орой юу хийсэн бэ?"), [bi("Visited a cathedral", "Сүм үзсэн"), bi("Watched a film", "Кино үзсэн"), bi("Ate out", "Гадуур хоол идсэн")], 1),
      q("q3", bi("“me quedé en casa” means…", "“me quedé en casa” гэдэг нь…"), [bi("I went home", "Гэртээ харьсан"), bi("I cleaned the house", "Гэрээ цэвэрлэсэн"), bi("I stayed at home", "Гэртээ байсан")], 2),
    ]),
  },
);

export const spanishA2 = a2Course({
  slug: "spanish-elementary-a2",
  // Owner's price (2026-12-08): $25 per language level; all Spanish levels together $130.
  price: { usd: 25, mnt: 87000 },
  category: "spanish",
  subject: "es",
  language: bi("Spanish", "Испани"),
  subtitle: bi("The past tense, plans and everyday situations in Spanish-speaking countries.", "Өнгөрсөн цаг, төлөвлөгөө, испани хэлт орнуудын өдөр тутмын нөхцөл."),
  image: "/images/spanish/plaza-de-espana.jpg",
  imageAlt: bi("Plaza de España in Seville", "Севильягийн Испанийн талбай"),
  firstModule: mod(1, "el-pasado", bi("The past", "Өнгөрсөн цаг"), bi("Time words and the pretérito indefinido: regular and irregular verbs.", "Цагийн үгс, pretérito indefinido: дүрмийн ба дүрмийн бус үйл үг."), [timeWords, arVerbs, erIrVerbs, irregular, weekend]),
  rest: [...spanishA2Part2, ...spanishA2Part3],
});
