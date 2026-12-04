import type { Bi, Course, Lesson, Module, VocabularyItem } from "../types";
import { bi, lesson, note, q, quiz, text } from "./build";

/*
 * Mongolian — A2 (Elementary).
 *
 * DRAFT CONTENT, NOT PUBLISHED: status "in-development", so the course is listed as "in preparation",
 * its lessons can't be opened on the live site and it can't be bought. It must be checked by a
 * qualified Mongolian teacher before it is published and priced. Modules 1–2 are written; the other
 * lessons have a title and summary only ("planned") and are written in later sessions.
 */

const v = (mn: string, latin: string, en: string): VocabularyItem => ({ mn, latin, en });
const ex = (mn: string, latin: string, en: string) => ({ mn, latin, en });

/** A lesson that has a place in the curriculum but no content yet. */
function planned(slug: string, title: Bi, summary: Bi, minutes = 15): Lesson {
  return { slug, title, summary, minutes, free: false, status: "planned", blocks: [], vocabulary: [], examples: [], media: [], resources: [] };
}

/* ───────────── Module 1: Talking about the past ───────────── */

const timeWords = lesson(
  "yesterday-today-tomorrow",
  bi("Yesterday, today, tomorrow", "Өчигдөр, өнөөдөр, маргааш"),
  bi("The time words you need before talking about the past and the future.", "Өнгөрсөн, ирээдүйн тухай ярихын өмнө хэрэгтэй цаг хугацааны үгс."),
  {
    minutes: 12,
    free: true,
    blocks: [
      text(
        bi("Welcome to A2", "A2 түвшинд тавтай морил"),
        bi(
          "In A1 you learned to read Cyrillic, greet people and talk about the present. A2 takes you further: what you did yesterday, what you will do tomorrow, what you want, and how to handle shopping, travel, health and celebrations.\n\nWe start with the time words. In Mongolian they usually come at the start of the sentence, before the subject or right after it.",
          "A1 түвшинд та кирилл үсэг уншиж, мэндэлж, одоо цагийн тухай ярьж сурсан. A2 түвшинд өчигдөр юу хийснээ, маргааш юу хийхээ, юу хүсч байгаагаа хэлж, дэлгүүр, аялал, эрүүл мэнд, баяр ёслолын үед харилцаж сурна.\n\nЦаг хугацааны үгсээс эхэлье. Монгол хэлэнд эдгээр үг ихэвчлэн өгүүлбэрийн эхэнд, эсвэл өгүүлэгдэхүүний дараа ордог.",
        ),
      ),
      text(
        bi("Parts of the day", "Өдрийн хэсгүүд"),
        bi(
          "өглөө is morning, өдөр is day (and the daytime), орой is evening and шөнө is night. Put a time word in front to make it specific: өнөө орой (this evening), өчигдөр орой (yesterday evening), маргааш өглөө (tomorrow morning).",
          "өглөө, өдөр, орой, шөнө гэсэн үгсийн өмнө цаг заасан үг нэмбэл тодорхой болно: өнөө орой, өчигдөр орой, маргааш өглөө.",
        ),
      ),
      note(
        bi(
          "өнөө means “this” for time: өнөөдөр (today, literally “this day”), өнөө орой (this evening). For weeks and years use энэ: энэ долоо хоног (this week), энэ жил (this year).",
          "Цаг хугацаанд “өнөө” гэж хэрэглэнэ: өнөөдөр, өнөө орой. Долоо хоног, жилд “энэ” гэнэ: энэ долоо хоног, энэ жил.",
        ),
      ),
    ],
    vocabulary: [
      v("өчигдөр", "öchigdör", "yesterday"),
      v("өнөөдөр", "önöödör", "today"),
      v("маргааш", "margaash", "tomorrow"),
      v("уржигдар", "urjigdar", "the day before yesterday"),
      v("нөгөөдөр", "nögöödör", "the day after tomorrow"),
      v("өглөө", "öglöö", "morning"),
      v("орой", "oroi", "evening"),
      v("шөнө", "shönö", "night"),
      v("өнгөрсөн долоо хоног", "öngörsön doloo khonog", "last week"),
      v("ирэх жил", "irekh jil", "next year"),
    ],
    examples: [
      ex("Өнөөдөр ням гараг.", "Önöödör nyam garag.", "Today is Sunday."),
      ex("Маргааш өглөө би ажилтай.", "Margaash öglöö bi ajiltai.", "Tomorrow morning I have work."),
      ex("Өнөө орой чи завтай юу?", "Önöö oroi chi zavtai yuu?", "Are you free this evening?"),
      ex("Ирэх жил би Монголд очно.", "Irekh jil bi Mongold ochno.", "Next year I will go to Mongolia."),
    ],
    quiz: quiz([
      q("q1", bi("What does “өчигдөр” mean?", "“Өчигдөр” гэдэг юу гэсэн үг вэ?"), [bi("Tomorrow", "Маргааш"), bi("Yesterday", "Өчигдөр"), bi("Today", "Өнөөдөр")], 1),
      q("q2", bi("How do you say “this evening”?", "“This evening”-ийг хэрхэн хэлэх вэ?"), [bi("өнөө орой", "өнөө орой"), bi("энэ шөнө өглөө", "энэ шөнө өглөө"), bi("өчигдөр өглөө", "өчигдөр өглөө")], 0),
      q("q3", bi("Which word means “the day after tomorrow”?", "“Нөгөөдөр” аль нь вэ?"), [bi("уржигдар", "уржигдар"), bi("маргааш", "маргааш"), bi("нөгөөдөр", "нөгөөдөр")], 2),
    ]),
  },
);

