import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * Japanese — Upper-intermediate B2 (about JLPT N2), modules 7–8, for Mongolian speakers. To be checked by a Japanese teacher.
 * Literary quotations are short excerpts from works in the public domain in Japan, or paraphrases.
 */

/* ───────────── Module 7: Modern literature ───────────── */

const m7 = [
  L(
    "jb2-soseki",
    ["Natsume Sōseki", "Нацүмэ Сосэки"],
    ["I Am a Cat and Botchan.", "«Би бол муур» ба «Боччан»."],
    16,
    [
      T(
        "Japan's national writer",
        "Японы үндэсний зохиолч",
        "夏目漱石 (1867–1916) is often called Japan's greatest modern novelist; his face was on the 1,000-yen note from 1984 to 2004. He studied in London, taught English, and wrote about the loneliness of modern individuals.\n\nHis first novel opens with one of the most famous lines in Japanese:\n吾輩は 猫で ある。名前は まだ 無い。\n(I am a cat. As yet I have no name.)\n吾輩 (わがはい) is a pompous old word for “I” — the joke is a cat speaking like a self-important scholar.\n\n『坊っちゃん』 (Botchan, 1906) is a funny story of a hot-tempered young Tokyo teacher in a country school in Matsuyama.",
        "夏目漱石 (1867–1916)-г Японы хамгийн агуу орчин үеийн зохиолч гэдэг; түүний зураг 1984–2004 онд 1,000 иенийн дэвсгэрт дээр байсан. Лондонд суралцаж, англи хэл зааж, орчин үеийн хувь хүний ганцаардлын тухай бичсэн.\n\nАнхны роман нь япон хэлний хамгийн алдартай мөрүүдийн нэгээр эхэлдэг:\n吾輩は 猫で ある。名前は まだ 無い。\n(Би бол муур. Нэр одоохондоо алга.)\n吾輩 (わがはい) бол «би» гэсэн сүржин хуучин үг — хошигнол нь өөрийгөө тоосон эрдэмтэн шиг ярьдаг муур.\n\n『坊っちゃん』 (Боччан, 1906) бол Мацүяма дахь хөдөөгийн сургуульд ажилладаг Токиогийн ууртай залуу багшийн инээдтэй түүх.",
      ),
      T(
        "こころ",
        "«Сэтгэл»",
        "『こころ』 (Kokoro, 1914) is about a student and a mysterious older man, 先生, who carries a secret guilt about his dead friend. It is read in almost every Japanese high school. A famous line from Sensei: 精神的に 向上心の ない ものは 馬鹿だ (Anyone without spiritual ambition is a fool) — words that later wound the speaker himself.",
        "『こころ』 (Сэтгэл, 1914) бол оюутан ба нас барсан найзынхаа өмнө нууц гэм буруутай нууцлаг ахмад хүн 先生-ийн тухай. Японы бараг бүх ахлах сургуульд уншдаг. Сэнсэйн алдартай үг: 精神的に 向上心の ない ものは 馬鹿だ (Сэтгэлийн дэвшлийн хүсэлгүй хүн тэнэг) — хожим нь хэлсэн хүнээ өөрийг нь шархлуулах үг.",
      ),
    ],
    [
      ["小説", "шёосэцү", "novel", "роман"],
      ["作家", "сакка", "writer", "зохиолч"],
      ["吾輩", "вагахай", "I (pompous, old)", "би (сүржин, хуучин)"],
      ["主人公", "шюжинкоо", "main character", "гол дүр"],
      ["孤独", "кодокү", "loneliness", "ганцаардал"],
      ["名作", "мэйсакү", "masterpiece", "шилдэг бүтээл"],
    ],
    [
      ["吾輩は 猫で ある。名前は まだ 無い。", "вагахай ва нэко дэ арү. намаэ ва мада най.", "Би бол муур. Нэр одоохондоо алга."],
      ["『こころ』の 主人公は 大学生だ。", "кокоро но шюжинкоо ва дайгакүсэй да.", "«Сэтгэл»-ийн гол дүр нь их сургуулийн оюутан."],
      ["漱石は 近代の 孤独を 描いた。", "сосэки ва киндай но кодокү о эгайта.", "Сосэки орчин үеийн ганцаардлыг дүрсэлсэн."],
    ],
    [
      ["吾輩は 猫で ある is narrated by…", "吾輩は 猫で ある-г… өгүүлдэг", ["a cat", "a teacher", "a student", "a doctor"], 0],
      ["Sōseki studied in…", "Сосэки… -д суралцсан", ["London", "Paris", "Berlin", "Beijing"], 0],
      ["Botchan is set in…", "«Боччан»… -д өрнөнө", ["a country school in Matsuyama", "Tokyo University", "a temple in Kyōto", "Mongolia"], 0],
      ["吾輩 is…", "吾輩 бол…", ["a pompous old word for “I”", "a cat's name", "a polite “you”", "a place"], 0],
    ],
  ),
  L(
    "jb2-akutagawa",
    ["Akutagawa Ryūnosuke", "Акүтагава Рюүноскэ"],
    ["Rashōmon and the ethics of survival.", "«Рашёомон» ба амьд үлдэхийн ёс зүй."],
    15,
    [
      T(
        "羅生門",
        "«Рашёомон»",
        "芥川龍之介 (1892–1927) wrote short stories based on old tales. Japan's most important literary prize for new writers, the 芥川賞, is named after him.\n\n『羅生門』 (1915): in ruined Kyōto, a servant who has lost his job shelters under the Rashōmon gate. He finds an old woman pulling hair from corpses to make wigs. She says she does it to survive — and the woman whose hair she takes once sold snake meat as fish to survive too. The servant decides: then I too may do evil to live. He takes the old woman's clothes and disappears into the night.\n\nLast line: 下人の 行方は、誰も 知らない。(No one knows where the servant went.)",
        "芥川龍之介 (1892–1927) эртний үлгэр домогт тулгуурласан өгүүллэг бичсэн. Шинэ зохиолчдод олгодог Японы хамгийн чухал утга зохиолын шагнал 芥川賞 түүний нэрэмжит.\n\n『羅生門』 (1915): сүйрсэн Киотод ажилгүй болсон зарц Рашёомон хаалганы доор хоргоддог. Тэр хуурамч үс хийхээр цогцосноос үс зулгаах хөгшин эмэгтэйг олж харна. Эмэгтэй амьд үлдэхийн тулд хийж байна гэдэг — мөн үсийг нь авч буй эмэгтэй нь ч амьд үлдэхийн тулд могойн махыг загас гэж зардаг байсан. Зарц шийднэ: тэгвэл би ч амьд үлдэхийн тулд муу юм хийж болно. Тэр хөгшин эмэгтэйн хувцсыг аваад шөнө дунд алга болно.\n\nСүүлийн мөр: 下人の 行方は、誰も 知らない。(Зарц хаашаа явсныг хэн ч мэдэхгүй.)",
      ),
      N("Kurosawa's famous film “Rashōmon” (1950) actually combines this story's setting with another Akutagawa story, 『藪の中』 (In a Grove), told from several contradictory viewpoints.", "Куросавагийн алдарт «Рашёомон» кино (1950) энэ өгүүллэгийн орчинг Акүтагавагийн өөр өгүүллэг 『藪の中』 (Шугуйд)-тай хослуулсан бөгөөд хэд хэдэн зөрчилтэй өнцгөөс өгүүлдэг."),
    ],
    [
      ["短編", "танпэн", "short story", "өгүүллэг"],
      ["下人", "гэнин", "servant (old)", "зарц (хуучин)"],
      ["老婆", "рооба", "old woman", "хөгшин эмэгтэй"],
      ["悪", "акү", "evil", "муу үйл"],
      ["行方", "юкүэ", "whereabouts", "хаашаа явсан"],
      ["賞", "шёо", "prize", "шагнал"],
    ],
    [
      ["下人の 行方は、誰も 知らない。", "гэнин но юкүэ ва, дарэ мо ширанай.", "Зарц хаашаа явсныг хэн ч мэдэхгүй."],
      ["芥川賞は 新人作家に 贈られる。", "акүтагава шёо ва шинжин сакка ни окүрарэрү.", "Акүтагавагийн шагналыг шинэ зохиолчдод олгодог."],
      ["生きる ために 悪を 行う ことは 許されるか。", "икирү тамэ ни акү о оконау кото ва юрүсарэрү ка.", "Амьд үлдэхийн тулд муу үйл хийхийг зөвтгөж болох уу?"],
    ],
    [
      ["What does the old woman take from corpses?", "Хөгшин эмэгтэй цогцосноос юу авдаг вэ?", ["hair", "money", "clothes", "food"], 0],
      ["The 芥川賞 is given to…", "芥川賞-ийг… олгодог", ["new writers", "film directors", "poets only", "translators"], 0],
      ["What does the servant finally do?", "Эцэст нь зарц юу хийдэг вэ?", ["takes the old woman's clothes and leaves", "becomes a monk", "returns to his master", "kills himself"], 0],
      ["短編 means…", "短編 гэдэг нь…", ["short story", "novel", "poem", "essay"], 0],
    ],
  ),
  L(
    "jb2-dazai-and-miyazawa",
    ["Dazai Osamu and Miyazawa Kenji", "Дазай Осаму ба Миязава Кэнжи"],
    ["Run, Melos! and Unbeaten by the Rain.", "«Гүй, Мэлос!» ба «Бороонд ч дийлдэлгүй»."],
    15,
    [
      T(
        "太宰治: 走れメロス",
        "Дазай Осаму: «Гүй, Мэлос!»",
        "太宰治 (1909–1948) is best known for the dark 『人間失格』 (No Longer Human), but schoolchildren read his bright story 『走れメロス』 (Run, Melos!, 1940): Melos is sentenced to death by a tyrant king, but asks for three days to attend his sister's wedding, leaving his best friend as a hostage. Exhausted and tempted to give up, he runs back just in time. The king, moved by their trust, says: 信実とは、決して 空虚な 妄想では なかった (Faithfulness was never an empty fantasy).",
        "太宰治 (1909–1948) харанхуй 『人間失格』 (Хүн байх эрхгүй)-ээрээ алдартай ч сурагчид түүний гэгээлэг 『走れメロス』 (Гүй, Мэлос!, 1940) өгүүллэгийг уншдаг: Мэлосыг дарангуйлагч хаан цаазаар авахуулахаар тогтоосон ч тэр дүүгийнхээ хуримд очихоор гурван хоног хүсэж, хамгийн дотны найзаа барьцаанд үлдээнэ. Ядарч туйлдан, бууж өгөх уруу таталтад автсан ч цагтаа амжин гүйж ирнэ. Тэдний итгэлд сэтгэл нь хөдөлсөн хаан: 信実とは、決して 空虚な 妄想では なかった (Үнэнч байдал хэзээ ч хоосон төсөөлөл биш байжээ) гэнэ.",
      ),
      T(
        "宮沢賢治: 雨ニモマケズ",
        "Миязава Кэнжи: «Бороонд ч дийлдэлгүй»",
        "宮沢賢治 (1896–1933), a poet and children's writer from Iwate, wrote 『銀河鉄道の夜』 (Night on the Galactic Railroad). After his death a poem was found in his notebook:\n雨ニモマケズ\n風ニモマケズ\n雪ニモ夏ノ暑サニモマケヌ\n丈夫ナカラダヲモチ…\n(Unbeaten by the rain, unbeaten by the wind, unbowed by snow or summer heat, with a strong body…)\nIt's written in katakana with old grammar (マケヌ = 負けない). After the 2011 tsunami it was recited across Japan as a symbol of endurance.",
        "宮沢賢治 (1896–1933), Иватэгийн яруу найрагч, хүүхдийн зохиолч, 『銀河鉄道の夜』 (Галактикийн төмөр замын шөнө)-г бичсэн. Түүнийг нас барсны дараа тэмдэглэлийн дэвтрээс нь шүлэг олджээ:\n雨ニモマケズ\n風ニモマケズ\n雪ニモ夏ノ暑サニモマケヌ\n丈夫ナカラダヲモチ…\n(Бороонд ч дийлдэлгүй, салхинд ч дийлдэлгүй, цас ч, зуны халуунд ч сөгдөлгүй, бат бөх биетэй…)\nХуучин дүрэмтэй катаканагаар бичсэн (マケヌ = 負けない). 2011 оны цунамийн дараа тэсвэр хатуужлын бэлгэ тэмдэг болж Япон даяар уншигдсан.",
      ),
    ],
    [
      ["友情", "юүжёо", "friendship", "нөхөрлөл"],
      ["信実", "шинжицү", "faithfulness", "үнэнч байдал"],
      ["人質", "хитожичи", "hostage", "барьцаалагдагч"],
      ["詩", "ши", "poem", "шүлэг"],
      ["丈夫", "жёобү", "sturdy, strong", "бат бөх"],
      ["負けない", "макэнай", "not lose, not give in", "дийлдэхгүй"],
    ],
    [
      ["メロスは 友の ために 走った。", "мэросү ва томо но тамэ ни хашитта.", "Мэлос найзынхаа төлөө гүйсэн."],
      ["雨にも 負けず、風にも 負けず。", "амэ ни мо макэзү, казэ ни мо макэзү.", "Бороонд ч дийлдэлгүй, салхинд ч дийлдэлгүй."],
      ["この 詩は 多くの 人を 励ました。", "коно ши ва оокү но хито о хагэмашита.", "Энэ шүлэг олон хүнийг урамшуулсан."],
    ],
    [
      ["Who stays as hostage for Melos?", "Мэлосын төлөө хэн барьцаанд үлддэг вэ?", ["his best friend", "his sister", "the king", "his father"], 0],
      ["マケヌ in modern Japanese is…", "マケヌ орчин үеийн япон хэлээр…", ["負けない", "負けた", "負けよう", "負けろ"], 0],
      ["After 2011, 雨ニモマケズ became a symbol of…", "2011 оноос хойш 雨ニモマケズ… -ын бэлгэ тэмдэг болсон", ["endurance", "romance", "war", "humour"], 0],
      ["Dazai's dark novel 人間失格 means…", "Дазайн харанхуй роман 人間失格 гэдэг нь…", ["No Longer Human", "Run, Melos", "I Am a Cat", "Snow Country"], 0],
    ],
  ),
  L(
    "jb2-murakami",
    ["Murakami Haruki and contemporary fiction", "Мүраками Харүки ба орчин үеийн уран зохиол"],
    ["Why Murakami is read worldwide.", "Мүраками яагаад дэлхий даяар уншигддаг вэ."],
    15,
    [
      T(
        "村上春樹",
        "Мүраками Харүки",
        "村上春樹 (b. 1949) writes in a simple, almost translated style, mixing everyday life (jazz, cooking, running) with the surreal: talking cats, parallel worlds, mysterious wells. Major works: 『ノルウェイの森』 (Norwegian Wood, 1987), 『海辺のカフカ』 (Kafka on the Shore), 『1Q84』. He is translated into 50+ languages, including Mongolian.\n\nOther contemporary names: 吉本ばなな (『キッチン』), 村田沙耶香 (『コンビニ人間』, Convenience Store Woman — about a woman happiest as a perfect store worker), 川上未映子.",
        "村上春樹 (1949 онд төрсөн) энгийн, бараг орчуулсан мэт хэв маягаар бичиж, өдөр тутмын амьдралыг (жазз, хоол хийх, гүйлт) ер бусын зүйлтэй хольдог: ярьдаг муур, зэрэгцээ ертөнц, нууцлаг худаг. Гол бүтээлүүд: 『ノルウェイの森』 (Норвегийн ой, 1987), 『海辺のカフカ』 (Далайн эрэг дээрх Кафка), 『1Q84』. Түүний бүтээлүүд монгол зэрэг 50 гаруй хэлээр орчуулагдсан.\n\nБусад орчин үеийн нэрс: 吉本ばなな (『キッチン』, Гал тогоо), 村田沙耶香 (『コンビニ人間』, Комбинийн хүн — төгс дэлгүүрийн ажилтан байхдаа л хамгийн аз жаргалтай эмэгтэйн тухай), 川上未映子.",
      ),
      N("Murakami's simple sentences make him a good first “real” novelist to read in Japanese. Try the short stories in 『神の子どもたちはみな踊る』.", "Мүракамигийн энгийн өгүүлбэрүүд нь түүнийг япон хэлээр унших анхны «жинхэнэ» зохиолч болгоход тохиромжтой. 『神の子どもたちはみな踊る』 цуглуулгын өгүүллэгүүдийг уншаад үз."),
    ],
    [
      ["現代文学", "гэндай бүнгакү", "contemporary literature", "орчин үеийн уран зохиол"],
      ["翻訳", "хонъякү", "translation", "орчуулга"],
      ["文体", "бүнтай", "writing style", "хэв маяг"],
      ["幻想的", "гэнсоотэки", "fantastical", "ер бусын, уран сэтгэмжит"],
      ["作品", "сакүхин", "work (of art)", "бүтээл"],
      ["読者", "докүша", "reader", "уншигч"],
    ],
    [
      ["村上春樹の 作品は 50以上の 言語に 翻訳されて いる。", "мүраками харүки но сакүхин ва гожюү ижёо но гэнго ни хонъякү сарэтэ ирү.", "Мүраками Харүкигийн бүтээлүүд 50 гаруй хэлээр орчуулагдсан."],
      ["彼の 文体は シンプルで 読みやすい。", "карэ но бүнтай ва шинпүрү дэ ёмиясүй.", "Түүний хэв маяг энгийн, уншихад амар."],
      ["『コンビニ人間』は 海外でも 人気が ある。", "комбини нинген ва кайгай дэ мо нинки га арү.", "«Комбинийн хүн» гадаадад ч алдартай."],
    ],
    [
      ["Murakami's style is often described as…", "Мүракамигийн хэв маягийг ихэвчлэн… гэж тодорхойлдог", ["simple, mixing everyday life and the surreal", "classical and difficult", "poetic in old Japanese", "academic"], 0],
      ["コンビニ人間 is about…", "コンビニ人間 нь… -ын тухай", ["a woman happiest as a store worker", "a cat", "a samurai", "a detective"], 0],
      ["翻訳 means…", "翻訳 гэдэг нь…", ["translation", "interpretation (spoken)", "writing style", "a novel"], 0],
      ["Norwegian Wood was published in…", "«Норвегийн ой»… онд хэвлэгдсэн", ["1987", "1914", "1950", "2010"], 0],
    ],
  ),
  L(
    "jb2-reading-literature",
    ["How to read Japanese literature", "Японы уран зохиолыг хэрхэн унших вэ"],
    ["Literary grammar and talking about books.", "Утга зохиолын дүрэм ба ном хэлэлцэх."],
    14,
    [
      T(
        "Literary features",
        "Утга зохиолын онцлог",
        "• Plain and である style in narration; the subject is often omitted.\n• Old forms: 〜ず (not), 〜ぬ (not), 〜まい (won't), 〜ごとし (like), 〜べし (should).\n• Inner speech without quotation marks; free indirect style.\n• Onomatopoeia (擬音語 / 擬態語): しんしんと (snow falling silently), じっと (staring), ぼんやり (absent-mindedly).\n\nTalking about a book: 〜を テーマに した 作品 (a work on the theme of…), 〜が 印象に 残った (… left an impression), 〜に 共感した (I empathised with…), 結末 (ending), 伏線 (foreshadowing).",
        "• Өгүүлэмжид энгийн ба である хэв; өгүүлэгч ихэвчлэн орхигдоно.\n• Хуучин хэлбэр: 〜ず (-гүй), 〜ぬ (-гүй), 〜まい (-хгүй), 〜ごとし (… шиг), 〜べし (… ёстой).\n• Хашилтгүй дотоод яриа; чөлөөт шууд бус хэв.\n• Дуу/байдал дууриах үг (擬音語 / 擬態語): しんしんと (цас чимээгүй орох), じっと (ширтэх), ぼんやり (бодлогошронгуй).\n\nНомын тухай ярих: 〜を テーマに した 作品 (… сэдэвтэй бүтээл), 〜が 印象に 残った (… сэтгэлд үлдсэн), 〜に 共感した (… -тай санал нэгдсэн), 結末 (төгсгөл), 伏線 (урьдчилсан сэжүүр).",
      ),
    ],
    [
      ["テーマ", "тээма", "theme", "сэдэв"],
      ["印象", "иншёо", "impression", "сэтгэгдэл"],
      ["共感", "кёокан", "empathy", "сэтгэл нийлэх"],
      ["結末", "кэцүмацү", "ending", "төгсгөл"],
      ["伏線", "фүкүсэн", "foreshadowing", "урьдчилсан сэжүүр"],
      ["擬態語", "гитайго", "mimetic word", "байдал дууриах үг"],
    ],
    [
      ["この 小説は 家族を テーマに した 作品です。", "коно шёосэцү ва казокү о тээма ни шита сакүхин дэсү.", "Энэ роман гэр бүлийг сэдэв болгосон бүтээл."],
      ["主人公の 気持ちに 共感しました。", "шюжинкоо но кимочи ни кёокан шимашита.", "Гол дүрийн сэтгэлтэй нэгдсэн."],
      ["結末が 強く 印象に 残った。", "кэцүмацү га цүёкү иншёо ни нокотта.", "Төгсгөл нь сэтгэлд хүчтэй үлдсэн."],
    ],
    [
      ["伏線 is…", "伏線 бол…", ["foreshadowing", "the ending", "the theme", "a character"], 0],
      ["〜ず in literature means…", "Уран зохиол дахь 〜ず…", ["not", "must", "let's", "past"], 0],
      ["しんしんと describes…", "しんしんと нь… дүрсэлнэ", ["snow falling silently", "loud rain", "a fast run", "laughter"], 0],
      ["共感した means…", "共感した гэдэг нь…", ["I empathised", "I disagreed", "I was bored", "I translated"], 0],
    ],
  ),
];

