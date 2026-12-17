import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * Japanese — Upper-intermediate B2 (about JLPT N2), modules 9–10, for Mongolian speakers. To be checked by a Japanese teacher.
 */

/* ───────────── Module 9: Mind, culture and dialects ───────────── */

const m9 = [
  L(
    "jb2-honne-tatemae",
    ["Honne and tatemae", "Хоннэ ба татэмаэ"],
    ["True feelings and public face.", "Жинхэнэ сэтгэл ба олны өмнөх нүүр."],
    16,
    [
      T(
        "Two layers of communication",
        "Харилцааны хоёр давхарга",
        "本音 (ほんね) is what you really think; 建前 (たてまえ) is what you say in public to keep harmony. A famous example is ぶぶ漬け in Kyōto: if a host offers ぶぶ漬けでも どうどす？ (Would you like some rice with tea?), it traditionally means “it's time for you to go”.\n\nTatemae is not simply lying — it's a social skill. Many Japanese say they show honne only to close friends, often over drinks. Learners should neither take every polite word literally nor assume everything is fake.",
        "本音 (ほんね) бол жинхэнэ бодол; 建前 (たてまえ) бол эв найрамдлыг хадгалахын тулд олны өмнө хэлдэг зүйл. Алдартай жишээ бол Киотогийн ぶぶ漬け: гэрийн эзэн ぶぶ漬けでも どうどす？ (Цайтай будаа идэх үү?) гэвэл уламжлал ёсоор «явах цаг боллоо» гэсэн утгатай.\n\nТатэмаэ бол зүгээр л худал хэлэх биш — нийгмийн ур чадвар. Олон японы хүн хоннэгээ зөвхөн дотны найздаа, ихэвчлэн архины ширээний ард харуулдаг гэдэг. Суралцагчид эелдэг үг бүрийг шууд утгаар нь ойлгох ч, бүх зүйлийг хуурамч гэж бодох ч хэрэггүй.",
      ),
      N("Mongolians often describe themselves as direct (шулуун). Understanding tatemae prevents misunderstandings in both directions.", "Монголчууд өөрсдийгөө шулуун гэж тодорхойлох нь элбэг. Татэмаэг ойлгох нь хоёр талын үл ойлголцлоос сэргийлнэ."),
    ],
    [
      ["本音", "хоннэ", "true feelings", "жинхэнэ сэтгэл"],
      ["建前", "татэмаэ", "public stance", "олны өмнөх байр суурь"],
      ["遠慮", "энрёо", "restraint, holding back", "биеэ барих, эвгүйцэх"],
      ["社交辞令", "шякоо жирэй", "polite social phrase", "ёс төдий үг"],
      ["和", "ва", "harmony", "эв найрамдал"],
      ["気を 遣う", "ки о цүкаү", "to be considerate", "анхаарал тавих"],
    ],
    [
      ["「また 今度 ご飯でも」は 社交辞令の ことが 多い。", "мата кондо гохан дэмо ва шякоо жирэй но кото га ооий.", "«Дараа хоол идье» гэдэг нь ихэвчлэн ёс төдий үг."],
      ["お酒を 飲むと、本音が 出る。", "осакэ о номү то, хоннэ га дэрү.", "Архи уухаар жинхэнэ сэтгэл гардаг."],
      ["遠慮しないで、たくさん 食べて ください。", "энрёо шинайдэ, такүсан табэтэ күдасай.", "Эвгүйцэлгүй их идээрэй."],
    ],
    [
      ["建前 is…", "建前 бол…", ["the public stance", "true feelings", "a building", "a dialect"], 0],
      ["ぶぶ漬けでも どうどす？ traditionally hints…", "ぶぶ漬けでも どうどす？ уламжлал ёсоор… гэж сануулна", ["it's time to leave", "please stay the night", "dinner is ready", "I'm hungry"], 0],
      ["社交辞令 is…", "社交辞令 бол…", ["a polite phrase not meant literally", "a legal document", "a party", "a promise"], 0],
      ["遠慮しないで means…", "遠慮しないで гэдэг нь…", ["don't hold back", "don't come", "don't eat", "don't speak"], 0],
    ],
  ),
  L(
    "jb2-uchi-soto-kuuki",
    ["Uchi-soto and reading the air", "Үчи-сото ба агаар унших"],
    ["In-groups, out-groups and 空気を 読む.", "Дотоод ба гадаад бүлэг, 空気を 読む."],
    15,
    [
      T(
        "内 and 外",
        "Дотоод ба гадаад",
        "Japanese constantly divides people into 内 (uchi, my group: family, company) and 外 (soto, outsiders). This decides keigo: you humble your 内 to the 外 (that's why you say 部長の 田中は… to a customer).\n\n空気を 読む (read the air) means sensing what others feel without being told. Someone who can't is KY (空気が 読めない). Related: 忖度 (そんたく, guessing and acting on a superior's wishes) — a word that became famous in political scandals.\n\n出る 杭は 打たれる (The nail that sticks out gets hammered down) expresses pressure to conform.",
        "Япон хэл хүмүүсийг байнга 内 (үчи, миний бүлэг: гэр бүл, компани), 外 (сото, гадныхан) гэж хуваадаг. Энэ кэйгог тодорхойлно: 外-д 内-гээ даруу болгоно (тиймээс үйлчлүүлэгчид 部長の 田中は… гэж хэлдэг).\n\n空気を 読む (агаар унших) нь хэлүүлэлгүйгээр бусдын сэтгэлийг мэдрэх. Чаддаггүй хүнийг KY (空気が 読めない) гэдэг. Холбоотой: 忖度 (そんたく, дээд хүний хүслийг таамаглаж үйлдэх) — улс төрийн дуулианаар алдаршсан үг.\n\n出る 杭は 打たれる (Цухуйсан хадаасыг цохино) нь нийтэд нийцэх дарамтыг илэрхийлнэ.",
      ),
      N("Compare with Mongolian culture: is standing out praised or criticised in your workplace or school? It makes a good discussion topic.", "Монгол соёлтой харьцуул: танай ажил, сургуульд ялгарч харагдахыг магтдаг уу, шүүмжилдэг үү? Хэлэлцэх сайхан сэдэв."),
    ],
    [
      ["内 / 外", "үчи / сото", "in-group / out-group", "дотоод / гадаад бүлэг"],
      ["空気を 読む", "күүки о ёмү", "read the atmosphere", "уур амьсгалыг мэдрэх"],
      ["忖度", "сонтакү", "anticipating others' wishes", "бусдын хүслийг таах"],
      ["杭", "күй", "stake, nail", "гадас, хадаас"],
      ["同調圧力", "доочёо ацүриёкү", "peer pressure", "нийцүүлэх дарамт"],
      ["集団", "шюүдан", "group", "бүлэг"],
    ],
    [
      ["彼は 空気が 読めないから、困る。", "карэ ва күүки га ёмэнай кара, комарү.", "Тэр уур амьсгалыг мэдэрдэггүй тул төвөгтэй."],
      ["出る 杭は 打たれる。", "дэрү күй ва үтарэрү.", "Цухуйсан хадаасыг цохино."],
      ["日本の 社会には 同調圧力が ある。", "нихон но шякай ни ва доочёо ацүриёкү га арү.", "Японы нийгэмд нийцүүлэх дарамт бий."],
    ],
    [
      ["空気を 読む means…", "空気を 読む гэдэг нь…", ["sensing the mood without being told", "checking the weather", "reading a newspaper", "breathing deeply"], 0],
      ["To a customer, your boss is…", "Үйлчлүүлэгчийн хувьд таны дарга…", ["内 (in-group) — so you humble him", "外 — so you raise him", "neither", "always called 様"], 0],
      ["出る 杭は 打たれる expresses…", "出る 杭は 打たれる… илэрхийлнэ", ["pressure to conform", "hard work pays", "early bird gets the worm", "honesty is best"], 0],
      ["忖度 means…", "忖度 гэдэг нь…", ["acting on others' unspoken wishes", "open disagreement", "a bribe", "a contract"], 0],
    ],
  ),
  L(
    "jb2-kansai-ben",
    ["Kansai dialect", "Кансайн аялгуу"],
    ["Osaka speech: めっちゃ, あかん, おおきに.", "Осакагийн яриа: めっちゃ, あかん, おおきに."],
    15,
    [
      T(
        "関西弁 basics",
        "Кансайн аялгууны үндэс",
        "Kansai (Osaka, Kyōto, Kōbe) has the most famous dialect, used by many comedians.\n• だ → や: そうや (= そうだ), あかん (= だめ), ほんま (= ほんとう), めっちゃ (= とても), おおきに (= ありがとう).\n• Negative ない → へん: わからへん, 行かへん.\n• 〜てる → 〜とる / 〜てはる (respect in Kyōto): 先生が 来てはる.\n• なんでやねん！ (Why? / What are you saying! — the classic comedy retort).\n• Different pitch accent: ありがとう in Kansai rises on が.",
        "Кансай (Осака, Киото, Кобэ) хамгийн алдартай аялгуутай бөгөөд олон хошин урлагийн жүжигчин хэрэглэдэг.\n• だ → や: そうや (= そうだ), あかん (= だめ), ほんま (= ほんとう), めっちゃ (= とても), おおきに (= ありがとう).\n• Үгүйсгэл ない → へん: わからへん, 行かへん.\n• 〜てる → 〜とる / 〜てはる (Киотод хүндэтгэл): 先生が 来てはる.\n• なんでやねん！ (Яагаад? / Чи юу яриад байгаа юм! — хошин урлагийн сонгодог хариулт).\n• Өөр аялга: Кансайд ありがとう нь が дээр өргөгддөг.",
      ),
      T(
        "Manzai comedy",
        "Манзай хошин шог",
        "漫才 (まんざい) is two-person stand-up from Osaka: the ボケ (funny one) says something silly and the ツッコミ (straight one) corrects him, often with なんでやねん！ and a slap. Watching manzai is a great way to train your ear for fast Kansai speech.",
        "漫才 (まんざい) бол Осакагийн хоёр хүний тайзны хошигнол: ボケ (инээдтэй нь) тэнэг юм хэлж, ツッコミ (засагч нь) түүнийг ихэвчлэн なんでやねん！ гэж алгадан засдаг. Манзай үзэх нь хурдан Кансай яриаг сонсож дасах сайн арга.",
      ),
    ],
    [
      ["関西弁", "кансайбэн", "Kansai dialect", "Кансайн аялгуу"],
      ["めっちゃ", "мэччя", "very (Kansai)", "маш (Кансай)"],
      ["あかん", "акан", "no good (Kansai)", "болохгүй (Кансай)"],
      ["ほんま", "хонма", "really (Kansai)", "үнэхээр (Кансай)"],
      ["おおきに", "оокини", "thank you (Kansai)", "баярлалаа (Кансай)"],
      ["漫才", "манзай", "manzai comedy", "манзай хошин шог"],
    ],
    [
      ["これ、めっちゃ うまいやん！", "корэ, мэччя үмай ян!", "Энэ ёстой амттай юм аа!"],
      ["そんなん あかんで。", "сонна н акан дэ.", "Тэгж болохгүй шүү."],
      ["ほんまに おおきに。", "хонма ни оокини.", "Үнэхээр баярлалаа."],
    ],
    [
      ["Kansai あかん means…", "Кансайн あかん гэдэг нь…", ["だめ", "ありがとう", "ほんとう", "とても"], 0],
      ["わからへん is Kansai for…", "わからへん нь Кансайгаар…", ["わからない", "わかった", "わかる", "わかりたい"], 0],
      ["なんでやねん is…", "なんでやねん бол…", ["a classic comedy retort", "a greeting", "a food", "a place"], 0],
      ["In manzai, the ツッコミ…", "Манзайд ツッコミ…", ["corrects the funny one", "says silly things", "sings", "stays silent"], 0],
    ],
  ),
  L(
    "jb2-role-language",
    ["Role language in anime and manga", "Анимэ, мангын дүрийн хэл"],
    ["Why characters speak the way they do.", "Дүрүүд яагаад ингэж ярьдаг вэ."],
    14,
    [
      T(
        "役割語",
        "Дүрийн хэл",
        "役割語 (role language) is a stereotyped way of speaking that tells you who a character is:\n• Old professor: わしは 博士じゃ。知って おるぞ。(わし, じゃ, おる)\n• Samurai: 拙者は 〜で ござる。\n• Rich young lady: わたくし、〜ですわ。〜ですのよ。\n• Tough boy: 俺は 〜だぜ。てめえ！\n• Foreigner / robot in old manga: ワタシ、日本語 ワカリマス.\n\nNobody really talks like this! Using role language in real life sounds like a joke — so learn to recognise it, not to copy it.",
        "役割語 (дүрийн хэл) бол дүр хэн болохыг хэлдэг загварчилсан ярих арга:\n• Хөгшин профессор: わしは 博士じゃ。知って おるぞ。(わし, じゃ, おる)\n• Самурай: 拙者は 〜で ござる。\n• Баян залуу хатагтай: わたくし、〜ですわ。〜ですのよ。\n• Ширүүн хүү: 俺は 〜だぜ。てめえ！\n• Хуучин мангад гадаад хүн / робот: ワタシ、日本語 ワカリマス.\n\nХэн ч бодитоор ингэж ярьдаггүй! Бодит амьдралд дүрийн хэл хэрэглэвэл хошигнол мэт сонсогдоно — тиймээс таньж сур, дуурайх хэрэггүй.",
      ),
      N("This is why learners who studied only from anime sometimes sound rude or strange. You now have the tools to know the difference.", "Зөвхөн анимэгаас сурсан суралцагчид заримдаа бүдүүлэг эсвэл хачин сонсогддогийн шалтгаан энэ. Одоо та ялгааг мэдэх хэрэгсэлтэй боллоо."),
    ],
    [
      ["役割語", "якүвариго", "role language", "дүрийн хэл"],
      ["博士", "хакасэ", "professor, doctor (PhD)", "доктор, эрдэмтэн"],
      ["拙者", "сэсся", "I (samurai, humble)", "би (самурай, даруу)"],
      ["俺", "орэ", "I (male, rough)", "би (эрэгтэй, бүдүүлэг)"],
      ["わし", "ваши", "I (old man)", "би (өвгөн)"],
      ["ござる", "гозарү", "to be (archaic)", "байх (хуучин)"],
    ],
    [
      ["わしが 博士じゃ。", "ваши га хакасэ жя.", "Би бол профессор."],
      ["拙者、武士で ござる。", "сэсся, бүши дэ гозарү.", "Би бол самурай."],
      ["それは 素敵ですわ。", "сорэ ва сүтэки дэсү ва.", "Тэр гайхалтай юм аа (хатагтайн хэл)."],
    ],
    [
      ["わしは 〜じゃ is typical of…", "わしは 〜じゃ нь… -ын онцлог", ["an old man / professor", "a young girl", "a samurai", "a robot"], 0],
      ["拙者 is used by…", "拙者-г… хэрэглэдэг", ["samurai characters", "schoolgirls", "foreigners", "businessmen"], 0],
      ["Using role language in real life…", "Бодит амьдралд дүрийн хэл хэрэглэх нь…", ["sounds like a joke", "is very polite", "is required", "is normal"], 0],
      ["役割語 means…", "役割語 гэдэг нь…", ["role language", "keigo", "dialect", "slang"], 0],
    ],
  ),
  L(
    "jb2-proverbs-and-idioms",
    ["Proverbs and body idioms", "Зүйр үг ба биеийн хэлц"],
    ["ことわざ and idioms with 気, 頭, 腹, 顔.", "ことわざ ба 気, 頭, 腹, 顔-тэй хэлц."],
    15,
    [
      T(
        "Body idioms",
        "Биеийн хэлц",
        "• 気が 合う (get along), 気に なる (be on one's mind), 気を つける (be careful), 気が 短い (short-tempered).\n• 頭に くる (get angry), 頭が 固い (inflexible).\n• 腹が 立つ (be angry), 腹黒い (scheming).\n• 顔が 広い (know many people), 顔を 出す (show up).\n• 耳が 痛い (it hurts to hear — true criticism), 口が 堅い (can keep a secret), 手が 足りない (short-handed), 足を 引っ張る (hold someone back).",
        "• 気が 合う (таарах, ойлголцох), 気に なる (санаа зовоох, сонирхол татах), 気を つける (болгоомжлох), 気が 短い (ууртай).\n• 頭に くる (уурлах), 頭が 固い (хатуу бодолтой).\n• 腹が 立つ (уурлах), 腹黒い (хорон санаатай).\n• 顔が 広い (олон хүн таньдаг), 顔を 出す (ирж харагдах).\n• 耳が 痛い (сонсоход хэцүү — үнэн шүүмжлэл), 口が 堅い (нууц хадгалж чаддаг), 手が 足りない (гар дутах), 足を 引っ張る (саад болох).",
      ),
      T(
        "Proverbs",
        "Зүйр үг",
        "• 猿も 木から 落ちる — Even monkeys fall from trees (everyone makes mistakes).\n• 石の 上にも 三年 — Three years even on a stone (perseverance pays).\n• 花より 団子 — Dumplings over flowers (practical over beautiful).\n• 七転び 八起き — Fall seven times, get up eight.\n• 急がば 回れ — If in a hurry, go round (haste makes waste).\nMongolian equivalents: Яаравч удаан яв (急がば 回れ); Мэдэхгүй бол асуу, төөрөхгүй бол яв.",
        "• 猿も 木から 落ちる — Сармагчин ч модноос унадаг (хүн бүр алддаг).\n• 石の 上にも 三年 — Чулуун дээр ч гурван жил (тэвчээр үр дүнтэй).\n• 花より 団子 — Цэцгээс бууз (гоо сайхнаас практик).\n• 七転び 八起き — Долоо унаж, найм босох.\n• 急がば 回れ — Яаравал тойруу (яаруу хийсэн ажил алдаатай).\nМонгол дүйцэл: Яаравч удаан яв (急がば 回れ); Мэдэхгүй бол асуу, төөрөхгүй бол яв.",
      ),
    ],
    [
      ["ことわざ", "котоваза", "proverb", "зүйр үг"],
      ["気が 合う", "ки га аү", "to get along", "таарах"],
      ["顔が 広い", "као га хирой", "to know many people", "олон хүн таньдаг"],
      ["口が 堅い", "күчи га катай", "discreet", "амандаа сайн"],
      ["腹が 立つ", "хара га тацү", "to get angry", "уурлах"],
      ["足を 引っ張る", "аши о хиппарү", "to hold back", "саад болох"],
    ],
    [
      ["彼女とは 気が 合います。", "каножо то ва ки га аимасү.", "Түүнтэй таардаг."],
      ["山田さんは 顔が 広いから、聞いて みたら？", "ямада сан ва као га хирой кара, киитэ митара?", "Ямада олон хүн таньдаг тул түүнээс асуугаад үзвэл?"],
      ["猿も 木から 落ちる。気に しないで。", "сарү мо ки кара очирү. ки ни шинайдэ.", "Сармагчин ч модноос унадаг. Бүү санаа зов."],
    ],
    [
      ["急がば 回れ matches the Mongolian…", "急がば 回れ нь монгол… -тай дүйнэ", ["Яаравч удаан яв", "Ус уувал эхийг нь", "Эв түмэн насална", "Сурсан юм суунаг"], 0],
      ["顔が 広い means…", "顔が 広い гэдэг нь…", ["knows many people", "has a big face", "is famous on TV", "is rude"], 0],
      ["口が 堅い means…", "口が 堅い гэдэг нь…", ["can keep secrets", "speaks rudely", "eats a lot", "is silent always"], 0],
      ["七転び 八起き means…", "七転び 八起き гэдэг нь…", ["never give up", "seven days a week", "be careful", "rest often"], 0],
    ],
  ),
];

