import type { Course, Module } from "../types";
import { bi, image, lesson, note, q, quiz, text, youtube } from "./build";

/*
 * Traditional Mongolian Script: First Steps.
 * DRAFT CONTENT for review by a teacher of the Mongolian script. Script words are written with
 * Unicode Mongolian letters; the Noto Sans Mongolian font joins them and picks each letter's form.
 */

const origins = lesson(
  "where-the-script-comes-from",
  bi("Where the script comes from", "Монгол бичиг хаанаас үүссэн бэ"),
  bi("Eight centuries of the Mongolian script, from Chinggis Khaan's court to today.", "Чингис хааны ордноос өнөөг хүртэлх монгол бичгийн найман зуун."),
  {
    minutes: 12,
    free: true,
    blocks: [
      image("/images/erdene-zuu-temple.jpg", bi("Erdene Zuu monastery in the Orkhon Valley", "Орхоны хөндий дэх Эрдэнэ зуу хийд")),
      text(
        bi("Borrowed, then made Mongolian", "Зээлж аваад, монгол болгосон"),
        bi(
          "The traditional Mongolian script was adapted from the Old Uyghur script in the early thirteenth century, when Chinggis Khaan was building his state. Tradition credits a Uyghur scribe, Tatatunga, with teaching it at the Mongol court after 1204. The Uyghur script itself descends from the Sogdian script of Central Asia.\n\nOne of the oldest surviving Mongolian inscriptions is the “Chinggis stone”, a stele from the 1220s that praises the archery of Chinggis Khaan's nephew Yisüngge.",
          "Монгол бичгийг XIII зууны эхээр, Чингис хаан төрөө байгуулж байх үед хуучин уйгур бичгээс авч хэрэглэсэн. Уламжлал ёсоор 1204 оноос хойш уйгур бичээч Тататунга монгол ордонд энэ бичгийг заасан гэдэг. Уйгур бичиг нь өөрөө Төв Азийн соград бичгээс гаралтай.\n\nХадгалагдан үлдсэн хамгийн эртний монгол бичээсийн нэг бол Чингис хааны дүү хүү Есүнгэгийн харвааг магтсан 1220-иод оны «Чингисийн чулуу» хөшөө юм.",
        ),
      ),
      text(
        bi("New letters for new sounds", "Шинэ авианд шинэ үсэг"),
        bi(
          "Over the centuries scholars extended the script. In 1587 extra “Galik” letters were added to write Sanskrit and Tibetan words in Buddhist texts. In 1648 the Oirat scholar Zaya Pandita created the Clear Script (Todo bichig), which marks vowels more precisely. In 1686 Zanabazar, the first Bogd of Mongolia, designed the Soyombo script — its emblem is on the national flag today.",
          "Олон зууны турш эрдэмтэд бичгээ баяжуулсаар ирсэн. 1587 онд Бурхны шашны номд санскрит, төвд үг бичих зорилгоор «Галиг» үсгүүдийг нэмжээ. 1648 онд ойрадын эрдэмтэн Зая Бандида эгшгийг илүү тодорхой тэмдэглэдэг Тод бичгийг зохиосон. 1686 онд Монголын анхны Богд Занабазар Соёмбо үсгийг бүтээсэн бөгөөд түүний тэмдэг өнөөдөр төрийн далбаан дээр бий.",
        ),
      ),
      text(
        bi("Cyrillic, and the return of the script", "Кирилл үсэг ба монгол бичгийн сэргэлт"),
        bi(
          "In the 1940s Mongolia switched its everyday writing to Cyrillic: the decision was taken in 1941 and Cyrillic came into general use from 1946. The traditional script never disappeared — it stayed in art, calligraphy and scholarship, and in Inner Mongolia (China) it has remained the main way of writing Mongolian.\n\nSince 1990 the script has been taught again in Mongolian schools. A 2015 law on the Mongolian language set out that, from 2025, official state documents are kept in both Cyrillic and the traditional script.",
          "1940-өөд онд Монгол Улс өдөр тутмын бичгээ кирилл үсэгт шилжүүлсэн: шийдвэрийг 1941 онд гаргаж, 1946 оноос кирилл үсгийг өргөн хэрэглэх болсон. Монгол бичиг хэзээ ч алга болоогүй — урлаг, уран бичлэг, эрдэм шинжилгээнд хадгалагдсаар, харин Өвөр Монголд (Хятад) монгол хэлийг бичих үндсэн бичиг хэвээр байна.\n\n1990 оноос хойш монгол бичгийг сургуульд дахин заах болсон. 2015 оны Монгол хэлний тухай хуулиар 2025 оноос төрийн албан баримт бичгийг кирилл болон монгол бичгээр зэрэг хөтлөхөөр тогтоосон.",
        ),
      ),
    ],
    media: [
      youtube("A7GIvXRn4-A", bi("Mongolian calligraphy (UNESCO)", "Монгол бичгийн уран бичлэг (ЮНЕСКО)"), "UNESCO"),
    ],
    quiz: quiz([
      q("o1", bi("Which script was the Mongolian script adapted from?", "Монгол бичгийг ямар бичгээс авсан бэ?"),
        [bi("Old Uyghur", "Хуучин уйгур"), bi("Chinese", "Хятад"), bi("Tibetan", "Төвд")], 0),
      q("o2", bi("Who designed the Soyombo script?", "Соёмбо үсгийг хэн бүтээсэн бэ?"),
        [bi("Zaya Pandita", "Зая Бандида"), bi("Zanabazar", "Занабазар"), bi("Tatatunga", "Тататунга")], 1),
      q("o3", bi("From which year are official state documents kept in both scripts?", "Төрийн албан баримтыг хэдэн оноос хоёр бичгээр хөтлөх болсон бэ?"),
        [bi("1946", "1946"), bi("1990", "1990"), bi("2025", "2025")], 2),
    ]),
  },
);