const pastTense = lesson(
  "the-past-tense",
  bi("What did you do? The past tense", "Юу хийсэн бэ? Өнгөрсөн цаг"),
  bi("Form the everyday past tense with -сан / -сон / -сэн / -сөн, and say what you didn't do.", "-сан/-сон/-сэн/-сөн нөхцлөөр өнгөрсөн цагийг бүтээж, хийгээгүй зүйлээ хэлэх."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("One ending, four shapes", "Нэг нөхцөл, дөрвөн хэлбэр"),
        bi(
          "To say what happened, take the verb stem (the dictionary form without -х) and add -сан, -сон, -сэн or -сөн. Which one depends on vowel harmony, the rule you met in A1:\n\n• stems with а → -сан: явах → явсан (went), сурах → сурсан (learned)\n• stems with о → -сон: очих → очсон (went to), орох → орсон (entered)\n• stems with э, и, ү → -сэн: үзэх → үзсэн (watched), ирэх → ирсэн (came)\n• stems with ө → -сөн: өгөх → өгсөн (gave)\n\nThe verb stays the same for every person: би явсан, чи явсан, тэр явсан.",
          "Болсон үйлийг хэлэхдээ үйл үгийн язгуур дээр (-х-гүй хэлбэр) -сан, -сон, -сэн, -сөн нөхцлийн аль нэгийг эгшгийн зохицлоор залгана:\n\n• а эгшигтэй → -сан: явах → явсан, сурах → сурсан\n• о эгшигтэй → -сон: очих → очсон, орох → орсон\n• э, и, ү эгшигтэй → -сэн: үзэх → үзсэн, ирэх → ирсэн\n• ө эгшигтэй → -сөн: өгөх → өгсөн\n\nҮйл үг бүх биед адилхан: би явсан, чи явсан, тэр явсан.",
        ),
      ),
      text(
        bi("Saying “didn't”", "“...-аагүй” үгүйсгэл"),
        bi(
          "For the negative past, add a long vowel + гүй to the stem: явах → яваагүй (didn't go), очих → очоогүй (didn't go to), үзэх → үзээгүй (didn't watch), өгөх → өгөөгүй (didn't give).",
          "Өнгөрсөн цагийн үгүйсгэлд язгуур дээр урт эгшиг + гүй залгана: явах → яваагүй, очих → очоогүй, үзэх → үзээгүй, өгөх → өгөөгүй.",
        ),
      ),
      note(
        bi(
          "Asking: Юу хийсэн бэ? (What did you do?). The question word is бэ after н, м or в, and вэ after other sounds: Хаана очсон бэ? (Where did you go?) but Хэн бэ? / Юу вэ?",
          "Асуухдаа: Юу хийсэн бэ? н, м, в гийгүүлэгчийн дараа “бэ”, бусад үед “вэ”: Хаана очсон бэ? Юу вэ?",
        ),
      ),
    ],
    vocabulary: [
      v("явсан", "yavsan", "went"),
      v("очсон", "ochson", "went (to a place), visited"),
      v("үзсэн", "üzsen", "watched, saw"),
      v("ирсэн", "irsen", "came"),
      v("идсэн", "idsen", "ate"),
      v("уусан", "uusan", "drank"),
      v("өгсөн", "ögsön", "gave"),
      v("хийсэн", "khiisen", "did, made"),
      v("яваагүй", "yavaagüi", "didn't go"),
      v("үзээгүй", "üzeegüi", "didn't watch"),
    ],
    examples: [
      ex("Би өчигдөр кино үзсэн.", "Bi öchigdör kino üzsen.", "I watched a film yesterday."),
      ex("Чи өчигдөр юу хийсэн бэ?", "Chi öchigdör yuu khiisen be?", "What did you do yesterday?"),
      ex("Бид Хархорин очсон.", "Bid Kharkhorin ochson.", "We went to Kharkhorin."),
      ex("Тэр ажилдаа яваагүй.", "Ter ajildaa yavaagüi.", "He/she didn't go to work."),
      ex("Би энэ киног үзээгүй.", "Bi ene kinog üzeegüi.", "I haven't seen this film."),
    ],
    quiz: quiz([
      q("q1", bi("Past tense of “ирэх” (to come)?", "“Ирэх”-ийн өнгөрсөн цаг?"), [bi("ирсан", "ирсан"), bi("ирсэн", "ирсэн"), bi("ирсон", "ирсон")], 1, bi("и takes the э form: -сэн.", "и эгшигтэй тул -сэн.")),
      q("q2", bi("Past tense of “очих” (to go to)?", "“Очих”-ийн өнгөрсөн цаг?"), [bi("очсон", "очсон"), bi("очсэн", "очсэн"), bi("очсан", "очсан")], 0, bi("The stem has о, so -сон.", "Язгуур о эгшигтэй тул -сон.")),
      q("q3", bi("“I didn't watch” is…", "“Би үзээгүй” гэдэг нь…"), [bi("Би үзсэн.", "Би үзсэн."), bi("Би үзнэ.", "Би үзнэ."), bi("Би үзээгүй.", "Би үзээгүй.")], 2),
    ]),
  },
);

const justNow = lesson(
  "just-happened",
  bi("It just happened: -лаа / -лоо / -лээ / -лөө", "Саяхан болсон үйл: -лаа/-лоо/-лээ/-лөө"),
  bi("The past tense for things that have just happened, used all the time in conversation.", "Дөнгөж болсон үйлийг илэрхийлэх, ярианд байнга хэрэглэдэг өнгөрсөн цаг."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Right now, it's done", "Одоохон болчихлоо"),
        bi(
          "When something has just happened, or you are reporting it as news, Mongolian uses -лаа, -лоо, -лээ or -лөө (again by vowel harmony):\n\n• явах → явлаа (I'm off / I went)\n• ирэх → ирлээ (I'm here / I've come)\n• идэх → идлээ (I've eaten)\n• ойлгох → ойлголоо (I understood, got it)\n• өгөх → өглөө (I gave it)\n\nYou will hear Би ирлээ! when someone walks in, and Ойлголоо! when someone has understood.",
          "Дөнгөж болсон эсвэл шинэ мэдээ болгон хэлж буй үйлд -лаа, -лоо, -лээ, -лөө нөхцлийг эгшгийн зохицлоор хэрэглэнэ:\n\n• явах → явлаа\n• ирэх → ирлээ\n• идэх → идлээ\n• ойлгох → ойлголоо\n• өгөх → өглөө\n\nХүн орж ирэхдээ “Би ирлээ!”, ойлгосон үедээ “Ойлголоо!” гэдэг.",
        ),
      ),
      note(
        bi(
          "Compare: Би өчигдөр ирсэн (I came yesterday: a fact about the past) and Би ирлээ (I've arrived: just now). Note that өглөө can mean “gave” and also “morning”; the sentence makes it clear.",
          "Харьцуулбал: “Би өчигдөр ирсэн” (өнгөрсөн баримт), “Би ирлээ” (дөнгөж сая). “Өглөө” нь “өгөх”-ийн хэлбэр ч, “өглөө” (цаг) ч байж болно; өгүүлбэрээс ялгагдана.",
        ),
      ),
    ],
    vocabulary: [
      v("ирлээ", "irlee", "(I) have come, I'm here"),
      v("явлаа", "yavlaa", "(I'm) off, went"),
      v("ойлголоо", "oilgoloo", "(I) understood, got it"),
      v("дууслаа", "duuslaa", "it's finished"),
      v("эхэллээ", "ekhellee", "it has started"),
      v("цадлаа", "tsadlaa", "I'm full (after eating)"),
      v("сая", "saya", "just now"),
      v("дөнгөж", "döngöj", "only just"),
    ],
    examples: [
      ex("Сайн байна уу, би ирлээ!", "Sain baina uu, bi irlee!", "Hello, I'm here!"),
      ex("Кино эхэллээ.", "Kino ekhellee.", "The film has started."),
      ex("Баярлалаа, би цадлаа.", "Bayarlalaa, bi tsadlaa.", "Thank you, I'm full."),
      ex("Хичээл дууслаа.", "Khicheel duuslaa.", "The lesson is over."),
    ],
    quiz: quiz([
      q("q1", bi("Someone arrives at the door. What do they say?", "Хүн хаалгаар орж ирэхдээ юу гэх вэ?"), [bi("Би ирлээ!", "Би ирлээ!"), bi("Би ирнэ!", "Би ирнэ!"), bi("Би ирээгүй!", "Би ирээгүй!")], 0),
      q("q2", bi("“Ойлголоо” means…", "“Ойлголоо” гэдэг нь…"), [bi("I don't understand", "Би ойлгохгүй байна"), bi("I understood / got it", "Ойлгосон"), bi("Please explain", "Тайлбарлаад өгөөч")], 1),
      q("q3", bi("Which form fits “The lesson is over”: Хичээл …", "“Хичээл …” аль нь тохирох вэ?"), [bi("дуусна", "дуусна"), bi("дуусаагүй", "дуусаагүй"), bi("дууслаа", "дууслаа")], 2),
    ]),
  },
);

