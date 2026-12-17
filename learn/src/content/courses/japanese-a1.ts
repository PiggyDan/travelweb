import type { Course, Lesson, Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/*
 * Japanese for Beginners — A1. Written for Mongolian speakers starting from zero.
 * DRAFT CONTENT, not yet reviewed by a qualified Japanese teacher. The reading column is a rough guide
 * in Mongolian Cyrillic (not an official romanisation); "Listen" uses the device's Japanese voice.
 * Uses the polite です / ます style throughout, the safest form for a learner.
 */

const whyJapanese: Lesson = lesson(
  "why-learn-japanese",
  bi("Why learn Japanese?", "Яагаад япон хэл сурах вэ?"),
  bi("Japan, Mongolians in Japan, and a language that works like ours.", "Япон, Япон дахь монголчууд, манайхтай төстэй хэл."),
  {
    minutes: 8,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "About 125 million people speak Japanese. Japan is one of Mongolia's closest partners: thousands of Mongolians study and work there, Japanese companies and aid have built roads, schools and the new Chinggis Khaan International Airport, and Mongolian wrestlers such as Asashōryū and Hakuhō became grand champions (yokozuna) of sumo.\n\nJapanese is friendly for Mongolian speakers: the verb comes at the end of the sentence, small particles after a word show its role (like our case endings), and there are no articles and no grammatical gender. The writing system takes time, but you can learn the two kana alphabets in a few weeks.",
          "125 орчим сая хүн япон хэлээр ярьдаг. Япон бол Монголын хамгийн дотны түншүүдийн нэг: олон мянган монгол хүн тэнд суралцаж, ажилладаг, Японы компани, тусламжаар зам, сургууль, Чингис хаан олон улсын шинэ нисэх буудал баригдсан, Асашёорюү, Хакухо зэрэг монгол бөхчүүд сумогийн аварга (ёкозүна) болсон.\n\nЯпон хэл монгол хэлтэй хүнд ээлтэй: үйл үг өгүүлбэрийн төгсгөлд ирж, үгийн араас ордог жижиг сул үг (нөхцөл) нь түүний үүргийг заадаг нь яг манай тийн ялгалтай адил, мөн тодорхойлох үг, хүйс байхгүй. Бичиг нь цаг хугацаа шаардах ч хоёр кана цагаан толгойг хэдхэн долоо хоногт сурч болно.",
        ),
      ),
      note(bi("The reading guide under each word is in Mongolian letters: a rough aid only. Always press the speaker to hear the real sound.", "Үг бүрийн доорх дуудлагыг монгол үсгээр бичсэн: ойролцоо заавар төдий. Жинхэнэ авиаг сонсохын тулд чанга яригчийг заавал дараарай.")),
    ],
    vocabulary: [w("日本語", "нихонго", "Japanese (language)", "япон хэл"), w("日本", "нихон", "Japan", "Япон"), w("モンゴル", "монгору", "Mongolia", "Монгол"), w("すもう", "сүмоо", "sumo", "сумо бөх")],
    quiz: quiz([
      q("wj1", bi("Where does the verb go in a Japanese sentence?", "Япон өгүүлбэрт үйл үг хаана ирдэг вэ?"), [bi("At the end, like Mongolian", "Төгсгөлд, монгол хэл шиг"), bi("At the start", "Эхэнд"), bi("After the subject, like English", "Эзэн биеийн дараа, англи хэл шиг")], 0),
      q("wj2", bi("Japan in Japanese is…", "Японыг япон хэлээр… гэдэг"), [bi("日本 (nihon)", "日本 (нихон)"), bi("한국 (hanguk)", "한국 (хангүг)"), bi("中国 (zhōngguó)", "中国 (жунгуо)")], 0),
    ]),
  },
);

const hiragana: Lesson = lesson(
  "hiragana",
  bi("Hiragana", "Хирагана"),
  bi("The first alphabet: 46 sounds that write native Japanese words and endings.", "Эхний цагаан толгой: япон үг, нөхцөлийг бичдэг 46 авиа."),
  {
    minutes: 16,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "Japanese uses three scripts together. Hiragana (ひらがな) writes native words and grammar endings; katakana (カタカナ) writes foreign words; kanji (漢字) are Chinese characters for the meaning of a word. A normal sentence mixes all three: 私はモンゴル人です (I am Mongolian).\n\nEach kana is a whole syllable, not a single letter: か = ka, し = shi. The five vowels are あ a, い i, う u, え e, お o, and almost every sign is a consonant + one of these vowels. Only ん (n) stands alone.",
          "Япон хэл гурван бичгийг хамтад нь хэрэглэдэг. Хирагана (ひらがな) япон үг, дүрмийн нөхцөлийг бичдэг; катакана (カタカナ) харь үгийг бичдэг; ханз (漢字) бол үгийн утгыг заадаг хятад үсэг. Ердийн өгүүлбэрт гурвууланг холино: 私はモンゴル人です (Би монгол хүн).\n\nКана бүр ганц үсэг биш, бүтэн үе: か = ка, し = ши. Таван эгшиг нь あ а, い и, う ү, え э, お о бөгөөд бараг бүх тэмдэг гийгүүлэгч + эдгээрийн нэг эгшиг. Зөвхөн ん (н) ганцаараа зогсдог.",
        ),
      ),
      {
        type: "letters",
        title: bi("The first five rows", "Эхний таван мөр"),
        items: [
          { letter: "あ", latin: "а" },
          { letter: "い", latin: "и" },
          { letter: "う", latin: "ү", hint: bi("lips not rounded, between у and ү", "уруул дугуйлахгүй, у, ү хоёрын дунд") },
          { letter: "え", latin: "э" },
          { letter: "お", latin: "о" },
          { letter: "か", latin: "ка" },
          { letter: "き", latin: "ки" },
          { letter: "く", latin: "кү" },
          { letter: "け", latin: "кэ" },
          { letter: "こ", latin: "ко" },
          { letter: "さ", latin: "са" },
          { letter: "し", latin: "ши" },
          { letter: "す", latin: "сү" },
          { letter: "せ", latin: "сэ" },
          { letter: "そ", latin: "со" },
          { letter: "た", latin: "та" },
          { letter: "ち", latin: "чи" },
          { letter: "つ", latin: "цү" },
          { letter: "て", latin: "тэ" },
          { letter: "と", latin: "то" },
          { letter: "な", latin: "на" },
          { letter: "に", latin: "ни" },
          { letter: "ぬ", latin: "нү" },
          { letter: "ね", latin: "нэ" },
          { letter: "の", latin: "но" },
        ],
      },
      {
        type: "letters",
        title: bi("The other rows", "Бусад мөр"),
        items: [
          { letter: "は ひ ふ へ ほ", latin: "ха хи фү хэ хо" },
          { letter: "ま み む め も", latin: "ма ми мү мэ мо" },
          { letter: "や ゆ よ", latin: "я юу ёо" },
          { letter: "ら り る れ ろ", latin: "ра ри рү рэ ро", hint: bi("a light r, between р and л", "хөнгөн р, р, л хоёрын дунд") },
          { letter: "わ を", latin: "ва о" },
          { letter: "ん", latin: "н" },
        ],
      },
      text(
        bi("Two small marks", "Хоёр жижиг тэмдэг"),
        bi(
          "Two dots (゛) make a sound voiced: か ka → が ga, さ sa → ざ za, た ta → だ da, は ha → ば ba. A small circle (゜) turns h into p: は → ぱ pa.\n\nNow read: さくら (sakura, cherry blossom), すし (sushi), ねこ (neko, cat), やま (yama, mountain).",
          "Хоёр цэг (゛) авиаг дуу оролцуулсан болгоно: か ка → が га, さ са → ざ за, た та → だ да, は ха → ば ба. Жижиг дугуй (゜) х-г п болгоно: は → ぱ па.\n\nОдоо уншаарай: さくら (сакүра, интоорын цэцэг), すし (сүши), ねこ (нэко, муур), やま (яма, уул).",
        ),
      ),
    ],
    vocabulary: [w("さくら", "сакүра", "cherry blossom", "интоорын цэцэг"), w("すし", "сүши", "sushi", "сүши"), w("ねこ", "нэко", "cat", "муур"), w("やま", "яма", "mountain", "уул"), w("いぬ", "инү", "dog", "нохой")],
    quiz: quiz([
      q("hj1", bi("Hiragana is used for…", "Хираганаар… бичдэг"), [bi("native words and grammar endings", "япон үг, дүрмийн нөхцөл"), bi("only foreign words", "зөвхөн харь үг"), bi("only numbers", "зөвхөн тоо")], 0),
      q("hj2", bi("Read: ねこ", "Уншаарай: ねこ"), [bi("нэко (cat)", "нэко (муур)"), bi("инү (dog)", "инү (нохой)"), bi("яма (mountain)", "яма (уул)")], 0),
      q("hj3", bi("Adding ゛ to か gives…", "か-д ゛ нэмбэл…"), [bi("が ga", "が га"), bi("ぱ pa", "ぱ па"), bi("さ sa", "さ са")], 0),
    ]),
  },
);

