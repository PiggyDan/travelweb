import type { Bi, Lesson, Module, VocabularyItem } from "../types";
import { bi, lesson, note, q, quiz, text } from "./build";

/*
 * Mongolian — A2 (Elementary), modules 7–10.
 *
 * DRAFT CONTENT, NOT PUBLISHED: part of the in-development A2 course (see mongolian-a2.ts). Must be
 * checked by a qualified Mongolian teacher before publication.
 */

const v = (mn: string, latin: string, en: string): VocabularyItem => ({ mn, latin, en });
const ex = (mn: string, latin: string, en: string) => ({ mn, latin, en });
/** An answer option that reads the same in both languages (Mongolian text). */
const s = (x: string): Bi => bi(x, x);

const mod = (number: number, slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number, title, summary, lessons });

/* ───────────── Module 7: Work and study ───────────── */

const jobs = lesson(
  "jobs",
  bi("Jobs", "Мэргэжил"),
  bi("Say what you do and where you work.", "Юу хийдэг, хаана ажилладгаа хэлэх."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("What do you do?", "Та юу хийдэг вэ?"),
        bi(
          "To ask about someone's work: Та юу хийдэг вэ? (What do you do?) or Та ямар ажил хийдэг вэ? (What work do you do?)\n\nThe answer uses the habitual ending -даг / -дог / -дэг / -дөг, which says what someone usually or regularly does. Add it to the verb stem (the dictionary form without -х); vowel harmony picks the shape:\n\n• а words → -даг: ажиллах → ажилладаг, сурах → сурдаг\n• о words → -дог: очих → очдог, орох → ордог\n• э, и, ү words → -дэг: хийх → хийдэг, үзэх → үздэг\n• ө words → -дөг: өгөх → өгдөг\n\nTo name your job, say Би + the job: Би багш (I am a teacher). To say “work as”, add -аар / -ээр / -оор / -өөр to the job word: Би багшаар ажилладаг (I work as a teacher), Тэр эмчээр ажилладаг (She works as a doctor), Миний ах жолоочоор ажилладаг (My brother works as a driver).",
          "Хүний ажлыг асуухдаа: Та юу хийдэг вэ? эсвэл Та ямар ажил хийдэг вэ?\n\nХариултад байнга, дандаа хийдэг зүйлийг заадаг -даг/-дог/-дэг/-дөг нөхцлийг хэрэглэнэ. Үйл үгийн язгуурт (-х-гүй хэлбэр) залгах бөгөөд эгшгийн зохицлоор сонгоно:\n\n• а эгшигтэй → -даг: ажилладаг, сурдаг\n• о эгшигтэй → -дог: очдог, ордог\n• э, и, ү эгшигтэй → -дэг: хийдэг, үздэг\n• ө эгшигтэй → -дөг: өгдөг\n\nМэргэжлээ хэлэхдээ “Би + мэргэжил”: Би багш. “...-аар ажиллах” гэж хэлэхдээ мэргэжлийн нэрэнд -аар/-ээр/-оор/-өөр залгана: Би багшаар ажилладаг. Тэр эмчээр ажилладаг. Миний ах жолоочоор ажилладаг.",
        ),
      ),
      text(
        bi("Where do you work?", "Хаана ажилладаг вэ?"),
        bi(
          "Хаана ажилладаг вэ? (Where do you work?) is answered with the place + the dative-locative ending -д / -т (“at, in”):\n\n• Би эмнэлэгт ажилладаг. (I work at a hospital.)\n• Тэр сургуульд ажилладаг. (She works at a school.)\n• Бид дэлгүүрт ажилладаг. (We work in a shop.)\n• Миний найз зочид буудалд ажилладаг. (My friend works at a hotel.)\n• Манай аав компанид ажилладаг. (My father works for a company.)\n\nажилтай means “having a job / busy with work” and ажилгүй means “without a job”: Би маргааш ажилтай (I have work tomorrow).",
          "Хаана ажилладгаа хэлэхдээ газрын нэр + өгөх-оршихын тийн ялгал -д/-т (“дээр, дотор”):\n\n• Би эмнэлэгт ажилладаг.\n• Тэр сургуульд ажилладаг.\n• Бид дэлгүүрт ажилладаг.\n• Миний найз зочид буудалд ажилладаг.\n• Манай аав компанид ажилладаг.\n\n“Ажилтай” гэдэг нь ажил хийдэг, завгүй гэсэн утгатай, “ажилгүй” нь ажил хийдэггүй гэсэн утгатай: Би маргааш ажилтай.",
        ),
      ),
      note(
        bi(
          "Most Mongolian job words end in -ч (-чин for a person who does something): эмч (doctor), жолооч (driver), тогооч (cook), хуульч (lawyer). Learn the endings as part of each word.",
          "Монгол мэргэжлийн нэр ихэвчлэн -ч, -чин-ээр төгсдөг: эмч, жолооч, тогооч, хуульч. Нэг үгээр нь цээжлээрэй.",
        ),
      ),
    ],
    vocabulary: [
      v("багш", "bagsh", "teacher"),
      v("эмч", "emch", "doctor"),
      v("жолооч", "joloch", "driver"),
      v("тогооч", "togooch", "cook, chef"),
      v("хуульч", "khuulch", "lawyer"),
      v("инженер", "injener", "engineer"),
      v("оюутан", "oyuutan", "student (university)"),
      v("мэргэжил", "mergejil", "profession"),
      v("ажиллах", "ajillakh", "to work"),
      v("компани", "kompani", "company"),
    ],
    examples: [
      ex("Та юу хийдэг вэ?", "Ta yuu khiideg ve?", "What do you do?"),
      ex("Би багшаар ажилладаг.", "Bi bagshaar ajilladag.", "I work as a teacher."),
      ex("Тэр эмнэлэгт эмчээр ажилладаг.", "Ter emnelegt emchee ajilladag.", "She works as a doctor at a hospital."),
      ex("Миний ах жолоочоор ажилладаг.", "Minii akh joloochoor ajilladag.", "My older brother works as a driver."),
      ex("Бид дэлгүүрт ажилладаг.", "Bid delgüürt ajilladag.", "We work in a shop."),
    ],
    quiz: quiz([
      q("q1", bi("The habitual form of “хийх” (to do) is…", "“Хийх”-ийн байнгын үйлийн хэлбэр…"), [s("хийдаг"), s("хийдэг"), s("хийдог")], 1, bi("и takes the э form: -дэг.", "и эгшигтэй тул -дэг.")),
      q("q2", bi("“I work as a doctor” is…", "“I work as a doctor” гэдэг нь…"), [s("Би эмчээр ажилладаг."), s("Би эмчтэй ажилладаг."), s("Би эмч ажилласан.")], 0),
      q("q3", bi("“Тэр зочид буудалд ажилладаг” means…", "“Тэр зочид буудалд ажилладаг” гэдэг нь…"), [bi("She is a hotel guest", "Тэр зочид буудлын зочин"), bi("She is looking for a hotel", "Тэр зочид буудал хайж байна"), bi("She works at a hotel", "Тэр зочид буудалд ажилладаг")], 2),
      q("q4", bi("Which question asks “What do you do?”", "“What do you do?” гэж аль нь асууж байна вэ?"), [s("Та хаана байна?"), s("Та юу хийдэг вэ?"), s("Та хэзээ ирсэн бэ?")], 1),
    ]),
  },
);

const atWork = lesson(
  "at-work",
  bi("At work", "Ажил дээр"),
  bi("Meetings, schedules and colleagues: working with people (-тай) and asking politely (-на уу).", "Хурал, цагийн хуваарь, хамт олон: хүнтэй хамт (-тай), эелдэг хүсэлт (-на уу)."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("With someone: -тай / -той / -тэй", "Хэнтэй хамт: -тай/-той/-тэй"),
        bi(
          "The comitative ending means “with” (and also “having”). Add it straight to the word; vowel harmony decides the shape:\n\n• а, у words → -тай: захирал → захиралтай, Бямба → Бямбатай, найз → найзтай\n• о words → -той: Болд → Болдтой, ном → номтой\n• э, и, ү, ө words → -тэй: менежер → менежертэй, үйлчлүүлэгч → үйлчлүүлэгчтэй\n\nPronouns change their stem: би → надтай (with me), чи → чамтай, та → тантай, тэр → түүнтэй, бид → бидэнтэй, тэд → тэдэнтэй.\n\n• Би Бямбатай хамт ажилладаг. (I work together with Byamba.)\n• Хурал захиралтай байна. (There is a meeting with the director.)\n• Тэр надтай уулзсан. (He met with me.)\n\nIf the person is your own (colleagues, family, friends), add the “own” ending -аа: хамт олонтойгоо (with my colleagues), найзтайгаа (with my friend). The opposite is -гүй: хүнгүй (without people).",
          "Хамтын тийн ялгал нь “хамт” гэсэн утгатай (мөн “-тай”, “эзэмшигч” гэсэн утгатай). Үгэнд шууд залгах бөгөөд эгшгийн зохицлоор сонгоно:\n\n• а, у → -тай: захиралтай, Бямбатай, найзтай\n• о → -той: Болдтой, номтой\n• э, и, ү, ө → -тэй: менежертэй, үйлчлүүлэгчтэй\n\nТөлөөний үг хувирна: надтай, чамтай, тантай, түүнтэй, бидэнтэй, тэдэнтэй.\n\n• Би Бямбатай хамт ажилладаг.\n• Хурал захиралтай байна.\n• Тэр надтай уулзсан.\n\nӨөрийн хүн бол (хамт олон, гэр бүл, найз) “-аа” нэмнэ: хамт олонтойгоо, найзтайгаа. Эсрэг нь -гүй: хүнгүй.",
        ),
      ),
      text(
        bi("Asking politely: -на уу / -нэ үү", "Эелдгээр хүсэх: -на уу/-нэ үү"),
        bi(
          "At work you often ask someone to do something for you. Add the future ending to the verb, then the question word уу / үү: this is a polite request (“would you…?”). The vowels follow harmony:\n\n• тусалах → тусална уу? (Would you help?)\n• ярих → ярина уу? (Would you speak?)\n• хэлэх → хэлнэ үү? (Would you tell me?)\n• өгөх → өгнө үү? (Would you give me?)\n• илгээх → илгээнэ үү? (Would you send?)\n\nExamples: Надад тусална уу? (Would you help me?) Дахин хэлнэ үү? (Would you say it again?) Имэйлээ илгээнэ үү? (Would you send your email?)\n\nThree levels of asking: Өгөөч (casual, friends), Өгөөрэй (warm, “please do”) and Өгнө үү (politely, with strangers, bosses and customers).",
          "Ажил дээр бусдаас ямар нэг юм хийж өгөхийг хүсэх үе олон байдаг. Үйл үгэнд ирээдүй цагийн нөхцлийг залгаад “уу/үү” гэвэл эелдэг хүсэлт болно. Эгшгийн зохицол:\n\n• тусална уу?\n• ярина уу?\n• хэлнэ үү?\n• өгнө үү?\n• илгээнэ үү?\n\nНадад тусална уу? Дахин хэлнэ үү? Имэйлээ илгээнэ үү?\n\nГурван түвшин: Өгөөч (найзуудтайгаа), Өгөөрэй (найрсаг, “гуйя”), Өгнө үү (танихгүй хүн, дарга, үйлчлүүлэгчтэй эелдэг).",
        ),
      ),
      text(
        bi("Days and hours", "Өдөр, цаг"),
        bi(
          "Days: даваа, мягмар, лхагва, пүрэв, баасан, бямба, ням (+ гараг). From … to … uses the ablative and хүртэл: Даваа гарагаас баасан гараг хүртэл (from Monday to Friday), Өглөө есөн цагаас орой зургаан цаг хүртэл (from nine in the morning until six in the evening). After a long vowel the ablative takes г: даваа → даваагаас.",
          "Гараг: даваа, мягмар, лхагва, пүрэв, баасан, бямба, ням. “...-аас ...-ийг хүртэл” гэж гарахын тийн ялгал + “хүртэл”: Даваа гарагаас баасан гараг хүртэл, Өглөө есөн цагаас орой зургаан цаг хүртэл. Урт эгшгийн дараа г нэмнэ: даваагаас.",
        ),
      ),
    ],
    vocabulary: [
      v("хурал", "khural", "meeting"),
      v("захирал", "zakhiral", "director"),
      v("менежер", "menejer", "manager"),
      v("хамт олон", "khamt olon", "colleagues, team"),
      v("үйлчлүүлэгч", "üilchlüülegch", "customer, client"),
      v("тусалах", "tusalakh", "to help"),
      v("илгээх", "ilgeekh", "to send"),
      v("дахин", "dakhin", "again"),
      v("имэйл", "imeil", "email"),
      v("хүртэл", "khürtel", "until, as far as"),
    ],
    examples: [
      ex("Би хамт олонтойгоо хамт өдрийн хоол иддэг.", "Bi khamt olontoigoo khamt ödriin khool iddeg.", "I have lunch together with my colleagues."),
      ex("Надад тусална уу?", "Nadad tusalna uu?", "Would you help me?"),
      ex("Дахин хэлнэ үү?", "Dakhin khelne üü?", "Would you say that again?"),
      ex("Бид даваа гарагаас баасан гараг хүртэл ажилладаг.", "Bid davaa garagaas baasan garag khürtel ajilladag.", "We work from Monday to Friday."),
      ex("Хурал захиралтай байна.", "Khural zakhiraltai baina.", "There is a meeting with the director."),
    ],
    quiz: quiz([
      q("q1", bi("“With the director” (захирал) is…", "“Захирал”-тай хамт гэдэг нь…"), [s("захиралтой"), s("захиралтэй"), s("захиралтай")], 2, bi("а words take -тай.", "а эгшигтэй үг -тай авна.")),
      q("q2", bi("“with me” is…", "“with me” гэдэг нь…"), [s("надтай"), s("миний"), s("намайг")], 0),
      q("q3", bi("Which request is the politest?", "Аль хүсэлт хамгийн эелдэг вэ?"), [s("Өг!"), s("Өгөөч."), s("Өгнө үү?")], 2),
      q("q4", bi("“from Monday until Friday”", "“даваа гарагаас баасан гараг хүртэл”"), [s("даваа гарагт баасан гараг"), s("даваа гарагаас баасан гараг хүртэл"), s("даваа гарагтай баасан гарагтай")], 1),
    ]),
  },
);