const andThen = lesson(
  "and-then",
  bi("And then… linking actions", "Тэгээд… үйлийг холбох"),
  bi("Tell a sequence of events with -аад / -оод / -ээд / -өөд, тэгээд and дараа нь.", "-аад/-оод/-ээд/-өөд, тэгээд, дараа нь гэсэн үгээр дараалсан үйлийг ярих."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Do one thing, then the next", "Нэгийг хийгээд дараагийнх"),
        bi(
          "To join two actions in order (“I got up and had tea”), put -аад, -оод, -ээд or -өөд on the first verb. Only the last verb carries the tense:\n\n• босох → босоод: Би босоод цай уусан. (I got up and drank tea.)\n• идэх → идээд: Бид хоол идээд кино үзсэн. (We ate and then watched a film.)\n• явах → яваад: Тэр дэлгүүр яваад ирсэн. (She went to the shop and came back.)\n• өгөх → өгөөд: Мөнгө өгөөд гарсан. (He paid and left.)",
          "Хоёр үйлийг дарааллаар нь холбохдоо эхний үйл үгэнд -аад, -оод, -ээд, -өөд залгана. Цагийг зөвхөн сүүлчийн үйл үг заана:\n\n• босох → босоод: Би босоод цай уусан.\n• идэх → идээд: Бид хоол идээд кино үзсэн.\n• явах → яваад: Тэр дэлгүүр яваад ирсэн.\n• өгөх → өгөөд: Мөнгө өгөөд гарсан.",
        ),
      ),
      text(
        bi("Story words", "Яриа холбох үгс"),
        bi(
          "Between sentences, use тэгээд (and then, so), дараа нь (after that), эхлээд (first) and эцэст нь (finally). Эхлээд бид Тэрэлж очсон. Дараа нь морь унасан. Эцэст нь гэртээ ирсэн.",
          "Өгүүлбэр хооронд “тэгээд, дараа нь, эхлээд, эцэст нь” гэсэн үгсийг хэрэглэнэ. Эхлээд бид Тэрэлж очсон. Дараа нь морь унасан. Эцэст нь гэртээ ирсэн.",
        ),
      ),
    ],
    vocabulary: [
      v("босох", "bosokh", "to get up"),
      v("гарах", "garakh", "to go out, leave"),
      v("унах", "unakh", "to ride (a horse)"),
      v("тэгээд", "tegeed", "and then, so"),
      v("дараа нь", "daraa ni", "after that"),
      v("эхлээд", "ekhleed", "first"),
      v("эцэст нь", "etsest ni", "finally"),
      v("гэртээ", "gertee", "(to) one's own home"),
    ],
    examples: [
      ex("Би босоод цай уусан.", "Bi bosood tsai uusan.", "I got up and drank tea."),
      ex("Бид хоол идээд кино үзсэн.", "Bid khool ideed kino üzsen.", "We ate and then watched a film."),
      ex("Эхлээд бид Тэрэлж очсон.", "Ekhleed bid Terelj ochson.", "First we went to Terelj."),
      ex("Дараа нь морь унасан.", "Daraa ni mori unasan.", "After that we rode horses."),
      ex("Эцэст нь гэртээ ирсэн.", "Etsest ni gertee irsen.", "Finally we came home."),
    ],
    quiz: quiz([
      q("q1", bi("Complete: Би бос… цай уусан.", "Нөхөж бичнэ үү: Би бос… цай уусан."), [bi("босоод", "босоод"), bi("босээд", "босээд"), bi("босаад", "босаад")], 0, bi("The stem has о: -оод.", "Язгуур о эгшигтэй: -оод.")),
      q("q2", bi("In a chain of verbs, which verb shows the tense?", "Цуваа үйл үгийн аль нь цагийг заадаг вэ?"), [bi("The first", "Эхнийх"), bi("The last", "Сүүлийнх"), bi("All of them", "Бүгд")], 1),
      q("q3", bi("“After that” is…", "“After that” гэдэг нь…"), [bi("эхлээд", "эхлээд"), bi("эцэст нь", "эцэст нь"), bi("дараа нь", "дараа нь")], 2),
    ]),
  },
);

const myWeekend = lesson(
  "my-weekend",
  bi("Conversation: my weekend", "Яриа: миний амралтын өдөр"),
  bi("Put the module together: ask and tell what you did at the weekend.", "Бүлгээ нэгтгэх: амралтын өдрөөр юу хийснээ асууж, ярих."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Сараа: Сайн уу, Бат! Амралтын өдрөөр юу хийсэн бэ?\nБат: Бямба гарагт найзуудтайгаа Тэрэлж очсон. Морь унаад, гэрт хоол идсэн.\nСараа: Ямар сайхан бэ! Цаг агаар ямар байсан бэ?\nБат: Нартай, гэхдээ орой хүйтэн байсан. Чи юу хийсэн бэ?\nСараа: Би гэртээ байсан. Ном уншаад, ээждээ туслаад, орой кино үзсэн.\nБат: Ямар кино үзсэн бэ?\nСараа: Монгол кино. Маш сайхан байсан!",
          "Сараа: Сайн уу, Бат! Амралтын өдрөөр юу хийсэн бэ?\nБат: Бямба гарагт найзуудтайгаа Тэрэлж очсон. Морь унаад, гэрт хоол идсэн.\nСараа: Ямар сайхан бэ! Цаг агаар ямар байсан бэ?\nБат: Нартай, гэхдээ орой хүйтэн байсан. Чи юу хийсэн бэ?\nСараа: Би гэртээ байсан. Ном уншаад, ээждээ туслаад, орой кино үзсэн.\nБат: Ямар кино үзсэн бэ?\nСараа: Монгол кино. Маш сайхан байсан!",
        ),
      ),
      text(
        bi("What to notice", "Анхаарах зүйл"),
        bi(
          "• байсан is the past of байх (to be): Хүйтэн байсан (It was cold).\n• -тайгаа means “with my own…”: найзуудтайгаа (with my friends).\n• -д / -т marks a time or place: Бямба гарагт (on Saturday), гэрт (in the ger).\n• Ямар сайхан бэ! (How nice!) is a common reaction.",
          "• “байсан” нь “байх”-ын өнгөрсөн цаг: Хүйтэн байсан.\n• “-тайгаа” нь “өөрийн …-тай хамт” гэсэн утгатай: найзуудтайгаа.\n• “-д/-т” нь цаг, байрыг заана: Бямба гарагт, гэрт.\n• “Ямар сайхан бэ!” гэж байнга хэлдэг.",
        ),
      ),
      note(
        bi(
          "Practice: answer Сараа's question about your own last weekend, using at least three verbs and тэгээд or дараа нь.",
          "Дасгал: Сараагийн асуултад өөрийнхөө өнгөрсөн амралтын өдрийн тухай гурваас доошгүй үйл үг, “тэгээд” эсвэл “дараа нь” ашиглан хариулаарай.",
        ),
      ),
    ],
    vocabulary: [
      v("амралтын өдөр", "amraltyn ödör", "day off, weekend day"),
      v("бямба гараг", "byamba garag", "Saturday"),
      v("найз", "naiz", "friend"),
      v("байсан", "baisan", "was, were"),
      v("цаг агаар", "tsag agaar", "weather"),
      v("нартай", "nartai", "sunny"),
      v("хүйтэн", "khüiten", "cold"),
      v("туслах", "tuslakh", "to help"),
      v("Ямар сайхан бэ!", "Yamar saikhan be!", "How nice!"),
    ],
    examples: [
      ex("Амралтын өдрөөр юу хийсэн бэ?", "Amraltyn ödröör yuu khiisen be?", "What did you do at the weekend?"),
      ex("Бямба гарагт найзуудтайгаа Тэрэлж очсон.", "Byamba garagt naizuudtaigaa Terelj ochson.", "On Saturday I went to Terelj with my friends."),
      ex("Цаг агаар ямар байсан бэ?", "Tsag agaar yamar baisan be?", "What was the weather like?"),
      ex("Нартай, гэхдээ орой хүйтэн байсан.", "Nartai, gekhdee oroi khüiten baisan.", "Sunny, but it was cold in the evening."),
    ],
    quiz: quiz([
      q("q1", bi("Where did Бат go on Saturday?", "Бат бямба гарагт хаашаа явсан бэ?"), [bi("To Terelj", "Тэрэлж"), bi("To the cinema", "Кино театр"), bi("To work", "Ажилдаа")], 0),
      q("q2", bi("What did Сараа do in the evening?", "Сараа орой юу хийсэн бэ?"), [bi("Rode a horse", "Морь унасан"), bi("Watched a film", "Кино үзсэн"), bi("Went to Terelj", "Тэрэлж очсон")], 1),
      q("q3", bi("“It was cold” is…", "“It was cold” гэдэг нь…"), [bi("Хүйтэн байна.", "Хүйтэн байна."), bi("Хүйтэн байх.", "Хүйтэн байх."), bi("Хүйтэн байсан.", "Хүйтэн байсан.")], 2),
    ]),
  },
);

