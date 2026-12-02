import type { Lesson } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/*
 * English for Beginners — A1, modules 1–4. Written for Mongolian speakers starting from zero.
 * DRAFT CONTENT, not yet reviewed by a qualified English teacher (the course page says so).
 * Sound guides are in Mongolian Cyrillic: a rough reading aid, not exact pronunciation. The
 * "Listen" button reads each word with the device's own English voice.
 */

export const whyEnglish: Lesson = lesson(
  "why-learn-english",
  bi("Why learn English?", "Яагаад англи хэл сурах вэ?"),
  bi("Where English is spoken, and how this course works.", "Англи хэлээр хаана ярьдаг, энэ сургалт хэрхэн явагдах вэ."),
  {
    minutes: 8,
    free: true,
    blocks: [
      text(
        bi("A language for the whole world", "Дэлхий нийтийн хэл"),
        bi(
          "English is the first language of the United Kingdom, the United States, Canada, Australia, New Zealand and Ireland, and an official language in many more countries. Around one and a half billion people speak it as a first or second language.\n\nIt is also the language of international travel, business, science and the internet. Knowing even basic English opens doors to study abroad, better jobs and friends around the world.",
          "Англи хэл бол Их Британи, АНУ, Канад, Австрали, Шинэ Зеланд, Ирландын үндсэн хэл бөгөөд өөр олон оронд албан ёсны хэл юм. Дэлхийд нэг тэрбум хагас орчим хүн англиар эх хэл эсвэл хоёр дахь хэл болгон ярьдаг.\n\nМөн олон улсын аялал, бизнес, шинжлэх ухаан, интернэтийн хэл. Анхан шатны англи хэл ч гэсэн гадаадад суралцах, илүү сайн ажил олох, дэлхий даяар найз нөхөдтэй болох боломж нээнэ.",
        ),
      ),
      text(
        bi("How this course works", "Сургалт хэрхэн явагдах вэ"),
        bi(
          "Each lesson explains one topic in Mongolian and English, gives you a word list and example sentences, and ends with a short quiz. Press the speaker button next to a word to hear it.\n\nUnder each English word you'll see a sound guide written in Mongolian letters, like hello → хэлоу. It is only a rough guide: English has sounds that Mongolian doesn't, so always listen as well.",
          "Хичээл бүр нэг сэдвийг монгол, англи хэлээр тайлбарлаж, үгийн жагсаалт, жишээ өгүүлбэр өгөөд богино сорилоор төгсөнө. Үгийг сонсохын тулд хажууд нь байгаа чанга яригчийн товчийг дарна уу.\n\nАнгли үг бүрийн дуудлагыг монгол үсгээр бичсэн байгаа, жишээ нь hello → хэлоу. Энэ нь ойролцоо заавар төдий: англи хэлэнд монголд байхгүй авиа бий тул заавал сонсож байгаарай.",
        ),
      ),
      note(
        bi(
          "Study a little every day. Ten minutes daily works better than two hours once a week.",
          "Өдөр бүр бага багаар суралцаарай. Долоо хоногт нэг удаа хоёр цаг суухаас өдөр бүр арван минут суралцах нь илүү үр дүнтэй.",
        ),
      ),
    ],
    vocabulary: [
      w("English", "инглиш", "the English language", "англи хэл"),
      w("language", "лэнгвиж", "language", "хэл"),
      w("lesson", "лэсэн", "lesson", "хичээл"),
      w("word", "вөрд", "word", "үг"),
    ],
    quiz: quiz([
      q("we1", bi("Which of these countries has English as its first language?", "Аль орны үндсэн хэл нь англи хэл вэ?"), [bi("Australia", "Австрали"), bi("Japan", "Япон"), bi("Mongolia", "Монгол")], 0),
      q("we2", bi("What is the Mongolian sound guide under each word?", "Үг бүрийн доорх монгол үсгээр бичсэн дуудлага юу вэ?"), [bi("A rough reading aid", "Ойролцоо заавар"), bi("The exact pronunciation", "Яг зөв дуудлага"), bi("A translation", "Орчуулга")], 0),
    ]),
  },
);

