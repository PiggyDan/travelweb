import type { Lesson } from "../types";
import { bi, commonsAudio, lesson, note, q, quiz, text } from "./build";

/*
 * Mongolian for Beginners — A1, modules 8–12. DRAFT CONTENT, same review status as the course.
 */

export const howMuchIsIt: Lesson = lesson(
  "how-much-is-it",
  bi("How much is it?", "Энэ хэд вэ?"),
  bi("Prices in tögrög, cheap and expensive, and paying by card.", "Төгрөгөөр үнэ, хямд, үнэтэй, картаар төлөх."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Ask Энэ хэд вэ? (“How much is this?”) or Энэ хэдэн төгрөг вэ? Prices are in tögrög (төгрөг), and big numbers are common: мянга is 1,000, so арван мянга is 10,000. Before төгрөг, numbers take their joining form: таван мянган төгрөг (5,000 tögrög).\n\nAt markets you can ask for a lower price politely: Хямдруулж болох уу? — “Could you make it cheaper?”",
          "Энэ хэд вэ? эсвэл Энэ хэдэн төгрөг вэ? гэж асуугаарай. Үнийг төгрөгөөр хэлдэг бөгөөд том тоо элбэг: мянга, арван мянга. Төгрөгийн өмнө тоо холбох хэлбэртээ орно: таван мянган төгрөг.\n\nЗах дээр үнийг эелдгээр буулгуулж болно: Хямдруулж болох уу?",
        ),
      ),
    ],
    vocabulary: [
      { mn: "үнэ", latin: "üne", en: "price" },
      { mn: "төгрөг", latin: "tögrög", en: "tögrög (currency)" },
      { mn: "хямд", latin: "khyamd", en: "cheap" },
      { mn: "үнэтэй", latin: "ünetei", en: "expensive" },
      { mn: "бэлэн мөнгө", latin: "belen möngö", en: "cash" },
      { mn: "карт", latin: "kart", en: "card" },
    ],
    examples: [
      { mn: "Энэ хэд вэ? — Арван таван мянган төгрөг.", latin: "Ene khed ve? — Arvan tavan myangan tögrög.", en: "How much is this? — 15,000 tögrög." },
      { mn: "Картаар төлж болох уу?", latin: "Kartaar tölj bolokh uu?", en: "Can I pay by card?" },
      { mn: "Арай үнэтэй байна.", latin: "Arai ünetei baina.", en: "It's a bit expensive." },
    ],
    media: [
      commonsAudio(
        "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/da/LL-Q9246_%28mon%29-Swoopless-%D0%B7%D0%B0%D1%85.wav/LL-Q9246_%28mon%29-Swoopless-%D0%B7%D0%B0%D1%85.wav.mp3",
        bi("зах (market), said by a native speaker", "зах — уугуул хэлтний дуудлага"),
        "Swoopless · CC0 · Lingua Libre / Wikimedia Commons",
        "https://commons.wikimedia.org/wiki/File:LL-Q9246_(mon)-Swoopless-%D0%B7%D0%B0%D1%85.wav",
      ),
    ],
    quiz: quiz([
      q("hm1", bi("How much is арван мянга?", "Арван мянга гэж хэд вэ?"), [bi("10,000", "10 000"), bi("1,000", "1 000"), bi("100", "100")], 0),
      q("hm2", bi("How do you ask “Can I pay by card?”", "«Can I pay by card?»-ийг хэрхэн хэлэх вэ?"), [bi("Картаар төлж болох уу?", "Картаар төлж болох уу?"), bi("Карт хэд вэ?", "Карт хэд вэ?"), bi("Карт байна.", "Карт байна.")], 0),
    ]),
  },
);

