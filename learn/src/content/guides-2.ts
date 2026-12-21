import type { Guide, GuideBlock } from "./guides";
import type { Bi } from "./types";

/**
 * Second set of guides (2026-12-21). The four Mongolian guides are written for English speakers who want
 * to learn Mongolian, so they exist in English only (no /mn version, no hreflang pair). The French and
 * Spanish guides follow the earlier "how to start" guides: written for Mongolian speakers, in both languages.
 * Latin spellings follow the Mongolian A1 course (kh, ts, ch, sh, j, ö, ü).
 */
const en = (text: string): Bi => ({ en: text, mn: "" });
const b = (e: string, m: string): Bi => ({ en: e, mn: m });
const H = (text: string): GuideBlock => ({ h: en(text) });
const P = (text: string): GuideBlock => ({ p: en(text) });
const L = (...items: string[]): GuideBlock => ({ list: items.map(en) });
const h = (e: string, m: string): GuideBlock => ({ h: b(e, m) });
const p = (e: string, m: string): GuideBlock => ({ p: b(e, m) });
const list = (...items: [string, string][]): GuideBlock => ({ list: items.map(([e, m]) => b(e, m)) });

export const GUIDES_2: Guide[] = [
  {
    slug: "mongolian-alphabet-cyrillic",
    locales: ["en"],
    title: en("The Mongolian Alphabet: How to Read Mongolian Cyrillic"),
    description: en(
      "Mongolian is written in Cyrillic with 35 letters, including Ө and Ү. A letter-by-letter guide to reading it: the false friends, vowels, long vowels and the sounds English doesn't have.",
    ),
    image: "/images/city-view.jpg",
    imageAlt: en("Ulaanbaatar, where every street sign is in Mongolian Cyrillic"),
    courses: ["mongolian-for-beginners-a1", "traditional-script-first-steps"],
    published: "2026-12-21",
    body: [
      P(
        "Modern Mongolian in Mongolia is written in the Cyrillic alphabet, adopted in the 1940s. It has 35 letters: the 33 letters of the Russian alphabet plus two vowels of its own, Ө (ö) and Ү (ü). Spelling follows pronunciation far more closely than English does, so once you know the letters you can read almost any word aloud, even before you know what it means.",
      ),
      H("All 35 letters"),
      P("А Б В Г Д Е Ё Ж З И Й К Л М Н О Ө П Р С Т У Ү Ф Х Ц Ч Ш Щ Ъ Ы Ь Э Ю Я"),
      P(
        "К, Ф and Щ appear almost only in borrowed words such as кофе (coffee) and компьютер (computer), and П is rare in native words too. The letters you will meet constantly are the vowels and the common consonants below.",
      ),
      H("Start with the false friends"),
      P("Several letters look like Latin letters but stand for a different sound. Learn these first and most early mistakes disappear:"),
      L(
        "Р is r (a rolled r): Монгол, гэр",
        "Н is n: нэг (neg, one)",
        "С is s: сайн (sain, good)",
        "В is v, often close to w: ваар (vaar, vase)",
        "У is u, as in 'rule': ус (us, water)",
        "Х is kh, like the ch in Scottish 'loch': хот (khot, city)",
        "Е is ye (yö in some words), not e: ер (yer, ninety)",
      ),
      H("The vowels"),
      P(
        "Mongolian has seven basic vowels: а (a), э (e), и (i), о (o), у (u), ө (ö) and ү (ü). The two o's and two u's are the tricky part. О is an open o, as in British 'hot'; Ө is a closed o, as in German 'so'. У is a relaxed u, as in 'book'; Ү is a tense u, as in 'food'. (The ö and ü in Latin spellings only mark the letter; they are not the German sounds.) The difference matters: ул (ul) is the sole of a shoe, үл (ül) means 'not'.",
      ),
      P(
        "Long vowels are written with a double letter: аа, ээ, оо, уу, өө, үү, and ий or ии for a long i. Length changes meaning: ул (sole) and уул (uul, mountain) are different words. The letters я (ya), ё (yo), ю (yu or yü) and е (ye or yö) combine a y-sound with a vowel.",
      ),
      H("Sounds English doesn't have"),
      L(
        "Х (kh): the rasping sound in 'loch'. Very common: хүн (khün, person), хоол (khool, food).",
        "Л (l): made with air passing along the sides of the tongue, close to the Welsh ll. Never quite the English l: Улаанбаатар (Ulaanbaatar).",
        "Ж (j) and З (dz): ж is like the j in 'jam' and з like the ds in 'kids': жил (jil, year), зам (dzam, road).",
        "Ц (ts) and Ч (ch): цай (tsai, tea), чи (chi, you, informal).",
      ),
      H("Ь, Ъ and Ы"),
      P(
        "The soft sign Ь has no sound of its own; it changes the sound before it, often adding a slight i: морь (mori, horse). The hard sign Ъ is rare and mostly marks a y-sound after a consonant, as in явъя (yavya, let's go). Ы appears in endings after words with back vowels, as in Монголын (Mongolyn, of Mongolia), where front-vowel words take -ийн instead: гэрийн (geriin, of the house).",
      ),
      H("Written vowels you barely hear"),
      P(
        "Stress normally falls on the first syllable, and short vowels in later syllables are often reduced or almost silent. The greeting Сайн байна уу? is spelled 'sain baina uu' but sounds closer to 'sain bain uu'. Read the spelling, then listen to how Mongolians actually say it.",
      ),
      H("A note on Latin spellings"),
      P(
        "There is no single system for writing Mongolian in Latin letters, which is why you will see Genghis and Chinggis, Ulan Bator and Ulaanbaatar. Steppeum Learn uses a simple system: kh, ts, ch, sh, j, ö and ü. Use it as a bridge, not a replacement: real signs, menus and messages in Mongolia are all in Cyrillic.",
      ),
      H("Practise on real words"),
      L(
        "Монгол — Mongol — Mongolia, Mongolian",
        "Улаанбаатар — Ulaanbaatar — the capital ('red hero')",
        "гэр — ger — ger (the felt tent); also 'home'",
        "цай — tsai — tea",
        "сүү — süü — milk",
        "баярлалаа — bayarlalaa — thank you",
        "сайн байна уу — sain baina uu — hello",
      ),
      P(
        "The free first lessons of Mongolian for Beginners (A1) teach the alphabet letter by letter, with a reading guide on every word. Recorded Mongolian audio is not available yet, so listen to Mongolian speakers wherever you can alongside the course.",
      ),
    ],
  },
  {
    slug: "traditional-mongolian-script-vs-cyrillic",
    locales: ["en"],
    title: en("Traditional Mongolian Script vs Cyrillic: What's the Difference?"),
    description: en(
      "Mongolian has two scripts: vertical Mongol bichig, used for some eight centuries, and Cyrillic, used since the 1940s. How they differ, where each is used today and which to learn first.",
    ),
    image: "/images/erdene-zuu-temple.jpg",
    imageAlt: en("Erdene Zuu monastery at Kharkhorin"),
    courses: ["traditional-script-first-steps", "mongolian-for-beginners-a1", "mongolian-history-introduction"],
    published: "2026-12-21",
    sources: [
      { title: "Unicode Standard, Mongolian block (U+1800–U+18AF)", url: "https://www.unicode.org/charts/PDF/U1800.pdf" },
    ],
    body: [
      P(
        "Mongolian is one language with two writing systems. In Mongolia, everyday Mongolian is written in Cyrillic. The traditional Mongolian script, Mongol bichig, is older, written vertically, and still very much alive: it is taught in Mongolia's schools, used in art, calligraphy and official seals, and it is the everyday script of Mongolians in Inner Mongolia, China.",
      ),
      H("Where the traditional script comes from"),
      P(
        "Mongol bichig was adapted from the Old Uyghur script, itself descended from Sogdian and ultimately from Aramaic. Its adoption is traditionally dated to the early 1200s, in the time of Chinggis Khan. It was the script of Mongolian literature, law and Buddhist texts for centuries, and it gave rise to other scripts: the Clear Script (Todo bichig) created for the Oirats in 1648, and the Manchu script.",
      ),
      H("How it is written"),
      L(
        "Vertically, from top to bottom, with the columns running from left to right.",
        "Letters inside a word are joined along a central stem, like beads on a string.",
        "Most letters change shape depending on whether they come at the beginning, middle or end of a word.",
        "Some sounds share one shape in certain positions: o and u, ö and ü, and in places t and d. Readers tell them apart from the word as a whole.",
      ),
      H("Spelling: old words, modern speech"),
      P(
        "Cyrillic spelling follows modern pronunciation. Traditional spelling keeps an older form of the language, so the same word can look quite different in the two scripts. Mongol in Cyrillic is Монгол, but its traditional spelling is read mongγol; Ulaanbaatar is Улаанбаатар in Cyrillic and Ulaγanbaγatur in the traditional script. Learning the script therefore means learning a second spelling for words you may already know.",
      ),
      H("Why Mongolia uses Cyrillic"),
      P(
        "Under strong Soviet influence, the Mongolian People's Republic replaced the traditional script with Cyrillic in the 1940s. After the democratic revolution of 1990, interest in the traditional script returned: it is taught in schools again, appears on signs, banknotes and official documents, and Mongolian law now gives it an official role alongside Cyrillic. In Inner Mongolia the change to Cyrillic never happened, and the traditional script stayed in daily use.",
      ),
      H("On screens"),
      P(
        "The traditional script has its own Unicode block, so it can be typed and displayed on modern devices, although vertical layout is still handled unevenly by apps and browsers. Cyrillic Mongolian works everywhere.",
      ),
      H("Which should you learn first?"),
      L(
        "To speak, read and use Mongolian in Mongolia: start with Cyrillic. Everything you see and type there uses it, and it takes about a week to learn.",
        "For culture, calligraphy, history or heritage: add the traditional script once you can read Cyrillic, so you already know the words you are spelling.",
        "For Inner Mongolia or classical texts: the traditional script is essential.",
      ),
      P(
        "Traditional Script: First Steps is a short course that explains how the script works and lets you write your own name in it. Mongolian for Beginners (A1) teaches Cyrillic from the first lesson.",
      ),
    ],
  },
  {
    slug: "mongolian-phrases-for-travellers",
    locales: ["en"],
    title: en("Essential Mongolian Phrases for Travellers, with Pronunciation"),
    description: en(
      "Greetings, thank you, prices, food, directions, ger etiquette and emergencies: the Mongolian phrases travellers really use, in Cyrillic with an easy reading guide.",
    ),
    image: "/images/ger-terelj.jpg",
    imageAlt: en("A ger in Terelj National Park"),
    courses: ["mongolian-for-beginners-a1", "life-in-the-ger", "mongolian-elementary-a2"],
    published: "2026-12-21",
    body: [
      P(
        "English is spoken in parts of Ulaanbaatar, but outside the capital a few Mongolian words make a real difference, and Mongolians warmly appreciate the effort. Each phrase below is in Cyrillic, with a reading guide (kh as in 'loch'; ö and ü stand for the Mongolian letters ө and ү) and its meaning.",
      ),
      H("Greetings and goodbyes"),
      L(
        "Сайн байна уу? — Sain baina uu? — Hello (polite, to one person)",
        "Сайн байцгаана уу? — Sain baitsgaana uu? — Hello (to a group)",
        "Сайн уу? — Sain uu? — Hi (casual)",
        "Сайн, сайн байна уу? — Sain, sain baina uu? — Fine, and you? (the usual reply)",
        "Сонин сайхан юу байна? — Sonin saikhan yu baina? — What's new? (a common follow-up)",
        "Тайван сайхан байна. — Taivan saikhan baina. — All is well.",
        "Баяртай. — Bayartai. — Goodbye.",
        "Сайн яваарай. — Sain yavaarai. — Have a good journey (to someone leaving).",
        "Сайхан амраарай. — Saikhan amraarai. — Rest well / good night.",
      ),
      H("Basics"),
      L(
        "Баярлалаа. — Bayarlalaa. — Thank you.",
        "Зүгээр. — Zügeer. — That's fine / no problem.",
        "Уучлаарай. — Uuchlaarai. — Sorry / excuse me.",
        "Тийм. — Tiim. — Yes.",
        "Үгүй. — Ügüi. — No.",
        "Болно. — Bolno. — OK, that's possible.",
        "Болохгүй. — Bolokhgüi. — Not allowed / not possible.",
      ),
      H("Introducing yourself"),
      L(
        "Таны нэр хэн бэ? — Tany ner khen be? — What is your name?",
        "Миний нэр Анна. — Minii ner Anna. — My name is Anna.",
        "Би Англиас ирсэн. — Bi Angliaas irsen. — I'm from England.",
        "Танилцсандаа баяртай байна. — Taniltssandaa bayartai baina. — Nice to meet you.",
      ),
      H("When you don't understand"),
      L(
        "Би ойлгохгүй байна. — Bi oilgokhgüi baina. — I don't understand.",
        "Та англиар ярьдаг уу? — Ta angliar yaridag uu? — Do you speak English?",
        "Арай удаан ярина уу? — Arai udaan yarina uu? — Could you speak a little slower?",
        "Энэ юу вэ? — Ene yu ve? — What is this?",
      ),
      H("Shopping and money"),
      L(
        "Энэ хэд вэ? — Ene khed ve? — How much is this?",
        "Хэтэрхий үнэтэй байна. — Khetrkhii ünetei baina. — That's too expensive.",
        "Картаар төлж болох уу? — Kartaar tölj bolokh uu? — Can I pay by card?",
        "Би үүнийг авъя. — Bi üüniig avya. — I'll take this.",
      ),
      P("Prices are in tögrög (төгрөг, written ₮). Мянга (myanga) is a thousand: мянган төгрөг is 1,000₮."),
      H("Food and drink"),
      L(
        "Цэс өгөөч. — Tses ögööch. — The menu, please.",
        "ус — us — water",
        "сүүтэй цай — süütei tsai — milk tea (salty, the everyday Mongolian drink)",
        "Би мах иддэггүй. — Bi makh iddeggüi. — I don't eat meat.",
        "Амттай байна! — Amttai baina! — It's delicious!",
        "Тооцоо бодож өгөөч. — Tootsoo bodoj ögööch. — The bill, please.",
      ),
      H("Getting around"),
      L(
        "… хаана байна вэ? — … khaana baina ve? — Where is …?",
        "Жорлон хаана байна вэ? — Jorlon khaana baina ve? — Where is the toilet?",
        "автобусны буудал — avtobusny buudal — bus stop",
        "зүүн тийш / баруун тийш / чигээрээ — züün tiish / baruun tiish / chigeeree — left / right / straight on",
        "Энд зогсоорой. — End zogsooroi. — Stop here, please.",
      ),
      H("Visiting a ger"),
      L(
        "Нохой хорио! — Nokhoi khorio! — Hold the dog! (called out as you approach a ger in the countryside)",
        "Тавтай морилно уу. — Tavtai morilno uu. — Welcome. (what your hosts may say)",
        "Сайхан хооллоорой. — Saikhan khoollooroi. — Enjoy your meal.",
      ),
      P(
        "A few customs matter as much as words: accept tea, food and gifts with your right hand (the left can support your right arm), don't step on the threshold of the door, and move clockwise inside the ger.",
      ),
      H("Numbers"),
      P("1 нэг (neg), 2 хоёр (khoyor), 3 гурав (gurav), 4 дөрөв (döröv), 5 тав (tav), 6 зургаа (zurgaa), 7 долоо (doloo), 8 найм (naim), 9 ес (yes), 10 арав (arav), 100 зуу (zuu), 1,000 мянга (myanga)."),
      H("Emergencies"),
      L(
        "Туслаарай! — Tuslaarai! — Help!",
        "Эмч дуудаарай. — Emch duudaarai. — Call a doctor.",
        "Эмнэлэг хаана байна вэ? — Emneleg khaana baina ve? — Where is the hospital?",
      ),
      P(
        "Mongolian for Beginners (A1) builds these phrases into real conversations: greetings, shopping, food, transport and travel, with a reading guide on every word. Its first lessons are free.",
      ),
    ],
  },
  {
    slug: "how-long-to-learn-mongolian",
    locales: ["en"],
    title: en("How Long Does It Take to Learn Mongolian? A Realistic Guide"),
    description: en(
      "What makes Mongolian hard or easy for English speakers, what official estimates say, and realistic milestones from reading Cyrillic in a week to holding a real conversation.",
    ),
    image: "/images/riders-steppe.jpg",
    imageAlt: en("Riders crossing the Mongolian steppe"),
    courses: ["mongolian-for-beginners-a1", "mongolian-elementary-a2", "mongolian-intermediate-b1"],
    published: "2026-12-21",
    sources: [
      { title: "US Department of State, Foreign Language Training (archived January 2021)", url: "https://webarchive.library.unt.edu/web/20210105072258/https://www.state.gov/foreign-language-training" },
    ],
    body: [
      P(
        "The honest answer: reading Mongolian takes days, getting by takes weeks to months, and real fluency takes years, as with any language far from English. What matters is choosing a goal and knowing what each step costs.",
      ),
      H("What official estimates say"),
      P(
        "The US Foreign Service Institute, which trains diplomats in full-time classes, groups languages by how long English speakers need to reach professional working proficiency. Its published list has placed Mongolian in its 36-week (about 900 classroom hours) group, and older versions placed it in the 44-week (about 1,100 hours) group. That is full-time study with teachers, plus homework, to reach a professional level: a ceiling, not the time you need for travel or everyday conversation.",
      ),
      H("What makes Mongolian harder for English speakers"),
      L(
        "Vocabulary: almost nothing is shared with English or other European languages, apart from modern loanwords.",
        "Sounds: kh (х), the Mongolian l (л) and the vowels ө and ү take practice.",
        "Vowel harmony and cases: endings change to match a word's vowels, and nouns take seven or eight case endings, depending on how they are counted.",
        "Word order: the verb comes last, so you wait for it.",
        "Fewer resources than for big world languages, and little Mongolian media made for learners.",
      ),
      H("What makes it easier"),
      L(
        "Cyrillic spelling is mostly phonetic: once you know the letters, you can read aloud.",
        "No grammatical gender and no articles (no 'a' or 'the').",
        "Verbs don't change for person: 'I go', 'you go' and 'they go' use the same form.",
        "The grammar is regular: endings are added one after another in a predictable order.",
      ),
      H("Realistic milestones"),
      L(
        "About a week: read Cyrillic and sound out signs, menus and names.",
        "Two to four weeks of daily practice: greetings, thank you, numbers, prices and the basic travel phrases.",
        "A few months of steady study: A1, introducing yourself, shopping, ordering food and simple questions.",
        "Around a year or more: A2–B1, everyday conversations about your life, plans and past, if you also practise speaking.",
        "Several years, usually with time in Mongolia: B2 and beyond, following the news, films and fast conversation.",
      ),
      H("How to go faster"),
      L(
        "Study a little every day: 20–30 minutes daily beats one long session a week.",
        "Learn words in phrases, with their endings, not as single dictionary words.",
        "Speak early: Mongolian friends, tutors, language exchanges or a trip to Mongolia.",
        "Listen a lot. Steppeum Learn courses do not have recorded Mongolian audio yet, so combine them with Mongolian speakers, music, podcasts and video.",
      ),
      P(
        "On Steppeum Learn, Mongolian for Beginners (A1) has 26 lessons, about six hours of reading time; plan several times that for review and practice. Levels A2 to C2 have 50 lessons each.",
      ),
    ],
  },
  {
    slug: "how-to-start-learning-french",
    title: b("How to start learning French: a plan for Mongolian speakers", "Франц хэлийг хэрхэн эхэлж сурах вэ: Монгол хүнд зориулсан төлөвлөгөө"),
    description: b(
      "Some French vowels are sounds Mongolians already write as ү and ө, and tu and vous work like чи and та. Pronunciation, être and avoir, and a first-month plan.",
      "Франц хэлний зарим эгшгийг монголчууд ү, ө гэж бичдэг, tu ба vous нь чи, та-тай адил. Дуудлага, être ба avoir, эхний сарын төлөвлөгөө.",
    ),
    image: "/images/french/seine-eiffel.jpg",
    imageAlt: b("The Seine and the Eiffel Tower in Paris", "Парис дахь Сена мөрөн ба Эйфелийн цамхаг"),
    courses: ["french-for-beginners-a1", "french-culture-and-customs", "french-history-introduction"],
    published: "2026-12-21",
    body: [
      p(
        "French is spoken in France, Belgium, Switzerland, Canada and many countries in Africa, and it is one of the working languages of the United Nations. For a Mongolian speaker it has a pleasant surprise: some of its hardest sounds for English speakers are sounds you already make.",
        "Франц хэлээр Франц, Бельги, Швейцарь, Канад болон Африкийн олон оронд ярьдаг, мөн НҮБ-ын ажлын хэлний нэг. Монгол хүнд таатай зүйл бий: англи хэлтэй хүнд хамгийн хэцүү авиануудын зарим нь таны аль хэдийн хэлдэг авиа.",
      ),
      h("1. Use the sounds you already have", "1. Мэддэг авиагаа ашигла"),
      p(
        "The French u in tu (you) and eu in deux (two) are the sounds Mongolians usually write as ү and ө, and they feel familiar to many Mongolian speakers. English speakers often struggle with them for years. What is new are the nasal vowels in words like bon, vin and blanc, and the throaty French r.",
        "Франц tu (чи) гэдэг үгийн u, deux (хоёр) гэдгийн eu-г монголчууд ихэвчлэн ү, ө гэж бичдэг бөгөөд олон монгол хүнд танил санагддаг. Англи хэлтэй хүмүүс эдгээрт олон жил зовдог. Шинэ зүйл нь bon, vin, blanc гэх мэт үгийн хамрын эгшиг, мөн хоолойн франц r.",
      ),
      h("2. Don't read every letter", "2. Үсэг бүрийг уншдаггүй"),
      p(
        "French spelling keeps many letters that are not pronounced, especially at the end of words: in petit the final t is silent, and in ils parlent (they speak) the -ent is silent. Learn words by listening first, then look at the spelling.",
        "Франц үгэнд, ялангуяа төгсгөлд нь, дуудагддаггүй үсэг олон байдаг: petit гэдгийн сүүлийн t, ils parlent (тэд ярьдаг) гэдгийн -ent дуудагдахгүй. Эхлээд сонсож, дараа нь бичлэгийг нь хар.",
      ),
      h("3. Tu and vous are like чи and та", "3. Tu ба vous нь чи, та хоёртой адил"),
      p(
        "French has an informal tu and a polite vous, just as Mongolian has чи and та. Use vous with people you don't know, older people and at work; use tu with friends and children. This is one rule you won't need to explain to yourself.",
        "Франц хэлэнд дотно tu, хүндэтгэлийн vous байдаг нь монгол чи, та-тай яг адил. Танихгүй хүн, ахмад хүн, ажил дээр vous, найз нөхөд, хүүхдэд tu хэрэглэ. Энэ дүрмийг танд тайлбарлах шаардлагагүй.",
      ),
      h("4. What is really new: gender and verb endings", "4. Үнэхээр шинэ зүйл: хүйс ба үйл үгийн хувирал"),
      p(
        "Every French noun is masculine or feminine (le livre, la table), and verbs change for each person: je suis, tu es, il est. Mongolian has neither. Learn each noun with its article, and learn être (to be) and avoir (to have) early, because they are everywhere. Word order is like English: subject, verb, object.",
        "Франц нэр үг бүр эр эсвэл эм хүйстэй (le livre, la table), үйл үг хүн бүрээр хувирдаг: je suis, tu es, il est. Монгол хэлэнд аль нь ч байхгүй. Нэр үг бүрийг тийн үгтэй нь цээжил, être (байх), avoir (эзэмших)-ийг эртхэн сур, учир нь хаа сайгүй тааралдана. Үгийн дараалал англи хэлтэй адил: эзэн, үйл үг, тусагдахуун.",
      ),
      h("5. A simple plan for your first month", "5. Эхний сарын энгийн төлөвлөгөө"),
      list(
        ["Week 1: the alphabet, the sounds and the silent letters.", "1-р долоо хоног: цагаан толгой, авиа, дуудагдахгүй үсэг."],
        ["Week 2: greetings with tu and vous, numbers, dates and time.", "2-р долоо хоног: tu, vous-тэй мэндчилгээ, тоо, огноо, цаг."],
        ["Week 3: être, avoir and present-tense -er verbs; gender and articles.", "3-р долоо хоног: être, avoir, -er үйл үгийн одоо цаг; хүйс ба тийн үг."],
        ["Week 4: the café, the market and simple questions; review everything.", "4-р долоо хоног: кафе, зах, энгийн асуулт; бүгдийг давтах."],
      ),
      p(
        "French for Beginners (A1) on Steppeum Learn is written for Mongolian speakers, with explanations in Mongolian and English, a reading guide on every word, and a Listen button that uses your device's French voice. The first lessons are free.",
        "Steppeum Learn-ийн \"Франц хэлний анхан шат (A1)\" монгол хэлтэй хүнд зориулсан, тайлбар нь монгол, англи хэлээр, үг бүр дуудлагын заавартай, төхөөрөмжийн франц дуу хоолойгоор уншдаг \"Сонсох\" товчтой. Эхний хичээлүүд үнэгүй.",
      ),
    ],
  },
  {
    slug: "how-to-start-learning-spanish",
    title: b("How to start learning Spanish: a plan for Mongolian speakers", "Испани хэлийг хэрхэн эхэлж сурах вэ: Монгол хүнд зориулсан төлөвлөгөө"),
    description: b(
      "Spanish is written as it sounds, and its rolled r and j sound already exist in Mongolian. A clear start: pronunciation, ser and estar, and a first-month plan.",
      "Испани хэлийг дуудлагаараа бичдэг, өнхрүүлсэн r, j авиа монгол хэлэнд бий. Дуудлага, ser ба estar, эхний сарын төлөвлөгөө.",
    ),
    image: "/images/spanish/plaza-de-espana.jpg",
    imageAlt: b("Plaza de España in Seville", "Севилья дахь Испанийн талбай"),
    courses: ["spanish-for-beginners-a1", "spanish-culture-and-customs", "spanish-history-introduction"],
    published: "2026-12-21",
    body: [
      p(
        "Spanish has about half a billion native speakers and is the official language of around twenty countries, in Spain and most of Latin America. It is one of the most practical languages to learn, and for a Mongolian speaker its sounds are friendly.",
        "Испани хэлээр хагас тэрбум орчим хүн төрөлх хэлээрээ ярьдаг бөгөөд Испани болон Латин Америкийн ихэнх орон буюу хорь орчим улсын албан ёсны хэл. Сурахад хамгийн ашигтай хэлний нэг бөгөөд монгол хүнд дуудлага нь ойр.",
      ),
      h("1. Spelling you can trust", "1. Найдаж болох бичлэг"),
      p(
        "Spanish is written almost exactly as it is pronounced. It has five clear vowels, a, e, i, o, u, close to Mongolian а, э, и, о, у, and they never change. Once you know the rules you can read any word aloud. A written accent (á, é, í, ó, ú) shows which syllable is stressed.",
        "Испани хэлийг дуудлагатай нь бараг яг адил бичдэг. Монгол а, э, и, о, у-тай ойролцоо a, e, i, o, u гэсэн тод таван эгшигтэй бөгөөд эдгээр нь өөрчлөгддөггүй. Дүрмээ мэдвэл ямар ч үгийг чангаар уншиж чадна. Өргөлтийн тэмдэг (á, é, í, ó, ú) аль үе дээр өргөлт буухыг заана.",
      ),
      h("2. Sounds you already know", "2. Таны мэддэг авиа"),
      p(
        "The Spanish rr in perro (dog) is a rolled r, like Mongolian р. The Spanish j in jamón and the g in gente sound like Mongolian х. English speakers find these hard; you don't need to learn them. Watch out for ñ (as in España, like нь) and for h, which is always silent.",
        "Perro (нохой) гэдгийн rr нь монгол р шиг өнхрүүлсэн авиа. Jamón гэдгийн j, gente гэдгийн g нь монгол х-тэй адил. Англи хэлтэй хүнд эдгээр хэцүү байдаг бол танд сурах шаардлагагүй. Харин ñ (España гэх мэт, \"нь\" шиг), үргэлж дуудагддаггүй h-д анхаар.",
      ),
      h("3. What is really new: gender, verb endings, ser and estar", "3. Үнэхээр шинэ зүйл: хүйс, үйл үгийн хувирал, ser ба estar"),
      p(
        "Spanish nouns are masculine or feminine (el libro, la casa), and verbs change for each person: hablo, hablas, habla. Spanish also has two verbs for 'to be': ser for what something is (Soy mongol, I am Mongolian) and estar for where it is or how it is right now (Estoy en Madrid, Estoy cansado). Learn both from the start.",
        "Испани нэр үг эр эсвэл эм хүйстэй (el libro, la casa), үйл үг хүн бүрээр хувирдаг: hablo, hablas, habla. Мөн \"байх\" гэсэн хоёр үйл үгтэй: ser нь юу болохыг (Soy mongol, Би монгол хүн), estar нь хаана байгаа, яг одоо ямар байгааг (Estoy en Madrid, Estoy cansado) илэрхийлнэ. Хоёуланг нь эхнээс нь сур.",
      ),
      h("4. Tú and usted", "4. Tú ба usted"),
      p(
        "Like чи and та, Spanish has an informal tú and a polite usted. In Spain tú is used widely, even with strangers of your age; in many Latin American countries usted is more common. When unsure, start with usted.",
        "Чи, та-тай адил испани хэлэнд дотно tú, хүндэтгэлийн usted байдаг. Испанид tú-г өргөн хэрэглэж, үе тэнгийн танихгүй хүнд ч хэлдэг бол Латин Америкийн олон оронд usted илүү түгээмэл. Эргэлзвэл usted-ээс эхэл.",
      ),
      h("5. A simple plan for your first month", "5. Эхний сарын энгийн төлөвлөгөө"),
      list(
        ["Week 1: the alphabet and pronunciation; read everything aloud.", "1-р долоо хоног: цагаан толгой, дуудлага; бүгдийг чангаар унш."],
        ["Week 2: greetings, introducing yourself, numbers.", "2-р долоо хоног: мэндчилгээ, өөрийгөө танилцуулах, тоо."],
        ["Week 3: ser and estar, gender and articles, present-tense verbs.", "3-р долоо хоног: ser ба estar, хүйс ба тийн үг, одоо цагийн үйл үг."],
        ["Week 4: food, shopping, directions; review everything.", "4-р долоо хоног: хоол, дэлгүүр, зам; бүгдийг давтах."],
      ),
      p(
        "Spanish for Beginners (A1) on Steppeum Learn is written for Mongolian speakers, with explanations in Mongolian and English, a reading guide on every word, and a Listen button that uses your device's Spanish voice. The first lessons are free.",
        "Steppeum Learn-ийн \"Испани хэлний анхан шат (A1)\" монгол хэлтэй хүнд зориулсан, тайлбар нь монгол, англи хэлээр, үг бүр дуудлагын заавартай, төхөөрөмжийн испани дуу хоолойгоор уншдаг \"Сонсох\" товчтой. Эхний хичээлүүд үнэгүй.",
      ),
    ],
  },
];