export const theAlphabet: Lesson = lesson(
  "the-english-alphabet",
  bi("The English alphabet", "Англи цагаан толгой"),
  bi("The 26 Latin letters and their names.", "Латин 26 үсэг ба тэдгээрийн нэр."),
  {
    minutes: 14,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "English uses the Latin alphabet: 26 letters, each with a capital (A) and a small form (a). Many look like Mongolian Cyrillic letters but sound different: English H is not Х, P is not Р, and C is not С. Learn the English names of the letters: you'll need them to spell your name.",
          "Англи хэл латин цагаан толгой хэрэглэдэг: 26 үсэг, тус бүр том (A), жижиг (a) хэлбэртэй. Олон үсэг монгол кирилл үсэгтэй адилхан харагдавч өөрөөр дуудагдана: англи H нь Х биш, P нь Р биш, C нь С биш. Үсгүүдийн англи нэрийг цээжлээрэй: нэрээ үсэглэхэд хэрэгтэй.",
        ),
      ),
      {
        type: "letters",
        title: bi("The 26 letters", "26 үсэг"),
        items: [
          { letter: "A a", latin: "эй" },
          { letter: "B b", latin: "би" },
          { letter: "C c", latin: "си", hint: bi("sounds like к or с", "к эсвэл с гэж дуудагдана") },
          { letter: "D d", latin: "ди" },
          { letter: "E e", latin: "ий" },
          { letter: "F f", latin: "эф" },
          { letter: "G g", latin: "жи" },
          { letter: "H h", latin: "эйч", hint: bi("a soft breath, softer than Х", "Х-ээс зөөлөн амьсгал") },
          { letter: "I i", latin: "ай" },
          { letter: "J j", latin: "жэй" },
          { letter: "K k", latin: "кэй" },
          { letter: "L l", latin: "эл" },
          { letter: "M m", latin: "эм" },
          { letter: "N n", latin: "эн" },
          { letter: "O o", latin: "оу" },
          { letter: "P p", latin: "пи", hint: bi("the sound п, not р", "р биш, п авиа") },
          { letter: "Q q", latin: "кью" },
          { letter: "R r", latin: "ар", hint: bi("not rolled like Mongolian р", "монгол р шиг доргиулдаггүй") },
          { letter: "S s", latin: "эс" },
          { letter: "T t", latin: "ти" },
          { letter: "U u", latin: "ю" },
          { letter: "V v", latin: "ви", hint: bi("teeth on the lower lip", "дээд шүдээ доод уруулдаа хүргэнэ") },
          { letter: "W w", latin: "дабл ю", hint: bi("round lips: like у + в", "уруулаа дугуйлна: у + в шиг") },
          { letter: "X x", latin: "экс" },
          { letter: "Y y", latin: "уай" },
          { letter: "Z z", latin: "зэд / зи", hint: bi("zed in Britain, zee in America", "Британид зэд, Америкт зи") },
        ],
      },
      note(
        bi(
          "Spell your name aloud using the letter names. Bat → B-A-T: “би, эй, ти”.",
          "Нэрээ үсгийн нэрээр чангаар үсэглээрэй. Bat → B-A-T: «би, эй, ти».",
        ),
      ),
    ],
    vocabulary: [
      w("letter", "лэтэр", "letter", "үсэг"),
      w("alphabet", "элфабэт", "alphabet", "цагаан толгой"),
      w("name", "нэйм", "name", "нэр"),
      w("spell", "спэл", "to say the letters of a word", "үсэглэх"),
    ],
    examples: [ex("How do you spell your name?", "хау ду ю спэл ёр нэйм?", "Нэрээ яаж үсэглэх вэ?")],
    quiz: quiz([
      q("al1", bi("How many letters are in the English alphabet?", "Англи цагаан толгойд хэдэн үсэг байдаг вэ?"), [bi("26", "26"), bi("35", "35"), bi("33", "33")], 0),
      q("al2", bi("The English letter P sounds like…", "Англи P үсэг ямар авиа вэ?"), [bi("п", "п"), bi("р", "р"), bi("ф", "ф")], 0),
      q("al3", bi("Which letter is called “эйч”?", "Аль үсгийг «эйч» гэдэг вэ?"), [bi("H", "H"), bi("A", "A"), bi("X", "X")], 0),
    ]),
  },
);