const katakana: Lesson = lesson(
  "katakana",
  bi("Katakana", "Катакана"),
  bi("The angular alphabet for foreign words — including Mongolian ones.", "Харь үг, тэр дундаа монгол үг бичдэг ширүүн өнцөгтэй цагаан толгой."),
  {
    minutes: 14,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "Katakana has the same 46 sounds as hiragana, written with straighter, sharper strokes. It is used for foreign words and names, for sound effects in manga, and for emphasis. Your name and your country will be written in katakana: モンゴル (Mongoru, Mongolia), ウランバートル (Uranbātoru, Ulaanbaatar).\n\nA long dash (ー) makes the vowel long: コーヒー (kōhī, coffee), ビール (bīru, beer). Japanese has no l, and words cannot end in most consonants, so foreign words get extra vowels: テレビ (terebi, TV), パン (pan, bread).",
          "Катакана хираганатай ижил 46 авиатай, илүү шулуун, хурц зураасаар бичигддэг. Харь үг, нэр, мангад гардаг дуу авиаг дуурайсан үг, онцлоход хэрэглэдэг. Таны нэр, улсын нэр катаканаар бичигдэнэ: モンゴル (Монгору, Монгол), ウランバートル (Уранбаатору, Улаанбаатар).\n\nУрт зураас (ー) эгшгийг уртасгана: コーヒー (коохии, кофе), ビール (биирү, пиво). Япон хэлэнд л авиа байхгүй, ихэнх гийгүүлэгчээр үг төгсдөггүй тул харь үгэнд нэмэлт эгшиг ордог: テレビ (тэрэби, зурагт), パン (пан, талх).",
        ),
      ),
      {
        type: "letters",
        title: bi("Katakana you will see first", "Эхэлж харах катакана"),
        items: [
          { letter: "ア イ ウ エ オ", latin: "а и ү э о" },
          { letter: "カ キ ク ケ コ", latin: "ка ки кү кэ ко" },
          { letter: "サ シ ス セ ソ", latin: "са ши сү сэ со" },
          { letter: "タ チ ツ テ ト", latin: "та чи цү тэ то" },
          { letter: "ナ ニ ヌ ネ ノ", latin: "на ни нү нэ но" },
          { letter: "ハ ヒ フ ヘ ホ", latin: "ха хи фү хэ хо" },
          { letter: "マ ミ ム メ モ", latin: "ма ми мү мэ мо" },
          { letter: "ラ リ ル レ ロ", latin: "ра ри рү рэ ро" },
          { letter: "ン", latin: "н" },
          { letter: "ー", latin: "урт эгшиг", hint: bi("makes the vowel before it long", "өмнөх эгшгийг уртасгана") },
        ],
      },
      note(bi("Careful with look-alikes: シ (shi) and ツ (tsu), ソ (so) and ン (n). The strokes of シ and ン are written upwards from the bottom.", "Төстэй тэмдгээс болгоомжил: シ (ши) ба ツ (цү), ソ (со) ба ン (н). シ, ン-ийн зураасыг доороос дээш бичдэг.")),
    ],
    vocabulary: [w("モンゴル", "монгору", "Mongolia", "Монгол"), w("ウランバートル", "уранбаатору", "Ulaanbaatar", "Улаанбаатар"), w("コーヒー", "коохии", "coffee", "кофе"), w("テレビ", "тэрэби", "television", "зурагт"), w("パン", "пан", "bread", "талх")],
    quiz: quiz([
      q("kj1", bi("Katakana is mainly used for…", "Катаканаар голчлон… бичдэг"), [bi("foreign words and names", "харь үг, нэр"), bi("grammar endings", "дүрмийн нөхцөл"), bi("Chinese characters", "хятад үсэг")], 0),
      q("kj2", bi("ー in コーヒー means…", "コーヒー дахь ー нь…"), [bi("the vowel is long", "эгшиг урт"), bi("a pause", "завсарлага"), bi("a question", "асуулт")], 0),
    ]),
  },
);