const howItWorks = lesson(
  "how-the-script-works",
  bi("How the script works", "Монгол бичиг хэрхэн бүтдэг вэ"),
  bi("Vertical lines, joined letters and shapes that change with their place in a word.", "Босоо мөр, холбогдсон үсэг, үгэн дэх байрлалаараа өөрчлөгддөг хэлбэр."),
  {
    minutes: 12,
    blocks: [
      text(
        bi("Top to bottom, left to right", "Дээрээс доош, зүүнээс баруун тийш"),
        bi(
          "Mongolian script is written in vertical columns from top to bottom, and the columns follow each other from left to right. The letters of a word hang from one continuous vertical line, often called the spine (нуруу).\n\nBecause the letters are joined, most of them have different shapes at the beginning, in the middle and at the end of a word — just as handwriting joins letters, but here the rules are fixed.",
          "Монгол бичгийг дээрээс доош босоо мөрөөр бичиж, мөрүүд зүүнээс баруун тийш үргэлжилнэ. Нэг үгийн үсгүүд нуруу гэж нэрлэдэг нэг тасралтгүй босоо зурааснаас унжиж байрлана.\n\nҮсгүүд холбогдож бичигддэг тул ихэнх үсэг үгийн эхэнд, дунд, адагт өөр өөр хэлбэртэй байдаг — гар бичмэл шиг, гэхдээ энд дүрэм нь тогтсон.",
        ),
      ),
      text(
        bi("The parts of a letter", "Үсгийн бүтэц"),
        bi(
          "Teachers name the strokes that build every letter: the crown (титэм) at the start of a word, the tooth (шүд), the belly (гэдэс), the bow (нум) and the tail (сүүл) that finishes a word. Once you can see these parts, unfamiliar words become much easier to read.",
          "Багш нар үсэг бүрийг бүтээх зураасыг нэрлэдэг: үгийн эхний титэм, шүд, гэдэс, нум, үгийг төгсгөх сүүл. Эдгээр хэсгийг таньж сурвал танихгүй үгийг ч амархан уншдаг болно.",
        ),
      ),
      text(
        bi("Older spelling than speech", "Ярианаас эртний зөв бичиг"),
        bi(
          "The script keeps spellings from older Mongolian. Words are often written with vowels that are no longer pronounced, so a word can look longer than it sounds. The name Бат, for example, is written Batu. This is why you learn words in the script as their own spellings, not by converting Cyrillic letter by letter.\n\nSome vowels also share a shape: o and u look the same, and so do ö and ü. Readers tell them apart from the word they know.",
          "Монгол бичиг эртний монгол хэлний бичлэгийг хадгалдаг. Одоо дуудагдахаа больсон эгшгийг ихэвчлэн бичдэг тул үг сонсогдохоосоо урт харагдаж болно. Жишээ нь Бат гэдэг нэрийг Batu гэж бичнэ. Иймээс монгол бичгийн үгийг кириллээс үсэг үсгээр хөрвүүлэх бус, өөрийнх нь бичлэгээр цээжилдэг.\n\nЗарим эгшиг ижил хэлбэртэй: о ба у, ө ба ү адилхан харагдана. Уншигч үгийг мэддэгээрээ ялгадаг.",
        ),
      ),
      {
        type: "script",
        title: bi("Your first words", "Анхны үгс"),
        items: [
          { script: "ᠮᠣᠩᠭᠣᠯ", cyrillic: "Монгол", latin: "Mongγol", meaning: bi("Mongol", "Монгол") },
          { script: "ᠲᠡᠩᠭᠡᠷᠢ", cyrillic: "тэнгэр", latin: "tngri", meaning: bi("sky", "тэнгэр") },
          { script: "ᠭᠡᠷ", cyrillic: "гэр", latin: "ger", meaning: bi("ger, home", "гэр") },
          { script: "ᠮᠣᠷᠢ", cyrillic: "морь", latin: "mori", meaning: bi("horse", "морь") },
          { script: "ᠤᠰᠤ", cyrillic: "ус", latin: "usu", meaning: bi("water", "ус") },
          { script: "ᠨᠠᠷᠠ", cyrillic: "нар", latin: "nara", meaning: bi("sun", "нар") },
        ],
        note: bi(
          "Notice how ус is written usu and нар is written nara: the extra vowels are part of the traditional spelling.",
          "Ус гэдгийг usu, нар гэдгийг nara гэж бичдэгийг анзаараарай: нэмэлт эгшиг нь уламжлалт бичлэгийн хэсэг.",
        ),
      },
    ],
    quiz: quiz([
      q("h1", bi("In which direction are the columns written?", "Мөрүүдийг аль чиглэлд бичдэг вэ?"),
        [bi("Right to left", "Баруунаас зүүн"), bi("Left to right", "Зүүнээс баруун"), bi("Bottom to top", "Доороос дээш")], 1),
      q("h2", bi("Why do letters change shape?", "Үсэг яагаад хэлбэрээ өөрчилдөг вэ?"),
        [bi("Because of their place in the word", "Үгэн дэх байрлалаасаа болж"), bi("Because of the writer's mood", "Бичигчийн сэтгэлээс"), bi("They never change", "Хэзээ ч өөрчлөгддөггүй")], 0),
      q("h3", bi("How is the name Бат written in the script?", "Бат гэдэг нэрийг монгол бичгээр хэрхэн бичдэг вэ?"),
        [bi("Bat", "Bat"), bi("Batu", "Batu"), bi("Baat", "Baat")], 1),
    ]),
  },
);