export const coloursAndSizes: Lesson = lesson(
  "colours-and-sizes",
  bi("Colours and sizes", "Өнгө ба хэмжээ"),
  bi("Basic colours, big and small, and asking for another size.", "Үндсэн өнгө, том жижиг, өөр хэмжээ асуух."),
  {
    minutes: 12,
    blocks: [
      {
        type: "letters",
        title: bi("Colours", "Өнгө"),
        items: [
          { letter: "улаан", latin: "ulaan", hint: bi("red", "улаан") },
          { letter: "цагаан", latin: "tsagaan", hint: bi("white", "цагаан") },
          { letter: "хар", latin: "khar", hint: bi("black", "хар") },
          { letter: "хөх", latin: "khökh", hint: bi("blue", "хөх") },
          { letter: "ногоон", latin: "nogoon", hint: bi("green", "ногоон") },
          { letter: "шар", latin: "shar", hint: bi("yellow", "шар") },
          { letter: "саарал", latin: "saaral", hint: bi("grey", "саарал") },
          { letter: "бор", latin: "bor", hint: bi("brown", "бор") },
        ],
      },
      text(
        null,
        bi(
          "Colours work like other adjectives: they go before the noun — улаан цамц, a red shirt. For sizes use том (big), жижиг (small) and дунд (medium). Арай means “a little more”: арай том нь — “a slightly bigger one”.\n\nMany place names use colours: Улаанбаатар means “Red Hero”, and Цагаан сар, the lunar new year, is the “White Moon”.",
          "Өнгө бусад тэмдэг нэрийн адил нэр үгийн өмнө орно: улаан цамц. Хэмжээнд том, жижиг, дунд гэдэг. Арай гэдэг нь «бага зэрэг илүү»: арай том нь.\n\nОлон газар усны нэр өнгөтэй: Улаанбаатар, Цагаан сар.",
        ),
      ),
    ],
    vocabulary: [
      { mn: "том", latin: "tom", en: "big" },
      { mn: "жижиг", latin: "jijig", en: "small" },
      { mn: "дунд", latin: "dund", en: "medium" },
      { mn: "цамц", latin: "tsamts", en: "shirt, top" },
      { mn: "арай", latin: "arai", en: "slightly, a little more" },
    ],
    examples: [
      { mn: "Арай том нь байна уу?", latin: "Arai tom ni baina uu?", en: "Is there a slightly bigger one?" },
      { mn: "Би хөх цамц авъя.", latin: "Bi khökh tsamts avya.", en: "I'll take the blue shirt." },
    ],
    quiz: quiz([
      q("cs1", bi("What colour is ногоон?", "Ногоон ямар өнгө вэ?"), [bi("Green", "Ногоон"), bi("Blue", "Хөх"), bi("Yellow", "Шар")], 0),
      q("cs2", bi("What does Улаанбаатар mean?", "Улаанбаатар гэдэг нь ямар утгатай вэ?"), [bi("Red Hero", "Улаан баатар"), bi("White City", "Цагаан хот"), bi("Blue Sky", "Хөх тэнгэр")], 0),
    ]),
  },
);

export const myDay: Lesson = lesson(
  "my-day",
  bi("My day", "Миний өдөр"),
  bi("Talk about your routine with the habitual -даг/-дэг/-дог/-дөг.", "Өдөр тутмын хэвшлээ -даг/-дэг/-дог/-дөг хэлбэрээр ярих."),
  {
    minutes: 14,
    blocks: [
      text(
        null,
        bi(
          "For things you do regularly, add -даг, -дэг, -дог or -дөг to the verb stem, choosing the vowel by vowel harmony: бос- (get up) → босдог, ид- (eat) → иддэг, яв- (go) → явдаг, унт- (sleep) → унтдаг.\n\nThe verb always comes at the end of the sentence, and time words like өглөө (in the morning) come near the start: Би өглөө долоон цагт босдог.",
          "Тогтмол хийдэг үйлдлийг хэлэхдээ үйл үгийн язгуурт эгшиг зохицох ёсоор -даг, -дэг, -дог, -дөг нөхцөл залгана: бос- → босдог, ид- → иддэг, яв- → явдаг, унт- → унтдаг.\n\nҮйл үг үргэлж өгүүлбэрийн төгсгөлд орж, өглөө гэх мэт цаг заасан үг эхэнд нь ойрхон байрлана: Би өглөө долоон цагт босдог.",
        ),
      ),
    ],
    vocabulary: [
      { mn: "босох", latin: "bosokh", en: "to get up" },
      { mn: "идэх", latin: "idekh", en: "to eat" },
      { mn: "уух", latin: "uukh", en: "to drink" },
      { mn: "явах", latin: "yavakh", en: "to go" },
      { mn: "ажил", latin: "ajil", en: "work" },
      { mn: "хичээл", latin: "khicheel", en: "class, lesson" },
      { mn: "унтах", latin: "untakh", en: "to sleep" },
    ],
    examples: [
      { mn: "Би өглөө долоон цагт босдог.", latin: "Bi öglöö doloon tsagt bosdog.", en: "I get up at seven in the morning." },
      { mn: "Найман цагт ажилдаа явдаг.", latin: "Naiman tsagt ajildaa yavdag.", en: "I go to work at eight." },
      { mn: "Орой арван нэгэн цагт унтдаг.", latin: "Oroi arvan negen tsagt untdag.", en: "I go to sleep at eleven at night." },
    ],
    quiz: quiz([
      q("dy1", bi("Which form means “I get up (every day)”?", "Аль нь «өдөр бүр босдог» гэсэн хэлбэр вэ?"), [bi("босдог", "босдог"), bi("босох", "босох"), bi("бос", "бос")], 0),
      q("dy2", bi("Where does the verb go?", "Үйл үг хаана ордог вэ?"), [bi("At the end", "Төгсгөлд"), bi("At the start", "Эхэнд"), bi("After the subject", "Өгүүлэгдэхүүний ард")], 0),
    ]),
  },
);