const studying = lesson(
  "studying",
  bi("School and university", "Сургууль, их сургууль"),
  bi("Subjects, exams and classes, and saying why you do something with -хаар.", "Хичээл, шалгалт, анги, мөн -хаар нөхцлөөр юуны тулд хийхээ хэлэх."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Studying", "Суралцах"),
        bi(
          "сургууль is a school, их сургууль (literally “big school”) a university. A pupil is сурагч, a university student оюутан. To say where you study: Би их сургуульд сурдаг (I study at a university). Subjects are called хичээл (lesson, subject): математик, түүх (history), хими, физик, биологи, газарзүй (geography), англи хэл, монгол хэл.\n\nUseful questions and answers:\n• Та ямар хичээлд дуртай вэ? (Which subject do you like?) — Би түүхэнд дуртай. (I like history.) дуртай takes the dative: түүхэнд дуртай, хөгжимд дуртай.\n• Та хэддүгээр курст сурдаг вэ? (Which year are you in?) — Би хоёрдугаар курст сурдаг. (I am in the second year.)",
          "“Сургууль” бол сургууль, “их сургууль” бол их дээд сургууль. Сурагч, оюутан гэж ялгана. Хаана сурдгаа хэлэхдээ: Би их сургуульд сурдаг. Хичээлийн нэрс: математик, түүх, хими, физик, биологи, газарзүй, англи хэл, монгол хэл.\n\nХэрэгтэй асуулт, хариулт:\n• Та ямар хичээлд дуртай вэ? — Би түүхэнд дуртай. “Дуртай” үгийн өмнө өгөх-оршихын тийн ялгал орно: түүхэнд дуртай, хөгжимд дуртай.\n• Та хэддүгээр курст сурдаг вэ? — Би хоёрдугаар курст сурдаг.",
        ),
      ),
      text(
        bi("Why? The purpose ending -хаар", "Яагаад? Зорилгын нөхцөл -хаар"),
        bi(
          "To say what you are going somewhere for, or doing something for, take the -х form of the verb and add the instrumental ending -аар / -оор / -ээр / -өөр. This gives -хаар, -хоор, -хээр, -хөөр (by vowel harmony):\n\n• сурах → сурахаар: Би монгол хэл сурахаар Монголд ирсэн. (I came to Mongolia to learn Mongolian.)\n• очих → очихоор: Бид Хөвсгөл очихоор төлөвлөж байна. (We are planning to go to Khövsgöl.)\n• үзэх → үзэхээр: Тэд кино үзэхээр явсан. (They went to see a film.)\n• өгөх → өгөхөөр: Шалгалт өгөхөөр сургууль дээр очсон. (I went to school to take an exam.)\n\nThe main verb after it is usually явах, ирэх, очих, орох (a verb of motion).\n\nExam words: шалгалт (exam), шалгалт өгөх (to take an exam), тэнцэх (to pass), даалгавар (homework), хичээл эхлэх (the class starts).",
          "Ямар зорилгоор очиж, хийж байгаагаа хэлэхдээ үйл үгийн -х хэлбэрт хэрэглүүрийн тийн ялгалын -аар/-оор/-ээр/-өөр нөхцлийг залгана. Эгшгийн зохицлоор -хаар, -хоор, -хээр, -хөөр болно:\n\n• сурахаар: Би монгол хэл сурахаар Монголд ирсэн.\n• очихоор: Бид Хөвсгөл очихоор төлөвлөж байна.\n• үзэхээр: Тэд кино үзэхээр явсан.\n• өгөхөөр: Шалгалт өгөхөөр сургууль дээр очсон.\n\nДараагийн гол үйл үг ихэвчлэн явах, ирэх, очих, орох зэрэг хөдөлгөөний үйл үг байдаг.\n\nШалгалтын үгс: шалгалт, шалгалт өгөх, тэнцэх, даалгавар, хичээл эхлэх.",
        ),
      ),
      note(
        bi(
          "In Mongolia the school year starts on 1 September (the “Knowledge Day”, Мэдлэгийн өдөр), and students often wear a deel or a school uniform for the opening ceremony.",
          "Монголд хичээлийн шинэ жил есдүгээр сарын нэгэнд эхэлдэг (Мэдлэгийн өдөр). Эхний өдөр сурагчид ихэвчлэн дүрэмт хувцастай, заримдаа дээлтэй ирдэг.",
        ),
      ),
    ],
    vocabulary: [
      v("сургууль", "surguuli", "school"),
      v("их сургууль", "ikh surguuli", "university"),
      v("сурагч", "suragch", "pupil"),
      v("хичээл", "khicheel", "lesson, subject, class"),
      v("түүх", "tüükh", "history"),
      v("шалгалт", "shalgalt", "exam"),
      v("шалгалт өгөх", "shalgalt ögökh", "to take an exam"),
      v("тэнцэх", "tentsekh", "to pass"),
      v("даалгавар", "daalgavar", "homework, assignment"),
      v("дуртай", "durtai", "fond of, liking"),
    ],
    examples: [
      ex("Би их сургуульд сурдаг.", "Bi ikh surguuld surdag.", "I study at a university."),
      ex("Би түүхэнд дуртай.", "Bi tüükhend durtai.", "I like history."),
      ex("Би монгол хэл сурахаар Монголд ирсэн.", "Bi mongol kheli surakhaar Mongold irsen.", "I came to Mongolia to learn Mongolian."),
      ex("Бид кино үзэхээр явсан.", "Bid kino üzekheer yavsan.", "We went to see a film."),
      ex("Маргааш шалгалт өгнө.", "Margaash shalgalt ögnö.", "Tomorrow I will take an exam."),
    ],
    quiz: quiz([
      q("q1", bi("“in order to learn” (сурах + purpose ending) is…", "“Сурах” + зорилгын нөхцөл…"), [s("сурахоор"), s("сурахаар"), s("сурахээр")], 1),
      q("q2", bi("“in order to watch” (үзэх + purpose ending) is…", "“Үзэх” + зорилгын нөхцөл…"), [s("үзэхээр"), s("үзэхаар"), s("үзэхоор")], 0, bi("э words take the э form.", "э эгшигтэй тул -хээр.")),
      q("q3", bi("“I like history” is…", "“I like history” гэдэг нь…"), [s("Би түүхээс дуртай."), s("Би түүхтэй дуртай."), s("Би түүхэнд дуртай.")], 2),
      q("q4", bi("What does “шалгалт өгөх” mean?", "“Шалгалт өгөх” гэдэг нь…"), [bi("to give a present", "бэлэг өгөх"), bi("to take an exam", "шалгалтад орох"), bi("to ask a question", "асуулт асуух")], 1),
    ]),
  },
);

const haveYouEver = lesson(
  "have-you-ever",
  bi("Have you ever…?", "…-ж байсан уу?"),
  bi("Talk about experience with -ж байсан.", "-ж байсан хэлбэрээр туршлага ярих."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Experience: -ж байсан", "Туршлага: -ж байсан"),
        bi(
          "To say that you have done something at least once in your life, take the -ж form of the verb and add байсан (“was”):\n\n• очих → очиж байсан: Би Хархорин очиж байсан. (I have been to Kharkhorin.)\n• унах → унаж байсан: Би тэмээ унаж байсан. (I have ridden a camel.)\n• үзэх → үзэж байсан: Би Наадам үзэж байсан. (I have seen Naadam.)\n• уух → ууж байсан: Би айраг ууж байсан. (I have drunk airag.)\n• сурах → сурч байсан: Би хоёр жил монгол хэл сурч байсан. (I studied Mongolian for two years.)\n• ажиллах → ажиллаж байсан: Тэр Дархан хотод ажиллаж байсан. (He worked in Darkhan.)\n\nCompare: Би Монголд очсон (I went to Mongolia: a plain fact about the past) and Би Монголд очиж байсан (I have been to Mongolia: it is a part of my experience).",
          "Амьдралдаа нэг ч гэсэн удаа хийж үзсэн зүйлээ хэлэхдээ үйл үгийн -ж хэлбэр + “байсан”:\n\n• очиж байсан: Би Хархорин очиж байсан.\n• унаж байсан: Би тэмээ унаж байсан.\n• үзэж байсан: Би Наадам үзэж байсан.\n• ууж байсан: Би айраг ууж байсан.\n• сурч байсан: Би хоёр жил монгол хэл сурч байсан.\n• ажиллаж байсан: Тэр Дархан хотод ажиллаж байсан.\n\nХарьцуулбал: “Би Монголд очсон” (өнгөрсөн цагийн баримт), “Би Монголд очиж байсан” (туршлага).",
        ),
      ),
      text(
        bi("Asking and answering", "Асуух, хариулах"),
        bi(
          "Ask with уу / үү: Та морь унаж байсан уу? (Have you ever ridden a horse?) Answer:\n\n• Тийм, унаж байсан. (Yes, I have.)\n• Үгүй, унаж байгаагүй. (No, I haven't.) The negative of байсан is байгаагүй.\n• Би хэзээ ч бөх үзэж байгаагүй. (I have never seen wrestling.) хэзээ ч + a negative means “never”.\n\nHow often? Хэдэн удаа? (How many times?) — Нэг удаа (once), хоёр удаа (twice), хэд хэдэн удаа (several times). Анх удаа means “for the first time”: Би анх удаа Монголд ирж байна (I'm in Mongolia for the first time).",
          "Асуухдаа уу/үү: Та морь унаж байсан уу? Хариулахдаа:\n\n• Тийм, унаж байсан.\n• Үгүй, унаж байгаагүй. (“байсан”-ы үгүйсгэл нь “байгаагүй”.)\n• Би хэзээ ч бөх үзэж байгаагүй. “Хэзээ ч” + үгүйсгэл = “хэзээ ч ...-гүй”.\n\nХэдэн удаа? — Нэг удаа, хоёр удаа, хэд хэдэн удаа. “Анх удаа” гэдэг нь “эхний удаа”: Би анх удаа Монголд ирж байна.",
        ),
      ),
      note(
        bi(
          "-ж байсан is also used for “I used to / I was doing”: Би өмнө нь тэнд ажиллаж байсан (I used to work there). The sentence tells you which meaning is intended.",
          "“-ж байсан” нь “өмнө нь ...-ж байсан” гэсэн утгатай ч хэрэглэгдэнэ: Би өмнө нь тэнд ажиллаж байсан. Өгүүлбэрээс аль утга нь ойлгогдоно.",
        ),
      ),
    ],
    vocabulary: [
      v("очиж байсан", "ochij baisan", "have been (to)"),
      v("унаж байсан", "unaj baisan", "have ridden"),
      v("үзэж байсан", "üzej baisan", "have seen"),
      v("ууж байсан", "uuj baisan", "have drunk"),
      v("хэзээ ч", "khezee ch", "never (with a negative), ever"),
      v("байгаагүй", "baigaagüi", "hadn't, haven't (negative of байсан)"),
      v("нэг удаа", "neg udaa", "once"),
      v("хэд хэдэн удаа", "khed khed udaa", "several times"),
      v("анх удаа", "ankh udaa", "for the first time"),
      v("өмнө нь", "ömnö ni", "before, earlier"),
    ],
    examples: [
      ex("Та морь унаж байсан уу?", "Ta mori unaj baisan uu?", "Have you ever ridden a horse?"),
      ex("Тийм, хоёр удаа унаж байсан.", "Tiim, khoyor udaa unaj baisan.", "Yes, I have, twice."),
      ex("Үгүй, би хэзээ ч тэмээ унаж байгаагүй.", "Ügüi, bi khezee ch temee unaj baigaagüi.", "No, I have never ridden a camel."),
      ex("Би Хархорин очиж байсан.", "Bi Kharkhorin ochij baisan.", "I have been to Kharkhorin."),
      ex("Би анх удаа Монголд ирж байна.", "Bi ankh udaa Mongold irj baina.", "I'm in Mongolia for the first time."),
    ],
    quiz: quiz([
      q("q1", bi("“I have ridden a camel” is…", "“I have ridden a camel” гэдэг нь…"), [s("Би тэмээ унаж байсан."), s("Би тэмээ унана."), s("Би тэмээ унахгүй.")], 0),
      q("q2", bi("The negative of “байсан” in this pattern is…", "Энэ хэлбэрийн “байсан”-ы үгүйсгэл…"), [s("байхгүй"), s("байсангүй"), s("байгаагүй")], 2),
      q("q3", bi("“I have never seen Naadam” is…", "“I have never seen Naadam” гэдэг нь…"), [s("Би Наадам үзэж байсан."), s("Би хэзээ ч Наадам үзэж байгаагүй."), s("Би Наадам үзэх гэж байна.")], 1),
      q("q4", bi("“Хэдэн удаа?” asks…", "“Хэдэн удаа?” гэж…"), [bi("when?", "хэзээ гэж асууж байна"), bi("where?", "хаана гэж асууж байна"), bi("how many times?", "хэдэн удаа гэж асууж байна")], 2),
    ]),
  },
);

const interview = lesson(
  "conversation-a-job-interview",
  bi("Conversation: a short interview", "Яриа: товч ярилцлага"),
  bi("Introduce your work and studies.", "Ажил, сургуулиа танилцуулах."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Менежер: Сайн байна уу? Тавтай морил. Өөрийгөө танилцуулна уу?\nЭмма: Сайн байна уу? Намайг Эмма гэдэг. Би Англиас ирсэн. Монгол хэл сурахаар Улаанбаатарт ирсэн.\nМенежер: Та юу хийдэг вэ?\nЭмма: Би оюутан. Одоо монгол хэлний хичээлд сурдаг. Өмнө нь Лондонд хоёр жил жуулчны хөтөчөөр ажиллаж байсан.\nМенежер: Та Монголын хөдөө очиж байсан уу?\nЭмма: Тийм, гурван удаа очиж байсан. Өнгөрсөн зун найзуудтайгаа Хөвсгөл явсан.\nМенежер: Сайн байна. Та долоо хоногт хэдэн өдөр ажиллаж чадах вэ?\nЭмма: Даваагаас баасан гараг хүртэл ажиллаж чадна. Бямба гарагт ч ажиллаж чадна.\nМенежер: Баярлалаа. Бид тантай маргааш холбогдоно.\nЭмма: Баярлалаа. Сайн байгаарай!",
          "Менежер: Сайн байна уу? Тавтай морил. Өөрийгөө танилцуулна уу?\nЭмма: Сайн байна уу? Намайг Эмма гэдэг. Би Англиас ирсэн. Монгол хэл сурахаар Улаанбаатарт ирсэн.\nМенежер: Та юу хийдэг вэ?\nЭмма: Би оюутан. Одоо монгол хэлний хичээлд сурдаг. Өмнө нь Лондонд хоёр жил жуулчны хөтөчөөр ажиллаж байсан.\nМенежер: Та Монголын хөдөө очиж байсан уу?\nЭмма: Тийм, гурван удаа очиж байсан. Өнгөрсөн зун найзуудтайгаа Хөвсгөл явсан.\nМенежер: Сайн байна. Та долоо хоногт хэдэн өдөр ажиллаж чадах вэ?\nЭмма: Даваагаас баасан гараг хүртэл ажиллаж чадна. Бямба гарагт ч ажиллаж чадна.\nМенежер: Баярлалаа. Бид тантай маргааш холбогдоно.\nЭмма: Баярлалаа. Сайн байгаарай!",
        ),
      ),
      text(
        bi("What to notice", "Анхаарах зүйл"),
        bi(
          "• Намайг Эмма гэдэг. (My name is Emma, literally “they call me Emma”) is the usual way to give your name.\n• Англиас ирсэн: the ablative -аас shows where you come from.\n• сурахаар ирсэн: purpose (-хаар) with a verb of motion.\n• хөтөчөөр ажиллаж байсан: “worked as a guide” (-аар) + experience (-ж байсан).\n• найзуудтайгаа: “with my friends” (-тай + own ending -аа).\n• Бид тантай холбогдоно (We will contact you): тантай is the polite “with you”.\n• Сайн байгаарай! (Take care, goodbye) is a warm polite goodbye; the person who stays says it to the one who leaves.",
          "• “Намайг Эмма гэдэг” гэж нэрээ хэлдэг.\n• “Англиас ирсэн”: гарахын тийн ялгал нь хаанаас ирснийг заана.\n• “Сурахаар ирсэн”: зорилгын -хаар.\n• “Хөтөчөөр ажиллаж байсан”: -аар + туршлага (-ж байсан).\n• “Найзуудтайгаа”: -тай + өөрийн -аа.\n• “Бид тантай холбогдоно”: “тантай” бол эелдэг “та”-тай.\n• “Сайн байгаарай!” гэж үлдэж буй хүн явж буй хүнд хэлдэг.",
        ),
      ),
      note(
        bi(
          "Practice: write your own short introduction with five sentences: your name, where you come from, what you do, one thing you have done before (-ж байсан) and why you are in Mongolia (-хаар).",
          "Дасгал: таван өгүүлбэртэй өөрийн танилцуулга бичээрэй: нэр, хаанаас ирсэн, юу хийдэг, өмнө нь хийж байсан нэг зүйл (-ж байсан), яагаад Монголд байгаа (-хаар).",
        ),
      ),
    ],
    vocabulary: [
      v("өөрийгөө танилцуулах", "öörijgöö taniltsuulakh", "to introduce oneself"),
      v("Намайг … гэдэг.", "Namaig … gedeg.", "My name is …"),
      v("жуулчин", "juulchin", "tourist"),
      v("хөтөч", "khötöch", "guide"),
      v("хөдөө", "khödöö", "the countryside"),
      v("долоо хоног", "doloo khonog", "week"),
      v("холбогдох", "kholbogdokh", "to get in touch"),
      v("Сайн байгаарай!", "Sain baigaarai!", "Take care! Goodbye (said by the one who stays)"),
    ],
    examples: [
      ex("Намайг Эмма гэдэг.", "Namaig Emma gedeg.", "My name is Emma."),
      ex("Би Англиас ирсэн.", "Bi Angliaas irsen.", "I come from England."),
      ex("Би жуулчны хөтөчөөр ажиллаж байсан.", "Bi juulchny khötöchöör ajillaj baisan.", "I used to work as a tourist guide."),
      ex("Бид тантай маргааш холбогдоно.", "Bid tantai margaash kholbogdono.", "We will get in touch with you tomorrow."),
    ],
    quiz: quiz([
      q("q1", bi("Why did Эмма come to Ulaanbaatar?", "Эмма яагаад Улаанбаатарт ирсэн бэ?"), [bi("To learn Mongolian", "Монгол хэл сурахаар"), bi("To see Naadam", "Наадам үзэхээр"), bi("To visit a doctor", "Эмчид үзүүлэхээр")], 0),
      q("q2", bi("What did Эмма do in London?", "Эмма Лондонд юу хийж байсан бэ?"), [bi("She was a driver", "Жолоочоор ажиллаж байсан"), bi("She was a tourist guide", "Жуулчны хөтөчөөр ажиллаж байсан"), bi("She studied history", "Түүх сурч байсан")], 1),
      q("q3", bi("Which days can she work?", "Тэр хэдэн гарагт ажиллаж чадах вэ?"), [bi("Only at the weekend", "Зөвхөн амралтын өдөр"), bi("Only on Sunday", "Зөвхөн ням гарагт"), bi("Monday to Friday, and also Saturday", "Даваагаас баасан хүртэл, бямба гарагт ч")], 2),
      q("q4", bi("“Намайг Эмма гэдэг” means…", "“Намайг Эмма гэдэг” гэдэг нь…"), [bi("My name is Emma", "Миний нэр Эмма"), bi("I know Emma", "Би Эммаг мэднэ"), bi("Emma is my friend", "Эмма миний найз")], 0),
    ]),
  },
);