export const englishSounds: Lesson = lesson(
  "english-sounds",
  bi("Vowels and tricky sounds", "Эгшиг ба хэцүү авиа"),
  bi("Five vowel letters, many vowel sounds, and th, w, v and r.", "Таван эгшиг үсэг, олон эгшиг авиа, th, w, v, r."),
  {
    minutes: 14,
    free: true,
    blocks: [
      text(
        bi("Spelling and sound", "Бичиг ба дуудлага"),
        bi(
          "Mongolian is mostly read as it is written. English is not: the five vowel letters A, E, I, O, U make many different sounds. Cat, car and cake all have A, but sound different. That's why it's best to learn each new word together with its sound.",
          "Монгол хэлийг ихэвчлэн бичсэнээр нь уншдаг. Англи хэл тийм биш: A, E, I, O, U гэсэн таван эгшиг үсэг олон янзын авиа үүсгэнэ. Cat, car, cake гурвуулаа A үсэгтэй ч өөр өөрөөр дуудагдана. Тиймээс шинэ үг бүрийг дуудлагатай нь хамт сурах нь зүйтэй.",
        ),
      ),
      text(
        bi("Sounds Mongolian doesn't have", "Монгол хэлэнд байхгүй авиа"),
        bi(
          "TH: put the tip of your tongue between your teeth and blow: think, thank you. In this, that, the it is voiced (buzzing).\n\nW: round your lips as for у, then open: water, we.\n\nV: touch your top teeth to your lower lip: very, video.\n\nR: the tongue does not touch the top of the mouth and is not rolled: red, right.",
          "TH: хэлнийхээ үзүүрийг шүдний завсар хавчуулж үлээнэ: think, thank you. This, that, the үгэнд хоолой чичирхийлнэ.\n\nW: у гэх мэт уруулаа дугуйлаад нээнэ: water, we.\n\nV: дээд шүдээ доод уруулдаа хүргэнэ: very, video.\n\nR: хэл тагнайд хүрэхгүй, доргиулахгүй: red, right.",
        ),
      ),
      note(
        bi(
          "Press the speaker next to each word below and repeat it three times.",
          "Доорх үг бүрийн хажуудах чанга яригчийг дараад гурван удаа давтаарай.",
        ),
      ),
    ],
    vocabulary: [
      w("cat", "кэт", "cat", "муур"),
      w("car", "кар", "car", "машин"),
      w("cake", "кэйк", "cake", "бялуу"),
      w("think", "синк", "think", "бодох"),
      w("water", "уотэр", "water", "ус"),
      w("very", "вэри", "very", "маш"),
      w("red", "рэд", "red", "улаан"),
    ],
    quiz: quiz([
      q("so1", bi("Is English always read as it is written?", "Англи хэлийг үргэлж бичсэнээр нь уншдаг уу?"), [bi("No, letters can make different sounds", "Үгүй, үсэг өөр өөр авиа үүсгэж болно"), bi("Yes, always", "Тийм, үргэлж")], 0),
      q("so2", bi("For TH in “think”, where is your tongue?", "“think” үгийн TH-ийг дуудахад хэл хаана байх вэ?"), [bi("Between the teeth", "Шүдний завсар"), bi("Rolled at the top", "Дээш эргүүлсэн"), bi("Behind the lips", "Уруулын ард")], 0),
    ]),
  },
);

