import { bi, ex, lesson, note, q, quiz, text, w } from "./build";
import { a2Course, mod } from "./a2-common";
import { englishA2Part2 } from "./english-a2-part2";
import { englishA2Part3 } from "./english-a2-part3";

/* English — A2, for Mongolian speakers. DRAFT, unpublished until reviewed by an English teacher. */

const timeWords = lesson(
  "yesterday-and-last-week",
  bi("Yesterday, last week, ago", "Yesterday, last week, ago: өнгөрсөн цагийн үгс"),
  bi("The time words that go with the past.", "Өнгөрсөн цагтай хамт хэрэглэдэг үгс."),
  {
    minutes: 12,
    free: true,
    blocks: [
      text(
        bi("When did it happen?", "Хэзээ болсон бэ?"),
        bi(
          "yesterday = өчигдөр. last + week / month / year / night = өнгөрсөн (last week, last night). A number + ago means “… ago”: two days ago, a year ago. In English these words usually go at the end of the sentence: I saw her yesterday.",
          "yesterday = өчигдөр. last + week/month/year/night = өнгөрсөн: last week (өнгөрсөн долоо хоног), last night (өчигдөр орой). Тоо + ago = “… өмнө”: two days ago (хоёр өдрийн өмнө), a year ago (нэг жилийн өмнө). Англи хэлэнд эдгээр үг ихэвчлэн өгүүлбэрийн төгсгөлд ордог: I saw her yesterday.",
        ),
      ),
      note(bi("Say “last night”, not “yesterday night”.", "“Yesterday night” биш, “last night” гэж хэлнэ.")),
    ],
    vocabulary: [
      w("yesterday", "естэрдэй", "yesterday", "өчигдөр"),
      w("last night", "ласт найт", "last night", "өчигдөр орой"),
      w("last week", "ласт уик", "last week", "өнгөрсөн долоо хоног"),
      w("last year", "ласт йиэр", "last year", "өнгөрсөн жил"),
      w("two days ago", "тү дэйз эгоу", "two days ago", "хоёр өдрийн өмнө"),
      w("the day before yesterday", "зэ дэй бифор естэрдэй", "the day before yesterday", "уржигдар"),
    ],
    examples: [
      ex("I was at home yesterday.", "ай воз эт хоум естэрдэй", "Би өчигдөр гэртээ байсан."),
      ex("We met last week.", "уи мэт ласт уик", "Бид өнгөрсөн долоо хоногт уулзсан."),
      ex("She arrived two days ago.", "ши эрайвд тү дэйз эгоу", "Тэр хоёр өдрийн өмнө ирсэн."),
    ],
    quiz: quiz([
      q("q1", bi("“Өчигдөр орой” in English is…", "“Өчигдөр орой” англиар…"), [bi("last night", "last night"), bi("yesterday night", "yesterday night"), bi("tomorrow night", "tomorrow night")], 0),
      q("q2", bi("“Гурван жилийн өмнө” is…", "“Гурван жилийн өмнө” нь…"), [bi("three years last", "three years last"), bi("three years ago", "three years ago"), bi("ago three years", "ago three years")], 1),
      q("q3", bi("Where does “yesterday” usually go?", "“Yesterday” ихэвчлэн хаана ордог вэ?"), [bi("Before the verb", "Үйл үгийн өмнө"), bi("After the subject", "Өгүүлэгдэхүүний дараа"), bi("At the end", "Өгүүлбэрийн төгсгөлд")], 2),
    ]),
  },
);