const vowels = lesson(
  "the-seven-vowels",
  bi("The seven vowels", "Долоон эгшиг"),
  bi("a, e, i, o, u, ö and ü — and the two pairs that share a shape.", "а, э, и, о, у, ө, ү — мөн ижил хэлбэртэй хоёр хос."),
  {
    minutes: 15,
    blocks: [
      text(
        null,
        bi(
          "Mongolian has seven vowels. Vowel harmony — the rule that a word uses either “back” vowels (a, o, u) or “front” vowels (e, ö, ü), with i fitting both — is just as important in the script as in speech. Below are the vowels in their stand-alone forms. Inside a word they join the spine and their shape changes.",
          "Монгол хэлэнд долоон эгшиг бий. Эгшиг зохицох ёс — нэг үгэнд эр эгшиг (а, о, у) эсвэл эм эгшиг (э, ө, ү) орж, и аль алинд нь тохирдог дүрэм — монгол бичигт ч ярианд адил чухал. Доор эгшгүүдийг ганцаар бичих хэлбэрээр үзүүлэв. Үгэн дотор нуруутай холбогдож, хэлбэр нь өөрчлөгдөнө.",
        ),
      ),
      {
        type: "letters",
        title: bi("Vowels on their own", "Эгшгийн ганцаарчилсан хэлбэр"),
        items: [
          { letter: "ᠠ", latin: "a", hint: bi("back vowel", "эр эгшиг") },
          { letter: "ᠡ", latin: "e", hint: bi("front vowel", "эм эгшиг") },
          { letter: "ᠢ", latin: "i", hint: bi("fits both", "саармаг") },
          { letter: "ᠣ", latin: "o", hint: bi("same shape as u", "у-тай ижил хэлбэр") },
          { letter: "ᠤ", latin: "u", hint: bi("same shape as o", "о-той ижил хэлбэр") },
          { letter: "ᠥ", latin: "ö", hint: bi("same shape as ü", "ү-тэй ижил хэлбэр") },
          { letter: "ᠦ", latin: "ü", hint: bi("same shape as ö", "ө-тэй ижил хэлбэр") },
        ],
      },
      text(
        bi("Practise", "Дасгал"),
        bi(
          "On squared paper, draw a vertical line down the page: that is your spine. Copy each vowel from the top down, three times, saying its sound out loud. Then copy the words ᠡᠵᠢ (eji, ээж — mother) and ᠠᠪᠤ (abu, аав — father).",
          "Дөрвөлжин шугамтай цаасан дээр хуудасны дагуу босоо зураас татаарай — энэ бол таны нуруу. Эгшиг бүрийг дээрээс доош гурав дахин хуулж, авиаг нь чангаар хэлээрэй. Дараа нь ᠡᠵᠢ (eji, ээж), ᠠᠪᠤ (abu, аав) гэсэн үгсийг хуулаарай.",
        ),
      ),
      {
        type: "script",
        title: bi("Family words", "Гэр бүлийн үгс"),
        items: [
          { script: "ᠡᠵᠢ", cyrillic: "ээж", latin: "eji", meaning: bi("mother", "ээж") },
          { script: "ᠠᠪᠤ", cyrillic: "аав", latin: "abu", meaning: bi("father", "аав") },
        ],
      },
    ],
    quiz: quiz([
      q("v1", bi("How many vowels does Mongolian have?", "Монгол хэлэнд хэдэн эгшиг бий вэ?"), [bi("Five", "Тав"), bi("Seven", "Долоо"), bi("Nine", "Ес")], 1),
      q("v2", bi("Which vowel shares its shape with o?", "Аль эгшиг о-той ижил хэлбэртэй вэ?"), [bi("u", "у"), bi("e", "э"), bi("i", "и")], 0),
      q("v3", bi("Which vowel can appear with both back and front vowels?", "Аль эгшиг эр, эм эгшигтэй аль алинтай нь орж болдог вэ?"), [bi("a", "а"), bi("ü", "ү"), bi("i", "и")], 2),
    ]),
  },
);