export const theWeather: Lesson = lesson(
  "the-weather",
  bi("The weather", "Цаг агаар"),
  bi("Hot, cold, rain, snow and wind — essential in a land of extremes.", "Халуун, хүйтэн, бороо, цас, салхи — эрс тэс уур амьсгалтай нутагт зайлшгүй."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Ask Өнөөдөр цаг агаар ямар байна? — “What's the weather like today?” Answer with an adjective + байна: Хүйтэн байна (It's cold), Дулаан байна (It's warm). For rain and snow Mongolian says they “fall”: Бороо орж байна (It's raining), Цас орж байна (It's snowing).\n\nWith Mongolia's climate you'll use these every day — summer can pass 30 °C and winter nights fall below −30 °C.",
          "Өнөөдөр цаг агаар ямар байна? гэж асууна. Тэмдэг нэр + байна гэж хариулна: Хүйтэн байна, Дулаан байна. Бороо, цасны хувьд «орох» гэдэг: Бороо орж байна, Цас орж байна.\n\nМонголын уур амьсгалд эдгээрийг өдөр бүр хэрэглэнэ — зун 30 хэмээс халж, өвлийн шөнө −30 хэмээс хүйтэрдэг.",
        ),
      ),
    ],
    vocabulary: [
      { mn: "халуун", latin: "khaluun", en: "hot" },
      { mn: "хүйтэн", latin: "khüiten", en: "cold" },
      { mn: "дулаан", latin: "dulaan", en: "warm" },
      { mn: "сэрүүн", latin: "serüün", en: "cool" },
      { mn: "бороо", latin: "boroo", en: "rain" },
      { mn: "цас", latin: "tsas", en: "snow" },
      { mn: "салхи", latin: "salkhi", en: "wind" },
      { mn: "нартай", latin: "nartai", en: "sunny" },
    ],
    examples: [
      { mn: "Өнөөдөр цаг агаар ямар байна?", latin: "Önöödör tsag agaar yamar baina?", en: "What's the weather like today?" },
      { mn: "Нартай, дулаан байна.", latin: "Nartai, dulaan baina.", en: "It's sunny and warm." },
      { mn: "Маргааш цас орно.", latin: "Margaash tsas orno.", en: "It will snow tomorrow." },
    ],
    quiz: quiz([
      q("w1", bi("How do you say “It's raining”?", "«It's raining»-ийг хэрхэн хэлэх вэ?"), [bi("Бороо орж байна.", "Бороо орж байна."), bi("Бороо байна уу?", "Бороо байна уу?"), bi("Бороо халуун.", "Бороо халуун.")], 0),
      q("w2", bi("What does хүйтэн mean?", "Хүйтэн гэж юу вэ?"), [bi("Cold", "Хүйтэн"), bi("Hot", "Халуун"), bi("Windy", "Салхитай")], 0),
    ]),
  },
);

