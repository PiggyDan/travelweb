import type { Course, Lesson, Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/*
 * Dutch for Beginners — A1. Written for Mongolian speakers starting from zero.
 * DRAFT CONTENT, not yet reviewed by a qualified Dutch teacher. The reading column is a rough guide in
 * Mongolian Cyrillic; "Listen" uses the device's Dutch voice.
 */

const whyDutch: Lesson = lesson(
  "why-learn-dutch",
  bi("Why learn Dutch?", "Яагаад голланд хэл сурах вэ?"),
  bi("The Netherlands, Belgium and Suriname, and a language between English and German.", "Нидерланд, Бельги, Суринам, англи, герман хоёрын дундах хэл."),
  {
    minutes: 8,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "Dutch (Nederlands) is spoken by about 25 million people: in the Netherlands, in Flanders (northern Belgium) and in Suriname and the Caribbean. In English it's called Dutch; the country is the Netherlands, often called Holland.\n\nThe Netherlands has excellent universities with many English-taught programmes, a strong economy, and a big need for workers in health care, logistics and agriculture. Dutch sits between English and German, so if you know some English, many words will look familiar: water, appel, boek (book), huis (house).",
          "Голланд хэл (Nederlands)-ээр 25 орчим сая хүн ярьдаг: Нидерланд, Фландерс (Бельгийн хойд хэсэг), Суринам, Карибын тэнгисийн арлууд. Англиар Dutch гэдэг; улс нь Нидерланд, ихэвчлэн Голланд гэж нэрлэгддэг.\n\nНидерланд англиар заадаг олон хөтөлбөртэй маш сайн их сургуулиуд, хүчтэй эдийн засагтай бөгөөд эрүүл мэнд, логистик, хөдөө аж ахуйд ажилчин их хэрэгтэй. Голланд хэл англи, герман хоёрын дунд оршдог тул англи хэл бага ч гэсэн мэддэг бол олон үг танил харагдана: water, appel, boek (ном), huis (байшин).",
        ),
      ),
    ],
    vocabulary: [w("Nederlands", "нэдэрландс", "Dutch (language)", "голланд хэл"), w("Nederland", "нэдэрланд", "the Netherlands", "Нидерланд"), w("Mongolië", "монголийэ", "Mongolia", "Монгол Улс"), w("leren", "лээрэн", "to learn", "сурах")],
    quiz: quiz([
      q("wn1", bi("Dutch is also spoken in…", "Голланд хэлээр бас… ярьдаг"), [bi("northern Belgium", "Бельгийн хойд хэсэгт"), bi("Spain", "Испанид"), bi("Russia", "Орост")], 0),
      q("wn2", bi("Dutch is between English and…", "Голланд хэл англи болон… хэлний дунд оршдог"), [bi("German", "герман"), bi("Chinese", "хятад"), bi("Korean", "солонгос")], 0),
    ]),
  },
);

const soundsNl: Lesson = lesson(
  "dutch-sounds",
  bi("Dutch sounds", "Голланд авиа"),
  bi("The throaty g, ij, ui, oe and long vowels.", "Хоолойн g, ij, ui, oe, урт эгшиг."),
  {
    minutes: 14,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "Good news for Mongolians: the famous Dutch g and ch sound is a rough х from the throat, very like Mongolian х: goed (good), Gouda, lachen (to laugh).\n\nOther sounds: ij and ei sound “эй” (mijn, klein); ui is like Mongolian “өй” (huis); oe is “у” (boek, goed); eu is like ө (neus, nose); w is a soft в (water); v is close to ф (vader); j is й (ja). Double vowels are long: aa, ee, oo (maan, twee, rood).",
          "Монголчуудад сайн мэдээ: голланд хэлний алдартай g, ch авиа бол хоолойн ширүүн х, монгол х-тэй их төстэй: goed (сайн), Gouda, lachen (инээх).\n\nБусад авиа: ij, ei нь «эй» (mijn, klein); ui нь монгол «өй» шиг (huis); oe нь «у» (boek, goed); eu нь ө шиг (neus, хамар); w нь зөөлөн в (water); v нь ф-д ойр (vader); j нь й (ja). Давхар эгшиг урт: aa, ee, oo (maan, twee, rood).",
        ),
      ),
      note(bi("Dutch has the rounded ö and ü sounds too (eu, u), so Mongolian speakers often find Dutch pronunciation easier than English.", "Голланд хэлэнд дугуй ө, ү авиа (eu, u) бий тул монгол хэлтэй хүмүүст голланд дуудлага англиас хялбар санагддаг.")),
    ],
    vocabulary: [w("goed", "хут", "good", "сайн"), w("mijn", "мэйн", "my", "миний"), w("huis", "хөйс", "house", "байшин"), w("boek", "бук", "book", "ном"), w("twee", "твээ", "two", "хоёр"), w("water", "ваатэр", "water", "ус")],
    quiz: quiz([
      q("sn1", bi("The Dutch g sounds like Mongolian…", "Голланд g нь монгол… шиг"), [bi("х", "х"), bi("г", "г"), bi("ж", "ж")], 0),
      q("sn2", bi("oe in “boek” sounds like…", "“boek” үгийн oe нь…"), [bi("у", "у"), bi("ө", "ө"), bi("оэ", "оэ")], 0),
    ]),
  },
);

