import type { Course, Lesson, Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/*
 * German for Beginners — A1. Written for Mongolian speakers starting from zero.
 * DRAFT CONTENT, not yet reviewed by a qualified German teacher. The reading column is a rough guide in
 * Mongolian Cyrillic; "Listen" uses the device's German voice.
 */

const whyGerman: Lesson = lesson(
  "why-learn-german",
  bi("Why learn German?", "Яагаад герман хэл сурах вэ?"),
  bi("Germany, Austria and Switzerland, and Mongolia's German connection.", "Герман, Австри, Швейцарь, Монгол ба Германы холбоо."),
  {
    minutes: 8,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "German is the first language of about 95 million people in Germany, Austria, Switzerland, Liechtenstein and Luxembourg, the largest native language in the European Union. Germany is famous for engineering, cars, science and free or low-cost university education, also for foreign students.\n\nMongolia has a long German connection: in the 1970s and 80s thousands of Mongolians studied and trained in East Germany, and today many Mongolians study, work and do nursing training in Germany.",
          "Герман хэл бол Герман, Австри, Швейцарь, Лихтенштейн, Люксембургийн 95 орчим сая хүний эх хэл бөгөөд Европын холбоонд хамгийн олон хүний эх хэл. Герман инженерчлэл, машин, шинжлэх ухаан, гадаад оюутнуудад ч үнэгүй буюу хямд их сургуулийн боловсролоороо алдартай.\n\nМонгол, Германы холбоо урт удаан: 1970–80-аад онд мянга мянган монгол хүн Зүүн Германд суралцаж, мэргэжил эзэмшсэн бөгөөд өнөөдөр олон монголчууд Германд суралцаж, ажиллаж, сувилахуйн сургалтад хамрагдаж байна.",
        ),
      ),
      note(bi("German nouns always start with a capital letter: das Haus, die Mongolei. That makes them easy to spot!", "Герман нэр үг үргэлж том үсгээр эхэлдэг: das Haus, die Mongolei. Тиймээс амархан танигдана!")),
    ],
    vocabulary: [w("Deutsch", "дойч", "German (language)", "герман хэл"), w("Deutschland", "дойчланд", "Germany", "Герман улс"), w("die Mongolei", "ди монголай", "Mongolia", "Монгол Улс"), w("lernen", "лэрнэн", "to learn", "сурах")],
    quiz: quiz([
      q("wg1", bi("German nouns always start with…", "Герман нэр үг үргэлж… эхэлдэг"), [bi("a capital letter", "том үсгээр"), bi("a small letter", "жижиг үсгээр"), bi("the letter D", "D үсгээр")], 0),
      q("wg2", bi("German is spoken in Germany, Austria and…", "Герман хэлээр Герман, Австри болон… ярьдаг"), [bi("Switzerland", "Швейцарь"), bi("Spain", "Испани"), bi("Norway", "Норвеги")], 0),
    ]),
  },
);

const soundsDe: Lesson = lesson(
  "german-sounds-and-letters",
  bi("Sounds and special letters", "Авиа ба онцгой үсэг"),
  bi("ä, ö, ü, ß, and ei, ie, sch, ch.", "ä, ö, ü, ß ба ei, ie, sch, ch."),
  {
    minutes: 14,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "German is mostly read as it is written, like Mongolian. Learn a few rules and you can read any word.\n\nÜ sounds like Mongolian ү (über), Ö like ө (schön), Ä like э (Mädchen). ß is a double s (Straße).\n\nei sounds “ай” (mein, nein); ie sounds “ий” (Liebe, Bier); eu and äu sound “ой” (Deutsch, Häuser). sch is ш (Schule), w is в (Wasser), v is usually ф (Vater), z is ц (Zeit), and j is й (ja). ch is a soft х after e/i (ich) and a harder х after a/o/u (Buch).",
          "Герман хэлийг монгол хэл шиг ихэвчлэн бичсэнээр нь уншдаг. Хэдэн дүрэм сураад ямар ч үгийг уншиж чадна.\n\nÜ нь монгол ү (über), Ö нь ө (schön), Ä нь э (Mädchen) шиг. ß нь давхар s (Straße).\n\nei «ай» (mein, nein); ie «ий» (Liebe, Bier); eu, äu «ой» (Deutsch, Häuser) гэж дуудагдана. sch нь ш (Schule), w нь в (Wasser), v ихэвчлэн ф (Vater), z нь ц (Zeit), j нь й (ja). ch нь e/i-ийн дараа зөөлөн х (ich), a/o/u-ийн дараа хатуу х (Buch).",
        ),
      ),
      note(bi("Good news for Mongolians: German ö and ü are the same sounds as our ө and ү, which most other learners find hard.", "Монголчуудад сайн мэдээ: герман ö, ü нь манай ө, ү-тэй ижил авиа бөгөөд бусад суралцагчдад хэцүү байдаг.")),
    ],
    vocabulary: [w("schön", "шөн", "beautiful", "сайхан"), w("über", "үбэр", "over, about", "дээгүүр, тухай"), w("mein", "майн", "my", "миний"), w("Bier", "бийр", "beer", "шар айраг"), w("Schule", "шүлэ", "school", "сургууль"), w("Wasser", "вассэр", "water", "ус"), w("ich", "ихь", "I", "би")],
    quiz: quiz([
      q("sd1", bi("German ü sounds like Mongolian…", "Герман ü монголын… шиг"), [bi("ү", "ү"), bi("у", "у"), bi("и", "и")], 0),
      q("sd2", bi("How is “mein” read?", "“mein”-ийг хэрхэн унших вэ?"), [bi("майн", "майн"), bi("мэйн", "мэйн"), bi("миин", "миин")], 0),
      q("sd3", bi("German w sounds like…", "Герман w… шиг"), [bi("в", "в"), bi("у", "у"), bi("ф", "ф")], 0),
    ]),
  },
);

