import type { Course } from "../types";
import { bi } from "./build";
import { FL, mod, N, T, varyAnswers } from "./french-common";

/*
 * French for Beginners — A1. Written for Mongolian speakers starting from zero, with explanations in English
 * and Mongolian. DRAFT CONTENT, not yet reviewed by a qualified French teacher. Standard French of France is
 * the model; Belgian, Swiss, Canadian and African differences are noted where they matter. "Listen" uses the
 * device's French voice.
 */

/* ───────────── 1. Welcome ───────────── */

const whyFrench = FL(
  "why-learn-french",
  ["Why learn French?", "Яагаад франц хэл сурах вэ?"],
  ["A language of five continents, of diplomacy, art and cooking.", "Таван тивийн хэл, дипломат ёс, урлаг, хоол зүйн хэл."],
  8,
  [
    T(
      "French in the world",
      "Дэлхий дээрх франц хэл",
      "French (le français) is spoken by about 320 million people on five continents. It is the official language of France and one of the official languages of Belgium, Switzerland, Luxembourg, Canada (with Quebec as its French-speaking heart) and more than twenty African countries, from Senegal to the Democratic Republic of the Congo. It is a working language of the United Nations, the European Union, the International Olympic Committee and the Red Cross.\n\nFrance is the most visited country in the world, and French is the language of a huge part of the world's art, cooking, fashion and philosophy. Many English words come from French: restaurant, menu, ballet, garage.",
      "Франц хэлээр (le français) таван тивд 320 орчим сая хүн ярьдаг. Франц улсын албан ёсны хэл, мөн Бельги, Швейцарь, Люксембург, Канад (франц хэлтэй зүрх нь Квебек), Сенегалаас Бүгд Найрамдах Ардчилсан Конго хүртэлх Африкийн хорь гаруй орны албан ёсны хэлний нэг. НҮБ, Европын Холбоо, Олон улсын олимпийн хороо, Улаан загалмайн ажлын хэл.\n\нФранц бол дэлхийд хамгийн их жуулчин очдог орон бөгөөд дэлхийн урлаг, хоол, загвар, гүн ухааны асар их хэсэг франц хэлээр бүтсэн. Монгол хэлэнд орос хэлээр дамжин орсон олон үг франц гаралтай: ресторан, меню, балет, гараж, пальто, бульвар.",
    ),
    T(
      "How this course works",
      "Энэ сургалт хэрхэн явагдах вэ",
      "Every lesson has an explanation, key words with a reading guide in Mongolian letters, example sentences you can listen to, and a short quiz. The reading guide is only a help: listen to the French voice and copy it. The model is the standard French of France.",
      "Хичээл бүр тайлбар, монгол үсгээр бичсэн дуудлагын заавартай гол үгс, сонсож болох жишээ өгүүлбэр, богино сорилтой. Дуудлагын заавар бол зөвхөн туслах хэрэгсэл: франц дуу хоолойг сонсоод дууриагаарай. Францын стандарт франц хэлийг үлгэр болгоно.",
    ),
  ],
  [
    ["le français", "лө франсэ", "French (language)", "франц хэл"],
    ["la France", "ла франс", "France", "Франц улс"],
    ["la Mongolie", "ла монголи", "Mongolia", "Монгол Улс"],
    ["apprendre", "апрандр", "to learn", "сурах"],
    ["parler", "парлэ", "to speak", "ярих"],
  ],
  [
    ["J'apprends le français.", "жапран лө франсэ", "I am learning French.", "Би франц хэл сурч байна."],
    ["Je viens de Mongolie.", "жө вьен дө монголи", "I come from Mongolia.", "Би Монголоос ирсэн."],
  ],
  [
    ["About how many people speak French?", "Франц хэлээр ойролцоогоор хэдэн хүн ярьдаг вэ?", [["about 320 million", "320 орчим сая"], ["about 3 million", "3 орчим сая"], ["about 2 billion", "2 орчим тэрбум"]], 0],
    ["French is an official language of France and…", "Франц хэл Франц болон… албан ёсны хэл", [["Belgium, Switzerland and Canada", "Бельги, Швейцарь, Канадын"], ["only France", "зөвхөн Францын"], ["Brazil and Mexico", "Бразил, Мексикийн"]], 0],
    ["“le français” means…", "“le français” гэдэг нь…", [["the French language", "франц хэл"], ["France", "Франц улс"], ["a French man", "франц эр хүн"]], 0],
  ],
  true,
);

/* ───────────── 2. Sounds ───────────── */

const alphabetFr = FL(
  "french-alphabet-and-sounds",
  ["The alphabet and the sounds of French", "Цагаан толгой ба франц хэлний авиа"],
  ["Letters, accents, silent endings and the vowels Mongolian already has.", "Үсэг, өргөлтийн тэмдэг, дуудагддаггүй төгсгөл, монгол хэлэнд байдаг эгшгүүд."],
  14,
  [
    T(
      "Letters and accents",
      "Үсэг ба тэмдэг",
      "French uses the same 26 Latin letters as English, plus accents that change the sound or tell words apart:\n• é (accent aigu) = a closed э: café, été.\n• è, ê = an open э: père, fête.\n• à, ù only separate words: à (to) / a (has), où (where) / ou (or).\n• ç (cédille) = с before a, o, u: ça, garçon.\n• ë, ï (tréma) = say the vowel separately: Noël.\n\nSpelling the alphabet: a (а), b (бэ), c (сэ), d (дэ), e (ө), f (эф), g (жэ), h (аш), i (и), j (жи), k (ка), l (эль), m (эм), n (эн), o (о), p (пэ), q (кү), r (эр), s (эс), t (тэ), u (ү), v (вэ), w (дубль вэ), x (икс), y (игрэк), z (зэд).",
      "Франц хэл англитай ижил 26 латин үсэг, мөн авиаг өөрчилдөг эсвэл үгийг ялгадаг тэмдгүүдтэй:\n• é (accent aigu) = битүү э: café, été.\n• è, ê = нээлттэй э: père, fête.\n• à, ù нь зөвхөн үгийг ялгана: à (руу) / a (байна, бий), où (хаана) / ou (эсвэл).\n• ç (cédille) = a, o, u-ийн өмнө с: ça, garçon.\n• ë, ï (tréma) = эгшгийг тусад нь дуудна: Noël.\n\нЦагаан толгойг үсэглэх нь: a (а), b (бэ), c (сэ), d (дэ), e (ө), f (эф), g (жэ), h (аш), i (и), j (жи), k (ка), l (эль), m (эм), n (эн), o (о), p (пэ), q (кү), r (эр), s (эс), t (тэ), u (ү), v (вэ), w (дубль вэ), x (икс), y (игрэк), z (зэд).",
    ),
    T(
      "Sounds a Mongolian speaker already has",
      "Монгол хүнд аль хэдийн байдаг авиа",
      "Good news: French has the rounded vowels that English speakers find hard, and Mongolian has them too.\n• u (tu, rue) is close to Mongolian ү, said with the tongue forward: tu = тү.\n• eu, œu (deux, sœur) are close to Mongolian ө: deux = дө.\n• ou (vous, rouge) is у: vous = ву.\n• oi (moi, trois) is уа: moi = муа.\n• ch is ш, j is ж, gn is нь: champagne = шампань.\n\nTwo new things:\n• Nasal vowels: an/en (ан), on (он), in/ain/un (эн) are said through the nose, and the n itself is not pronounced: bon (он), pain (пэн), enfant (анфан).\n• The French r is made at the back of the throat, like a soft гх, not rolled like Mongolian р.",
      "Сайн мэдээ: англи хэлтэй хүнд хэцүү санагддаг дугуйрсан эгшиг франц хэлэнд бий, монгол хэлэнд ч бий.\n• u (tu, rue) нь монгол ү-д ойр, хэлээ урагш гаргаж дуудна: tu = тү.\n• eu, œu (deux, sœur) нь монгол ө-д ойр: deux = дө.\n• ou (vous, rouge) нь у: vous = ву.\n• oi (moi, trois) нь уа: moi = муа.\n• ch нь ш, j нь ж, gn нь нь: champagne = шампань.\n\нХоёр шинэ зүйл:\n• Хамрын эгшиг: an/en (ан), on (он), in/ain/un (эн)-ийг хамраар дуудаж, н-ийг өөрийг нь дуудахгүй: bon (бон), pain (пэн), enfant (анфан).\n• Франц r-ийг хоолойн гүнд, зөөлөн гх шиг гаргана, монгол р шиг доргиулахгүй.",
    ),
    T(
      "Silent endings and liaison",
      "Дуудагддаггүй төгсгөл ба холбоо",
      "Most final consonants are silent: petit (пөти), grand (гран), vous (ву), Paris (пари). Final -e is silent too: table (табль). The letter h is never pronounced: hôtel (отэль).\nExceptions: final c, r, f, l are often heard (remember the English word CaReFuL): avec, bonjour, neuf, sel.\n\nLiaison: a silent final consonant is pronounced when the next word starts with a vowel: vous avez (ву завэ), les amis (лэ зами). Stress is light and always on the last syllable of a group.",
      "Ихэнх эцсийн гийгүүлэгч дуудагдахгүй: petit (пөти), grand (гран), vous (ву), Paris (пари). Эцсийн -e мөн дуудагдахгүй: table (табль). h үсгийг хэзээ ч дуудахгүй: hôtel (отэль).\нОнцгой тохиолдол: эцсийн c, r, f, l ихэвчлэн сонсогдоно (англи CaReFuL гэдэг үгээр санаарай): avec, bonjour, neuf, sel.\n\нХолбоо (liaison): дараагийн үг эгшгээр эхэлбэл дуудагддаггүй эцсийн гийгүүлэгчийг дуудна: vous avez (ву завэ), les amis (лэ зами). Өргөлт сул бөгөөд үргэлж хэллэгийн сүүлийн үе дээр буудаг.",
    ),
    N(
      "In the reading guide, ан, он, эн at the end of a syllable mean a nasal vowel: do not say the н.",
      "Дуудлагын зааварт үеийн төгсгөлд бичсэн ан, он, эн нь хамрын эгшиг гэсэн үг: н-ийг дуудахгүй.",
    ),
  ],
  [
    ["bonjour", "бонжур", "hello, good morning", "сайн байна уу"],
    ["merci", "мэрси", "thank you", "баярлалаа"],
    ["deux", "дө", "two", "хоёр"],
    ["la rue", "ла рү", "street", "гудамж"],
    ["le pain", "лө пэн", "bread", "талх"],
    ["l'hôtel", "лотэль", "hotel", "зочид буудал"],
  ],
  [
    ["Bonjour, ça va ?", "бонжур, са ва", "Hello, how are you?", "Сайн байна уу, сайн уу?"],
    ["Vous avez du pain ?", "ву завэ дү пэн", "Do you have bread?", "Танд талх байна уу?"],
    ["Merci beaucoup !", "мэрси боку", "Thank you very much!", "Их баярлалаа!"],
  ],
  [
    ["French u (tu, rue) is closest to Mongolian…", "Франц u (tu, rue) монгол… -д хамгийн ойр", ["ү", "у", "ю"], 0],
    ["How is “vous” read?", "“vous”-г хэрхэн унших вэ?", ["ву", "вус", "воус"], 0],
    ["In “Paris”, the final s is…", "“Paris” үгийн эцсийн s нь…", [["silent", "дуудагдахгүй"], ["pronounced с", "с гэж дуудагдана"], ["pronounced з", "з гэж дуудагдана"]], 0],
    ["The letter h in “hôtel” is…", "“hôtel” үгийн h нь…", [["never pronounced", "хэзээ ч дуудагдахгүй"], ["a strong х", "хүчтэй х"], ["a soft г", "зөөлөн г"]], 0],
    ["“vous avez” is read “ву завэ” because of…", "“vous avez”-г “ву завэ” гэж уншдаг нь… -ийн улмаас", [["liaison", "холбоо (liaison)"], ["an accent", "тэмдэг"], ["a nasal vowel", "хамрын эгшиг"]], 0],
  ],
  true,
);

/* ───────────── 3. Greetings ───────────── */