export const gettingAround: Lesson = lesson(
  "getting-around",
  bi("Getting around", "Зорчих"),
  bi("Where is…?, left and right, and buses, taxis and trains.", "…хаана байдаг вэ?, зүүн ба баруун, автобус, такси, галт тэрэг."),
  {
    minutes: 14,
    blocks: [
      text(
        null,
        bi(
          "To ask where something is: … хаана байдаг вэ? — Буудал хаана байдаг вэ? (Where is the station?). Directions: зүүн тийш (to the left), баруун тийш (to the right), чигээрээ (straight on).\n\nA useful surprise: зүүн also means “east” and баруун “west”. Traditionally Mongolians faced south, so the left hand was east and the right hand west.\n\nTo say how you travel, add -аар/-ээр/-оор: автобусаар (by bus), галт тэргээр (by train). To say where you're going, use руу/рүү: Тэрэлж рүү явмаар байна — “I'd like to go to Terelj.”",
          "Ямар нэг зүйл хаана байгааг асуухдаа: … хаана байдаг вэ? — Буудал хаана байдаг вэ? Чиглэл: зүүн тийш, баруун тийш, чигээрээ.\n\nСонирхолтой нь: зүүн гэдэг нь «east», баруун нь «west» гэсэн утгатай. Уламжлал ёсоор монголчууд урагш харж байсан тул зүүн гар нь зүүн зүг, баруун гар нь баруун зүг болжээ.\n\nЮугаар явахыг хэлэхдээ -аар/-ээр/-оор нөхцөл: автобусаар, галт тэргээр. Хаашаа явахыг руу/рүү-гээр: Тэрэлж рүү явмаар байна.",
        ),
      ),
    ],
    vocabulary: [
      { mn: "хаана", latin: "khaana", en: "where" },
      { mn: "зүүн тийш", latin: "züün tiish", en: "to the left" },
      { mn: "баруун тийш", latin: "baruun tiish", en: "to the right" },
      { mn: "чигээрээ", latin: "chigeeree", en: "straight on" },
      { mn: "буудал", latin: "buudal", en: "station, stop" },
      { mn: "автобус", latin: "avtobus", en: "bus" },
      { mn: "такси", latin: "taksi", en: "taxi" },
      { mn: "галт тэрэг", latin: "galt tereg", en: "train" },
      { mn: "онгоц", latin: "ongots", en: "plane" },
    ],
    examples: [
      { mn: "Буудал хаана байдаг вэ?", latin: "Buudal khaana baidag ve?", en: "Where is the station?" },
      { mn: "Чигээрээ яваад зүүн тийш эргэнэ.", latin: "Chigeeree yavaad züün tiish ergene.", en: "Go straight on, then turn left." },
      { mn: "Энд зогсоорой.", latin: "End zogsooroi.", en: "Please stop here." },
    ],
    quiz: quiz([
      q("ga1", bi("What does баруун тийш mean?", "Баруун тийш гэж юу вэ?"), [bi("To the right", "Баруун гар тийш"), bi("To the left", "Зүүн гар тийш"), bi("Straight on", "Чигээрээ")], 0),
      q("ga2", bi("Besides “left”, what does зүүн mean?", "Зүүн гэдэг үг «left»-ээс гадна юу гэсэн утгатай вэ?"), [bi("East", "Зүүн зүг"), bi("North", "Хойд зүг"), bi("West", "Баруун зүг")], 0),
      q("ga3", bi("How do you say “by bus”?", "«By bus»-ийг хэрхэн хэлэх вэ?"), [bi("автобусаар", "автобусаар"), bi("автобус рүү", "автобус рүү"), bi("автобустай", "автобустай")], 0),
    ]),
  },
);