const helloDe: Lesson = lesson(
  "hallo-and-guten-tag",
  bi("Hello and goodbye", "Мэндлэх, салах"),
  bi("Hallo, Guten Tag, Tschüss, and du or Sie.", "Hallo, Guten Tag, Tschüss, du эсвэл Sie."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Hallo is a friendly hello; Guten Tag (good day) is more formal. In the morning: Guten Morgen; in the evening: Guten Abend. Goodbye is Auf Wiedersehen (formal) or Tschüss (friendly).\n\nGerman has two “you”s, like Mongolian та and чи: Sie (polite, always with a capital S) for strangers, older people and at work; du (friendly) for friends, family and children. How are you? — Wie geht es Ihnen? (polite) / Wie geht's? (friendly). Answer: Gut, danke!",
          "Hallo бол дотно мэндчилгээ; Guten Tag (сайхан өдөр) илүү албан ёсны. Өглөө: Guten Morgen; орой: Guten Abend. Баяртай гэдэг нь Auf Wiedersehen (албан ёсны) эсвэл Tschüss (дотно).\n\nМонгол та, чи шиг герман хэлэнд хоёр «чи» бий: Sie (хүндэтгэлийн, үргэлж том S-ээр) танихгүй, ахмад хүн, ажил дээр; du (дотно) найз нөхөд, гэр бүл, хүүхдэд. Сайн уу? — Wie geht es Ihnen? (хүндэтгэлтэй) / Wie geht's? (дотно). Хариу: Gut, danke!",
        ),
      ),
    ],
    vocabulary: [w("Hallo", "халло", "hello", "сайн уу"), w("Guten Tag", "гүтэн таг", "good day", "өдрийн мэнд"), w("Guten Morgen", "гүтэн морген", "good morning", "өглөөний мэнд"), w("Auf Wiedersehen", "ауф видэрзээн", "goodbye", "баяртай"), w("Tschüss", "чүс", "bye", "баяртай (дотно)"), w("Wie geht's?", "ви гээтс?", "how are you?", "сайн уу?")],
    examples: [ex("Guten Tag! Wie geht es Ihnen?", "гүтэн таг! ви гээт эс иинэн?", "Сайн байна уу! Сайн байна уу? (хүндэтгэлтэй)"), ex("Gut, danke. Und Ihnen?", "гүт, данкэ. унт иинэн?", "Сайн, баярлалаа. Та сайн уу?")],
    quiz: quiz([
      q("hd1", bi("The polite “you” is…", "Хүндэтгэлийн «та»…"), [bi("Sie", "Sie"), bi("du", "du")], 0),
      q("hd2", bi("You leave a job interview. You say…", "Ажлын ярилцлагаас гарахдаа…"), [bi("Auf Wiedersehen", "Auf Wiedersehen"), bi("Tschüss", "Tschüss"), bi("Hallo", "Hallo")], 0),
    ]),
  },
);

const introduceDe: Lesson = lesson(
  "introducing-yourself-in-german",
  bi("Introducing yourself", "Өөрийгөө танилцуулах"),
  bi("Ich heiße…, ich komme aus der Mongolei.", "Ich heiße…, ich komme aus der Mongolei."),
  {
    minutes: 13,
    blocks: [
      text(
        null,
        bi(
          "My name is: Ich heiße Bat or Mein Name ist Bat. Ask: Wie heißen Sie? (polite) / Wie heißt du? (friendly).\n\nWhere from: Ich komme aus der Mongolei (I come from Mongolia), Ich wohne in Ulaanbaatar (I live in Ulaanbaatar). Job: Ich bin Student (male) / Studentin (female), Ich bin Krankenpfleger (nurse, m) / Krankenpflegerin (f). No “a” before jobs!\n\nNice to meet you: Freut mich!",
          "Намайг… гэдэг: Ich heiße Бат эсвэл Mein Name ist Бат. Асуухдаа: Wie heißen Sie? (хүндэтгэлтэй) / Wie heißt du? (дотно).\n\nХаанаас: Ich komme aus der Mongolei (би Монголоос ирсэн), Ich wohne in Ulaanbaatar (би Улаанбаатарт амьдардаг). Мэргэжил: Ich bin Student (эрэгтэй) / Studentin (эмэгтэй), Ich bin Krankenpfleger (сувилагч, эр) / Krankenpflegerin (эм). Мэргэжлийн өмнө «a» хэрэглэхгүй!\n\nТанилцсандаа баяртай байна: Freut mich!",
        ),
      ),
    ],
    vocabulary: [w("ich heiße", "ихь хайсэ", "my name is", "намайг … гэдэг"), w("kommen aus", "коммэн аус", "to come from", "…-аас ирэх"), w("wohnen", "воонэн", "to live", "амьдрах"), w("Student / Studentin", "штудэнт / штудэнтин", "student (m / f)", "оюутан (эр / эм)"), w("Arzt / Ärztin", "арцт / эрцтин", "doctor (m / f)", "эмч (эр / эм)"), w("Freut mich", "фройт михь", "nice to meet you", "танилцсандаа баяртай байна")],
    examples: [ex("Ich heiße Anu. Ich komme aus der Mongolei.", "ихь хайсэ ану. ихь коммэ аус дэр монголай.", "Намайг Ану гэдэг. Би Монголоос ирсэн."), ex("Wie heißen Sie? — Ich heiße Thomas. Freut mich!", "ви хайсэн зи? — ихь хайсэ томас. фройт михь!", "Таныг хэн гэдэг вэ? — Томас. Танилцсандаа баяртай байна!")],
    quiz: quiz([
      q("id1", bi("“I come from Mongolia.”", "«Би Монголоос ирсэн.»"), [bi("Ich komme aus der Mongolei.", "Ich komme aus der Mongolei."), bi("Ich heiße Mongolei.", "Ich heiße Mongolei."), bi("Ich bin aus Mongolei kommen.", "Ich bin aus Mongolei kommen.")], 0),
      q("id2", bi("A female student says…", "Эмэгтэй оюутан…"), [bi("Ich bin Studentin.", "Ich bin Studentin."), bi("Ich bin ein Student.", "Ich bin ein Student."), bi("Ich Studentin.", "Ich Studentin.")], 0),
    ]),
  },
);