const kanji: Lesson = lesson(
  "kanji-first-steps",
  bi("Kanji: first steps", "Ханз: анхны алхам"),
  bi("Chinese characters, two readings, and your first ten kanji.", "Хятад үсэг, хоёр дуудлага, анхны арван ханз."),
  {
    minutes: 14,
    blocks: [
      text(
        null,
        bi(
          "Kanji (漢字) are characters borrowed from China about 1,500 years ago. Each one carries a meaning: 山 mountain, 川 river, 人 person, 日 sun / day. Japanese school children learn 2,136 everyday kanji, but you only need about 100 for A1 and A2.\n\nMost kanji have two kinds of reading: a Japanese reading used when the kanji stands alone (山 = やま yama) and a Chinese-based reading in compounds (富士山 = ふじさん Fujisan). Small hiragana written above kanji (furigana) show the reading in books for learners and children.",
          "Ханз (漢字) бол 1500 орчим жилийн өмнө Хятадаас зээлсэн үсэг. Тус бүр утгатай: 山 уул, 川 гол, 人 хүн, 日 нар / өдөр. Японы сурагчид өдөр тутмын 2136 ханз сурдаг ч A1, A2 түвшинд 100 орчим хангалттай.\n\nИхэнх ханз хоёр төрлийн дуудлагатай: ганцаараа байхдаа япон дуудлага (山 = やま яма), нийлмэл үгэнд хятад гаралтай дуудлага (富士山 = ふじさん Фүжисан). Суралцагч, хүүхдэд зориулсан номонд ханзын дээр бичсэн жижиг хирагана (фүригана) дуудлагыг заадаг.",
        ),
      ),
      {
        type: "letters",
        title: bi("Ten kanji to start", "Эхлэх арван ханз"),
        items: [
          { letter: "一 二 三", latin: "ичи ни сан", hint: bi("one, two, three", "нэг, хоёр, гурав") },
          { letter: "人", latin: "хито / жин", hint: bi("person", "хүн") },
          { letter: "日", latin: "хи / ничи", hint: bi("sun, day", "нар, өдөр") },
          { letter: "月", latin: "цүки / гацү", hint: bi("moon, month", "сар") },
          { letter: "山", latin: "яма / сан", hint: bi("mountain", "уул") },
          { letter: "川", latin: "кава", hint: bi("river", "гол") },
          { letter: "水", latin: "мизү / сүй", hint: bi("water", "ус") },
          { letter: "本", latin: "хон", hint: bi("book; origin", "ном; үндэс") },
        ],
      },
      note(bi("日本 (Nihon, Japan) means “origin of the sun” — the land of the rising sun. Mongolian speakers who know some Chinese characters already have a head start.", "日本 (Нихон, Япон) нь «нарны үндэс» — нар мандах орон гэсэн утгатай. Хятад үсэг бага ч гэсэн мэддэг монголчууд давуу талтай.")),
    ],
    vocabulary: [w("山", "яма", "mountain", "уул"), w("川", "кава", "river", "гол"), w("人", "хито", "person", "хүн"), w("水", "мизү", "water", "ус"), w("富士山", "фүжисан", "Mount Fuji", "Фүжи уул")],
    quiz: quiz([
      q("kn1", bi("山 means…", "山 гэдэг нь…"), [bi("mountain", "уул"), bi("river", "гол"), bi("person", "хүн")], 0),
      q("kn2", bi("Small hiragana written over kanji are called…", "Ханзын дээр бичсэн жижиг хираганыг… гэдэг"), [bi("furigana", "фүригана"), bi("katakana", "катакана"), bi("romaji", "ромажи")], 0),
    ]),
  },
);

const greetings: Lesson = lesson(
  "konnichiwa",
  bi("Hello and goodbye", "Мэндлэх, салах"),
  bi("おはよう, こんにちは, こんばんは and bowing.", "おはよう, こんにちは, こんばんは, бөхийх ёс."),
  {
    minutes: 11,
    blocks: [
      text(
        null,
        bi(
          "Good morning: おはようございます (ohayō gozaimasu). Hello / good afternoon: こんにちは (konnichiwa) — the last は is read “wa”. Good evening: こんばんは (konbanwa). Goodbye: さようなら (sayōnara) is quite final; colleagues say おつかれさまでした (otsukaresama deshita, “thank you for your hard work”) when leaving, and friends say じゃあね (jā ne, see you).\n\nJapanese people bow (おじぎ, ojigi) instead of shaking hands: a small nod for friends, a deeper bow for teachers, customers and apologies. Use さん (-san) after other people's names, never after your own: バトさん (Bat-san).",
          "Өглөөний мэнд: おはようございます (охаёо гозаймасү). Сайн байна уу / өдрийн мэнд: こんにちは (конничива) — сүүлийн は-г «ва» гэж уншина. Оройн мэнд: こんばんは (конбанва). Баяртай: さようなら (саёонара) нэлээд удаан салахад хэрэглэгдэнэ; хамт ажиллагсад гарахдаа おつかれさまでした (оцүкарэсама дэшита, «ажилдаа ядарсанд баярлалаа»), найзууд じゃあね (жаа нэ, дараа уулзъя) гэдэг.\n\nЯпончууд гар барихын оронд бөхийдөг (おじぎ, ожиги): найзууддаа бага зэрэг толгой дохино, багш, үйлчлүүлэгчид, уучлалт гуйхдаа гүн бөхийнө. Бусдын нэрийн араас さん (-сан) хэрэглэ, өөрийнхөө нэрийн араас хэзээ ч бүү: バトさん (Бат-сан).",
        ),
      ),
    ],
    vocabulary: [w("おはようございます", "охаёо гозаймасү", "good morning", "өглөөний мэнд"), w("こんにちは", "конничива", "hello", "сайн байна уу"), w("こんばんは", "конбанва", "good evening", "оройн мэнд"), w("さようなら", "саёонара", "goodbye", "баяртай"), w("じゃあね", "жаа нэ", "see you", "дараа уулзъя"), w("〜さん", "сан", "Mr / Ms (after a name)", "(нэрийн араас) хүндэтгэлийн үг")],
    examples: [ex("おはようございます、田中さん。", "охаёо гозаймасү, танака сан.", "Өглөөний мэнд, Танака-сан.")],
    quiz: quiz([
      q("gj1", bi("In こんにちは, the last は is read…", "こんにちは-д сүүлийн は-г… гэж уншина"), [bi("wa", "ва"), bi("ha", "ха"), bi("ba", "ба")], 0),
      q("gj2", bi("Where do you NOT use -san?", "-сан-г хаана хэрэглэдэггүй вэ?"), [bi("after your own name", "өөрийн нэрийн араас"), bi("after a teacher's name", "багшийн нэрийн араас"), bi("after a colleague's name", "хамт ажиллагчийн нэрийн араас")], 0),
    ]),
  },
);

const introduce: Lesson = lesson(
  "hajimemashite",
  bi("Introducing yourself", "Өөрийгөө танилцуулах"),
  bi("はじめまして, わたしは…です, よろしくおねがいします.", "はじめまして, わたしは…です, よろしくおねがいします."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "A Japanese self-introduction (じこしょうかい) has three fixed parts:\n1. はじめまして (hajimemashite) — nice to meet you (literally “for the first time”).\n2. わたしは バトです (watashi wa Bato desu) — I am Bat. は (wa) marks the topic, です (desu) means “am / is”, politely.\n3. よろしくおねがいします (yoroshiku onegaishimasu) — please treat me well. This phrase has no exact translation; you will say it every time you meet someone new.\n\nAdd where you are from: モンゴルからきました (Mongoru kara kimashita, I came from Mongolia), or モンゴルじんです (Mongorujin desu, I am Mongolian). Job: がくせいです (gakusei desu, I'm a student).",
          "Японы өөрийгөө танилцуулах (じこしょうかい) нь тогтсон гурван хэсэгтэй:\n1. はじめまして (хажимэмашитэ) — танилцсандаа баяртай байна (шууд утга нь «анх удаа»).\n2. わたしは バトです (ваташи ва Бато дэсү) — Би Бат. は (ва) сэдвийг заана, です (дэсү) нь «байна» гэсэн хүндэтгэлийн үг.\n3. よろしくおねがいします (ёрошикү онэгайшимасү) — намайг сайн хүлээж аваарай. Энэ хэллэгийг яг орчуулах аргагүй; шинэ хүнтэй уулзах бүрдээ хэлнэ.\n\nХаанаас ирснээ нэм: モンゴルからきました (Монгору кара кимашита, би Монголоос ирсэн) эсвэл モンゴルじんです (Монгору жин дэсү, би монгол хүн). Мэргэжил: がくせいです (гакүсэй дэсү, би оюутан).",
        ),
      ),
    ],
    vocabulary: [w("はじめまして", "хажимэмашитэ", "nice to meet you", "танилцсандаа баяртай байна"), w("わたし", "ваташи", "I", "би"), w("です", "дэсү", "am / is (polite)", "байна (хүндэтгэлтэй)"), w("よろしくおねがいします", "ёрошикү онэгайшимасү", "please treat me well", "намайг сайн хүлээж аваарай"), w("モンゴルじん", "монгору жин", "Mongolian (person)", "монгол хүн"), w("がくせい", "гакүсэй", "student", "оюутан")],
    examples: [ex("はじめまして。わたしはアヌです。モンゴルからきました。よろしくおねがいします。", "хажимэмашитэ. ваташи ва ану дэсү. монгору кара кимашита. ёрошикү онэгайшимасү.", "Танилцсандаа баяртай байна. Намайг Ану гэдэг. Би Монголоос ирсэн. Намайг сайн хүлээж аваарай.")],
    quiz: quiz([
      q("ij1", bi("“I am Bat.”", "«Би Бат.»"), [bi("わたしは バトです。", "わたしは バトです。"), bi("バト わたし です は。", "バト わたし です は。"), bi("わたしを バトです。", "わたしを バトです。")], 0),
      q("ij2", bi("You say よろしくおねがいします…", "よろしくおねがいします-г… хэлнэ"), [bi("when you meet someone new", "шинэ хүнтэй танилцахдаа"), bi("only at dinner", "зөвхөн оройн хоолон дээр"), bi("when you are angry", "уурласан үедээ")], 0),
    ]),
  },
);