const consonants = lesson(
  "consonants-for-names",
  bi("The consonants you need for names", "Нэр бичихэд хэрэгтэй гийгүүлэгч"),
  bi("Sixteen common consonants, enough to write most names.", "Ихэнх нэрийг бичихэд хангалттай түгээмэл арван зургаан гийгүүлэгч."),
  {
    minutes: 15,
    blocks: [
      text(
        null,
        bi(
          "These consonants cover almost every Mongolian name and most foreign names. Like the vowels, they are shown in their stand-alone form; the font joins them for you when they are inside a word. Some sounds share letters: kh and g are written with related letters, and in many positions t and d look alike.",
          "Эдгээр гийгүүлэгч бараг бүх монгол нэр, ихэнх гадаад нэрийг бичихэд хүрэлцэнэ. Эгшгийн нэгэн адил ганцаар бичих хэлбэрээр нь үзүүлэв; үгэн дотор байхад фонт өөрөө холбож өгнө. Зарим авиа үсгээ хуваалцдаг: х ба г холбоотой үсгээр бичигдэж, олон байрлалд т ба д адилхан харагдана.",
        ),
      ),
      {
        type: "letters",
        title: bi("Common consonants", "Түгээмэл гийгүүлэгч"),
        items: [
          { letter: "ᠨ", latin: "n" }, { letter: "ᠪ", latin: "b" }, { letter: "ᠫ", latin: "p" }, { letter: "ᠬ", latin: "kh" },
          { letter: "ᠭ", latin: "g" }, { letter: "ᠮ", latin: "m" }, { letter: "ᠯ", latin: "l" }, { letter: "ᠰ", latin: "s" },
          { letter: "ᠱ", latin: "sh" }, { letter: "ᠲ", latin: "t" }, { letter: "ᠳ", latin: "d" }, { letter: "ᠴ", latin: "ch / ts" },
          { letter: "ᠵ", latin: "j / z" }, { letter: "ᠶ", latin: "y" }, { letter: "ᠷ", latin: "r" }, { letter: "ᠸ", latin: "v / w" },
        ],
      },
      note(
        bi(
          "Cyrillic ц and ч are both written with ᠴ, and з and ж both with ᠵ. Letters for f, k and p came into the script mainly through borrowed words.",
          "Кириллийн ц, ч хоёулаа ᠴ-ээр, з, ж хоёулаа ᠵ-ээр бичигдэнэ. Ф, к, п-ийн үсэг гол төлөв харь үгээр дамжин орж ирсэн.",
        ),
      ),
    ],
    quiz: quiz([
      q("c1", bi("Which letter writes both ц and ч?", "Аль үсэг ц, ч хоёуланг бичдэг вэ?"), [bi("ᠴ", "ᠴ"), bi("ᠵ", "ᠵ"), bi("ᠰ", "ᠰ")], 0),
      q("c2", bi("Which pair often look alike inside a word?", "Үгэн дотор аль хос ихэвчлэн адилхан харагддаг вэ?"), [bi("m and l", "м ба л"), bi("t and d", "т ба д"), bi("s and sh", "с ба ш")], 1),
    ]),
  },
);