export const helloGoodbye: Lesson = lesson(
  "hello-and-goodbye",
  bi("Hello and goodbye", "Мэндлэх, салах"),
  bi("Greetings for any time of day, formal and friendly.", "Өдрийн аль ч цагт хэрэглэх албан ба дотно мэндчилгээ."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Hello is the safe greeting for everyone. Hi is friendly, for friends and people your age. With strangers, older people or at work, use Good morning (until noon), Good afternoon (until about 6 pm) or Good evening.\n\nGood night is only for saying goodbye at night or before sleep, never as a greeting. When you leave, say Goodbye or, more casually, Bye or See you later.",
          "Hello бол хэнд ч хэлж болох мэндчилгээ. Hi нь дотно, найз нөхөд, үе тэнгийнхэндээ хэлнэ. Танихгүй хүн, ахмад хүн эсвэл ажил дээр Good morning (үд хүртэл), Good afternoon (оройн 6 цаг орчим хүртэл), Good evening гэнэ.\n\nGood night-ийг зөвхөн шөнө салахдаа эсвэл унтахын өмнө хэлнэ, мэндчилгээ биш. Явахдаа Goodbye, илүү энгийнээр Bye эсвэл See you later гэнэ.",
        ),
      ),
      text(
        bi("How are you?", "Сайн байна уу?"),
        bi(
          "After hello, people often ask How are you? The usual answer is short: I'm fine, thank you. And you? or Good, thanks!",
          "Мэндэлсний дараа ихэвчлэн How are you? гэж асуудаг. Энгийн хариулт нь богино: I'm fine, thank you. And you? эсвэл Good, thanks!",
        ),
      ),
    ],
    vocabulary: [
      w("hello", "хэлоу", "hello", "сайн байна уу"),
      w("hi", "хай", "hi (friendly)", "сайн уу (дотно)"),
      w("good morning", "гүд морнинг", "good morning", "өглөөний мэнд"),
      w("good afternoon", "гүд афтэрнүүн", "good afternoon", "өдрийн мэнд"),
      w("good evening", "гүд ийвнинг", "good evening", "оройн мэнд"),
      w("good night", "гүд найт", "good night (when leaving)", "сайхан амраарай"),
      w("goodbye", "гүдбай", "goodbye", "баяртай"),
    ],
    examples: [
      ex("Hello! How are you?", "хэлоу! хау ар ю?", "Сайн байна уу! Сайн уу?"),
      ex("I'm fine, thank you. And you?", "айм файн, сэнк ю. энд ю?", "Сайн, баярлалаа. Та сайн уу?"),
      ex("See you later!", "сий ю лэйтэр!", "Дараа уулзъя!"),
    ],
    quiz: quiz([
      q("hg1", bi("What do you say to your teacher at 9 in the morning?", "Өглөөний 9 цагт багшдаа юу гэх вэ?"), [bi("Good morning", "Good morning"), bi("Good night", "Good night"), bi("Bye", "Bye")], 0),
      q("hg2", bi("When do you say “Good night”?", "“Good night” гэж хэзээ хэлэх вэ?"), [bi("When leaving at night", "Шөнө салахдаа"), bi("When meeting in the evening", "Орой уулзахдаа"), bi("At lunch", "Өдрийн хоолны үеэр")], 0),
      q("hg3", bi("A good answer to “How are you?”", "“How are you?”-д өгөх зөв хариулт"), [bi("I'm fine, thank you.", "I'm fine, thank you."), bi("Goodbye.", "Goodbye."), bi("Good night.", "Good night.")], 0),
    ]),
  },
);