const thanks: Lesson = lesson(
  "arigato",
  bi("Thank you, please and sorry", "Баярлалаа, гуйя, уучлаарай"),
  bi("ありがとう, すみません, おねがいします, はい and いいえ.", "ありがとう, すみません, おねがいします, はい, いいえ."),
  {
    minutes: 11,
    blocks: [
      text(
        null,
        bi(
          "Thank you: ありがとうございます (arigatō gozaimasu), or ありがとう with friends. すみません (sumimasen) is the most useful word in Japan: “excuse me” to call a waiter, “sorry” for a small mistake, and even “thank you” when someone goes out of their way for you. A real apology is ごめんなさい (gomen nasai) or, very formally, もうしわけありません.\n\nPlease (when asking for something): おねがいします (onegaishimasu): コーヒー、おねがいします. Yes is はい (hai), no is いいえ (iie) — but Japanese people rarely say a direct “no”; you will hear ちょっと… (chotto, “it's a little…”) instead.",
          "Баярлалаа: ありがとうございます (аригатоо гозаймасү), найзуудтайгаа ありがとう. すみません (сүмимасэн) бол Японд хамгийн хэрэгтэй үг: үйлчлэгч дуудахад «уучлаарай», жижиг алдаа гаргахад «өршөөгөөрэй», хэн нэгэн танд төвөг удсан үед бүр «баярлалаа» гэсэн утгаар. Жинхэнэ уучлалт бол ごめんなさい (гомэн насай), маш албан ёсоор もうしわけありません.\n\nГуйя (ямар нэг юм хүсэхдээ): おねがいします (онэгайшимасү): コーヒー、おねがいします (кофе өгөөч). Тийм нь はい (хай), үгүй нь いいえ (иийэ) — гэхдээ японууд шууд «үгүй» гэх нь ховор; оронд нь ちょっと… (чётто, «жаахан…») гэж сонсоно.",
        ),
      ),
    ],
    vocabulary: [w("ありがとうございます", "аригатоо гозаймасү", "thank you", "баярлалаа"), w("すみません", "сүмимасэн", "excuse me / sorry", "уучлаарай"), w("ごめんなさい", "гомэн насай", "I'm sorry", "уучлаарай (уучлал гуйх)"), w("おねがいします", "онэгайшимасү", "please", "гуйя"), w("はい / いいえ", "хай / иийэ", "yes / no", "тийм / үгүй"), w("わかりません", "вакаримасэн", "I don't understand", "ойлгохгүй байна")],
    quiz: quiz([
      q("tj1", bi("To call a waiter you say…", "Үйлчлэгч дуудахдаа… гэнэ"), [bi("すみません", "すみません"), bi("さようなら", "さようなら"), bi("はじめまして", "はじめまして")], 0),
      q("tj2", bi("いいえ means…", "いいえ гэдэг нь…"), [bi("no", "үгүй"), bi("yes", "тийм"), bi("good", "сайн")], 0),
    ]),
  },
);

const numbers: Lesson = lesson(
  "numbers-and-time-in-japanese",
  bi("Numbers, prices and time", "Тоо, үнэ, цаг"),
  bi("いち to ひゃく, yen, and なんじですか.", "いち-ээс ひゃく хүртэл, иен, なんじですか."),
  {
    minutes: 15,
    blocks: [
      {
        type: "letters",
        title: bi("One to ten", "Нэгээс арав"),
        items: [
          { letter: "1 いち", latin: "ичи" },
          { letter: "2 に", latin: "ни" },
          { letter: "3 さん", latin: "сан" },
          { letter: "4 よん / し", latin: "ён / ши" },
          { letter: "5 ご", latin: "го" },
          { letter: "6 ろく", latin: "рокү" },
          { letter: "7 なな / しち", latin: "нана / шичи" },
          { letter: "8 はち", latin: "хачи" },
          { letter: "9 きゅう", latin: "кюү" },
          { letter: "10 じゅう", latin: "жюү" },
        ],
      },
      text(
        null,
        bi(
          "Bigger numbers are built like Mongolian: 11 = じゅういち (ten-one), 20 = にじゅう (two-ten), 35 = さんじゅうご. 100 is ひゃく, 1,000 is せん, and 10,000 has its own word, まん (man) — so 50,000 yen is ごまんえん.\n\nPrices: いくらですか (ikura desu ka, how much is it?) — 500えんです. The yen sign is 円 (en).\n\nTime: いま なんじですか (ima nanji desu ka, what time is it now?) — さんじです (it's 3 o'clock), さんじはん (3:30). Days: げつようび (Mon), かようび, すいようび, もくようび, きんようび, どようび, にちようび (Sun) — they come from the moon, fire, water, wood, metal, earth and sun.",
          "Том тоо монгол хэлтэй адил бүтдэг: 11 = じゅういち (арав-нэг), 20 = にじゅう (хоёр-арав), 35 = さんじゅうご. 100 нь ひゃく, 1000 нь せん, 10 000 нь тусдаа まん (ман) гэсэн үгтэй — тиймээс 50 000 иен нь ごまんえん.\n\nҮнэ: いくらですか (икүра дэсү ка, хэд вэ?) — 500えんです. Иенийн тэмдэг 円 (эн).\n\nЦаг: いま なんじですか (има нанжи дэсү ка, одоо хэдэн цаг болж байна?) — さんじです (гурван цаг), さんじはん (3:30). Гарагууд: げつようび (Даваа), かようび, すいようび, もくようび, きんようび, どようび, にちようび (Ням) — сар, гал, ус, мод, төмөр, шороо, нарнаас гаралтай нь манай гарагийн нэртэй төстэй.",
        ),
      ),
    ],
    vocabulary: [w("ひゃく", "хякү", "hundred", "зуу"), w("まん", "ман", "ten thousand", "арван мянга"), w("いくらですか", "икүра дэсү ка", "how much is it?", "хэд вэ?"), w("えん", "эн", "yen", "иен"), w("なんじですか", "нанжи дэсү ка", "what time is it?", "хэдэн цаг болж байна?"), w("きょう", "кёо", "today", "өнөөдөр"), w("あした", "ашита", "tomorrow", "маргааш")],
    examples: [ex("いま なんじですか。— くじはんです。", "има нанжи дэсү ка. — кужи хан дэсү.", "Одоо хэдэн цаг болж байна? — Есөн цаг хагас.")],
    quiz: quiz([
      q("nj1", bi("にじゅうさん is…", "にじゅうさん бол…"), [bi("23", "23"), bi("32", "32"), bi("13", "13")], 0),
      q("nj2", bi("まん means…", "まん гэдэг нь…"), [bi("10,000", "10 000"), bi("1,000", "1000"), bi("100", "100")], 0),
      q("nj3", bi("にちようび is…", "にちようび бол…"), [bi("Sunday", "Ням"), bi("Monday", "Даваа"), bi("Friday", "Баасан")], 0),
    ]),
  },
);