const thanksDe: Lesson = lesson(
  "danke-and-bitte",
  bi("Danke, bitte and Entschuldigung", "Danke, bitte, Entschuldigung"),
  bi("Thank you, please, sorry, yes and no.", "Баярлалаа, гуйя, уучлаарай, тийм, үгүй."),
  {
    minutes: 11,
    blocks: [
      text(
        null,
        bi(
          "Danke (thank you), Vielen Dank (thank you very much). Bitte has three jobs: please, you're welcome, and “here you are” when handing something over.\n\nEntschuldigung means sorry and excuse me: Entschuldigung, wo ist der Bahnhof? (excuse me, where is the station?). Yes is ja, no is nein. “Not” is nicht: Ich verstehe nicht (I don't understand).",
          "Danke (баярлалаа), Vielen Dank (маш их баярлалаа). Bitte гурван үүрэгтэй: гуйя, зүгээр ээ, юм өгөхдөө «ав».\n\nEntschuldigung нь уучлаарай, анхаарал татах: Entschuldigung, wo ist der Bahnhof? (уучлаарай, галт тэрэгний буудал хаана байдаг вэ?). Тийм нь ja, үгүй нь nein. «-гүй» нь nicht: Ich verstehe nicht (би ойлгохгүй байна).",
        ),
      ),
    ],
    vocabulary: [w("danke", "данкэ", "thank you", "баярлалаа"), w("bitte", "биттэ", "please; you're welcome", "гуйя; зүгээр ээ"), w("Entschuldigung", "энтшулдигунг", "sorry, excuse me", "уучлаарай"), w("ja", "я", "yes", "тийм"), w("nein", "найн", "no", "үгүй"), w("Ich verstehe nicht", "ихь фэрштээ нихьт", "I don't understand", "ойлгохгүй байна")],
    examples: [ex("Können Sie das bitte wiederholen?", "кённэн зи дас биттэ видэрхоолэн?", "Та үүнийг давтаж хэлж өгөхгүй юу?")],
    quiz: quiz([
      q("td1", bi("The answer to Danke is…", "Danke-ийн хариу…"), [bi("Bitte", "Bitte"), bi("Tschüss", "Tschüss"), bi("Nein", "Nein")], 0),
      q("td2", bi("“I don't understand.”", "«Би ойлгохгүй байна.»"), [bi("Ich verstehe nicht.", "Ich verstehe nicht."), bi("Ich nicht verstehe.", "Ich nicht verstehe."), bi("Nein ich verstehe.", "Nein ich verstehe.")], 0),
    ]),
  },
);

const numbersDe: Lesson = lesson(
  "numbers-in-german",
  bi("Numbers and prices", "Тоо ба үнэ"),
  bi("Eins to hundert, and why 21 is “one-and-twenty”.", "Eins-ээс hundert хүртэл, 21 яагаад «нэг ба хорь» вэ."),
  {
    minutes: 14,
    blocks: [
      {
        type: "letters",
        title: bi("Zero to twelve", "Тэгээс арван хоёр"),
        items: [
          { letter: "0 null", latin: "нулл" },
          { letter: "1 eins", latin: "айнс" },
          { letter: "2 zwei", latin: "цвай" },
          { letter: "3 drei", latin: "драй" },
          { letter: "4 vier", latin: "фийр" },
          { letter: "5 fünf", latin: "фүнф" },
          { letter: "6 sechs", latin: "зэкс" },
          { letter: "7 sieben", latin: "зийбэн" },
          { letter: "8 acht", latin: "ахт" },
          { letter: "9 neun", latin: "нойн" },
          { letter: "10 zehn", latin: "цээн" },
          { letter: "11 elf", latin: "элф" },
          { letter: "12 zwölf", latin: "цвөлф" },
        ],
      },
      text(
        null,
        bi(
          "13–19 add -zehn: dreizehn, vierzehn. Tens end in -zig: zwanzig (20), dreißig (30), vierzig, fünfzig… hundert (100).\n\nThe surprise: from 21, German says the ones first: einundzwanzig (21) is “one-and-twenty”, fünfundvierzig (45) “five-and-forty”. Listen carefully to phone numbers and prices!\n\nPrices: Was kostet das? (what does it cost?) — Das kostet 15 Euro. Age: Ich bin 25 Jahre alt.",
          "13–19 -zehn нэмнэ: dreizehn, vierzehn. Аравтууд -zig-ээр төгсөнө: zwanzig (20), dreißig (30), vierzig, fünfzig… hundert (100).\n\nГэнэтийн зүйл: 21-ээс эхлэн германчууд нэгжийг түрүүлж хэлдэг: einundzwanzig (21) нь «нэг ба хорь», fünfundvierzig (45) нь «тав ба дөч». Утасны дугаар, үнийг анхааралтай сонсоорой!\n\nҮнэ: Was kostet das? (энэ хэд вэ?) — Das kostet 15 Euro. Нас: Ich bin 25 Jahre alt.",
        ),
      ),
    ],
    vocabulary: [w("zwanzig", "цванцихь", "twenty", "хорь"), w("einundzwanzig", "айнунтцванцихь", "twenty-one", "хорин нэг"), w("hundert", "хундэрт", "hundred", "зуу"), w("Was kostet das?", "вас костэт дас?", "how much is it?", "энэ хэд вэ?"), w("Euro", "ойро", "euro", "евро"), w("Jahre alt", "яарэ альт", "years old", "настай")],
    examples: [ex("Ich bin fünfundzwanzig Jahre alt.", "ихь бин фүнфунтцванцихь яарэ альт.", "Би хорин таван настай."), ex("Was kostet das? — Zwölf Euro.", "вас костэт дас? — цвөлф ойро.", "Энэ хэд вэ? — Арван хоёр евро.")],
    quiz: quiz([
      q("nd1", bi("dreiundzwanzig is…", "dreiundzwanzig бол…"), [bi("23", "23"), bi("32", "32"), bi("13", "13")], 0),
      q("nd2", bi("How do you ask the price?", "Үнийг яаж асуух вэ?"), [bi("Was kostet das?", "Was kostet das?"), bi("Wie heißt das?", "Wie heißt das?"), bi("Wo ist das?", "Wo ist das?")], 0),
    ]),
  },
);