/* ───────────── Module 8: Celebrations ───────────── */

const tsagaanSar = lesson(
  "tsagaan-sar",
  bi("Tsagaan Sar, the Lunar New Year", "Цагаан сар"),
  bi("Greetings, the zolgokh greeting and the feast.", "Золгох ёс, мэндчилгээ, идээ ундаа."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("The White Moon", "Цагаан сар"),
        bi(
          "Цагаан сар (literally “White Month”) is the Mongolian lunar new year and the most important family holiday. It falls in late January or February, on a date set by the lunar calendar. The last day of the old year is Битүүн (Bituun): families gather, clean the house and eat a big dinner. On the first morning, шинийн нэг (the first day of the new year), people dress in their best deel and visit elders. The next days, шинийн хоёр, шинийн гурав, are for visiting relatives and friends.\n\nThe table is laid with ул боов (a stack of biscuits, always an odd number of layers), бууз (steamed dumplings), цагаан идээ (“white foods”, dairy products), a sheep's back (ууц) and sweets.",
          "Цагаан сар бол монголчуудын хамгийн чухал айлын баяр бөгөөд сарны тооллоор нэгдүгээр сар, өвлийн сүүлчээр, ихэвчлэн нэгдүгээр сарын сүүл, хоёрдугаар сард тохионо. Өнгөрч буй жилийн сүүлчийн өдөр нь Битүүн: айл гэр цэвэрлэж, бүгдээрээ цуглаж, дайллага хийдэг. Шинийн нэгний өглөө хамгийн сайхан дээлээ өмсөж, ахмад хүмүүстээ золгодог. Шинийн хоёр, шинийн гурав нь төрөл садан, найз нөхөдтэйгээ золгох өдрүүд.\n\nӨргөсөн ширээн дээр ул боов (сондгой давхарлан), бууз, цагаан идээ, хонины ууц, чихэр байдаг.",
        ),
      ),
      text(
        bi("Zolgokh and the greeting", "Золгох ёс ба мэндчилгээ"),
        bi(
          "золгох is the greeting ritual. The younger person places their forearms under the elder's arms, palms up; the elder rests their hands on top, and they greet each other. Often a blue silk scarf, хадаг, is offered. The words are:\n\n• Амар байна уу? (Are you at peace? / Are you well?): the traditional greeting.\n• Сайхан шинэлж байна уу? (Are you celebrating the new year well?)\n\nThe elder answers with the same: Амар байна. Сайхан шинэлж байна уу? You can also say Цагаан сарын мэнд хүргэе! (Happy Tsagaan Sar!).\n\nPurpose with -хаар is very natural here: Би өвөө эмээдээ золгохоор явсан. (I went to greet my grandfather and grandmother.) Note the own-ending: өвөөдөө, эмээдээ (“to my own…”).\n\nAt the table, guests are offered food again and again; take a little of everything, and eat the бууз with your hands.",
          "Золгох бол мэндчилэх ёс. Залуу хүн ахмад хүний гар доор өөрийн гараа алгаа дээш харуулан тавьж, ахмад нь гарыг нь дээрээс нь дарж, мэндэлдэг. Ихэнхдээ цэнхэр хадаг барьдаг. Мэндчилгээний үг:\n\n• Амар байна уу? — уламжлалт мэнд.\n• Сайхан шинэлж байна уу?\n\nАхмад хүн мөн ингэж хариулна: Амар байна. Сайхан шинэлж байна уу? Мөн: Цагаан сарын мэнд хүргэе!\n\nЭнд -хаар нөхцөл их зохистой: Би өвөө эмээдээ золгохоор явсан. Өөрийн хамаатуулах нөхцөл: өвөөдөө, эмээдээ.\n\nШирээн дээр зочдод идээ ундаа дахин дахин санал болгоно; бага багаар бүгдээс амсаж, буузыг гараараа идээрэй.",
        ),
      ),
      note(
        bi(
          "Tsagaan Sar is a time for giving as well as receiving: younger people receive small gifts or money from elders after the greeting. If you are invited, bring sweets, fruit or a bottle of something, and wear neat clothes.",
          "Цагаан сар бол өгч, авах баяр: золгосны дараа ахмад хүмүүс залууст бага зэрэг бэлэг, мөнгө өгдөг. Урилгаар очвол чихэр, жимс, ундаа аваад, цэвэрхэн хувцаслаарай.",
        ),
      ),
    ],
    vocabulary: [
      v("Цагаан сар", "Tsagaan sar", "Tsagaan Sar, the Lunar New Year"),
      v("Битүүн", "Bitüün", "the last night of the old year"),
      v("золгох", "zolgokh", "to greet (in the traditional way)"),
      v("хадаг", "khadag", "ceremonial silk scarf"),
      v("бууз", "buuz", "steamed meat dumpling"),
      v("ул боов", "ul boov", "stacked festive biscuits"),
      v("цагаан идээ", "tsagaan idee", "dairy foods"),
      v("шинэлэх", "shinelekh", "to celebrate the new year"),
      v("ахмад", "akhmad", "elder, senior"),
      v("Амар байна уу?", "Amar baina uu?", "Are you well? (traditional greeting)"),
    ],
    examples: [
      ex("Амар байна уу? Сайхан шинэлж байна уу?", "Amar baina uu? Saikhan shinelj baina uu?", "Are you well? Are you celebrating the new year well?"),
      ex("Цагаан сарын мэнд хүргэе!", "Tsagaan sarym mend khürgeye!", "Happy Tsagaan Sar!"),
      ex("Би өвөө эмээдээ золгохоор явсан.", "Bi övöö emeedee zolgokhoor yavsan.", "I went to greet my grandparents."),
      ex("Бууз их амттай байна.", "Buuz ikh amttai baina.", "The buuz are very tasty."),
    ],
    quiz: quiz([
      q("q1", bi("The traditional greeting at Tsagaan Sar is…", "Цагаан сарын уламжлалт мэнд…"), [s("Амар байна уу?"), s("Өдрийн мэнд!"), s("Баяртай!")], 0),
      q("q2", bi("“Сайхан шинэлж байна уу?” asks…", "“Сайхан шинэлж байна уу?” гэж…"), [bi("Are you celebrating the new year well?", "Шинэ жилээ сайхан тэмдэглэж байна уу гэж асууж байна"), bi("Are you hungry?", "Өлсөж байна уу гэж асууж байна"), bi("Are you ill?", "Өвдөж байна уу гэж асууж байна")], 0),
      q("q3", bi("What is Битүүн?", "Битүүн гэж юу вэ?"), [bi("The first morning of the new year", "Шинийн нэгний өглөө"), bi("A kind of dumpling", "Бууз шиг идээ"), bi("The last night of the old year", "Өнгөрч буй жилийн сүүлчийн өдөр, шөнө")], 2),
      q("q4", bi("“золгох” means…", "“Золгох” гэдэг нь…"), [bi("to cook dumplings", "бууз чанах"), bi("to greet in the traditional way", "уламжлалт ёсоор мэндлэх"), bi("to give a present", "бэлэг өгөх")], 1),
    ]),
  },
);

const naadam = lesson(
  "naadam",
  bi("Naadam", "Наадам"),
  bi("Wrestling, horse racing and archery.", "Бөх, морин уралдаан, сур харваа."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("The three manly games", "Эрийн гурван наадам"),
        bi(
          "Наадам is Mongolia's national festival, held every July (the main days are around 11–13 July). Its core is the эрийн гурван наадам, “the three manly games”:\n\n• бөх (барилдах): wrestling. There is no weight class and no time limit; a wrestler loses if his knee, elbow or any body part except the feet touches the ground. The winners receive titles such as начин, харцага, заан, арслан and аварга (champion).\n• морин уралдаан: horse racing across the steppe, ridden by children aged about five to twelve (унаач хүүхэд). The first five horses are praised in song; the winner is the түрүү.\n• сур харваа: archery, shot with a traditional bow at a row of small leather targets. Women also compete in archery today.\n\nPeople watch in a deel, eat хуушуур (fried meat pancakes) and drink airag, and cheer with Уухай! (Hurrah!).",
          "Наадам бол Монголын үндэсний их баяр, жил бүрийн долдугаар сард (гол өдрүүд долдугаар сарын 11–13 орчим) болдог. Үндсэн нь эрийн гурван наадам:\n\n• бөх (барилдах): жингийн ангилал, цагийн хязгааргүй. Өвдөг, тохой зэрэг хөлөөс бусад бие газарт хүрвэл ялагдана. Ялсан бөх начин, харцага, заан, арслан, аварга цол хүртдэг.\n• морин уралдаан: тал нутгаар таван настайгаас арван хоёр настай хүүхэд (унаач хүүхэд) уралддаг. Эхний таван морийг магтаж дууддаг; түрүүлсэн морь нь “түрүү”.\n• сур харваа: уламжлалт нумаар жижиг савхин байг онох. Одоо эмэгтэйчүүд ч харвадаг.\n\nХүмүүс дээлээ өмсөж, хуушуур идэж, айраг уугаад, “Уухай!” гэж хашгирдаг.",
        ),
      ),
      text(
        bi("Talking about Naadam", "Наадмын тухай ярих"),
        bi(
          "• Та Наадам үзэж байсан уу? (Have you ever seen Naadam?) — Тийм, үзэж байсан. (Yes.) -ж байсан from Module 7.\n• Би найзуудтайгаа Наадам үзэхээр явсан. (I went to watch Naadam with my friends.) -тай and -хаар.\n• Хэрвээ Наадамд очвол, бөхийн барилдаан үзээрэй. (If you go to Naadam, watch the wrestling.)\n• Хэн түрүүлсэн бэ? (Who won?) — Бат түрүүлсэн. (Bat won.)\n\nGreetings: Наадмын мэнд хүргэе! (Happy Naadam!) and Наадмаа сайхан өнгөрүүлээрэй! (Have a good Naadam! — literally “spend your Naadam well”).",
          "• Та Наадам үзэж байсан уу? — Тийм, үзэж байсан. (7-р бүлгийн -ж байсан.)\n• Би найзуудтайгаа Наадам үзэхээр явсан. (-тай ба -хаар.)\n• Хэрвээ Наадамд очвол, бөхийн барилдаан үзээрэй. (-вал.)\n• Хэн түрүүлсэн бэ? — Бат түрүүлсэн.\n\nМэндчилгээ: Наадмын мэнд хүргэе! Наадмаа сайхан өнгөрүүлээрэй!",
        ),
      ),
      note(
        bi(
          "The word Наадам means “games” or “play” and is used for many festivals. The big national one is called Улсын Наадам; many provinces and districts hold smaller Naadams in summer.",
          "“Наадам” гэдэг нь “наадах, тоглох” гэсэн утгатай, олон баярт хэрэглэгдэнэ. Том нь Улсын Наадам; аймаг, сум бүр зун жижиг наадам хийдэг.",
        ),
      ),
    ],
    vocabulary: [
      v("Наадам", "Naadam", "Naadam festival, games"),
      v("бөх", "bökh", "wrestling; wrestler"),
      v("барилдах", "barildakh", "to wrestle"),
      v("морин уралдаан", "morin uraldaan", "horse racing"),
      v("уралдах", "uraldakh", "to race"),
      v("сур харваа", "sur kharvaa", "archery"),
      v("харвах", "kharvakh", "to shoot (an arrow)"),
      v("түрүүлэх", "türüülekh", "to win, to take first place"),
      v("аварга", "avarga", "champion (wrestling title)"),
      v("хуушуур", "khuushuur", "fried meat pancake"),
      v("Уухай!", "Uukhai!", "Hurrah! (cheer)"),
    ],
    examples: [
      ex("Та Наадам үзэж байсан уу?", "Ta Naadam üzej baisan uu?", "Have you ever seen Naadam?"),
      ex("Бид найзуудтайгаа бөх үзэхээр явсан.", "Bid naizuudtaigaa bökh üzekheer yavsan.", "We went to watch the wrestling with our friends."),
      ex("Хэн түрүүлсэн бэ?", "Khen türüülsen be?", "Who won?"),
      ex("Наадмаа сайхан өнгөрүүлээрэй!", "Naadmaa saikhan öngörüüleerei!", "Have a good Naadam!"),
    ],
    quiz: quiz([
      q("q1", bi("Which of these is NOT one of the three manly games?", "Эрийн гурван наадамд аль нь ОРООГҮЙ вэ?"), [s("бөх"), s("морин уралдаан"), s("хөл бөмбөг")], 2),
      q("q2", bi("“сур харваа” is…", "“Сур харваа” гэдэг нь…"), [bi("archery", "нум харвах наадам"), bi("horse racing", "морин уралдаан"), bi("wrestling", "бөх")], 0),
      q("q3", bi("“Хэн түрүүлсэн бэ?” asks…", "“Хэн түрүүлсэн бэ?” гэж…"), [bi("Who is the wrestler?", "Хэн бөх вэ гэж асууж байна"), bi("Who won?", "Хэн ялсан бэ гэж асууж байна"), bi("Who is coming?", "Хэн ирэх вэ гэж асууж байна")], 1),
      q("q4", bi("“Уухай!” is…", "“Уухай!” гэдэг нь…"), [bi("a cheer", "хашгирч дэмжих дуу"), bi("a question", "асуулт"), bi("a goodbye", "баяртай гэх үг")], 0),
    ]),
  },
);