const wasWere = lesson(
  "was-and-were",
  bi("Was and were", "Was ба were"),
  bi("The past of “to be”: I was, you were.", "“To be” үйл үгийн өнгөрсөн цаг."),
  {
    minutes: 12,
    blocks: [
      text(
        bi("am / is → was, are → were", "am/is → was, are → were"),
        bi(
          "I was, he / she / it was; you were, we were, they were. Negative: wasn't, weren't. Question: Was it good? Were you at home?",
          "I was, he/she/it was (байсан); you were, we were, they were. Үгүйсгэл: wasn't, weren't. Асуулт: Was it good? Were you at home? — үйл үгийг урд нь гаргана.",
        ),
      ),
    ],
    vocabulary: [
      w("was", "воз", "was", "байсан (I, he, she, it)"),
      w("were", "вөр", "were", "байсан (you, we, they)"),
      w("wasn't", "возэнт", "was not", "байгаагүй"),
      w("weren't", "вөрнт", "were not", "байгаагүй"),
      w("tired", "тайэрд", "tired", "ядарсан"),
      w("busy", "бизи", "busy", "завгүй"),
    ],
    examples: [
      ex("I was tired yesterday.", "ай воз тайэрд естэрдэй", "Би өчигдөр ядарсан байсан."),
      ex("They weren't at school.", "зэй вөрнт эт скүл", "Тэд сургууль дээр байгаагүй."),
      ex("Was the film good?", "воз зэ филм гүд?", "Кино сайн байсан уу?"),
      ex("Yes, it was.", "ес, ит воз", "Тийм, сайн байсан."),
    ],
    quiz: quiz([
      q("q1", bi("They ___ at home.", "They ___ at home."), [bi("were", "were"), bi("was", "was"), bi("is", "is")], 0),
      q("q2", bi("She ___ busy yesterday.", "She ___ busy yesterday."), [bi("were", "were"), bi("was", "was"), bi("are", "are")], 1),
      q("q3", bi("The question form is…", "Асуулт хэлбэр нь…"), [bi("You were at home?", "You were at home?"), bi("Did you were at home?", "Did you were at home?"), bi("Were you at home?", "Were you at home?")], 2),
    ]),
  },
);

const regular = lesson(
  "past-simple-regular",
  bi("Past simple: -ed", "Past simple: -ed нөхцөл"),
  bi("Regular verbs in the past, and how to say -ed.", "Дүрмийн үйл үгийн өнгөрсөн цаг, -ed-ийг хэрхэн дуудах."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Add -ed", "-ed залгах"),
        bi(
          "Most verbs add -ed: work → worked, play → played, watch → watched. The same form for every person: I worked, she worked, they worked.\n\nSpelling: live → lived (just -d), study → studied (y → ied), stop → stopped (double the last letter).",
          "Ихэнх үйл үгэнд -ed залгана: work → worked, play → played, watch → watched. Бүх биед адилхан: I worked, she worked, they worked.\n\nБичих дүрэм: live → lived (зөвхөн -d), study → studied (y → ied), stop → stopped (сүүлийн үсгийг давхарлана).",
        ),
      ),
      text(
        bi("Three sounds", "Гурван дуудлага"),
        bi(
          "-ed sounds like “т” after k, p, s, sh, ch (worked, stopped), like “д” after most other sounds (played, lived), and like “ид” after t and d (wanted, needed).",
          "-ed нь k, p, s, sh, ch-ийн дараа “т” (worked — уөркт), бусад ихэнх авианы дараа “д” (played — плэйд), t, d-ийн дараа “ид” (wanted — вонтид) гэж дуудагдана.",
        ),
      ),
    ],
    vocabulary: [
      w("worked", "уөркт", "worked", "ажилласан"),
      w("played", "плэйд", "played", "тоглосон"),
      w("watched", "вочт", "watched", "үзсэн"),
      w("studied", "стадид", "studied", "сурсан"),
      w("visited", "визитид", "visited", "очсон, зочилсон"),
      w("cooked", "күкт", "cooked", "хоол хийсэн"),
      w("wanted", "вонтид", "wanted", "хүссэн"),
    ],
    examples: [
      ex("I watched a film last night.", "ай вочт э филм ласт найт", "Би өчигдөр орой кино үзсэн."),
      ex("We visited my grandparents.", "уи визитид май грэндпэрэнтс", "Бид өвөө эмээ дээрээ очсон."),
      ex("She studied English for two years.", "ши стадид инглиш фор тү йиэрз", "Тэр хоёр жил англи хэл сурсан."),
    ],
    quiz: quiz([
      q("q1", bi("Past of “study”?", "“Study”-гийн өнгөрсөн цаг?"), [bi("studied", "studied"), bi("studyed", "studyed"), bi("studed", "studed")], 0),
      q("q2", bi("How does “wanted” end in sound?", "“Wanted”-ын төгсгөл ямар дуудлагатай вэ?"), [bi("“т”", "“т”"), bi("“ид”", "“ид”"), bi("“д”", "“д”")], 1),
      q("q3", bi("Past of “stop”?", "“Stop”-ын өнгөрсөн цаг?"), [bi("stoped", "stoped"), bi("stopd", "stopd"), bi("stopped", "stopped")], 2),
    ]),
  },
);

