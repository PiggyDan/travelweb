import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * German — C2 (Mastery, Goethe-Zertifikat C2 level), modules 9–10, for Mongolian speakers. To be checked by a German teacher.
 * The reading column gives an approximate pronunciation in Mongolian Cyrillic.
 */

/* ───────────── Module 9: Literary translation ───────────── */

const m9 = [
  L(
    "gc2-uebersetzen-prosa",
    ["Translating prose", "Зохиол орчуулах"],
    ["Faithful or free? Sentence rhythm, word order and the voice of the author.", "Үнэнч үү, чөлөөтэй юу? Өгүүлбэрийн хэмнэл, үгийн дараалал, зохиолчийн дуу хоолой."],
    30,
    [
      T(
        "Two classic positions",
        "Хоёр сонгодог байр суурь",
        "In 1813 Friedrich Schleiermacher described two ways of translating: „Entweder der Übersetzer lässt den Schriftsteller möglichst in Ruhe und bewegt den Leser ihm entgegen, oder er lässt den Leser möglichst in Ruhe und bewegt den Schriftsteller ihm entgegen.“\n• Verfremdung (foreignising): keep the strangeness of the original — the reader feels it is a translation.\n• Einbürgerung (domesticating): make the text sound as if it were written in the target language.\n\nNeither is „right“. A translation of Kafka into Mongolian that sounds completely Mongolian loses Kafka's cold, bureaucratic German; one that copies every German structure becomes unreadable.\n\nKey problems in German → Mongolian prose:\n• Word order: German verb brackets vs. Mongolian verb-final order — Mongolian is actually closer to German subordinate clauses!\n• Long German sentences (Thomas Mann, Kleist) — split them or keep the breathless effect?\n• Address: du / Sie → чи / та; the moment two characters switch from Sie to du (Duzen) is a dramatic event and must be marked.",
        "1813 онд Фридрих Шлейермахер орчуулгын хоёр арга тодорхойлсон: „Орчуулагч зохиолчийг аль болох тайван орхиж, уншигчийг түүн рүү хөдөлгөдөг, эсвэл уншигчийг аль болох тайван орхиж, зохиолчийг түүн рүү хөдөлгөдөг.“\n• Verfremdung (харийн шинжийг хадгалах): эх бичвэрийн өвөрмөц байдлыг хадгална — уншигч орчуулга гэдгийг мэдэрнэ.\n• Einbürgerung (нутагшуулах): бичвэрийг зорилтот хэлээр бичсэн мэт болгоно.\n\nАль нь ч „зөв“ биш. Кафкаг бүрэн монгол сонсогдохоор орчуулбал түүний хүйтэн, хүнд суртлын герман хэл алга болно; герман бүтэц бүрийг хуулбал уншигдахын аргагүй болно.\n\nГерман → монгол зохиолын гол бэрхшээл:\n• Үгийн дараалал: германы үйл үгийн хаалт ба монгол хэлний үйл үг төгсгөлд байх дараалал — монгол хэл үнэндээ германы гишүүн өгүүлбэртэй илүү ойр!\n• Урт герман өгүүлбэр (Томас Манн, Клейст) — хуваах уу, амьсгаа давчдах нөлөөг хадгалах уу?\n• Хандлага: du / Sie → чи / та; хоёр дүр Sie-ээс du руу шилжих мөч (Duzen) бол драмын үйл явдал бөгөөд үүнийг тэмдэглэх ёстой.",
      ),
      T(
        "Practice: Kafka's first sentence",
        "Дасгал: Кафкагийн эхний өгүүлбэр",
        "„Als Gregor Samsa eines Morgens aus unruhigen Träumen erwachte, fand er sich in seinem Bett zu einem ungeheueren Ungeziefer verwandelt.“ (Die Verwandlung, 1915)\n\nTranslator's questions:\n• „eines Morgens“ — a fairy-tale tone („нэгэн өглөө“) — keep it.\n• „unruhige Träume“ — „түгшүүртэй зүүд“ or „тайван бус зүүд“?\n• „Ungeziefer“ — not a specific insect! It means vermin, a creature unworthy of life (originally: an animal unfit for sacrifice). Kafka even told his publisher that the insect must not be drawn. „Хорхой“ is too small, „шавж“ too scientific; many translators choose „жигшүүрт амьтан“ or „аймшигт хорхой“ — each is an interpretation.\n• The Mongolian verb-final structure fits well: „... сэрэхдээ орон дээрээ ... болон хувирсныг мэдэв.“",
        "„Als Gregor Samsa eines Morgens aus unruhigen Träumen erwachte, fand er sich in seinem Bett zu einem ungeheueren Ungeziefer verwandelt.“ (Хувирал, 1915)\n\nОрчуулагчийн асуултууд:\n• „eines Morgens“ — үлгэрийн өнгө аяс („нэгэн өглөө“) — хадгал.\n• „unruhige Träume“ — „түгшүүртэй зүүд“ үү, „тайван бус зүүд“ үү?\n• „Ungeziefer“ — тодорхой шавж биш! Хортон амьтан, амьдрах эрхгүй амьтан гэсэн утгатай (анх: тахилд тохирохгүй амьтан). Кафка хэвлэгчдээ шавжийг зурж болохгүй гэж хүртэл хэлсэн. „Хорхой“ хэт жижиг, „шавж“ хэт шинжлэх ухааны; олон орчуулагч „жигшүүрт амьтан“ эсвэл „аймшигт хорхой“-г сонгодог — тус бүр нь тайлбар юм.\n• Монгол хэлний үйл үг төгсгөлд байх бүтэц сайн тохирно: „... сэрэхдээ орон дээрээ ... болон хувирсныг мэдэв.“",
      ),
      N("There is no single correct translation. Write two versions of Kafka's sentence — one close, one free — and explain your choices in three sentences. That is exactly what C2 mediation tasks ask.", "Цорын ганц зөв орчуулга гэж байдаггүй. Кафкагийн өгүүлбэрийг хоёр хувилбараар — нэг нь ойр, нөгөө нь чөлөөтэй — орчуулж, сонголтоо гурван өгүүлбэрээр тайлбарла. C2-ийн зуучлалын даалгавар яг үүнийг шаарддаг."),
    ],
    [
      ["die Übersetzung", "ди үбэрзэцунг", "translation", "орчуулга"],
      ["wörtlich", "вөртлих", "literal", "үгчилсэн"],
      ["frei", "фрай", "free", "чөлөөтэй"],
      ["die Verfremdung", "ди фэрфрэмдунг", "foreignisation", "харийн шинжийг хадгалах"],
      ["das Ungeziefer", "дас унгэцийфэр", "vermin", "хортон амьтан"],
      ["der Ausgangstext", "дэр аусгангстэкст", "source text", "эх бичвэр"],
    ],
    [
      ["Jede Übersetzung ist eine Interpretation.", "йээдэ үбэрзэцунг ист айнэ интэрпрэтациоон", "Орчуулга бүр тайлбар юм."],
      ["Eine zu wörtliche Übersetzung klingt hölzern.", "айнэ цу вөртлихэ үбэрзэцунг клингт хёльцэрн", "Хэт үгчилсэн орчуулга модон сонсогддог."],
      ["Der Übersetzer muss sich für eine Lösung entscheiden.", "дэр үбэрзэцэр мус зих фүр айнэ лёозунг энтшайдэн", "Орчуулагч нэг шийдлийг сонгох ёстой."],
      ["Der Ton des Originals soll erhalten bleiben.", "дэр тоон дэс оригинаальс золь эрхальтэн блайбэн", "Эх зохиолын өнгө аяс хадгалагдах ёстой."],
    ],
    [
      ["Schleiermacher described the choice between…", "Шлейермахер … -ын хоорондын сонголтыг тодорхойлсон", ["prose and poetry", "moving the reader or moving the author", "German and Latin", "speaking and writing"], 1],
      ["Kafka's „Ungeziefer“ is…", "Кафкагийн „Ungeziefer“ бол…", ["a specific beetle", "vague vermin, unworthy of life", "a bird", "a dog"], 1],
      ["A switch from „Sie“ to „du“ in a novel…", "Романд „Sie“-ээс „du“ руу шилжих нь…", ["is unimportant", "marks a change in the relationship", "is a printing error", "only happens in letters"], 1],
      ["„wörtlich“ means…", "„wörtlich“ гэдэг нь…", ["literal", "wordy", "worthy", "worldly"], 0],
    ],
  ),
  L(
    "gc2-uebersetzen-lyrik",
    ["Translating poetry", "Яруу найраг орчуулах"],
    ["Rhyme, metre or meaning? Goethe's „Wandrers Nachtlied“ and Mongolian alliteration.", "Холбоц, хэмжээ үү, утга уу? Гётегийн „Аянчны шөнийн дуу“ ба монгол толгой холбоц."],
    30,
    [
      T(
        "What can be saved?",
        "Юуг хадгалж болох вэ?",
        "A poem is meaning + sound + form. A translation rarely keeps all three. Options:\n• Prose translation (meaning only, as a help for readers of the original).\n• Formal translation (keeps rhyme and metre, changes images).\n• Nachdichtung (re-creation): a new poem in the target language inspired by the original — many great translations are Nachdichtungen.\n\nMongolian poetry has its own strong form: alliteration at the beginning of lines (толгой холбоц), parallelism, and a fixed number of syllables. German poetry rhymes at the end of lines (Endreim). A translator from German into Mongolian can replace Endreim with толгой холбоц — the same function (music, memory), in the form native to the target language.",
        "Шүлэг бол утга + дуу авиа + хэлбэр. Орчуулга гурвууланг нь ховор хадгална. Сонголтууд:\n• Зохиол орчуулга (зөвхөн утга, эх бичвэрийг уншигчдад туслах зорилготой).\n• Хэлбэрийн орчуулга (холбоц, хэмжээг хадгалж, дүрслэлийг өөрчилнө).\n• Nachdichtung (дахин бүтээл): эх зохиолоос санаа авсан зорилтот хэл дээрх шинэ шүлэг — агуу орчуулгын олонх нь Nachdichtung байдаг.\n\nМонгол яруу найраг өөрийн хүчтэй хэлбэртэй: мөрийн эхний холбоц (толгой холбоц), зэрэгцүүлэл, тогтсон тооны үе. Герман яруу найраг мөрийн төгсгөлд холбоцтой (Endreim). Германаас монгол руу орчуулагч Endreim-ийг толгой холбоцоор сольж болно — ижил үүрэг (хөгжим, санах ой), зорилтот хэлний уугуул хэлбэрээр.",
      ),
      T(
        "Practice: Goethe, 1780",
        "Дасгал: Гёте, 1780",
        "„Über allen Gipfeln\nIst Ruh,\nIn allen Wipfeln\nSpürest du\nKaum einen Hauch;\nDie Vögelein schweigen im Walde.\nWarte nur, balde\nRuhest du auch.“\n\nGoethe wrote it in pencil on the wall of a hunting hut on the Kickelhahn near Ilmenau. Eight short lines, rhyme pattern abab cddc, the rhythm slows down like falling asleep — and the last line („Ruhest du auch“) hints at death.\n\nTranslator's challenges: Gipfeln / Wipfeln (mountain peaks / treetops) rhyme perfectly in German; „Ruh“ / „du“; the archaic „balde“ and „Vögelein“. A Mongolian version could start each pair of lines with the same sound: „Оргил бүрийн дээгүүр / Оршино амар тайван …“",
        "„Über allen Gipfeln\nIst Ruh,\nIn allen Wipfeln\nSpürest du\nKaum einen Hauch;\nDie Vögelein schweigen im Walde.\nWarte nur, balde\nRuhest du auch.“\n(Бүх оргилын дээгүүр / Амар амгалан, / Бүх модны оройд / Чи бараг ч / Салхины амьсгаа мэдрэхгүй; / Шувууд ойд нам гүм. / Хүлээ л дээ, удахгүй / Чи ч бас амрах болно.)\n\nГёте үүнийг Илменаугийн ойролцоох Киккельхан уулан дээрх анчны овоохойн хананд харандаагаар бичсэн. Найман богино мөр, abab cddc холбоц, хэмнэл унтаж буй мэт удааширна — сүүлийн мөр („Ruhest du auch“) үхлийг сануулна.\n\nОрчуулагчийн бэрхшээл: Gipfeln / Wipfeln (уулын оргил / модны орой) герман хэлэнд төгс холбогдоно; „Ruh“ / „du“; хуучинсаг „balde“, „Vögelein“. Монгол хувилбар хос мөр бүрийг ижил авиагаар эхлүүлж болно: „Оргил бүрийн дээгүүр / Оршино амар тайван …“",
      ),
      N("„Wandrers Nachtlied II“ has been translated into almost every language — the Russian version by Lermontov („Горные вершины…“) is itself a classic. Compare it with the German if you know Russian.", "„Аянчны шөнийн дуу II“ бараг бүх хэлээр орчуулагдсан — Лермонтовын орос хувилбар („Горные вершины…“) өөрөө сонгодог болсон. Орос хэл мэддэг бол германтай нь харьцуул."),
    ],
    [
      ["der Reim", "дэр райм", "rhyme", "холбоц"],
      ["das Versmaß", "дас фэрсмаас", "metre", "шүлгийн хэмжээ"],
      ["die Nachdichtung", "ди наахдихтунг", "poetic re-creation", "яруу найргийн дахин бүтээл"],
      ["der Gipfel", "дэр гипфэль", "peak, summit", "оргил"],
      ["der Wipfel", "дэр випфэль", "treetop", "модны орой"],
      ["der Hauch", "дэр хаух", "breath, whiff", "амьсгаа, сэвшээ"],
    ],
    [
      ["Über allen Gipfeln ist Ruh.", "үбэр аллэн гипфэльн ист руу", "Бүх оргилын дээгүүр амар амгалан."],
      ["Warte nur, balde ruhest du auch.", "вартэ нуур бальдэ руухэст ду аух", "Хүлээ л дээ, удахгүй чи ч бас амрах болно."],
      ["Ein Gedicht lässt sich nie vollständig übersetzen.", "айн гэдихт лэст зих ний фольштэндих үбэрзэцэн", "Шүлгийг хэзээ ч бүрэн орчуулж чадахгүй."],
      ["Die Nachdichtung ist freier als die Übersetzung.", "ди наахдихтунг ист фрайэр альс ди үбэрзэцунг", "Дахин бүтээл орчуулгаас илүү чөлөөтэй."],
    ],
    [
      ["A „Nachdichtung“ is…", "„Nachdichtung“ бол…", ["a word-for-word translation", "a free poetic re-creation", "a dictionary", "a commentary"], 1],
      ["German poetry usually rhymes…", "Герман яруу найраг ихэвчлэн … холбогддог", ["at the start of lines", "at the end of lines", "never", "only in the middle"], 1],
      ["Traditional Mongolian poetry often uses…", "Уламжлалт монгол яруу найраг ихэвчлэн … хэрэглэдэг", ["end rhyme only", "alliteration at the start of lines", "no form", "Latin metres"], 1],
      ["„Wipfel“ means…", "„Wipfel“ гэдэг нь…", ["mountain peak", "treetop", "valley", "river"], 1],
    ],
  ),
  L(
    "gc2-wortspiele-humor",
    ["Wordplay and humour", "Үгээр тоглох ба хошигнол"],
    ["Puns, Teekesselchen and why German jokes are hard to translate.", "Үгийн тоглоом, Teekesselchen, германы онигоо яагаад орчуулахад хэцүү вэ."],
    30,
    [
      T(
        "Types of wordplay",
        "Үгийн тоглоомын төрөл",
        "• Homonyms (Teekesselchen — a children's game of guessing words with two meanings): die Bank (bench / bank), das Schloss (castle / lock), der Strauß (bouquet / ostrich), die Mutter (mother / nut for a screw), der Kiefer / die Kiefer (jaw / pine tree).\n• Literalised idioms: „Ich verstehe nur Bahnhof.“ → advertising: „Ich verstehe nur Bahnhof — und das ist gut so“ (Deutsche Bahn).\n• Compounds: „Ein Unternehmen ohne Kundenservice ist wie ein Schwimmbad ohne Wasser — trockene Angelegenheit.“\n• Headlines (Bild, taz): „Wir sind Papst!“ (2005, when the German Joseph Ratzinger became Pope).\n\nHumour lives in a cultural space: political cabaret (Kabarett), satirical shows (heute-show, Die Anstalt), Loriot's sketches, Heinz Erhardt's wordplay. Ironic understatement and self-mockery are typical, contrary to the cliché „Germans have no humour“.",
        "• Ижил авиатай үг (Teekesselchen — хоёр утгатай үгийг таах хүүхдийн тоглоом): die Bank (сандал / банк), das Schloss (цайз / цоож), der Strauß (баглаа / тэмээн хяруул), die Mutter (ээж / боолтны эрэг), der Kiefer / die Kiefer (эрүү / нарс).\n• Хэлцийг шууд утгаар нь: „Ich verstehe nur Bahnhof.“ (Би юу ч ойлгохгүй байна, шууд утга: Би зөвхөн галт тэрэгний буудлыг ойлгодог) → сурталчилгаа: „Ich verstehe nur Bahnhof — und das ist gut so“ (Deutsche Bahn).\n• Нийлмэл үг: „Үйлчлүүлэгчийн үйлчилгээгүй компани усгүй усан бассейн шиг — хуурай асуудал.“\n• Гарчиг (Bild, taz): „Wir sind Papst!“ (Бид бол Пап лам! — 2005 онд герман Йозеф Ратцингер Пап лам болоход).\n\nХошигнол соёлын орон зайд амьдардаг: улс төрийн кабаре (Kabarett), ёгт шоу (heute-show, Die Anstalt), Лориогийн скетч, Хайнц Эрхардтын үгийн тоглоом. „Германчууд хошин шогийн мэдрэмжгүй“ гэсэн хэвшмэл ойлголтын эсрэгээр ёгт дутуу хэлэлт, өөрийгөө шоолох нь түгээмэл.",
      ),
      T(
        "Strategies for translating jokes",
        "Онигоо орчуулах арга",
        "1. Find an equivalent pun in the target language (best, but rare).\n2. Compensation: lose the pun here, add one elsewhere in the text.\n3. Replace with a different joke with the same function.\n4. Translate literally and add a footnote (kills the joke, but saves the information).\n5. Leave it out (if unimportant).\n\nExample: „Was ist grün und klopft an die Tür? — Ein Klopfsalat.“ (Kopfsalat = lettuce; klopfen = knock). Literally untranslatable. A Mongolian translator would need a different vegetable pun — or explain it.\n\nThe C2 test of real mastery: understanding why a German joke is funny, and being able to explain it in German.",
        "1. Зорилтот хэлэнд ижил үгийн тоглоом олох (хамгийн сайн, гэхдээ ховор).\n2. Нөхөн олговор: энд үгийн тоглоомыг алдаж, бичвэрийн өөр хэсэгт нэмэх.\n3. Ижил үүрэгтэй өөр онигоогоор солих.\n4. Шууд орчуулаад зүүлт тайлбар нэмэх (онигоог алдана, гэхдээ мэдээллийг хадгална).\n5. Орхих (чухал биш бол).\n\nЖишээ: „Was ist grün und klopft an die Tür? — Ein Klopfsalat.“ (Ногоон, хаалга тогшдог юу вэ? — Тогшдог салат. Kopfsalat = байцаан салат; klopfen = тогших). Шууд орчуулах боломжгүй. Монгол орчуулагчид өөр ногооны үгийн тоглоом хэрэгтэй — эсвэл тайлбарлах.\n\nЖинхэнэ эзэмшлийн C2 сорил: германы онигоо яагаад инээдтэйг ойлгож, герман хэлээр тайлбарлаж чадах.",
      ),
      N("Play Teekesselchen in class: one person describes „mein Teekesselchen“ with two meanings („Mein Teekesselchen sitzt im Park — mein Teekesselchen hat dein Geld“) and the others guess: die Bank.", "Ангидаа Teekesselchen тогло: нэг хүн хоёр утгатай „mein Teekesselchen“-ийг тайлбарлана („Миний Teekesselchen цэцэрлэгт хүрээлэнд байдаг — миний Teekesselchen чиний мөнгийг хадгалдаг“), бусад нь таана: die Bank."),
    ],
    [
      ["das Wortspiel", "дас вортшпииль", "pun, wordplay", "үгийн тоглоом"],
      ["der Witz", "дэр виц", "joke", "онигоо"],
      ["die Pointe", "ди поэнтэ", "punchline", "онигооны гол санаа"],
      ["doppeldeutig", "доппэльдойтих", "ambiguous", "давхар утгатай"],
      ["die Fußnote", "ди фуусноотэ", "footnote", "зүүлт тайлбар"],
      ["das Kabarett", "дас кабарээ", "political satire show", "улс төрийн ёгт шоу"],
    ],
    [
      ["Das Wort „Bank“ ist doppeldeutig.", "дас ворт банк ист доппэльдойтих", "„Bank“ гэдэг үг давхар утгатай."],
      ["Die Pointe geht bei der Übersetzung verloren.", "ди поэнтэ гээт бай дэр үбэрзэцунг фэрлоорэн", "Орчуулахад онигооны гол санаа алга болдог."],
      ["Einen Witz zu erklären, tötet ihn.", "айнэн виц цу эрклээрэн тёотэт иин", "Онигоог тайлбарлах нь түүнийг алдаг."],
      ["Wir sind Papst!", "вир зинт паапст", "Бид бол Пап лам!"],
    ],
    [
      ["„das Schloss“ can mean…", "„das Schloss“ … гэсэн утгатай байж болно", ["castle or lock", "bank or bench", "jaw or pine", "mother or nut"], 0],
      ["„Kompensation“ in translating humour means…", "Хошигнол орчуулахад „Kompensation“ гэдэг нь…", ["paying the author", "adding a pun elsewhere to make up for a lost one", "deleting the text", "a footnote"], 1],
      ["„die Pointe“ is…", "„die Pointe“ бол…", ["the punchline", "a pencil", "a point in sports", "a painting"], 0],
      ["„Wir sind Papst!“ was a headline in…", "„Wir sind Papst!“ хэдэн онд гарсан гарчиг вэ?", ["1989", "2005", "2014", "1955"], 1],
    ],
  ),
  L(
    "gc2-untertitel-synchron",
    ["Subtitles and dubbing", "Хадмал ба дуу оруулга"],
    ["Germany is a dubbing country: the craft of audiovisual translation.", "Герман бол дуу оруулгын орон: дүрс-дуу орчуулгын ур чадвар."],
    30,
    [
      T(
        "Synchronisation in Germany",
        "Германы дуу оруулга",
        "Germany, Austria, Italy and Spain traditionally dub foreign films (Synchronfassung); the Netherlands and Scandinavia subtitle (OmU — Original mit Untertiteln). Famous German dubbing voices are celebrities themselves: the same voice speaks for Bruce Willis or Julia Roberts for decades.\n\nThe dubbing translator (Synchronautor) must match:\n• Lip movements (lippensynchron): an „o“ on screen needs a rounded vowel in German.\n• Length: German is often 20–30 % longer than English.\n• Culture: jokes, references, swear words.\n\nA legendary case: the German version of „Die 2“ (The Persuaders, 1972) was so freely rewritten with jokes that it became more popular in Germany than the original in Britain.",
        "Герман, Австри, Итали, Испани уламжлалт ёсоор гадаад кинонд дуу оруулдаг (Synchronfassung); Нидерланд, Скандинав хадмал хэрэглэдэг (OmU — Original mit Untertiteln). Германы алдартай дуу оруулагчид өөрсдөө алдартан: нэг дуу хоолой Брюс Уиллис эсвэл Жулия Робертсыг хэдэн арван жил ярьдаг.\n\nДуу оруулгын орчуулагч (Synchronautor) дараахыг тааруулах ёстой:\n• Уруулын хөдөлгөөн (lippensynchron): дэлгэц дээрх „o“-д герман хэлэнд дугуй эгшиг хэрэгтэй.\n• Урт: герман хэл англиас ихэвчлэн 20–30 %-иар урт.\n• Соёл: онигоо, ишлэл, хараал.\n\nДомогт жишээ: „Die 2“ (The Persuaders, 1972)-ийн герман хувилбарыг онигоогоор маш чөлөөтэй дахин бичсэн тул Их Британид эх хувилбар нь байснаас Германд илүү алдартай болсон.",
      ),
      T(
        "Rules for subtitles",
        "Хадмалын дүрэм",
        "Subtitling (Untertitelung) is condensation:\n• Max. 2 lines, about 37–42 characters per line.\n• Reading speed: about 12–15 characters per second.\n• Therefore: shorten, without losing meaning. Leave out fillers (äh, also, na ja), repetitions, obvious information.\n• One sentence = one subtitle if possible; break lines at logical points (not between article and noun).\n\nExample: „Ich weiß wirklich nicht, ob ich das heute Abend noch schaffen werde, ehrlich gesagt.“ (84 characters) → „Ich weiß nicht, ob ich das heute schaffe.“ (41 characters).\n\nMongolian subtitlers face the same task with German films: condense, choose the register, keep the character's voice.",
        "Хадмал (Untertitelung) бол товчлол:\n• Дээд тал нь 2 мөр, мөр бүрт 37–42 тэмдэгт орчим.\n• Унших хурд: секундэд 12–15 тэмдэгт орчим.\n• Тиймээс: утгыг алдалгүй богиносго. Сул үг (äh, also, na ja), давталт, илэрхий мэдээллийг орхи.\n• Боломжтой бол нэг өгүүлбэр = нэг хадмал; мөрийг логик цэг дээр таслах (тэмдэглэл ба нэр үгийн хооронд биш).\n\nЖишээ: „Үнэнийг хэлэхэд өнөө орой үүнийг амжуулах эсэхээ үнэхээр мэдэхгүй байна.“ (84 тэмдэгт) → „Ich weiß nicht, ob ich das heute schaffe.“ (Өнөөдөр амжуулах эсэхээ мэдэхгүй. — 41 тэмдэгт).\n\nМонгол хадмалчид германы кинон дээр ижил даалгавартай тулгардаг: товчлох, хэв маягийг сонгох, дүрийн дуу хоолойг хадгалах.",
      ),
      N("Watch a German film with German subtitles (Untertitel für Hörgeschädigte): you will notice how much they shorten what is said — excellent training in summarising.", "Германы киног герман хадмалтай (сонсголын бэрхшээлтэй хүмүүст зориулсан хадмал) үз: хэлсэн зүйлийг хэр их богиносгодгийг анзаарна — хураангуйлах гайхалтай дадлага."),
    ],
    [
      ["die Synchronisation", "ди зюнхронизациоон", "dubbing", "дуу оруулга"],
      ["der Untertitel", "дэр унтэртиитэль", "subtitle", "хадмал"],
      ["die Originalfassung", "ди оригинаальфассунг", "original version", "эх хувилбар"],
      ["lippensynchron", "липпэнзюнхроон", "lip-synchronous", "уруултай тохирсон"],
      ["kürzen", "күрцэн", "to shorten", "богиносгох"],
      ["die Lesegeschwindigkeit", "ди лээзэгэшвиндихкайт", "reading speed", "унших хурд"],
    ],
    [
      ["In Deutschland werden die meisten Filme synchronisiert.", "ин дойчланд вэрдэн ди майстэн фильмэ зюнхронизиирт", "Германд ихэнх киног дуу оруулдаг."],
      ["Ich sehe Filme lieber im Original mit Untertiteln.", "их зээз фильмэ лийбэр им оригинааль мит унтэртиитэльн", "Би киног эх хэлээр нь хадмалтай үзэх дуртай."],
      ["Der Untertitel muss stark gekürzt werden.", "дэр унтэртиитэль мус штарк гэкүрцт вэрдэн", "Хадмалыг ихээхэн богиносгох ёстой."],
      ["Die deutsche Stimme von Bruce Willis ist sehr bekannt.", "ди дойчэ штиммэ фон брус виллис ист зээр бэкант", "Брюс Уиллисын герман дуу хоолой маш алдартай."],
    ],
    [
      ["Germany traditionally…", "Герман уламжлалт ёсоор…", ["subtitles films", "dubs films", "shows films without sound", "bans foreign films"], 1],
      ["„OmU“ means…", "„OmU“ гэдэг нь…", ["original with subtitles", "dubbed version", "silent film", "German original"], 0],
      ["A subtitle line has roughly…", "Хадмалын нэг мөр ойролцоогоор…", ["10 characters", "37–42 characters", "100 characters", "no limit"], 1],
      ["In subtitles you should leave out…", "Хадмалд … орхих ёстой", ["the key information", "fillers like „äh“", "names", "verbs"], 1],
    ],
  ),
  L(
    "gc2-beruf-uebersetzer",
    ["The translator's and interpreter's profession", "Орчуулагч, хэлмэрчийн мэргэжил"],
    ["Training, sworn translators, interpreting modes and working with AI.", "Сургалт, тангараг өргөсөн орчуулагч, хэлмэрчлэлийн төрөл, хиймэл оюунтай ажиллах."],
    30,
    [
      T(
        "Translator or interpreter?",
        "Орчуулагч уу, хэлмэрч үү?",
        "• Übersetzer/in: written texts. Dolmetscher/in: spoken language. (In Mongolian both are often „орчуулагч“, but „хэлмэрч“ is the interpreter.)\n• Interpreting modes: Simultandolmetschen (simultaneous, in a booth, in teams of two, change every 20–30 minutes), Konsekutivdolmetschen (consecutive, with notes, after the speaker), Flüsterdolmetschen (whispering for one or two listeners), Verhandlungsdolmetschen (liaison).\n• Training: universities in Germersheim (Mainz), Heidelberg, Leipzig, Saarbrücken; Master's degrees in conference interpreting.\n• Beeidigte / ermächtigte Übersetzer: sworn translators authorised by a court to certify translations of official documents (birth certificates, diplomas) — needed when Mongolians study or work in Germany.\n• The BDÜ (Bundesverband der Dolmetscher und Übersetzer) is the professional association.",
        "• Übersetzer/in: бичгийн бичвэр. Dolmetscher/in: аман хэл. (Монгол хэлэнд хоёуланг нь ихэвчлэн „орчуулагч“ гэдэг ч „хэлмэрч“ нь амаар орчуулагч.)\n• Хэлмэрчлэлийн төрөл: Simultandolmetschen (зэрэгцээ, бүхээгт, хоёр хүний баг, 20–30 минут тутамд солигдоно), Konsekutivdolmetschen (дараалсан, тэмдэглэлтэй, илтгэгчийн дараа), Flüsterdolmetschen (нэг хоёр сонсогчид шивнэх), Verhandlungsdolmetschen (хэлэлцээрийн).\n• Сургалт: Гермерсхайм (Майнц), Хайдельберг, Лейпциг, Саарбрюккений их сургуулиуд; бага хурлын хэлмэрчлэлийн магистр.\n• Beeidigte / ermächtigte Übersetzer: албан баримтын (төрсний гэрчилгээ, диплом) орчуулгыг баталгаажуулах эрхийг шүүхээс авсан тангараг өргөсөн орчуулагч — монголчууд Германд суралцах, ажиллахад хэрэгтэй.\n• BDÜ (Холбооны хэлмэрч, орчуулагчдын холбоо) бол мэргэжлийн холбоо.",
      ),
      T(
        "Translation and AI",
        "Орчуулга ба хиймэл оюун",
        "Since the 2010s, machine translation (DeepL — a company from Cologne — and others) has changed the profession. Translators increasingly do Post-Editing: correcting machine output.\n\nWhere humans remain essential:\n• Literature, advertising, humour, poetry (creativity, voice).\n• Legal and medical texts (liability, precision).\n• Interpreting in sensitive situations (courts, hospitals, diplomacy).\n• Rare language pairs like German–Mongolian, where machines are weaker.\n• Cultural mediation: knowing what not to say, and how.\n\nFor a C2 learner, machines are a tool — not a replacement for knowing why a sentence is right.",
        "2010-аад оноос машин орчуулга (DeepL — Кёльны компани — болон бусад) мэргэжлийг өөрчилсөн. Орчуулагчид улам их Post-Editing хийх болсон: машины гаргасныг засах.\n\nХүн зайлшгүй хэрэгтэй хэвээр байгаа газар:\n• Уран зохиол, сурталчилгаа, хошигнол, яруу найраг (бүтээлч байдал, дуу хоолой).\n• Хууль, эмнэлгийн бичвэр (хариуцлага, нарийвчлал).\n• Мэдрэмтгий нөхцөл дэх хэлмэрчлэл (шүүх, эмнэлэг, дипломат).\n• Герман–монгол шиг ховор хэлний хос, машин сул байдаг газар.\n• Соёлын зуучлал: юуг хэлэхгүй байх, хэрхэн хэлэхийг мэдэх.\n\nC2 суралцагчийн хувьд машин бол хэрэгсэл — өгүүлбэр яагаад зөв болохыг мэдэхийг орлохгүй.",
      ),
      N("German–Mongolian is a rare and valuable language pair. Mongolian graduates of German universities work as interpreters for ministries, embassies, mining companies and development cooperation (GIZ).", "Герман–монгол бол ховор бөгөөд үнэ цэнэтэй хэлний хос. Германы их сургууль төгссөн монголчууд яам, элчин сайдын яам, уул уурхайн компани, хөгжлийн хамтын ажиллагаанд (GIZ) хэлмэрчээр ажилладаг."),
    ],
    [
      ["der Dolmetscher", "дэр дольмэчэр", "interpreter", "хэлмэрч"],
      ["simultan", "зимультаан", "simultaneous", "зэрэгцээ"],
      ["konsekutiv", "консэкутииф", "consecutive", "дараалсан"],
      ["beglaubigen", "бэглаубигэн", "to certify", "баталгаажуулах"],
      ["die Kabine", "ди кабиинэ", "booth", "бүхээг"],
      ["maschinelle Übersetzung", "машинэллэ үбэрзэцунг", "machine translation", "машин орчуулга"],
    ],
    [
      ["Sie arbeitet als Dolmetscherin bei der EU.", "зи арбайтэт альс дольмэчэрин бай дэр ээ-уу", "Тэр ЕХ-нд хэлмэрчээр ажилладаг."],
      ["Die Urkunde muss beglaubigt übersetzt werden.", "ди уркундэ мус бэглаубигт үбэрзэцт вэрдэн", "Баримт бичгийг баталгаажсан орчуулгаар орчуулах ёстой."],
      ["Simultandolmetscher wechseln sich alle 30 Minuten ab.", "зимультаандольмэчэр вэксэльн зих аллэ драйсих минуутэн ап", "Зэрэгцээ хэлмэрчид 30 минут тутамд солигддог."],
      ["Maschinelle Übersetzung ersetzt kein Sprachgefühl.", "машинэллэ үбэрзэцунг эрзэцт кайн шпраахгэфүүль", "Машин орчуулга хэлний мэдрэмжийг орлохгүй."],
    ],
    [
      ["A „Dolmetscher“ works with…", "„Dolmetscher“ … -тай ажилладаг", ["written texts", "spoken language", "only books", "only computers"], 1],
      ["Simultaneous interpreters usually work…", "Зэрэгцээ хэлмэрчид ихэвчлэн … ажилладаг", ["alone all day", "in teams, changing every 20–30 minutes", "only at night", "without headphones"], 1],
      ["To certify a translated diploma in Germany you need…", "Германд орчуулсан дипломыг баталгаажуулахад … хэрэгтэй", ["a sworn / authorised translator", "any friend", "a machine translation", "the police"], 0],
      ["„Post-Editing“ means…", "„Post-Editing“ гэдэг нь…", ["sending letters", "correcting machine translation", "editing a newspaper", "posting online"], 1],
    ],
  ),
];