const bonjourFr = FL(
  "greetings-and-tu-or-vous",
  ["Bonjour! Greetings, tu and vous", "Bonjour! Мэндчилгээ, tu ба vous"],
  ["Hello and goodbye at every time of day, and when to say tu or vous.", "Өдрийн аль ч цагт мэндлэх, салах ёс гүйцэтгэх, tu, vous-ийг хэзээ хэлэх вэ."],
  12,
  [
    T(
      "Hello and goodbye",
      "Мэндлэх, салах",
      "• Bonjour — hello / good morning, used all day until about 6 p.m.\n• Bonsoir — good evening.\n• Salut — hi / bye, only with friends.\n• Au revoir — goodbye. À bientôt — see you soon. À demain — see you tomorrow.\n• Bonne journée / Bonne soirée — have a nice day / evening, said when leaving.\n• Bonne nuit — good night, only before going to bed.\n\nIn France you say Bonjour every time you enter a shop, a bakery or a doctor's waiting room, and Au revoir when you leave. Saying nothing is considered rude.",
      "• Bonjour — сайн байна уу / өглөөний мэнд, оройн 6 цаг хүртэл өдөржин хэрэглэнэ.\n• Bonsoir — оройн мэнд.\n• Salut — сайн уу / баяртай, зөвхөн найзуудтай.\n• Au revoir — баяртай. À bientôt — удахгүй уулзъя. À demain — маргааш уулзъя.\n• Bonne journée / Bonne soirée — өдрийг / оройг сайхан өнгөрүүлээрэй, явахдаа хэлнэ.\n• Bonne nuit — сайхан амраарай, зөвхөн унтахын өмнө.\n\нФранцад дэлгүүр, талхны газар, эмчийн хүлээлгийн өрөөнд орох бүртээ Bonjour гэж, гарахдаа Au revoir гэж хэлдэг. Юу ч хэлэхгүй байх нь бүдүүлэг гэж үзэгддэг.",
    ),
    T(
      "Tu or vous?",
      "Tu уу, vous уу?",
      "French has two words for “you”, like Mongolian чи and та.\n• tu — family, friends, children, young people of your age.\n• vous — strangers, older people, shop staff, teachers, your boss; and also “you” for several people.\nWhen in doubt, use vous and wait until the other person proposes: On se tutoie ? (Shall we say tu?)\n\nWith vous add Monsieur (Mr) or Madame (Mrs/Ms): Bonjour, Madame.",
      "Франц хэлэнд монголын чи, та шиг «та, чи» гэсэн хоёр үг бий.\n• tu — гэр бүл, найз нөхөд, хүүхэд, үе тэнгийн залуучууд.\n• vous — танихгүй хүн, ахмад хүн, дэлгүүрийн ажилтан, багш, дарга; мөн олон хүнд хандах «та нар».\нЭргэлзвэл vous хэрэглээд нөгөө хүн санал болгохыг хүлээ: On se tutoie ? (Чи гэж ярих уу?)\n\nvous-тэй хамт Monsieur (ноён) эсвэл Madame (хатагтай) нэмнэ: Bonjour, Madame.",
    ),
    N(
      "Friends and family often greet with la bise: light kisses on the cheeks (two in Paris, three or four in some regions). At work, a handshake is normal.",
      "Найз нөхөд, гэр бүлийнхэн ихэвчлэн la bise-ээр мэндэлдэг: хацар дээр хөнгөн үнсэх (Парист хоёр, зарим бүс нутагт гурав, дөрөв). Ажил дээр гар барих нь хэвийн.",
    ),
  ],
  [
    ["bonsoir", "бонсуар", "good evening", "оройн мэнд"],
    ["salut", "салү", "hi; bye (informal)", "сайн уу; баяртай (дотно)"],
    ["au revoir", "о рөвуар", "goodbye", "баяртай"],
    ["à bientôt", "а бьенто", "see you soon", "удахгүй уулзъя"],
    ["Monsieur / Madame", "мөсьө / мадам", "Mr / Mrs, Ms", "ноён / хатагтай"],
    ["Ça va ?", "са ва", "How are you? (informal)", "Сайн уу? Ямар байна?"],
  ],
  [
    ["Bonjour, Madame. Comment allez-vous ?", "бонжур, мадам. комман талэ ву", "Hello, madam. How are you?", "Сайн байна уу, хатагтай. Та сайн байна уу?"],
    ["Salut, ça va ? — Ça va bien, merci.", "салү, са ва — са ва бьен, мэрси", "Hi, how's it going? — Fine, thanks.", "Сайн уу, юу байна? — Сайн, баярлалаа."],
    ["Au revoir, bonne journée !", "о рөвуар, бон журнэ", "Goodbye, have a nice day!", "Баяртай, өдрийг сайхан өнгөрүүлээрэй!"],
  ],
  [
    ["Entering a bakery at 10 a.m., you say…", "Өглөөний 10 цагт талхны газар ороход…", ["Bonjour", "Bonne nuit", "Salut"], 0],
    ["To your teacher you say…", "Багшдаа… гэж хэлнэ", ["vous", "tu", "salut"], 0],
    ["“À demain” means…", "“À demain” гэдэг нь…", [["see you tomorrow", "маргааш уулзъя"], ["good night", "сайхан амраарай"], ["thank you", "баярлалаа"]], 0],
    ["“Bonne nuit” is said…", "“Bonne nuit”-г… хэлнэ", [["before going to bed", "унтахын өмнө"], ["in the morning", "өглөө"], ["when entering a shop", "дэлгүүрт орохдоо"]], 0],
  ],
);

const introduceFr = FL(
  "introducing-yourself",
  ["Introducing yourself", "Өөрийгөө танилцуулах"],
  ["Your name, nationality, city, age and job.", "Нэр, иргэншил, хот, нас, ажил."],
  13,
  [
    T(
      "Je m'appelle…",
      "Намайг … гэдэг",
      "• Je m'appelle Saraa. — My name is Saraa. (Literally: I call myself Saraa.)\n• Comment vous appelez-vous ? / Tu t'appelles comment ? — What is your name?\n• Je suis mongol / mongole. — I am Mongolian (man / woman).\n• J'habite à Oulan-Bator. — I live in Ulaanbaatar.\n• J'ai vingt-cinq ans. — I am 25. (Literally: I have 25 years. French uses avoir, to have, for age.)\n• Je suis étudiant / étudiante. — I am a student. No article before a job: Je suis médecin.\n• Enchanté / Enchantée. — Nice to meet you.",
      "• Je m'appelle Saraa. — Намайг Сараа гэдэг. (Шууд утга: Би өөрийгөө Сараа гэж дууддаг.)\n• Comment vous appelez-vous ? / Tu t'appelles comment ? — Таны / чиний нэр хэн бэ?\n• Je suis mongol / mongole. — Би монгол (эр / эм).\n• J'habite à Oulan-Bator. — Би Улаанбаатарт амьдардаг.\n• J'ai vingt-cinq ans. — Би 25 настай. (Шууд утга: Надад 25 жил бий. Нас хэлэхэд avoir, «байх, эзэмших» үйл үгийг хэрэглэнэ.)\n• Je suis étudiant / étudiante. — Би оюутан. Мэргэжлийн өмнө тийн үг тавихгүй: Je suis médecin.\n• Enchanté / Enchantée. — Танилцсандаа таатай байна.",
    ),
    T(
      "Masculine and feminine words for people",
      "Хүнийг илэрхийлэх эр, эм хүйсийн үг",
      "Words for nationalities and many jobs change for a woman, usually by adding -e: français → française, mongol → mongole, étudiant → étudiante, chinois → chinoise. A final consonant that was silent is then heard: français (франсэ) → française (франсэз).\nNationalities are written with a small letter: Je suis mongol. But people as nouns take a capital: les Mongols.",
      "Иргэншил, олон мэргэжлийн нэр эмэгтэй хүнд өөрчлөгдөж, ихэвчлэн -e нэмнэ: français → française, mongol → mongole, étudiant → étudiante, chinois → chinoise. Ингэхэд өмнө нь дуудагддаггүй байсан эцсийн гийгүүлэгч сонсогдоно: français (франсэ) → française (франсэз).\нИргэншлийг жижиг үсгээр бичнэ: Je suis mongol. Харин ард түмнийг нэр үгээр илэрхийлэхэд том үсэг: les Mongols.",
    ),
  ],
  [
    ["Je m'appelle…", "жө мапэль", "My name is…", "Намайг … гэдэг"],
    ["Je suis…", "жө сүи", "I am…", "Би … (байна)"],
    ["J'habite à…", "жабит а", "I live in…", "Би …-д амьдардаг"],
    ["mongol / mongole", "монгол / монголь", "Mongolian (m / f)", "монгол (эр / эм)"],
    ["un étudiant / une étudiante", "эн нэтүдьян / үн нэтүдьянт", "a student (m / f)", "оюутан (эр / эм)"],
    ["enchanté(e)", "аншантэ", "nice to meet you", "танилцсандаа таатай байна"],
  ],
  [
    ["Je m'appelle Bat. Je suis mongol.", "жө мапэль бат. жө сүи монгол", "My name is Bat. I am Mongolian.", "Намайг Бат гэдэг. Би монгол хүн."],
    ["J'habite à Oulan-Bator et j'ai vingt ans.", "жабит а улан-батор э жэ вэн тан", "I live in Ulaanbaatar and I am twenty.", "Би Улаанбаатарт амьдардаг, хорин настай."],
    ["Je suis étudiante. Et vous ?", "жө сүи зэтүдьянт. э ву", "I am a student (f). And you?", "Би оюутан. Та юу хийдэг вэ?"],
  ],
  [
    ["“J'ai vingt ans” means…", "“J'ai vingt ans” гэдэг нь…", [["I am twenty", "Би хорин настай"], ["I have twenty friends", "Надад хорин найз бий"], ["I live at number twenty", "Би хорин тоотод амьдардаг"]], 0],
    ["A Mongolian woman says “Je suis…”", "Монгол эмэгтэй “Je suis…” гэж хэлнэ", ["mongole", "mongol", "Mongolie"], 0],
    ["“Je suis médecin” — note that there is…", "“Je suis médecin” — анхаар:", [["no article before the job", "мэргэжлийн өмнө тийн үг байхгүй"], ["a capital letter", "том үсэг бий"], ["a liaison", "холбоо бий"]], 0],
    ["How do you politely ask someone's name?", "Хүний нэрийг эелдгээр хэрхэн асуух вэ?", ["Comment vous appelez-vous ?", "Tu as quel âge ?", "Où habites-tu ?"], 0],
  ],
);

const politeFr = FL(
  "polite-words",
  ["Please, thank you, sorry", "Гуйх, талархах, уучлал хүсэх"],
  ["S'il vous plaît, merci, pardon, excusez-moi and the small words that open doors.", "S'il vous plaît, merci, pardon, excusez-moi зэрэг хаалга нээдэг жижиг үгс."],
  10,
  [
    T(
      "Magic words",
      "Ид шидийн үгс",
      "• S'il vous plaît (formal) / s'il te plaît (to a friend) — please. Literally “if it pleases you”.\n• Merci / Merci beaucoup — thank you / thank you very much.\n• De rien / Je vous en prie — you're welcome.\n• Pardon — sorry (bumping into someone); also “pardon?” to ask someone to repeat.\n• Excusez-moi — excuse me (to get attention or pass by).\n• Je suis désolé(e) — I'm sorry (a real apology).\n• Je ne comprends pas. Vous pouvez répéter, s'il vous plaît ? — I don't understand. Can you repeat, please?\n• Vous parlez anglais ? — Do you speak English?",
      "• S'il vous plaît (албан) / s'il te plaît (найздаа) — гуйя, өгөөч. Шууд утга нь «хэрэв танд таалагдвал».\n• Merci / Merci beaucoup — баярлалаа / их баярлалаа.\n• De rien / Je vous en prie — зүгээр, юу ч биш.\n• Pardon — уучлаарай (хүнийг мөргөхөд); мөн дахин хэлүүлэхийн тулд «pardon?».\n• Excusez-moi — уучлаарай, түр (анхаарал татах, хажуугаар өнгөрөхөд).\n• Je suis désolé(e) — уучлаарай, харамсаж байна (жинхэнэ уучлал).\n• Je ne comprends pas. Vous pouvez répéter, s'il vous plaît ? — Би ойлгохгүй байна. Та давтаж хэлж болох уу?\n• Vous parlez anglais ? — Та англиар ярьдаг уу?",
    ),
    N(
      "French punctuation: in France a space is put before ? ! : and ; — Ça va ? This course follows that rule.",
      "Францын цэг тэмдэг: Францад ? ! : ; тэмдгийн өмнө зай авдаг — Ça va ? Энэ сургалт тэр дүрмийг баримтална.",
    ),
  ],
  [
    ["s'il vous plaît", "силь ву плэ", "please (formal)", "гуйя (албан)"],
    ["merci beaucoup", "мэрси боку", "thank you very much", "их баярлалаа"],
    ["de rien", "дө рьен", "you're welcome", "зүгээр"],
    ["pardon", "пардон", "sorry; pardon?", "уучлаарай; юу гэнээ?"],
    ["excusez-moi", "экскүзэ муа", "excuse me", "уучлаарай, түр"],
    ["je ne comprends pas", "жө нө компран па", "I don't understand", "би ойлгохгүй байна"],
  ],
  [
    ["Un café, s'il vous plaît.", "эн кафэ, силь ву плэ", "A coffee, please.", "Нэг кофе өгөөч."],
    ["Excusez-moi, vous parlez anglais ?", "экскүзэ муа, ву парлэ англэ", "Excuse me, do you speak English?", "Уучлаарай, та англиар ярьдаг уу?"],
    ["Pardon, vous pouvez répéter ?", "пардон, ву пувэ рэпэтэ", "Sorry, can you repeat?", "Уучлаарай, давтаж хэлж болох уу?"],
  ],
  [
    ["Someone says “Merci !”. You answer…", "Хэн нэгэн “Merci !” гэв. Та…", ["De rien.", "Pardon.", "Bonsoir."], 0],
    ["“please” to a friend is…", "найздаа “гуйя” гэвэл…", ["s'il te plaît", "s'il vous plaît", "excusez-moi"], 0],
    ["To say you don't understand:", "Ойлгохгүй байна гэж хэлэх:", ["Je ne comprends pas.", "Je suis mongol.", "Ça va bien."], 0],
    ["In French typography, before “?” there is…", "Францын бичгийн дүрмээр “?”-ийн өмнө…", [["a space", "зай"], ["nothing", "юу ч үгүй"], ["a comma", "таслал"]], 0],
  ],
);