const helloNl: Lesson = lesson(
  "hallo-and-dag",
  bi("Hello and goodbye", "Мэндлэх, салах"),
  bi("Hallo, goedemorgen, doei, and jij or u.", "Hallo, goedemorgen, doei, jij эсвэл u."),
  {
    minutes: 11,
    blocks: [
      text(
        null,
        bi(
          "Hallo and Hoi are friendly hellos; Goedemorgen (good morning), Goedemiddag (good afternoon) and Goedenavond (good evening) are more polite. Goodbye: Tot ziens (formal), Doei or Dag (friendly).\n\nDutch has a polite u and a friendly jij (or je), like Mongolian та and чи. The Dutch are informal and switch to jij quickly, but use u with older people and in official places. How are you? — Hoe gaat het? Answer: Goed, dank je!",
          "Hallo, Hoi бол дотно мэндчилгээ; Goedemorgen (өглөөний мэнд), Goedemiddag (өдрийн мэнд), Goedenavond (оройн мэнд) илүү эелдэг. Баяртай: Tot ziens (албан ёсны), Doei эсвэл Dag (дотно).\n\nМонгол та, чи шиг голланд хэлэнд хүндэтгэлийн u, дотно jij (эсвэл je) бий. Голландчууд албан бус харилцаанд дуртай, jij руу хурдан шилждэг ч ахмад хүн, албан газарт u хэрэглэнэ. Сайн уу? — Hoe gaat het? Хариу: Goed, dank je!",
        ),
      ),
    ],
    vocabulary: [w("hallo", "халлоо", "hello", "сайн уу"), w("goedemorgen", "худэморхэн", "good morning", "өглөөний мэнд"), w("tot ziens", "тот зийнс", "goodbye", "баяртай"), w("doei", "дуй", "bye", "баяртай (дотно)"), w("Hoe gaat het?", "ху хаат хэт?", "how are you?", "сайн уу?")],
    examples: [ex("Goedemorgen! Hoe gaat het met u?", "худэморхэн! ху хаат хэт мэт ю?", "Өглөөний мэнд! Та сайн уу?")],
    quiz: quiz([
      q("hn1", bi("The polite “you” is…", "Хүндэтгэлийн «та»…"), [bi("u", "u"), bi("jij", "jij")], 0),
      q("hn2", bi("Doei means…", "Doei гэдэг нь…"), [bi("bye", "баяртай"), bi("hello", "сайн уу"), bi("thank you", "баярлалаа")], 0),
    ]),
  },
);

const introduceNl: Lesson = lesson(
  "introducing-yourself-in-dutch",
  bi("Introducing yourself", "Өөрийгөө танилцуулах"),
  bi("Ik heet…, ik kom uit Mongolië.", "Ik heet…, ik kom uit Mongolië."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "My name is: Ik heet Bat or Mijn naam is Bat. Ask: Hoe heet je? (friendly) / Hoe heet u? (polite).\n\nWhere from: Ik kom uit Mongolië. Where you live: Ik woon in Amsterdam. Job: Ik ben student, Ik ben verpleegkundige (nurse) — no article before a job.\n\nNice to meet you: Leuk je te ontmoeten, or simply Aangenaam.",
          "Намайг… гэдэг: Ik heet Бат эсвэл Mijn naam is Бат. Асуухдаа: Hoe heet je? (дотно) / Hoe heet u? (хүндэтгэлтэй).\n\nХаанаас: Ik kom uit Mongolië. Хаана амьдардаг: Ik woon in Amsterdam. Мэргэжил: Ik ben student, Ik ben verpleegkundige (сувилагч) — мэргэжлийн өмнө артикль хэрэглэхгүй.\n\nТанилцсандаа баяртай байна: Leuk je te ontmoeten, эсвэл зүгээр Aangenaam.",
        ),
      ),
    ],
    vocabulary: [w("ik heet", "ик хээт", "my name is", "намайг … гэдэг"), w("ik kom uit", "ик ком өйт", "I come from", "би …-аас ирсэн"), w("wonen", "воонэн", "to live", "амьдрах"), w("student", "стюдэнт", "student", "оюутан"), w("verpleegkundige", "фэрплээхкюндихэ", "nurse", "сувилагч"), w("aangenaam", "аанхэнаам", "pleased to meet you", "танилцсандаа баяртай байна")],
    examples: [ex("Hoi, ik heet Anu. Ik kom uit Mongolië.", "хой, ик хээт ану. ик ком өйт монголийэ.", "Сайн уу, намайг Ану гэдэг. Би Монголоос ирсэн.")],
    quiz: quiz([
      q("in4", bi("“My name is Bat.”", "«Намайг Бат гэдэг.»"), [bi("Ik heet Bat.", "Ik heet Bat."), bi("Ik ben heet Bat.", "Ik ben heet Bat."), bi("Mijn Bat heet.", "Mijn Bat heet.")], 0),
      q("in5", bi("“I'm a student.”", "«Би оюутан.»"), [bi("Ik ben student.", "Ik ben student."), bi("Ik student.", "Ik student."), bi("Ik heb student.", "Ik heb student.")], 0),
    ]),
  },
);