export const visitingAGer: Lesson = lesson(
  "visiting-a-ger",
  bi("Visiting a ger", "Гэрт зочлох"),
  bi("The greetings and phrases herding families use with guests.", "Малчин айл зочинтой мэндлэх, ярилцах үг хэллэг."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Countryside greetings follow the seasons and the herds. As you arrive, call Нохой хорио! (“Hold the dog!”). Inside, after Сайн байна уу?, hosts and guests ask about each other's season and animals: Сайхан зусаж байна уу? (“Are you having a good summer?”) and Мал сүрэг тарган тавтай юу? (“Are your animals fat and well?”). The usual answer is Сайн, сайн — “Good, good.”\n\nFor the customs inside the ger — where to sit, how to take tea — see the course Life in the Ger.",
          "Хөдөөгийн мэндчилгээ улирал, малтай холбоотой. Ирэхдээ Нохой хорио! гэж дуудна. Гэрт ороод Сайн байна уу? гэсний дараа эзэн, зочин бие биеийнхээ улирал, малын мэндийг асууна: Сайхан зусаж байна уу?, Мал сүрэг тарган тавтай юу? Ихэвчлэн Сайн, сайн гэж хариулна.\n\nГэрийн доторх ёс заншил — хаана суух, цайг хэрхэн авах — «Гэрийн ёс заншил» сургалтыг үзээрэй.",
        ),
      ),
      note(
        bi(
          "In winter the greeting changes: Сайхан өвөлжиж байна уу? — “Are you having a good winter?”",
          "Өвөл мэндчилгээ өөрчлөгдөнө: Сайхан өвөлжиж байна уу?",
        ),
      ),
    ],
    vocabulary: [
      { mn: "Нохой хорио!", latin: "Nokhoi khorio!", en: "Hold the dog!" },
      { mn: "Сайхан зусаж байна уу?", latin: "Saikhan zusaj baina uu?", en: "Are you having a good summer?" },
      { mn: "Мал сүрэг тарган тавтай юу?", latin: "Mal süreg targan tavtai yu?", en: "Are your animals fat and well?" },
      { mn: "Сайн, сайн.", latin: "Sain, sain.", en: "Good, good." },
      { mn: "мал", latin: "mal", en: "livestock" },
    ],
    quiz: quiz([
      q("vg1", bi("Which greeting asks about the animals?", "Аль мэндчилгээ малын мэнд асуудаг вэ?"), [bi("Мал сүрэг тарган тавтай юу?", "Мал сүрэг тарган тавтай юу?"), bi("Сайхан зусаж байна уу?", "Сайхан зусаж байна уу?"), bi("Нохой хорио!", "Нохой хорио!")], 0),
      q("vg2", bi("What's the usual answer?", "Ихэвчлэн юу гэж хариулдаг вэ?"), [bi("Сайн, сайн.", "Сайн, сайн."), bi("Баяртай.", "Баяртай."), bi("Үгүй.", "Үгүй.")], 0),
    ]),
  },
);