const timeDe: Lesson = lesson(
  "time-and-days-in-german",
  bi("Time, days and months", "Цаг, гараг, сар"),
  bi("Wie spät ist es?, halb drei, and the week.", "Wie spät ist es?, halb drei, долоо хоног."),
  {
    minutes: 13,
    blocks: [
      text(
        null,
        bi(
          "What time is it? — Wie spät ist es? or Wie viel Uhr ist es? Answer: Es ist drei Uhr (3:00), Es ist drei Uhr zehn (3:10). Careful: halb drei means 2:30 (“half to three”), not 3:30! Germans also use the 24-hour clock: 18 Uhr.\n\nDays: Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag; “on Monday” is am Montag. Months: Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember; “in July” is im Juli.",
          "Хэдэн цаг болж байна? — Wie spät ist es? эсвэл Wie viel Uhr ist es? Хариу: Es ist drei Uhr (3:00), Es ist drei Uhr zehn (3:10). Анхаараарай: halb drei нь 3:30 биш, 2:30 («гурав хүрэхэд хагас»)! Германчууд 24 цагийн системийг бас хэрэглэдэг: 18 Uhr.\n\nГарагууд: Montag (Даваа), Dienstag (Мягмар), Mittwoch (Лхагва), Donnerstag (Пүрэв), Freitag (Баасан), Samstag (Бямба), Sonntag (Ням); «Даваа гарагт» нь am Montag. Сарууд: Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember; «7-р сард» нь im Juli.",
        ),
      ),
    ],
    vocabulary: [w("Uhr", "уур", "o'clock; clock", "цаг"), w("halb", "хальб", "half", "хагас"), w("heute", "хойтэ", "today", "өнөөдөр"), w("morgen", "морген", "tomorrow", "маргааш"), w("Montag", "моонтаг", "Monday", "Даваа"), w("Wochenende", "вохэнэндэ", "weekend", "амралтын өдөр")],
    examples: [ex("Es ist halb drei.", "эс ист хальб драй.", "Хоёр цаг хагас болж байна."), ex("Heute ist Freitag.", "хойтэ ист фрайтаг.", "Өнөөдөр Баасан гараг.")],
    quiz: quiz([
      q("tdd1", bi("halb vier is…", "halb vier бол…"), [bi("3:30", "3:30"), bi("4:30", "4:30"), bi("4:15", "4:15")], 0),
      q("tdd2", bi("Mittwoch is…", "Mittwoch бол…"), [bi("Wednesday", "Лхагва"), bi("Monday", "Даваа"), bi("Sunday", "Ням")], 0),
    ]),
  },
);

const derDieDas: Lesson = lesson(
  "der-die-das-and-sein",
  bi("Der, die, das and “to be”", "Der, die, das ба «байх»"),
  bi("Three genders, and ich bin, du bist, er ist.", "Гурван хүйс ба ich bin, du bist, er ist."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Three words for “the”", "«The» гэх гурван үг"),
        bi(
          "Every German noun is masculine (der), feminine (die) or neuter (das): der Mann (the man), die Frau (the woman), das Kind (the child), der Tisch (the table), die Tür (the door), das Buch (the book). Often the gender can't be guessed, so learn each noun with its article. In the plural all three become die.\n\n“A” is ein (der/das words) or eine (die words): ein Buch, eine Tür.",
          "Герман нэр үг бүр эр (der), эм (die) эсвэл саармаг (das) хүйстэй: der Mann (эр хүн), die Frau (эмэгтэй), das Kind (хүүхэд), der Tisch (ширээ), die Tür (хаалга), das Buch (ном). Ихэвчлэн хүйсийг таах боломжгүй тул нэр үг бүрийг артикльтай нь цээжлээрэй. Олон тоонд гурвуулаа die болно.\n\n«Нэг» гэх нь ein (der/das үгэнд) эсвэл eine (die үгэнд): ein Buch, eine Tür.",
        ),
      ),
      text(
        bi("Sein (to be) and the verb in second place", "Sein (байх) ба хоёрдугаар байрын үйл үг"),
        bi(
          "ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind. Regular verbs change their ending: wohnen → ich wohne, du wohnst, er wohnt, wir wohnen.\n\nThe golden rule: in a statement the verb is always the second element. Ich wohne in Berlin. Heute wohne ich in Berlin (today live I in Berlin). In yes/no questions the verb comes first: Wohnst du in Berlin?",
          "ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind. Энгийн үйл үгийн төгсгөл хувирна: wohnen → ich wohne, du wohnst, er wohnt, wir wohnen.\n\nАлтан дүрэм: хүүрнэх өгүүлбэрт үйл үг үргэлж хоёрдугаар байранд байна. Ich wohne in Berlin. Heute wohne ich in Berlin (өнөөдөр амьдарч байна би Берлинд). Тийм/үгүй асуултад үйл үг түрүүлж ирнэ: Wohnst du in Berlin?",
        ),
      ),
    ],
    vocabulary: [w("der Mann", "дэр ман", "the man", "эр хүн"), w("die Frau", "ди фрау", "the woman", "эмэгтэй"), w("das Kind", "дас кинт", "the child", "хүүхэд"), w("das Buch", "дас бух", "the book", "ном"), w("ich bin", "ихь бин", "I am", "би … байна"), w("wir sind", "вийр зинт", "we are", "бид … байна")],
    examples: [ex("Das ist meine Frau. Sie ist Ärztin.", "дас ист майнэ фрау. зи ист эрцтин.", "Энэ бол миний эхнэр. Тэр эмч."), ex("Heute lerne ich Deutsch.", "хойтэ лэрнэ ихь дойч.", "Өнөөдөр би герман хэл сурч байна.")],
    quiz: quiz([
      q("dd1", bi("Which article does Kind take?", "Kind ямар артикль авдаг вэ?"), [bi("das", "das"), bi("der", "der"), bi("die", "die")], 0),
      q("dd2", bi("Wir ___ aus der Mongolei.", "Wir ___ aus der Mongolei."), [bi("sind", "sind"), bi("bin", "bin"), bi("ist", "ist")], 0),
      q("dd3", bi("Verb in second place: “Today I work.”", "Үйл үг хоёрдугаар байранд: «Өнөөдөр би ажиллана.»"), [bi("Heute arbeite ich.", "Heute arbeite ich."), bi("Heute ich arbeite.", "Heute ich arbeite."), bi("Ich heute arbeite.", "Ich heute arbeite.")], 0),
    ]),
  },
);