const thanksNl: Lesson = lesson(
  "dank-je-wel",
  bi("Thank you, please and sorry", "Баярлалаа, гуйя, уучлаарай"),
  bi("Dank je wel, alsjeblieft, sorry, ja and nee.", "Dank je wel, alsjeblieft, sorry, ja, nee."),
  {
    minutes: 11,
    blocks: [
      text(
        null,
        bi(
          "Thank you: Dank je wel (friendly) / Dank u wel (polite), or just Bedankt. Please and “here you are”: Alsjeblieft (friendly) / Alstublieft (polite). You're welcome: Graag gedaan.\n\nSorry and Pardon are used for small mistakes and to get past. Yes is ja, no is nee. “Not” is niet: Ik begrijp het niet (I don't understand it).",
          "Баярлалаа: Dank je wel (дотно) / Dank u wel (хүндэтгэлтэй), эсвэл зүгээр Bedankt. Гуйя, «ав» гэх: Alsjeblieft (дотно) / Alstublieft (хүндэтгэлтэй). Зүгээр ээ: Graag gedaan.\n\nSorry, Pardon-г жижиг алдаа гаргах, зам гаргуулахад хэрэглэнэ. Тийм нь ja, үгүй нь nee. «-гүй» нь niet: Ik begrijp het niet (би ойлгохгүй байна).",
        ),
      ),
    ],
    vocabulary: [w("dank je wel", "данк йэ вэл", "thank you", "баярлалаа"), w("alstublieft", "альстюблийфт", "please (polite)", "гуйя (хүндэтгэлтэй)"), w("graag gedaan", "храах хэдаан", "you're welcome", "зүгээр ээ"), w("sorry", "сорри", "sorry", "уучлаарай"), w("ja / nee", "яа / нээ", "yes / no", "тийм / үгүй"), w("Ik begrijp het niet", "ик бэхрэйп хэт нийт", "I don't understand", "ойлгохгүй байна")],
    quiz: quiz([
      q("tn1", bi("The answer to Dank je wel is…", "Dank je wel-ийн хариу…"), [bi("Graag gedaan", "Graag gedaan"), bi("Doei", "Doei"), bi("Nee", "Nee")], 0),
      q("tn2", bi("nee means…", "nee гэдэг нь…"), [bi("no", "үгүй"), bi("yes", "тийм"), bi("now", "одоо")], 0),
    ]),
  },
);

const numbersNl: Lesson = lesson(
  "numbers-and-time-in-dutch",
  bi("Numbers, prices and time", "Тоо, үнэ, цаг"),
  bi("Een to honderd, euros, and half vier.", "Een-ээс honderd хүртэл, евро, half vier."),
  {
    minutes: 15,
    blocks: [
      {
        type: "letters",
        title: bi("One to twelve", "Нэгээс арван хоёр"),
        items: [
          { letter: "1 een", latin: "ээн" },
          { letter: "2 twee", latin: "твээ" },
          { letter: "3 drie", latin: "дрий" },
          { letter: "4 vier", latin: "фийр" },
          { letter: "5 vijf", latin: "фэйф" },
          { letter: "6 zes", latin: "зэс" },
          { letter: "7 zeven", latin: "зээвэн" },
          { letter: "8 acht", latin: "ахт" },
          { letter: "9 negen", latin: "нээхэн" },
          { letter: "10 tien", latin: "тийн" },
          { letter: "11 elf", latin: "элф" },
          { letter: "12 twaalf", latin: "тваалф" },
        ],
      },
      text(
        null,
        bi(
          "13–19 end in -tien: dertien, veertien. Tens: twintig (20), dertig, veertig, vijftig… honderd (100). Like German, the ones come first: eenentwintig (21, “one-and-twenty”), vijfenveertig (45).\n\nPrices: Hoeveel kost dit? (how much is this?) — Dat kost tien euro.\n\nTime: Hoe laat is het? — Het is drie uur (3:00). Like German, half vier is 3:30 (“half to four”)! Days: maandag, dinsdag, woensdag, donderdag, vrijdag, zaterdag, zondag.",
          "13–19 -tien-ээр төгсөнө: dertien, veertien. Аравтууд: twintig (20), dertig, veertig, vijftig… honderd (100). Герман хэл шиг нэгж түрүүлнэ: eenentwintig (21, «нэг ба хорь»), vijfenveertig (45).\n\nҮнэ: Hoeveel kost dit? (энэ хэд вэ?) — Dat kost tien euro.\n\nЦаг: Hoe laat is het? — Het is drie uur (3:00). Герман хэл шиг half vier нь 3:30 («дөрөв хүрэхэд хагас»)! Гарагууд: maandag (Даваа), dinsdag (Мягмар), woensdag (Лхагва), donderdag (Пүрэв), vrijdag (Баасан), zaterdag (Бямба), zondag (Ням).",
        ),
      ),
    ],
    vocabulary: [w("twintig", "твинтихь", "twenty", "хорь"), w("honderd", "хондэрт", "hundred", "зуу"), w("Hoeveel kost dit?", "хуфээл кост дит?", "how much is this?", "энэ хэд вэ?"), w("Hoe laat is het?", "ху лаат ис хэт?", "what time is it?", "хэдэн цаг болж байна?"), w("vandaag", "фандаах", "today", "өнөөдөр"), w("morgen", "морхэн", "tomorrow", "маргааш")],
    examples: [ex("Hoe laat is het? — Het is half drie.", "ху лаат ис хэт? — хэт ис хальф дрий.", "Хэдэн цаг болж байна? — Хоёр цаг хагас.")],
    quiz: quiz([
      q("nn1", bi("half vier is…", "half vier бол…"), [bi("3:30", "3:30"), bi("4:30", "4:30"), bi("4:15", "4:15")], 0),
      q("nn2", bi("drieëntwintig is…", "drieëntwintig бол…"), [bi("23", "23"), bi("32", "32"), bi("13", "13")], 0),
      q("nn3", bi("zondag is…", "zondag бол…"), [bi("Sunday", "Ням"), bi("Saturday", "Бямба"), bi("Monday", "Даваа")], 0),
    ]),
  },
);