export const wordOrder: Lesson = lesson(
  "word-order",
  bi("Word order", "Үгийн дараалал"),
  bi("Subject, object, verb — and how questions are made.", "Өгүүлэгдэхүүн, тусагдахуун, үйл үг — асуулт хэрхэн бүтдэг вэ."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("The verb comes last", "Үйл үг төгсгөлд"),
        bi(
          "A Mongolian sentence usually runs subject – object – verb: Би цай уудаг — literally “I tea drink.” Describing words come before what they describe: том гэр (big ger), миний ном (my book). Where English uses prepositions (“in”, “to”), Mongolian uses endings and words that come after the noun.",
          "Монгол өгүүлбэр ихэвчлэн өгүүлэгдэхүүн – тусагдахуун – үйл үг гэсэн дараалалтай: Би цай уудаг. Тодотгол үг тодотгогдох үгийн өмнө орно: том гэр, миний ном. Англи хэлний угтвар үгийн оронд монгол хэлэнд нөхцөл болон нэр үгийн ард ордог үг хэрэглэнэ.",
        ),
      ),
      text(
        bi("Questions", "Асуулт"),
        bi(
          "Yes/no questions end with уу or үү (after a long vowel or diphthong: юу or юү): Та оюутан уу? — “Are you a student?” Questions with a question word (who, where, what) end with вэ or бэ instead: Та хаана амьдардаг вэ? — “Where do you live?” The question word stays in the normal position; nothing moves to the front.",
          "Тийм/үгүй асуулт уу эсвэл үү-гээр (урт эгшиг, хос эгшгийн ард юу, юү) төгсөнө: Та оюутан уу? Асуух үгтэй (хэн, хаана, юу) асуулт вэ эсвэл бэ-гээр төгсөнө: Та хаана амьдардаг вэ? Асуух үг ердийн байрандаа үлдэж, урагш шилждэггүй.",
        ),
      ),
    ],
    vocabulary: [
      { mn: "оюутан", latin: "oyuutan", en: "student" },
      { mn: "амьдрах", latin: "amidrakh", en: "to live" },
      { mn: "юу", latin: "yuu", en: "what" },
      { mn: "хэн", latin: "khen", en: "who" },
    ],
    examples: [
      { mn: "Би монгол хэл сурдаг.", latin: "Bi mongol khel surdag.", en: "I study Mongolian." },
      { mn: "Та оюутан уу? — Тийм, би оюутан.", latin: "Ta oyuutan uu? — Tiim, bi oyuutan.", en: "Are you a student? — Yes, I'm a student." },
      { mn: "Та юу уух вэ?", latin: "Ta yuu uukh ve?", en: "What will you drink?" },
    ],
    quiz: quiz([
      q("wo1", bi("What is the usual order?", "Ердийн дараалал аль вэ?"), [bi("Subject – object – verb", "Өгүүлэгдэхүүн – тусагдахуун – үйл үг"), bi("Subject – verb – object", "Өгүүлэгдэхүүн – үйл үг – тусагдахуун"), bi("Verb – subject – object", "Үйл үг – өгүүлэгдэхүүн – тусагдахуун")], 0),
      q("wo2", bi("Which ending does a question with хаана take?", "Хаана гэсэн асуулт ямар сул үгээр төгсөх вэ?"), [bi("вэ", "вэ"), bi("уу", "уу"), bi("нь", "нь")], 0),
      q("wo3", bi("How do you say “Are you a student?”", "«Are you a student?»-ийг хэрхэн хэлэх вэ?"), [bi("Та оюутан уу?", "Та оюутан уу?"), bi("Та оюутан вэ?", "Та оюутан вэ?"), bi("Оюутан та?", "Оюутан та?")], 0),
    ]),
  },
);