const birthdays = lesson(
  "birthdays-and-wishes",
  bi("Birthdays and good wishes", "Төрсөн өдөр, ерөөл"),
  bi("Congratulate and wish someone well.", "Баяр хүргэж, сайн сайхныг ерөөх."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Age and dates", "Нас, огноо"),
        bi(
          "Төрсөн өдөр is a birthday. Ask a friend's age: Чи хэдэн настай вэ? (How old are you?) and answer with a number + настай: Би хорин таван настай. (I am 25.)\n\nMonths are formed with an ordinal: нэгдүгээр сар (January), хоёрдугаар сар (February), гуравдугаар сар, дөрөвдүгээр сар, тавдугаар сар, зургаадугаар сар, долоодугаар сар, наймдугаар сар, есдүгээр сар, аравдугаар сар, арваннэгдүгээр сар, арванхоёрдугаар сар. The ending is -дугаар after a back-vowel number and -дүгээр after a front-vowel number (нэгдүгээр, дөрөвдүгээр, есдүгээр; but хоёрдугаар, гуравдугаар, тавдугаар).\n\nTo give a birthday: Миний төрсөн өдөр тавдугаар сарын арван тавны өдөр. (My birthday is on the fifteenth of May.)",
          "Төрсөн өдөр гэдэг нь birthday. Найзаасаа насыг асуухдаа: Чи хэдэн настай вэ? Хариулахдаа тоо + настай: Би хорин таван настай.\n\nСарыг дугаарлан нэрлэнэ: нэгдүгээр сар, хоёрдугаар сар, гуравдугаар сар, дөрөвдүгээр сар, тавдугаар сар, зургаадугаар сар, долоодугаар сар, наймдугаар сар, есдүгээр сар, аравдугаар сар, арваннэгдүгээр сар, арванхоёрдугаар сар. Нөхцөл нь эгшгийн зохицлоор: нэг, дөрөв, ес гэсэн тоонд -дүгээр (нэгдүгээр, дөрөвдүгээр, есдүгээр), хоёр, гурав, тав гэсэн тоонд -дугаар (хоёрдугаар, гуравдугаар, тавдугаар).\n\nТөрсөн өдрөө хэлэхдээ: Миний төрсөн өдөр тавдугаар сарын арван тавны өдөр.",
        ),
      ),
      text(
        bi("Congratulations and wishes", "Баяр хүргэх, ерөөл"),
        bi(
          "The basic congratulation: Төрсөн өдрийн мэнд хүргэе! or Төрсөн өдрийн баяр хүргэе! (Happy birthday!). Mongolians then add a wish (ерөөл) with the polite request ending -аарай / -ээрэй / -оорой / -өөрэй:\n\n• Олон жил наслаарай! (May you live many years!)\n• Эрүүл энх байгаарай! (Be healthy and well!)\n• Аз жаргалтай байгаарай! (Be happy and lucky!)\n• Бүх зүйл сайхан болоорой! (May everything go well!)\n• Сайхан амьдраарай! (Live well!)\n\nThe reply is simple: Баярлалаа! (Thank you!) A birthday is celebrated with a cake (бялуу), a family meal and gifts (бэлэг). Raise a glass: Эрүүл мэндийн төлөө! (To your health!)",
          "Үндсэн баяр хүргэх үг: Төрсөн өдрийн мэнд хүргэе! эсвэл Төрсөн өдрийн баяр хүргэе! Дараа нь -аарай/-ээрэй/-оорой/-өөрэй нөхцөлтэй ерөөл хэлнэ:\n\n• Олон жил наслаарай!\n• Эрүүл энх байгаарай!\n• Аз жаргалтай байгаарай!\n• Бүх зүйл сайхан болоорой!\n• Сайхан амьдраарай!\n\nХариу нь энгийн: Баярлалаа! Төрсөн өдрөөр бялуу, бэлэг, гэр бүлийн хоол бэлддэг. Аягаа өргөхдөө: Эрүүл мэндийн төлөө!",
        ),
      ),
    ],
    vocabulary: [
      v("төрсөн өдөр", "törsön ödör", "birthday"),
      v("нас", "nas", "age"),
      v("настай", "nastai", "years old"),
      v("бялуу", "byaluu", "cake"),
      v("бэлэг", "beleg", "gift"),
      v("баяр хүргэе", "bayar khürgeye", "congratulations"),
      v("ерөөл", "yeröölö", "blessing, good wish"),
      v("Олон жил наслаарай!", "Olon jil naslaarai!", "May you live many years!"),
      v("Эрүүл энх байгаарай!", "Erüül enkh baigaarai!", "Be healthy and well!"),
      v("Аз жаргалтай байгаарай!", "Az jargaltai baigaarai!", "Be happy and lucky!"),
    ],
    examples: [
      ex("Чи хэдэн настай вэ?", "Chi kheden nastai ve?", "How old are you?"),
      ex("Би хорин таван настай.", "Bi khorin tavan nastai.", "I am twenty-five."),
      ex("Миний төрсөн өдөр тавдугаар сарын арван тавны өдөр.", "Minii törsön ödör tavdugaar saryn arvan tavny ödör.", "My birthday is on the fifteenth of May."),
      ex("Төрсөн өдрийн мэнд хүргэе! Олон жил наслаарай!", "Törsön ödriin mend khürgeye! Olon jil naslaarai!", "Happy birthday! May you live many years!"),
    ],
    quiz: quiz([
      q("q1", bi("“How old are you?”", "“How old are you?”"), [s("Чи хэдэн цагтай вэ?"), s("Чи хэдэн сартай вэ?"), s("Чи хэдэн настай вэ?")], 2),
      q("q2", bi("“May you live many years!” is…", "“May you live many years!” гэдэг нь…"), [s("Олон жил наслаарай!"), s("Олон жил наслахгүй!"), s("Олон жил наслаа.")], 0),
      q("q3", bi("“March” is…", "“March” гэдэг нь…"), [s("хоёрдугаар сар"), s("гуравдугаар сар"), s("дөрөвдүгээр сар")], 1),
      q("q4", bi("Which ending fits “тав” (five) in “тав…сар”?", "“Тав” + … + “сар”: аль нөхцөл?"), [s("-дүгээр"), s("-дээр"), s("-дугаар")], 2),
    ]),
  },
);

const invitations = lesson(
  "invitations",
  bi("Invitations", "Урилга"),
  bi("Invite, accept and decline, and say “if” with the conditional -вал.", "Урих, зөвшөөрөх, татгалзах, мөн -вал нөхцлөөр “хэрвээ” гэж хэлэх."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Inviting, accepting, declining", "Урих, зөвшөөрөх, татгалзах"),
        bi(
          "To invite: use a polite request or урих (to invite):\n\n• Бямба гарагт манайд зочилж ирээрэй. (Come and visit us on Saturday.)\n• Танайд очиж болох уу? (May I visit you?) манайд means “at our place” and танайд “at your place”.\n• Бид таныг төрсөн өдөрт урьж байна. (We invite you to the birthday.)\n• Манайд ирнэ үү? (Would you come to our place?)\n\nTo accept: Урьсанд баярлалаа, заавал очно. (Thank you for the invitation, I'll certainly come.)\nTo decline politely: Уучлаарай, би очиж чадахгүй юм байна. (Sorry, I can't come.) Баярлалаа, дараа очъё. (Thanks, another time.)",
          "Урихдаа эелдэг хүсэлт эсвэл “урих” үйл үг хэрэглэнэ:\n\n• Бямба гарагт манайд зочилж ирээрэй.\n• Танайд очиж болох уу? (манайд, танайд, тэдэнд.)\n• Бид таныг төрсөн өдөрт урьж байна.\n• Манайд ирнэ үү?\n\nЗөвшөөрөхдөө: Урьсанд баярлалаа, заавал очно.\nЭелдгээр татгалзахдаа: Уучлаарай, би очиж чадахгүй юм байна. Баярлалаа, дараа очъё.",
        ),
      ),
      text(
        bi("If…: the conditional -вал / -вол / -вэл / -вөл", "Хэрвээ…: нөхцөл -вал/-вол/-вэл/-вөл"),
        bi(
          "To say “if” or “when”, add -вал, -вол, -вэл or -вөл to the verb stem (vowel harmony), often with хэрвээ or хэрэв (if) at the start. After a stem ending in в the ending becomes -бал, -бол, -бэл, -бөл (it avoids a double в):\n\n• а words → -вал: байх → байвал, сурах → сурвал\n• о words → -вол: очих → очвол, орох → орвол\n• э, и, ү words → -вэл: ирэх → ирвэл, хийх → хийвэл, үзэх → үзвэл, идэх → идвэл\n• ө words → -вөл: өгөх → өгвөл\n• after в: явах → явбал, авах → авбал\n• after a long vowel: уух → уувал\n\nХэрвээ завтай байвал манайд ирээрэй. (If you are free, come to our place.)\nХэрэв бороо орвол бид гэртээ байна. (If it rains, we'll stay at home.)\n\nNegative: the -х form + гүй бол: Ирж чадахгүй бол мэдэгдээрэй. (If you can't come, let me know.)",
          "“Хэрвээ, хэрэв” гэх утгаар үйл үгийн язгуурт -вал/-вол/-вэл/-вөл залгана. Ихэнхдээ өгүүлбэрийн эхэнд “хэрвээ”, “хэрэв” гэж нэмнэ. В үсгээр төгссөн язгуурт -бал/-бол/-бэл/-бөл болно:\n\n• а → -вал: байвал, сурвал\n• о → -вол: очвол, орвол\n• э, и, ү → -вэл: ирвэл, хийвэл, үзвэл, идвэл\n• ө → -вөл: өгвөл\n• в-ийн дараа: явбал, авбал\n• урт эгшгийн дараа: уувал\n\nХэрвээ завтай байвал манайд ирээрэй.\nХэрэв бороо орвол бид гэртээ байна.\n\nҮгүйсгэл: -х хэлбэр + гүй бол: Ирж чадахгүй бол мэдэгдээрэй.",
        ),
      ),
      note(
        bi(
          "In Mongolia a spoken invitation is often more important than a written one. If someone says Манайд заавал ирээрэй (Do come to our place), they mean it, and it is polite to name a day: Ямар өдөр тохиромжтой вэ? (Which day suits you?)",
          "Монголд амаар урих нь бичгээр урихаас илүү чухал байдаг. “Манайд заавал ирээрэй” гэвэл үнэхээр хүлээж байна гэсэн үг; хариуд нь “Ямар өдөр тохиромжтой вэ?” гэж асуух нь эелдэг.",
        ),
      ),
    ],
    vocabulary: [
      v("урих", "urikh", "to invite"),
      v("урилга", "urilga", "invitation"),
      v("зочлох", "zochlokh", "to visit as a guest"),
      v("манайд", "manaid", "at our place"),
      v("танайд", "tanaid", "at your place"),
      v("заавал", "zaaval", "definitely, without fail"),
      v("хэрвээ", "khervee", "if"),
      v("мэдэгдэх", "medegdekh", "to let know, inform"),
      v("тохиромжтой", "tokhiromjtoi", "suitable, convenient"),
      v("дараа очъё", "daraa ochyo", "another time (let's go later)"),
    ],
    examples: [
      ex("Бямба гарагт манайд зочилж ирээрэй.", "Byamba garagt manaid zochilj ireerei.", "Come and visit us on Saturday."),
      ex("Хэрвээ завтай байвал ирээрэй.", "Khervee zavtai baival ireerei.", "If you are free, come."),
      ex("Хэрэв бороо орвол бид гэртээ байна.", "Kherev boroo orvol bid gertee baina.", "If it rains we'll stay at home."),
      ex("Ирж чадахгүй бол мэдэгдээрэй.", "Irj chadakhgüi bol medegdeerei.", "If you can't come, let me know."),
      ex("Уучлаарай, би очиж чадахгүй юм байна.", "Uuchlaarai, bi ochij chadakhgüi yum baina.", "Sorry, I can't come."),
    ],
    quiz: quiz([
      q("q1", bi("“if it rains” (орох + conditional) is…", "“Бороо орох” + нөхцөл…"), [s("орвал"), s("орвол"), s("орвэл")], 1, bi("о words take -вол.", "о эгшигтэй тул -вол.")),
      q("q2", bi("“If you come” (ирэх + conditional) is…", "“Ирэх” + нөхцөл…"), [s("ирвэл"), s("ирвал"), s("ирвол")], 0),
      q("q3", bi("“If (you) go” — the verb ends in в: явах…", "“Явах” + нөхцөл (в-ээр төгссөн)…"), [s("яввал"), s("явбал"), s("яввэл")], 1),
      q("q4", bi("“If you can't come” is…", "“If you can't come” гэдэг нь…"), [s("Ирж чадвал"), s("Ирж чадахгүй бол"), s("Ирж чадсан")], 1),
    ]),
  },
);

const atCelebration = lesson(
  "conversation-at-a-celebration",
  bi("Conversation: at a celebration", "Яриа: баярын үеэр"),
  bi("Join a family celebration.", "Айлын баярт оролцох."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Dialogue: Tsagaan Sar at a friend's family", "Харилцан яриа: найзынд Цагаан сараар"),
        bi(
          "Эмма: Амар байна уу? Цагаан сарын мэнд хүргэе!\nЭмээ: Амар байна. Сайхан шинэлж байна уу? Ороорой, ороорой, миний хүү. (She greets Emma in the traditional way.)\nЭмма: Баярлалаа. Сайхан шинэлж байна. Энэ бол жижиг бэлэг.\nЭмээ: Баярлалаа, ямар сайхан бэ! Суугаарай. Бууз, цай аваарай.\nЭмма: Баярлалаа. Бууз маш амттай байна. Хэрвээ боломжтой бол жорыг нь надад хэлж өгнө үү?\nЭмээ: Заавал хэлж өгье. Чи Монголд хэр удаан байх вэ?\nЭмма: Хоёр сар байна. Монгол хэл сурахаар ирсэн.\nЭмээ: Сайн байна. Хэрвээ хөдөө очвол, манай хөдөөх гэрт зочилж ирээрэй.\nЭмма: Баярлалаа, заавал очно. Олон жил наслаарай!\nЭмээ: Баярлалаа. Дахиад ирээрэй!",
          "Эмма: Амар байна уу? Цагаан сарын мэнд хүргэе!\nЭмээ: Амар байна. Сайхан шинэлж байна уу? Ороорой, ороорой, миний хүү. (Эмматай уламжлалт ёсоор золгоно.)\nЭмма: Баярлалаа. Сайхан шинэлж байна. Энэ бол жижиг бэлэг.\nЭмээ: Баярлалаа, ямар сайхан бэ! Суугаарай. Бууз, цай аваарай.\nЭмма: Баярлалаа. Бууз маш амттай байна. Хэрвээ боломжтой бол жорыг нь надад хэлж өгнө үү?\nЭмээ: Заавал хэлж өгье. Чи Монголд хэр удаан байх вэ?\nЭмма: Хоёр сар байна. Монгол хэл сурахаар ирсэн.\nЭмээ: Сайн байна. Хэрвээ хөдөө очвол, манай хөдөөх гэрт зочилж ирээрэй.\nЭмма: Баярлалаа, заавал очно. Олон жил наслаарай!\nЭмээ: Баярлалаа. Дахиад ирээрэй!",
        ),
      ),
      text(
        bi("What to notice", "Анхаарах зүйл"),
        bi(
          "• Амар байна уу? / Сайхан шинэлж байна уу?: the greetings you learned.\n• Ороорой, суугаарай, аваарай, ирээрэй: polite requests in -аарай / -ээрэй / -оорой.\n• хэлж өгнө үү?: a polite request (-на уу / -нэ үү). хэлж өгөх means “to tell (for someone)”.\n• Хэрвээ боломжтой бол… and Хэрвээ хөдөө очвол…: conditional.\n• сурахаар ирсэн: purpose.\n• манай хөдөөх гэр: “our country ger”; -х makes “the one in/at” (хөдөө → хөдөөх).\n• Олон жил наслаарай! Said to an elder at a celebration, it means “live long”.",
          "• Амар байна уу? Сайхан шинэлж байна уу?: сурсан мэндчилгээ.\n• Ороорой, суугаарай, аваарай, ирээрэй: -аарай/-ээрэй/-оорой хүсэлт.\n• хэлж өгнө үү?: эелдэг хүсэлт (-на уу/-нэ үү). “Хэлж өгөх” нь “хэн нэгэнд хэлэх”.\n• Хэрвээ боломжтой бол… Хэрвээ хөдөө очвол…: нөхцөл.\n• сурахаар ирсэн: зорилго.\n• манай хөдөөх гэр: “хөдөөх” нь “хөдөө байгаа”.\n• Олон жил наслаарай! Баярын үеэр ахмад хүнд хэлдэг ерөөл.",
        ),
      ),
      note(
        bi(
          "Practice: with a partner, act out a short visit. One person is the guest (greet, give a gift, accept food, ask one polite question with -на уу), the other is the host (offer food, ask how long you stay, invite you again).",
          "Дасгал: хосоороо богино айлчлал тоглоорой. Нэг нь зочин (мэндлэх, бэлэг өгөх, идээ авах, -на уу-тай нэг эелдэг асуулт), нөгөө нь гэрийн эзэн (идээ санал болгох, хэр удаан байхыг асуух, дахин урих).",
        ),
      ),
    ],
    vocabulary: [
      v("эмээ", "emee", "grandmother"),
      v("миний хүү", "minii khüü", "my son, my dear (to a young person)"),
      v("жижиг бэлэг", "jijig beleg", "a small gift"),
      v("боломжтой", "bolomjtoi", "possible"),
      v("жор", "jor", "recipe (also prescription)"),
      v("хэлж өгөх", "khelj ögökh", "to tell (for someone)"),
      v("хөдөөх", "khödöökh", "in the countryside, rural"),
      v("дахиад", "dakhiad", "again"),
    ],
    examples: [
      ex("Цагаан сарын мэнд хүргэе!", "Tsagaan sarym mend khürgeye!", "Happy Tsagaan Sar!"),
      ex("Бууз, цай аваарай.", "Buuz, tsai avaarai.", "Please have some buuz and tea."),
      ex("Жорыг нь надад хэлж өгнө үү?", "Joryg ni nadad khelj ögnö üü?", "Would you tell me the recipe?"),
      ex("Хэрвээ хөдөө очвол, манайд зочилж ирээрэй.", "Khervee khödöö ochvol, manaid zochilj ireerei.", "If you go to the countryside, come and visit us."),
    ],
    quiz: quiz([
      q("q1", bi("What does Эмма bring?", "Эмма юу авчирсан бэ?"), [bi("A small gift", "Жижиг бэлэг"), bi("A cake", "Бялуу"), bi("Nothing", "Юу ч биш")], 0),
      q("q2", bi("What does Эмма ask for?", "Эмма юу асуусан бэ?"), [bi("The way to the hospital", "Эмнэлгийн зам"), bi("The recipe for the buuz", "Буузны жор"), bi("The price of the deel", "Дээлийн үнэ")], 1),
      q("q3", bi("How long will Эмма stay in Mongolia?", "Эмма Монголд хэр удаан байх вэ?"), [bi("Two weeks", "Хоёр долоо хоног"), bi("One year", "Нэг жил"), bi("Two months", "Хоёр сар")], 2),
      q("q4", bi("“Дахиад ирээрэй!” means…", "“Дахиад ирээрэй!” гэдэг нь…"), [bi("Come again!", "Дахин ирээрэй"), bi("Stay here!", "Энд байгаарай"), bi("Don't come!", "Бүү ир")], 0),
    ]),
  },
);