/* ───────────── 4. Numbers and time ───────────── */

const numbersFr = FL(
  "numbers-0-100",
  ["Numbers from 0 to 100", "0-ээс 100 хүртэлх тоо"],
  ["Count, give prices and phone numbers, and meet the famous quatre-vingts.", "Тоолох, үнэ, утасны дугаар хэлэх, алдарт quatre-vingts-тай танилцах."],
  15,
  [
    T(
      "0–20",
      "0–20",
      "0 zéro, 1 un/une, 2 deux, 3 trois, 4 quatre, 5 cinq, 6 six, 7 sept, 8 huit, 9 neuf, 10 dix,\n11 onze, 12 douze, 13 treize, 14 quatorze, 15 quinze, 16 seize, 17 dix-sept, 18 dix-huit, 19 dix-neuf, 20 vingt.\n\nUn becomes une before a feminine noun: un café, une baguette.",
      "0 zéro, 1 un/une, 2 deux, 3 trois, 4 quatre, 5 cinq, 6 six, 7 sept, 8 huit, 9 neuf, 10 dix,\n11 onze, 12 douze, 13 treize, 14 quatorze, 15 quinze, 16 seize, 17 dix-sept, 18 dix-huit, 19 dix-neuf, 20 vingt.\n\нЭм хүйсийн нэр үгийн өмнө un нь une болно: un café, une baguette.",
    ),
    T(
      "Tens, and counting the old way",
      "Аравтууд, эртний тооллогын арга",
      "30 trente, 40 quarante, 50 cinquante, 60 soixante. In between: 21 vingt et un, 22 vingt-deux, 35 trente-cinq.\n\nAfter 60 France counts in twenties, a trace of an old system:\n• 70 soixante-dix (60 + 10), 71 soixante et onze, 75 soixante-quinze.\n• 80 quatre-vingts (4 × 20), 81 quatre-vingt-un.\n• 90 quatre-vingt-dix (4 × 20 + 10), 99 quatre-vingt-dix-neuf.\n• 100 cent.\n\nIn Belgium and Switzerland people say septante (70) and nonante (90); in much of Switzerland also huitante (80). They are understood everywhere.",
      "30 trente, 40 quarante, 50 cinquante, 60 soixante. Дунд нь: 21 vingt et un, 22 vingt-deux, 35 trente-cinq.\n\n60-аас хойш Франц хориор тоолдог нь эртний тооллын ул мөр:\n• 70 soixante-dix (60 + 10), 71 soixante et onze, 75 soixante-quinze.\n• 80 quatre-vingts (4 × 20), 81 quatre-vingt-un.\n• 90 quatre-vingt-dix (4 × 20 + 10), 99 quatre-vingt-dix-neuf.\n• 100 cent.\n\нБельги, Швейцарьт septante (70), nonante (90) гэдэг; Швейцарийн ихэнх хэсэгт мөн huitante (80) гэдэг. Хаана ч ойлгоно.",
    ),
    N(
      "Phone numbers are read in pairs: 06 12 34 56 78 = zéro six, douze, trente-quatre, cinquante-six, soixante-dix-huit. Prices: 4,50 € = quatre euros cinquante. France writes a comma for decimals.",
      "Утасны дугаарыг хос хосоор уншина: 06 12 34 56 78 = zéro six, douze, trente-quatre, cinquante-six, soixante-dix-huit. Үнэ: 4,50 € = quatre euros cinquante. Францад бутархайг таслалаар бичнэ.",
    ),
  ],
  [
    ["un, deux, trois", "эн, дө, труа", "one, two, three", "нэг, хоёр, гурав"],
    ["dix", "дис", "ten", "арав"],
    ["vingt", "вэн", "twenty", "хорь"],
    ["soixante-dix", "суасант-дис", "seventy", "дал"],
    ["quatre-vingts", "катрө-вэн", "eighty", "ная"],
    ["cent", "сан", "one hundred", "зуу"],
  ],
  [
    ["Ça coûte combien ? — Douze euros.", "са кут комбьен — дуз өро", "How much is it? — Twelve euros.", "Энэ хэд вэ? — Арван хоёр евро."],
    ["Mon numéro, c'est le 06 45 72 18 90.", "мон нүмэро, сэ лө зэро сис, карант-сэнк, суасант-дуз, диз-уит, катрө-вэн-дис", "My number is 06 45 72 18 90.", "Миний дугаар 06 45 72 18 90."],
    ["J'ai quatre-vingt-deux ans.", "жэ катрө-вэн-дө ан", "I am eighty-two.", "Би наян хоёр настай."],
  ],
  [
    ["“quatre-vingts” is…", "“quatre-vingts” бол…", ["80", "24", "40"], 0],
    ["In France, 70 is…", "Францад 70 бол…", ["soixante-dix", "septante", "sept-dix"], 0],
    ["“quatre-vingt-dix-sept” is…", "“quatre-vingt-dix-sept” бол…", ["97", "87", "77"], 0],
    ["In Belgium, 90 is often…", "Бельгид 90-ийг ихэвчлэн…", ["nonante", "neuf-dix", "cent"], 0],
    ["“4,50 €” is read…", "“4,50 €”-г… гэж уншина", ["quatre euros cinquante", "quatre cinquante euros", "quarante-cinq euros"], 0],
  ],
);

const timeFr = FL(
  "days-dates-and-time",
  ["Days, dates and the time", "Гараг, огноо, цаг"],
  ["The week, the months, today's date and Quelle heure est-il ?", "Долоо хоног, сарууд, өнөөдрийн огноо, Quelle heure est-il ?"],
  14,
  [
    T(
      "Days and months",
      "Гараг ба сар",
      "Days (small letters, masculine): lundi (Monday), mardi, mercredi, jeudi, vendredi, samedi, dimanche.\nMonths (small letters): janvier, février, mars, avril, mai, juin, juillet, août, septembre, octobre, novembre, décembre.\n\nDates use le + number: le 14 juillet, le 3 mai. The first of the month is le premier: le 1er janvier.\n• Quelle est la date aujourd'hui ? — Nous sommes le 18 décembre. / On est le 18 décembre.\n• lundi = on Monday (this Monday); le lundi = on Mondays (every Monday).",
      "Гарагууд (жижиг үсгээр, эр хүйстэй): lundi (Даваа), mardi (Мягмар), mercredi (Лхагва), jeudi (Пүрэв), vendredi (Баасан), samedi (Бямба), dimanche (Ням).\нСарууд (жижиг үсгээр): janvier, février, mars, avril, mai, juin, juillet, août, septembre, octobre, novembre, décembre.\n\нОгноог le + тоогоор: le 14 juillet, le 3 mai. Сарын эхний өдөр бол le premier: le 1er janvier.\n• Quelle est la date aujourd'hui ? — Nous sommes le 18 décembre. / On est le 18 décembre.\n• lundi = Даваа гарагт (энэ Даваа); le lundi = Даваа гараг бүр.",
    ),
    T(
      "Telling the time",
      "Цаг хэлэх",
      "• Quelle heure est-il ? — What time is it?\n• Il est trois heures. — It is three o'clock. Il est une heure. Il est midi (noon). Il est minuit (midnight).\n• Il est trois heures et quart (3:15), et demie (3:30), moins le quart (2:45 = three minus a quarter), trois heures dix (3:10), quatre heures moins dix (3:50).\n• Timetables, shops and the radio use the 24-hour clock: Le train part à 18 h 30 (dix-huit heures trente).\n• À quelle heure ? — At what time? À huit heures. — At eight.",
      "• Quelle heure est-il ? — Хэдэн цаг болж байна?\n• Il est trois heures. — Гурван цаг болж байна. Il est une heure. Il est midi (үд дунд). Il est minuit (шөнө дунд).\n• Il est trois heures et quart (3:15), et demie (3:30), moins le quart (2:45 = гурав хасах дөрөвний нэг), trois heures dix (3:10), quatre heures moins dix (3:50).\n• Хуваарь, дэлгүүр, радио 24 цагийн тооллыг хэрэглэдэг: Le train part à 18 h 30 (dix-huit heures trente).\n• À quelle heure ? — Хэдэн цагт? À huit heures. — Найман цагт.",
    ),
  ],
  [
    ["lundi", "лэнди", "Monday", "Даваа гараг"],
    ["dimanche", "диманш", "Sunday", "Ням гараг"],
    ["aujourd'hui", "ожурдүи", "today", "өнөөдөр"],
    ["demain", "дөмэн", "tomorrow", "маргааш"],
    ["l'heure", "лөр", "hour; time", "цаг"],
    ["et demie", "э дөми", "half past", "хагас"],
  ],
  [
    ["Quelle heure est-il ? — Il est huit heures et demie.", "кэль өр э тиль — иль э уит өр э дөми", "What time is it? — It's half past eight.", "Хэдэн цаг болж байна? — Найман цаг хагас."],
    ["Mon anniversaire, c'est le 2 mars.", "мон нанивэрсэр, сэ лө дө марс", "My birthday is on 2 March.", "Миний төрсөн өдөр 3-р сарын 2-нд."],
    ["Le magasin ferme à dix-neuf heures.", "лө магазэн фэрм а дизнөв өр", "The shop closes at 7 p.m.", "Дэлгүүр оройн 7 цагт хаагдана."],
  ],
  [
    ["“mercredi” is…", "“mercredi” бол…", [["Wednesday", "Лхагва"], ["Monday", "Даваа"], ["Friday", "Баасан"]], 0],
    ["The 1st of May is…", "5-р сарын 1 бол…", ["le premier mai", "le un mai", "la première mai"], 0],
    ["“Il est deux heures moins le quart” is…", "“Il est deux heures moins le quart” бол…", ["1:45", "2:15", "2:45"], 0],
    ["“le samedi” means…", "“le samedi” гэдэг нь…", [["on Saturdays (every Saturday)", "Бямба гараг бүр"], ["last Saturday", "өнгөрсөн Бямба"], ["Saturday morning", "Бямбын өглөө"]], 0],
  ],
);

/* ───────────── 5. Grammar foundations ───────────── */