/* ───────────── Module 2: Plans and wishes ───────────── */

const future = lesson(
  "the-future-tense",
  bi("What will you do? The future tense", "Юу хийх вэ? Ирээдүй цаг"),
  bi("Say what you will do with -на / -но / -нэ / -нө, and how to say “won't”.", "-на/-но/-нэ/-нө нөхцлөөр хийх үйлээ хэлж, “-хгүй” үгүйсгэлийг сурах."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Present-future in -на", "-на нөхцөлтэй одоо-ирээдүй цаг"),
        bi(
          "The ending -на / -но / -нэ / -нө (by vowel harmony) is used for things you will do, and also for habits:\n\n• явах → явна (will go)\n• очих → очно (will go to)\n• ирэх → ирнэ (will come)\n• өгөх → өгнө (will give)\n\nWith a time word it is clearly future: Би маргааш явна (I'll go tomorrow). With a habit word it is a habit: Би өдөр бүр гүйнэ (I run every day).",
          "-на/-но/-нэ/-нө нөхцөл (эгшгийн зохицлоор) хийх үйл болон дадал зуршлыг илэрхийлнэ:\n\n• явах → явна\n• очих → очно\n• ирэх → ирнэ\n• өгөх → өгнө\n\nЦаг заасан үгтэй бол ирээдүй: Би маргааш явна. Дадлыг заасан үгтэй бол зуршил: Би өдөр бүр гүйнэ.",
        ),
      ),
      text(
        bi("“Won't” and questions", "Үгүйсгэл ба асуулт"),
        bi(
          "For the negative, use the -х form + гүй: явахгүй (won't go), ирэхгүй (won't come). To ask, add уу / үү after the -х form: Маргааш ирэх үү? (Will you come tomorrow?) — or use a question word with вэ / бэ: Хэзээ ирэх вэ? (When will you come?)",
          "Үгүйсгэлд -х хэлбэр + гүй: явахгүй, ирэхгүй. Асуухдаа -х хэлбэрийн дараа уу/үү: Маргааш ирэх үү? Асуух үгтэй бол вэ/бэ: Хэзээ ирэх вэ?",
        ),
      ),
    ],
    vocabulary: [
      v("явна", "yavna", "will go"),
      v("ирнэ", "irne", "will come"),
      v("очно", "ochno", "will go to, will visit"),
      v("өгнө", "ögnö", "will give"),
      v("явахгүй", "yavakhgüi", "won't go"),
      v("хэзээ", "khezee", "when"),
      v("өдөр бүр", "ödör bür", "every day"),
      v("дараа", "daraa", "later, after"),
    ],
    examples: [
      ex("Би маргааш Улаанбаатар явна.", "Bi margaash Ulaanbaatar yavna.", "I'll go to Ulaanbaatar tomorrow."),
      ex("Чи хэзээ ирэх вэ?", "Chi khezee irekh ve?", "When will you come?"),
      ex("Бид ирэх долоо хоногт очно.", "Bid irekh doloo khonogt ochno.", "We'll visit next week."),
      ex("Тэр өнөөдөр ажилдаа явахгүй.", "Ter önöödör ajildaa yavakhgüi.", "He/she won't go to work today."),
    ],
    quiz: quiz([
      q("q1", bi("Future of “ирэх” (to come)?", "“Ирэх”-ийн ирээдүй цаг?"), [bi("ирнэ", "ирнэ"), bi("ирна", "ирна"), bi("ирсэн", "ирсэн")], 0),
      q("q2", bi("“I won't go” is…", "“I won't go” гэдэг нь…"), [bi("Би явна.", "Би явна."), bi("Би явахгүй.", "Би явахгүй."), bi("Би яваагүй.", "Би яваагүй.")], 1, bi("яваагүй is the past: “didn't go”.", "“Яваагүй” нь өнгөрсөн цаг.")),
      q("q3", bi("How do you ask “When will you come?”", "“When will you come?” гэж хэрхэн асуух вэ?"), [bi("Хэзээ ирсэн бэ?", "Хэзээ ирсэн бэ?"), bi("Хаана ирэх вэ?", "Хаана ирэх вэ?"), bi("Хэзээ ирэх вэ?", "Хэзээ ирэх вэ?")], 2),
    ]),
  },
);