const familyDe: Lesson = lesson(
  "family-in-german",
  bi("Family and “I have”", "Гэр бүл ба «надад бий»"),
  bi("Mutter, Vater, Geschwister, and ich habe.", "Mutter, Vater, Geschwister, ich habe."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "German, like English, doesn't separate older and younger siblings: der Bruder (brother), die Schwester (sister); together they are die Geschwister. Say älterer Bruder (older brother) if you need to.\n\nHave: ich habe, du hast, er/sie hat, wir haben. Ich habe zwei Brüder und eine Schwester. My: mein (der/das words) / meine (die words): mein Vater, meine Mutter.",
          "Англи хэлтэй адил герман хэлэнд ах, дүүг ялгадаггүй: der Bruder (ах, дүү), die Schwester (эгч, дүү); хамтад нь die Geschwister. Шаардлагатай бол älterer Bruder (ах) гэнэ.\n\nБайх: ich habe, du hast, er/sie hat, wir haben. Ich habe zwei Brüder und eine Schwester (надад хоёр ах дүү, нэг эгч дүү бий). Миний: mein (der/das үгэнд) / meine (die үгэнд): mein Vater, meine Mutter.",
        ),
      ),
    ],
    vocabulary: [w("die Mutter", "ди муттэр", "mother", "ээж"), w("der Vater", "дэр фаатэр", "father", "аав"), w("der Bruder", "дэр бруудэр", "brother", "ах, эрэгтэй дүү"), w("die Schwester", "ди швэстэр", "sister", "эгч, эмэгтэй дүү"), w("die Großeltern", "ди гроосэльтэрн", "grandparents", "өвөө эмээ"), w("die Familie", "ди фамилиэ", "family", "гэр бүл"), w("ich habe", "ихь хаабэ", "I have", "надад бий")],
    examples: [ex("Ich habe zwei Brüder.", "ихь хаабэ цвай брүүдэр.", "Би хоёр ах/дүүтэй."), ex("Meine Mutter ist Lehrerin.", "майнэ муттэр ист лээрэрин.", "Миний ээж багш.")],
    quiz: quiz([
      q("fd1", bi("“My mother” is…", "«Миний ээж»…"), [bi("meine Mutter", "meine Mutter"), bi("mein Mutter", "mein Mutter"), bi("meiner Mutter", "meiner Mutter")], 0),
      q("fd2", bi("Er ___ eine Schwester.", "Er ___ eine Schwester."), [bi("hat", "hat"), bi("habe", "habe"), bi("haben", "haben")], 0),
    ]),
  },
);