const genderFr = FL(
  "gender-and-articles",
  ["Masculine, feminine and the articles", "Эр, эм хүйс ба тийн үгс"],
  ["Every noun is le or la; un, une, des; and plurals.", "Нэр үг бүр le эсвэл la; un, une, des; олон тоо."],
  15,
  [
    T(
      "Two genders",
      "Хоёр хүйс",
      "Mongolian has no grammatical gender, but every French noun is masculine or feminine, even things: le livre (the book, m), la table (the table, f). Learn each noun with its article.\n\nArticles:\n• the: le (m), la (f), l' (before a vowel or silent h), les (plural): le garçon, la fille, l'école, les enfants.\n• a / an: un (m), une (f); plural des (some): un livre, une maison, des livres.\n\nHelpful endings: -tion, -té, -ure, -ette are usually feminine (la nation, la liberté, la voiture); -ment, -age, -eau are usually masculine (le moment, le fromage, le bureau). But le musée, la plage…",
      "Монгол хэлэнд хүйсийн ангилал байхгүй, харин франц нэр үг бүр, тэр ч байтугай эд зүйл ч эр эсвэл эм хүйстэй: le livre (ном, эр), la table (ширээ, эм). Нэр үг бүрийг тийн үгтэй нь цээжил.\n\нТийн үг:\n• тодорхой: le (эр), la (эм), l' (эгшиг эсвэл дуугүй h-ийн өмнө), les (олон тоо): le garçon, la fille, l'école, les enfants.\n• тодорхой бус: un (эр), une (эм); олон тоонд des (хэдэн): un livre, une maison, des livres.\n\нТусалдаг төгсгөл: -tion, -té, -ure, -ette ихэвчлэн эм хүйстэй (la nation, la liberté, la voiture); -ment, -age, -eau ихэвчлэн эр хүйстэй (le moment, le fromage, le bureau). Гэхдээ le musée, la plage…",
    ),
    T(
      "Plurals",
      "Олон тоо",
      "Add -s, which is silent: le livre → les livres (лэ ливр). You hear the plural in the article: le / les, un / des.\nWords in -eau and -eu add -x: le gâteau → les gâteaux. Most words in -al become -aux: le journal → les journaux. Words ending in -s, -x, -z don't change: le bus → les bus.",
      "-s нэмнэ, тэр нь дуудагдахгүй: le livre → les livres (лэ ливр). Олон тоог тийн үгээр нь сонсоно: le / les, un / des.\n-eau, -eu-гээр төгссөн үг -x нэмнэ: le gâteau → les gâteaux. -al-аар төгссөн ихэнх үг -aux болно: le journal → les journaux. -s, -x, -z-ээр төгссөн үг өөрчлөгдөхгүй: le bus → les bus.",
    ),
  ],
  [
    ["le livre", "лө ливр", "the book", "ном"],
    ["la maison", "ла мэзон", "the house", "байшин, гэр"],
    ["l'école (f)", "лэколь", "the school", "сургууль"],
    ["un garçon", "эн гарсон", "a boy", "хүү"],
    ["une fille", "үн фий", "a girl; a daughter", "охин"],
    ["les enfants", "лэ занфан", "the children", "хүүхдүүд"],
  ],
  [
    ["C'est un livre. C'est le livre de Saraa.", "сэ тэн ливр. сэ лө ливр дө сараа", "It's a book. It's Saraa's book.", "Энэ бол ном. Энэ бол Сараагийн ном."],
    ["La voiture est dans la rue.", "ла вуатүр э дан ла рү", "The car is in the street.", "Машин гудамжинд байна."],
    ["J'ai des amis à Paris.", "жэ дэ зами а пари", "I have friends in Paris.", "Надад Парист найзууд бий."],
  ],
  [
    ["“the school” (école is feminine) is…", "“сургууль” (école эм хүйстэй) тодорхой хэлбэрээр…", ["l'école", "la école", "le école"], 0],
    ["The plural of “un livre” is…", "“un livre”-ийн олон тоо…", ["des livres", "les livre", "uns livres"], 0],
    ["Words ending in -tion are usually…", "-tion-оор төгссөн үгс ихэвчлэн…", [["feminine", "эм хүйстэй"], ["masculine", "эр хүйстэй"], ["plural", "олон тоотой"]], 0],
    ["The plural of “le gâteau” is…", "“le gâteau”-ийн олон тоо…", ["les gâteaux", "les gâteaus", "les gâteau"], 0],
  ],
);

const etreAvoirFr = FL(
  "etre-and-avoir",
  ["Être and avoir: to be and to have", "Être ба avoir: байх ба эзэмших"],
  ["The two most important verbs, and the subject pronouns.", "Хамгийн чухал хоёр үйл үг, төлөөний үгс."],
  15,
  [
    T(
      "Subject pronouns",
      "Төлөөний үгс",
      "je (I), tu (you, informal), il (he; it, m), elle (she; it, f), on (we / people, very common in speech), nous (we), vous (you, formal or plural), ils (they, m or mixed), elles (they, all f).\nUnlike Mongolian, French almost never drops the pronoun: “am tired” is not possible, you must say je suis fatigué.",
      "je (би), tu (чи), il (тэр, эр; эр хүйстэй зүйл), elle (тэр, эм; эм хүйстэй зүйл), on (бид / хүмүүс, ярианд маш түгээмэл), nous (бид), vous (та, та нар), ils (тэд, эр эсвэл холимог), elles (тэд, бүгд эм).\нМонгол хэлнээс ялгаатай нь франц хэлэнд төлөөний үгийг бараг хэзээ ч орхидоггүй: «ядарсан байна» гэж болохгүй, заавал je suis fatigué гэнэ.",
    ),
    T(
      "Être (to be) and avoir (to have)",
      "Être (байх) ба avoir (эзэмших, байх)",
      "être: je suis, tu es, il/elle/on est, nous sommes, vous êtes, ils/elles sont.\navoir: j'ai, tu as, il/elle/on a, nous avons, vous avez, ils/elles ont.\n\nFrench uses avoir in places where Mongolian or English use “to be”:\n• J'ai 20 ans. (age) • J'ai faim / soif. (I'm hungry / thirsty) • J'ai froid / chaud. (I'm cold / hot) • J'ai peur. (I'm afraid)\nIl y a = there is / there are: Il y a un café ici.",
      "être: je suis, tu es, il/elle/on est, nous sommes, vous êtes, ils/elles sont.\navoir: j'ai, tu as, il/elle/on a, nous avons, vous avez, ils/elles ont.\n\нМонгол, англи хэлэнд «байх» гэдэг газар франц хэл avoir хэрэглэдэг:\n• J'ai 20 ans. (нас) • J'ai faim / soif. (Би өлсөж / цангаж байна) • J'ai froid / chaud. (Би даарч / халууцаж байна) • J'ai peur. (Би айж байна)\nIl y a = …байна / бий: Il y a un café ici. (Энд кафе байна.)",
    ),
  ],
  [
    ["être", "этр", "to be", "байх"],
    ["avoir", "авуар", "to have", "эзэмших, байх"],
    ["il y a", "иль и а", "there is / there are", "… байна, бий"],
    ["j'ai faim", "жэ фэн", "I am hungry", "би өлсөж байна"],
    ["fatigué(e)", "фатигэ", "tired", "ядарсан"],
    ["content(e)", "контан / контант", "happy, glad", "баяртай"],
  ],
  [
    ["Nous sommes mongols. Vous êtes français ?", "ну сом монгол. ву зэт франсэ", "We are Mongolian. Are you French?", "Бид монголчууд. Та франц хүн үү?"],
    ["Elle a deux frères.", "эль а дө фрэр", "She has two brothers.", "Тэр хоёр ахтай (дүүтэй)."],
    ["Il y a trois restaurants dans la rue.", "иль и а труа рэсторан дан ла рү", "There are three restaurants in the street.", "Гудамжинд гурван ресторан бий."],
  ],
  [
    ["“nous ___ étudiants” (être)", "“nous ___ étudiants” (être)", ["sommes", "êtes", "avons"], 0],
    ["“ils ___ une voiture” (avoir)", "“ils ___ une voiture” (avoir)", ["ont", "sont", "a"], 0],
    ["“I am cold” in French is…", "“Би даарч байна” франц хэлээр…", ["J'ai froid.", "Je suis froid.", "Il y a froid."], 0],
    ["“Il y a” means…", "“Il y a” гэдэг нь…", [["there is / there are", "…байна, бий"], ["he has", "тэр эзэмшдэг"], ["he is", "тэр бол"]], 0],
    ["Which sentence is correct French?", "Аль өгүүлбэр зөв бэ?", ["Je suis fatigué.", "Suis fatigué.", "Je fatigué."], 0],
  ],
);

const presentFr = FL(
  "present-tense-er-verbs",
  ["The present tense: -er verbs and a few others", "Одоо цаг: -er үйл үг ба бусад"],
  ["Parler, aimer, habiter — and aller, faire, prendre, vouloir.", "Parler, aimer, habiter — мөн aller, faire, prendre, vouloir."],
  16,
  [
    T(
      "Regular -er verbs",
      "Дүрмийн -er үйл үг",
      "Nine French verbs out of ten end in -er and follow one pattern. Take off -er and add:\nparler (to speak): je parle, tu parles, il/elle/on parle, nous parlons, vous parlez, ils/elles parlent.\n\nThe forms parle, parles, parle, parlent all sound the same (парль)! Only nous (-ons) and vous (-ez) sound different.\nLike parler: aimer (to like, love), habiter (to live), travailler (to work), manger (to eat; nous mangeons), regarder (to watch), écouter (to listen), étudier (to study).\n\nThe French present covers both “I speak” and “I am speaking”: Je mange = I eat / I am eating.",
      "Франц үйл үгийн арав тутмын ес нь -er-ээр төгсдөг бөгөөд нэг загвараар хувирдаг. -er-ийг аваад дараахыг залгана:\nparler (ярих): je parle, tu parles, il/elle/on parle, nous parlons, vous parlez, ils/elles parlent.\n\nparle, parles, parle, parlent бүгд ижил сонсогдоно (парль)! Зөвхөн nous (-ons), vous (-ez) өөр сонсогдоно.\nparler шиг: aimer (дуртай байх, хайрлах), habiter (амьдрах), travailler (ажиллах), manger (идэх; nous mangeons), regarder (үзэх), écouter (сонсох), étudier (суралцах).\n\нФранц одоо цаг «би ярьдаг», «би ярьж байна» хоёуланг илэрхийлнэ: Je mange = Би иддэг / Би идэж байна.",
    ),
    T(
      "Four irregular verbs you need now",
      "Одоо хэрэгтэй дүрмийн бус дөрвөн үйл үг",
      "aller (to go): je vais, tu vas, il va, nous allons, vous allez, ils vont.\nfaire (to do, make): je fais, tu fais, il fait, nous faisons, vous faites, ils font.\nprendre (to take; to have food or drink): je prends, tu prends, il prend, nous prenons, vous prenez, ils prennent.\nvouloir (to want): je veux, tu veux, il veut, nous voulons, vous voulez, ils veulent. Politely: je voudrais (I would like).\n\nNegation wraps the verb: ne … pas. Je ne parle pas allemand. Before a vowel ne → n': Je n'aime pas le café. In speech the ne is often dropped: J'aime pas.",
      "aller (явах): je vais, tu vas, il va, nous allons, vous allez, ils vont.\nfaire (хийх): je fais, tu fais, il fait, nous faisons, vous faites, ils font.\nprendre (авах; хоол, ундаа уух, идэх): je prends, tu prends, il prend, nous prenons, vous prenez, ils prennent.\nvouloir (хүсэх): je veux, tu veux, il veut, nous voulons, vous voulez, ils veulent. Эелдгээр: je voudrais (би …-маар байна).\n\нҮгүйсгэл үйл үгийг хоёр талаас нь хүрээлнэ: ne … pas. Je ne parle pas allemand. Эгшгийн өмнө ne → n': Je n'aime pas le café. Ярианд ne-г ихэвчлэн орхино: J'aime pas.",
    ),
  ],
  [
    ["parler", "парлэ", "to speak", "ярих"],
    ["aimer", "эмэ", "to like, to love", "дуртай байх, хайрлах"],
    ["travailler", "травайе", "to work", "ажиллах"],
    ["aller", "алэ", "to go", "явах"],
    ["faire", "фэр", "to do, to make", "хийх"],
    ["je voudrais", "жө вудрэ", "I would like", "би …-маар байна"],
  ],
  [
    ["Je parle mongol, anglais et un peu français.", "жө парль монгол, англэ э эн пө франсэ", "I speak Mongolian, English and a little French.", "Би монгол, англи, бага зэрэг франц хэлээр ярьдаг."],
    ["Nous allons au cinéma ce soir.", "ну залон о синэма сө суар", "We are going to the cinema tonight.", "Бид өнөө орой кино руу явна."],
    ["Je n'aime pas le fromage.", "жө нэм па лө фромаж", "I don't like cheese.", "Би бяслагт дургүй."],
  ],
  [
    ["“vous ___ français ?” (parler)", "“vous ___ français ?” (parler)", ["parlez", "parlons", "parle"], 0],
    ["“ils ___ à Lyon” (habiter)", "“ils ___ à Lyon” (habiter)", ["habitent", "habitez", "habitons"], 0],
    ["“je ___ au marché” (aller)", "“je ___ au marché” (aller)", ["vais", "va", "allez"], 0],
    ["“I don't work” is…", "“Би ажилладаггүй” бол…", ["Je ne travaille pas.", "Je travaille ne pas.", "Je pas travaille."], 0],
    ["“Je mange” can mean…", "“Je mange” гэдэг нь…", [["I eat or I am eating", "би иддэг эсвэл идэж байна"], ["I ate", "би идсэн"], ["I will eat", "би идэх болно"]], 0],
  ],
);