const grammar: Lesson = lesson(
  "particles-and-masu",
  bi("Particles and です / ます", "Нөхцөл ба です / ます"),
  bi("は, を, に, で and the verb at the end — just like Mongolian.", "は, を, に, で, төгсгөл дэх үйл үг — яг монгол хэл шиг."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Particles: Japanese case endings", "Нөхцөл: япон хэлний тийн ялгал"),
        bi(
          "Japanese marks each word's role with a small particle after it, like Mongolian case endings:\n• は (wa) — the topic: わたしは (as for me…)\n• を (o) — the object, like Mongolian -г/-ыг: すしを たべます (I eat sushi)\n• に (ni) — time and destination, like -д / руу: ろくじに おきます (I get up at six), にほんに いきます (I go to Japan)\n• で (de) — place of action and means, like -д / -аар: うちで たべます (I eat at home), でんしゃで いきます (I go by train)\n• の (no) — of, like -ын: わたしの ほん (my book)\n\nCompare: わたしは まいにち うちで ごはんを たべます = Би өдөр бүр гэртээ хоол иднэ. The order is the same!",
          "Япон хэл үг бүрийн үүргийг араас нь ордог жижиг нөхцөлөөр заадаг нь монгол тийн ялгалтай адил:\n• は (ва) — сэдэв: わたしは (миний хувьд…)\n• を (о) — тусагдахуун, монгол -г/-ыг шиг: すしを たべます (би сүши иднэ)\n• に (ни) — цаг ба чиглэл, -д / руу шиг: ろくじに おきます (би зургаан цагт босно), にほんに いきます (би Япон руу явна)\n• で (дэ) — үйл болох газар, хэрэгсэл, -д / -аар шиг: うちで たべます (би гэртээ иднэ), でんしゃで いきます (би галт тэргээр явна)\n• の (но) — -ын шиг: わたしの ほん (миний ном)\n\nХарьцуул: わたしは まいにち うちで ごはんを たべます = Би өдөр бүр гэртээ хоол иднэ. Дараалал нь яг ижил!",
        ),
      ),
      text(
        bi("Polite verbs: -ます", "Хүндэтгэлийн үйл үг: -ます"),
        bi(
          "Polite verbs end in -ます (masu), and they do not change for I, you, he or they. Negative: -ません (masen). Past: -ました (mashita). Past negative: -ませんでした (masen deshita). Question: add か (ka) at the end — no change in word order!\n• たべます (I eat) → たべません (I don't eat) → たべました (I ate)\n• いきますか (are you going?) — はい、いきます.\nNouns use です: がくせいです (I am a student), がくせいじゃありません (I'm not a student).",
          "Хүндэтгэлийн үйл үг -ます (масү)-аар төгсөх ба би, чи, тэр, тэд гэж хувирдаггүй. Үгүйсгэл: -ません (масэн). Өнгөрсөн: -ました (машита). Өнгөрсөн үгүйсгэл: -ませんでした (масэн дэшита). Асуулт: төгсгөлд か (ка) нэмнэ — үгийн дараалал өөрчлөгдөхгүй, монгол «уу/үү» шиг!\n• たべます (иднэ) → たべません (идэхгүй) → たべました (идсэн)\n• いきますか (явах уу?) — はい、いきます (тийм, явна).\nНэр үгтэй です хэрэглэнэ: がくせいです (би оюутан), がくせいじゃありません (би оюутан биш).",
        ),
      ),
    ],
    vocabulary: [w("たべます", "табэмасү", "eat", "иднэ"), w("のみます", "номимасү", "drink", "ууна"), w("いきます", "икимасү", "go", "явна"), w("きます", "кимасү", "come", "ирнэ"), w("みます", "мимасү", "see, watch", "үзнэ"), w("うち", "үчи", "home", "гэр")],
    examples: [ex("わたしは まいにち コーヒーを のみます。", "ваташи ва майничи коохии о номимасү.", "Би өдөр бүр кофе уудаг."), ex("あした とうきょうに いきますか。", "ашита тоокёо ни икимасү ка.", "Маргааш Токио руу явах уу?")],
    quiz: quiz([
      q("pj1", bi("Which particle marks the object (like -г)?", "Аль нөхцөл тусагдахууныг (-г шиг) заадаг вэ?"), [bi("を", "を"), bi("に", "に"), bi("の", "の")], 0),
      q("pj2", bi("“I didn't eat” (polite past negative) is…", "«Би идээгүй» (хүндэтгэлийн өнгөрсөн үгүйсгэл)…"), [bi("たべませんでした", "たべませんでした"), bi("たべません", "たべません"), bi("たべました", "たべました")], 0),
      q("pj3", bi("To make a question you…", "Асуулт болгохдоо…"), [bi("add か at the end", "төгсгөлд か нэмнэ"), bi("put the verb first", "үйл үгийг эхэнд тавина"), bi("add は at the start", "эхэнд は нэмнэ")], 0),
    ]),
  },
);