/* ───────────── Module 9: Nature, seasons and animals ───────────── */

const seasons = lesson(
  "four-seasons",
  bi("The four seasons", "Дөрвөн улирал"),
  bi("Seasons and what people do in each.", "Улирал бүрт юу хийдэг."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Spring, summer, autumn, winter", "Хавар, зун, намар, өвөл"),
        bi(
          "The four seasons are хавар (spring), зун (summer), намар (autumn) and өвөл (winter). Seasons are used as time words without an ending: Зун Монголд ирээрэй (Come to Mongolia in summer). To say what a season is like, use байдаг (generally is):\n\n• Хавар салхитай, шороон шуурга болдог. (Spring is windy, with dust storms.)\n• Зун дулаан, зарим өдөр халуун байдаг. (Summer is warm and some days are hot.)\n• Намар сэрүүн, тэнгэр цэлмэг байдаг. (Autumn is cool and the sky is clear.)\n• Өвөл маш хүйтэн, хасах гучин хэм хүрдэг. (Winter is very cold and can reach minus thirty degrees.)\n\nCompare with the ablative: Өвөл зунаас хүйтэн. (Winter is colder than summer.) Зун намраас дулаан. (Summer is warmer than autumn.)",
          "Дөрвөн улирал: хавар, зун, намар, өвөл. Улирлыг цагийн үг болгон нөхцөлгүй хэрэглэнэ: Зун Монголд ирээрэй. Улирал ямар байдгийг “байдаг”-аар хэлнэ:\n\n• Хавар салхитай, шороон шуурга болдог.\n• Зун дулаан, зарим өдөр халуун байдаг.\n• Намар сэрүүн, тэнгэр цэлмэг байдаг.\n• Өвөл маш хүйтэн, хасах гучин хэм хүрдэг.\n\nГарахын тийн ялгалаар харьцуулна: Өвөл зунаас хүйтэн. Зун намраас дулаан.",
        ),
      ),
      text(
        bi("Herders and the seasons", "Малчин ба улирал"),
        bi(
          "In the countryside, herders move with the seasons and have a camp for each: өвөлжөө (winter camp, in a sheltered valley), хаваржаа (spring camp, where lambs and foals are born), зуслан (summer camp, near water and fresh grass) and намаржаа (autumn camp, where hay is made and meat is prepared).\n\n• Хавар мал төллөдөг. (In spring the animals give birth.)\n• Зун малчид зуслан дээр амьдардаг. (In summer herders live at the summer camp.)\n• Намар мах бэлтгэдэг. (In autumn they prepare meat for winter.)\n• Өвөл мал өвөлжөөндөө байдаг. (In winter the animals stay at the winter camp.)\n\nAdvice with the conditional: Хэрвээ өвөл очвол, дулаан хувцас аваарай. (If you go in winter, take warm clothes.)",
          "Хөдөө малчид улирлаар нүүдэллэж, улирал бүрт өөр буудаллана: өвөлжөө (салхи багатай хөндийд), хаваржаа (төл гардаг газар), зуслан (ус, ногоо ихтэй газар), намаржаа (өвс бэлтгэж, мах хураадаг газар).\n\n• Хавар мал төллөдөг.\n• Зун малчид зуслан дээр амьдардаг.\n• Намар мах бэлтгэдэг.\n• Өвөл мал өвөлжөөндөө байдаг.\n\nЗөвлөгөө өгөхдөө: Хэрвээ өвөл очвол, дулаан хувцас аваарай.",
        ),
      ),
      note(
        bi(
          "Mongolia has very sharp seasons and over 250 sunny days a year, which is why it is called the “Land of the Eternal Blue Sky” (Мөнх хөх тэнгэрийн оронд).",
          "Монгол орон улирал тод ялгардаг, жилд 250 гаруй өдөр нартай тул “Мөнх хөх тэнгэрийн орон” гэж нэрлэдэг.",
        ),
      ),
    ],
    vocabulary: [
      v("хавар", "khavar", "spring"),
      v("зун", "zun", "summer"),
      v("намар", "namar", "autumn"),
      v("өвөл", "övöl", "winter"),
      v("дулаан", "dulaan", "warm"),
      v("халуун", "khaluun", "hot"),
      v("сэрүүн", "serüün", "cool"),
      v("өвөлжөө", "övöljöö", "winter camp"),
      v("зуслан", "zuslan", "summer camp"),
      v("нүүх", "nüükh", "to move (camp)"),
    ],
    examples: [
      ex("Зун дулаан, өвөл маш хүйтэн байдаг.", "Zun dulaan, övöl mash khüiten baidag.", "Summer is warm, winter is very cold."),
      ex("Өвөл зунаас хүйтэн.", "Övöl zunaas khüiten.", "Winter is colder than summer."),
      ex("Зун малчид зуслан дээр амьдардаг.", "Zun malchid zuslan deer amidardag.", "In summer herders live at the summer camp."),
      ex("Хэрвээ өвөл очвол, дулаан хувцас аваарай.", "Khervee övöl ochvol, dulaan khuvts avaarai.", "If you go in winter, take warm clothes."),
    ],
    quiz: quiz([
      q("q1", bi("“autumn” is…", "“Autumn” гэдэг нь…"), [s("хавар"), s("намар"), s("зун")], 1),
      q("q2", bi("“Winter is colder than summer”", "“Өвөл ... хүйтэн”"), [s("Өвөл зунаас хүйтэн."), s("Өвөл зунтай хүйтэн."), s("Өвөл зунд хүйтэн.")], 0),
      q("q3", bi("A herder's winter camp is called…", "Малчны өвлийн буудлыг … гэнэ"), [s("зуслан"), s("хаваржаа"), s("өвөлжөө")], 2),
      q("q4", bi("Conditional of “очих” (to go)", "“Очих” + нөхцөл"), [s("очвол"), s("очвал"), s("очвэл")], 0),
    ]),
  },
);

const landscapes = lesson(
  "landscapes",
  bi("Mountains, rivers and steppe", "Уул, гол, тал"),
  bi("Describe Mongolia's landscapes.", "Монголын газар нутгийг тайлбарлах."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("The shape of the land", "Газар нутгийн хэлбэр"),
        bi(
          "Mongolia is a large, high, sparsely populated country. The main landscapes are:\n\n• уул, ууланд (mountains): the Алтай in the west and the Хангай in the centre\n• тал (steppe, grassland): the vast central and eastern steppe\n• говь (Gobi, semi-desert): the south\n• ой (forest): the north, around Хөвсгөл\n• нуур (lake) and гол (river): Хөвсгөл нуур, Орхон гол, Туул гол\n\nDirections on the map: хойд (north), урд (south), зүүн (east), баруун (west). Mongolians traditionally face south, which is why зүүн means both “left” and “east”, and баруун means both “right” and “west”. Монголын хойд хэсэгт ой, нуур олон (In the north of Mongolia there are many forests and lakes). Монголын урд хэсэгт Говь байдаг (The Gobi is in the south).",
          "Монгол орон уудам, өндөр, цөөн хүн амтай. Үндсэн газрын хэлбэр:\n\n• уул: баруун талд Алтай, голд Хангай\n• тал: дундад, зүүн хэсгийн уудам тал\n• говь: урд хэсэг\n• ой: хойд хэсэг, Хөвсгөлийн орчим\n• нуур, гол: Хөвсгөл нуур, Орхон гол, Туул гол\n\nЗүг чиг: хойд, урд, зүүн, баруун. Монголчууд уламжлалаар урагшаа харж зүг чигээ тодорхойлдог тул “зүүн” гэдэг нь зүүн гар, зүүн зүг; “баруун” нь баруун гар, баруун зүг. Монголын хойд хэсэгт ой, нуур олон. Монголын урд хэсэгт Говь байдаг.",
        ),
      ),
      text(
        bi("Describing places with -тай / -гүй", "Газрыг -тай/-гүй-ээр тодорхойлох"),
        bi(
          "The comitative -тай / -той / -тэй gives “has / with” and -гүй gives “without”:\n\n• Хангай нутаг уул, ой, голтой. (The Khangai region has mountains, forests and rivers.)\n• Говь модгүй, усгүй. (The Gobi has no trees and no water, i.e. very little.)\n• Энэ нуур маш цэвэр устай. (This lake has very clean water.)\n• Манай аймагт нуур олон байдаг. (There are many lakes in our province.)\n\nA useful sentence frame: place + -аас + direction + зүгт байдаг: Хөвсгөл нуур Улаанбаатараас хойд зүгт байдаг. (Lake Khövsgöl is to the north of Ulaanbaatar.)",
          "-тай/-той/-тэй нь “...-тай” гэсэн утга, -гүй нь “...-гүй” гэсэн утгатай:\n\n• Хангай нутаг уул, ой, голтой.\n• Говь модгүй, усгүй.\n• Энэ нуур маш цэвэр устай.\n• Манай аймагт нуур олон байдаг.\n\nХэрэгтэй хэлбэр: газар + -аас + зүг + зүгт байдаг: Хөвсгөл нуур Улаанбаатараас хойд зүгт байдаг.",
        ),
      ),
    ],
    vocabulary: [
      v("уул", "uul", "mountain"),
      v("гол", "gol", "river"),
      v("нуур", "nuur", "lake"),
      v("тал", "tal", "steppe, plain"),
      v("говь", "govi", "Gobi, semi-desert"),
      v("ой", "oi", "forest"),
      v("хойд", "khoid", "north"),
      v("урд", "urd", "south"),
      v("зүүн", "züün", "east; left"),
      v("баруун", "baruun", "west; right"),
    ],
    examples: [
      ex("Монголын хойд хэсэгт ой, нуур олон.", "Mongolyn khoid khesegt oi, nuur olon.", "In the north of Mongolia there are many forests and lakes."),
      ex("Монголын урд хэсэгт Говь байдаг.", "Mongolyn urd khesegt Govi baidag.", "The Gobi is in the south of Mongolia."),
      ex("Хангай нутаг уул, ой, голтой.", "Khangai nutag uul, oi, goltoi.", "The Khangai region has mountains, forests and rivers."),
      ex("Хөвсгөл нуур Улаанбаатараас хойд зүгт байдаг.", "Khövsgöl nuur Ulaanbaataraas khoid zügt baidag.", "Lake Khövsgöl is north of Ulaanbaatar."),
    ],
    quiz: quiz([
      q("q1", bi("“нуур” means…", "“Нуур” гэдэг нь…"), [bi("lake", "нуур"), bi("forest", "ой"), bi("mountain", "уул")], 0),
      q("q2", bi("“south” is…", "“South” гэдэг нь…"), [s("хойд"), s("баруун"), s("урд")], 2),
      q("q3", bi("“The Gobi is in the south” is…", "“The Gobi is in the south”"), [s("Говь урд хэсэгт байдаг."), s("Говь хойд хэсэгт байдаг."), s("Говь баруун хэсэгт байхгүй.")], 0),
      q("q4", bi("“with a river” — гол + ending:", "“Гол” + хамтын тийн ялгал:"), [s("голтэй"), s("голтой"), s("голтай")], 1, bi("о words take -той.", "о эгшигтэй тул -той.")),
    ]),
  },
);