const adjectivesFr = FL(
  "nouns-and-adjectives",
  ["Describing things: adjectives", "Тодорхойлох: тэмдэг нэр"],
  ["Colours, sizes and how adjectives agree and where they go.", "Өнгө, хэмжээ, тэмдэг нэрийн зохицол ба байрлал."],
  13,
  [
    T(
      "Agreement and position",
      "Зохицол ба байрлал",
      "Adjectives agree with the noun: add -e for feminine and -s for plural. un pantalon noir, une robe noire, des chaussures noires.\nIf the adjective already ends in -e, nothing changes for feminine: un livre rouge, une voiture rouge.\nSome change more: blanc → blanche, beau → belle, nouveau → nouvelle, vieux → vieille, bon → bonne, gentil → gentille.\n\nMost adjectives come after the noun, unlike in Mongolian: une maison blanche (a white house), un film français. A short, common group comes before: beau, joli, bon, mauvais, grand, petit, jeune, vieux, nouveau — un grand appartement, une petite ville, un bon restaurant.",
      "Тэмдэг нэр нэр үгтэйгээ зохицно: эм хүйст -e, олон тоонд -s нэмнэ. un pantalon noir, une robe noire, des chaussures noires.\нТэмдэг нэр аль хэдийн -e-ээр төгссөн бол эм хүйст өөрчлөгдөхгүй: un livre rouge, une voiture rouge.\нЗарим нь илүү өөрчлөгдөнө: blanc → blanche, beau → belle, nouveau → nouvelle, vieux → vieille, bon → bonne, gentil → gentille.\n\нМонгол хэлнээс ялгаатай нь ихэнх тэмдэг нэр нэр үгийн ард байрлана: une maison blanche (цагаан байшин), un film français. Богино, түгээмэл бүлэг нь өмнө нь байрлана: beau, joli, bon, mauvais, grand, petit, jeune, vieux, nouveau — un grand appartement, une petite ville, un bon restaurant.",
    ),
    T(
      "Colours",
      "Өнгө",
      "blanc/blanche (white), noir (black), rouge (red), bleu (blue), vert (green), jaune (yellow), gris (grey), rose (pink), marron and orange (these two never change: des yeux marron).",
      "blanc/blanche (цагаан), noir (хар), rouge (улаан), bleu (цэнхэр, хөх), vert (ногоон), jaune (шар), gris (саарал), rose (ягаан), marron, orange (энэ хоёр хэзээ ч өөрчлөгдөхгүй: des yeux marron — бор нүд).",
    ),
  ],
  [
    ["grand(e)", "гран / гранд", "big, tall", "том, өндөр"],
    ["petit(e)", "пөти / пөтит", "small", "жижиг"],
    ["beau / belle", "бо / бэль", "beautiful", "үзэсгэлэнтэй"],
    ["nouveau / nouvelle", "нуво / нувэль", "new", "шинэ"],
    ["blanc / blanche", "блан / бланш", "white", "цагаан"],
    ["bleu(e)", "блө", "blue", "цэнхэр, хөх"],
  ],
  [
    ["Le ciel mongol est très bleu.", "лө сьель монгол э трэ блө", "The Mongolian sky is very blue.", "Монголын тэнгэр их цэнхэр."],
    ["J'habite dans un petit appartement.", "жабит дан зэн пөти тапартөман", "I live in a small flat.", "Би жижигхэн байранд амьдардаг."],
    ["C'est une belle ville.", "сэ түн бэль виль", "It's a beautiful city.", "Энэ бол үзэсгэлэнтэй хот."],
  ],
  [
    ["“a black dress” (robe, f) is…", "“хар даашинз” (robe, эм) бол…", ["une robe noire", "une noire robe", "un robe noir"], 0],
    ["“a big flat” is…", "“том байр” бол…", ["un grand appartement", "un appartement grand", "une grande appartement"], 0],
    ["The feminine of “beau” is…", "“beau”-ийн эм хүйс…", ["belle", "beaue", "bonne"], 0],
    ["Most French adjectives come…", "Ихэнх франц тэмдэг нэр…", [["after the noun", "нэр үгийн ард"], ["before the noun", "нэр үгийн өмнө"], ["at the end of the sentence", "өгүүлбэрийн төгсгөлд"]], 0],
  ],
);

/* ───────────── 6. People and family ───────────── */

const familyFr = FL(
  "family-and-possessives",
  ["My family", "Миний гэр бүл"],
  ["Family words and mon, ma, mes.", "Гэр бүлийн үгс ба mon, ma, mes."],
  13,
  [
    T(
      "The family",
      "Гэр бүл",
      "le père (father), la mère (mother), les parents (parents; also relatives), le frère (brother), la sœur (sister), le fils (son, said “фис”), la fille (daughter), le mari (husband), la femme (wife; woman), le grand-père, la grand-mère, l'oncle, la tante, le cousin / la cousine.\nFrench has no separate words for older and younger brother like ах and дүү: say mon grand frère (my older brother) and mon petit frère (my younger brother). Papa and maman are used like аав, ээж.",
      "le père (аав), la mère (ээж), les parents (эцэг эх; мөн хамаатан), le frère (ах, эрэгтэй дүү), la sœur (эгч, эмэгтэй дүү), le fils (хүү, «фис» гэж дуудна), la fille (охин), le mari (нөхөр), la femme (эхнэр; эмэгтэй), le grand-père (өвөө), la grand-mère (эмээ), l'oncle (авга, нагац ах), la tante (авга, нагац эгч), le cousin / la cousine (үеэл).\нФранц хэлэнд ах, дүү гэж тусдаа үг байхгүй: mon grand frère (миний ах), mon petit frère (миний эрэгтэй дүү) гэнэ. Papa, maman-ийг аав, ээж шиг хэрэглэнэ.",
    ),
    T(
      "My, your, his, her",
      "Миний, чиний, түүний",
      "Possessives agree with the thing owned, not the owner:\n• my: mon (m), ma (f), mes (pl) — mon père, ma mère, mes parents.\n• your (tu): ton, ta, tes. • his / her: son, sa, ses — sa mère = his mother or her mother.\n• our: notre, nos • your (vous): votre, vos • their: leur, leurs.\nBefore a feminine word starting with a vowel use mon, ton, son: mon amie, son école.",
      "Харьяалах үг эзэмшигчтэй биш, эзэмшигдэж буй зүйлтэй зохицно:\n• миний: mon (эр), ma (эм), mes (олон) — mon père, ma mère, mes parents.\n• чиний: ton, ta, tes. • түүний: son, sa, ses — sa mère = түүний ээж (эрэгтэй ч, эмэгтэй ч байж болно).\n• бидний: notre, nos • таны: votre, vos • тэдний: leur, leurs.\нЭгшгээр эхэлсэн эм хүйсийн үгийн өмнө mon, ton, son хэрэглэнэ: mon amie, son école.",
    ),
  ],
  [
    ["le père / la mère", "лө пэр / ла мэр", "father / mother", "аав / ээж"],
    ["le frère / la sœur", "лө фрэр / ла сөр", "brother / sister", "ах дүү / эгч дүү"],
    ["le fils / la fille", "лө фис / ла фий", "son / daughter", "хүү / охин"],
    ["le mari / la femme", "лө мари / ла фам", "husband / wife", "нөхөр / эхнэр"],
    ["les grands-parents", "лэ гран-паран", "grandparents", "өвөө эмээ"],
    ["marié(e)", "марье", "married", "гэрлэсэн"],
  ],
  [
    ["J'ai un grand frère et deux petites sœurs.", "жэ эн гран фрэр э дө пөтит сөр", "I have an older brother and two younger sisters.", "Би нэг ахтай, хоёр охин дүүтэй."],
    ["Ma mère est professeure et mon père est médecin.", "ма мэр э профэсөр э мон пэр э мэдсэн", "My mother is a teacher and my father is a doctor.", "Ээж маань багш, аав маань эмч."],
    ["Mes grands-parents habitent à la campagne.", "мэ гран-паран абит а ла кампань", "My grandparents live in the countryside.", "Өвөө эмээ маань хөдөө амьдардаг."],
  ],
  [
    ["“my mother” is…", "“миний ээж” бол…", ["ma mère", "mon mère", "mes mère"], 0],
    ["“sa sœur” can mean…", "“sa sœur” гэдэг нь…", [["his sister or her sister", "түүний (эр ч, эм ч) эгч дүү"], ["only her sister", "зөвхөн эмэгтэйн эгч"], ["their sister", "тэдний эгч"]], 0],
    ["“my friend (f)” — amie starts with a vowel — is…", "“миний найз (эм)” — amie эгшгээр эхэлдэг —", ["mon amie", "ma amie", "m'amie"], 0],
    ["“my younger brother” is…", "“миний эрэгтэй дүү” бол…", ["mon petit frère", "mon grand frère", "ma petite sœur"], 0],
  ],
);

/* ───────────── 7. Food and shopping ───────────── */

const cafeFr = FL(
  "at-the-cafe-and-bakery",
  ["At the café and the bakery", "Кафе болон талхны газарт"],
  ["Order a coffee and a croissant, ask the price and pay.", "Кофе, круассан захиалж, үнийг асууж, төлөх."],
  14,
  [
    T(
      "Ordering",
      "Захиалах",
      "• Je voudrais un café, s'il vous plaît. — I would like a coffee, please. (Un café = a small espresso; un café crème = with milk.)\n• Je vais prendre une baguette et deux croissants. — I'll have a baguette and two croissants.\n• Pour moi, un thé. — For me, a tea.\n• C'est combien ? / Ça fait combien ? — How much is it?\n• L'addition, s'il vous plaît. — The bill, please.\n• Je peux payer par carte ? — Can I pay by card?\n\nAt the bakery (la boulangerie): une baguette, un pain au chocolat (in the south-west: une chocolatine), un croissant, une tarte.",
      "• Je voudrais un café, s'il vous plaît. — Би кофе авмаар байна. (Un café = жижиг эспрессо; un café crème = сүүтэй.)\n• Je vais prendre une baguette et deux croissants. — Би нэг багет, хоёр круассан авъя.\n• Pour moi, un thé. — Надад цай.\n• C'est combien ? / Ça fait combien ? — Хэд вэ?\n• L'addition, s'il vous plaît. — Тооцоогоо өгөөч.\n• Je peux payer par carte ? — Картаар төлж болох уу?\n\нТалхны газарт (la boulangerie): une baguette, un pain au chocolat (баруун өмнөд хэсэгт: une chocolatine), un croissant, une tarte.",
    ),
    T(
      "Some: du, de la, des",
      "Хэсэг: du, de la, des",
      "For an amount of something you can't count, French uses the partitive “some”: du (m), de la (f), de l' (vowel), des (pl).\nJe bois du thé. Je mange de la soupe. Tu veux de l'eau ?\nAfter a negative it becomes de: Je ne bois pas de café. With quantities too: un kilo de pommes, beaucoup de sucre, un peu de lait.",
      "Тоолж болохгүй зүйлийн хэмжээг илэрхийлэхэд франц хэл хэсэгчилсэн тийн үг хэрэглэнэ: du (эр), de la (эм), de l' (эгшиг), des (олон).\nJe bois du thé. (Би цай уудаг.) Je mange de la soupe. Tu veux de l'eau ?\нҮгүйсгэлийн дараа de болно: Je ne bois pas de café. Хэмжээтэй хамт ч мөн: un kilo de pommes, beaucoup de sucre, un peu de lait.",
    ),
  ],
  [
    ["un café", "эн кафэ", "a coffee (espresso)", "кофе"],
    ["une baguette", "үн багэт", "a baguette (long loaf)", "багет талх"],
    ["un croissant", "эн круасан", "a croissant", "круассан"],
    ["l'eau (f)", "ло", "water", "ус"],
    ["l'addition (f)", "ладисьон", "the bill", "тооцоо"],
    ["combien ?", "комбьен", "how much?", "хэд вэ?"],
  ],
  [
    ["Bonjour ! Une baguette et un pain au chocolat, s'il vous plaît.", "бонжур! үн багэт э эн пэн о шоколя, силь ву плэ", "Hello! A baguette and a pain au chocolat, please.", "Сайн байна уу! Нэг багет, нэг шоколадтай талх өгөөч."],
    ["Ça fait trois euros vingt.", "са фэ труа зөро вэн", "That's three euros twenty.", "Гурван евро хорин цент болж байна."],
    ["Je ne bois pas de café, je voudrais du thé.", "жө нө буа па дө кафэ, жө вудрэ дү тэ", "I don't drink coffee, I'd like some tea.", "Би кофе уудаггүй, цай авмаар байна."],
  ],
  [
    ["To ask for the bill:", "Тооцоо асуухад:", ["L'addition, s'il vous plaît.", "Bon appétit !", "Je voudrais une baguette."], 0],
    ["“Je bois ___ thé.”", "“Je bois ___ thé.”", ["du", "de la", "des"], 0],
    ["“Je ne mange pas ___ viande.”", "“Je ne mange pas ___ viande.”", ["de", "de la", "la"], 0],
    ["In a French café, “un café” is…", "Франц кафед “un café” бол…", [["a small espresso", "жижиг эспрессо"], ["a big latte", "том сүүтэй кофе"], ["a cup of tea", "аяга цай"]], 0],
  ],
);