const irregular = lesson(
  "past-simple-irregular-and-did",
  bi("Irregular verbs and “did”", "Дүрмийн бус үйл үг ба “did”"),
  bi("Went, saw, ate… and how to ask and say “didn't”.", "Went, saw, ate… болон асуулт, үгүйсгэл."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Learn them by heart", "Цээжлэх хэрэгтэй"),
        bi(
          "Some common verbs have their own past form: go → went, see → saw, eat → ate, have → had, do → did, buy → bought, make → made, get → got, come → came. There is no rule; learn them as pairs.",
          "Зарим түгээмэл үйл үг өөрийн гэсэн өнгөрсөн хэлбэртэй: go → went, see → saw, eat → ate, have → had, do → did, buy → bought, make → made, get → got, come → came. Дүрэмгүй тул хосоор нь цээжилнэ.",
        ),
      ),
      text(
        bi("Questions and negatives with did", "did-тэй асуулт, үгүйсгэл"),
        bi(
          "For questions and negatives, use did / didn't + the base verb (never the past form): Did you go? (not “Did you went?”). I didn't see it. What did you do?",
          "Асуулт, үгүйсгэлд did / didn't + үйл үгийн үндсэн хэлбэр (өнгөрсөн хэлбэр биш!): Did you go? (“Did you went?” биш). I didn't see it. What did you do?",
        ),
      ),
    ],
    vocabulary: [
      w("went", "вэнт", "went (go)", "явсан"),
      w("saw", "соо", "saw (see)", "харсан"),
      w("ate", "эйт", "ate (eat)", "идсэн"),
      w("had", "хэд", "had (have)", "байсан, идсэн (хоол)"),
      w("bought", "боот", "bought (buy)", "худалдаж авсан"),
      w("came", "кэйм", "came (come)", "ирсэн"),
      w("didn't", "диднт", "did not", "…-аагүй"),
    ],
    examples: [
      ex("We went to Terelj.", "уи вэнт ту тэрэлж", "Бид Тэрэлж явсан."),
      ex("I bought a new phone.", "ай боот э нью фоун", "Би шинэ утас авсан."),
      ex("Did you see the match?", "дид ю си зэ мэч?", "Чи тэмцээнийг үзсэн үү?"),
      ex("No, I didn't.", "ноу, ай диднт", "Үгүй, үзээгүй."),
    ],
    quiz: quiz([
      q("q1", bi("Past of “go”?", "“Go”-гийн өнгөрсөн цаг?"), [bi("went", "went"), bi("goed", "goed"), bi("gone", "gone")], 0),
      q("q2", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("Did you went?", "Did you went?"), bi("Did you go?", "Did you go?"), bi("You did go?", "You did go?")], 1),
      q("q3", bi("“Би хараагүй” is…", "“Би хараагүй” нь…"), [bi("I didn't saw it.", "I didn't saw it."), bi("I not see it.", "I not see it."), bi("I didn't see it.", "I didn't see it.")], 2),
    ]),
  },
);