export const introduceYourself: Lesson = lesson(
  "introducing-yourself",
  bi("Introducing yourself", "Өөрийгөө танилцуулах"),
  bi("Your name, where you're from and what you do.", "Нэр, хаанаас ирсэн, юу хийдэг."),
  {
    minutes: 14,
    blocks: [
      text(
        null,
        bi(
          "To introduce yourself, say My name is… or I'm… (I am). To say where you are from: I'm from Mongolia. I'm from Ulaanbaatar. To ask someone: What's your name? Where are you from?\n\nWhen you meet someone new, say Nice to meet you. The answer is Nice to meet you too.",
          "Өөрийгөө танилцуулахдаа My name is… эсвэл I'm… (I am) гэнэ. Хаанаас ирснээ: I'm from Mongolia. I'm from Ulaanbaatar. Бусдаас асуухдаа: What's your name? Where are you from?\n\nШинэ хүнтэй танилцахдаа Nice to meet you гэнэ. Хариуд нь Nice to meet you too гэнэ.",
        ),
      ),
      text(
        bi("Jobs", "Мэргэжил"),
        bi(
          "To say your job, use a or an: I'm a student. I'm a teacher. I'm an engineer. Use an before a vowel sound (a, e, i, o, u).",
          "Мэргэжлээ хэлэхдээ a эсвэл an хэрэглэнэ: I'm a student. I'm a teacher. I'm an engineer. Эгшиг авиагаар (a, e, i, o, u) эхэлсэн үгийн өмнө an хэрэглэнэ.",
        ),
      ),
    ],
    vocabulary: [
      w("name", "нэйм", "name", "нэр"),
      w("from", "фром", "from", "-аас/-ээс"),
      w("student", "стюдэнт", "student", "оюутан, сурагч"),
      w("teacher", "тийчэр", "teacher", "багш"),
      w("doctor", "доктор", "doctor", "эмч"),
      w("engineer", "энжиниэр", "engineer", "инженер"),
      w("driver", "драйвэр", "driver", "жолооч"),
    ],
    examples: [
      ex("Hi, my name is Bat. I'm from Mongolia.", "хай, май нэйм из бат. айм фром монголиа.", "Сайн уу, намайг Бат гэдэг. Би Монголоос ирсэн."),
      ex("What's your name?", "уотс ёр нэйм?", "Таны нэр хэн бэ?"),
      ex("Nice to meet you.", "найс ту мийт ю.", "Танилцсандаа баяртай байна."),
      ex("I'm a student.", "айм э стюдэнт.", "Би оюутан."),
    ],
    quiz: quiz([
      q("in1", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("I'm an engineer.", "I'm an engineer."), bi("I'm a engineer.", "I'm a engineer."), bi("I engineer.", "I engineer.")], 0),
      q("in2", bi("How do you say «Би Монголоос ирсэн»?", "«Би Монголоос ирсэн» гэж яаж хэлэх вэ?"), [bi("I'm from Mongolia.", "I'm from Mongolia."), bi("My name is Mongolia.", "My name is Mongolia."), bi("I'm a Mongolia.", "I'm a Mongolia.")], 0),
      q("in3", bi("The reply to “Nice to meet you”", "“Nice to meet you”-ийн хариу"), [bi("Nice to meet you too.", "Nice to meet you too."), bi("Good night.", "Good night."), bi("I'm fine.", "I'm fine.")], 0),
    ]),
  },
);