const marketFr = FL(
  "food-and-the-market",
  ["Food, the market and the restaurant", "Хоол, зах, ресторан"],
  ["Fruit, vegetables, meals and ordering a menu.", "Жимс, ногоо, хоолны цаг, цэс захиалах."],
  14,
  [
    T(
      "At the market",
      "Зах дээр",
      "Every French town has a weekly open-air market (le marché). Useful words: les fruits (la pomme apple, la fraise strawberry), les légumes (la tomate, la pomme de terre potato, la carotte), la viande (meat: le bœuf, le poulet, l'agneau lamb), le poisson (fish), le fromage (cheese).\n• Je voudrais un kilo de tomates et 500 grammes de fraises.\n• Et avec ceci ? — Anything else? — C'est tout, merci. — That's all, thanks.",
      "Францын хот бүрт долоо хоногт нэг удаа ил задгай зах (le marché) болдог. Хэрэгтэй үгс: les fruits (la pomme алим, la fraise гүзээлзгэнэ), les légumes (la tomate, la pomme de terre төмс, la carotte лууван), la viande (мах: le bœuf үхрийн, le poulet тахианы, l'agneau хурганы), le poisson (загас), le fromage (бяслаг).\n• Je voudrais un kilo de tomates et 500 grammes de fraises.\n• Et avec ceci ? — Өөр юу авах вэ? — C'est tout, merci. — Ингээд болоо, баярлалаа.",
    ),
    T(
      "At the restaurant",
      "Ресторанд",
      "Meals: le petit-déjeuner (breakfast), le déjeuner (lunch, usually 12–2 p.m.), le dîner (dinner, around 8 p.m.).\nA French meal: l'entrée (starter — not the main course!), le plat (main course), le dessert. Le menu is a fixed-price set; à la carte means choosing dishes one by one.\n• Une table pour deux, s'il vous plaît. • Je vais prendre le menu à 18 euros. • La cuisson ? — saignant (rare), à point (medium), bien cuit (well done). • Bon appétit !\nTap water is free: une carafe d'eau, s'il vous plaît. Service is included in the price; a small tip is optional.",
      "Хоолны цаг: le petit-déjeuner (өглөөний цай), le déjeuner (өдрийн хоол, ихэвчлэн 12–14 цаг), le dîner (оройн хоол, 20 цаг орчим).\нФранц зоог: l'entrée (зууш — үндсэн хоол биш!), le plat (үндсэн хоол), le dessert (амттан). Le menu бол тогтмол үнэтэй багц; à la carte гэвэл хоолыг нэг нэгээр сонгоно.\n• Une table pour deux, s'il vous plaît. (Хоёр хүний ширээ.) • Je vais prendre le menu à 18 euros. • La cuisson ? (Яаж болгох вэ?) — saignant (цустай), à point (дунд), bien cuit (сайн болсон). • Bon appétit ! (Сайхан хооллоорой!)\нЦоргоны ус үнэгүй: une carafe d'eau, s'il vous plaît. Үйлчилгээний хөлс үнэд багтсан; бага зэрэг цай өгөх нь сайн дурын хэрэг.",
    ),
  ],
  [
    ["le marché", "лө маршэ", "market", "зах"],
    ["la pomme", "ла пом", "apple", "алим"],
    ["la viande", "ла вьянд", "meat", "мах"],
    ["le fromage", "лө фромаж", "cheese", "бяслаг"],
    ["l'entrée (f)", "лантрэ", "starter", "зууш"],
    ["le plat", "лө пла", "main course; dish", "үндсэн хоол"],
  ],
  [
    ["Je voudrais un kilo de pommes, s'il vous plaît.", "жө вудрэ эн кило дө пом, силь ву плэ", "I'd like a kilo of apples, please.", "Нэг кило алим авмаар байна."],
    ["Comme entrée, une soupe, et comme plat, le poulet.", "ком антрэ, үн суп, э ком пла, лө пулэ", "As a starter, a soup, and as a main course, the chicken.", "Зууш нь шөл, үндсэн хоол нь тахианы мах."],
    ["Une carafe d'eau, s'il vous plaît.", "үн караф до, силь ву плэ", "A jug of tap water, please.", "Нэг лонх цоргоны ус өгөөч."],
  ],
  [
    ["In a French restaurant, “l'entrée” is…", "Франц ресторанд “l'entrée” бол…", [["the starter", "зууш"], ["the main course", "үндсэн хоол"], ["the exit", "гарц"]], 0],
    ["“le déjeuner” is…", "“le déjeuner” бол…", [["lunch", "өдрийн хоол"], ["breakfast", "өглөөний цай"], ["dinner", "оройн хоол"]], 0],
    ["“bien cuit” means…", "“bien cuit” гэдэг нь…", [["well done", "сайн болсон"], ["rare", "цустай"], ["cold", "хүйтэн"]], 0],
    ["“C'est tout, merci” means…", "“C'est tout, merci” гэдэг нь…", [["That's all, thanks", "Ингээд болоо, баярлалаа"], ["It's all free", "Бүгд үнэгүй"], ["Everything is good", "Бүх юм сайн"]], 0],
  ],
);

/* ───────────── 8. Daily life ───────────── */

const dayFr = FL(
  "daily-routine-and-weather",
  ["My day and the weather", "Миний өдөр ба цаг агаар"],
  ["Getting up, working, going to bed — and talking about the weather.", "Босох, ажиллах, унтах — мөн цаг агаарын тухай ярих."],
  14,
  [
    T(
      "A day",
      "Нэг өдөр",
      "Many daily actions use reflexive verbs with me, te, se (myself, yourself…), which you will study in detail at A2:\nJe me lève à sept heures (I get up), je me douche, je prends le petit-déjeuner, je vais au travail en bus, je travaille de neuf heures à dix-sept heures, je rentre à la maison, je dîne, je regarde la télé, je me couche à onze heures (I go to bed).\nTime words: le matin (morning), l'après-midi (afternoon), le soir (evening), la nuit (night), d'abord (first), ensuite / puis (then), enfin (finally).",
      "Өдөр тутмын олон үйлдэлд me, te, se (өөрийгөө) бүхий өөртөө чиглэсэн үйл үг хэрэглэдэг бөгөөд A2-т нарийн үзнэ:\nJe me lève à sept heures (Би долоон цагт босдог), je me douche (шүршүүрт ордог), je prends le petit-déjeuner (өглөөний цай уудаг), je vais au travail en bus (автобусаар ажилдаа явдаг), je travaille de neuf heures à dix-sept heures (9-өөс 17 цаг хүртэл ажилладаг), je rentre à la maison (гэртээ харьдаг), je dîne (оройн хоол иддэг), je regarde la télé (зурагт үздэг), je me couche à onze heures (11 цагт унтдаг).\нЦаг заах үгс: le matin (өглөө), l'après-midi (үдээс хойш), le soir (орой), la nuit (шөнө), d'abord (эхлээд), ensuite / puis (дараа нь), enfin (эцэст нь).",
    ),
    T(
      "The weather",
      "Цаг агаар",
      "French talks about the weather with il fait (literally “it makes”): Il fait beau (it's nice), il fait chaud (hot), il fait froid (cold), il fait −30 °C ! Also: il pleut (it's raining), il neige (it's snowing), il y a du vent (it's windy), il y a du soleil (it's sunny).\nSeasons: le printemps (spring — au printemps), l'été (summer — en été), l'automne (autumn — en automne), l'hiver (winter — en hiver).",
      "Франц хэлэнд цаг агаарыг il fait (шууд утга нь «энэ хийдэг»)-ээр илэрхийлнэ: Il fait beau (цаг сайхан байна), il fait chaud (халуун), il fait froid (хүйтэн), il fait −30 °C ! Мөн: il pleut (бороо орж байна), il neige (цас орж байна), il y a du vent (салхитай), il y a du soleil (нартай).\нУлирал: le printemps (хавар — au printemps), l'été (зун — en été), l'automne (намар — en automne), l'hiver (өвөл — en hiver).",
    ),
  ],
  [
    ["je me lève", "жө мө лэв", "I get up", "би босдог"],
    ["je me couche", "жө мө куш", "I go to bed", "би унтдаг"],
    ["le matin / le soir", "лө матэн / лө суар", "morning / evening", "өглөө / орой"],
    ["il fait froid", "иль фэ фруа", "it's cold", "хүйтэн байна"],
    ["il pleut", "иль плө", "it's raining", "бороо орж байна"],
    ["l'hiver (m)", "ливэр", "winter", "өвөл"],
  ],
  [
    ["En hiver, à Oulan-Bator, il fait très froid.", "ан нивэр, а улан-батор, иль фэ трэ фруа", "In winter it is very cold in Ulaanbaatar.", "Өвөл Улаанбаатарт маш хүйтэн байдаг."],
    ["Je me lève à six heures et demie.", "жө мө лэв а сиз өр э дөми", "I get up at half past six.", "Би зургаан цаг хагаст босдог."],
    ["D'abord je travaille, ensuite je fais du sport.", "дабор жө травай, ансюит жө фэ дү спор", "First I work, then I do sport.", "Эхлээд ажиллаад, дараа нь спорт хийдэг."],
  ],
  [
    ["“It's nice weather” is…", "“Цаг сайхан байна” бол…", ["Il fait beau.", "Il est beau.", "Il a beau."], 0],
    ["“in summer” is…", "“зун” (зундаа) бол…", ["en été", "au été", "dans été"], 0],
    ["“je me couche” means…", "“je me couche” гэдэг нь…", [["I go to bed", "би унтдаг"], ["I get up", "би босдог"], ["I take a shower", "би шүршүүрт ордог"]], 0],
    ["“il neige” means…", "“il neige” гэдэг нь…", [["it's snowing", "цас орж байна"], ["it's raining", "бороо орж байна"], ["it's windy", "салхитай байна"]], 0],
  ],
);