const yourName = lesson(
  "write-your-name",
  bi("Write your own name", "Өөрийн нэрээ бичих"),
  bi("Real Mongolian names in the script, then your own — letter by letter.", "Монгол нэрсийг монгол бичгээр, дараа нь өөрийн нэрээ үсэг үсгээр."),
  {
    minutes: 20,
    blocks: [
      {
        type: "script",
        title: bi("Mongolian names in the script", "Монгол нэрс монгол бичгээр"),
        items: [
          { script: "ᠪᠠᠲᠤ", cyrillic: "Бат", latin: "Batu" },
          { script: "ᠪᠣᠯᠣᠳ", cyrillic: "Болд", latin: "Bolod" },
          { script: "ᠨᠣᠮᠢᠨ", cyrillic: "Номин", latin: "Nomin" },
          { script: "ᠲᠡᠮᠦᠵᠢᠨ", cyrillic: "Тэмүүжин", latin: "Temüjin" },
          { script: "ᠳᠣᠷᠵᠢ", cyrillic: "Дорж", latin: "Dorji" },
          { script: "ᠣᠶᠤᠨ", cyrillic: "Оюун", latin: "Oyun" },
          { script: "ᠲᠤᠶᠠ", cyrillic: "Туяа", latin: "Tuya" },
          { script: "ᠡᠩᠬᠡ", cyrillic: "Энх", latin: "Engke" },
          { script: "ᠪᠠᠶᠠᠷ", cyrillic: "Баяр", latin: "Bayar" },
          { script: "ᠴᠢᠩᠭᠢᠰ", cyrillic: "Чингис", latin: "Činggis" },
        ],
        note: bi(
          "Look at the differences from Cyrillic: Болд gains a vowel (Bolod), Энх is written Engke, and the long vowels in Тэмүүжин and Оюун are written with a single letter.",
          "Кириллээс ялгаатайг анзаараарай: Болд эгшиг нэмэгдэж Bolod болж, Энх-ийг Engke гэж бичиж, Тэмүүжин, Оюун-ы урт эгшгийг нэг үсгээр бичнэ.",
        ),
      },
      text(
        bi("Names from other languages", "Бусад хэлний нэр"),
        bi(
          "Foreign names are written by their sound, the way they are said, not the way they are spelled in English. Say your name slowly, split it into sounds, and choose a letter for each one. Long vowels are usually written once.\n\nTry it below with your own name, then copy it onto paper from the top down.",
          "Гадаад нэрийг англиар бичдэгээр нь бус, дуудлагаар нь бичдэг. Нэрээ удаан хэлж, авиа болгон хуваагаад авиа бүрд үсэг сонгоорой. Урт эгшгийг ихэвчлэн нэг удаа бичнэ.\n\nДоор өөрийн нэрээр туршаад, цаасан дээр дээрээс доош хуулаарай.",
        ),
      ),
      { type: "nameWriter" },
    ],
    quiz: quiz([
      q("n1", bi("How are foreign names written in the script?", "Гадаад нэрийг монгол бичгээр хэрхэн бичдэг вэ?"),
        [bi("By their sound", "Дуудлагаар нь"), bi("Letter by letter from English", "Англи үсгээр үсэг үсгээр"), bi("They can't be written", "Бичих боломжгүй")], 0),
      q("n2", bi("How is Болд written?", "Болд-ыг хэрхэн бичдэг вэ?"), [bi("Bold", "Bold"), bi("Bolod", "Bolod"), bi("Boldu", "Boldu")], 1),
      q("n3", bi("Where do you start writing a column?", "Мөрийг хаанаас эхэлж бичих вэ?"), [bi("At the top", "Дээрээс"), bi("At the bottom", "Доороос"), bi("In the middle", "Дундаас")], 0),
    ]),
  },
);