const livestock = lesson(
  "five-kinds-of-livestock",
  bi("The five kinds of livestock", "Таван хошуу мал"),
  bi("Horses, camels, cattle, sheep and goats.", "Адуу, тэмээ, үхэр, хонь, ямаа."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Таван хошуу мал", "Таван хошуу мал"),
        bi(
          "Mongolian herders raise five kinds of animals, called таван хошуу мал (“the five-muzzled livestock”, хошуу = muzzle):\n\n• адуу (horses): азарга (stallion), гүү (mare), унага (foal). A riding horse is морь.\n• тэмээ (camels): буур (male), ингэ (female), ботго (calf).\n• үхэр (cattle): бух (bull), үнээ (cow), тугал (calf).\n• хонь (sheep): хуц (ram), хурга (lamb).\n• ямаа (goats): эр ямаа (male goat), ишиг (kid).\n\nThe general word for livestock is мал; a herder is малчин. To keep and look after the animals is мал маллах.",
          "Монгол малчид таван төрлийн мал маллана, үүнийг “таван хошуу мал” гэнэ (хошуу = амны үзүүр):\n\n• адуу: азарга, гүү, унага. Унадаг адууг “морь” гэнэ.\n• тэмээ: буур, ингэ, ботго.\n• үхэр: бух, үнээ, тугал.\n• хонь: хуц, хурга.\n• ямаа: эр ямаа, ишиг.\n\nМалын ерөнхий нэр “мал”, малчин хүн “малчин”. Мал асрахыг “мал маллах” гэнэ.",
        ),
      ),
      text(
        bi("What the animals give", "Мал юу өгдөг вэ"),
        bi(
          "Each animal is useful in a different way. Use the genitive (Module 6) to say “of”:\n\n• адууны сүү → айраг (fermented mare's milk), морь унах (riding)\n• тэмээний ноос (camel wool), тэмээгээр ачаа тээх (carrying loads by camel)\n• үхрийн мах, сүү, тос (beef, milk, butter)\n• хонины мах, хонины ноос (mutton, sheep's wool)\n• ямааны ноолуур (cashmere), ямааны мах\n\nCounting animals uses the comitative -тай: Манай айл хоёр зуун хонь, жаран ямаатай. (Our family has two hundred sheep and sixty goats.) Тэд арван үхэртэй. (They have ten cattle.) A rich herder is often described as малтай (having livestock).",
          "Мал бүр өөр өөрөөр хэрэгтэй. Харьяалахын тийн ялгал (6-р бүлэг) хэрэглэнэ:\n\n• адууны сүү → айраг, морь унах\n• тэмээний ноос, тэмээгээр ачаа тээх\n• үхрийн мах, сүү, тос\n• хонины мах, хонины ноос\n• ямааны ноолуур, ямааны мах\n\nМалын тоог хамтын тийн ялгалаар хэлнэ: Манай айл хоёр зуун хонь, жаран ямаатай. Тэд арван үхэртэй. Олон малтай хүнийг “малтай” гэнэ.",
        ),
      ),
      note(
        bi(
          "Mongolians say “a Mongol without a horse is like a bird without wings”. Horses and the herding life are part of the national identity, which is why Naadam includes horse racing.",
          "“Морьгүй монгол жигүүргүй шувуу шиг” гэж ярьдаг. Адуу, малчин амьдрал нь үндэсний онцлогийн нэг хэсэг тул Наадамд морин уралдаан орсон байдаг.",
        ),
      ),
    ],
    vocabulary: [
      v("мал", "mal", "livestock"),
      v("малчин", "malchin", "herder"),
      v("адуу", "aduu", "horses (the herd)"),
      v("морь", "mori", "riding horse"),
      v("тэмээ", "temee", "camel"),
      v("үхэр", "ükher", "cattle"),
      v("хонь", "khoni", "sheep"),
      v("ямаа", "yamaa", "goat"),
      v("төл", "töl", "young animal"),
      v("ноолуур", "nooluur", "cashmere"),
    ],
    examples: [
      ex("Монгол малчин таван хошуу мал маллана.", "Mongol malchin tavan khoshuu mal mallana.", "A Mongolian herder keeps the five kinds of livestock."),
      ex("Айраг бол адууны сүүгээр хийдэг уух зүйл.", "Airag bol aduuny süügeer khiideg uukh züil.", "Airag is a drink made from horse milk."),
      ex("Манай айл хоёр зуун хонь, жаран ямаатай.", "Manai ail khoyor zuun khoni, jaran yamaatai.", "Our family has two hundred sheep and sixty goats."),
      ex("Ямааны ноолуур маш үнэтэй.", "Yamaany nooluur mash ünetei.", "Goat cashmere is very expensive."),
    ],
    quiz: quiz([
      q("q1", bi("Which animal is NOT one of the five?", "Таван хошуу малд аль нь ОРООГҮЙ вэ?"), [s("хонь"), s("нохой"), s("тэмээ")], 1),
      q("q2", bi("“foal” is…", "“Foal” гэдэг нь…"), [s("тугал"), s("ботго"), s("унага")], 2),
      q("q3", bi("“cashmere” comes from…", "“Ноолуур” аль малаас гардаг вэ?"), [bi("goats", "ямаа"), bi("camels", "тэмээ"), bi("horses", "адуу")], 0),
      q("q4", bi("“We have ten cattle” is…", "“We have ten cattle”"), [s("Бид арван үхэрт байна."), s("Бид арван үхэртэй."), s("Бид арван үхэртай.")], 1),
    ]),
  },
);

const forecast = lesson(
  "weather-forecast",
  bi("The weather forecast", "Цаг агаарын мэдээ"),
  bi("Understand a simple forecast.", "Энгийн цаг агаарын мэдээ ойлгох."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Reading a forecast", "Мэдээ уншиж ойлгох"),
        bi(
          "A short forecast on the radio or in an app:\n\nӨнөөдөр өдөр нартай, цэлмэг байна. Баруун зүгийн салхи 5–8 м/с. Өдөр нэмэх 12 хэм, шөнө хасах 3 хэм. Маргааш өглөө үүлэрхэг, орой зарим газраар бороо орно. Ирэх долоо хоногт дулаарна.\n\nTranslation: Today during the day it will be sunny and clear. A west wind of 5–8 m/s. Day temperature plus 12 degrees, night minus 3. Tomorrow morning cloudy, in the evening rain in some places. Next week it will get warmer.\n\nKey words: нэмэх (plus) and хасах (minus) before the number, хэм (degrees). Precipitation uses орох (to fall): бороо орно (it will rain), цас орно (it will snow).",
          "Радио, аппликейшний богино мэдээ:\n\nӨнөөдөр өдөр нартай, цэлмэг байна. Баруун зүгийн салхи 5–8 м/с. Өдөр нэмэх 12 хэм, шөнө хасах 3 хэм. Маргааш өглөө үүлэрхэг, орой зарим газраар бороо орно. Ирэх долоо хоногт дулаарна.\n\nГол үгс: тооны өмнө нэмэх, хасах; хэм. Хур тунадасанд “орох” үйл үг: бороо орно, цас орно.",
        ),
      ),
      text(
        bi("Talking about weather", "Цаг агаарын тухай ярих"),
        bi(
          "Ask: Өнөөдөр цаг агаар ямар байна? (What is the weather like today?) or Маргааш цаг агаар ямар байх вэ? (What will the weather be tomorrow?)\n\n• Нартай байна. (It is sunny.)  • Салхитай байна. (It is windy.)  • Бороотой байна. (It is rainy.)  • Цастай байна. (It is snowy.)  • Үүлэрхэг байна. (It is cloudy.)\n\nA guess about the future: -х байх means “probably will”. Маргааш бороо орох байх. (Tomorrow it will probably rain.) And the conditional gives advice: Бороо орвол борооны цув өмсөөрэй. (If it rains, wear a raincoat.)\n\nThe polite question to a stranger: Маргааш цас орох уу? (Will it snow tomorrow?) — Орох байх. (Probably.)",
          "Асуух: Өнөөдөр цаг агаар ямар байна? Маргааш цаг агаар ямар байх вэ?\n\n• Нартай байна. • Салхитай байна. • Бороотой байна. • Цастай байна. • Үүлэрхэг байна.\n\nИрээдүйн таамаг: -х байх. Маргааш бороо орох байх. Нөхцөлөөр зөвлөх: Бороо орвол борооны цув өмсөөрэй.\n\nМаргааш цас орох уу? — Орох байх.",
        ),
      ),
    ],
    vocabulary: [
      v("цаг агаар", "tsag agaar", "weather"),
      v("бороо", "boroo", "rain"),
      v("цас", "tsas", "snow"),
      v("салхи", "salkhi", "wind"),
      v("үүл", "üül", "cloud"),
      v("цэлмэг", "tselmeg", "clear (sky)"),
      v("хэм", "khem", "degree (temperature)"),
      v("нэмэх", "nemekh", "plus"),
      v("хасах", "khasakh", "minus"),
      v("борооны цув", "boroony tsuv", "raincoat"),
    ],
    examples: [
      ex("Өнөөдөр цаг агаар ямар байна?", "Önöödör tsag agaar yamar baina?", "What is the weather like today?"),
      ex("Өнөөдөр нартай, цэлмэг байна.", "Önöödör nartai, tselmeg baina.", "Today it is sunny and clear."),
      ex("Маргааш бороо орох байх.", "Margaash boroo orokh baikh.", "Tomorrow it will probably rain."),
      ex("Шөнө хасах гурван хэм.", "Shönö khasakh gurvan khem.", "At night minus three degrees."),
      ex("Бороо орвол борооны цув өмсөөрэй.", "Boroo orvol boroony tsuv ömsöörei.", "If it rains, wear a raincoat."),
    ],
    quiz: quiz([
      q("q1", bi("“хасах 5 хэм” means…", "“Хасах 5 хэм” гэдэг нь…"), [bi("plus 5 degrees", "нэмэх 5 хэм"), bi("minus 5 degrees", "хасах 5 хэм"), bi("5 millimetres of rain", "5 мм бороо")], 1),
      q("q2", bi("“It will probably rain tomorrow”", "“Маргааш бороо орох байх”"), [s("Маргааш бороо орох байх."), s("Маргааш бороо орсон."), s("Маргааш бороо ороогүй.")], 0),
      q("q3", bi("“Салхитай” means…", "“Салхитай” гэдэг нь…"), [bi("cold", "хүйтэн"), bi("sunny", "нартай"), bi("windy", "салхитай")], 2),
      q("q4", bi("Which verb goes with бороо and цас?", "Бороо, цасанд аль үйл үг хэрэглэх вэ?"), [s("орох"), s("явах"), s("ирэх")], 0),
    ]),
  },
);

const countrysideTalk = lesson(
  "conversation-life-in-the-countryside",
  bi("Conversation: life in the countryside", "Яриа: хөдөөгийн амьдрал"),
  bi("A herder family's year.", "Малчин айлын жил."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Эмма: Сайн байна уу? Танайх хэдэн малтай вэ?\nЦэцгээ: Сайн байна уу? Бид таван хошуу мал малладаг. Хоёр зуун хонь, жаран ямаа, дөчин үхэр, тавин адуу, арав гаруй тэмээтэй.\nЭмма: Хөөх, их олон мал байна! Та нар юу хийдэг вэ? Өдөр бүр хэдэн цагт босдог вэ?\nЦэцгээ: Өглөө зургаан цагт босоод, үнээгээ саадаг. Дараа нь хонь, ямаагаа бэлчээрт гаргадаг. Орой гэртээ оруулдаг.\nЭмма: Зун, өвөл хаана амьдардаг вэ?\nЦэцгээ: Зун голын ойролцоо зуслан дээр байдаг. Өвөл өвөлжөөндөө, уулын өвөрт, салхи багатай газар байдаг. Өвөл хасах гучин хэм хүртэл хүйтэн болдог.\nЭмма: Би морь унаж үзмээр байна. Би хэзээ ч унаж байгаагүй.\nЦэцгээ: Болно, болно. Хэрвээ айвал, бид хөтөлнө. Манай хүү чамтай хамт явна.\nЭмма: Баярлалаа! Намар дахиад ирж болох уу?\nЦэцгээ: Заавал ирээрэй. Намар мах бэлтгэдэг, хамт хийе!",
          "Эмма: Сайн байна уу? Танайх хэдэн малтай вэ?\nЦэцгээ: Сайн байна уу? Бид таван хошуу мал малладаг. Хоёр зуун хонь, жаран ямаа, дөчин үхэр, тавин адуу, арав гаруй тэмээтэй.\nЭмма: Хөөх, их олон мал байна! Та нар юу хийдэг вэ? Өдөр бүр хэдэн цагт босдог вэ?\nЦэцгээ: Өглөө зургаан цагт босоод, үнээгээ саадаг. Дараа нь хонь, ямаагаа бэлчээрт гаргадаг. Орой гэртээ оруулдаг.\nЭмма: Зун, өвөл хаана амьдардаг вэ?\nЦэцгээ: Зун голын ойролцоо зуслан дээр байдаг. Өвөл өвөлжөөндөө, уулын өвөрт, салхи багатай газар байдаг. Өвөл хасах гучин хэм хүртэл хүйтэн болдог.\nЭмма: Би морь унаж үзмээр байна. Би хэзээ ч унаж байгаагүй.\nЦэцгээ: Болно, болно. Хэрвээ айвал, бид хөтөлнө. Манай хүү чамтай хамт явна.\nЭмма: Баярлалаа! Намар дахиад ирж болох уу?\nЦэцгээ: Заавал ирээрэй. Намар мах бэлтгэдэг, хамт хийе!",
        ),
      ),
      text(
        bi("What to notice", "Анхаарах зүйл"),
        bi(
          "• -даг/-дэг for daily routine: босдог, саадаг, байдаг.\n• малтай, тэмээтэй: having animals (comitative).\n• Би хэзээ ч унаж байгаагүй: “I have never ridden” (-ж байсан).\n• Хэрвээ айвал: “if (you) are afraid” (conditional).\n• чамтай хамт: “with you” (the pronoun чи → чамтай).\n• ирж болох уу?: asking permission (Module 2): “may I come again?”\n• үнээгээ, хонь ямаагаа: the own-ending -аа with the object: “my cows”.",
          "• Өдөр тутмын ажил -даг/-дэг-ээр: босдог, саадаг, байдаг.\n• малтай, тэмээтэй: хамтын тийн ялгал.\n• Би хэзээ ч унаж байгаагүй: -ж байсан-ы үгүйсгэл.\n• Хэрвээ айвал: нөхцөл.\n• чамтай хамт: “чи” → “чамтай”.\n• ирж болох уу?: зөвшөөрөл асуух (2-р бүлэг).\n• үнээгээ, хонь ямаагаа: өөрийн -аа нөхцөл.",
        ),
      ),
    ],
    vocabulary: [
      v("бэлчээр", "belcheer", "pasture"),
      v("үнээ саах", "ünee saakh", "to milk cows"),
      v("гаргах", "gargakh", "to take out"),
      v("оруулах", "oruulakh", "to bring in"),
      v("уулын өвөр", "uuliin övör", "the sheltered foot of a mountain"),
      v("ойролцоо", "oirolts", "near"),
      v("айх", "aikh", "to be afraid"),
      v("хөтлөх", "khötlökh", "to lead (by the hand or rein)"),
      v("мах бэлтгэх", "makh beltgekh", "to prepare meat (for winter)"),
    ],
    examples: [
      ex("Бид таван хошуу мал малладаг.", "Bid tavan khoshuu mal malladag.", "We keep the five kinds of livestock."),
      ex("Өглөө зургаан цагт босоод, үнээгээ саадаг.", "Öglöö zurgaan tsagt bosood, üneegee saadag.", "I get up at six in the morning and milk the cows."),
      ex("Хэрвээ айвал, бид хөтөлнө.", "Khervee aival, bid khötölnö.", "If you are afraid, we will lead you."),
      ex("Би хэзээ ч морь унаж байгаагүй.", "Bi khezee ch mori unaj baigaagüi.", "I have never ridden a horse."),
    ],
    quiz: quiz([
      q("q1", bi("How many sheep does Цэцгээ's family have?", "Цэцгээгийн айл хэдэн хонь малладаг вэ?"), [bi("Sixty", "Жаран"), bi("Two hundred", "Хоёр зуу"), bi("Forty", "Дөчин")], 1),
      q("q2", bi("What does Цэцгээ do first in the morning?", "Цэцгээ өглөө юуг түрүүлж хийдэг вэ?"), [bi("Milks the cows", "Үнээгээ саадаг"), bi("Rides a horse", "Морь унадаг"), bi("Goes to the market", "Зах очдог")], 0),
      q("q3", bi("Where is the winter camp?", "Өвлийн буудал хаана байдаг вэ?"), [bi("Near the river", "Голын ойролцоо"), bi("In the Gobi", "Говьд"), bi("At the foot of a mountain", "Уулын өвөрт")], 2),
      q("q4", bi("“Хэрвээ айвал” means…", "“Хэрвээ айвал” гэдэг нь…"), [bi("if you are afraid", "хэрвээ айж байвал"), bi("when you were afraid", "айж байхад"), bi("don't be afraid", "бүү ай")], 0),
    ]),
  },
);

/* ───────────── Module 10: Review and A2 assessment ───────────── */