const questionsFr = FL(
  "asking-simple-questions",
  ["Asking questions", "Асуулт асуух"],
  ["Three ways to ask, and the question words.", "Асуух гурван арга, асуух үгс."],
  14,
  [
    T(
      "Three ways to ask a yes/no question",
      "Тийм/үгүй асуултын гурван арга",
      "1. Rising intonation (most common in speech): Tu parles français ?\n2. Est-ce que at the start (neutral, always correct): Est-ce que tu parles français ?\n3. Inversion (formal and written): Parles-tu français ? Parlez-vous français ? With il/elle add -t- between two vowels: Parle-t-il français ?\nAnswers: oui (yes), non (no), and si = “yes” to a negative question: Tu ne parles pas français ? — Si ! (Yes, I do!)",
      "1. Аялгыг өсгөх (ярианд хамгийн түгээмэл): Tu parles français ?\n2. Эхэнд нь Est-ce que (саармаг, үргэлж зөв): Est-ce que tu parles français ?\n3. Урвуу байрлал (албан, бичгийн): Parles-tu français ? Parlez-vous français ? il/elle-тэй хоёр эгшгийн хооронд -t- нэмнэ: Parle-t-il français ?\нХариулт: oui (тийм), non (үгүй), мөн үгүйсгэсэн асуултад «тийм» гэвэл si: Tu ne parles pas français ? — Si ! (Үгүй ээ, ярьдаг!)",
    ),
    T(
      "Question words",
      "Асуух үгс",
      "qui (who), que / quoi (what), où (where), quand (when), comment (how), pourquoi (why — answer parce que, because), combien (how much / many), quel / quelle / quels / quelles (which, what — agrees with the noun).\n• Où est la gare ? • Qu'est-ce que tu fais ? (What are you doing?) • Tu fais quoi ? (informal) • Quand est-ce que le train part ? • Quel est ton nom ? • Quelle heure est-il ?",
      "qui (хэн), que / quoi (юу), où (хаана), quand (хэзээ), comment (яаж), pourquoi (яагаад — хариулт нь parce que, учир нь), combien (хэд, хэчнээн), quel / quelle / quels / quelles (аль, ямар — нэр үгтэйгээ зохицно).\n• Où est la gare ? (Галт тэрэгний буудал хаана вэ?) • Qu'est-ce que tu fais ? (Чи юу хийж байна?) • Tu fais quoi ? (дотно) • Quand est-ce que le train part ? (Галт тэрэг хэзээ хөдлөх вэ?) • Quel est ton nom ? • Quelle heure est-il ?",
    ),
  ],
  [
    ["qui", "ки", "who", "хэн"],
    ["où", "у", "where", "хаана"],
    ["quand", "кан", "when", "хэзээ"],
    ["pourquoi", "пуркуа", "why", "яагаад"],
    ["parce que", "парс кө", "because", "учир нь"],
    ["est-ce que", "эс кө", "(question marker)", "(асуултын хэлбэр)"],
  ],
  [
    ["Est-ce que vous habitez ici ?", "эс кө ву забитэ иси", "Do you live here?", "Та энд амьдардаг уу?"],
    ["Pourquoi tu apprends le français ? — Parce que j'aime Paris.", "пуркуа тү апран лө франсэ — парс кө жэм пари", "Why are you learning French? — Because I love Paris.", "Чи яагаад франц хэл сурч байна? — Учир нь би Парист дуртай."],
    ["Tu n'as pas faim ? — Si, j'ai très faim !", "тү на па фэн — си, жэ трэ фэн", "Aren't you hungry? — Yes, I'm very hungry!", "Чи өлсөөгүй юу? — Өлссөн, маш их!"],
  ],
  [
    ["“Where is the station?” is…", "“Буудал хаана вэ?” бол…", ["Où est la gare ?", "Quand est la gare ?", "Qui est la gare ?"], 0],
    ["“Tu n'aimes pas le thé ?” — Yes, I do! —", "“Tu n'aimes pas le thé ?” — Үгүй ээ, дуртай! —", ["Si !", "Oui !", "Non !"], 0],
    ["The formal inversion of “vous parlez” is…", "“vous parlez”-ийн урвуу хэлбэр…", ["Parlez-vous ?", "Vous-parlez ?", "Parle-vous ?"], 0],
    ["“___ heure est-il ?”", "“___ heure est-il ?”", ["Quelle", "Quel", "Qui"], 0],
    ["“pourquoi” means…", "“pourquoi” гэдэг нь…", [["why", "яагаад"], ["how", "яаж"], ["when", "хэзээ"]], 0],
  ],
);

/* ───────────── 9. Travel ───────────── */

const travelFr = FL(
  "getting-around-and-directions",
  ["Getting around: transport and directions", "Зорчих: тээвэр ба зам"],
  ["The métro, the train, tickets and asking the way.", "Метро, галт тэрэг, тасалбар, зам асуух."],
  14,
  [
    T(
      "Transport",
      "Тээвэр",
      "Use en for most vehicles: en bus, en métro, en train, en voiture, en avion; but à pied (on foot) and à vélo (by bike).\n• Un billet pour Lyon, s'il vous plaît. Un aller simple / un aller-retour (single / return).\n• Le train part de quel quai ? — From which platform does the train leave?\n• Paris has 16 métro lines; you can pay with a card or a phone. The fast trains between cities are the TGV.",
      "Ихэнх тээврийн хэрэгслийн өмнө en хэрэглэнэ: en bus, en métro, en train, en voiture, en avion; харин à pied (явганаар), à vélo (дугуйгаар).\n• Un billet pour Lyon, s'il vous plaît. Un aller simple / un aller-retour (нэг талын / хоёр талын).\n• Le train part de quel quai ? — Галт тэрэг аль тавцангаас хөдлөх вэ?\n• Парист 16 метроны шугам бий; карт эсвэл утсаар төлж болно. Хот хоорондын хурдан галт тэрэг нь TGV.",
    ),
    T(
      "Asking the way",
      "Зам асуух",
      "• Excusez-moi, où est le musée du Louvre ? / Pour aller à la gare, s'il vous plaît ?\n• Allez tout droit (straight on), tournez à gauche (turn left), tournez à droite (turn right), prenez la deuxième rue à droite, traversez le pont (cross the bridge).\n• C'est loin ? — Non, c'est tout près, à cinq minutes à pied.\nPlaces: à côté de (next to), en face de (opposite), devant (in front of), derrière (behind), entre (between).\nà + le = au, à + les = aux: Je vais au musée, aux toilettes, à la banque.",
      "• Excusez-moi, où est le musée du Louvre ? / Pour aller à la gare, s'il vous plaît ? (Буудал руу яаж очих вэ?)\n• Allez tout droit (чигээрээ яв), tournez à gauche (зүүн тийш эргэ), tournez à droite (баруун тийш эргэ), prenez la deuxième rue à droite (баруун талын хоёр дахь гудамжаар), traversez le pont (гүүрээр гар).\n• C'est loin ? (Хол уу?) — Non, c'est tout près, à cinq minutes à pied. (Үгүй, яг ойрхон, явганаар таван минут.)\нБайрлал: à côté de (хажууд), en face de (эсрэг талд), devant (өмнө), derrière (ард), entre (хооронд).\nà + le = au, à + les = aux: Je vais au musée, aux toilettes, à la banque.",
    ),
  ],
  [
    ["le billet", "лө бийе", "ticket", "тасалбар"],
    ["la gare", "ла гар", "railway station", "галт тэрэгний буудал"],
    ["à gauche / à droite", "а гош / а друат", "to the left / to the right", "зүүн тийш / баруун тийш"],
    ["tout droit", "ту друа", "straight on", "чигээрээ"],
    ["loin / près", "луэн / прэ", "far / near", "хол / ойр"],
    ["à pied", "а пье", "on foot", "явганаар"],
  ],
  [
    ["Un aller-retour pour Bordeaux, s'il vous plaît.", "эн налэ-рөтур пур бордо, силь ву плэ", "A return ticket to Bordeaux, please.", "Бордо руу хоёр талын тасалбар өгөөч."],
    ["Pour aller à la tour Eiffel, s'il vous plaît ?", "пур алэ а ла тур эфэль, силь ву плэ", "How do I get to the Eiffel Tower, please?", "Эйфелийн цамхаг руу яаж очих вэ?"],
    ["Tournez à droite, la banque est en face de la poste.", "турнэ а друат, ла банк э ан фас дө ла пост", "Turn right, the bank is opposite the post office.", "Баруун тийш эргэ, банк шуудангийн эсрэг талд байна."],
  ],
  [
    ["“by train” is…", "“галт тэргээр” бол…", ["en train", "à train", "par le train de"], 0],
    ["“Je vais ___ musée.”", "“Je vais ___ musée.”", ["au", "à le", "à la"], 0],
    ["“tournez à gauche” means…", "“tournez à gauche” гэдэг нь…", [["turn left", "зүүн тийш эргэ"], ["turn right", "баруун тийш эргэ"], ["go straight on", "чигээрээ яв"]], 0],
    ["“un aller-retour” is…", "“un aller-retour” бол…", [["a return ticket", "хоёр талын тасалбар"], ["a single ticket", "нэг талын тасалбар"], ["a timetable", "хуваарь"]], 0],
  ],
);

const hotelFr = FL(
  "at-the-hotel",
  ["At the hotel", "Зочид буудалд"],
  ["Book a room, check in and solve a small problem.", "Өрөө захиалах, бүртгүүлэх, жижиг асуудал шийдэх."],
  12,
  [
    T(
      "Checking in",
      "Бүртгүүлэх",
      "• J'ai une réservation au nom de Batbayar. — I have a booking in the name of Batbayar.\n• Vous avez une chambre pour deux nuits ? — Do you have a room for two nights?\n• Une chambre simple / double, avec salle de bains. • Le petit-déjeuner est compris ? — Is breakfast included?\n• Le wifi, c'est quel code ? • À quelle heure faut-il libérer la chambre ? — What time is check-out?\n• Il y a un problème : la douche ne marche pas / il n'y a pas de serviettes. — The shower doesn't work / there are no towels.",
      "• J'ai une réservation au nom de Batbayar. — Батбаяр нэр дээр захиалга байгаа.\n• Vous avez une chambre pour deux nuits ? — Хоёр шөнийн өрөө байна уу?\n• Une chambre simple / double, avec salle de bains. — Нэг / хоёр хүний, угаалгын өрөөтэй өрөө. • Le petit-déjeuner est compris ? — Өглөөний цай багтсан уу?\n• Le wifi, c'est quel code ? — Wifi-ийн нууц үг юу вэ? • À quelle heure faut-il libérer la chambre ? — Өрөөгөө хэдэн цагт суллах вэ?\n• Il y a un problème : la douche ne marche pas / il n'y a pas de serviettes. — Асуудал гарлаа: шүршүүр ажиллахгүй байна / алчуур алга.",
    ),
    N(
      "French floors: le rez-de-chaussée is the ground floor and le premier étage is the floor above it (Mongolian 2-р давхар).",
      "Францын давхар: le rez-de-chaussée бол газрын давхар, le premier étage бол түүний дээрх давхар (манайхаар 2-р давхар).",
    ),
  ],
  [
    ["la chambre", "ла шамбр", "(bed)room", "өрөө"],
    ["la réservation", "ла рэзэрвасьон", "booking", "захиалга"],
    ["la clé", "ла клэ", "key", "түлхүүр"],
    ["compris", "компри", "included", "багтсан"],
    ["la serviette", "ла сэрвьет", "towel", "алчуур"],
    ["le rez-de-chaussée", "лө рэ-дө-шосэ", "ground floor", "газрын давхар"],
  ],
  [
    ["Bonsoir, j'ai une réservation pour trois nuits.", "бонсуар, жэ үн рэзэрвасьон пур труа нюи", "Good evening, I have a booking for three nights.", "Оройн мэнд, би гурван шөнийн захиалгатай."],
    ["Votre chambre est au deuxième étage.", "вотр шамбр э то дөзьем этаж", "Your room is on the second floor.", "Таны өрөө хоёрдугаар давхарт (манайхаар 3-р давхарт) байна."],
    ["Excusez-moi, le chauffage ne marche pas.", "экскүзэ муа, лө шофаж нө марш па", "Excuse me, the heating doesn't work.", "Уучлаарай, халаалт ажиллахгүй байна."],
  ],
  [
    ["“Le petit-déjeuner est compris ?” asks if…", "“Le petit-déjeuner est compris ?” гэдэг нь… асууж байна", [["breakfast is included", "өглөөний цай багтсан эсэхийг"], ["breakfast is ready", "цай бэлэн эсэхийг"], ["breakfast is expensive", "цай үнэтэй эсэхийг"]], 0],
    ["“le premier étage” is, in Mongolian terms…", "“le premier étage” манайхаар…", [["the 2nd floor", "2-р давхар"], ["the 1st floor", "1-р давхар"], ["the basement", "зоорь"]], 0],
    ["“la douche ne marche pas” means…", "“la douche ne marche pas” гэдэг нь…", [["the shower doesn't work", "шүршүүр ажиллахгүй байна"], ["the shower is free", "шүршүүр сул байна"], ["there is no shower", "шүршүүр байхгүй"]], 0],
  ],
);

/* ───────────── 10. Review and assessment ───────────── */