export const pleaseThankYou: Lesson = lesson(
  "please-and-thank-you",
  bi("Please, thank you and sorry", "Гуйя, баярлалаа, уучлаарай"),
  bi("The polite words English speakers use all the time.", "Англиар ярьдаг хүмүүсийн байнга хэрэглэдэг эелдэг үгс."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "English speakers say please and thank you very often, even for small things, with friends and family too. A request without please can sound rude: say Water, please or Can I have some water, please?\n\nSorry is used when you make a mistake or bump into someone. Excuse me is used to get attention or to pass: Excuse me, where is the bus stop?",
          "Англиар ярьдаг хүмүүс өчүүхэн зүйлд ч, найз нөхөд, гэр бүлийнхэндээ ч please, thank you гэж маш олон хэлдэг. Please-гүй хүсэлт бүдүүлэг сонсогдож магадгүй: Water, please эсвэл Can I have some water, please? гэж хэлээрэй.\n\nSorry-г алдаа гаргасан эсвэл хэн нэгэнтэй мөргөлдсөн үед хэлнэ. Excuse me-г анхаарал татах, эсвэл зам гаргуулахад хэрэглэнэ: Excuse me, where is the bus stop?",
        ),
      ),
      note(
        bi(
          "When someone says Thank you, answer You're welcome.",
          "Хэн нэгэн Thank you гэвэл You're welcome гэж хариулна.",
        ),
      ),
    ],
    vocabulary: [
      w("please", "плийз", "please", "гуйя, өгөөч"),
      w("thank you", "сэнк ю", "thank you", "баярлалаа"),
      w("thanks", "сэнкс", "thanks (casual)", "баярлалаа (энгийн)"),
      w("you're welcome", "ёр вэлкам", "you're welcome", "зүгээр ээ"),
      w("sorry", "сори", "sorry", "уучлаарай"),
      w("excuse me", "экскьюз ми", "excuse me", "уучлаарай (анхаарал татах)"),
      w("yes", "ес", "yes", "тийм"),
      w("no", "ноу", "no", "үгүй"),
    ],
    examples: [
      ex("Can I have some water, please?", "кэн ай хэв сам уотэр, плийз?", "Надад ус өгөхгүй юу?"),
      ex("Thank you very much!", "сэнк ю вэри мач!", "Маш их баярлалаа!"),
      ex("Excuse me, where is the bus stop?", "экскьюз ми, вэр из зэ бас стоп?", "Уучлаарай, автобусны буудал хаана байдаг вэ?"),
    ],
    quiz: quiz([
      q("pt1", bi("Someone says “Thank you.” You answer…", "Хэн нэгэн “Thank you” гэвэл…"), [bi("You're welcome.", "You're welcome."), bi("Sorry.", "Sorry."), bi("Please.", "Please.")], 0),
      q("pt2", bi("You want to ask a stranger the way. You start with…", "Танихгүй хүнээс зам асуухдаа…"), [bi("Excuse me", "Excuse me"), bi("Good night", "Good night"), bi("You're welcome", "You're welcome")], 0),
    ]),
  },
);