const grammarNl: Lesson = lesson(
  "de-het-and-zijn",
  bi("De, het and “to be”", "De, het ба «байх»"),
  bi("Two words for “the”, zijn and hebben, and the verb in second place.", "«The» гэх хоёр үг, zijn ба hebben, хоёрдугаар байрын үйл үг."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("De and het", "De ба het"),
        bi(
          "Dutch has two words for “the”: de (most words: de man, de vrouw, de tafel) and het (about a quarter of words: het huis, het boek, het kind). In the plural, it's always de. Learn each noun with its article. “A” is always een.",
          "Голланд хэлэнд «the» гэх хоёр үг бий: de (ихэнх үгэнд: de man, de vrouw, de tafel), het (үгсийн дөрөвний нэг орчимд: het huis, het boek, het kind). Олон тоонд үргэлж de. Нэр үг бүрийг артикльтай нь сураарай. «Нэг» гэх нь үргэлж een.",
        ),
      ),
      text(
        bi("Zijn, hebben and word order", "Zijn, hebben ба үгийн дараалал"),
        bi(
          "Zijn (to be): ik ben, jij bent, hij/zij is, wij zijn, jullie zijn, zij zijn. Hebben (to have): ik heb, jij hebt, hij heeft, wij hebben. Regular verbs: werken → ik werk, jij werkt, hij werkt, wij werken.\n\nAs in German, the verb is second in a statement: Ik werk vandaag. Vandaag werk ik. In a yes/no question, it comes first: Werk je vandaag? (with jij/je after the verb, drop the -t).",
          "Zijn (байх): ik ben, jij bent, hij/zij is, wij zijn, jullie zijn, zij zijn. Hebben (-тай байх): ik heb, jij hebt, hij heeft, wij hebben. Энгийн үйл үг: werken → ik werk, jij werkt, hij werkt, wij werken.\n\nГерман хэл шиг хүүрнэх өгүүлбэрт үйл үг хоёрдугаарт: Ik werk vandaag. Vandaag werk ik. Тийм/үгүй асуултад эхэнд: Werk je vandaag? (үйл үгийн араас jij/je ирвэл -t хасагдана).",
        ),
      ),
    ],
    vocabulary: [w("de man", "дэ ман", "the man", "эр хүн"), w("de vrouw", "дэ фрау", "the woman", "эмэгтэй"), w("het huis", "хэт хөйс", "the house", "байшин"), w("het kind", "хэт кинт", "the child", "хүүхэд"), w("ik ben", "ик бэн", "I am", "би … байна"), w("ik heb", "ик хэп", "I have", "надад бий"), w("werken", "вэркэн", "to work", "ажиллах")],
    examples: [ex("Ik heb een broer en een zus.", "ик хэп ээн брур эн ээн зюс.", "Надад нэг ах/дүү, нэг эгч/дүү бий."), ex("Vandaag werk ik niet.", "фандаах вэрк ик нийт.", "Өнөөдөр би ажиллахгүй.")],
    quiz: quiz([
      q("gn1", bi("Which article does huis take?", "huis ямар артикль авдаг вэ?"), [bi("het", "het"), bi("de", "de")], 0),
      q("gn2", bi("Hij ___ twee kinderen.", "Hij ___ twee kinderen."), [bi("heeft", "heeft"), bi("heb", "heb"), bi("hebben", "hebben")], 0),
      q("gn3", bi("“Today I work.”", "«Өнөөдөр би ажиллана.»"), [bi("Vandaag werk ik.", "Vandaag werk ik."), bi("Vandaag ik werk.", "Vandaag ik werk.")], 0),
    ]),
  },
);