const family: Lesson = lesson(
  "family-in-japanese",
  bi("Family", "Гэр бүл"),
  bi("Two sets of words: my family and your family.", "Хоёр төрлийн үг: миний гэр бүл ба таны гэр бүл."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Japanese uses humble words for your own family and respectful words for someone else's:\n• mother: はは (my) / おかあさん (your)\n• father: ちち / おとうさん\n• older brother: あに / おにいさん\n• older sister: あね / おねえさん\n• younger brother: おとうと, younger sister: いもうと\nLike Mongolian, Japanese separates older and younger siblings (ах / дүү, эгч / дүү).\n\nHow many people are in your family? — ごかぞくは なんにんですか. — ごにんです (five people). Counting people: ひとり (1), ふたり (2), さんにん (3), よにん (4).",
          "Япон хэл өөрийн гэр бүлд даруу үг, бусдын гэр бүлд хүндэтгэлийн үг хэрэглэдэг:\n• ээж: はは (миний) / おかあさん (таны)\n• аав: ちち / おとうさん\n• ах: あに / おにいさん\n• эгч: あね / おねえさん\n• эрэгтэй дүү: おとうと, эмэгтэй дүү: いもうと\nМонгол хэл шиг япон хэл ах дүүг ялгадаг.\n\nГэр бүл чинь хэдүүлээ вэ? — ごかぞくは なんにんですか. — ごにんです (таван хүн). Хүн тоолох: ひとり (1), ふたり (2), さんにん (3), よにん (4).",
        ),
      ),
    ],
    vocabulary: [w("かぞく", "казокү", "family", "гэр бүл"), w("はは / おかあさん", "хаха / окаасан", "mother (mine / yours)", "ээж (миний / таны)"), w("ちち / おとうさん", "чичи / отоосан", "father (mine / yours)", "аав (миний / таны)"), w("あに", "ани", "(my) older brother", "(миний) ах"), w("いもうと", "имоото", "younger sister", "эмэгтэй дүү"), w("ふたり", "фүтари", "two people", "хоёр хүн")],
    examples: [ex("ははは せんせいです。", "хаха ва сэнсэй дэсү.", "Миний ээж багш.")],
    quiz: quiz([
      q("fj1", bi("“Your mother” (respectful) is…", "«Таны ээж» (хүндэтгэлтэй)…"), [bi("おかあさん", "おかあさん"), bi("はは", "はは"), bi("あね", "あね")], 0),
      q("fj2", bi("いもうと means…", "いもうと гэдэг нь…"), [bi("younger sister", "эмэгтэй дүү"), bi("older sister", "эгч"), bi("mother", "ээж")], 0),
    ]),
  },
);

const food: Lesson = lesson(
  "food-and-shopping-in-japanese",
  bi("Food, restaurants and shops", "Хоол, ресторан, дэлгүүр"),
  bi("いただきます, …をください, and paying at a konbini.", "いただきます, …をください, комбинид төлөх."),
  {
    minutes: 13,
    blocks: [
      text(
        null,
        bi(
          "When you enter a shop or restaurant, staff call out いらっしゃいませ (irasshaimase, welcome!) — you don't need to answer. To order: ラーメンを ください (rāmen o kudasai, ramen, please) or これを おねがいします (this one, please), pointing at the menu. The bill: おかいけい おねがいします.\n\nBefore eating, say いただきます (itadakimasu, “I humbly receive”); after eating, ごちそうさまでした (gochisōsama deshita). Never stick your chopsticks upright in rice — it is done only at funerals. There is no tipping in Japan.\n\nThe convenience store (コンビニ, konbini) is open 24 hours: food, drinks, tickets, bills and ATMs. You put your money in a small tray, not directly in the cashier's hand.",
          "Дэлгүүр, ресторанд ороход ажилтнууд いらっしゃいませ (ирасшаймасэ, тавтай морил!) гэж дуудна — хариулах шаардлагагүй. Захиалахдаа: ラーメンを ください (раамэн о күдасай, рамэн өгөөч) эсвэл цэсийг заан これを おねがいします (үүнийг авъя). Тооцоо: おかいけい おねがいします.\n\nХоол идэхийн өмнө いただきます (итадакимасү, «даруухнаар хүртье»), идсэний дараа ごちそうさまでした (гочисоосама дэшита) гэнэ. Савхаа будаанд хэзээ ч босоо бүү хатга — үүнийг зөвхөн оршуулгын ёсонд хийдэг. Японд цайны мөнгө өгдөггүй.\n\nТав тухтай дэлгүүр (コンビニ, комбини) 24 цаг ажилладаг: хоол, ундаа, тасалбар, төлбөр, АТМ. Мөнгөө кассчны гарт биш, жижиг тавиур дээр тавина.",
        ),
      ),
    ],
    vocabulary: [w("いただきます", "итадакимасү", "said before eating", "хоолны өмнө хэлдэг үг"), w("〜を ください", "о күдасай", "…, please (give me)", "… өгөөч"), w("ごはん", "гохан", "rice; meal", "будаа; хоол"), w("みず", "мизү", "water", "ус"), w("おいしい", "ойшии", "delicious", "амттай"), w("たかい / やすい", "такай / ясүй", "expensive / cheap", "үнэтэй / хямд"), w("コンビニ", "комбини", "convenience store", "тав тухтай дэлгүүр")],
    examples: [ex("すみません、みずを ください。", "сүмимасэн, мизү о күдасай.", "Уучлаарай, ус өгөөч."), ex("これは いくらですか。", "корэ ва икүра дэсү ка.", "Энэ хэд вэ?")],
    quiz: quiz([
      q("oj1", bi("Before eating you say…", "Хоолны өмнө… гэнэ"), [bi("いただきます", "いただきます"), bi("ごちそうさまでした", "ごちそうさまでした"), bi("いらっしゃいませ", "いらっしゃいませ")], 0),
      q("oj2", bi("Tipping in Japan is…", "Японд цайны мөнгө…"), [bi("not done", "өгдөггүй"), bi("20%", "20%"), bi("required", "заавал өгнө")], 0),
    ]),
  },
);

const daily: Lesson = lesson(
  "daily-life-in-japanese",
  bi("Daily life and weather", "Өдөр тутам ба цаг агаар"),
  bi("Your routine, the four seasons and small talk about the weather.", "Өдрийн хэвшил, дөрвөн улирал, цаг агаарын тухай яриа."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Routine verbs: おきます (get up), ねます (go to bed), はたらきます (work), べんきょうします (study), かえります (go home). Time + に: しちじに おきます (I get up at seven).\n\nJapanese people love talking about the weather and the seasons: あついですね (it's hot, isn't it?), さむいですね (it's cold, isn't it?), いい てんきですね (nice weather, isn't it?). The ending ね (ne) asks the other person to agree, like Mongolian «шүү дээ / тийм ээ?».\n\nThe four seasons: はる (spring, cherry blossoms), なつ (summer, hot and humid, rainy season in June), あき (autumn, red leaves), ふゆ (winter, snow in the north). Summers are much more humid than in Mongolia.",
          "Өдрийн хэвшлийн үйл үг: おきます (босох), ねます (унтах), はたらきます (ажиллах), べんきょうします (хичээл хийх), かえります (гэртээ харих). Цаг + に: しちじに おきます (би долоон цагт босдог).\n\nЯпончууд цаг агаар, улирлын тухай ярих дуртай: あついですね (халуун байна, тийм ээ?), さむいですね (хүйтэн байна, тийм ээ?), いい てんきですね (цаг агаар сайхан байна шүү). Төгсгөлийн ね (нэ) нь монгол «шүү дээ / тийм ээ?» шиг хүнээс санал нийлэхийг хүснэ.\n\nДөрвөн улирал: はる (хавар, интоорын цэцэг), なつ (зун, халуун чийглэг, 6-р сард борооны улирал), あき (намар, улаан навч), ふゆ (өвөл, хойд хэсэгт цас). Зун нь Монголоос хамаагүй чийглэг.",
        ),
      ),
    ],
    vocabulary: [w("おきます", "окимасү", "get up", "босох"), w("ねます", "нэмасү", "go to bed", "унтах"), w("はたらきます", "хатаракимасү", "work", "ажиллах"), w("あつい", "ацүй", "hot", "халуун"), w("さむい", "самүй", "cold", "хүйтэн"), w("てんき", "тэнки", "weather", "цаг агаар"), w("はる / なつ / あき / ふゆ", "хару / нацү / аки / фүю", "spring / summer / autumn / winter", "хавар / зун / намар / өвөл")],
    examples: [ex("きょうは さむいですね。", "кёо ва самүй дэсү нэ.", "Өнөөдөр хүйтэн байна, тийм ээ?")],
    quiz: quiz([
      q("dj1", bi("ね at the end of a sentence…", "Өгүүлбэрийн төгсгөлийн ね…"), [bi("asks the listener to agree", "сонсогчоос санал нийлэхийг хүснэ"), bi("makes it past tense", "өнгөрсөн цаг болгоно"), bi("means “no”", "«үгүй» гэсэн утгатай")], 0),
      q("dj2", bi("なつ is…", "なつ бол…"), [bi("summer", "зун"), bi("winter", "өвөл"), bi("spring", "хавар")], 0),
    ]),
  },
);