/* ───────────── Module 10: Review and assessment ───────────── */

const m10 = [
  L(
    "jb2-review-grammar",
    ["Review: B2 grammar map", "Давтлага: B2 дүрмийн зураглал"],
    ["The key N2 patterns side by side.", "N2-ын гол загварууд зэрэгцээ."],
    17,
    [
      T(
        "Judgement and nuance",
        "Дүгнэлт ба нарийн өнгө",
        "• Expectation: はず / はずが ない / はずだった. Conclusion: わけだ / わけでは ない / わけが ない / わけには いかない.\n• Duty and advice: べきだ / べきでは ない, ものだ / ものでは ない, ことだ / ことは ない.\n• Decisions: ことに する / ことに なる / ことに して いる / ことに なって いる.\n• Feelings: 〜て たまらない / しかたが ない / しょうが ない, 〜ずに いられない, 〜ものか.",
        "• Хүлээлт: はず / はずが ない / はずだった. Дүгнэлт: わけだ / わけでは ない / わけが ない / わけには いかない.\n• Үүрэг ба зөвлөгөө: べきだ / べきでは ない, ものだ / ものでは ない, ことだ / ことは ない.\n• Шийдвэр: ことに する / ことに なる / ことに して いる / ことに なって いる.\n• Мэдрэмж: 〜て たまらない / しかたが ない / しょうが ない, 〜ずに いられない, 〜ものか.",
      ),
      T(
        "Connecting",
        "Холбох",
        "• Time: うちに, 最中に, たびに, とたん, 次第.\n• Viewpoint: に とって, に 対して, に ついて, と して, に よって, に 関して.\n• Contrast / addition: 一方で, 反面, 上に, ばかりか, どころか.\n• Cause: おかげで, せいで, ため, 以上, 結果, から こそ.\n• Writing: である, しかし, したがって, さらに, 一方, このように.",
        "• Цаг: うちに, 最中に, たびに, とたん, 次第.\n• Үзэл бодол: に とって, に 対して, に ついて, と して, に よって, に 関して.\n• Эсрэгцэл / нэмэлт: 一方で, 反面, 上に, ばかりか, どころか.\n• Шалтгаан: おかげで, せいで, ため, 以上, 結果, から こそ.\n• Бичиг: である, しかし, したがって, さらに, 一方, このように.",
      ),
    ],
    [
      ["文型", "бүнкэй", "sentence pattern", "өгүүлбэрийн загвар"],
      ["ニュアンス", "нюансү", "nuance", "нарийн өнгө аяс"],
      ["接続詞", "сэцүзокүши", "conjunction", "холбоос үг"],
      ["使い分け", "цүкаивакэ", "choosing between", "ялгаж хэрэглэх"],
      ["例文", "рэйбүн", "example sentence", "жишээ өгүүлбэр"],
      ["整理", "сэйри", "organising, sorting", "цэгцлэх"],
    ],
    [
      ["「はず」と「べき」の 使い分けを 整理しましょう。", "хазү то бэки но цүкаивакэ о сэйри шимашёо.", "«はず», «べき»-г ялгаж хэрэглэхийг цэгцэлье."],
      ["例文を 作って 覚えましょう。", "рэйбүн о цүкүттэ обоэмашёо.", "Жишээ өгүүлбэр зохиож цээжлэе."],
      ["この 文型の ニュアンスが 難しい。", "коно бүнкэй но нюансү га мүзүкашии.", "Энэ загварын нарийн өнгө хэцүү."],
    ],
    [
      ["“Thanks to you” (good result):", "«Таны ачаар» (сайн үр дүн):", ["あなたの おかげで", "あなたの せいで", "あなたに 対して", "あなたの 反面"], 0],
      ["“There's no way he knows.”", "«Тэр мэдэх аргагүй.»", ["彼が 知って いる はずが ない", "彼が 知って いる べきだ", "彼が 知って いる ことに なる", "彼が 知って いる ものだ"], 0],
      ["“every time I see this photo”", "«энэ зургийг харах бүрд»", ["この 写真を 見る たびに", "この 写真を 見た とたん", "この 写真を 見る うちに", "この 写真を 見次第"], 0],
      ["ことに なりました suggests the decision…", "ことに なりました нь шийдвэрийг…", ["came about (modestly stated)", "was mine alone, strongly", "is a habit", "is a guess"], 0],
    ],
  ),
  L(
    "jb2-review-reading",
    ["Review: long reading", "Давтлага: урт уншлага"],
    ["An essay on two cultures of hospitality.", "Зочломтгой байдлын хоёр соёлын тухай эссэ."],
    17,
    [
      T(
        "Essay: おもてなしと モンゴルの 歓待",
        "Эссэ: Омотэнаши ба монгол зочломтгой байдал",
        "日本の 「おもてなし」は、客が 言う 前に 必要な ことを 察して 準備する 心遣いで ある。旅館では 客の 到着 時間に 合わせて 部屋を 暖め、好みに 応じて 料理を 変える。そこでは 客と 主人との 間に 一定の 距離が 保たれて いる。\n一方、モンゴルの 遊牧民の 歓待は より 直接的だ。見知らぬ 旅人で あっても、ゲルに 入れば すぐに お茶が 出され、泊まる 場所も 用意される。厳しい 自然の 中で 生きる 遊牧民に とって、助け合いは 生存の ための 知恵でも あった。\nこのように、両者は 形こそ 違うが、相手を 大切に する 心は 共通して いる。日本で 暮らす モンゴル人が おもてなしに 感動し、モンゴルを 訪れた 日本人が 遊牧民の 温かさに 驚くのは、その ためでは ないだろうか。",
        "日本の 「おもてなし」は、客が 言う 前に 必要な ことを 察して 準備する 心遣いで ある。旅館では 客の 到着 時間に 合わせて 部屋を 暖め、好みに 応じて 料理を 変える。そこでは 客と 主人との 間に 一定の 距離が 保たれて いる。\n一方、モンゴルの 遊牧民の 歓待は より 直接的だ。見知らぬ 旅人で あっても、ゲルに 入れば すぐに お茶が 出され、泊まる 場所も 用意される。厳しい 自然の 中で 生きる 遊牧民に とって、助け合いは 生存の ための 知恵でも あった。\nこのように、両者は 形こそ 違うが、相手を 大切に する 心は 共通して いる。日本で 暮らす モンゴル人が おもてなしに 感動し、モンゴルを 訪れた 日本人が 遊牧民の 温かさに 驚くのは、その ためでは ないだろうか。\n(Японы «омотэнаши» бол зочин хэлэхээс өмнө хэрэгтэй зүйлийг мэдэрч бэлддэг анхаарал халамж юм. Рёканд зочны ирэх цагт тааруулж өрөөг дулаацуулж, амтанд нь тохируулан хоолыг өөрчилдөг. Тэнд зочин, эзэн хоёрын хооронд тодорхой зай хадгалагддаг. Нөгөө талаар монгол нүүдэлчдийн зочломтгой байдал илүү шууд. Танихгүй аялагч байсан ч гэрт ормогц цай аягалж, хонох газар бэлддэг. Хатуу ширүүн байгальд амьдардаг нүүдэлчдийн хувьд харилцан туслах нь амьд үлдэх ухаан ч байсан. Ийнхүү хоёр тал хэлбэрээрээ өөр ч бусдыг эрхэмлэх сэтгэл нийтлэг. Японд амьдардаг монголчууд омотэнашид сэтгэл хөдөлж, Монголд очсон японууд нүүдэлчдийн халуун дотно байдалд гайхдаг нь үүнтэй холбоотой биш гэж үү.)",
      ),
      N("Spot: に 合わせて, に 応じて, であっても, に とって, こそ, のでは ないだろうか.", "Олох: に 合わせて, に 応じて, であっても, に とって, こそ, のでは ないだろうか."),
    ],
    [
      ["おもてなし", "омотэнаши", "Japanese hospitality", "японы зочломтгой байдал"],
      ["察する", "сассүрү", "to sense, infer", "мэдрэх, ухаарах"],
      ["心遣い", "кокорозүкаи", "consideration", "анхаарал халамж"],
      ["歓待", "кантай", "warm welcome", "халуун дотно угтлага"],
      ["見知らぬ", "миширанү", "unknown, strange", "танихгүй"],
      ["知恵", "чиэ", "wisdom", "ухаан"],
    ],
    [
      ["客の 好みに 応じて 料理を 変える。", "кякү но кономи ни оожитэ рёори о каэрү.", "Зочны амтанд тохируулан хоолыг өөрчилдөг."],
      ["見知らぬ 人で あっても、お茶を 出す。", "миширанү хито дэ аттэмо, очя о дасү.", "Танихгүй хүн байсан ч цай аягалдаг."],
      ["形こそ 違うが、心は 同じだ。", "катачи косо чигаү га, кокоро ва онажи да.", "Хэлбэр нь өөр ч сэтгэл нь адил."],
    ],
    [
      ["According to the essay, omotenashi means…", "Эссэгийн дагуу омотэнаши гэдэг нь…", ["preparing what guests need before they ask", "giving guests free food", "talking a lot", "bowing deeply"], 0],
      ["How is nomadic hospitality described?", "Нүүдэлчдийн зочломтгой байдлыг хэрхэн тодорхойлсон бэ?", ["more direct", "more distant", "more formal", "rare"], 0],
      ["For nomads, helping each other was also…", "Нүүдэлчдийн хувьд харилцан туслах нь бас…", ["wisdom for survival", "a law", "a religion", "a business"], 0],
      ["形こそ 違うが means…", "形こそ 違うが гэдэг нь…", ["the form may differ, but", "the form is the same", "only the form matters", "there is no form"], 0],
    ],
  ),
  L(
    "jb2-review-discussion",
    ["Review: a seminar discussion", "Давтлага: семинарын хэлэлцүүлэг"],
    ["Using B2 discussion skills.", "B2-ын хэлэлцүүлгийн ур чадвар ашиглах."],
    15,
    [
      T(
        "Seminar transcript",
        "Семинарын тэмдэглэл",
        "先生: 今日の テーマは 「リモートワークは 今後も 続く べきか」です。\n佐藤: 私は 続く べきだと 思います。通勤時間が なくなる 上に、育児と 両立しやすいからです。\nバト: 確かに 便利な 反面、チームの コミュニケーションが 減ると いう 問題も あるのでは ないでしょうか。\n佐藤: それは 一理 ありますね。ただ、オンラインでも 工夫次第で 改善できると 思います。\nバト: なるほど。では、週に 2日 出社する と いう 形では いかがでしょうか。\n先生: いい 提案ですね。両方の 良い ところを 生かせる わけですね。",
        "先生: 今日の テーマは 「リモートワークは 今後も 続く べきか」です。\n佐藤: 私は 続く べきだと 思います。通勤時間が なくなる 上に、育児と 両立しやすいからです。\nバト: 確かに 便利な 反面、チームの コミュニケーションが 減ると いう 問題も あるのでは ないでしょうか。\n佐藤: それは 一理 ありますね。ただ、オンラインでも 工夫次第で 改善できると 思います。\nバト: なるほど。では、週に 2日 出社する と いう 形では いかがでしょうか。\n先生: いい 提案ですね。両方の 良い ところを 生かせる わけですね。\n(Багш: Өнөөдрийн сэдэв «Зайнаас ажиллах нь цаашид үргэлжлэх ёстой юу». Сато: Үргэлжлэх ёстой гэж бодож байна. Ажилдаа явах цаг хэмнэгдэхээс гадна хүүхэд асрахтай хослуулахад амар учраас. Бат: Тохиромжтой нь үнэн ч багийн харилцаа багасах асуудал бас байгаа биш үү? Сато: Үнэний хувь бий. Гэхдээ онлайнаар ч арга сүвэгчлэлээс хамаараад сайжруулж болно гэж бодож байна. Бат: Ойлголоо. Тэгвэл долоо хоногт 2 өдөр оффист ирэх хэлбэрээр бол ямар вэ? Багш: Сайн санал байна. Хоёр талын сайныг ашиглаж болох нь ээ.)",
      ),
    ],
    [
      ["通勤", "цүүкин", "commuting", "ажилдаа явах"],
      ["両立", "рёорицү", "balancing two things", "хослуулах"],
      ["工夫", "күфүү", "ingenuity, device", "арга сүвэгчлэл"],
      ["〜次第", "шидай", "depending on", "… -аас хамаарч"],
      ["出社", "шюсся", "going to the office", "оффист ирэх"],
      ["提案", "тэйан", "proposal", "санал"],
    ],
    [
      ["仕事と 育児を 両立するのは 大変だ。", "шигото то икүжи о рёорицү сүрү но ва тайхэн да.", "Ажил, хүүхэд асрахыг хослуулах хэцүү."],
      ["結果は 努力次第だ。", "кэкка ва дориёкү шидай да.", "Үр дүн хүчин чармайлтаас хамаарна."],
      ["それは いい 提案ですね。", "сорэ ва ии тэйан дэсү нэ.", "Сайн санал байна."],
    ],
    [
      ["What compromise does Bat propose?", "Бат ямар буулт санал болгосон бэ?", ["two office days a week", "no remote work", "full remote work", "a four-day week"], 0],
      ["Bat's concern about remote work is…", "Батын зайнаас ажиллахын талаарх санаа зоволт…", ["less team communication", "higher costs", "slow internet", "fewer holidays"], 0],
      ["工夫次第で means…", "工夫次第で гэдэг нь…", ["depending on ingenuity", "regardless of effort", "after the meeting", "because of rules"], 0],
      ["Which pattern does Bat use to disagree softly?", "Бат зөөлөн зөрөхдөө ямар загвар хэрэглэсэн бэ?", ["〜反面、…のでは ないでしょうか", "〜に 決まって いる", "〜な！", "〜ものか"], 0],
    ],
  ),
  L(
    "jb2-final-test",
    ["B2 final test", "B2 эцсийн шалгалт"],
    ["Twelve questions across the course.", "Бүх хичээлийг хамарсан арван хоёр асуулт."],
    20,
    [
      T(
        "How the test works",
        "Шалгалт хэрхэн явагдах вэ",
        "Twelve questions cover N2 grammar, business language, reading, society, literature and culture. A score of 10 or more means a solid B2 (about JLPT N2).",
        "Арван хоёр асуулт N2 дүрэм, бизнесийн хэл, уншлага, нийгэм, уран зохиол, соёлыг хамарна. 10 ба түүнээс дээш оноо нь B2 (JLPT N2 орчим)-т бат хүрсэн гэсэн үг.",
      ),
      N("N2 is the level many Japanese companies require for office work — passing it opens real career doors.", "N2 бол Японы олон компани оффисын ажилд шаарддаг түвшин — тэнцвэл бодит карьерын боломж нээгдэнэ."),
    ],
    [
      ["実力", "жицүриёкү", "real ability", "бодит чадвар"],
      ["確認", "какүнин", "check", "шалгах"],
      ["弱点", "жякүтэн", "weak point", "сул тал"],
      ["克服", "коккүфүкү", "overcoming", "даван туулах"],
      ["自信", "жишин", "confidence", "өөртөө итгэх итгэл"],
      ["目標", "мокүхёо", "goal", "зорилго"],
    ],
    [
      ["実力を 確認しましょう。", "жицүриёкү о какүнин шимашёо.", "Бодит чадвараа шалгая."],
      ["弱点を 克服する ことが 大切だ。", "жякүтэн о коккүфүкү сүрү кото га тайсэцү да.", "Сул талаа даван туулах нь чухал."],
      ["自信を 持って 答えて ください。", "жишин о моттэ котаэтэ күдасай.", "Өөртөө итгэлтэй хариулаарай."],
    ],
    [
      ["“It's not that I hate it.”", "«Дургүй гэсэн үг биш.»", ["嫌いな わけでは ない", "嫌いな はずが ない", "嫌いな べきだ", "嫌いな ことに なる"], 0],
      ["“You should keep promises.” (moral)", "«Амлалтаа биелүүлэх ёстой.» (ёс суртахуун)", ["約束は 守る べきだ", "約束は 守る はずだ", "約束は 守る わけだ", "約束は 守る ところだ"], 0],
      ["“Let's eat while it's hot.”", "«Халуун байхад нь идье.»", ["温かい うちに 食べよう", "温かい たびに 食べよう", "温かい とたん 食べよう", "温かい 最中に 食べよう"], 0],
      ["Correct keigo:", "Зөв кэйго:", ["社長が おっしゃいました", "社長が おっしゃられました", "社長が 申しました", "社長が 言われられました"], 0],
      ["弊社 means…", "弊社 гэдэг нь…", ["our company (humble)", "your company", "a famous company", "a rival company"], 0],
      ["A headline ending in 〜へ means…", "〜へ-ээр төгссөн гарчиг…", ["planned / heading towards", "finished", "denied", "a question"], 0],
      ["必ずしも 〜とは 限らない means…", "必ずしも 〜とは 限らない гэдэг нь…", ["not necessarily", "always", "never", "must"], 0],
      ["過労死 is…", "過労死 бол…", ["death from overwork", "early retirement", "a holiday", "a bonus"], 0],
      ["The narrator of 吾輩は 猫で ある is…", "吾輩は 猫で ある-гийн өгүүлэгч…", ["a cat", "a dog", "a teacher", "a samurai"], 0],
      ["建前 is…", "建前 бол…", ["the public stance", "true feelings", "a dialect", "a proverb"], 0],
      ["Kansai あかん means…", "Кансайн あかん…", ["だめ", "いい", "ありがとう", "とても"], 0],
      ["急がば 回れ means…", "急がば 回れ гэдэг нь…", ["more haste, less speed", "hurry up", "go straight", "never give up"], 0],
    ],
  ),
  L(
    "jb2-next-steps-n2",
    ["Next steps: JLPT N2 and C1", "Дараагийн алхам: JLPT N2 ба C1"],
    ["Preparing for N2 and moving to advanced Japanese.", "N2-т бэлдэх ба ахисан шатны япон хэл рүү шилжих."],
    12,
    [
      T(
        "JLPT N2",
        "JLPT N2",
        "N2 requires about 1,000 kanji and 6,000 words, and the ability to read newspaper articles and follow natural-speed conversation. Reading is the hardest part for most learners — practise with 社説 (editorials) and essays, and time yourself.\n\nCareer value: N2 is often required for 技術・人文知識・国際業務 visas in office roles, and many universities accept N2 for admission.",
        "N2 нь 1,000 орчим ханз, 6,000 үг, сонины нийтлэл уншиж, жам ёсны хурдтай ярианы утгыг ойлгох чадварыг шаарддаг. Ихэнх суралцагчдад уншлага хамгийн хэцүү — редакцийн нийтлэл (社説), эссэгээр цаг хэмжин дадлага хий.\n\nКарьерын ач холбогдол: Оффисын ажлын 技術・人文知識・国際業務 визэд N2 ихэвчлэн шаардлагатай бөгөөд олон их сургууль элсэлтэд N2-г хүлээн зөвшөөрдөг.",
      ),
      T(
        "In C1",
        "C1-д",
        "In C1 you will learn N1 grammar, academic である style, negotiation and politics, history and memory, classical literature (Makura no sōshi, Hōjōki, haiku), four-character idioms, dialects and sociolinguistics, and Japanese–Mongolian translation.",
        "C1-д N1 дүрэм, эрдэм шинжилгээний である хэв, хэлэлцээр ба улс төр, түүх ба дурсамж, сонгодог уран зохиол (Макүра но сооши, Хоожёоки, хайкү), дөрвөн ханзтай хэлц, аялгуу ба нийгэм хэл шинжлэл, япон-монгол орчуулгыг сурна.",
      ),
      N("お疲れさまでした！ B2 is a big achievement — you can now live and work in Japanese.", "お疲れさまでした！ B2 бол том амжилт — та одоо япон хэлээр амьдарч, ажиллаж чадна."),
    ],
    [
      ["新聞", "шинбүн", "newspaper", "сонин"],
      ["速読", "сокүдокү", "speed reading", "хурдан унших"],
      ["入学", "нюүгакү", "admission (school)", "элсэлт"],
      ["就職", "шюүшёкү", "getting a job", "ажилд орох"],
      ["上級", "жёокюү", "advanced level", "ахисан түвшин"],
      ["挑戦", "чёосэн", "challenge", "сорилт"],
    ],
    [
      ["毎日 新聞の 社説を 読んで います。", "майничи шинбүн но шясэцү о ёндэ имасү.", "Өдөр бүр сонины редакцийн нийтлэл уншдаг."],
      ["N2に 合格して、日本で 就職したい。", "эну ни ни гоокакү шитэ, нихон дэ шюүшёкү шитай.", "N2-т тэнцээд Японд ажилд орохыг хүсэж байна."],
      ["次は 上級に 挑戦します！", "цүги ва жёокюү ни чёосэн шимасү!", "Дараа нь ахисан түвшинд оролдоно!"],
    ],
    [
      ["N2 requires about … kanji.", "N2-т… орчим ханз шаардлагатай.", ["1,000", "300", "2,500", "100"], 0],
      ["For most learners the hardest part of N2 is…", "Ихэнх суралцагчдад N2-ын хамгийн хэцүү хэсэг…", ["reading", "kanji writing", "speaking", "essay writing"], 0],
      ["C1 will include…", "C1-д… орно", ["classical literature and N1 grammar", "hiragana basics", "counting to ten", "A1 greetings"], 0],
      ["上級 means…", "上級 гэдэг нь…", ["advanced level", "beginner level", "intermediate", "expert only"], 0],
    ],
  ),
];

export const japaneseB2Part5: Module[] = [
  mod(9, "mind-culture-and-dialects", bi("Mind, culture and dialects", "Сэтгэлгээ, соёл ба аялгуу"), bi("Honne and tatemae, uchi-soto and reading the air, Kansai dialect, role language and idioms.", "Хоннэ ба татэмаэ, үчи-сото ба агаар унших, Кансайн аялгуу, дүрийн хэл, хэлц."), m9),
  mod(10, "review-and-assessment", bi("Review and assessment", "Давтлага ба үнэлгээ"), bi("A grammar map, a long reading, a seminar discussion, the final test and next steps to JLPT N2.", "Дүрмийн зураглал, урт уншлага, семинарын хэлэлцүүлэг, эцсийн шалгалт, JLPT N2 руу хийх алхам."), m10),
];