const familyNl: Lesson = lesson(
  "family-in-dutch",
  bi("Family", "Гэр бүл"),
  bi("Moeder, vader, broer, zus and mijn.", "Moeder, vader, broer, zus, mijn."),
  {
    minutes: 11,
    blocks: [
      text(
        null,
        bi(
          "Family words: moeder / mama (mother), vader / papa (father), broer (brother), zus (sister), opa (grandfather), oma (grandmother), zoon (son), dochter (daughter). As in English, older and younger aren't separated; say oudere broer (older brother) if needed.\n\nMy is mijn, your is jouw (friendly) or uw (polite), his is zijn, her is haar: mijn moeder, haar vader.",
          "Гэр бүлийн үгс: moeder / mama (ээж), vader / papa (аав), broer (ах, эрэгтэй дүү), zus (эгч, эмэгтэй дүү), opa (өвөө), oma (эмээ), zoon (хүү), dochter (охин). Англи хэл шиг ах, дүүг ялгадаггүй; шаардлагатай бол oudere broer (ах) гэнэ.\n\nМиний нь mijn, чиний нь jouw (дотно), таны нь uw (хүндэтгэлтэй), түүний (эр) нь zijn, түүний (эм) нь haar: mijn moeder, haar vader.",
        ),
      ),
    ],
    vocabulary: [w("moeder", "мудэр", "mother", "ээж"), w("vader", "фаадэр", "father", "аав"), w("broer", "брур", "brother", "ах, эрэгтэй дүү"), w("zus", "зюс", "sister", "эгч, эмэгтэй дүү"), w("oma / opa", "оома / оопа", "grandma / grandpa", "эмээ / өвөө"), w("familie", "фамилий", "family", "гэр бүл")],
    examples: [ex("Mijn moeder is lerares.", "мэйн мудэр ис лээрарэс.", "Миний ээж багш.")],
    quiz: quiz([
      q("fn1", bi("zus means…", "zus гэдэг нь…"), [bi("sister", "эгч, эмэгтэй дүү"), bi("brother", "ах, эрэгтэй дүү"), bi("son", "хүү")], 0),
      q("fn2", bi("“Her father”", "«Түүний (эмэгтэйн) аав»"), [bi("haar vader", "haar vader"), bi("zijn vader", "zijn vader"), bi("mijn vader", "mijn vader")], 0),
    ]),
  },
);

const foodNl: Lesson = lesson(
  "food-and-shopping-in-dutch",
  bi("Food, cafés and shops", "Хоол, кафе, дэлгүүр"),
  bi("Ik wil graag…, de rekening, and pinnen.", "Ik wil graag…, de rekening, pinnen."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "To order: Ik wil graag een koffie (I'd like a coffee) or Mag ik een thee? (may I have a tea?). The bill: Mag ik de rekening? In the Netherlands, almost everyone pays by debit card — the Dutch call it pinnen: Kan ik pinnen? (can I pay by card?). Some shops don't even accept cash.\n\nOften, each person pays for themselves (going Dutch!). Tipping is small: round up or leave about 5–10% for good service.",
          "Захиалахдаа: Ik wil graag een koffie (нэг кофе авъя) эсвэл Mag ik een thee? (нэг цай авч болох уу?). Тооцоо: Mag ik de rekening? Нидерландад бараг бүх хүн дебит картаар төлдөг — голландчууд үүнийг pinnen гэдэг: Kan ik pinnen? (картаар төлж болох уу?). Зарим дэлгүүр бэлэн мөнгө ч авдаггүй.\n\nИхэвчлэн хүн бүр өөрийнхөө төлбөрийг төлдөг. Цайны мөнгө бага: дугуйлах эсвэл сайн үйлчилгээнд 5–10% орчим үлдээнэ.",
        ),
      ),
    ],
    vocabulary: [w("ik wil graag", "ик вил храах", "I'd like", "би … авмаар байна"), w("de rekening", "дэ рээкэнинг", "the bill", "тооцоо"), w("pinnen", "пиннэн", "to pay by card", "картаар төлөх"), w("brood", "броот", "bread", "талх"), w("kaas", "каас", "cheese", "бяслаг"), w("lekker", "лэккэр", "tasty", "амттай"), w("duur", "дюр", "expensive", "үнэтэй")],
    examples: [ex("Ik wil graag een broodje kaas.", "ик вил храах ээн броотьё каас.", "Нэг бяслагтай сэндвич авъя."), ex("Kan ik pinnen?", "кан ик пиннэн?", "Картаар төлж болох уу?")],
    quiz: quiz([
      q("fn3", bi("pinnen means…", "pinnen гэдэг нь…"), [bi("to pay by card", "картаар төлөх"), bi("to cook", "хоол хийх"), bi("to tip", "цайны мөнгө өгөх")], 0),
      q("fn4", bi("“The bill, please?”", "«Тооцоо өгөөч?»"), [bi("Mag ik de rekening?", "Mag ik de rekening?"), bi("Hoe heet je?", "Hoe heet je?"), bi("Waar is de rekening?", "Waar is de rekening?")], 0),
    ]),
  },
);