const nextSteps = lesson(
  "practice-and-next-steps",
  bi("Practice and next steps", "Дасгал ба цаашдын алхам"),
  bi("A ten-minute daily routine and where to go after this course.", "Өдөр бүрийн арван минутын дасгал ба энэ сургалтын дараах алхам."),
  {
    minutes: 10,
    blocks: [
      text(
        bi("Ten minutes a day", "Өдөрт арван минут"),
        bi(
          "Day by day: copy the seven vowels; write your name three times; copy one new word from this course. Always write from the top down and keep the spine straight — a ruler or squared paper helps.\n\nAfter two weeks, try reading the words in this course without looking at the Cyrillic underneath.",
          "Өдөр бүр: долоон эгшгийг хуулах; нэрээ гурав бичих; энэ сургалтаас нэг шинэ үг хуулах. Үргэлж дээрээс доош бичиж, нуруугаа шулуун байлгаарай — шугам эсвэл дөрвөлжин цаас тусална.\n\nХоёр долоо хоногийн дараа доорх кириллийг харалгүйгээр энэ сургалтын үгсийг уншиж үзээрэй.",
        ),
      ),
      note(
        bi(
          "Next: learn the letters' initial, medial and final forms one by one with a teacher, then move to short sentences and calligraphy.",
          "Дараагийн алхам: үсгийн эхний, дунд, адгийн хэлбэрийг багштай нэг нэгээр сурч, дараа нь богино өгүүлбэр, уран бичлэг рүү шилжээрэй.",
        ),
      ),
    ],
    quiz: quiz([
      q("p1", bi("What keeps your columns straight while practising?", "Дасгал хийхдээ мөрөө шулуун байлгахад юу тусалдаг вэ?"),
        [bi("Squared paper or a ruler", "Дөрвөлжин цаас эсвэл шугам"), bi("Writing faster", "Хурдан бичих"), bi("Writing left to right", "Зүүнээс баруун бичих")], 0),
    ]),
  },
);

const modules: Module[] = [
  {
    slug: "the-story-of-the-script",
    number: 1,
    title: bi("The story of the script", "Монгол бичгийн түүх"),
    summary: bi("Where the script came from and how it works.", "Бичиг хаанаас үүссэн, хэрхэн бүтдэг тухай."),
    lessons: [origins, howItWorks],
  },
  {
    slug: "writing-your-name",
    number: 2,
    title: bi("Writing your name", "Нэрээ бичих"),
    summary: bi("Vowels, consonants and your own name in the script.", "Эгшиг, гийгүүлэгч, өөрийн нэрээ монгол бичгээр."),
    lessons: [vowels, consonants, yourName, nextSteps],
  },
];

export const traditionalScript: Course = {
  slug: "traditional-script-first-steps",
  category: "script",
  level: "Intro",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("Traditional Mongolian Script: First Steps", "Монгол бичгийн анхны алхам"),
  subtitle: bi("The story of the script, how it works, and how to write your own name.", "Монгол бичгийн түүх, бүтэц, өөрийн нэрээ бичих арга."),
  description: bi(
    "A short first course in the traditional Mongolian script. Learn where it came from and why it looks the way it does, meet the seven vowels and the consonants you need, and finish by writing your own name — with a built-in tool that spells it letter by letter.",
    "Уламжлалт монгол бичгийн богино анхан шатны сургалт. Бичиг хаанаас гаралтай, яагаад ийм хэлбэртэйг мэдэж, долоон эгшиг, хэрэгтэй гийгүүлэгчтэй танилцаад, нэрийг үсэг үсгээр буулгадаг хэрэгслийн тусламжтай өөрийн нэрээ бичиж төгсөнө.",
  ),
  image: "/images/erdene-zuu-temple.jpg",
  imageAlt: bi("Erdene Zuu monastery", "Эрдэнэ Зуу хийд"),
  teachingLanguages: ["en", "mn"],
  instructor: null,
  outcomes: [
    bi("Explain where the Mongolian script came from and how it is used today", "Монгол бичиг хаанаас үүссэн, өнөөдөр хэрхэн хэрэглэгддэгийг тайлбарлах"),
    bi("Read and write the seven vowels and sixteen common consonants", "Долоон эгшиг, арван зургаан түгээмэл гийгүүлэгчийг уншиж бичих"),
    bi("Recognise common Mongolian names written in the script", "Монгол бичгээр бичсэн түгээмэл нэрсийг таних"),
    bi("Write your own name in the traditional script", "Өөрийн нэрээ монгол бичгээр бичих"),
  ],
  price: { usd: 20, mnt: 69000 },
  modules,
};