const wanting = lesson(
  "i-would-like",
  bi("I'd like to…: -маар байна", "Би …-маар байна: хүсэл"),
  bi("Say what you want to do, politely, with -маар / -моор / -мээр / -мөөр байна.", "-маар/-моор/-мээр/-мөөр байна гэж хүслээ эелдгээр хэлэх."),
  {
    minutes: 13,
    blocks: [
      text(
        bi("Wanting to do something", "Ямар нэг юм хийх хүсэл"),
        bi(
          "Add -маар, -моор, -мээр or -мөөр to the verb stem, then байна:\n\n• явах → явмаар байна (I'd like to go)\n• харах → хармаар байна (I'd like to see)\n• очих → очмоор байна (I'd like to visit)\n• идэх → идмээр байна (I'd like to eat)\n• өгөх → өгмөөр байна (I'd like to give)\n\nThis is the natural, polite way to say what you want: Би цай уумаар байна (I'd like some tea, literally “I'd like to drink tea”).",
          "Үйл үгийн язгуур дээр -маар, -моор, -мээр, -мөөр залгаад “байна” гэнэ:\n\n• явах → явмаар байна\n• харах → хармаар байна\n• очих → очмоор байна\n• идэх → идмээр байна\n• өгөх → өгмөөр байна\n\nХүслээ эелдгээр хэлэх энгийн арга: Би цай уумаар байна.",
        ),
      ),
      note(
        bi(
          "Asking someone: Юу идмээр байна? (What would you like to eat?) Not wanting: Би явмааргүй байна (I don't feel like going).",
          "Бусдаас асуухдаа: Юу идмээр байна? Хүсэхгүй бол: Би явмааргүй байна.",
        ),
      ),
    ],
    vocabulary: [
      v("уумаар байна", "uumaar baina", "would like to drink"),
      v("идмээр байна", "idmeer baina", "would like to eat"),
      v("явмаар байна", "yavmaar baina", "would like to go"),
      v("хармаар байна", "kharmaar baina", "would like to see"),
      v("очмоор байна", "ochmoor baina", "would like to visit"),
      v("амрах", "amrakh", "to rest"),
      v("явмааргүй байна", "yavmaargüi baina", "don't feel like going"),
    ],
    examples: [
      ex("Би цай уумаар байна.", "Bi tsai uumaar baina.", "I'd like some tea."),
      ex("Та юу идмээр байна?", "Ta yuu idmeer baina?", "What would you like to eat?"),
      ex("Би Говь хармаар байна.", "Bi Govi kharmaar baina.", "I'd like to see the Gobi."),
      ex("Өнөөдөр би амармаар байна.", "Önöödör bi amarmaar baina.", "Today I'd like to rest."),
    ],
    quiz: quiz([
      q("q1", bi("“I'd like to eat” is…", "“I'd like to eat” гэдэг нь…"), [bi("идмээр байна", "идмээр байна"), bi("идмаар байна", "идмаар байна"), bi("идсэн", "идсэн")], 0),
      q("q2", bi("Which ending goes with “очих”?", "“Очих”-д аль нөхцөл залгах вэ?"), [bi("-маар", "-маар"), bi("-моор", "-моор"), bi("-мээр", "-мээр")], 1),
      q("q3", bi("“I don't feel like going” is…", "“I don't feel like going” гэдэг нь…"), [bi("Би явна.", "Би явна."), bi("Би явмаар байна.", "Би явмаар байна."), bi("Би явмааргүй байна.", "Би явмааргүй байна.")], 2),
    ]),
  },
);

const plans = lesson(
  "my-plans",
  bi("Plans: -х гэж байна", "Төлөвлөгөө: -х гэж байна"),
  bi("Talk about what you are going to do, and your plans for a trip.", "Хийх гэж буй зүйл болон аяллын төлөвлөгөөгөө ярих."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Going to…", "…-х гэж байна"),
        bi(
          "For an intention or a plan (“I'm going to…”), use the -х form of the verb + гэж байна:\n\n• Би Хөвсгөл явах гэж байна. (I'm going to go to Khövsgöl.)\n• Бид зуны амралтаараа аялах гэж байна. (We're going to travel in the summer holidays.)\n\nFor a firm plan you can also say -хаар төлөвлөж байна (I'm planning to…): Би ирэх сард Монголд очихоор төлөвлөж байна.",
          "Зорилго, төлөвлөгөөг хэлэхдээ үйл үгийн -х хэлбэр + “гэж байна”:\n\n• Би Хөвсгөл явах гэж байна.\n• Бид зуны амралтаараа аялах гэж байна.\n\nТодорхой төлөвлөгөөнд “-хаар төлөвлөж байна” гэж болно: Би ирэх сард Монголд очихоор төлөвлөж байна.",
        ),
      ),
      text(
        bi("How long?", "Хэр удаан?"),
        bi(
          "Хэр удаан? or Хэд хоног? asks how long. Answer with a number + хоног (days), долоо хоног (weeks) or сар (months): Хоёр долоо хоног (two weeks).",
          "“Хэр удаан?”, “Хэд хоног?” гэж хугацааг асууна. Тоо + хоног, долоо хоног, сар гэж хариулна: Хоёр долоо хоног.",
        ),
      ),
    ],
    vocabulary: [
      v("аялах", "ayalakh", "to travel"),
      v("төлөвлөгөө", "tölövlögöö", "plan"),
      v("төлөвлөх", "tölövlökh", "to plan"),
      v("зун", "zun", "summer"),
      v("амралт", "amralt", "holiday, vacation"),
      v("хоног", "khonog", "day (24 hours, in durations)"),
      v("сар", "sar", "month"),
      v("хэр удаан", "kher udaan", "how long"),
    ],
    examples: [
      ex("Би Хөвсгөл явах гэж байна.", "Bi Khövsgöl yavakh gej baina.", "I'm going to go to Khövsgöl."),
      ex("Та хэр удаан байх вэ?", "Ta kher udaan baikh ve?", "How long will you stay?"),
      ex("Хоёр долоо хоног байна.", "Khoyor doloo khonog baina.", "I'll stay two weeks."),
      ex("Бид зуны амралтаараа аялах гэж байна.", "Bid zuny amraltaaraa ayalakh gej baina.", "We're going to travel in the summer holidays."),
    ],
    quiz: quiz([
      q("q1", bi("“I'm going to go to Khövsgöl” is…", "“I'm going to go to Khövsgöl” гэдэг нь…"), [bi("Би Хөвсгөл явах гэж байна.", "Би Хөвсгөл явах гэж байна."), bi("Би Хөвсгөл явсан.", "Би Хөвсгөл явсан."), bi("Би Хөвсгөл яваагүй.", "Би Хөвсгөл яваагүй.")], 0),
      q("q2", bi("How do you ask “How long?”", "“How long?” гэж хэрхэн асуух вэ?"), [bi("Хэзээ?", "Хэзээ?"), bi("Хэр удаан?", "Хэр удаан?"), bi("Хаана?", "Хаана?")], 1),
      q("q3", bi("“сар” means…", "“Сар” гэдэг нь…"), [bi("week", "долоо хоног"), bi("year", "жил"), bi("month", "сар")], 2),
    ]),
  },
);