const reviewTenses = lesson(
  "review-past-and-future",
  bi("Review: past and future", "Давтлага: өнгөрсөн, ирээдүй"),
  bi("All the tenses and verb endings of A2 in one place.", "A2-ын бүх цаг, үйл үгийн нөхцөл нэг дор."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("One verb, many endings", "Нэг үйл үг, олон нөхцөл"),
        bi(
          "Take ирэх (to come) and add every ending of A2. Vowel harmony picks the shape (ирэх has э/и, so the front forms):\n\n• ирсэн: came (plain past, -сан/-сон/-сэн/-сөн)\n• ирлээ: has just come, I'm here (-лаа/-лоо/-лээ/-лөө)\n• ирнэ: will come (-на/-но/-нэ/-нө)\n• ирдэг: usually comes (-даг/-дог/-дэг/-дөг)\n• ирмээр байна: would like to come (-маар/-моор/-мээр/-мөөр байна)\n• ирэх гэж байна: is going to come\n• ирж чадна: can come\n• ирж байсан: has come, used to come (-ж байсан)\n• ирээд: came and… (-аад/-оод/-ээд/-өөд)\n• ирвэл: if (he) comes (-вал/-вол/-вэл/-вөл)\n• ирэхээр: in order to come (-хаар/-хоор/-хээр/-хөөр)\n• ирээрэй: please come (-аарай/-оорой/-ээрэй/-өөрэй)\n• ирнэ үү?: would you come? (-на уу / -нэ үү)\n\nNegatives: ирээгүй (didn't come), ирэхгүй (won't come), ирж байгаагүй (never came), ирж чадахгүй (can't come), ирэхгүй бол (if you don't come).",
          "“Ирэх” үйл үгэнд A2-ын бүх нөхцлийг залгая. Эгшгийн зохицол хэлбэрийг сонгоно (ирэх: э, и тул урд эгшгийн хэлбэр):\n\n• ирсэн: ирсэн (энгийн өнгөрсөн)\n• ирлээ: дөнгөж ирлээ\n• ирнэ: ирэх\n• ирдэг: байнга ирдэг\n• ирмээр байна: ирэхийг хүсч байна\n• ирэх гэж байна: ирэх гэж байна\n• ирж чадна: ирж чадна\n• ирж байсан: ирж байсан\n• ирээд: ирээд…\n• ирвэл: хэрвээ ирвэл\n• ирэхээр: ирэх зорилгоор\n• ирээрэй: эелдэг хүсэлт\n• ирнэ үү?: эелдэг асуулт\n\nҮгүйсгэл: ирээгүй, ирэхгүй, ирж байгаагүй, ирж чадахгүй, ирэхгүй бол.",
        ),
      ),
      text(
        bi("Which form do I need?", "Аль хэлбэрийг хэрэглэх вэ?"),
        bi(
          "• A fact about the past: -сан (Би өчигдөр кино үзсэн).\n• News, just now: -лаа (Кино эхэллээ).\n• A habit or the future: -даг or -на (Би өдөр бүр гүйдэг. Би маргааш явна).\n• Wish, plan: -маар байна, -х гэж байна, -хаар (Би явмаар байна. Тэрэлж очихоор төлөвлөж байна).\n• Experience: -ж байсан (Би морь унаж байсан).\n• “If”: -вал (Хэрвээ завтай бол ирээрэй).\n• Polite asking: -аарай for a warm “please do”, -на уу for a polite question, -аач/-ээч for friends.\n\nThe verb stays the same for every person: би ирсэн, чи ирсэн, тэр ирсэн. Only the endings change, never the subject.",
          "• Өнгөрсөн баримт: -сан (Би өчигдөр кино үзсэн).\n• Дөнгөж болсон мэдээ: -лаа (Кино эхэллээ).\n• Зуршил, ирээдүй: -даг, -на (Би өдөр бүр гүйдэг. Би маргааш явна).\n• Хүсэл, төлөвлөгөө: -маар байна, -х гэж байна, -хаар (Би явмаар байна. Тэрэлж очихоор төлөвлөж байна).\n• Туршлага: -ж байсан (Би морь унаж байсан).\n• “Хэрвээ”: -вал (Хэрвээ завтай бол ирээрэй).\n• Эелдэг хүсэлт: -аарай (найрсаг), -на уу (эелдэг асуулт), -аач/-ээч (найз нөхөд).\n\nҮйл үг бүх биед адилхан: би ирсэн, чи ирсэн, тэр ирсэн. Зөвхөн нөхцөл өөрчлөгдөнө.",
        ),
      ),
      note(
        bi(
          "Tip: when you meet a new verb, say it in four forms aloud (past, future, habit, experience). For example идэх: идсэн, идэнэ? no: идэх → идсэн, иднэ, иддэг, идэж байсан.",
          "Зөвлөгөө: шинэ үйл үг тааралдахад дөрвөн хэлбэрээр нь чангаар хэлээрэй (өнгөрсөн, ирээдүй, зуршил, туршлага). Жишээ нь идэх → идсэн, иднэ, иддэг, идэж байсан.",
        ),
      ),
    ],
    vocabulary: [
      v("ирсэн", "irsen", "came"),
      v("ирлээ", "irlee", "has just come"),
      v("ирнэ", "irne", "will come"),
      v("ирдэг", "irdeg", "usually comes"),
      v("ирж байсан", "irj baisan", "has come (before)"),
      v("ирвэл", "irvel", "if (he) comes"),
      v("ирэхээр", "irekheer", "in order to come"),
      v("ирээрэй", "ireerei", "please come"),
    ],
    examples: [
      ex("Би өчигдөр Тэрэлж очсон.", "Bi öchigdör Terelj ochson.", "I went to Terelj yesterday."),
      ex("Би маргааш хөдөө явна.", "Bi margaash khödöö yavna.", "I will go to the countryside tomorrow."),
      ex("Тэр өдөр бүр өглөө гүйдэг.", "Ter ödör bür öglöö güideg.", "He runs every morning."),
      ex("Би Хөвсгөл очиж байсан.", "Bi Khövsgöl ochij baisan.", "I have been to Khövsgöl."),
      ex("Хэрвээ завтай байвал ирээрэй.", "Khervee zavtai baival ireerei.", "If you are free, come."),
    ],
    quiz: quiz([
      q("q1", bi("“I ate” (идэх, past)", "“Идэх”-ийн өнгөрсөн цаг"), [s("идсэн"), s("идсан"), s("идсон")], 0),
      q("q2", bi("“I have drunk airag” (experience)", "“Айраг ууж үзсэн” туршлага"), [s("Би айраг уусан."), s("Би айраг ууж байсан."), s("Би айраг ууна.")], 1),
      q("q3", bi("“usually goes” (явах)", "“Явах” + байнгын үйл"), [s("явдаг"), s("явдог"), s("явдэг")], 0),
      q("q4", bi("“if you come” (ирэх)", "“Ирэх” + хэрвээ"), [s("ирвал"), s("ирвол"), s("ирвэл")], 2),
    ]),
  },
);

const reviewCases = lesson(
  "review-cases",
  bi("Review: cases and endings", "Давтлага: тийн ялгал"),
  bi("-ын, -д, -аас, -аар, -тай and руу together.", "-ын, -д, -аас, -аар, -тай, руу нэг дор."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("The six endings of A2", "A2-ын зургаан нөхцөл"),
        bi(
          "Nouns take endings that say how they relate to the rest of the sentence. Each follows vowel harmony. Here is one word through every ending (гэр, “home, ger”) and a second one with back vowels (ном, “book”):\n\n• genitive “of” (-ын / -ийн): гэрийн, номын (Module 6)\n• dative-locative “at, in, to” (-д / -т): гэрт, номд\n• ablative “from, than” (-аас / -ээс / -оос / -өөс): гэрээс, номоос (Module 3)\n• instrumental “by, with (a tool)” (-аар / -ээр / -оор / -өөр): гэрээр, номоор (Module 5)\n• comitative “with, having” (-тай / -тэй / -той): гэртэй, номтой (Module 7)\n• directional “towards” (руу / рүү, луу / лүү): гэр рүү, ном руу\n\nAfter a long vowel, the ablative and instrumental add г: Сараа → Сараагаас, Сараагаар. A word that ends in -н often keeps it: Дархан → Дархант (in), Дарханаас (from).",
          "Нэр үг өгүүлбэрт ямар үүрэгтэйг нөхцөл заана. Бүгд эгшгийн зохицолтой. Нэг үгийг (гэр, ном) бүх нөхцөлөөр нь авч үзье:\n\n• Харьяалахын тийн ялгал (-ын/-ийн): гэрийн, номын\n• Өгөх-оршихын тийн ялгал (-д/-т): гэрт, номд\n• Гарахын тийн ялгал (-аас/-ээс/-оос/-өөс): гэрээс, номоос\n• Хэрэглүүрийн тийн ялгал (-аар/-ээр/-оор/-өөр): гэрээр, номоор\n• Хамтын тийн ялгал (-тай/-тэй/-той): гэртэй, номтой\n• Чиглэх (руу/рүү, луу/лүү): гэр рүү, ном руу\n\nУрт эгшгийн дараа гарахын, хэрэглүүрийн тийн ялгалд г нэмнэ: Сараагаас, Сараагаар.",
        ),
      ),
      text(
        bi("Put them in sentences", "Өгүүлбэр болгоё"),
        bi(
          "• Энэ миний найзын ном. (This is my friend's book.) -ын/-ийн\n• Би дэлгүүрт ажилладаг. (I work in a shop.) -д/-т\n• Би дэлгүүрээс ирсэн. (I came from the shop.) -аас/-ээс\n• Бид галт тэргээр явсан. (We went by train.) -аар/-ээр\n• Би найзтайгаа уулзсан. (I met with my friend.) -тай\n• Бид Хөвсгөл рүү явна. (We will go towards Khövsgöl.) руу / рүү\n\nRemember three small things: руу after a back vowel and рүү after a front one; луу / лүү after words ending in р; and that “to a place” often uses -д/-т after очих, ирэх, оруулах, оролцох: Би Монголд очсон.",
          "• Энэ миний найзын ном. -ын\n• Би дэлгүүрт ажилладаг. -д/-т\n• Би дэлгүүрээс ирсэн. -аас/-ээс\n• Бид галт тэргээр явсан. -аар/-ээр\n• Би найзтайгаа уулзсан. -тай\n• Бид Хөвсгөл рүү явна. руу/рүү\n\nГурван жижиг дүрэм: руу эр эгшигтэй, рүү эм эгшигтэй үгийн дараа; р-ээр төгссөн үгийн дараа луу/лүү; очих, ирэх зэрэг үйл үгийн дараа “-д/-т”-ийг ч хэрэглэнэ: Би Монголд очсон.",
        ),
      ),
    ],
    vocabulary: [
      v("тийн ялгал", "tiin ilgal", "grammatical case"),
      v("харьяалахын", "kharyalakhyn", "genitive"),
      v("гарахын", "garakhyn", "ablative"),
      v("хэрэглүүрийн", "kheregluuriin", "instrumental"),
      v("хамтын", "khamtyn", "comitative"),
      v("руу / рүү", "ruu / rüü", "towards"),
      v("найзын", "naizyn", "of a friend"),
      v("галт тэргээр", "galt tereer", "by train"),
    ],
    examples: [
      ex("Энэ миний найзын ном.", "Ene minii naizyn nom.", "This is my friend's book."),
      ex("Би дэлгүүрээс ирсэн.", "Bi delgüürees irsen.", "I came from the shop."),
      ex("Бид галт тэргээр Дархан рүү явсан.", "Bid galt tereer Darkhan rüü yavsan.", "We went to Darkhan by train."),
      ex("Би найзтайгаа Наадам үзсэн.", "Bi naiztaigaa Naadam üzsen.", "I watched Naadam with my friend."),
    ],
    quiz: quiz([
      q("q1", bi("“of the book” (ном) is…", "“Номын” гэдэг нь…"), [s("номын"), s("номийн"), s("номоос")], 0),
      q("q2", bi("“from home” (гэр) is…", "“Гэр”-ээс"), [s("гэрт"), s("гэрээс"), s("гэртэй")], 1),
      q("q3", bi("“by train” is…", "“By train”"), [s("галт тэргийн"), s("галт тэргэнд"), s("галт тэргээр")], 2),
      q("q4", bi("“to Darkhan” (towards) is…", "“Дархан” руу"), [s("Дархан рүү"), s("Дархан руу"), s("Дархан луу")], 1, bi("а words take руу.", "а эгшигтэй тул руу.")),
    ]),
  },
);

const listening = lesson(
  "listening-practice",
  bi("Listening practice", "Сонсгол"),
  bi("Short dialogues with questions.", "Богино яриа, асуулттай."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Two short dialogues", "Хоёр богино яриа"),
        bi(
          "Read each dialogue aloud twice, then answer the questions below. (When audio recordings are added, you will be able to listen to them here as well.)\n\nDialogue A: a phone call\nНомин: Сайн байна уу, Бат гуай. Би Номин байна. Өнөөдөр ажилдаа очиж чадахгүй юм байна.\nБат: Юу болсон бэ?\nНомин: Толгой өвдөж байна, бас халуунтай. Өчигдрөөс хойш ханиалгаж байна.\nБат: Харамсалтай юм. Эмчид үзүүлсэн үү?\nНомин: Үгүй, одоохондоо. Өнөө орой үзүүлэх гэж байна.\nБат: Сайн байна. Хэрвээ маргааш ч дээрдэхгүй бол гэртээ амраарай.\nНомин: Баярлалаа. Хурдан эдгэрнэ гэж найдаж байна.\n\nDialogue B: asking for directions\nНомин: Уучлаарай, эмнэлэг хаана байдаг вэ?\nЗамчин: Энэ гудамжаар чигээрээ яваад, гэрлэн дохио дээр зүүн тийш эргээрэй. Эмнэлэг баруун гар талд байна.\nНомин: Хол уу?\nЗамчин: Үгүй, ойрхон. Явганаар арван минут.\nНомин: Баярлалаа!\nЗамчин: Зүгээр. Хурдан эдгэрээрэй!",
          "Яриа бүрийг хоёр удаа чангаар уншаад, доорх асуултад хариулаарай. (Дууны бичлэг нэмэгдвэл эндээс сонсох боломжтой болно.)\n\nЯриа А: утсаар\nНомин: Сайн байна уу, Бат гуай. Би Номин байна. Өнөөдөр ажилдаа очиж чадахгүй юм байна.\nБат: Юу болсон бэ?\nНомин: Толгой өвдөж байна, бас халуунтай. Өчигдрөөс хойш ханиалгаж байна.\nБат: Харамсалтай юм. Эмчид үзүүлсэн үү?\nНомин: Үгүй, одоохондоо. Өнөө орой үзүүлэх гэж байна.\nБат: Сайн байна. Хэрвээ маргааш ч дээрдэхгүй бол гэртээ амраарай.\nНомин: Баярлалаа. Хурдан эдгэрнэ гэж найдаж байна.\n\nЯриа Б: зам асуух\nНомин: Уучлаарай, эмнэлэг хаана байдаг вэ?\nЗамчин: Энэ гудамжаар чигээрээ яваад, гэрлэн дохио дээр зүүн тийш эргээрэй. Эмнэлэг баруун гар талд байна.\nНомин: Хол уу?\nЗамчин: Үгүй, ойрхон. Явганаар арван минут.\nНомин: Баярлалаа!\nЗамчин: Зүгээр. Хурдан эдгэрээрэй!",
        ),
      ),
      text(
        bi("How to listen well", "Хэрхэн сайн сонсох вэ"),
        bi(
          "1. First listen (or read) for the gist: who is speaking, and what is the problem?\n2. Second time, catch details: times, directions, numbers and the endings that tell you when it happens (-сан past, -на future, -х гэж байна plan).\n3. Third time, notice the polite forms: амраарай, эргээрэй (-аарай/-ээрэй), Хэрвээ … бол (conditional).\n\nKey phrases to hear: Толгой өвдөж байна. Халуунтай байна. Зүүн тийш эргээрэй. Чигээрээ яваарай. Баруун гар талд. Явганаар арван минут.",
          "1. Эхлээд ерөнхий санааг ойлго: хэн ярьж байна, ямар асуудал байна?\n2. Хоёр дахь удаад нарийн зүйл: цаг, чиг, тоо, нөхцлөөр (-сан, -на, -х гэж байна) хэзээ болохыг ойлго.\n3. Гурав дахь удаад эелдэг хэлбэр: амраарай, эргээрэй, Хэрвээ … бол.\n\nХэрэгтэй хэллэг: Толгой өвдөж байна. Халуунтай байна. Зүүн тийш эргээрэй. Чигээрээ яваарай. Баруун гар талд. Явганаар арван минут.",
        ),
      ),
    ],
    vocabulary: [
      v("Бат гуай", "Bat guai", "Mr Bat (respectful address)"),
      v("харамсалтай", "kharamsaltai", "unfortunate, a pity"),
      v("дээрдэх", "deerdekh", "to get better"),
      v("найдах", "naidakh", "to hope"),
      v("замчин", "zamchin", "passer-by, traveller"),
      v("гудамж", "gudamj", "street"),
      v("гэрлэн дохио", "gerlen dokhio", "traffic lights"),
      v("явганаар", "yavganaar", "on foot"),
      v("гар тал", "gar tal", "side (left/right)"),
    ],
    examples: [
      ex("Толгой өвдөж байна, бас халуунтай.", "Tolgoi övdöj baina, bas khaluuntai.", "I have a headache and a fever."),
      ex("Чигээрээ яваад, зүүн тийш эргээрэй.", "Chigeeree yavaad, züün tiish ergeerei.", "Go straight on and turn left."),
      ex("Эмнэлэг баруун гар талд байна.", "Emneleg baruun gar tald baina.", "The hospital is on the right-hand side."),
      ex("Явганаар арван минут.", "Yavganaar arvan minut.", "Ten minutes on foot."),
    ],
    quiz: quiz([
      q("q1", bi("Why can't Номин go to work?", "Номин яагаад ажилдаа очиж чадахгүй байна вэ?"), [bi("She is ill", "Бие нь муу"), bi("She is on holiday", "Амарч байгаа"), bi("She missed the bus", "Автобус алдсан")], 0),
      q("q2", bi("What does she plan to do this evening?", "Тэр өнөө орой юу хийх гэж байна вэ?"), [bi("Go to the cinema", "Кино үзэх"), bi("Go shopping", "Дэлгүүр хэсэх"), bi("See a doctor", "Эмчид үзүүлэх")], 2),
      q("q3", bi("Where is the hospital?", "Эмнэлэг хаана байна вэ?"), [bi("On the right after the traffic lights", "Гэрлэн дохионы дараа баруун гар талд"), bi("On the left", "Зүүн гар талд"), bi("Behind the station", "Буудлын ард")], 0),
      q("q4", bi("How far is it?", "Хэр хол вэ?"), [bi("Ten minutes by bus", "Автобусаар арван минут"), bi("Ten minutes on foot", "Явганаар арван минут"), bi("An hour on foot", "Явганаар нэг цаг")], 1),
    ]),
  },
);