/* ───────────── Module 10: Mastery and the C2 exam ───────────── */

const m10 = [
  L(
    "gc2-schreiben-meisterhaft",
    ["Writing with mastery", "Ур чадвартай бичих"],
    ["Style, precision and variation: the final polish of a C2 text.", "Хэв маяг, нарийвчлал, хувилбар: C2 бичвэрийн эцсийн өнгөлгөө."],
    30,
    [
      T(
        "What distinguishes a C2 text",
        "C2 бичвэрийг юу ялгадаг вэ",
        "A C1 text is correct and well organised. A C2 text is, in addition:\n• Precise: the exact word, not an approximate one („zunehmen / ansteigen / wachsen / sich verschärfen“ — which fits?).\n• Varied: different sentence beginnings, mixture of short and long sentences, nominal and verbal style where each fits.\n• Elegant transitions: not only „außerdem / deshalb“, but „Hinzu kommt, dass …“, „Daraus ergibt sich …“, „Gleichwohl …“, „Nicht zuletzt …“.\n• Nuanced: hedging and degrees of certainty („vermutlich, zweifellos, es spricht einiges dafür, dass …“).\n• Personal voice: an author is recognisable behind the text.\n\nThe Goethe-Zertifikat C2 writing part asks you to rewrite or continue a text for a specific purpose and readership, so all of this is assessed.",
        "C1 бичвэр зөв, сайн зохион байгуулагдсан байдаг. C2 бичвэр үүн дээр нэмээд:\n• Нарийвчлалтай: ойролцоо биш, яг тохирох үг („zunehmen / ansteigen / wachsen / sich verschärfen“ — аль нь тохирох вэ?).\n• Олон янз: өгүүлбэрийн янз бүрийн эхлэл, богино урт өгүүлбэрийн холимог, тохирох газарт нь нэрлэх ба үйлийн хэв маяг.\n• Гоё шилжилт: зөвхөн „außerdem / deshalb“ биш, „Hinzu kommt, dass …“ (Үүн дээр нэмэхэд …), „Daraus ergibt sich …“ (Үүнээс … гарна), „Gleichwohl …“ (Гэсэн хэдий ч …), „Nicht zuletzt …“ (Сүүлчийнх нь биш …).\n• Нарийн ялгаатай: болгоомжлол ба итгэлийн зэрэг („vermutlich, zweifellos, es spricht einiges dafür, dass …“).\n• Хувийн дуу хоолой: бичвэрийн ард зохиогч танигдана.\n\nGoethe-Zertifikat C2-ийн бичих хэсэг бичвэрийг тодорхой зорилго, уншигчдад зориулан дахин бичих эсвэл үргэлжлүүлэхийг шаарддаг тул энэ бүгдийг үнэлдэг.",
      ),
      T(
        "Final check: the self-editing list",
        "Эцсийн шалгалт: өөрийгөө засах жагсаалт",
        "Before handing in, check:\n1. Verbs: is the conjugated verb in the right place in every clause?\n2. Cases: prepositions, adjective endings, genitive where required.\n3. Repetitions: same word three times? Use synonyms or pronouns.\n4. Filler words: „sehr, wirklich, eigentlich, ganz“ — delete most of them.\n5. Nominal style: are there chains like „zur Durchführung der Überprüfung der Einhaltung“? Make them verbal.\n6. Register: does the text fit the reader (Sie/du, formality)?\n7. Punctuation: commas before subordinate clauses and infinitive groups.\n8. The first and last sentence: are they strong?\n\nMark Twain joked in „The Awful German Language“ (1880) that a German sentence is a voyage where the verb is only found at the end. A C2 writer controls this voyage.",
        "Өгөхийн өмнө шалга:\n1. Үйл үг: өгүүлбэр бүрт хувирсан үйл үг зөв байрандаа байна уу?\n2. Тийн ялгал: угтвар, тэмдэг нэрийн нөхцөл, шаардлагатай газарт Genitiv.\n3. Давталт: нэг үг гурван удаа байна уу? Ойролцоо утгатай үг эсвэл төлөөний үг хэрэглэ.\n4. Сул үг: „sehr, wirklich, eigentlich, ganz“ — ихэнхийг нь устга.\n5. Нэрлэх хэв маяг: „zur Durchführung der Überprüfung der Einhaltung“ шиг гинж байна уу? Үйл үгтэй болго.\n6. Хэв маяг: бичвэр уншигчдад тохирч байна уу (Sie/du, албан байдал)?\n7. Цэг таслал: гишүүн өгүүлбэр, инфинитив бүлгийн өмнөх таслал.\n8. Эхний ба сүүлийн өгүүлбэр: хүчтэй юу?\n\nМарк Твен „Аймшигт герман хэл“ (1880)-д герман өгүүлбэр бол үйл үгийг зөвхөн төгсгөлд нь олдог аялал гэж хошигносон. C2 зохиогч энэ аяллыг удирддаг.",
      ),
      N("Read your text aloud. Where you stumble, the reader will stumble too.", "Бичвэрээ чангаар унш. Чи хаана тээглэнэ, уншигч ч тэнд тээглэнэ."),
    ],
    [
      ["präzise", "прэцийзэ", "precise", "нарийвчлалтай"],
      ["hinzu kommt, dass", "хинцу коммт дас", "in addition, …", "үүн дээр нэмэхэд"],
      ["gleichwohl", "глайхвоол", "nevertheless", "гэсэн хэдий ч"],
      ["nicht zuletzt", "нихт цулэцт", "not least", "сүүлчийнх нь биш"],
      ["das Füllwort", "дас фүльворт", "filler word", "сул үг"],
      ["überarbeiten", "үбэрарбайтэн", "to revise", "засварлах"],
    ],
    [
      ["Hinzu kommt, dass die Kosten gestiegen sind.", "хинцу коммт дас ди костэн гэштийгэн зинт", "Үүн дээр нэмэхэд зардал өссөн."],
      ["Gleichwohl bleiben einige Fragen offen.", "глайхвоол блайбэн айнигэ фраагэн оффэн", "Гэсэн хэдий ч зарим асуулт нээлттэй хэвээр."],
      ["Nicht zuletzt spielt das Geld eine Rolle.", "нихт цулэцт шпиильт дас гэльт айнэ роллэ", "Мөнгө ч бас чухал үүрэгтэй."],
      ["Ich muss den Text noch einmal überarbeiten.", "их мус дээн тэкст нох айнмаль үбэрарбайтэн", "Би бичвэрээ дахин засварлах хэрэгтэй."],
    ],
    [
      ["Which transition means „nevertheless“?", "Аль шилжүүлэх үг „гэсэн хэдий ч“ гэсэн утгатай вэ?", ["gleichwohl", "hinzu kommt", "daraus folgt", "zunächst"], 0],
      ["In self-editing you should delete most…", "Өөрийгөө засахдаа ихэнх … -ийг устгах хэрэгтэй", ["verbs", "filler words", "nouns", "commas"], 1],
      ["Mark Twain's essay on German is called…", "Марк Твений герман хэлний тухай эссэ … нэртэй", ["„The Beautiful German“", "„The Awful German Language“", "„German for Travellers“", "„Faust“"], 1],
      ["A C2 text differs from C1 mainly by…", "C2 бичвэр C1-ээс голчлон … -аараа ялгаатай", ["more errors", "precision, variety and a personal voice", "shorter length", "English words"], 1],
    ],
  ),
  L(
    "gc2-zusammenfassen-vermitteln",
    ["Summarising and mediating", "Хураангуйлах ба зуучлах"],
    ["Condensing long texts and passing information between languages and readers.", "Урт бичвэрийг товчлох, хэл, уншигчдын хооронд мэдээлэл дамжуулах."],
    30,
    [
      T(
        "The art of the summary",
        "Хураангуйн урлаг",
        "A good summary (Zusammenfassung) is:\n• Neutral: no own opinion unless asked.\n• Complete in its core: main thesis, main arguments, conclusion.\n• In your own words: no copying of sentences.\n• In the present tense, with reported speech for the author's claims: „Der Autor vertritt die These, dass … Er begründet dies damit, dass …“\n\nUseful phrases:\n„Im vorliegenden Text geht es um …“ / „Der Verfasser setzt sich mit … auseinander.“ / „Zunächst … , anschließend … , abschließend …“ / „Zusammenfassend lässt sich sagen, dass …“\n\nStep by step: 1. Read and mark key sentences. 2. Note the structure. 3. Write without looking at the text. 4. Compare and correct.",
        "Сайн хураангуй (Zusammenfassung) нь:\n• Төвийг сахисан: асуугаагүй бол өөрийн санал байхгүй.\n• Гол цөм нь бүрэн: гол санаа, гол үндэслэл, дүгнэлт.\n• Өөрийн үгээр: өгүүлбэр хуулахгүй.\n• Одоо цагаар, зохиогчийн мэдэгдэлд шууд бус яриа: „Der Autor vertritt die These, dass … Er begründet dies damit, dass …“ (Зохиогч … гэсэн санааг дэвшүүлдэг. Үүнийгээ … гэж үндэслэдэг.)\n\nХэрэгтэй хэллэг:\n„Im vorliegenden Text geht es um …“ (Энэ бичвэр … -ын тухай) / „Der Verfasser setzt sich mit … auseinander.“ (Зохиогч … -ыг авч хэлэлцдэг.) / „Zunächst … , anschließend … , abschließend …“ (Эхлээд …, дараа нь …, эцэст нь …) / „Zusammenfassend lässt sich sagen, dass …“ (Дүгнэж хэлэхэд …)\n\nАлхам алхмаар: 1. Уншаад гол өгүүлбэрийг тэмдэглэ. 2. Бүтцийг тэмдэглэ. 3. Бичвэр рүү харалгүй бич. 4. Харьцуулж зас.",
      ),
      T(
        "Mediation (Sprachmittlung)",
        "Зуучлал (Sprachmittlung)",
        "Mediation is a key skill in the new CEFR (2020): passing on information to someone who cannot access it — across languages, or within German from expert to lay person.\n\nExamples:\n• Explaining a German rental contract to a Mongolian friend.\n• Summarising a Mongolian news article for German colleagues.\n• Explaining a doctor's letter („Befund“) in simple German to an elderly neighbour.\n\nPrinciples: select what the reader needs; adapt the register; explain cultural concepts („Kaution“ — a deposit, usually up to three months' rent without heating costs, returned when you move out).",
        "Зуучлал бол шинэ CEFR (2020)-ийн гол чадвар: мэдээлэлд хүрч чадахгүй хүнд дамжуулах — хэл хооронд, эсвэл герман хэл дотроо мэргэжилтнээс энгийн хүн рүү.\n\nЖишээ:\n• Германы түрээсийн гэрээг монгол найздаа тайлбарлах.\n• Монгол мэдээний нийтлэлийг герман хамт ажиллагсдадаа хураангуйлах.\n• Эмчийн бичгийг („Befund“) энгийн герман хэлээр өндөр настай хөршдөө тайлбарлах.\n\nЗарчим: уншигчид хэрэгтэйг сонгох; хэв маягийг тохируулах; соёлын ойлголтыг тайлбарлах („Kaution“ — барьцаа, ихэвчлэн халаалтын зардалгүй гурван сарын түрээс хүртэл, нүүхэд буцааж өгдөг).",
      ),
      N("Exercise: take today's Mongolian news headline and explain it in German in five sentences to someone who has never been to Mongolia. Add the background they need.", "Дасгал: өнөөдрийн монгол мэдээний гарчгийг аваад Монголд хэзээ ч очиж байгаагүй хүнд герман хэлээр таван өгүүлбэрээр тайлбарла. Тэдэнд хэрэгтэй суурь мэдээллийг нэм."),
    ],
    [
      ["die Zusammenfassung", "ди цузаммэнфассунг", "summary", "хураангуй"],
      ["die Sprachmittlung", "ди шпраахмиттлунг", "mediation", "хэлний зуучлал"],
      ["der Verfasser", "дэр фэрфассэр", "author (of a text)", "зохиогч"],
      ["die These", "ди тээзэ", "thesis", "санаа, дэвшүүлэлт"],
      ["sich auseinandersetzen mit", "зих аусайнандэрзэцэн мит", "to deal with critically", "авч хэлэлцэх"],
      ["der Laie", "дэр лайэ", "lay person", "мэргэжлийн бус хүн"],
    ],
    [
      ["Im vorliegenden Text geht es um den Klimawandel.", "им фоорлийгэндэн тэкст гээт эс ум дээн клиимавандэль", "Энэ бичвэр уур амьсгалын өөрчлөлтийн тухай."],
      ["Der Verfasser vertritt die These, dass Bildung der Schlüssel ist.", "дэр фэрфассэр фэртритт ди тээзэ дас бильдунг дэр шлүссэль ист", "Зохиогч боловсрол бол түлхүүр гэсэн санааг дэвшүүлдэг."],
      ["Zusammenfassend lässt sich sagen, dass beide Seiten recht haben.", "цузаммэнфассэнт лэст зих заагэн дас байдэ зайтэн рэхт хаабэн", "Дүгнэж хэлэхэд хоёр тал хоёулаа зөв."],
      ["Ich erkläre es dir in einfachen Worten.", "их эрклээрэ эс дийр ин айнфахэн вортэн", "Би чамд энгийн үгээр тайлбарлая."],
    ],
    [
      ["A summary should be…", "Хураангуй … байх ёстой", ["full of personal opinions", "neutral and in your own words", "a copy of key sentences", "longer than the text"], 1],
      ["Summaries in German are usually written in…", "Герман хэл дээрх хураангуйг ихэвчлэн … бичдэг", ["the present tense", "the future tense", "the Plusquamperfekt", "the imperative"], 0],
      ["„Sprachmittlung“ means…", "„Sprachmittlung“ гэдэг нь…", ["a language exam", "mediation of information for someone else", "a dictionary", "speaking quickly"], 1],
      ["„der Laie“ is…", "„der Laie“ бол…", ["an expert", "a lay person", "a lawyer", "a poet"], 1],
    ],
  ),
  L(
    "gc2-diskussion-praxis",
    ["Debate practice at C2", "C2 түвшний мэтгэлцээний дадлага"],
    ["Defending a position spontaneously, with nuance and humour.", "Байр сууриа шууд, нарийн ялгаатай, хошигнолтойгоор хамгаалах."],
    30,
    [
      T(
        "The oral exam",
        "Аман шалгалт",
        "In the Goethe-Zertifikat C2 oral exam you give a short presentation and then discuss a controversial topic with the examiners. They test:\n• Spontaneous reaction to unexpected objections.\n• Precise argumentation with examples.\n• Interaction: picking up the other's words, conceding, then countering.\n• Range: idioms, Konjunktiv, nominal and verbal style as needed.\n\nPhrases for high-level interaction:\n• Conceding: „Da gebe ich Ihnen durchaus recht, allerdings …“ / „Das ist ein berechtigter Einwand.“\n• Countering: „Ich sehe das etwas differenzierter.“ / „Das greift meines Erachtens zu kurz.“\n• Gaining time: „Das ist eine gute Frage, über die ich kurz nachdenken muss.“\n• Clarifying: „Wenn ich Sie richtig verstehe, meinen Sie …“",
        "Goethe-Zertifikat C2-ийн аман шалгалтад богино илтгэл тавиад шалгагчидтай маргаантай сэдвээр ярилцана. Тэд дараахыг шалгана:\n• Гэнэтийн эсэргүүцэлд шууд хариулах.\n• Жишээтэй нарийн үндэслэл.\n• Харилцан үйлдэл: нөгөөгийн үгийг авч, зөвшөөрөөд, дараа нь эсэргүүцэх.\n• Хүрээ: хэлц, Konjunktiv, шаардлагатай газарт нэрлэх ба үйлийн хэв маяг.\n\nӨндөр түвшний харилцааны хэллэг:\n• Зөвшөөрөх: „Da gebe ich Ihnen durchaus recht, allerdings …“ (Энд би танд бүрэн санал нийлж байна, гэхдээ …) / „Das ist ein berechtigter Einwand.“ (Энэ бол үндэслэлтэй эсэргүүцэл.)\n• Эсэргүүцэх: „Ich sehe das etwas differenzierter.“ (Би үүнийг арай нарийвчлан хардаг.) / „Das greift meines Erachtens zu kurz.“ (Миний бодлоор энэ хэт өнгөц.)\n• Цаг хожих: „Das ist eine gute Frage, über die ich kurz nachdenken muss.“ (Энэ бол сайн асуулт, бага зэрэг бодох хэрэгтэй.)\n• Тодруулах: „Wenn ich Sie richtig verstehe, meinen Sie …“ (Хэрэв би таныг зөв ойлгож байгаа бол та … гэж хэлэх гэж байна.)",
      ),
      T(
        "Practice topics",
        "Дадлагын сэдэв",
        "Prepare two minutes for and two minutes against for each topic:\n1. „Sollte das Studium in allen Ländern kostenlos sein, wie in Deutschland?“\n2. „Macht künstliche Intelligenz das Fremdsprachenlernen überflüssig?“\n3. „Darf der Tourismus in Naturgebieten wie der Gobi oder den Alpen begrenzt werden?“\n4. „Sollte Deutschland mehr Fachkräfte aus Ländern wie der Mongolei anwerben — und was bedeutet das für die Herkunftsländer (Brain Drain)?“\n5. „Ist das Nomadentum ein Modell für nachhaltiges Leben?“\n\nRecord yourself, then check: Did I use at least three concession-counter structures? Did I use a concrete example? Did I finish with a clear position?",
        "Сэдэв бүрт дэмжих хоёр минут, эсэргүүцэх хоёр минут бэлд:\n1. „Германд шиг бүх оронд их сургуулийн сургалт үнэгүй байх ёстой юу?“\n2. „Хиймэл оюун гадаад хэл сурахыг шаардлагагүй болгох уу?“\n3. „Говь, Альпийн нуруу зэрэг байгалийн бүс дэх аялал жуулчлалыг хязгаарлаж болох уу?“\n4. „Герман Монгол зэрэг орноос илүү олон мэргэжилтэн татах ёстой юу — энэ нь эх орнуудад юу гэсэн үг вэ (тархины урсгал)?“\n5. „Нүүдлийн амьдрал тогтвортой амьдралын загвар мөн үү?“\n\nӨөрийгөө бичиж аваад шалга: Би хамгийн багадаа гурван зөвшөөрөл-эсэргүүцлийн бүтэц хэрэглэсэн үү? Тодорхой жишээ хэрэглэсэн үү? Тодорхой байр суурьтай дуусгасан уу?",
      ),
      N("At C2 level, a touch of humour or self-irony in a debate („Ich gebe zu, als Mongole bin ich da vielleicht etwas befangen“) shows complete mastery.", "C2 түвшинд мэтгэлцээнд бага зэрэг хошигнол, өөрийгөө шоолох („Монгол хүний хувьд би энэ талаар магадгүй бага зэрэг талтай байж болохыг хүлээн зөвшөөрье“) бүрэн эзэмшлийг харуулна."),
    ],
    [
      ["der Einwand", "дэр айнвант", "objection", "эсэргүүцэл"],
      ["berechtigt", "бэрэхтихт", "justified", "үндэслэлтэй"],
      ["differenziert", "диффэрэнциирт", "nuanced", "нарийн ялгаатай"],
      ["zu kurz greifen", "цу курц грайфэн", "to fall short", "хэт өнгөц байх"],
      ["befangen", "бэфангэн", "biased", "талтай"],
      ["die Fachkraft", "ди фахкрафт", "skilled worker", "мэргэжилтэн"],
    ],
    [
      ["Das ist ein berechtigter Einwand.", "дас ист айн бэрэхтихтэр айнвант", "Энэ бол үндэслэлтэй эсэргүүцэл."],
      ["Ich sehe das etwas differenzierter.", "их зээ дас этвас диффэрэнцииртэр", "Би үүнийг арай нарийвчлан хардаг."],
      ["Das greift meines Erachtens zu kurz.", "дас грайфт майнэс эрахтэнс цу курц", "Миний бодлоор энэ хэт өнгөц."],
      ["Wenn ich Sie richtig verstehe, meinen Sie etwas anderes.", "вэн их зи рихтих фэрштээ майнэн зи этвас андэрэс", "Хэрэв би таныг зөв ойлгож байгаа бол та өөр зүйл хэлэх гэж байна."],
    ],
    [
      ["„Da gebe ich Ihnen recht, allerdings …“ is a way of…", "„Da gebe ich Ihnen recht, allerdings …“ бол … арга", ["conceding then countering", "greeting", "ending the exam", "asking for water"], 0],
      ["„Das greift zu kurz“ means the argument is…", "„Das greift zu kurz“ гэдэг нь үндэслэл … гэсэн үг", ["too long", "too superficial", "perfect", "funny"], 1],
      ["„befangen“ means…", "„befangen“ гэдэг нь…", ["biased", "caught", "happy", "finished"], 0],
      ["To gain time, you can say…", "Цаг хожихын тулд … гэж хэлж болно", ["„Das ist eine gute Frage, über die ich kurz nachdenken muss.“", "„Tschüss!“", "„Keine Ahnung.“", "„Egal.“"], 0],
    ],
  ),
  L(
    "gc2-wiederholung",
    ["Review: the German C2 course", "Давталт: Герман хэлний C2 сургалт"],
    ["A guided tour through all ten modules before the final test.", "Эцсийн шалгалтын өмнө арван модулийн тойм."],
    30,
    [
      T(
        "Modules 1–5",
        "1–5-р модуль",
        "1. History of the language: Old/Middle/New High German, Luther, loanwords, spelling reforms, gender-fair language.\n2. Literature in the original: reading poems, Heine, Rilke, prose style, contemporary literature (including Galsan Tschinag).\n3. Rhetoric and debate: classical rhetoric, great German speeches, manipulation, debating, giving a speech.\n4. Journalism and editing: text types in the press, headlines, interviews, editing, writing a column.\n5. Philosophy: Kant and the Enlightenment, Hegel/Marx/Nietzsche, Arendt/Habermas, „untranslatable“ words, the philosophical essay.\n\nCheck yourself: Can you explain „Aufklärung ist der Ausgang des Menschen aus seiner selbstverschuldeten Unmündigkeit“ in your own words? Can you name three rhetorical figures?",
        "1. Хэлний түүх: эртний/дундад/шинэ дээд герман хэл, Лютер, харь үг, бичгийн дүрмийн шинэчлэл, хүйсийн тэгш хэл.\n2. Эх хэлээрх уран зохиол: шүлэг унших, Гейне, Рильке, зохиолын хэв маяг, орчин үеийн уран зохиол (Галсан Чинаг орно).\n3. Уран илтгэх ба мэтгэлцээн: сонгодог уран илтгэх урлаг, германы агуу илтгэлүүд, хууран мэхлэлт, мэтгэлцэх, илтгэл тавих.\n4. Сэтгүүл зүй ба редакторлах: хэвлэлийн бичвэрийн төрөл, гарчиг, ярилцлага, засварлах, булангийн нийтлэл бичих.\n5. Философи: Кант ба Гэгээрэл, Гегель/Маркс/Ницше, Арендт/Хабермас, „орчуулагдашгүй“ үгс, философийн эссэ.\n\nӨөрийгөө шалга: „Гэгээрэл бол хүн өөрийн буруугаас болсон насанд хүрээгүй байдлаасаа гарах явдал“ гэдгийг өөрийн үгээр тайлбарлаж чадах уу? Уран илтгэлийн гурван дүрслэл нэрлэж чадах уу?",
      ),
      T(
        "Modules 6–10",
        "6–10-р модуль",
        "6. Legal, diplomatic and economic German: Juristendeutsch, contracts, diplomacy, economic reports, summarising specialist texts.\n7. Finest grammar: commas, rare Konjunktiv forms, genitive government, word formation, grammatical doubts.\n8. Pronunciation and varieties: standard pronunciation, intonation, Kiezdeutsch and jargon, language change, Leichte Sprache.\n9. Literary translation: prose, poetry, wordplay, subtitles, the translator's profession.\n10. Mastery: writing, summarising and mediating, debating.\n\nCheck yourself: Can you explain the difference between „scheinbar“ and „anscheinend“? Between „umfahren“ and „umfahren“? Can you turn an Amtsdeutsch sentence into Leichte Sprache?\n\nIf you can do most of this, you are ready for the final test — and for the Goethe-Zertifikat C2: Großes Deutsches Sprachdiplom.",
        "6. Хууль, дипломат, эдийн засгийн герман хэл: Juristendeutsch, гэрээ, дипломат, эдийн засгийн тайлан, мэргэжлийн бичвэр хураангуйлах.\n7. Хамгийн нарийн хэл зүй: таслал, Konjunktiv-ийн ховор хэлбэр, Genitiv удирдлага, үг бүтэц, хэл зүйн эргэлзээ.\n8. Дуудлага ба хувилбар: стандарт дуудлага, аялга, Kiezdeutsch ба мэргэжлийн хэллэг, хэлний өөрчлөлт, хялбар хэл.\n9. Уран зохиолын орчуулга: зохиол, яруу найраг, үгийн тоглоом, хадмал, орчуулагчийн мэргэжил.\n10. Эзэмшил: бичих, хураангуйлах ба зуучлах, мэтгэлцэх.\n\nӨөрийгөө шалга: „scheinbar“ ба „anscheinend“-ийн ялгааг тайлбарлаж чадах уу? „umfahren“ ба „umfahren“-ийн ялгааг? Amtsdeutsch өгүүлбэрийг хялбар хэл рүү хөрвүүлж чадах уу?\n\nИхэнхийг нь чадаж байвал та эцсийн шалгалтад — бас Goethe-Zertifikat C2: Großes Deutsches Sprachdiplom-д бэлэн байна.",
      ),
      N("Learning never ends at C2. Keep reading a German newspaper, a novel a month and one podcast a week — and use your German to build bridges between Mongolia and the German-speaking world.", "C2-т суралцах явдал дуусдаггүй. Германы сонин, сард нэг роман, долоо хоногт нэг подкаст уншиж, сонссоор бай — герман хэлээ Монгол болон герман хэлт ертөнцийн хооронд гүүр тавихад ашигла."),
    ],
    [
      ["die Wiederholung", "ди виидэрхоолунг", "review, repetition", "давталт"],
      ["beherrschen", "бэхэршэн", "to master", "эзэмших"],
      ["das Sprachdiplom", "дас шпраахдипломм", "language diploma", "хэлний диплом"],
      ["die Mündigkeit", "ди мүндихкайт", "maturity, autonomy", "бие даасан байдал"],
      ["der Brückenbauer", "дэр брүкэнбауэр", "bridge builder", "гүүр барьдаг хүн"],
      ["lebenslang", "лээбэнсланг", "lifelong", "насан туршийн"],
    ],
    [
      ["Ich beherrsche die deutsche Sprache fast wie ein Muttersprachler.", "их бэхэршэ ди дойчэ шпраахэ фаст ви айн муттэршпраахлэр", "Би герман хэлийг эх хэлтэн шиг бараг эзэмшдэг."],
      ["Lernen ist ein lebenslanger Prozess.", "лэрнэн ист айн лээбэнслангэр процэс", "Суралцах бол насан туршийн үйл явц."],
      ["Ich möchte eine Brücke zwischen der Mongolei und Deutschland bauen.", "их мөхтэ айнэ брүкэ цвишэн дэр монголай унт дойчланд бауэн", "Би Монгол, Германы хооронд гүүр тавихыг хүсэж байна."],
      ["Jetzt bin ich bereit für die Prüfung.", "етцт бин их бэрайт фүр ди прүүфунг", "Одоо би шалгалтад бэлэн."],
    ],
    [
      ["Galsan Tschinag is…", "Галсан Чинаг бол…", ["a Mongolian-Tuvan author who writes in German", "a German chancellor", "a composer", "a philosopher of the Enlightenment"], 0],
      ["The Goethe C2 exam is called…", "Гётегийн C2 шалгалт … нэртэй", ["Großes Deutsches Sprachdiplom", "Kleines Sprachdiplom", "Zertifikat Deutsch A1", "TestDaF Junior"], 0],
      ["„anscheinend“ means…", "„anscheinend“ гэдэг нь…", ["only seemingly", "apparently, probably true", "never", "certainly false"], 1],
      ["Leichte Sprache avoids…", "Хялбар хэл … -аас зайлсхийдэг", ["short sentences", "genitive and Konjunktiv", "pictures", "simple words"], 1],
    ],
  ),
  L(
    "gc2-abschlusstest",
    ["Final test: German C2", "Эцсийн шалгалт: Герман хэл C2"],
    ["Twelve questions across the whole C2 course.", "C2 сургалтын бүх хэсгийг хамарсан арван хоёр асуулт."],
    30,
    [
      T(
        "How the test works",
        "Шалгалт хэрхэн явагдах вэ",
        "This test covers grammar, vocabulary, culture and translation from all ten modules. Take your time, read each question carefully, and think about register and nuance — at C2, the difference is often in the details.\n\nAfter the test, look again at the lessons where you made mistakes. Good luck — viel Erfolg!",
        "Энэ шалгалт арван модулийн хэл зүй, үгсийн сан, соёл, орчуулгыг хамарна. Яарахгүй, асуулт бүрийг анхааралтай уншиж, хэв маяг, нарийн ялгааны талаар бод — C2 түвшинд ялгаа ихэвчлэн нарийн зүйлд байдаг.\n\nШалгалтын дараа алдаа гаргасан хичээлүүдээ дахин үз. Амжилт хүсье — viel Erfolg!",
      ),
      T(
        "After the course",
        "Сургалтын дараа",
        "Next steps:\n• Goethe-Zertifikat C2 at the Goethe-Institut Ulaanbaatar or abroad.\n• Read a German novel in the original every month.\n• Write: a blog, letters, translations of Mongolian texts into German.\n• Find a tandem partner: a German learning Mongolian.\n• Teach: explaining German to others is the best way to keep it.\n\nHerzlichen Glückwunsch! — Баяр хүргэе!",
        "Дараагийн алхам:\n• Улаанбаатар дахь Гёте институт эсвэл гадаадад Goethe-Zertifikat C2 өгөх.\n• Сар бүр эх хэлээр нь нэг герман роман унших.\n• Бичих: блог, захидал, монгол бичвэрийг герман руу орчуулах.\n• Тандем хамтрагч олох: монгол хэл сурч буй герман хүн.\n• Заах: герман хэлийг бусдад тайлбарлах нь түүнийг хадгалах хамгийн сайн арга.\n\nHerzlichen Glückwunsch! — Баяр хүргэе!",
      ),
      N("This course was written for Mongolian speakers. To be checked by a German teacher.", "Энэ сургалтыг монгол хэлтэй хүмүүст зориулан бичсэн. Герман хэлний багш шалгана."),
    ],
    [
      ["die Abschlussprüfung", "ди апшлуспрүүфунг", "final exam", "эцсийн шалгалт"],
      ["viel Erfolg", "фииль эрфольк", "good luck", "амжилт хүсье"],
      ["herzlichen Glückwunsch", "хэрцлихэн глюквунш", "congratulations", "баяр хүргэе"],
      ["das Ergebnis", "дас эргээбнис", "result", "үр дүн"],
      ["bestehen", "бэштээн", "to pass (an exam)", "тэнцэх"],
      ["der Tandempartner", "дэр тандэмпартнэр", "language exchange partner", "хэлний солилцооны хамтрагч"],
    ],
    [
      ["Ich habe die Prüfung bestanden!", "их хаабэ ди прүүфунг бэштандэн", "Би шалгалтад тэнцлээ!"],
      ["Viel Erfolg bei der Prüfung!", "фииль эрфольк бай дэр прүүфунг", "Шалгалтад амжилт хүсье!"],
      ["Herzlichen Glückwunsch zum Sprachdiplom!", "хэрцлихэн глюквунш цум шпраахдипломм", "Хэлний дипломын баяр хүргэе!"],
      ["Das Ergebnis kommt in vier Wochen.", "дас эргээбнис коммт ин фиир вохэн", "Үр дүн дөрвөн долоо хоногийн дараа гарна."],
    ],
    [
      ["Where is a comma required?", "Таслал хаана заавал байх вэ?", ["Er ging ohne zu grüßen.", "Er ging, ohne zu grüßen.", "Er, ging ohne zu grüßen.", "Er ging ohne, zu grüßen."], 1],
      ["Konjunktiv II of „wissen“ (ich):", "„wissen“-ий Konjunktiv II (ich):", ["wusste", "wüsste", "wisse", "weiß"], 1],
      ["„… der Verspätung“ (in view of):", "„… der Verspätung“ (харгалзан):", ["Angesichts", "Mit", "Seit", "Bei"], 0],
      ["„Sie übersetzt den Roman“: über- is…", "„Sie übersetzt den Roman“: über- нь…", ["separable", "inseparable", "a preposition", "an adverb"], 1],
      ["Luther's Bible translation was crucial for…", "Лютерийн Библийн орчуулга … -д шийдвэрлэх ач холбогдолтой байсан", ["a common written German", "the Latin language", "the Berlin Wall", "Swiss German"], 0],
      ["„Aufklärung ist der Ausgang des Menschen aus seiner selbstverschuldeten Unmündigkeit“ — who?", "„Гэгээрэл бол хүн өөрийн буруугаас болсон насанд хүрээгүй байдлаасаа гарах явдал“ — хэн?", ["Kant", "Marx", "Goethe", "Luther"], 0],
      ["„Er war nur … zufrieden“ (only seemingly):", "„Er war nur … zufrieden“ (зөвхөн харагдахдаа):", ["anscheinend", "scheinbar", "offenbar", "vermutlich"], 1],
      ["„Tag“ is pronounced with a final…", "„Tag“-ийн төгсгөл … дуудагдана", ["[k]", "[g]", "[ç]", "[x]"], 0],
      ["A „Nachdichtung“ is…", "„Nachdichtung“ бол…", ["a free poetic re-creation", "a literal translation", "a footnote", "a poem in prose"], 0],
      ["A „Dolmetscher“ translates…", "„Dolmetscher“ … орчуулдаг", ["spoken language", "only books", "only contracts", "only subtitles"], 0],
      ["Which transition means „nevertheless“?", "Аль шилжүүлэх үг „гэсэн хэдий ч“ гэсэн утгатай вэ?", ["gleichwohl", "zunächst", "hinzu kommt", "folglich"], 0],
      ["„Das ist ein berechtigter Einwand“ means…", "„Das ist ein berechtigter Einwand“ гэдэг нь…", ["That is a justified objection.", "That is a wrong answer.", "That is an invitation.", "That is the end."], 0],
    ],
  ),
];

export const germanC2Part5: Module[] = [
  mod(9, "literarisches-uebersetzen", bi("Literary translation", "Уран зохиолын орчуулга"), bi("Translating prose and poetry, wordplay and humour, subtitles and dubbing, and the translator's profession.", "Зохиол, яруу найраг орчуулах, үгийн тоглоом ба хошигнол, хадмал ба дуу оруулга, орчуулагчийн мэргэжил."), m9),
  mod(10, "meisterschaft-und-pruefung-c2", bi("Mastery and the C2 exam", "Эзэмшил ба C2 шалгалт"), bi("Writing with mastery, summarising and mediating, debate practice, review and the final test.", "Ур чадвартай бичих, хураангуйлах ба зуучлах, мэтгэлцээний дадлага, давталт, эцсийн шалгалт."), m10),
];