const dailyNl: Lesson = lesson(
  "bikes-weather-and-daily-life",
  bi("Bikes, weather and daily life", "Дугуй, цаг агаар, өдөр тутам"),
  bi("De fiets, Het regent, and your routine.", "De fiets, Het regent, өдрийн хэвшил."),
  {
    minutes: 11,
    blocks: [
      text(
        null,
        bi(
          "The Netherlands has more bicycles than people. Everyone cycles to work and school: Ik ga met de fiets (I go by bike). Watch out for bike lanes when you walk!\n\nThe weather changes fast: Het regent (it's raining), Het waait (it's windy), Het is koud (it's cold), Het is lekker weer (it's nice weather). Routine: Ik sta om zeven uur op (I get up at seven), Ik werk van negen tot vijf.",
          "Нидерландад хүнээс олон дугуй бий. Бүгд ажил, сургууль руугаа дугуйгаар явдаг: Ik ga met de fiets (би дугуйгаар явна). Явган явахдаа дугуйн замд болгоомжтой байгаарай!\n\nЦаг агаар хурдан өөрчлөгддөг: Het regent (бороо орж байна), Het waait (салхитай), Het is koud (хүйтэн), Het is lekker weer (цаг агаар сайхан). Өдрийн хэвшил: Ik sta om zeven uur op (би долоон цагт босдог), Ik werk van negen tot vijf (би есөөс тав хүртэл ажилладаг).",
        ),
      ),
    ],
    vocabulary: [w("de fiets", "дэ фийтс", "bicycle", "дугуй"), w("het regent", "хэт рээхэнт", "it's raining", "бороо орж байна"), w("het waait", "хэт ваайт", "it's windy", "салхитай"), w("koud", "каут", "cold", "хүйтэн"), w("opstaan", "опстаан", "to get up", "босох"), w("werken", "вэркэн", "to work", "ажиллах")],
    examples: [ex("Ik ga met de fiets naar mijn werk.", "ик ха мэт дэ фийтс наар мэйн вэрк.", "Би ажилдаа дугуйгаар явдаг.")],
    quiz: quiz([
      q("dn1", bi("de fiets is…", "de fiets бол…"), [bi("a bicycle", "дугуй"), bi("a train", "галт тэрэг"), bi("a car", "машин")], 0),
      q("dn2", bi("Het regent means…", "Het regent гэдэг нь…"), [bi("it's raining", "бороо орж байна"), bi("it's windy", "салхитай"), bi("it's warm", "дулаан")], 0),
    ]),
  },
);

const travelNl: Lesson = lesson(
  "directions-and-transport-in-dutch",
  bi("Directions and transport", "Зам, тээвэр"),
  bi("Waar is…?, links, rechts, rechtdoor, and the train.", "Waar is…?, links, rechts, rechtdoor, галт тэрэг."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Where is…? — Waar is…? Pardon, waar is het station? You'll hear: rechtdoor (straight on), links (left), rechts (right), dichtbij (near), ver (far).\n\nThe country is small and the trains are excellent: Amsterdam to Rotterdam takes about 40 minutes. Tap in and out with a bank card or the OV-chipkaart. Schiphol airport is just 15 minutes by train from Amsterdam Centraal.",
          "…хаана байдаг вэ? — Waar is…? Pardon, waar is het station? (уучлаарай, галт тэрэгний буудал хаана байдаг вэ?). Ийм хариулт сонсоно: rechtdoor (чигээрээ), links (зүүн), rechts (баруун), dichtbij (ойрхон), ver (хол).\n\nУлс жижиг, галт тэрэг маш сайн: Амстердамаас Роттердам хүртэл 40 орчим минут. Банкны карт эсвэл OV-chipkaart-аар орох, гарахдаа уншуулна. Схипхол нисэх буудал Амстердамын төв буудлаас галт тэргээр ердөө 15 минут.",
        ),
      ),
    ],
    vocabulary: [w("Waar is…?", "ваар ис…?", "where is…?", "…хаана байдаг вэ?"), w("links", "линкс", "left", "зүүн"), w("rechts", "рэхтс", "right", "баруун"), w("rechtdoor", "рэхтдоор", "straight on", "чигээрээ"), w("het station", "хэт стасьон", "train station", "галт тэрэгний буудал"), w("de trein", "дэ трэйн", "train", "галт тэрэг"), w("het vliegveld", "хэт флийхфэлт", "airport", "нисэх буудал")],
    examples: [ex("Pardon, waar is het station? — Rechtdoor en dan links.", "пардон, ваар ис хэт стасьон? — рэхтдоор эн дан линкс.", "Уучлаарай, галт тэрэгний буудал хаана байдаг вэ? — Чигээрээ яваад зүүн тийш.")],
    quiz: quiz([
      q("tn3", bi("rechtdoor means…", "rechtdoor гэдэг нь…"), [bi("straight on", "чигээрээ"), bi("right", "баруун"), bi("left", "зүүн")], 0),
      q("tn4", bi("de trein is…", "de trein бол…"), [bi("the train", "галт тэрэг"), bi("the bike", "дугуй"), bi("the airport", "нисэх буудал")], 0),
    ]),
  },
);