/* ───────────── Module 8: Science, technology and the environment ───────────── */

const m8 = [
  L(
    "jb2-technology",
    ["Technology and AI", "Технологи ба хиймэл оюун"],
    ["Robots, AI and the digital society.", "Робот, хиймэл оюун, дижитал нийгэм."],
    15,
    [
      T(
        "A robot nation",
        "Роботын улс",
        "Japan has long led in robotics (産業用ロボット, industrial robots) and is developing 介護ロボット and AI to cope with labour shortages. Key words: 人工知能 (AI), 自動運転 (self-driving), 生成AI (generative AI), デジタル化 (digitalisation), 個人情報保護 (data protection), サイバー攻撃 (cyberattack).\n\nDebate points: AI に 仕事を 奪われる (jobs taken by AI) vs 人手不足の 解消 (solving labour shortage); 便利さ vs プライバシー.",
        "Япон робот техникт (産業用ロボット, үйлдвэрийн робот) удаан тэргүүлж ирсэн бөгөөд ажиллах хүчний хомсдолыг даван туулахын тулд 介護ロボット (асаргааны робот), хиймэл оюун хөгжүүлж байна. Түлхүүр үгс: 人工知能 (хиймэл оюун), 自動運転 (өөрөө жолоодох), 生成AI (бүтээгч хиймэл оюун), デジタル化 (дижиталчлал), 個人情報保護 (хувийн мэдээллийн хамгаалалт), サイバー攻撃 (кибер халдлага).\n\nМаргааны цэг: AI に 仕事を 奪われる (ажлаа хиймэл оюунд булаалгах) ба 人手不足の 解消 (ажиллах хүчний хомсдолыг шийдэх); 便利さ (тав тух) ба プライバシー.",
      ),
      N("Mongolia's e-Mongolia platform made many government services digital — a good comparison topic with Japan's slower マイナンバー rollout.", "Монголын e-Mongolia платформ төрийн олон үйлчилгээг цахим болгосон — Японы удаан нэвтэрсэн マイナンバー-тэй харьцуулах сайн сэдэв."),
    ],
    [
      ["人工知能", "жинкоо чиноо", "artificial intelligence", "хиймэл оюун"],
      ["自動運転", "жидоо унтэн", "self-driving", "өөрөө жолоодох"],
      ["技術", "гижюцү", "technology, technique", "технологи"],
      ["開発", "кайхацү", "development", "хөгжүүлэлт"],
      ["奪う", "үбаү", "to take away", "булаах"],
      ["普及", "фүкюү", "spread, popularisation", "дэлгэрэлт"],
    ],
    [
      ["人工知能の 開発が 急速に 進んで いる。", "жинкоо чиноо но кайхацү га кюүсокү ни сүсүндэ ирү.", "Хиймэл оюуны хөгжүүлэлт хурдацтай явагдаж байна."],
      ["AIに 仕事を 奪われると 心配する 人も いる。", "эй ай ни шигото о үбаварэрү то шинпай сүрү хито мо ирү.", "Ажлаа хиймэл оюунд булаалгана гэж санаа зовдог хүмүүс ч бий."],
      ["自動運転の 普及には まだ 時間が かかる。", "жидоо унтэн но фүкюү ни ва мада жикан га какарү.", "Өөрөө жолоодох машин дэлгэрэхэд хугацаа шаардлагатай хэвээр."],
    ],
    [
      ["人工知能 is…", "人工知能 бол…", ["artificial intelligence", "a robot arm", "a computer virus", "the internet"], 0],
      ["自動運転 means…", "自動運転 гэдэг нь…", ["self-driving", "public transport", "a driving licence", "a traffic jam"], 0],
      ["普及 means…", "普及 гэдэг нь…", ["spread / becoming common", "invention", "failure", "price"], 0],
      ["Japan develops care robots mainly because of…", "Япон асаргааны роботыг гол нь… -аас болж хөгжүүлдэг", ["labour shortages", "high unemployment", "cheap labour", "tourism"], 0],
    ],
  ),
  L(
    "jb2-energy-and-climate",
    ["Energy and climate", "Эрчим хүч ба уур амьсгал"],
    ["Nuclear power, renewables and carbon neutrality.", "Цөмийн эрчим хүч, сэргээгдэх эрчим хүч, нүүрстөрөгчийн саармагжилт."],
    16,
    [
      T(
        "After Fukushima",
        "Фүкүшимагийн дараа",
        "The 2011 Great East Japan Earthquake (東日本大震災) caused the 福島第一原発事故 (Fukushima Daiichi nuclear accident). Most nuclear plants stopped; Japan relied more on imported coal and gas, then slowly restarted some reactors.\n\nGoal: カーボンニュートラル by 2050. Growth areas: 太陽光発電 (solar), 風力発電 (wind, especially offshore), 水素 (hydrogen).\n\nMongolia's opportunity: the Gobi has enormous solar and wind potential; the アジア・スーパーグリッド idea would send Mongolian renewable power to China, Korea and Japan.",
        "2011 оны Зүүн Японы их газар хөдлөлт (東日本大震災) нь 福島第一原発事故 (Фүкүшима Дайичи атомын цахилгаан станцын осол)-ыг үүсгэсэн. Ихэнх атомын станц зогсож, Япон импортын нүүрс, хийнд илүү найдаж, дараа нь зарим реакторыг аажмаар дахин ажиллуулсан.\n\nЗорилт: 2050 он гэхэд カーボンニュートラル (нүүрстөрөгчийн саармагжилт). Өсөлтийн салбар: 太陽光発電 (нарны эрчим хүч), 風力発電 (салхины, ялангуяа далайн), 水素 (устөрөгч).\n\nМонголын боломж: Говь нар, салхины асар их нөөцтэй; アジア・スーパーグリッド (Азийн супер сүлжээ) санаа нь Монголын сэргээгдэх эрчим хүчийг Хятад, Солонгос, Японд хүргэх юм.",
      ),
    ],
    [
      ["原子力発電", "гэншиёкү хацүдэн", "nuclear power", "цөмийн эрчим хүч"],
      ["再生可能エネルギー", "сайсэй каноо энэругии", "renewable energy", "сэргээгдэх эрчим хүч"],
      ["太陽光", "тайёокоо", "sunlight, solar", "нарны гэрэл"],
      ["風力", "фүүриёкү", "wind power", "салхины хүч"],
      ["排出", "хайшюцү", "emission", "ялгарал"],
      ["削減", "сакүгэн", "reduction", "бууруулалт"],
    ],
    [
      ["ゴビ砂漠は 太陽光発電に 向いて いる。", "гоби сабакү ва тайёокоо хацүдэн ни мүитэ ирү.", "Говийн цөл нарны эрчим хүчинд тохиромжтой."],
      ["二酸化炭素の 排出を 削減しなければ ならない。", "нисанка тансо но хайшюцү о сакүгэн шинакэрэба наранай.", "Нүүрсхүчлийн хийн ялгарлыг бууруулах ёстой."],
      ["事故の 後、多くの 原発が 停止した。", "жико но ато, оокү но гэнпацү га тэйши шита.", "Ослын дараа олон атомын станц зогссон."],
    ],
    [
      ["The Fukushima accident happened in…", "Фүкүшимагийн осол… онд болсон", ["2011", "1995", "2001", "2020"], 0],
      ["再生可能エネルギー is…", "再生可能エネルギー бол…", ["renewable energy", "nuclear energy", "coal", "oil"], 0],
      ["The Gobi has great potential for…", "Говь… -ын асар их боломжтой", ["solar and wind power", "fishing", "rice farming", "nuclear plants"], 0],
      ["削減 means…", "削減 гэдэг нь…", ["reduction", "increase", "emission", "production"], 0],
    ],
  ),
  L(
    "jb2-medicine-and-health",
    ["Medicine and public health", "Анагаах ухаан ба нийгмийн эрүүл мэнд"],
    ["Health insurance, lifestyle disease and medical vocabulary.", "Эрүүл мэндийн даатгал, амьдралын хэв маягийн өвчин, анагаахын үгс."],
    15,
    [
      T(
        "Japan's healthcare",
        "Японы эрүүл мэндийн тогтолцоо",
        "Japan has 国民皆保険 (universal health insurance): patients usually pay 30% of costs (less for children and the elderly). People get yearly 健康診断 (health check-ups) through work.\n\nCommon terms: 生活習慣病 (lifestyle diseases: diabetes 糖尿病, high blood pressure 高血圧), 予防 (prevention), 感染症 (infectious disease), ワクチン, 副作用 (side effect), 処方箋 (prescription), 手術 (surgery), 入院 / 退院 (admission / discharge).",
        "Япон 国民皆保険 (нийт ард түмний эрүүл мэндийн даатгал)-тай: өвчтөнүүд ихэвчлэн зардлын 30%-ийг төлдөг (хүүхэд, ахмадад бага). Хүмүүс ажлаараа жил бүр 健康診断 (эрүүл мэндийн үзлэг) хийлгэдэг.\n\nТүгээмэл нэр томьёо: 生活習慣病 (амьдралын хэв маягийн өвчин: чихрийн шижин 糖尿病, цусны даралт ихсэх 高血圧), 予防 (урьдчилан сэргийлэх), 感染症 (халдварт өвчин), ワクチン (вакцин), 副作用 (гаж нөлөө), 処方箋 (жор), 手術 (мэс засал), 入院 / 退院 (хэвтэх / гарах).",
      ),
      N("Mongolian patients sometimes travel to Japan or Korea for treatment; medical interpreters (医療通訳) are a growing profession.", "Монгол өвчтөнүүд заримдаа Япон, Солонгост эмчлүүлэхээр явдаг; эмнэлгийн орчуулагч (医療通訳) өсөн нэмэгдэж буй мэргэжил."),
    ],
    [
      ["健康診断", "кэнкоо шиндан", "health check-up", "эрүүл мэндийн үзлэг"],
      ["予防", "ёбоо", "prevention", "урьдчилан сэргийлэх"],
      ["副作用", "фүкүсаё", "side effect", "гаж нөлөө"],
      ["手術", "шюжюцү", "surgery", "мэс засал"],
      ["入院", "нюүин", "hospitalisation", "эмнэлэгт хэвтэх"],
      ["糖尿病", "тоонёобёо", "diabetes", "чихрийн шижин"],
    ],
    [
      ["年に 一度 健康診断を 受けて ください。", "нэн ни ичидо кэнкоо шиндан о үкэтэ күдасай.", "Жилд нэг удаа эрүүл мэндийн үзлэгт хамрагдаарай."],
      ["この 薬には 眠く なる 副作用が あります。", "коно күсүри ни ва нэмүкү нарү фүкүсаё га аримасү.", "Энэ эм нойр хүргэх гаж нөлөөтэй."],
      ["父は 来週 手術を 受ける 予定だ。", "чичи ва райшюү шюжюцү о үкэрү ётэй да.", "Аав ирэх долоо хоногт мэс засал хийлгэхээр төлөвлөсөн."],
    ],
    [
      ["国民皆保険 means…", "国民皆保険 гэдэг нь…", ["universal health insurance", "private insurance only", "free hospitals", "life insurance"], 0],
      ["副作用 is…", "副作用 бол…", ["a side effect", "a prescription", "a vaccine", "a check-up"], 0],
      ["Patients in Japan usually pay…", "Японд өвчтөнүүд ихэвчлэн… төлдөг", ["30%", "100%", "0%", "70%"], 0],
      ["予防 means…", "予防 гэдэг нь…", ["prevention", "treatment", "surgery", "diagnosis"], 0],
    ],
  ),
  L(
    "jb2-space-and-science",
    ["Science news", "Шинжлэх ухааны мэдээ"],
    ["Space, Nobel prizes and explaining research.", "Сансар, Нобелийн шагнал, судалгаа тайлбарлах."],
    15,
    [
      T(
        "Japan in science",
        "Шинжлэх ухаан дахь Япон",
        "Japan has many Nobel laureates in science, e.g. 山中伸弥 (iPS cells, 2012) and 本庶佑 (cancer immunotherapy, 2018). JAXA (Japan's space agency) brought back asteroid samples with はやぶさ and はやぶさ2.\n\nLanguage of research: 研究 (research), 実験 (experiment), 仮説 (hypothesis), 結果 (result), 発見 (discovery), 〜を 明らかに する (to clarify), 〜と 考えられる (it is thought that), 〜が 期待される (… is expected).",
        "Япон шинжлэх ухаанд олон Нобелийн шагналтантай, жишээ нь 山中伸弥 (iPS эс, 2012), 本庶佑 (хорт хавдрын дархлаа эмчилгээ, 2018). JAXA (Японы сансрын агентлаг) はやぶさ, はやぶさ2 хөлгөөр астероидын дээж авчирсан.\n\nСудалгааны хэл: 研究 (судалгаа), 実験 (туршилт), 仮説 (таамаглал), 結果 (үр дүн), 発見 (нээлт), 〜を 明らかに する (тодруулах), 〜と 考えられる (… гэж үзэж байна), 〜が 期待される (… хүлээгдэж байна).",
      ),
      N("Mongolia has a long tradition in astronomy and is also famous among scientists for dinosaur fossils from the Gobi — 恐竜の 化石.", "Монгол одон орон судлалын урт уламжлалтай бөгөөд Говийн үлэг гүрвэлийн олдвороор — 恐竜の 化石 — эрдэмтдийн дунд алдартай."),
    ],
    [
      ["研究", "кэнкюү", "research", "судалгаа"],
      ["実験", "жиккэн", "experiment", "туршилт"],
      ["仮説", "касэцү", "hypothesis", "таамаглал"],
      ["発見", "хаккэн", "discovery", "нээлт"],
      ["恐竜", "кёорюү", "dinosaur", "үлэг гүрвэл"],
      ["化石", "касэки", "fossil", "чулуужсан олдвор"],
    ],
    [
      ["ゴビ砂漠で 恐竜の 化石が 発見された。", "гоби сабакү дэ кёорюү но касэки га хаккэн сарэта.", "Говийн цөлөөс үлэг гүрвэлийн чулуужсан яс олдсон."],
      ["実験の 結果、仮説が 正しい ことが 明らかに なった。", "жиккэн но кэкка, касэцү га тадашии кото га акирака ни натта.", "Туршилтын үр дүнд таамаглал зөв болох нь тодорхой болсон."],
      ["新しい 治療法の 開発が 期待されて いる。", "атарашии чирёохоо но кайхацү га китай сарэтэ ирү.", "Шинэ эмчилгээний арга хөгжүүлэгдэх нь хүлээгдэж байна."],
    ],
    [
      ["仮説 is…", "仮説 бол…", ["a hypothesis", "a result", "a fossil", "an experiment"], 0],
      ["はやぶさ brought back samples from…", "はやぶさ… -аас дээж авчирсан", ["an asteroid", "the Moon", "Mars", "the Sun"], 0],
      ["The Gobi is famous for…", "Говь… -оороо алдартай", ["dinosaur fossils", "volcanoes", "rainforests", "glaciers"], 0],
      ["〜が 期待される means…", "〜が 期待される гэдэг нь…", ["… is expected / hoped for", "… is forbidden", "… failed", "… was discovered"], 0],
    ],
  ),
  L(
    "jb2-sdgs",
    ["SDGs and global issues", "Тогтвортой хөгжлийн зорилго ба дэлхийн асуудал"],
    ["How Japan talks about sustainability.", "Япон тогтвортой байдлын тухай хэрхэн ярьдаг вэ."],
    14,
    [
      T(
        "SDGs in Japan",
        "Японд SDGs",
        "The UN's 持続可能な 開発目標 (SDGs) are everywhere in Japan — companies wear the colourful badge, schools teach it. Key ideas: 貧困 (poverty), 格差 (inequality / gap), 食品ロス (food waste — Japan wastes millions of tonnes a year), ジェンダー平等, 海洋プラスチック (ocean plastic), フェアトレード.\n\nMongolian topics to explain in Japanese: 砂漠化 and 過放牧 (overgrazing), ゾド (dzud — severe winter disasters killing livestock), and 大気汚染 in Ulaanbaatar.",
        "НҮБ-ын 持続可能な 開発目標 (SDGs, тогтвортой хөгжлийн зорилго) Японд хаа сайгүй — компаниуд өнгөлөг энгэрийн тэмдэг зүүж, сургуулиуд заадаг. Гол санаа: 貧困 (ядуурал), 格差 (тэгш бус байдал), 食品ロス (хүнсний хаягдал — Япон жилд хэдэн сая тонн хүнс хаядаг), ジェンダー平等 (жендэрийн тэгш байдал), 海洋プラスチック (далайн хуванцар), フェアトレード (шударга худалдаа).\n\nЯпон хэлээр тайлбарлах монгол сэдэв: 砂漠化 (цөлжилт), 過放牧 (хэт бэлчээрлэлт), ゾド (зуд — малыг хорооох хүнд өвлийн гамшиг), Улаанбаатарын 大気汚染.",
      ),
    ],
    [
      ["持続可能", "жизокү каноо", "sustainable", "тогтвортой"],
      ["貧困", "хинкон", "poverty", "ядуурал"],
      ["格差", "какүса", "gap, inequality", "ялгаа, тэгш бус байдал"],
      ["食品ロス", "шёкүхин росү", "food waste", "хүнсний хаягдал"],
      ["過放牧", "кахоободокү", "overgrazing", "хэт бэлчээрлэлт"],
      ["家畜", "качикү", "livestock", "мал"],
    ],
    [
      ["食品ロスを 減らす ために、何が できるでしょうか。", "шёкүхин росү о хэрасү тамэ ни, нани га дэкирү дэшёо ка.", "Хүнсний хаягдлыг багасгахын тулд юу хийж болох вэ?"],
      ["ゾドで 多くの 家畜が 死んだ。", "зодо дэ оокү но качикү га шинда.", "Зудаар олон мал үхсэн."],
      ["都市と 地方の 格差が 広がって いる。", "тоши то чихоо но какүса га хирогаттэ ирү.", "Хот, орон нутгийн ялгаа тэлж байна."],
    ],
    [
      ["持続可能 means…", "持続可能 гэдэг нь…", ["sustainable", "profitable", "dangerous", "temporary"], 0],
      ["ゾド is…", "ゾド бол…", ["a severe winter disaster for livestock", "a festival", "a sand storm only", "a type of ger"], 0],
      ["格差 means…", "格差 гэдэг нь…", ["gap / inequality", "poverty", "growth", "trade"], 0],
      ["過放牧 causes…", "過放牧… үүсгэдэг", ["desertification", "flooding", "earthquakes", "typhoons"], 0],
    ],
  ),
];

export const japaneseB2Part4: Module[] = [
  mod(7, "modern-literature", bi("Modern literature", "Орчин үеийн уран зохиол"), bi("Sōseki, Akutagawa, Dazai and Miyazawa, Murakami, and how to read and discuss fiction.", "Сосэки, Акүтагава, Дазай ба Миязава, Мүраками, уран зохиол унших, хэлэлцэх арга."), m7),
  mod(8, "science-and-environment", bi("Science, technology and the environment", "Шинжлэх ухаан, технологи, байгаль орчин"), bi("AI and robots, energy and climate, medicine, science news and the SDGs.", "Хиймэл оюун ба робот, эрчим хүч ба уур амьсгал, анагаах ухаан, шинжлэх ухааны мэдээ, SDGs."), m8),
];