const canMay = lesson(
  "can-and-may",
  bi("Can I…? May I…?", "Чадна, болох уу?"),
  bi("Say what you can do with -ж чадна, and ask permission with -ж болох уу.", "-ж чадна гэж чадвараа хэлж, -ж болох уу гэж зөвшөөрөл асуух."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Ability: -ж / -ч чадна", "Чадвар: -ж/-ч чадна"),
        bi(
          "Put -ж (or -ч after a stem ending in в, г, р or с: авах → авч) on the verb stem, then чадна (can) or чадахгүй (can't):\n\n• Би морь унаж чадна. (I can ride a horse.)\n• Би монголоор бага зэрэг ярьж чадна. (I can speak a little Mongolian.)\n• Би сэлж чадахгүй. (I can't swim.)",
          "Үйл үгийн язгуур дээр -ж (в, г, р, с-ээр төгссөн язгуурт -ч: авах → авч) залгаад “чадна” эсвэл “чадахгүй” гэнэ:\n\n• Би морь унаж чадна.\n• Би монголоор бага зэрэг ярьж чадна.\n• Би сэлж чадахгүй.",
        ),
      ),
      text(
        bi("Permission: -ж болох уу?", "Зөвшөөрөл: -ж болох уу?"),
        bi(
          "To ask if something is allowed, use the same -ж form + болох уу? The answer is Болно (yes, you may) or Болохгүй (no, you may not).\n\n• Зураг авч болох уу? (May I take a photo?)\n• Энд сууж болох уу? (May I sit here?)",
          "Зөвшөөрөл асуухдаа -ж хэлбэр + “болох уу?” гэнэ. Хариулт нь “Болно” эсвэл “Болохгүй”.\n\n• Зураг авч болох уу?\n• Энд сууж болох уу?",
        ),
      ),
      note(
        bi(
          "In a family's ger, always ask before taking photos of people or the family altar: Зураг авч болох уу? It is polite and appreciated.",
          "Айлын гэрт хүмүүс болон бурхан шүтээний зураг авахын өмнө заавал “Зураг авч болох уу?” гэж асуугаарай.",
        ),
      ),
    ],
    vocabulary: [
      v("чадах", "chadakh", "to be able to, can"),
      v("чадахгүй", "chadakhgüi", "cannot"),
      v("болох уу?", "bolokh uu?", "may I? is it OK?"),
      v("болно", "bolno", "yes, it's OK"),
      v("болохгүй", "bolokhgüi", "not allowed"),
      v("зураг авах", "zurag avakh", "to take a photo"),
      v("суух", "suukh", "to sit"),
      v("сэлэх", "selekh", "to swim"),
      v("бага зэрэг", "baga zereg", "a little"),
    ],
    examples: [
      ex("Би морь унаж чадна.", "Bi mori unaj chadna.", "I can ride a horse."),
      ex("Би монголоор бага зэрэг ярьж чадна.", "Bi mongoloor baga zereg yarij chadna.", "I can speak a little Mongolian."),
      ex("Зураг авч болох уу?", "Zurag avch bolokh uu?", "May I take a photo?"),
      ex("Болно, болно.", "Bolno, bolno.", "Yes, of course."),
      ex("Энд тамхи татаж болохгүй.", "End tamkhi tataj bolokhgüi.", "Smoking is not allowed here."),
    ],
    quiz: quiz([
      q("q1", bi("“I can ride a horse” is…", "“I can ride a horse” гэдэг нь…"), [bi("Би морь унаж чадна.", "Би морь унаж чадна."), bi("Би морь унасан.", "Би морь унасан."), bi("Би морь унах гэж байна.", "Би морь унах гэж байна.")], 0),
      q("q2", bi("How do you ask “May I take a photo?”", "“May I take a photo?” гэж хэрхэн асуух вэ?"), [bi("Зураг авна.", "Зураг авна."), bi("Зураг авч болох уу?", "Зураг авч болох уу?"), bi("Зураг авсан уу?", "Зураг авсан уу?")], 1),
      q("q3", bi("The answer “Болохгүй” means…", "“Болохгүй” гэдэг хариулт нь…"), [bi("Yes, of course", "Тэгэлгүй яах вэ"), bi("Maybe later", "Магадгүй дараа"), bi("No, it's not allowed", "Үгүй, болохгүй")], 2),
    ]),
  },
);

const meetUp = lesson(
  "making-plans-with-friends",
  bi("Conversation: making plans with a friend", "Яриа: найзтайгаа төлөвлөх"),
  bi("Invite someone, agree on a time and place, and accept or decline politely.", "Урих, цаг, газраа тохирох, эелдгээр зөвшөөрөх эсвэл татгалзах."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Тэмүүлэн: Сайн уу, Номин! Маргааш завтай юу?\nНомин: Өглөө ажилтай. Орой завтай. Яагаад?\nТэмүүлэн: Хамт кино үзэх үү?\nНомин: Тэгье! Ямар кино?\nТэмүүлэн: Шинэ монгол кино гарсан. Би үзмээр байна.\nНомин: За, хэдэн цагт уулзах вэ?\nТэмүүлэн: Долоон цагт кино театрын урд уулзъя.\nНомин: Болж байна. Маргааш уулзъя!",
          "Тэмүүлэн: Сайн уу, Номин! Маргааш завтай юу?\nНомин: Өглөө ажилтай. Орой завтай. Яагаад?\nТэмүүлэн: Хамт кино үзэх үү?\nНомин: Тэгье! Ямар кино?\nТэмүүлэн: Шинэ монгол кино гарсан. Би үзмээр байна.\nНомин: За, хэдэн цагт уулзах вэ?\nТэмүүлэн: Долоон цагт кино театрын урд уулзъя.\nНомин: Болж байна. Маргааш уулзъя!",
        ),
      ),
      text(
        bi("Useful forms", "Хэрэгтэй хэлбэрүүд"),
        bi(
          "• -я / -ъя / -ье means “let's”: уулзъя (let's meet), явъя (let's go), тэгье (let's do that / OK).\n• Хамт … үзэх үү? (Shall we watch … together?) is a friendly invitation.\n• To decline politely: Уучлаарай, би завгүй байна (Sorry, I'm busy). Дараа уулзъя (Let's meet another time).",
          "• -я/-ъя/-ье нь “хамт хийе” гэсэн утга: уулзъя, явъя, тэгье.\n• “Хамт … үзэх үү?” гэж найрсгаар урьдаг.\n• Эелдгээр татгалзахдаа: Уучлаарай, би завгүй байна. Дараа уулзъя.",
        ),
      ),
    ],
    vocabulary: [
      v("завтай", "zavtai", "free (have time)"),
      v("завгүй", "zavgüi", "busy"),
      v("хамт", "khamt", "together"),
      v("уулзах", "uulzakh", "to meet"),
      v("уулзъя", "uulzya", "let's meet"),
      v("тэгье", "tegye", "let's do that, OK"),
      v("кино театр", "kino teatr", "cinema"),
      v("урд", "urd", "in front of"),
      v("Болж байна.", "Bolj baina.", "That works, fine."),
    ],
    examples: [
      ex("Маргааш завтай юу?", "Margaash zavtai yuu?", "Are you free tomorrow?"),
      ex("Хамт кино үзэх үү?", "Khamt kino üzekh üü?", "Shall we watch a film together?"),
      ex("Хэдэн цагт уулзах вэ?", "Kheden tsagt uulzakh ve?", "What time shall we meet?"),
      ex("Долоон цагт уулзъя.", "Doloon tsagt uulzya.", "Let's meet at seven."),
      ex("Уучлаарай, би завгүй байна.", "Uuchlaarai, bi zavgüi baina.", "Sorry, I'm busy."),
    ],
    quiz: quiz([
      q("q1", bi("When is Номин free?", "Номин хэзээ завтай вэ?"), [bi("In the evening", "Орой"), bi("In the morning", "Өглөө"), bi("Not at all", "Огт завгүй")], 0),
      q("q2", bi("Where will they meet?", "Тэд хаана уулзах вэ?"), [bi("At home", "Гэртээ"), bi("In front of the cinema", "Кино театрын урд"), bi("At work", "Ажил дээр")], 1),
      q("q3", bi("“Let's meet” is…", "“Let's meet” гэдэг нь…"), [bi("уулзсан", "уулзсан"), bi("уулзахгүй", "уулзахгүй"), bi("уулзъя", "уулзъя")], 2),
    ]),
  },
);