const travel: Lesson = lesson(
  "directions-and-trains-in-japanese",
  bi("Directions and trains", "Зам ба галт тэрэг"),
  bi("…はどこですか, みぎ, ひだり, まっすぐ, and the shinkansen.", "…はどこですか, みぎ, ひだり, まっすぐ, шинкансэн."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Where is…? — …は どこですか: すみません、えきは どこですか (excuse me, where is the station?). You will hear: まっすぐ (straight on), みぎ (right), ひだり (left), ちかい (near), とおい (far). Japanese addresses rarely use street names, so people give directions by landmarks: コンビニの かどを みぎ (right at the convenience-store corner).\n\nTrains are fast and exactly on time. In cities, tap an IC card (Suica, PASMO) at the gate. The shinkansen (しんかんせん, bullet train) runs at up to 320 km/h: Tokyo to Osaka takes about two and a half hours. Queue in line on the platform and speak quietly on the train; phone calls are not made in carriages.",
          "…хаана байдаг вэ? — …は どこですか: すみません、えきは どこですか (уучлаарай, буудал хаана байдаг вэ?). Ийм хариулт сонсоно: まっすぐ (чигээрээ), みぎ (баруун), ひだり (зүүн), ちかい (ойрхон), とおい (хол). Японы хаягт гудамжны нэр ховор хэрэглэгддэг тул хүмүүс тэмдэгт газраар зам заадаг: コンビニの かどを みぎ (комбинийн булангаар баруун тийш).\n\nГалт тэрэг хурдан бөгөөд яг цагтаа явдаг. Хотод IC карт (Suica, PASMO)-аа хаалганд уншуулна. Шинкансэн (しんかんせん, сум галт тэрэг) цагт 320 км хүртэл хурдалдаг: Токиогоос Осака хүртэл хоёр цаг хагас орчим. Тавцан дээр дараалалд зогсож, галт тэргэнд чимээгүй ярь; вагонд утсаар ярьдаггүй.",
        ),
      ),
    ],
    vocabulary: [w("どこですか", "доко дэсү ка", "where is it?", "хаана байдаг вэ?"), w("えき", "эки", "station", "буудал"), w("みぎ", "миги", "right", "баруун"), w("ひだり", "хидари", "left", "зүүн"), w("まっすぐ", "массүгү", "straight on", "чигээрээ"), w("でんしゃ", "дэнша", "train", "галт тэрэг"), w("しんかんせん", "шинкансэн", "bullet train", "сум галт тэрэг")],
    examples: [ex("すみません、えきは どこですか。— まっすぐ いって、みぎです。", "сүмимасэн, эки ва доко дэсү ка. — массүгү иттэ, миги дэсү.", "Уучлаарай, буудал хаана байдаг вэ? — Чигээрээ яваад баруун талд.")],
    quiz: quiz([
      q("rj1", bi("ひだり means…", "ひだり гэдэг нь…"), [bi("left", "зүүн"), bi("right", "баруун"), bi("straight on", "чигээрээ")], 0),
      q("rj2", bi("On Japanese trains you should…", "Японы галт тэргэнд…"), [bi("speak quietly and not make phone calls", "чимээгүй ярьж, утсаар ярихгүй"), bi("eat loudly", "чанга дуугаар хооллох"), bi("stand on the seats", "суудал дээр зогсох")], 0),
    ]),
  },
);

const review: Lesson = lesson(
  "japanese-a1-review",
  bi("Course review", "Сургалтын давтлага"),
  bi("Everything from the course in one page.", "Сургалтын бүх зүйлийг нэг хуудсанд."),
  {
    minutes: 13,
    blocks: [
      text(
        bi("The five rules to remember", "Санах ёстой таван дүрэм"),
        bi(
          "1. Three scripts: hiragana for Japanese words and endings, katakana for foreign words, kanji for meaning.\n2. The verb is at the end and particles follow words: は topic, を object, に time / destination, で place / means, の of.\n3. Polite verbs: -ます, -ません, -ました, -ませんでした; questions add か.\n4. Humble words for your family, respectful words for others'; -さん after other people's names.\n5. すみません is your most useful word; いただきます before eating.",
          "1. Гурван бичиг: япон үг, нөхцөлд хирагана, харь үгэнд катакана, утганд ханз.\n2. Үйл үг төгсгөлд, нөхцөл үгийн араас: は сэдэв, を тусагдахуун, に цаг / чиглэл, で газар / хэрэгсэл, の -ын.\n3. Хүндэтгэлийн үйл үг: -ます, -ません, -ました, -ませんでした; асуултад か нэмнэ.\n4. Өөрийн гэр бүлд даруу үг, бусдынхад хүндэтгэлийн үг; бусдын нэрийн араас -さん.\n5. すみません бол хамгийн хэрэгтэй үг; хоолны өмнө いただきます.",
        ),
      ),
      note(bi("Next step: the Japanese-Language Proficiency Test (JLPT) starts at N5, close to A1, and is held twice a year in Ulaanbaatar. Many Japanese schools and employers ask for N4 or N3.", "Дараагийн алхам: Япон хэлний чадварын шалгалт (JLPT) A1-тэй ойролцоо N5 түвшнээс эхэлдэг бөгөөд Улаанбаатарт жилд хоёр удаа зохиогддог. Японы олон сургууль, ажил олгогч N4 эсвэл N3 шаарддаг.")),
    ],
  },
);