const reviewNl: Lesson = lesson(
  "dutch-a1-review",
  bi("Course review", "Сургалтын давтлага"),
  bi("Everything from the course in one page.", "Сургалтын бүх зүйлийг нэг хуудсанд."),
  {
    minutes: 13,
    blocks: [
      text(
        bi("The five rules to remember", "Санах ёстой таван дүрэм"),
        bi(
          "1. Sounds: g = throaty х, ij/ei = эй, ui = өй, oe = у, double vowels are long.\n2. Learn nouns with de or het; plurals take de.\n3. The verb comes second in a statement and first in a yes/no question.\n4. Use u with older people and officials, jij with everyone else.\n5. Half vier is 3:30, and 21 is eenentwintig.",
          "1. Авиа: g = хоолойн х, ij/ei = эй, ui = өй, oe = у, давхар эгшиг урт.\n2. Нэр үгийг de эсвэл het-тэй нь сур; олон тоо de авна.\n3. Хүүрнэх өгүүлбэрт үйл үг хоёрдугаарт, тийм/үгүй асуултад эхэнд.\n4. Ахмад хүн, албан тушаалтанд u, бусдад jij.\n5. Half vier нь 3:30, 21 нь eenentwintig.",
        ),
      ),
      note(bi("Next step: the official Dutch exams (Staatsexamen NT2, inburgering) start at A1–A2 and are needed for some visas and residence permits.", "Дараагийн алхам: Нидерландын албан ёсны шалгалтууд (Staatsexamen NT2, inburgering) A1–A2 түвшнээс эхэлдэг бөгөөд зарим виз, оршин суух зөвшөөрөлд шаардагддаг.")),
    ],
  },
);

const assessmentNl: Lesson = lesson(
  "dutch-a1-assessment",
  bi("A1 assessment", "A1 шалгалт"),
  bi("Twelve questions across the whole course. Pass mark 70%.", "Бүх сургалтыг хамарсан арван хоёр асуулт. Тэнцэх оноо 70%."),
  {
    minutes: 20,
    blocks: [text(null, bi("Answer the twelve questions below. You need 70% to pass, and you can try as many times as you like.", "Доорх арван хоёр асуултад хариулна уу. Тэнцэхийн тулд 70% авах шаардлагатай, хэдэн ч удаа оролдож болно."))],
    quiz: {
      title: bi("A1 assessment", "A1 шалгалт"),
      passPercent: 70,
      questions: [
        q("na1", bi("ui in “huis” sounds like…", "“huis” үгийн ui нь…"), [bi("өй", "өй"), bi("уи", "уи"), bi("ай", "ай")], 0),
        q("na2", bi("The polite goodbye is…", "Хүндэтгэлийн баяртай…"), [bi("Tot ziens", "Tot ziens"), bi("Doei", "Doei"), bi("Hoi", "Hoi")], 0),
        q("na3", bi("“I come from Mongolia.”", "«Би Монголоос ирсэн.»"), [bi("Ik kom uit Mongolië.", "Ik kom uit Mongolië."), bi("Ik heet Mongolië.", "Ik heet Mongolië."), bi("Ik ben Mongolië komen.", "Ik ben Mongolië komen.")], 0),
        q("na4", bi("Graag gedaan means…", "Graag gedaan гэдэг нь…"), [bi("you're welcome", "зүгээр ээ"), bi("goodbye", "баяртай"), bi("sorry", "уучлаарай")], 0),
        q("na5", bi("vijfentwintig is…", "vijfentwintig бол…"), [bi("25", "25"), bi("52", "52"), bi("15", "15")], 0),
        q("na6", bi("half acht is…", "half acht бол…"), [bi("7:30", "7:30"), bi("8:30", "8:30"), bi("8:00", "8:00")], 0),
        q("na7", bi("Which article does boek take?", "boek ямар артикль авдаг вэ?"), [bi("het", "het"), bi("de", "de")], 0),
        q("na8", bi("Wij ___ uit Mongolië.", "Wij ___ uit Mongolië."), [bi("zijn", "zijn"), bi("ben", "ben"), bi("is", "is")], 0),
        q("na9", bi("“My sister”", "«Миний эгч»"), [bi("mijn zus", "mijn zus"), bi("mijn broer", "mijn broer"), bi("haar zus", "haar zus")], 0),
        q("na10", bi("To ask to pay by card:", "Картаар төлж болох эсэхийг асуухдаа:"), [bi("Kan ik pinnen?", "Kan ik pinnen?"), bi("Waar is pinnen?", "Waar is pinnen?"), bi("Ik heet pinnen.", "Ik heet pinnen.")], 0),
        q("na11", bi("Het waait means…", "Het waait гэдэг нь…"), [bi("it's windy", "салхитай"), bi("it's raining", "бороо орж байна"), bi("it's hot", "халуун")], 0),
        q("na12", bi("links is…", "links бол…"), [bi("left", "зүүн"), bi("right", "баруун"), bi("straight on", "чигээрээ")], 0),
      ],
    },
  },
);