export const numbers: Lesson = lesson(
  "numbers",
  bi("Numbers 0 to 100", "0-ээс 100 хүртэлх тоо"),
  bi("Count, say your age and your phone number.", "Тоолох, насаа, утасны дугаараа хэлэх."),
  {
    minutes: 15,
    blocks: [
      {
        type: "letters",
        title: bi("Zero to twelve", "Тэгээс арван хоёр"),
        items: [
          { letter: "0 zero", latin: "зиро" },
          { letter: "1 one", latin: "уан" },
          { letter: "2 two", latin: "ту" },
          { letter: "3 three", latin: "срий" },
          { letter: "4 four", latin: "фор" },
          { letter: "5 five", latin: "файв" },
          { letter: "6 six", latin: "сикс" },
          { letter: "7 seven", latin: "сэвэн" },
          { letter: "8 eight", latin: "эйт" },
          { letter: "9 nine", latin: "найн" },
          { letter: "10 ten", latin: "тэн" },
          { letter: "11 eleven", latin: "илэвэн" },
          { letter: "12 twelve", latin: "твэлв" },
        ],
      },
      text(
        bi("Thirteen to one hundred", "Арван гурваас зуу"),
        bi(
          "13 to 19 end in -teen: thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen.\n\nThe tens end in -ty: twenty (20), thirty (30), forty (40), fifty (50), sixty, seventy, eighty, ninety, and one hundred (100). Then join them: twenty-one (21), forty-five (45), ninety-nine (99).\n\nListen carefully: fifteen (15) and fifty (50) sound alike. In -teen the end is strong: fif-TEEN; in -ty the start is strong: FIF-ty.",
          "13-аас 19 хүртэл -teen-ээр төгсөнө: thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen.\n\nАравтууд -ty-гаар төгсөнө: twenty (20), thirty (30), forty (40), fifty (50), sixty, seventy, eighty, ninety, one hundred (100). Тэгээд нийлүүлнэ: twenty-one (21), forty-five (45), ninety-nine (99).\n\nАнхааралтай сонсоорой: fifteen (15), fifty (50) адилхан сонсогддог. -teen-д төгсгөл нь хүчтэй: fif-TEEN; -ty-д эхлэл нь хүчтэй: FIF-ty.",
        ),
      ),
      text(
        bi("Age and phone numbers", "Нас ба утасны дугаар"),
        bi(
          "Age: I'm twenty years old, or just I'm twenty. To ask: How old are you?\n\nPhone numbers are said one digit at a time: 9911 2345 → nine nine one one, two three four five. 0 is often said “oh”.",
          "Нас: I'm twenty years old, эсвэл зүгээр I'm twenty. Асуухдаа: How old are you?\n\nУтасны дугаарыг цифр тус бүрээр хэлнэ: 9911 2345 → nine nine one one, two three four five. 0-ийг ихэвчлэн «оу» гэдэг.",
        ),
      ),
    ],
    vocabulary: [
      w("fifteen", "фифтийн", "15", "арван тав"),
      w("fifty", "фифти", "50", "тавь"),
      w("twenty-one", "твэнти уан", "21", "хорин нэг"),
      w("one hundred", "уан хандрэд", "100", "зуу"),
      w("number", "намбэр", "number", "тоо, дугаар"),
      w("phone", "фоун", "phone", "утас"),
    ],
    examples: [
      ex("How old are you? — I'm twenty-five.", "хау оулд ар ю? — айм твэнти файв.", "Чи хэдэн настай вэ? — Би хорин таван настай."),
      ex("What's your phone number?", "уотс ёр фоун намбэр?", "Таны утасны дугаар хэд вэ?"),
    ],
    quiz: quiz([
      q("nu1", bi("What is 40 in English?", "40-ийг англиар юу гэх вэ?"), [bi("forty", "forty"), bi("fourteen", "fourteen"), bi("four", "four")], 0),
      q("nu2", bi("In which word is the END strong?", "Аль үгийн төгсгөл нь хүчтэй дуудагддаг вэ?"), [bi("fifteen", "fifteen"), bi("fifty", "fifty")], 0),
      q("nu3", bi("How do you ask someone's age?", "Хүний насыг яаж асуух вэ?"), [bi("How old are you?", "How old are you?"), bi("How are you?", "How are you?"), bi("What's your name?", "What's your name?")], 0),
    ]),
  },
);

export const theTime: Lesson = lesson(
  "telling-the-time-in-english",
  bi("Telling the time", "Цаг хэлэх"),
  bi("What time is it? Hours, half past and quarter to.", "Хэдэн цаг болж байна? Цаг, хагас, дөрөвний нэг."),
  {
    minutes: 13,
    blocks: [
      text(
        null,
        bi(
          "Ask: What time is it? Answer with It's… The easiest way is to say the numbers: 7:30 → It's seven thirty. 9:15 → It's nine fifteen. A full hour uses o'clock: It's three o'clock.\n\nYou will also hear: half past seven (7:30), quarter past nine (9:15), quarter to five (4:45).\n\nam means before noon, pm after noon: 8 am is morning, 8 pm is evening.",
          "Асуухдаа: What time is it? Хариуд нь It's… гэнэ. Хамгийн хялбар нь тоогоор хэлэх: 7:30 → It's seven thirty. 9:15 → It's nine fifteen. Бүтэн цагт o'clock хэрэглэнэ: It's three o'clock.\n\nМөн ийм хэлбэр сонсоно: half past seven (7:30), quarter past nine (9:15), quarter to five (4:45).\n\nam нь үдээс өмнө, pm нь үдээс хойш: 8 am бол өглөө, 8 pm бол орой.",
        ),
      ),
    ],
    vocabulary: [
      w("time", "тайм", "time", "цаг, хугацаа"),
      w("o'clock", "оклок", "o'clock (full hour)", "яг … цаг"),
      w("half past", "хаф паст", "half past", "… цаг хагас"),
      w("quarter", "куортэр", "quarter (15 minutes)", "дөрөвний нэг (15 минут)"),
      w("minute", "минит", "minute", "минут"),
      w("hour", "ауэр", "hour", "цаг"),
    ],
    examples: [
      ex("What time is it? — It's half past two.", "уот тайм из ит? — итс хаф паст ту.", "Хэдэн цаг болж байна? — Хоёр цаг хагас."),
      ex("The bus leaves at 8 am.", "зэ бас лийвз эт эйт эй эм.", "Автобус өглөөний 8 цагт хөдөлнө."),
    ],
    quiz: quiz([
      q("ti1", bi("“Quarter to five” is…", "“Quarter to five” гэдэг нь…"), [bi("4:45", "4:45"), bi("5:15", "5:15"), bi("5:45", "5:45")], 0),
      q("ti2", bi("8 pm is…", "8 pm гэдэг нь…"), [bi("in the evening", "орой"), bi("in the morning", "өглөө")], 0),
    ]),
  },
);