const weekend = lesson(
  "conversation-my-weekend",
  bi("Conversation: my weekend", "Яриа: миний амралтын өдөр"),
  bi("Ask and tell what you did at the weekend.", "Амралтын өдрөөр юу хийснээ асууж, ярих."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Anna: Hi Bat! How was your weekend?\nBat: It was great, thanks. I went to Terelj with my friends.\nAnna: Nice! What did you do there?\nBat: We rode horses and stayed in a ger. In the evening we cooked khorkhog.\nAnna: That sounds amazing. Was it cold?\nBat: Yes, a little. What about you?\nAnna: I stayed at home. I read a book and watched a film.",
          "Anna: Hi Bat! How was your weekend? (Амралтын өдөр чинь ямар байв?)\nBat: It was great, thanks. I went to Terelj with my friends. (Найзуудтайгаа Тэрэлж явсан.)\nAnna: Nice! What did you do there? (Тэнд юу хийсэн бэ?)\nBat: We rode horses and stayed in a ger. In the evening we cooked khorkhog. (Морь унаж, гэрт хоносон. Орой хорхог хийсэн.)\nAnna: That sounds amazing. Was it cold? (Гоё байна. Хүйтэн байсан уу?)\nBat: Yes, a little. What about you? (Бага зэрэг. Чи яасан бэ?)\nAnna: I stayed at home. I read a book and watched a film. (Гэртээ байсан. Ном уншаад кино үзсэн.)",
        ),
      ),
      note(bi("rode is the past of ride, read (past) is said “рэд”.", "rode нь ride-ын өнгөрсөн цаг. Өнгөрсөн цагийн read-ийг “рэд” гэж дуудна.")),
    ],
    vocabulary: [
      w("How was your weekend?", "хау воз ёр уикэнд?", "How was your weekend?", "Амралтын өдөр чинь ямар байв?"),
      w("great", "грэйт", "great", "гайхалтай"),
      w("rode", "роуд", "rode (ride)", "унасан"),
      w("stayed", "стэйд", "stayed", "байсан, хоносон"),
      w("What about you?", "вот эбаут ю?", "What about you?", "Чи яасан бэ?"),
      w("It sounds amazing.", "ит саундз эмэйзинг", "It sounds amazing.", "Гоё сонсогдож байна."),
    ],
    examples: [
      ex("How was your weekend?", "хау воз ёр уикэнд?", "Амралтын өдөр чинь ямар байв?"),
      ex("I went to Terelj with my friends.", "ай вэнт ту тэрэлж уиз май фрэндз", "Би найзуудтайгаа Тэрэлж явсан."),
      ex("What did you do there?", "вот дид ю ду зэр?", "Тэнд юу хийсэн бэ?"),
      ex("I stayed at home.", "ай стэйд эт хоум", "Би гэртээ байсан."),
    ],
    quiz: quiz([
      q("q1", bi("Where did Bat go?", "Бат хаашаа явсан бэ?"), [bi("Terelj", "Тэрэлж"), bi("London", "Лондон"), bi("Nowhere", "Хаашаа ч")], 0),
      q("q2", bi("What did Anna do?", "Анна юу хийсэн бэ?"), [bi("Rode a horse", "Морь унасан"), bi("Read and watched a film", "Ном уншиж, кино үзсэн"), bi("Cooked khorkhog", "Хорхог хийсэн")], 1),
      q("q3", bi("“How was your weekend?” asks about…", "“How was your weekend?” юуг асууж байна вэ?"), [bi("next weekend", "дараагийн амралт"), bi("today", "өнөөдөр"), bi("last weekend", "өнгөрсөн амралтын өдөр")], 2),
    ]),
  },
);

export const englishA2 = a2Course({
  slug: "english-elementary-a2",
  category: "english",
  subject: "en",
  language: bi("English", "Англи"),
  subtitle: bi("Talk about the past and your plans, and get by in shops, travel and at the doctor.", "Өнгөрсөн, төлөвлөгөөнийхөө тухай ярьж, дэлгүүр, аялал, эмчид харилцана."),
  image: "/images/english/london-thames.jpg",
  imageAlt: bi("The Thames in London", "Лондон дахь Темза гол"),
  firstModule: mod(1, "the-past", bi("The past", "Өнгөрсөн цаг"), bi("Time words, was / were, regular and irregular verbs, did.", "Цагийн үгс, was/were, дүрмийн ба дүрмийн бус үйл үг, did."), [timeWords, wasWere, regular, irregular, weekend]),
  // Owner's price (2026-12-07): $30 per English level; all levels together $150.
  price: { usd: 30, mnt: 104000 },
  rest: [...englishA2Part2, ...englishA2Part3],
});