const modules: Module[] = [
  { slug: "welcome", number: 1, title: bi("Welcome to Dutch", "Голланд хэлэнд тавтай морил"), summary: bi("Why Dutch, and how the course works.", "Яагаад голланд хэл, сургалт хэрхэн явагдах вэ."), lessons: [whyDutch] },
  { slug: "sounds", number: 2, title: bi("Sounds", "Авиа"), summary: bi("Read and pronounce Dutch.", "Голланд үг уншиж, дуудах."), lessons: [soundsNl] },
  { slug: "greetings", number: 3, title: bi("Greetings", "Мэндчилгээ"), summary: bi("Hello, introductions and polite words.", "Мэндчилгээ, танилцах, эелдэг үгс."), lessons: [helloNl, introduceNl, thanksNl] },
  { slug: "numbers-and-time", number: 4, title: bi("Numbers and Time", "Тоо ба цаг"), summary: bi("Numbers, prices and time.", "Тоо, үнэ, цаг."), lessons: [numbersNl] },
  { slug: "grammar-foundations", number: 5, title: bi("Grammar Foundations", "Дүрмийн үндэс"), summary: bi("De, het, zijn, hebben and word order.", "De, het, zijn, hebben, үгийн дараалал."), lessons: [grammarNl] },
  { slug: "people-and-family", number: 6, title: bi("People and Family", "Хүмүүс ба гэр бүл"), summary: bi("Family words.", "Гэр бүлийн үгс."), lessons: [familyNl] },
  { slug: "food-and-shopping", number: 7, title: bi("Food and Shopping", "Хоол ба дэлгүүр"), summary: bi("Cafés, shops and paying by card.", "Кафе, дэлгүүр, картаар төлөх."), lessons: [foodNl] },
  { slug: "daily-life", number: 8, title: bi("Daily Life", "Өдөр тутмын амьдрал"), summary: bi("Bikes, weather and routine.", "Дугуй, цаг агаар, хэвшил."), lessons: [dailyNl] },
  { slug: "travel", number: 9, title: bi("Travel", "Аялал"), summary: bi("Directions and trains.", "Зам ба галт тэрэг."), lessons: [travelNl] },
  { slug: "final-assessment", number: 10, title: bi("Final Assessment", "Төгсөлтийн шалгалт"), summary: bi("Review and the A1 assessment.", "Давтлага ба A1 шалгалт."), lessons: [reviewNl, assessmentNl] },
];

export const dutchA1: Course = {
  slug: "dutch-for-beginners-a1",
  category: "dutch",
  subject: "nl",
  level: "A1",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("Dutch for Beginners — A1", "Голланд хэлний анхан шат — A1"),
  subtitle: bi("Pronounce Dutch, greet people, and get by in the Netherlands.", "Голланд үг дуудаж, мэндэлж, Нидерландад өдөр тутам харилцах."),
  description: bi(
    "A first course in Dutch for Mongolian speakers. The throaty g and the rounded vowels come easily to Mongolians. Learn pronunciation, greetings, numbers and time, de and het, zijn and hebben, and handle family, food, bikes, weather and trains, finishing with an A1 assessment. Every word has a reading guide and you can listen to each one.",
    "Монгол хэлтэй хүмүүст зориулсан голланд хэлний анхан шатны сургалт. Хоолойн g, дугуй эгшгүүд монголчуудад амархан. Дуудлага, мэндчилгээ, тоо, цаг, de ба het, zijn ба hebben-ийг сурч, гэр бүл, хоол, дугуй, цаг агаар, галт тэрэгний тухай харилцаж сураад A1 шалгалтаар төгсөнө. Үг бүр дуудлагын заавартай бөгөөд бүгдийг нь сонсож болно.",
  ),
  image: "/images/dutch/tulips-monet.jpg",
  imageAlt: bi("Tulip fields in Holland, painted by Claude Monet", "Клод Монегийн зурсан Голландын алтанзулын талбай"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Read and pronounce Dutch words", "Голланд үгийг уншиж, дуудах"),
    bi("Greet people with u and jij, and introduce yourself", "u, jij-г зөв хэрэглэн мэндэлж, өөрийгөө танилцуулах"),
    bi("Use de, het, zijn, hebben and Dutch word order", "de, het, zijn, hebben болон голланд үгийн дарааллыг хэрэглэх"),
    bi("Order food, shop and travel in the Netherlands", "Нидерландад хоол захиалах, дэлгүүр хэсэх, аялах"),
  ],
  price: { usd: 39, mnt: 135000 },
  modules,
};