/* ───────────── Modules 3–10: planned (titles and summaries only, written next) ───────────── */

const mod = (number: number, slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number, title, summary, lessons });

const modules: Module[] = [
  mod(1, "talking-about-the-past", bi("Talking about the past", "Өнгөрсөн цагийн тухай"), bi("Time words, the past tense, things that just happened, and telling a story.", "Цаг хугацааны үгс, өнгөрсөн цаг, саяхан болсон үйл, үйл явдал ярих."), [timeWords, pastTense, justNow, andThen, myWeekend]),
  mod(2, "plans-and-wishes", bi("Plans and wishes", "Төлөвлөгөө ба хүсэл"), bi("The future tense, saying what you'd like, plans, ability and permission.", "Ирээдүй цаг, хүсэл, төлөвлөгөө, чадвар, зөвшөөрөл."), [future, wanting, plans, canMay, meetUp]),
  mod(3, "shopping-and-comparing", bi("Shopping and comparing", "Дэлгүүр хэсэх, харьцуулах"), bi("Clothes and sizes, comparing with -аас илүү, bargaining at the market.", "Хувцас, хэмжээ, -аас илүү харьцуулалт, захад үнэ тохирох."), [
    planned("clothes-and-sizes", bi("Clothes and sizes", "Хувцас ба хэмжээ"), bi("Ask for a size and colour, and try things on.", "Хэмжээ, өнгө асууж, өмсөж үзэх.")),
    planned("bigger-cheaper-better", bi("Bigger, cheaper, better", "Том, хямд, сайн: харьцуулалт"), bi("Compare things with -аас / -ээс илүү.", "-аас/-ээс илүү гэж харьцуулах.")),
    planned("at-the-market", bi("At the market", "Зах дээр"), bi("Narantuul and other markets: asking prices and bargaining.", "Нарантуул зэрэг зах: үнэ асууж, тохирох.")),
    planned("paying-and-receipts", bi("Paying, change and receipts", "Төлбөр, хариулт, баримт"), bi("Cards, cash, change and the e-receipt (И-баримт).", "Карт, бэлэн мөнгө, хариулт, И-баримт.")),
    planned("conversation-buying-a-deel", bi("Conversation: buying a deel", "Яриа: дээл худалдаж авах"), bi("Put it together at a deel shop.", "Дээлийн дэлгүүрт бүгдийг хэрэглэх.")),
  ]),
  mod(4, "health-and-the-body", bi("Health and the body", "Эрүүл мэнд ба бие"), bi("Body parts, saying what hurts, the pharmacy and the doctor.", "Биеийн хэсэг, хаана өвдөж байгаа, эмийн сан, эмч."), [
    planned("the-body", bi("The body", "Хүний бие"), bi("Words for the body and face.", "Бие, нүүрний хэсгийн үгс.")),
    planned("what-hurts", bi("What hurts?", "Хаана өвдөж байна?"), bi("Say what hurts and how you feel.", "Хаана өвдөж, ямар байгаагаа хэлэх.")),
    planned("at-the-pharmacy", bi("At the pharmacy", "Эмийн санд"), bi("Ask for medicine and understand the instructions.", "Эм асууж, хэрэглэх зааврыг ойлгох.")),
    planned("at-the-doctor", bi("At the doctor", "Эмчид"), bi("Describe symptoms and understand advice.", "Шинж тэмдгээ хэлж, зөвлөгөөг ойлгох.")),
    planned("emergencies", bi("Emergencies", "Яаралтай тусламж"), bi("Ask for help and call 103.", "Тусламж хүсэх, 103 руу залгах.")),
  ]),
  mod(5, "travel-and-transport", bi("Travel and transport", "Аялал ба тээвэр"), bi("Tickets, buses and trains, directions, and travelling with -аар.", "Тасалбар, автобус, галт тэрэг, чиглэл, -аар нөхцөл."), [
    planned("by-bus-by-train", bi("By bus, by train: -аар", "Автобусаар, галт тэргээр: -аар"), bi("Say how you travel with the instrumental case.", "Хэрэглүүрийн тийн ялгалаар хэрхэн явахаа хэлэх.")),
    planned("buying-a-ticket", bi("Buying a ticket", "Тасалбар авах"), bi("Times, seats and prices at the station.", "Буудал дээр цаг, суудал, үнэ.")),
    planned("directions-in-the-city", bi("Directions in the city", "Хотод чиглэл асуух"), bi("Turn left, go straight, it's next to…", "Зүүн тийш эргэх, чигээрээ явах, …-ийн хажууд.")),
    planned("in-the-countryside", bi("Travelling in the countryside", "Хөдөө аялах"), bi("Roads, distances and staying with a family.", "Зам, зай, айлд буух.")),
    planned("conversation-a-trip-to-khovsgol", bi("Conversation: a trip to Khövsgöl", "Яриа: Хөвсгөл рүү аялах"), bi("Plan and talk about a real trip.", "Жинхэнэ аяллыг төлөвлөж ярих.")),
  ]),
  mod(6, "home-and-daily-life", bi("Home and daily life", "Гэр орон, өдөр тутмын амьдрал"), bi("Rooms and furniture, whose is it (-ын), chores and routines.", "Өрөө, тавилга, хэний вэ (-ын), гэрийн ажил."), [
    planned("rooms-and-furniture", bi("Rooms and furniture", "Өрөө ба тавилга"), bi("Describe a flat and a ger.", "Байр болон гэрийг тайлбарлах.")),
    planned("whose-is-it", bi("Whose is it? -ын / -ийн", "Хэнийх вэ? -ын/-ийн"), bi("Possession with the genitive case.", "Харьяалахын тийн ялгал.")),
    planned("my-own-reflexive", bi("My own: -аа / -ээ", "Өөрийн: -аа/-ээ"), bi("The reflexive ending: гэртээ, ээжтэйгээ.", "Ерөнхий хамаатуулах: гэртээ, ээжтэйгээ.")),
    planned("housework", bi("Housework", "Гэрийн ажил"), bi("Chores and who does what.", "Гэрийн ажил, хэн юу хийдэг.")),
    planned("conversation-visiting-friends", bi("Conversation: visiting friends at home", "Яриа: найзынд зочлох"), bi("Being a guest in a Mongolian home.", "Монгол айлд зочлох.")),
  ]),
  mod(7, "work-and-study", bi("Work and study", "Ажил ба сургууль"), bi("Jobs, workplaces, studying, and talking about experience.", "Мэргэжил, ажлын байр, суралцах, туршлагаа ярих."), [
    planned("jobs", bi("Jobs", "Мэргэжил"), bi("Say what you do and where you work.", "Юу хийдэг, хаана ажилладгаа хэлэх.")),
    planned("at-work", bi("At work", "Ажил дээр"), bi("Meetings, schedules and colleagues.", "Хурал, цагийн хуваарь, хамт олон.")),
    planned("studying", bi("School and university", "Сургууль, их сургууль"), bi("Subjects, exams and classes.", "Хичээл, шалгалт, анги.")),
    planned("have-you-ever", bi("Have you ever…?", "…-ж байсан уу?"), bi("Experience with -ж байсан.", "-ж байсан хэлбэрээр туршлага ярих.")),
    planned("conversation-a-job-interview", bi("Conversation: a short interview", "Яриа: товч ярилцлага"), bi("Introduce your work and studies.", "Ажил, сургуулиа танилцуулах.")),
  ]),
  mod(8, "celebrations", bi("Celebrations", "Баяр ёслол"), bi("Tsagaan Sar, Naadam, birthdays, invitations and good wishes.", "Цагаан сар, Наадам, төрсөн өдөр, урилга, ерөөл."), [
    planned("tsagaan-sar", bi("Tsagaan Sar, the Lunar New Year", "Цагаан сар"), bi("Greetings, the zolgokh greeting and the feast.", "Золгох ёс, мэндчилгээ, идээ ундаа.")),
    planned("naadam", bi("Naadam", "Наадам"), bi("Wrestling, horse racing and archery.", "Бөх, морин уралдаан, сур харваа.")),
    planned("birthdays-and-wishes", bi("Birthdays and good wishes", "Төрсөн өдөр, ерөөл"), bi("Congratulate and wish someone well.", "Баяр хүргэж, сайн сайхныг ерөөх.")),
    planned("invitations", bi("Invitations", "Урилга"), bi("Invite, accept and thank.", "Урих, зөвшөөрөх, талархах.")),
    planned("conversation-at-a-celebration", bi("Conversation: at a celebration", "Яриа: баярын үеэр"), bi("Join a family celebration.", "Айлын баярт оролцох.")),
  ]),
  mod(9, "nature-and-seasons", bi("Nature, seasons and animals", "Байгаль, улирал, мал"), bi("The four seasons, landscapes, the five kinds of livestock, and weather forecasts.", "Дөрвөн улирал, газар нутаг, таван хошуу мал, цаг агаарын мэдээ."), [
    planned("four-seasons", bi("The four seasons", "Дөрвөн улирал"), bi("Seasons and what people do in each.", "Улирал бүрт юу хийдэг.")),
    planned("landscapes", bi("Mountains, rivers and steppe", "Уул, гол, тал"), bi("Describe Mongolia's landscapes.", "Монголын газар нутгийг тайлбарлах.")),
    planned("five-kinds-of-livestock", bi("The five kinds of livestock", "Таван хошуу мал"), bi("Horses, camels, cattle, sheep and goats.", "Адуу, тэмээ, үхэр, хонь, ямаа.")),
    planned("weather-forecast", bi("The weather forecast", "Цаг агаарын мэдээ"), bi("Understand a simple forecast.", "Энгийн цаг агаарын мэдээ ойлгох.")),
    planned("conversation-life-in-the-countryside", bi("Conversation: life in the countryside", "Яриа: хөдөөгийн амьдрал"), bi("A herder family's year.", "Малчин айлын жил.")),
  ]),
  mod(10, "a2-review-and-assessment", bi("Review and A2 assessment", "Давтлага ба A2 шалгалт"), bi("Review the grammar of the level and take the final A2 assessment.", "Түвшний дүрмээ давтаж, A2 шалгалт өгөх."), [
    planned("review-past-and-future", bi("Review: past and future", "Давтлага: өнгөрсөн, ирээдүй"), bi("All the tenses of A2 in one place.", "A2-ын бүх цаг нэг дор.")),
    planned("review-cases", bi("Review: cases and endings", "Давтлага: тийн ялгал"), bi("-ын, -д, -аас, -аар, -тай together.", "-ын, -д, -аас, -аар, -тай.")),
    planned("listening-practice", bi("Listening practice", "Сонсгол"), bi("Short dialogues with questions.", "Богино яриа, асуулттай.")),
    planned("reading-practice", bi("Reading practice", "Уншлага"), bi("Short texts about life in Mongolia.", "Монголын амьдралын тухай богино бичвэр.")),
    planned("a2-assessment", bi("A2 assessment", "A2 шалгалт"), bi("The final test of the level.", "Түвшний төгсгөлийн шалгалт."), 30),
  ]),
];