const assessment: Lesson = lesson(
  "japanese-a1-assessment",
  bi("A1 assessment", "A1 шалгалт"),
  bi("Twelve questions across the whole course. Pass mark 70%.", "Бүх сургалтыг хамарсан арван хоёр асуулт. Тэнцэх оноо 70%."),
  {
    minutes: 20,
    blocks: [text(null, bi("Answer the twelve questions below. You need 70% to pass, and you can try as many times as you like.", "Доорх арван хоёр асуултад хариулна уу. Тэнцэхийн тулд 70% авах шаардлагатай, хэдэн ч удаа оролдож болно."))],
    quiz: {
      title: bi("A1 assessment", "A1 шалгалт"),
      passPercent: 70,
      questions: [
        q("ja1", bi("Foreign words are written in…", "Харь үгийг… бичдэг"), [bi("katakana", "катаканаар"), bi("hiragana", "хираганаар"), bi("only kanji", "зөвхөн ханзаар")], 0),
        q("ja2", bi("Read: やま", "Уншаарай: やま"), [bi("яма (mountain)", "яма (уул)"), bi("кава (river)", "кава (гол)"), bi("мизү (water)", "мизү (ус)")], 0),
        q("ja3", bi("“Good morning” is…", "«Өглөөний мэнд»…"), [bi("おはようございます", "おはようございます"), bi("こんばんは", "こんばんは"), bi("さようなら", "さようなら")], 0),
        q("ja4", bi("“Nice to meet you” (first meeting):", "«Танилцсандаа баяртай байна» (анх уулзахад):"), [bi("はじめまして", "はじめまして"), bi("ごちそうさまでした", "ごちそうさまでした"), bi("おつかれさまでした", "おつかれさまでした")], 0),
        q("ja5", bi("さんじゅうご is…", "さんじゅうご бол…"), [bi("35", "35"), bi("53", "53"), bi("305", "305")], 0),
        q("ja6", bi("すしを たべます — を marks…", "すしを たべます — を нь…-г заана"), [bi("the object", "тусагдахуун"), bi("the place", "газар"), bi("the time", "цаг")], 0),
        q("ja7", bi("“I went” (polite past of いきます):", "«Би явсан» (いきます-ийн өнгөрсөн цаг):"), [bi("いきました", "いきました"), bi("いきません", "いきません"), bi("いきますか", "いきますか")], 0),
        q("ja8", bi("Your own mother is…", "Өөрийн ээжийг…"), [bi("はは", "はは"), bi("おかあさん", "おかあさん"), bi("おねえさん", "おねえさん")], 0),
        q("ja9", bi("To ask for water:", "Ус гуйхдаа:"), [bi("みずを ください", "みずを ください"), bi("みずは どこですか", "みずは どこですか"), bi("みずです", "みずです")], 0),
        q("ja10", bi("いくらですか means…", "いくらですか гэдэг нь…"), [bi("how much is it?", "хэд вэ?"), bi("what time is it?", "хэдэн цаг болж байна?"), bi("where is it?", "хаана байдаг вэ?")], 0),
        q("ja11", bi("さむい means…", "さむい гэдэг нь…"), [bi("cold", "хүйтэн"), bi("hot", "халуун"), bi("delicious", "амттай")], 0),
        q("ja12", bi("みぎ is…", "みぎ бол…"), [bi("right", "баруун"), bi("left", "зүүн"), bi("straight on", "чигээрээ")], 0),
      ],
    },
  },
);

const modules: Module[] = [
  { slug: "welcome", number: 1, title: bi("Welcome to Japanese", "Япон хэлэнд тавтай морил"), summary: bi("Why Japanese, and how the course works.", "Яагаад япон хэл, сургалт хэрхэн явагдах вэ."), lessons: [whyJapanese] },
  { slug: "writing", number: 2, title: bi("Writing", "Бичиг"), summary: bi("Hiragana, katakana and your first kanji.", "Хирагана, катакана, анхны ханз."), lessons: [hiragana, katakana, kanji] },
  { slug: "greetings", number: 3, title: bi("Greetings", "Мэндчилгээ"), summary: bi("Hello, introductions and polite words.", "Мэндчилгээ, танилцах, эелдэг үгс."), lessons: [greetings, introduce, thanks] },
  { slug: "numbers-and-time", number: 4, title: bi("Numbers and Time", "Тоо ба цаг"), summary: bi("Numbers, yen and time.", "Тоо, иен, цаг."), lessons: [numbers] },
  { slug: "grammar-foundations", number: 5, title: bi("Grammar Foundations", "Дүрмийн үндэс"), summary: bi("Particles and polite verbs.", "Нөхцөл ба хүндэтгэлийн үйл үг."), lessons: [grammar] },
  { slug: "people-and-family", number: 6, title: bi("People and Family", "Хүмүүс ба гэр бүл"), summary: bi("Family words, mine and yours.", "Гэр бүлийн үгс, миний ба таны."), lessons: [family] },
  { slug: "food-and-shopping", number: 7, title: bi("Food and Shopping", "Хоол ба дэлгүүр"), summary: bi("Restaurants, table manners and the konbini.", "Ресторан, ширээний ёс, комбини."), lessons: [food] },
  { slug: "daily-life", number: 8, title: bi("Daily Life", "Өдөр тутмын амьдрал"), summary: bi("Routine, seasons and weather.", "Хэвшил, улирал, цаг агаар."), lessons: [daily] },
  { slug: "travel", number: 9, title: bi("Travel", "Аялал"), summary: bi("Directions and trains.", "Зам ба галт тэрэг."), lessons: [travel] },
  { slug: "final-assessment", number: 10, title: bi("Final Assessment", "Төгсөлтийн шалгалт"), summary: bi("Review and the A1 assessment.", "Давтлага ба A1 шалгалт."), lessons: [review, assessment] },
];

export const japaneseA1: Course = {
  slug: "japanese-for-beginners-a1",
  category: "japanese",
  subject: "ja",
  level: "A1",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("Japanese for Beginners — A1", "Япон хэлний анхан шат — A1"),
  subtitle: bi("Read hiragana and katakana, greet people, and get by in Japan.", "Хирагана, катакана уншиж, мэндэлж, Японд өдөр тутам харилцах."),
  description: bi(
    "A first course in Japanese for Mongolian speakers. Japanese grammar works much like Mongolian: the verb at the end and small particles that act like our case endings. Learn hiragana, katakana and your first kanji, greetings and bowing, numbers, yen and time, particles and polite -ます verbs, and handle family, food, the konbini, the weather and trains, finishing with an A1 assessment. Every word has a reading guide and you can listen to each one.",
    "Монгол хэлтэй хүмүүст зориулсан япон хэлний анхан шатны сургалт. Япон хэлний дүрэм монгол хэлтэй их төстэй: үйл үг төгсгөлд ирж, жижиг нөхцөл нь манай тийн ялгал шиг үүрэгтэй. Хирагана, катакана, анхны ханз, мэндчилгээ, бөхийх ёс, тоо, иен, цаг, нөхцөл, хүндэтгэлийн -ます үйл үгийг сурч, гэр бүл, хоол, комбини, цаг агаар, галт тэрэгний тухай харилцаж сураад A1 шалгалтаар төгсөнө. Үг бүр дуудлагын заавартай бөгөөд бүгдийг нь сонсож болно.",
  ),
  image: "/images/japanese/fuji-kawaguchi.jpg",
  imageAlt: bi("Mount Fuji from Lake Kawaguchi", "Кавагүчи нуураас харагдах Фүжи уул"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Read and write hiragana and katakana, and recognise your first kanji", "Хирагана, катакана уншиж бичих, анхны ханзаа таних"),
    bi("Greet people, bow and introduce yourself politely", "Мэндэлж, бөхийж, өөрийгөө хүндэтгэлтэйгээр танилцуулах"),
    bi("Use particles and polite -ます verbs in simple sentences", "Нөхцөл, хүндэтгэлийн -ます үйл үгийг энгийн өгүүлбэрт хэрэглэх"),
    bi("Order food, shop and travel in Japan", "Японд хоол захиалах, дэлгүүр хэсэх, аялах"),
  ],
  price: { usd: 25, mnt: 87000 },
  modules,
};