const foodDe: Lesson = lesson(
  "food-and-shopping-in-german",
  bi("Food, cafés and shops", "Хоол, кафе, дэлгүүр"),
  bi("Ich hätte gern…, die Rechnung, and paying in cash.", "Ich hätte gern…, die Rechnung, бэлнээр төлөх."),
  {
    minutes: 13,
    blocks: [
      text(
        null,
        bi(
          "To order politely: Ich hätte gern einen Kaffee (I'd like a coffee) or Ich nehme die Suppe (I'll take the soup). At the end: Die Rechnung, bitte (the bill, please) or Zahlen, bitte. The waiter may ask Zusammen oder getrennt? (together or separately?). Round up or tip about 5–10%.\n\nCash is still popular in Germany: ask Kann ich mit Karte zahlen? (can I pay by card?). Bakeries (die Bäckerei) are everywhere: try a Brezel (pretzel) and Brötchen (bread rolls).",
          "Эелдгээр захиалах: Ich hätte gern einen Kaffee (нэг кофе авъя) эсвэл Ich nehme die Suppe (би шөл авъя). Төгсгөлд нь: Die Rechnung, bitte (тооцоо өгөөч) эсвэл Zahlen, bitte. Зөөгч Zusammen oder getrennt? (хамт уу, тусдаа юу?) гэж асууж магадгүй. Тооцоог дугуйлах эсвэл 5–10% орчим цайны мөнгө өгнө.\n\nГерманд бэлэн мөнгө түгээмэл хэвээр: Kann ich mit Karte zahlen? (картаар төлж болох уу?) гэж асуугаарай. Талх нарийн боовны газар (die Bäckerei) хаа сайгүй бий: Brezel (брецель), Brötchen (жижиг талх) амсаарай.",
        ),
      ),
    ],
    vocabulary: [w("ich hätte gern", "ихь хэттэ гэрн", "I'd like", "би … авмаар байна"), w("die Rechnung", "ди рэхнунг", "the bill", "тооцоо"), w("das Brot", "дас броот", "bread", "талх"), w("der Kaffee", "дэр кафээ", "coffee", "кофе"), w("das Fleisch", "дас флайш", "meat", "мах"), w("lecker", "лэккэр", "tasty", "амттай"), w("teuer", "тойэр", "expensive", "үнэтэй"), w("billig", "билихь", "cheap", "хямд")],
    examples: [ex("Ich hätte gern ein Wasser, bitte.", "ихь хэттэ гэрн айн вассэр, биттэ.", "Нэг ус өгөөч."), ex("Die Rechnung, bitte. — Zusammen oder getrennt?", "ди рэхнунг, биттэ. — цузаммэн одэр гэтрэнт?", "Тооцоо өгөөч. — Хамт уу, тусдаа юу?")],
    quiz: quiz([
      q("fo5", bi("A polite way to order:", "Эелдэг захиалга:"), [bi("Ich hätte gern einen Tee.", "Ich hätte gern einen Tee."), bi("Tee jetzt!", "Tee jetzt!"), bi("Ich bin Tee.", "Ich bin Tee.")], 0),
      q("fo6", bi("die Rechnung is…", "die Rechnung бол…"), [bi("the bill", "тооцоо"), bi("the menu", "цэс"), bi("the bakery", "талхны газар")], 0),
    ]),
  },
);

const dailyDe: Lesson = lesson(
  "daily-life-and-weather-in-german",
  bi("Daily life and weather", "Өдөр тутам, цаг агаар"),
  bi("Separable verbs (aufstehen) and Es regnet.", "Салдаг үйл үг (aufstehen) ба Es regnet."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Some German verbs split in two: aufstehen (to get up) → Ich stehe um sieben Uhr auf (I get up at seven). The small part goes to the end. Others: einkaufen (to shop) → Ich kaufe heute ein.\n\nWeather starts with Es: Es ist kalt (cold), Es ist warm, Es regnet (it's raining), Es schneit (it's snowing). Seasons: der Frühling, der Sommer, der Herbst, der Winter.",
          "Зарим герман үйл үг хоёр хуваагддаг: aufstehen (босох) → Ich stehe um sieben Uhr auf (би долоон цагт босдог). Жижиг хэсэг нь төгсгөлд очно. Бусад нь: einkaufen (дэлгүүр хэсэх) → Ich kaufe heute ein.\n\nЦаг агаар Es-ээр эхэлнэ: Es ist kalt (хүйтэн), Es ist warm (дулаан), Es regnet (бороо орж байна), Es schneit (цас орж байна). Улирал: der Frühling (хавар), der Sommer (зун), der Herbst (намар), der Winter (өвөл).",
        ),
      ),
    ],
    vocabulary: [w("aufstehen", "ауфштээн", "to get up", "босох"), w("arbeiten", "арбайтэн", "to work", "ажиллах"), w("schlafen", "шлаафэн", "to sleep", "унтах"), w("kalt", "кальт", "cold", "хүйтэн"), w("warm", "варм", "warm", "дулаан"), w("Es regnet", "эс рээгнэт", "it's raining", "бороо орж байна"), w("der Winter", "дэр винтэр", "winter", "өвөл")],
    examples: [ex("Ich stehe um sieben Uhr auf.", "ихь штээ ум зийбэн уур ауф.", "Би долоон цагт босдог."), ex("Heute ist es kalt und es schneit.", "хойтэ ист эс кальт унт эс шнайт.", "Өнөөдөр хүйтэн, цас орж байна.")],
    quiz: quiz([
      q("dd4", bi("“I get up at 6.”", "«Би 6 цагт босдог.»"), [bi("Ich stehe um sechs Uhr auf.", "Ich stehe um sechs Uhr auf."), bi("Ich aufstehe um sechs Uhr.", "Ich aufstehe um sechs Uhr."), bi("Ich stehe auf um sechs.", "Ich stehe auf um sechs.")], 0),
      q("dd5", bi("Es schneit means…", "Es schneit гэдэг нь…"), [bi("it's snowing", "цас орж байна"), bi("it's raining", "бороо орж байна"), bi("it's warm", "дулаан байна")], 0),
    ]),
  },
);