export const mongolianA2: Course = {
  slug: "mongolian-elementary-a2",
  category: "language",
  level: "A2",
  status: "in-development",
  review: "draft",
  featured: false,
  title: bi("Mongolian — Elementary A2", "Монгол хэлний суурь шат — A2"),
  subtitle: bi(
    "Talk about the past and your plans, and get by in shops, travel, health and celebrations.",
    "Өнгөрсөн болон төлөвлөгөөнийхөө тухай ярьж, дэлгүүр, аялал, эрүүл мэнд, баяр ёслолын үед харилцана.",
  ),
  description: bi(
    "The next step after A1. Ten modules take you from the past and future tenses to shopping, health, travel, home life, work, celebrations and the countryside, finishing with an A2 assessment. Explanations are in English and Mongolian.",
    "A1-ийн дараагийн алхам. Арван бүлэг нь өнгөрсөн, ирээдүй цагаас эхлээд дэлгүүр, эрүүл мэнд, аялал, гэр орон, ажил, баяр ёслол, хөдөөгийн амьдралыг хамарч, A2 шалгалтаар төгсөнө. Тайлбар нь англи, монгол хэлээр.",
  ),
  image: "/images/terelj-steppe.jpg",
  imageAlt: bi("Open steppe under a wide sky in Terelj", "Тэрэлжийн уудам тал нутаг"),
  teachingLanguages: ["en", "mn"],
  instructor: null,
  outcomes: [
    bi("Talk about what you did with the past tenses", "Өнгөрсөн цагаар хийсэн зүйлээ ярих"),
    bi("Say what you will do, want to do and are planning", "Хийх, хийх хүсэлтэй, төлөвлөж буй зүйлээ хэлэх"),
    bi("Shop, compare and bargain", "Дэлгүүр хэсэх, харьцуулах, үнэ тохирох"),
    bi("Travel by bus and train and ask for directions", "Автобус, галт тэргээр аялж, чиглэл асуух"),
    bi("Take part in Tsagaan Sar, Naadam and family celebrations", "Цагаан сар, Наадам, айлын баярт оролцох"),
  ],
  price: null,
  modules,
};