const conversationFr = FL(
  "review-a-first-conversation",
  ["Review: a whole conversation", "Давтлага: бүтэн яриа"],
  ["Read and listen to a full conversation in a Paris café, then check yourself.", "Парисын кафед болсон бүтэн яриаг уншиж, сонсоод өөрийгөө шалга."],
  15,
  [
    T(
      "Au café",
      "Кафед",
      "Serveur : Bonjour, Madame. Qu'est-ce que vous prenez ?\nSaraa : Bonjour ! Je voudrais un café crème et un croissant, s'il vous plaît.\nServeur : Très bien. Vous êtes en vacances ?\nSaraa : Oui, je suis mongole. J'habite à Oulan-Bator. Je suis à Paris pour une semaine.\nServeur : La Mongolie ! Il fait froid là-bas, non ?\nSaraa : Oui, en hiver il fait très froid, mais il y a toujours du soleil.\nServeur : Et vous parlez très bien français !\nSaraa : Merci, j'apprends depuis six mois. L'addition, s'il vous plaît ?\nServeur : Ça fait cinq euros quarante.\nSaraa : Voilà. Merci, bonne journée !\nServeur : Merci à vous, au revoir !",
      "Зөөгч: Сайн байна уу, хатагтай. Юу авах вэ?\нСараа: Сайн байна уу! Сүүтэй кофе, нэг круассан авмаар байна.\нЗөөгч: Сайн байна. Та амарч яваа юу?\нСараа: Тийм, би монгол хүн. Улаанбаатарт амьдардаг. Парист нэг долоо хоног байна.\нЗөөгч: Монгол! Тэнд хүйтэн байдаг биз дээ?\нСараа: Тийм, өвөл маш хүйтэн, гэхдээ үргэлж нартай.\нЗөөгч: Та франц хэлээр их сайн ярьдаг юм байна!\нСараа: Баярлалаа, зургаан сар сурч байна. Тооцоогоо өгөх үү?\нЗөөгч: Таван евро дөчин цент болж байна.\нСараа: Энэ байна. Баярлалаа, өдрийг сайхан өнгөрүүлээрэй!\нЗөөгч: Танд баярлалаа, баяртай!",
    ),
    N(
      "Listen to the example sentences below, then read the dialogue aloud. Notice: vous (polite) all the time, Madame, and Bonjour / Bonne journée at the start and the end.",
      "Доорх жишээ өгүүлбэрүүдийг сонсоод харилцан яриаг чангаар уншаарай. Анхаар: үргэлж vous (эелдэг), Madame, эхэнд нь Bonjour, төгсгөлд нь Bonne journée.",
    ),
  ],
  [
    ["le serveur / la serveuse", "лө сэрвөр / ла сэрвөз", "waiter / waitress", "зөөгч"],
    ["les vacances (f pl)", "лэ ваканс", "holidays", "амралт"],
    ["une semaine", "үн сөмэн", "a week", "долоо хоног"],
    ["toujours", "тужур", "always", "үргэлж"],
    ["depuis", "дөпюи", "since, for (time)", "…-аас хойш"],
    ["voilà", "вуала", "here it is; there you are", "энэ байна"],
  ],
  [
    ["Qu'est-ce que vous prenez ?", "кэс кө ву прөнэ", "What will you have?", "Та юу авах вэ?"],
    ["Je suis à Paris pour une semaine.", "жө сүи за пари пур үн сөмэн", "I'm in Paris for a week.", "Би Парист нэг долоо хоног байна."],
    ["J'apprends le français depuis six mois.", "жапран лө франсэ дөпюи си муа", "I have been learning French for six months.", "Би франц хэлийг зургаан сар сурч байна."],
  ],
  [
    ["What does Saraa order?", "Сараа юу захиалсан бэ?", [["a coffee with milk and a croissant", "сүүтэй кофе, круассан"], ["a tea and a baguette", "цай, багет"], ["water and a cake", "ус, бялуу"]], 0],
    ["How long is Saraa in Paris?", "Сараа Парист хэр удаан байх вэ?", [["one week", "нэг долоо хоног"], ["six months", "зургаан сар"], ["one day", "нэг өдөр"]], 0],
    ["How much does she pay?", "Тэр хэдийг төлөх вэ?", ["5,40 €", "4,50 €", "15,40 €"], 0],
    ["“J'apprends depuis six mois” means…", "“J'apprends depuis six mois” гэдэг нь…", [["I've been learning for six months", "Зургаан сар сурч байна"], ["I'll learn for six months", "Зургаан сар сурна"], ["I learned six months ago", "Зургаан сарын өмнө сурсан"]], 0],
  ],
);

const assessmentFr = FL(
  "a1-assessment",
  ["A1 assessment", "A1 шалгалт"],
  ["Twelve questions on everything in the course. Pass with 70%.", "Сургалтын бүх агуулгаар арван хоёр асуулт. 70%-иар тэнцэнэ."],
  25,
  [
    T(
      "Before you start",
      "Эхлэхийн өмнө",
      "This test covers pronunciation, greetings, numbers and time, articles and gender, être, avoir and the present tense, adjectives, family, food, daily life, questions and travel. Take your time; you can repeat it. If you score under 70%, go back to the lessons named in the explanations.",
      "Энэ шалгалт дуудлага, мэндчилгээ, тоо, цаг, тийн үг ба хүйс, être, avoir, одоо цаг, тэмдэг нэр, гэр бүл, хоол, өдөр тутам, асуулт, аяллын сэдвийг хамарна. Яаралгүй хийгээрэй; дахин өгч болно. 70%-иас доош авбал холбогдох хичээлүүд рүү эргэн ороорой.",
    ),
  ],
  [],
  [],
  [
    ["How is “merci” read?", "“merci”-г хэрхэн унших вэ?", ["мэрси", "мэрки", "мэрсай"], 0],
    ["You meet your new boss. You say…", "Шинэ даргатайгаа уулзахдаа…", ["Bonjour, Madame. Enchanté.", "Salut, ça va ?", "Bonne nuit !"], 0],
    ["“quatre-vingt-quinze” is…", "“quatre-vingt-quinze” бол…", ["95", "85", "75"], 0],
    ["“the university” (université, f) is…", "“их сургууль” (université, эм) тодорхой хэлбэрээр…", ["l'université", "la université", "le université"], 0],
    ["“Elle ___ 30 ans.”", "“Elle ___ 30 ans.”", ["a", "est", "as"], 0],
    ["“Nous ___ à Paris.” (habiter)", "“Nous ___ à Paris.” (habiter)", ["habitons", "habitez", "habitent"], 0],
    ["“a green car” (voiture, f) is…", "“ногоон машин” (voiture, эм) бол…", ["une voiture verte", "une verte voiture", "un voiture vert"], 0],
    ["“my parents” is…", "“миний эцэг эх” бол…", ["mes parents", "mon parents", "ma parents"], 0],
    ["“Je ne mange pas ___ viande.”", "“Je ne mange pas ___ viande.”", ["de", "de la", "du"], 0],
    ["“It's cold” is…", "“Хүйтэн байна” бол…", ["Il fait froid.", "Il est froid.", "J'ai froid il."], 0],
    ["“Where do you live?” (vous) is…", "“Та хаана амьдардаг вэ?” бол…", ["Où habitez-vous ?", "Quand habitez-vous ?", "Qui habitez-vous ?"], 0],
    ["“Turn right” is…", "“Баруун тийш эргэ” бол…", ["Tournez à droite.", "Tournez à gauche.", "Allez tout droit."], 0],
  ],
);

const modules = varyAnswers([
  mod(1, "welcome", ["Welcome to French", "Франц хэлэнд тавтай морил"], ["Why French, and how the course works.", "Яагаад франц хэл, сургалт хэрхэн явагдах вэ."], [whyFrench]),
  mod(2, "alphabet-and-pronunciation", ["The Alphabet and Pronunciation", "Цагаан толгой ба дуудлага"], ["Read any French word.", "Ямар ч франц үг уншиж сурах."], [alphabetFr]),
  mod(3, "greetings-and-introductions", ["Greetings and Introductions", "Мэндчилгээ ба танилцах"], ["Hello, tu and vous, introductions and polite words.", "Мэндчилгээ, tu ба vous, танилцах, эелдэг үгс."], [bonjourFr, introduceFr, politeFr]),
  mod(4, "numbers-dates-and-time", ["Numbers, Dates and Time", "Тоо, огноо, цаг"], ["Numbers to 100, days, months and the clock.", "100 хүртэлх тоо, гараг, сар, цаг."], [numbersFr, timeFr]),
  mod(5, "grammar-foundations", ["Grammar Foundations", "Дүрмийн үндэс"], ["Gender and articles, être and avoir, the present tense and adjectives.", "Хүйс ба тийн үг, être ба avoir, одоо цаг, тэмдэг нэр."], [genderFr, etreAvoirFr, presentFr, adjectivesFr]),
  mod(6, "people-and-family", ["People and Family", "Хүмүүс ба гэр бүл"], ["Family and possessives.", "Гэр бүл ба харьяалах үг."], [familyFr]),
  mod(7, "food-and-shopping", ["Food and Shopping", "Хоол ба дэлгүүр"], ["The café, the bakery, the market and the restaurant.", "Кафе, талхны газар, зах, ресторан."], [cafeFr, marketFr]),
  mod(8, "daily-life-and-questions", ["Daily Life and Questions", "Өдөр тутам ба асуулт"], ["Your day, the weather and asking questions.", "Таны өдөр, цаг агаар, асуулт асуух."], [dayFr, questionsFr]),
  mod(9, "travel", ["Travel", "Аялал"], ["Transport, directions and the hotel.", "Тээвэр, зам, зочид буудал."], [travelFr, hotelFr]),
  mod(10, "review-and-a1-assessment", ["Review and A1 Assessment", "Давтлага ба A1 шалгалт"], ["A full conversation and the final test.", "Бүтэн яриа ба төгсгөлийн шалгалт."], [conversationFr, assessmentFr]),
]).map((m) => ({ ...m, lessons: m.lessons.map((l) => (l.slug === "a1-assessment" && l.quiz ? { ...l, quiz: { ...l.quiz, title: bi("A1 assessment", "A1 шалгалт"), passPercent: 70 } } : l)) }));

export const frenchA1: Course = {
  slug: "french-for-beginners-a1",
  category: "french",
  subject: "fr",
  level: "A1",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("French for Beginners — A1", "Франц хэлний анхан шат — A1"),
  subtitle: bi("Sounds Mongolian already has, everyday phrases, être, avoir and the present tense.", "Монгол хэлэнд байдаг авиа, өдөр тутмын хэллэг, être, avoir, одоо цаг."),
  description: bi(
    "A first course in French for Mongolian speakers, with explanations in English and Mongolian. French has the vowels ү and ө that you already know, so your accent can be good from the start. Learn the alphabet and pronunciation, greetings with tu and vous, numbers, dates and time, gender and articles, être and avoir, the present tense, adjectives and simple questions, and handle family, the café and the market, daily life and travel, finishing with an A1 assessment. Every word has a reading guide and every example can be heard.",
    "Монгол хэлтэй хүмүүст зориулсан франц хэлний анхан шатны сургалт, тайлбар нь англи, монгол хэлээр. Франц хэлэнд таны мэдэх ү, ө эгшиг бий тул эхнээсээ сайн дуудлагатай болж чадна. Цагаан толгой ба дуудлага, tu, vous-тэй мэндчилгээ, тоо, огноо, цаг, хүйс ба тийн үг, être ба avoir, одоо цаг, тэмдэг нэр, энгийн асуултыг сурч, гэр бүл, кафе ба зах, өдөр тутам, аялалд харилцаж сураад A1 шалгалтаар төгсөнө. Үг бүр дуудлагын заавартай, жишээ бүрийг сонсож болно.",
  ),
  image: "/images/french/seine-eiffel.jpg",
  imageAlt: bi("The Seine and the Eiffel Tower in Paris", "Парисын Сена мөрөн ба Эйфелийн цамхаг"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Read and pronounce French, including nasal vowels and liaison", "Хамрын эгшиг, холбоог оролцуулан франц үгийг зөв уншиж, дуудах"),
    bi("Greet people with tu and vous, introduce yourself and ask simple questions", "tu, vous-ийг зөв хэрэглэн мэндэлж, өөрийгөө танилцуулж, энгийн асуулт асуух"),
    bi("Use gender, articles, être, avoir and present-tense verbs", "Хүйс, тийн үг, être, avoir, одоо цагийн үйл үгийг хэрэглэх"),
    bi("Order in a café, shop at the market and find your way in France", "Кафед захиалах, захаас худалдан авах, Францад замаа олох"),
  ],
  price: { usd: 25, mnt: 87000 },
  modules,
};