export const daysAndMonths: Lesson = lesson(
  "days-and-months",
  bi("Days and months", "Гараг ба сарууд"),
  bi("The week, the months and dates.", "Долоо хоног, сарууд, огноо."),
  {
    minutes: 13,
    blocks: [
      text(
        null,
        bi(
          "Days and months always start with a capital letter in English.\n\nThe week: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Saturday and Sunday are the weekend.\n\nThe months: January, February, March, April, May, June, July, August, September, October, November, December. Unlike Mongolian (нэгдүгээр сар…), each month has its own name.\n\nUse on with days (on Monday) and in with months (in July).",
          "Англи хэлэнд гараг, сарын нэрийг үргэлж том үсгээр эхлүүлнэ.\n\nДолоо хоног: Monday (Даваа), Tuesday (Мягмар), Wednesday (Лхагва), Thursday (Пүрэв), Friday (Баасан), Saturday (Бямба), Sunday (Ням). Бямба, Ням бол weekend (амралтын өдөр).\n\nСарууд: January, February, March, April, May, June, July, August, September, October, November, December. Монгол хэлнээс (нэгдүгээр сар…) ялгаатай нь сар бүр өөрийн нэртэй.\n\nГарагийн өмнө on (on Monday), сарын өмнө in (in July) хэрэглэнэ.",
        ),
      ),
    ],
    vocabulary: [
      w("Monday", "мандэй", "Monday", "Даваа"),
      w("Wednesday", "вэнздэй", "Wednesday (the d is silent)", "Лхагва"),
      w("Friday", "фрайдэй", "Friday", "Баасан"),
      w("weekend", "вийкэнд", "weekend", "амралтын өдөр"),
      w("January", "жэнюэри", "January", "нэгдүгээр сар"),
      w("July", "жулай", "July", "долдугаар сар"),
      w("today", "тудэй", "today", "өнөөдөр"),
      w("tomorrow", "тумороу", "tomorrow", "маргааш"),
    ],
    examples: [
      ex("Today is Friday.", "тудэй из фрайдэй.", "Өнөөдөр Баасан гараг."),
      ex("Naadam is in July.", "наадам из ин жулай.", "Наадам долдугаар сард болдог."),
      ex("See you on Monday!", "сий ю он мандэй!", "Даваа гарагт уулзъя!"),
    ],
    quiz: quiz([
      q("dm1", bi("Which day comes after Tuesday?", "Мягмарын дараа аль гараг вэ?"), [bi("Wednesday", "Wednesday"), bi("Thursday", "Thursday"), bi("Monday", "Monday")], 0),
      q("dm2", bi("Choose the correct sentence.", "Зөв өгүүлбэрийг сонгоорой."), [bi("My birthday is in May.", "My birthday is in May."), bi("My birthday is on May.", "My birthday is on May."), bi("My birthday is in monday.", "My birthday is in monday.")], 0),
      q("dm3", bi("Saturday and Sunday are the…", "Бямба, Ням бол…"), [bi("weekend", "weekend"), bi("week", "week"), bi("month", "month")], 0),
    ]),
  },
);