const reading = lesson(
  "reading-practice",
  bi("Reading practice", "Уншлага"),
  bi("Short texts about life in Mongolia.", "Монголын амьдралын тухай богино бичвэр."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("A herder's year", "Малчин айлын жил"),
        bi(
          "Миний нэр Цэцгээ. Би гучин таван настай, малчин. Бид нөхөр, хоёр хүүхэдтэйгээ Хангайн нутагт амьдардаг. Манайх таван хошуу мал малладаг: хоёр зуун хонь, жаран ямаа, дөчин үхэр, тавин адуу, арав гаруй тэмээтэй.\n\nХавар мал төллөдөг. Зун бид голын ойролцоо зуслан дээр амьдардаг. Өглөө эрт босоод, үнээгээ саана. Зуны оройд Наадам үзэхээр сумын төв рүү явдаг. Намар мах бэлтгэж, өвс хадна. Өвөл бид өвөлжөөндөө байдаг. Өвөл хасах гучин хэм хүртэл хүйтэн болдог ч, бид гэртээ дулаахан цай уудаг.\n\nӨнгөрсөн жил би хотод очиж байсан. Хот надад хэтэрхий шуугиантай санагдсан. Хэрвээ та хөдөө очвол, манайд зочилж ирээрэй. Айраг, цай, бууз бэлэн байх болно!\n\nTranslation: My name is Tsetsge. I am thirty-five and a herder. With my husband and our two children we live in the Khangai region. Our family keeps the five kinds of livestock: two hundred sheep, sixty goats, forty cattle, fifty horses and more than ten camels. In spring the animals give birth. In summer we live at the summer camp near the river. We get up early in the morning and milk the cows. In the summer evenings we go to the district centre to watch Naadam. In autumn we prepare meat and cut hay. In winter we stay at the winter camp. Winter can be as cold as minus thirty, but we drink warm tea at home. Last year I went to the city. The city seemed too noisy to me. If you go to the countryside, come and visit us. Airag, tea and buuz will be ready!",
          "Миний нэр Цэцгээ. Би гучин таван настай, малчин. Бид нөхөр, хоёр хүүхэдтэйгээ Хангайн нутагт амьдардаг. Манайх таван хошуу мал малладаг: хоёр зуун хонь, жаран ямаа, дөчин үхэр, тавин адуу, арав гаруй тэмээтэй.\n\nХавар мал төллөдөг. Зун бид голын ойролцоо зуслан дээр амьдардаг. Өглөө эрт босоод, үнээгээ саана. Зуны оройд Наадам үзэхээр сумын төв рүү явдаг. Намар мах бэлтгэж, өвс хадна. Өвөл бид өвөлжөөндөө байдаг. Өвөл хасах гучин хэм хүртэл хүйтэн болдог ч, бид гэртээ дулаахан цай уудаг.\n\nӨнгөрсөн жил би хотод очиж байсан. Хот надад хэтэрхий шуугиантай санагдсан. Хэрвээ та хөдөө очвол, манайд зочилж ирээрэй. Айраг, цай, бууз бэлэн байх болно!",
        ),
      ),
      text(
        bi("Reading tips", "Унших зөвлөгөө"),
        bi(
          "Underline every verb and say which ending it has: амьдардаг (habit), малладаг (habit), очиж байсан (experience), очвол (if), үзэхээр (purpose), хүртэл (until). Find the comitative: хүүхэдтэйгээ (with her children), тэмээтэй (having camels). Find the own ending -аа: үнээгээ, өвөлжөөндөө.",
          "Үйл үг бүрт зураас зурж, ямар нөхцөлтэйг хэлээрэй: амьдардаг, малладаг (зуршил), очиж байсан (туршлага), очвол (хэрвээ), үзэхээр (зорилго), хүртэл. Хамтын тийн ялгал: хүүхэдтэйгээ, тэмээтэй. Өөрийн -аа: үнээгээ, өвөлжөөндөө.",
        ),
      ),
      note(
        bi(
          "Хадна is from хадах (to mow, to cut hay). сумын төв is the centre of a сум, the smallest administrative unit of a province (аймаг).",
          "“Хадна” нь “хадах” (өвс хадах). “Сумын төв” бол аймгийн дэд нэгж болох сумын төв.",
        ),
      ),
    ],
    vocabulary: [
      v("төллөх", "töllökh", "to give birth (livestock)"),
      v("өвс хадах", "övs khadakh", "to cut hay"),
      v("сум", "sum", "district (administrative unit)"),
      v("аймаг", "aimag", "province"),
      v("шуугиантай", "shuugiantai", "noisy"),
      v("санагдах", "sanagdakh", "to seem, to feel"),
      v("бэлэн", "belen", "ready"),
      v("дулаахан", "dulaakhan", "warm, pleasantly warm"),
    ],
    examples: [
      ex("Хавар мал төллөдөг.", "Khavar mal töllödög.", "In spring the animals give birth."),
      ex("Би нөхөр, хоёр хүүхэдтэйгээ амьдардаг.", "Bi nökhör, khoyor khüükhedteigee amidardag.", "I live with my husband and two children."),
      ex("Хэрвээ та хөдөө очвол, манайд зочилж ирээрэй.", "Khervee ta khödöö ochvol, manaid zochilj ireerei.", "If you go to the countryside, come and visit us."),
      ex("Хот надад хэтэрхий шуугиантай санагдсан.", "Khot nadad kheterkhii shuugiantai sanagdsan.", "The city seemed too noisy to me."),
    ],
    quiz: quiz([
      q("q1", bi("How many sheep does Цэцгээ have?", "Цэцгээ хэдэн хонь малладаг вэ?"), [bi("Sixty", "Жаран"), bi("Forty", "Дөчин"), bi("Two hundred", "Хоёр зуу")], 2),
      q("q2", bi("Why do they go to the district centre in summer?", "Зун яагаад сумын төв рүү явдаг вэ?"), [bi("To watch Naadam", "Наадам үзэхээр"), bi("To buy a deel", "Дээл авахаар"), bi("To see a doctor", "Эмчид үзүүлэхээр")], 0),
      q("q3", bi("What happens in autumn?", "Намар юу хийдэг вэ?"), [bi("They give birth to lambs", "Мал төллөдөг"), bi("They prepare meat and cut hay", "Мах бэлтгэж, өвс хадна"), bi("They go to the winter camp only", "Зөвхөн өвөлжөөнд очдог")], 1),
      q("q4", bi("What does she think of the city?", "Тэр хотыг ямар гэж бодсон бэ?"), [bi("Too expensive", "Хэтэрхий үнэтэй"), bi("Too far", "Хэтэрхий хол"), bi("Too noisy", "Хэтэрхий шуугиантай")], 2),
    ]),
  },
);

const assessment = lesson(
  "a2-assessment",
  bi("A2 assessment", "A2 шалгалт"),
  bi("The final test of the level.", "Түвшний төгсгөлийн шалгалт."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("The final A2 test", "A2 төгсгөлийн шалгалт"),
        bi(
          "This test has 10 questions about the whole level: the past, future and habitual tenses, wishes and plans, comparison, polite requests, purpose (-хаар), the conditional (-вал), experience (-ж байсан), the comitative (-тай), directions, celebrations and the five kinds of livestock. You need 70% to pass (7 out of 10).\n\nTake your time, read each option aloud, and think about the ending before you choose. If you miss a question, go back to the lesson it comes from and try the test again after a few days.",
          "Энэ шалгалтад түвшнийг бүхэлд нь хамарсан 10 асуулт байна: өнгөрсөн, ирээдүй, зуршлын цаг, хүсэл, төлөвлөгөө, харьцуулалт, эелдэг хүсэлт, зорилго (-хаар), нөхцөл (-вал), туршлага (-ж байсан), хамтын тийн ялгал (-тай), чиглэл, баяр ёслол, таван хошуу мал. Тэнцэхэд 70% (10-аас 7) хэрэгтэй.\n\nЯарахгүйгээр, хариулт бүрийг чангаар уншаад нөхцөлийг нь бодоод сонго. Алдсан асуултын хичээл рүү буцаж үзээд, хэдэн хоногийн дараа дахин өгөөрэй.",
        ),
      ),
    ],
    vocabulary: [
      v("шалгалт", "shalgalt", "test, exam"),
      v("түвшин", "tüvshin", "level"),
      v("тэнцэх", "tentsekh", "to pass"),
      v("давтах", "davtakh", "to repeat, to review"),
      v("хариулт", "khariult", "answer"),
      v("асуулт", "asuult", "question"),
    ],
    examples: [
      ex("Би шалгалт өгөхөөр бэлдэж байна.", "Bi shalgalt ögökhöör beldej baina.", "I am preparing to take an exam."),
      ex("Хэрвээ сайн давтвал, тэнцэнэ.", "Khervee sain davtval, tentsene.", "If you review well, you will pass."),
      ex("Та амжилт хүсье!", "Ta amjilt khüsye!", "Good luck to you!"),
    ],
    quiz: quiz(
      [
        q("q1", bi("“I watched a film yesterday”", "“Би өчигдөр кино үзсэн”"), [s("Би өчигдөр кино үзсэн."), s("Би өчигдөр кино үзнэ."), s("Би өчигдөр кино үзмээр байна.")], 0),
        q("q2", bi("“Ulaanbaatar is bigger than Darkhan”", "Улаанбаатар Дарханаас том гэдгийг аль нь зөв илэрхийлж байна вэ?"), [s("Улаанбаатар Дархантай том."), s("Улаанбаатар Дарханд том."), s("Улаанбаатар Дарханаас том.")], 2),
        q("q3", bi("“Please come in” (орох)", "“Орох”-ын эелдэг хүсэлт"), [s("ороорой"), s("ораарай"), s("орээрэй")], 0),
        q("q4", bi("“I came to learn Mongolian”", "“Монгол хэл сурахаар ирсэн”"), [s("Би монгол хэл сурахоор ирсэн."), s("Би монгол хэл сурахаар ирсэн."), s("Би монгол хэл сурахээр ирсэн.")], 1),
        q("q5", bi("“If it rains, we will stay at home”", "“Хэрвээ бороо орвол…”"), [s("Бороо орвал бид гэртээ байна."), s("Бороо орвэл бид гэртээ байна."), s("Бороо орвол бид гэртээ байна.")], 2),
        q("q6", bi("“I have never ridden a camel”", "“Би хэзээ ч тэмээ унаж байгаагүй”"), [s("Би хэзээ ч тэмээ унаж байгаагүй."), s("Би хэзээ ч тэмээ унасан."), s("Би хэзээ ч тэмээ унахгүй.")], 0),
        q("q7", bi("“with Saraa” (Сараа)", "“Сараа”-тай хамт"), [s("Сараатэй"), s("Сараатай"), s("Сараатой")], 1),
        q("q8", bi("The traditional Tsagaan Sar greeting is…", "Цагаан сарын уламжлалт мэндчилгээ…"), [s("Баяртай!"), s("Сайхан унтаарай!"), s("Амар байна уу? Сайхан шинэлж байна уу?")], 2),
        q("q9", bi("Which one is NOT one of the five kinds of livestock?", "Таван хошуу малд аль нь ороогүй вэ?"), [s("нохой"), s("хонь"), s("ямаа")], 0),
        q("q10", bi("“Turn left and go straight on”", "“Зүүн тийш эргээд чигээрээ яв”"), [s("Баруун тийш эргээд, чигээрээ яваарай."), s("Зүүн тийш эргээд, чигээрээ яваарай."), s("Зүүн тийш эргэсэн, чигээрээ явсан.")], 1),
      ],
      70,
    ),
  },
);

/* ───────────── Modules ───────────── */

export const mongolianA2Part3: Module[] = [
  mod(7, "work-and-study", bi("Work and study", "Ажил ба сургууль"), bi("Jobs, workplaces, studying, and talking about experience.", "Мэргэжил, ажлын байр, суралцах, туршлагаа ярих."), [jobs, atWork, studying, haveYouEver, interview]),
  mod(8, "celebrations", bi("Celebrations", "Баяр ёслол"), bi("Tsagaan Sar, Naadam, birthdays, invitations and good wishes.", "Цагаан сар, Наадам, төрсөн өдөр, урилга, ерөөл."), [tsagaanSar, naadam, birthdays, invitations, atCelebration]),
  mod(9, "nature-and-seasons", bi("Nature, seasons and animals", "Байгаль, улирал, мал"), bi("The four seasons, landscapes, the five kinds of livestock, and weather forecasts.", "Дөрвөн улирал, газар нутаг, таван хошуу мал, цаг агаарын мэдээ."), [seasons, landscapes, livestock, forecast, countrysideTalk]),
  mod(10, "a2-review-and-assessment", bi("Review and A2 assessment", "Давтлага ба A2 шалгалт"), bi("Review the grammar of the level and take the final A2 assessment.", "Түвшний дүрмээ давтаж, A2 шалгалт өгөх."), [reviewTenses, reviewCases, listening, reading, assessment]),
];