export const caseEndings: Lesson = lesson(
  "case-endings",
  bi("Case endings", "Тийн ялгалын нөхцөл"),
  bi("Of, in, from, with and by: the endings that do the work of English prepositions.", "Ийн, д, аас, тай, аар: англи угтвар үгийн үүргийг гүйцэтгэдэг нөхцөлүүд."),
  {
    minutes: 16,
    blocks: [
      text(
        null,
        bi(
          "Mongolian adds endings to nouns to show their role. The vowel in each ending follows vowel harmony, so each has a few forms. The most useful ones at A1:\n\n“of” (genitive) -ын/-ийн/-ы/-н: Монголын (of Mongolia), миний (my).\n\n“in, at, to” (dative-locative) -д/-т: Улаанбаатарт (in Ulaanbaatar), гэрт (at home).\n\n“from” (ablative) -аас/-ээс/-оос/-өөс: Монголоос (from Mongolia).\n\n“by, with (a tool)” (instrumental) -аар/-ээр/-оор/-өөр: автобусаар (by bus).\n\n“with, having” (comitative) -тай/-тэй/-той: найзтай (with a friend), сүүтэй цай (tea with milk).",
          "Монгол хэлэнд нэр үгийн үүргийг нөхцөлөөр илэрхийлдэг. Нөхцөлийн эгшиг эгшиг зохицох ёсыг дагадаг тул тус бүр хэд хэдэн хэлбэртэй. A1 түвшинд хамгийн хэрэгтэй нь:\n\nХаруулах тийн ялгал -ын/-ийн/-ы/-н: Монголын, миний.\n\nӨгөх оршихын тийн ялгал -д/-т: Улаанбаатарт, гэрт.\n\nГарахын тийн ялгал -аас/-ээс/-оос/-өөс: Монголоос.\n\nҮйлдэхийн тийн ялгал -аар/-ээр/-оор/-өөр: автобусаар.\n\nХамтрахын тийн ялгал -тай/-тэй/-той: найзтай, сүүтэй цай.",
        ),
      ),
      note(
        bi(
          "You don't need every rule yet. Learn whole phrases — Би Англиас ирсэн (I came from England), Би Улаанбаатарт амьдардаг (I live in Ulaanbaatar) — and the patterns will follow.",
          "Бүх дүрмийг одоо мэдэх шаардлагагүй. Бүтэн хэллэгээр цээжлээрэй — Би Англиас ирсэн, Би Улаанбаатарт амьдардаг — хэв загвар нь аяндаа ойлгогдоно.",
        ),
      ),
    ],
    examples: [
      { mn: "Би Англиас ирсэн.", latin: "Bi Angliaas irsen.", en: "I came from England." },
      { mn: "Би Улаанбаатарт амьдардаг.", latin: "Bi Ulaanbaatart amidardag.", en: "I live in Ulaanbaatar." },
      { mn: "Бид галт тэргээр явна.", latin: "Bid galt tergeer yavna.", en: "We'll go by train." },
    ],
    quiz: quiz([
      q("ce1", bi("Which ending means “from”?", "Аль нөхцөл «from» гэсэн утгатай вэ?"), [bi("-аас/-ээс", "-аас/-ээс"), bi("-д/-т", "-д/-т"), bi("-тай/-тэй", "-тай/-тэй")], 0),
      q("ce2", bi("How do you say “in Ulaanbaatar”?", "«In Ulaanbaatar»-ийг хэрхэн хэлэх вэ?"), [bi("Улаанбаатарт", "Улаанбаатарт"), bi("Улаанбаатараас", "Улаанбаатараас"), bi("Улаанбаатартай", "Улаанбаатартай")], 0),
      q("ce3", bi("What does сүүтэй цай literally mean?", "Сүүтэй цай гэдэг нь шууд утгаараа юу вэ?"), [bi("Tea with milk", "Сүү агуулсан цай"), bi("Tea from milk", "Сүүнээс гарсан цай"), bi("Milk's tea", "Сүүний цай")], 0),
    ]),
  },
);

export const courseReview: Lesson = lesson(
  "review",
  bi("Course review", "Сургалтын давталт"),
  bi("Everything from A1 in one page, before the assessment.", "Шалгалтын өмнө A1-ийн бүх агуулгыг нэг дор."),
  {
    minutes: 20,
    blocks: [
      text(
        null,
        bi(
          "Before the assessment, check you can do each of these out loud:\n\n• Read any word in Cyrillic, including ө, ү and the long vowels.\n• Greet someone, introduce yourself and say thank you and goodbye.\n• Count to a thousand and say a price in tögrög.\n• Tell the time and name the days of the week.\n• Talk about your family and describe a person.\n• Order food, ask for the bill, and say what you don't eat.\n• Ask the way and say how you're travelling.\n• Make a yes/no question with уу/үү and a question-word question with вэ/бэ.\n\nIf any of these feel shaky, go back to that lesson — then take the assessment.",
          "Шалгалтын өмнө дараах бүгдийг чангаар хийж чадаж байгаа эсэхээ шалгаарай:\n\n• Ө, ү, урт эгшиг зэргийг оролцуулан кирилл үгийг унших.\n• Мэндлэх, өөрийгөө танилцуулах, баярлалаа, баяртай гэх.\n• Мянга хүртэл тоолох, төгрөгөөр үнэ хэлэх.\n• Цаг хэлэх, гарагуудыг нэрлэх.\n• Гэр бүлийнхээ тухай ярих, хүнийг тодорхойлох.\n• Хоол захиалах, тооцоо асуух, юу иддэггүйгээ хэлэх.\n• Зам асуух, юугаар явж байгаагаа хэлэх.\n• уу/үү-тэй тийм/үгүй асуулт, вэ/бэ-тэй асуух үгтэй асуулт зохиох.\n\nАль нэг нь эргэлзээтэй байвал тэр хичээл рүүгээ буцаад, дараа нь шалгалтаа өгөөрэй.",
        ),
      ),
    ],
    quiz: quiz([
      q("rv1", bi("Which letter is a vowel only found in Mongolian Cyrillic?", "Аль үсэг зөвхөн монгол кириллд байдаг эгшиг вэ?"), [bi("ө", "ө"), bi("ы", "ы"), bi("я", "я")], 0),
      q("rv2", bi("What do you say to a host to thank them?", "Гэрийн эзэнд хэрхэн талархах вэ?"), [bi("Баярлалаа", "Баярлалаа"), bi("Баяртай", "Баяртай"), bi("Уучлаарай", "Уучлаарай")], 0),
    ]),
  },
);