const travelDe: Lesson = lesson(
  "directions-and-transport-in-german",
  bi("Directions and transport", "Зам, тээвэр"),
  bi("Wo ist…?, links, rechts, geradeaus, and the Bahnhof.", "Wo ist…?, links, rechts, geradeaus, Bahnhof."),
  {
    minutes: 13,
    blocks: [
      text(
        null,
        bi(
          "Where is…? — Wo ist…? Entschuldigung, wo ist der Bahnhof? You'll hear: geradeaus (straight on), links (left), rechts (right), in der Nähe (nearby), weit (far).\n\nTransport: mit dem Zug (by train), mit dem Bus, mit der U-Bahn (by underground), mit dem Fahrrad (by bike). Places: der Bahnhof (train station), der Flughafen (airport), das Hotel, die Apotheke (pharmacy). German trains are punctual — mostly!",
          "…хаана байдаг вэ? — Wo ist…? Entschuldigung, wo ist der Bahnhof? Ийм хариулт сонсоно: geradeaus (чигээрээ), links (зүүн), rechts (баруун), in der Nähe (ойрхон), weit (хол).\n\nТээвэр: mit dem Zug (галт тэргээр), mit dem Bus (автобусаар), mit der U-Bahn (метрогоор), mit dem Fahrrad (дугуйгаар). Газрууд: der Bahnhof (галт тэрэгний буудал), der Flughafen (нисэх буудал), das Hotel, die Apotheke (эмийн сан). Германы галт тэрэг цагтаа явдаг — ихэнхдээ!",
        ),
      ),
    ],
    vocabulary: [w("Wo ist…?", "во ист…?", "where is…?", "…хаана байдаг вэ?"), w("links", "линкс", "left", "зүүн"), w("rechts", "рэхьтс", "right", "баруун"), w("geradeaus", "гэраадэаус", "straight on", "чигээрээ"), w("der Bahnhof", "дэр баанхоф", "train station", "галт тэрэгний буудал"), w("der Flughafen", "дэр флуугхаафэн", "airport", "нисэх буудал"), w("die U-Bahn", "ди уу-баан", "underground", "метро")],
    examples: [ex("Entschuldigung, wo ist die Apotheke? — Geradeaus und dann links.", "энтшулдигунг, во ист ди апотээкэ? — гэраадэаус унт дан линкс.", "Уучлаарай, эмийн сан хаана байдаг вэ? — Чигээрээ яваад зүүн тийш.")],
    quiz: quiz([
      q("tr7", bi("rechts is…", "rechts бол…"), [bi("right", "баруун"), bi("left", "зүүн"), bi("straight on", "чигээрээ")], 0),
      q("tr8", bi("der Flughafen is…", "der Flughafen бол…"), [bi("the airport", "нисэх буудал"), bi("the station", "буудал"), bi("the pharmacy", "эмийн сан")], 0),
    ]),
  },
);

const reviewDe: Lesson = lesson(
  "german-a1-review",
  bi("Course review", "Сургалтын давтлага"),
  bi("Everything from the course in one page.", "Сургалтын бүх зүйлийг нэг хуудсанд."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("The five rules to remember", "Санах ёстой таван дүрэм"),
        bi(
          "1. German is read as written: ei = ай, ie = ий, sch = ш, w = в, ü = ү, ö = ө.\n2. Learn every noun with der, die or das; nouns start with a capital letter.\n3. The verb is always second in a statement, first in a yes/no question.\n4. Use Sie with strangers and at work, du with friends.\n5. From 21, ones come first: einundzwanzig; halb drei is 2:30.",
          "1. Герман хэлийг бичсэнээр нь уншина: ei = ай, ie = ий, sch = ш, w = в, ü = ү, ö = ө.\n2. Нэр үг бүрийг der, die, das-тай нь сур; нэр үг том үсгээр эхэлнэ.\n3. Хүүрнэх өгүүлбэрт үйл үг үргэлж хоёрдугаарт, тийм/үгүй асуултад эхэнд.\n4. Танихгүй хүн, ажил дээр Sie, найзуудад du.\n5. 21-ээс нэгж түрүүлнэ: einundzwanzig; halb drei нь 2:30.",
        ),
      ),
      note(bi("Next step: the Goethe-Institut's “Start Deutsch 1” (A1) exam is often needed for visas and family reunification.", "Дараагийн алхам: Гёте институтын «Start Deutsch 1» (A1) шалгалт виз, гэр бүлээ нэгтгэхэд ихэвчлэн шаардагддаг.")),
    ],
  },
);

const assessmentDe: Lesson = lesson(
  "german-a1-assessment",
  bi("A1 assessment", "A1 шалгалт"),
  bi("Twelve questions across the whole course. Pass mark 70%.", "Бүх сургалтыг хамарсан арван хоёр асуулт. Тэнцэх оноо 70%."),
  {
    minutes: 20,
    blocks: [text(null, bi("Answer the twelve questions below. You need 70% to pass, and you can try as many times as you like.", "Доорх арван хоёр асуултад хариулна уу. Тэнцэхийн тулд 70% авах шаардлагатай, хэдэн ч удаа оролдож болно."))],
    quiz: {
      title: bi("A1 assessment", "A1 шалгалт"),
      passPercent: 70,
      questions: [
        q("ga1", bi("“ie” in Liebe sounds like…", "Liebe үгийн “ie” нь…"), [bi("ий", "ий"), bi("ай", "ай"), bi("иэ", "иэ")], 0),
        q("ga2", bi("The polite goodbye is…", "Хүндэтгэлийн баяртай…"), [bi("Auf Wiedersehen", "Auf Wiedersehen"), bi("Tschüss", "Tschüss"), bi("Hallo", "Hallo")], 0),
        q("ga3", bi("“My name is Bat.”", "«Намайг Бат гэдэг.»"), [bi("Ich heiße Bat.", "Ich heiße Bat."), bi("Ich bin heiße Bat.", "Ich bin heiße Bat."), bi("Mein heiße Bat.", "Mein heiße Bat.")], 0),
        q("ga4", bi("bitte can mean…", "bitte гэдэг нь…"), [bi("please and you're welcome", "гуйя, зүгээр ээ"), bi("goodbye", "баяртай"), bi("no", "үгүй")], 0),
        q("ga5", bi("vierundfünfzig is…", "vierundfünfzig бол…"), [bi("54", "54"), bi("45", "45"), bi("405", "405")], 0),
        q("ga6", bi("halb acht is…", "halb acht бол…"), [bi("7:30", "7:30"), bi("8:30", "8:30"), bi("8:00", "8:00")], 0),
        q("ga7", bi("Which article does Frau take?", "Frau ямар артикль авдаг вэ?"), [bi("die", "die"), bi("der", "der"), bi("das", "das")], 0),
        q("ga8", bi("Du ___ Student.", "Du ___ Student."), [bi("bist", "bist"), bi("bin", "bin"), bi("sind", "sind")], 0),
        q("ga9", bi("“Tomorrow I work.”", "«Маргааш би ажиллана.»"), [bi("Morgen arbeite ich.", "Morgen arbeite ich."), bi("Morgen ich arbeite.", "Morgen ich arbeite.")], 0),
        q("ga10", bi("“I have a sister.”", "«Надад эгч бий.»"), [bi("Ich habe eine Schwester.", "Ich habe eine Schwester."), bi("Ich bin eine Schwester.", "Ich bin eine Schwester."), bi("Ich hat eine Schwester.", "Ich hat eine Schwester.")], 0),
        q("ga11", bi("Es regnet means…", "Es regnet гэдэг нь…"), [bi("it's raining", "бороо орж байна"), bi("it's cold", "хүйтэн байна"), bi("it's late", "орой болж байна")], 0),
        q("ga12", bi("links is…", "links бол…"), [bi("left", "зүүн"), bi("right", "баруун"), bi("straight on", "чигээрээ")], 0),
      ],
    },
  },
);