export const a1Assessment: Lesson = lesson(
  "a1-assessment",
  bi("A1 assessment", "A1 шалгалт"),
  bi("Ten questions across the whole course. Score 70% to complete A1.", "Сургалтыг бүхэлд нь хамарсан арван асуулт. A1-ийг дүүргэхэд 70% авна."),
  {
    minutes: 30,
    blocks: [
      text(
        null,
        bi(
          "Take your time and answer without looking back. You can retake the assessment as many times as you like; your best score is saved.",
          "Яаралгүй, өмнөх хичээлээ харалгүйгээр хариулаарай. Шалгалтыг хүссэн удаагаа дахин өгч болох бөгөөд хамгийн өндөр оноо тань хадгалагдана.",
        ),
      ),
    ],
    quiz: quiz(
      [
        q("as1", bi("Сайн байна уу? means…", "Сайн байна уу? гэдэг нь…"), [bi("Hello, how are you?", "Мэндчилгээ"), bi("Goodbye", "Салах ёс"), bi("Thank you", "Талархал")], 0),
        q("as2", bi("Which number is долоо?", "Долоо гэж хэд вэ?"), [bi("7", "7"), bi("9", "9"), bi("4", "4")], 0),
        q("as3", bi("“What time is it?”", "«What time is it?»"), [bi("Хэдэн цаг болж байна?", "Хэдэн цаг болж байна?"), bi("Хэдэн настай вэ?", "Хэдэн настай вэ?"), bi("Хэд вэ?", "Хэд вэ?")], 0),
        q("as4", bi("Which day is Даваа?", "Даваа аль гараг вэ?"), [bi("Monday", "Нэгдэх өдөр"), bi("Friday", "Тавдахь өдөр"), bi("Sunday", "Бүтэн сайн өдөр")], 0),
        q("as5", bi("An older brother is…", "Ах гэж хэн бэ?"), [bi("ах", "Ахмад эрэгтэй"), bi("дүү", "Дүү"), bi("эгч", "Эгч")], 0),
        q("as6", bi("“I'll have buuz.”", "«I'll have buuz.»"), [bi("Би бууз авъя.", "Би бууз авъя."), bi("Бууз хаана байна?", "Бууз хаана байна?"), bi("Бууз хэд вэ?", "Бууз хэд вэ?")], 0),
        q("as7", bi("“How much is this?”", "«How much is this?»"), [bi("Энэ хэд вэ?", "Энэ хэд вэ?"), bi("Энэ юу вэ?", "Энэ юу вэ?"), bi("Энэ хэн бэ?", "Энэ хэн бэ?")], 0),
        q("as8", bi("Цас орж байна means…", "Цас орж байна гэдэг нь…"), [bi("It's snowing", "Цас орж байна"), bi("It's sunny", "Нартай байна"), bi("It's windy", "Салхитай байна")], 0),
        q("as9", bi("Which question is correct?", "Аль асуулт зөв бэ?"), [bi("Та хаана амьдардаг вэ?", "Та хаана амьдардаг вэ?"), bi("Та хаана амьдардаг уу?", "Та хаана амьдардаг уу?"), bi("Хаана та амьдардаг?", "Хаана та амьдардаг?")], 0),
        q("as10", bi("Монголоос means…", "Монголоос гэдэг нь…"), [bi("from Mongolia", "Монголоос гарах"), bi("in Mongolia", "Монголд"), bi("of Mongolia", "Монголын")], 0),
      ],
      70,
    ),
  },
);