const modules: Module[] = [
  { slug: "welcome", number: 1, title: bi("Welcome to German", "Герман хэлэнд тавтай морил"), summary: bi("Why German, and how the course works.", "Яагаад герман хэл, сургалт хэрхэн явагдах вэ."), lessons: [whyGerman] },
  { slug: "sounds", number: 2, title: bi("Sounds and Letters", "Авиа ба үсэг"), summary: bi("Read any German word.", "Ямар ч герман үг унших."), lessons: [soundsDe] },
  { slug: "greetings", number: 3, title: bi("Greetings", "Мэндчилгээ"), summary: bi("Hello, introductions and polite words.", "Мэндчилгээ, танилцах, эелдэг үгс."), lessons: [helloDe, introduceDe, thanksDe] },
  { slug: "numbers-and-time", number: 4, title: bi("Numbers and Time", "Тоо ба цаг"), summary: bi("Numbers, prices, time and dates.", "Тоо, үнэ, цаг, огноо."), lessons: [numbersDe, timeDe] },
  { slug: "grammar-foundations", number: 5, title: bi("Grammar Foundations", "Дүрмийн үндэс"), summary: bi("Der, die, das, sein and word order.", "Der, die, das, sein, үгийн дараалал."), lessons: [derDieDas] },
  { slug: "people-and-family", number: 6, title: bi("People and Family", "Хүмүүс ба гэр бүл"), summary: bi("Family and “I have”.", "Гэр бүл ба «надад бий»."), lessons: [familyDe] },
  { slug: "food-and-shopping", number: 7, title: bi("Food and Shopping", "Хоол ба дэлгүүр"), summary: bi("Cafés, bakeries and paying.", "Кафе, талхны газар, төлбөр."), lessons: [foodDe] },
  { slug: "daily-life", number: 8, title: bi("Daily Life", "Өдөр тутмын амьдрал"), summary: bi("Routine and weather.", "Хэвшил ба цаг агаар."), lessons: [dailyDe] },
  { slug: "travel", number: 9, title: bi("Travel", "Аялал"), summary: bi("Directions and transport.", "Зам ба тээвэр."), lessons: [travelDe] },
  { slug: "final-assessment", number: 10, title: bi("Final Assessment", "Төгсөлтийн шалгалт"), summary: bi("Review and the A1 assessment.", "Давтлага ба A1 шалгалт."), lessons: [reviewDe, assessmentDe] },
];

export const germanA1: Course = {
  slug: "german-for-beginners-a1",
  category: "german",
  subject: "de",
  level: "A1",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("German for Beginners — A1", "Герман хэлний анхан шат — A1"),
  subtitle: bi("Read German, greet people, and master der, die, das and word order.", "Герман уншиж, мэндэлж, der, die, das болон үгийн дарааллыг эзэмших."),
  description: bi(
    "A first course in German for Mongolian speakers. Learn to read any German word (ö and ü are our ө and ү!), greet people politely, count and tell the time, use der, die, das and the verb-second rule, and handle family, food, daily life and travel, finishing with an A1 assessment. Every word has a reading guide and you can listen to each one.",
    "Монгол хэлтэй хүмүүст зориулсан герман хэлний анхан шатны сургалт. Ямар ч герман үгийг уншиж (ö, ü нь манай ө, ү!), эелдгээр мэндэлж, тоолж, цаг хэлж, der, die, das болон үйл үг хоёрдугаар байрын дүрмийг хэрэглэж, гэр бүл, хоол, өдөр тутам, аялалд харилцаж сураад A1 шалгалтаар төгсөнө. Үг бүр дуудлагын заавартай бөгөөд бүгдийг нь сонсож болно.",
  ),
  image: "/images/german/neuschwanstein.jpg",
  imageAlt: bi("Neuschwanstein Castle", "Нойшванштайн шилтгээн"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Read and pronounce German words correctly", "Герман үгийг зөв уншиж, дуудах"),
    bi("Greet people with Sie and du, and introduce yourself", "Sie, du-г зөв хэрэглэн мэндэлж, өөрийгөө танилцуулах"),
    bi("Use der, die, das, sein and the verb-second rule", "der, die, das, sein болон үйл үг хоёрдугаар байрын дүрмийг хэрэглэх"),
    bi("Order food, shop and travel in Germany", "Германд хоол захиалах, дэлгүүр хэсэх, аялах"),
  ],
  price: { usd: 39, mnt: 135000 },
  modules,
};
