import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * Japanese — A2 (about JLPT N4), modules 3–4, for Mongolian speakers. To be checked by a Japanese teacher.
 * The reading column gives an approximate pronunciation in Mongolian Cyrillic.
 */

/* ───────────── Module 3: Shopping and comparing ───────────── */

const m3 = [
  L(
    "ja2-counters",
    ["Counting things: counters", "Юм тоолох: тоолох нөхцөл"],
    ["つ, まい, ほん, こ, ひき — Japanese counts with special words.", "つ, まい, ほん, こ, ひき — япон хэл тусгай үгээр тоолдог."],
    16,
    [
      T(
        "Counters",
        "Тоолох үгс",
        "Japanese doesn't say “three apples” with the number alone; it adds a counter that depends on the shape of the thing:\n• 〜つ (general, up to 10): ひとつ, ふたつ, みっつ, よっつ, いつつ, むっつ, ななつ, やっつ, ここのつ, とお\n• 〜まい (flat things: paper, tickets, shirts): いちまい, にまい\n• 〜ほん (long things: bottles, pens, umbrellas): いっぽん, にほん, さんぼん\n• 〜こ (small round things): いっこ, にこ\n• 〜ひき (small animals): いっぴき, にひき, さんびき\n• 〜さつ (books): いっさつ\n• 〜だい (machines, cars): いちだい\n\nWord order: りんごを みっつ ください (three apples, please) — the number comes after the object and its particle.",
        "Япон хэлэнд «гурван алим» гэж зөвхөн тоогоор хэлдэггүй; юмны хэлбэрээс хамаарсан тоолох үг нэмдэг:\n• 〜つ (ерөнхий, 10 хүртэл): ひとつ, ふたつ, みっつ, よっつ, いつつ, むっつ, ななつ, やっつ, ここのつ, とお\n• 〜まい (хавтгай зүйл: цаас, тасалбар, цамц): いちまい, にまい\n• 〜ほん (урт зүйл: шил, үзэг, шүхэр): いっぽん, にほん, さんぼん\n• 〜こ (жижиг бөөрөнхий зүйл): いっこ, にこ\n• 〜ひき (жижиг амьтан): いっぴき, にひき, さんびき\n• 〜さつ (ном): いっさつ\n• 〜だい (машин механизм): いちだい\n\nҮгийн дараалал: りんごを みっつ ください (гурван алим өгөөч) — тоо тусагдахуун, нөхцлийн араас ирнэ.",
      ),
      N("Mongolian also uses measure words sometimes (нэг ширхэг, нэг хайрцаг). If you forget the right counter, 〜つ works for most objects up to ten.", "Монгол хэлэнд ч заримдаа хэмжүүр үг хэрэглэдэг (нэг ширхэг, нэг хайрцаг). Зөв тоолох үгээ мартвал 10 хүртэлх ихэнх зүйлд 〜つ тохирно."),
    ],
    [
      ["ひとつ / ふたつ / みっつ", "хитоцү / фүтацү / миццү", "one / two / three (things)", "нэг / хоёр / гурав (ширхэг)"],
      ["〜まい", "май", "counter for flat things", "хавтгай зүйлийн тоолох үг"],
      ["〜ほん", "хон", "counter for long things", "урт зүйлийн тоолох үг"],
      ["〜ひき", "хики", "counter for small animals", "жижиг амьтны тоолох үг"],
      ["〜さつ", "сацү", "counter for books", "номын тоолох үг"],
      ["きっぷ", "киппү", "ticket", "тасалбар"],
    ],
    [
      ["りんごを みっつ ください。", "ринго о миццү күдасай.", "Гурван алим өгөөч."],
      ["きっぷを にまい おねがいします。", "киппү о нимай онэгайшимасү.", "Хоёр тасалбар авъя."],
      ["いぬを にひき かっています。", "инү о нихики каттэ имасү.", "Би хоёр нохой тэжээдэг."],
    ],
    [
      ["Counter for tickets and shirts:", "Тасалбар, цамцны тоолох үг:", ["〜まい", "〜ほん", "〜ひき", "〜だい"], 0],
      ["“Three bottles” uses…", "«Гурван шил»-д… хэрэглэнэ", ["さんぼん", "さんまい", "さんびき", "さんこ"], 0],
      ["みっつ means…", "みっつ гэдэг нь…", ["three things", "six things", "two things", "eight things"], 0],
      ["Counter for cats and dogs:", "Муур, нохойн тоолох үг:", ["〜ひき", "〜さつ", "〜まい", "〜ほん"], 0],
    ],
  ),
  L(
    "ja2-clothes-and-colours",
    ["Clothes, colours and sizes", "Хувцас, өнгө, хэмжээ"],
    ["きる, はく, かぶる — Japanese has different verbs for wearing.", "きる, はく, かぶる — япон хэлэнд өмсөхийн өөр өөр үйл үг бий."],
    15,
    [
      T(
        "Verbs for wearing",
        "Өмсөх үйл үгс",
        "Japanese uses different verbs depending on the body part:\n• きる — on the upper body: シャツを きる, コートを きる\n• はく — on the legs and feet: ズボンを はく, くつを はく, スカートを はく\n• かぶる — on the head: ぼうしを かぶる\n• かける — glasses: めがねを かける\n• する — accessories: ネクタイを する, とけいを する\n\nThe state of wearing uses 〜ている: あかい シャツを きている ひと (the person wearing a red shirt).",
        "Япон хэл биеийн хэсгээс хамааран өөр өөр үйл үг хэрэглэдэг:\n• きる — биеийн дээд хэсэгт: シャツを きる, コートを きる\n• はく — хөл, хөлд: ズボンを はく, くつを はく, スカートを はく\n• かぶる — толгойд: ぼうしを かぶる\n• かける — нүдний шил: めがねを かける\n• する — гоёл чимэглэл: ネクタイを する, とけいを する\n\nӨмсөөстэй байгааг 〜ている-ээр илэрхийлнэ: あかい シャツを きている ひと (улаан цамц өмссөн хүн).",
      ),
      T(
        "Colours and sizes",
        "Өнгө ба хэмжээ",
        "Colours: あか (red), あお (blue — also green traffic lights!), しろ (white), くろ (black), きいろ (yellow), みどり (green), ちゃいろ (brown). As adjectives: あかい, あおい, しろい, くろい.\n\nIn a shop: Sサイズ / Mサイズ / Lサイズ. しちゃく しても いいですか (May I try it on?) — しちゃくしつ (fitting room). ちょっと おおきいです (it's a bit big), ちいさいです (small), ぴったりです (it fits perfectly).",
        "Өнгө: あか (улаан), あお (хөх — гэрлэн дохионы ногоон ч!), しろ (цагаан), くろ (хар), きいろ (шар), みどり (ногоон), ちゃいろ (хүрэн). Тэмдэг нэр болгоход: あかい, あおい, しろい, くろい.\n\nДэлгүүрт: Sサイズ / Mサイズ / Lサイズ. しちゃく しても いいですか (Өмсөж үзэж болох уу?) — しちゃくしつ (хувцас өмсөж үзэх өрөө). ちょっと おおきいです (жаахан том байна), ちいさいです (жижиг), ぴったりです (яг таарч байна).",
      ),
      N("Like in Mongolian, where хөх can mean both blue and green (хөх ногоо), Japanese あお covers green things: あおしんごう is the green traffic light.", "Монгол хэлэнд хөх нь цэнхэр, ногоон хоёулаа байж болдог (хөх ногоо) шиг япон あお нь ногоон зүйлийг ч хамардаг: あおしんごう бол ногоон гэрлэн дохио."),
    ],
    [
      ["きる", "кирү", "wear (upper body)", "өмсөх (дээд бие)"],
      ["はく", "хакү", "wear (legs, feet)", "өмсөх (хөл)"],
      ["かぶる", "кабүрү", "wear (on the head)", "өмсөх (толгойд)"],
      ["あかい / あおい", "акай / аой", "red / blue", "улаан / хөх"],
      ["しちゃく", "шичякү", "trying on", "өмсөж үзэх"],
      ["ぴったり", "питтари", "exactly right, perfect fit", "яг таарсан"],
    ],
    [
      ["くつを はいて ください。", "күцү о хайтэ күдасай.", "Гутлаа өмсөөрэй."],
      ["この シャツ、しちゃく しても いいですか。", "коно шяцү, шичякү шитэмо ии дэсү ка.", "Энэ цамцыг өмсөж үзэж болох уу?"],
      ["くろい ぼうしを かぶっている ひとは だれですか。", "күрой бооши о кабүттэ ирү хито ва дарэ дэсү ка.", "Хар малгай өмссөн хүн хэн бэ?"],
    ],
    [
      ["You wear shoes with…", "Гутлыг… -аар өмсдөг", ["はく", "きる", "かぶる", "かける"], 0],
      ["You wear glasses with…", "Нүдний шилийг… -аар зүүдэг", ["かける", "はく", "きる", "かぶる"], 0],
      ["あおしんごう is…", "あおしんごう бол…", ["the green traffic light", "a blue car", "the red light", "a blue sky"], 0],
      ["ぴったりです means…", "ぴったりです гэдэг нь…", ["it fits perfectly", "it is too big", "it is cheap", "it is broken"], 0],
    ],
  ),
  L(
    "ja2-comparing",
    ["Comparing: より, のほうが, いちばん", "Харьцуулах: より, のほうが, いちばん"],
    ["Bigger, cheaper, the best.", "Илүү том, илүү хямд, хамгийн сайн."],
    16,
    [
      T(
        "Comparing two things",
        "Хоёр зүйлийг харьцуулах",
        "• A は B より 〜: とうきょうは ウランバートルより おおきいです (Tokyo is bigger than Ulaanbaatar). より = than, like Mongolian -аас.\n• Question: A と B と どちらが 〜ですか (Which is more … , A or B?)\n• Answer: A の ほうが 〜です (A is more …): いぬの ほうが すきです (I prefer dogs).\n\nThe order is exactly like Mongolian: Токио Улаанбаатараас том.",
        "• A は B より 〜: とうきょうは ウランバートルより おおきいです (Токио Улаанбаатараас том). より = -аас, монгол хэлтэй адил.\n• Асуулт: A と B と どちらが 〜ですか (A, B хоёрын аль нь илүү … вэ?)\n• Хариулт: A の ほうが 〜です (A нь илүү …): いぬの ほうが すきです (нохойд илүү дуртай).\n\nДараалал нь яг монгол хэлтэй адил: Токио Улаанбаатараас том.",
      ),
      T(
        "The most: いちばん",
        "Хамгийн: いちばん",
        "いちばん (number one) = the most: にほんで いちばん たかい やまは ふじさんです (the highest mountain in Japan is Fuji). Question: 〜の なかで なにが / どれが いちばん 〜ですか: くだものの なかで なにが いちばん すきですか (Of all fruits, which do you like best?).\n\nSame: AとBは おなじです (A and B are the same). Not as … as: A は B ほど 〜ない: なつは にほんほど あつくないです (summer here isn't as hot as in Japan).",
        "いちばん (нэгдүгээр) = хамгийн: にほんで いちばん たかい やまは ふじさんです (Японы хамгийн өндөр уул бол Фүжи). Асуулт: 〜の なかで なにが / どれが いちばん 〜ですか: くだものの なかで なにが いちばん すきですか (Жимснээс юунд хамгийн их дуртай вэ?).\n\nИжил: AとBは おなじです (A, B хоёр ижил). … шиг биш: A は B ほど 〜ない: なつは にほんほど あつくないです (зун нь Япон шиг халуун биш).",
      ),
      N("より is like the Mongolian ablative -аас/-ээс, and comes in the same place. Mongolian speakers usually find Japanese comparisons easy.", "より нь монгол гарах тийн -аас/-ээс шиг бөгөөд ижил байранд ордог. Монгол хэлтэй хүмүүст япон харьцуулалт ихэвчлэн амархан."),
    ],
    [
      ["より", "ёри", "than", "-аас (харьцуулах)"],
      ["〜の ほうが", "но хоо га", "… is more", "… нь илүү"],
      ["どちら", "дочира", "which (of two)", "аль нь (хоёроос)"],
      ["いちばん", "ичибан", "the most, number one", "хамгийн"],
      ["おなじ", "онажи", "same", "ижил"],
      ["やすい", "ясүй", "cheap", "хямд"],
    ],
    [
      ["モンゴルは にほんより ひろいです。", "монгору ва нихон ёри хирой дэсү.", "Монгол Японоос өргөн уудам."],
      ["コーヒーと おちゃと どちらが すきですか。— おちゃの ほうが すきです。", "коохии то очя то дочира га сүки дэсү ка. — очя но хоо га сүки дэсү.", "Кофе, цай хоёрын алинд нь дуртай вэ? — Цайнд илүү дуртай."],
      ["かぞくの なかで わたしが いちばん せが たかいです。", "казокү но нака дэ ваташи га ичибан сэ га такай дэсү.", "Гэр бүлдээ би хамгийн өндөр."],
    ],
    [
      ["より means…", "より гэдэг нь…", ["than", "most", "same", "with"], 0],
      ["“Which is cheaper, A or B?” uses…", "«A, B хоёрын аль нь хямд вэ?»-д… хэрэглэнэ", ["どちらが", "なにが いちばん", "どこが", "だれが"], 0],
      ["いちばん means…", "いちばん гэдэг нь…", ["the most", "less", "the same", "never"], 0],
      ["“Tokyo is bigger than Osaka.”", "«Токио Осакагаас том.»", ["とうきょうは おおさかより おおきいです", "おおさかは とうきょうより おおきいです", "とうきょうの ほうが ちいさいです", "とうきょうは おおさかと おなじです"], 0],
    ],
  ),
  L(
    "ja2-at-the-shop",
    ["At the shop and the register", "Дэлгүүр ба касс дээр"],
    ["Tax, bags, points cards and tax-free shopping.", "Татвар, уут, оноо цуглуулах карт, татваргүй худалдан авалт."],
    15,
    [
      T(
        "Phrases you will hear",
        "Сонсох хэллэгүүд",
        "At a Japanese register the cashier speaks politely and fast. Typical phrases:\n• ポイントカードは おもちですか — Do you have a points card? (いいえ、だいじょうぶです = no, I'm fine)\n• ふくろは ごりようですか / ふくろ いりますか — Do you need a bag? (bags cost a few yen)\n• あたためますか — Shall I heat it up? (for bento in a konbini)\n• おはしは いりますか — Do you need chopsticks?\n• ぜいこみ — tax included; ぜいぬき — before tax. Consumption tax is 10% (8% for most food).",
        "Японы касс дээр кассчин эелдэг, хурдан ярьдаг. Түгээмэл хэллэгүүд:\n• ポイントカードは おもちですか — Оноо цуглуулах карт байгаа юу? (いいえ、だいじょうぶです = үгүй, зүгээр)\n• ふくろは ごりようですか / ふくろ いりますか — Уут хэрэгтэй юу? (уут хэдэн иен)\n• あたためますか — Халаах уу? (комбинид бэнтоо)\n• おはしは いりますか — Савх хэрэгтэй юу?\n• ぜいこみ — татвар орсон; ぜいぬき — татваргүй үнэ. Хэрэглээний татвар 10% (ихэнх хүнсэнд 8%).",
      ),
      T(
        "Asking and paying",
        "Асуух ба төлөх",
        "• 〜は ありますか — Do you have …? Mサイズは ありますか.\n• これを ください — I'll take this.\n• カードで はらえますか — Can I pay by card? Many shops now accept cards and QR payments, but some small restaurants are still cash only (げんきんのみ).\n• めんぜい (tax-free): tourists with a passport can shop tax-free in many stores. Residents of Japan cannot.\n\nThe cashier puts your change in a tray or your hand, often counting it aloud.",
        "• 〜は ありますか — … байгаа юу? Mサイズは ありますか.\n• これを ください — Үүнийг авъя.\n• カードで はらえますか — Картаар төлж болох уу? Олон дэлгүүр одоо карт, QR төлбөр авдаг ч зарим жижиг ресторан зөвхөн бэлэн мөнгө (げんきんのみ) авдаг.\n• めんぜい (татваргүй): паспорттой жуулчид олон дэлгүүрт татваргүй худалдан авч болно. Японд оршин суугчид болохгүй.\n\nКассчин хариултыг тавиур эсвэл гарт тань өгөхдөө ихэвчлэн чангаар тоолдог.",
      ),
      N("だいじょうぶです (I'm fine) is the polite way to say “no thanks” at a register.", "だいじょうぶです (зүгээр ээ) бол касс дээр «үгүй, баярлалаа» гэх эелдэг арга."),
    ],
    [
      ["ふくろ", "фүкүро", "bag", "уут"],
      ["あたためる", "ататамэрү", "to heat up", "халаах"],
      ["ぜいこみ", "зэйкоми", "tax included", "татвар орсон"],
      ["げんきん", "гэнкин", "cash", "бэлэн мөнгө"],
      ["めんぜい", "мэнзэй", "tax-free", "татваргүй"],
      ["だいじょうぶです", "дайжёобү дэсү", "I'm fine / no thanks", "зүгээр ээ"],
    ],
    [
      ["ふくろは いりますか。— いいえ、だいじょうぶです。", "фүкүро ва иримасү ка. — иийэ, дайжёобү дэсү.", "Уут хэрэгтэй юу? — Үгүй, зүгээр ээ."],
      ["この おべんとう、あたためますか。— はい、おねがいします。", "коно обэнтоо, ататамэмасү ка. — хай, онэгайшимасү.", "Энэ бэнтоог халаах уу? — Тийм, халаагаарай."],
      ["カードで はらえますか。", "каадо дэ хараэмасү ка.", "Картаар төлж болох уу?"],
    ],
    [
      ["ぜいこみ means…", "ぜいこみ гэдэг нь…", ["tax included", "tax-free", "discount", "cash only"], 0],
      ["To politely refuse a bag, say…", "Уутнаас эелдгээр татгалзахдаа…", ["だいじょうぶです", "いりません！", "だめです", "しりません"], 0],
      ["げんきんのみ means…", "げんきんのみ гэдэг нь…", ["cash only", "card only", "free", "closed"], 0],
      ["あたためますか is asked about…", "あたためますか-г… талаар асуудаг", ["heating your food", "your size", "your bag", "your passport"], 0],
    ],
  ),
  L(
    "ja2-gifts-and-shopping-story",
    ["Buying a present", "Бэлэг худалдаж авах"],
    ["A dialogue in a department store, and gift wrapping.", "Их дэлгүүр дэх яриа, бэлэг боох."],
    15,
    [
      T(
        "Dialogue: a gift for a host family",
        "Яриа: хүлээн авсан гэр бүлд бэлэг",
        "てんいん: いらっしゃいませ。\nアヌ: すみません、ホストファミリーへの プレゼントを さがしています。\nてんいん: こちらの おかしは いかがですか。にんきが あります。\nアヌ: いくらですか。\nてんいん: 2,000えんです。\nアヌ: じゃあ、これを ください。プレゼントよう に つつんで ください。\nてんいん: かしこまりました。\n\n(さがしています = I'm looking for; いかがですか = how about…? (polite どうですか); プレゼントよう = for a present; つつむ = to wrap; かしこまりました = certainly — very polite わかりました.)",
        "てんいん: いらっしゃいませ。\nアヌ: すみません、ホストファミリーへの プレゼントを さがしています。\nてんいん: こちらの おかしは いかがですか。にんきが あります。\nアヌ: いくらですか。\nてんいん: 2,000えんです。\nアヌ: じゃあ、これを ください。プレゼントよう に つつんで ください。\nてんいん: かしこまりました。\n\n(さがしています = хайж байна; いかがですか = … ямар вэ? (どうですか-гийн эелдэг хэлбэр); プレゼントよう = бэлэгт зориулсан; つつむ = боох; かしこまりました = мэдээж — わかりました-ын маш эелдэг хэлбэр.)",
      ),
      T(
        "Gifts in Japan",
        "Японд бэлэг өгөх",
        "Japanese shops wrap gifts beautifully, often for free. When you give a gift, use both hands and say つまらない ものですが… (“it's only a small thing, but…”) or more modern ささやかですが. Avoid sets of four (し sounds like “death”) and very expensive gifts that make the receiver feel they must return the favour.\n\nA good gift from Mongolia: cashmere, a small ger model, Mongolian chocolate or tea.",
        "Японы дэлгүүрүүд бэлгийг гоёмсог, ихэвчлэн үнэгүй боодог. Бэлэг өгөхдөө хоёр гараараа өгч つまらない ものですが… («өчүүхэн зүйл л дээ…») эсвэл орчин үеийн ささやかですが гэж хэлнэ. Дөрвөн ширхэгтэй багцаас (し нь «үхэл» гэж сонсогддог) болон авсан хүнийг хариу өгөх ёстой мэт санагдуулах хэт үнэтэй бэлгээс зайлсхий.\n\nМонголоос авчрах сайн бэлэг: ноолуур, жижиг гэрийн загвар, монгол шоколад эсвэл цай.",
      ),
      N("〜ています with さがす shows an action in progress right now: さがしています = I am looking for.", "さがす-тай 〜ています нь яг одоо явагдаж буй үйлдлийг заана: さがしています = хайж байна."),
    ],
    [
      ["さがす", "сагасү", "to look for", "хайх"],
      ["プレゼント", "пурэзэнто", "present", "бэлэг"],
      ["いかがですか", "икага дэсү ка", "how about …? (polite)", "… ямар вэ? (эелдэг)"],
      ["つつむ", "цүцүмү", "to wrap", "боох"],
      ["かしこまりました", "кашикомаримашита", "certainly (shop staff)", "мэдээж (үйлчлэгч)"],
      ["にんき", "нинки", "popularity", "алдартай байдал"],
    ],
    [
      ["ははへの プレゼントを さがしています。", "хаха э но пурэзэнто о сагашитэ имасү.", "Ээждээ бэлэг хайж байна."],
      ["これは にんきが ありますよ。", "корэ ва нинки га аримасү ё.", "Энэ их эрэлттэй шүү."],
      ["つまらない ものですが、どうぞ。", "цүмаранай моно дэсү га, доозо.", "Өчүүхэн зүйл л дээ, авна уу."],
    ],
    [
      ["さがしています means…", "さがしています гэдэг нь…", ["I'm looking for", "I bought", "I sold", "I lost"], 0],
      ["かしこまりました is said by…", "かしこまりました-г… хэлдэг", ["shop staff, very politely", "children to friends", "nobody", "only on the phone"], 0],
      ["Avoid gift sets of…", "… ширхэгтэй бэлгийн багцаас зайлсхий", ["four", "two", "three", "five"], 0],
      ["When giving a gift you often say…", "Бэлэг өгөхдөө ихэвчлэн…", ["つまらない ものですが", "いただきます", "おつかれさま", "ごちそうさま"], 0],
    ],
  ),
];

/* ───────────── Module 4: Health and the body ───────────── */

const m4 = [
  L(
    "ja2-body",
    ["The body", "Бие"],
    ["あたま, おなか, て, あし — and saying what hurts.", "あたま, おなか, て, あし — хаана өвдөж байгаагаа хэлэх."],
    14,
    [
      T(
        "Body words",
        "Биеийн хэсгийн үгс",
        "あたま (head), かお (face), め (eye), みみ (ear), はな (nose), くち (mouth), は (tooth), のど (throat), くび (neck), かた (shoulder), むね (chest), おなか (stomach), せなか (back), こし (lower back), て (hand), うで (arm), あし (leg, foot), ゆび (finger).\n\nTo say something hurts: 〜が いたいです: あたまが いたいです (I have a headache), のどが いたいです (I have a sore throat), おなかが いたいです (I have a stomach ache).",
        "あたま (толгой), かお (нүүр), め (нүд), みみ (чих), はな (хамар), くち (ам), は (шүд), のど (хоолой), くび (хүзүү), かた (мөр), むね (цээж), おなか (гэдэс), せなか (нуруу), こし (бүсэлхий), て (гар), うで (гар, бугуйнаас дээш), あし (хөл), ゆび (хуруу).\n\nӨвдөж байгааг хэлэхдээ: 〜が いたいです: あたまが いたいです (толгой өвдөж байна), のどが いたいです (хоолой өвдөж байна), おなかが いたいです (гэдэс өвдөж байна).",
      ),
      T(
        "Symptoms",
        "Шинж тэмдэг",
        "• ねつが あります (I have a fever) — measured in °C: 38ど.\n• せきが でます (I have a cough), はなみずが でます (runny nose).\n• かぜを ひきました (I caught a cold).\n• きもちが わるいです (I feel sick / nauseous).\n• けがを しました (I got injured).\n• かふんしょう (hay fever) — very common in Japan in spring because of cedar pollen; many people wear masks.",
        "• ねつが あります (халуурч байна) — °C-ээр хэмжинэ: 38ど.\n• せきが でます (ханиалгаж байна), はなみずが でます (нус гоожиж байна).\n• かぜを ひきました (ханиад хүрсэн).\n• きもちが わるいです (бие муу байна / дотор муухайрч байна).\n• けがを しました (бэртсэн).\n• かふんしょう (тоосны харшил) — хуш модны тоосноос болж хавар Японд маш түгээмэл; олон хүн амны хаалт зүүдэг.",
      ),
      N("は (tooth) and は (topic particle) are written the same in hiragana but the particle is read “wa”.", "は (шүд) ба は (сэдвийн нөхцөл) хираганаар ижил бичигддэг ч нөхцөлийг «ва» гэж уншина."),
    ],
    [
      ["あたま", "атама", "head", "толгой"],
      ["おなか", "онака", "stomach, belly", "гэдэс"],
      ["のど", "нодо", "throat", "хоолой"],
      ["いたい", "итай", "painful, it hurts", "өвдөж байна"],
      ["ねつ", "нэцү", "fever", "халуурах"],
      ["かぜを ひく", "казэ о хикү", "to catch a cold", "ханиад хүрэх"],
    ],
    [
      ["きのうから あたまが いたいです。", "киноо кара атама га итай дэсү.", "Өчигдрөөс хойш толгой өвдөж байна."],
      ["ねつが 38ど あります。", "нэцү га санжюүхачи до аримасү.", "38 хэм халуурч байна."],
      ["かぜを ひいて、せきが でます。", "казэ о хийтэ, сэки га дэмасү.", "Ханиад хүрээд ханиалгаж байна."],
    ],
    [
      ["“I have a sore throat.”", "«Хоолой өвдөж байна.»", ["のどが いたいです", "のどを いたいです", "のどは いたいでした", "のどに いたい"], 0],
      ["ねつ means…", "ねつ гэдэг нь…", ["fever", "cough", "cold", "injury"], 0],
      ["かふんしょう is…", "かふんしょう бол…", ["hay fever", "a cold", "a broken leg", "toothache"], 0],
      ["せなか is…", "せなか бол…", ["the back", "the stomach", "the head", "the arm"], 0],
    ],
  ),
  L(
    "ja2-pharmacy",
    ["At the pharmacy", "Эмийн санд"],
    ["くすり, how to take it, and 〜たほうが いい.", "くすり, хэрхэн уух, 〜たほうが いい."],
    14,
    [
      T(
        "Buying medicine",
        "Эм авах",
        "A pharmacy is くすりや or ドラッグストア. Drugstores sell cold medicine (かぜぐすり), painkillers (いたみどめ), stomach medicine (いぐすり) and much more without a prescription. Prescription medicine comes from a やっきょく near a clinic, with a しょほうせん (prescription).\n\nInstructions: しょくご (after meals), しょくぜん (before meals), いちにち さんかい (three times a day), いっかい にじょう (two tablets at a time), ねる まえに (before sleeping).",
        "Эмийн сан нь くすりや эсвэл ドラッグストア. Эмийн дэлгүүрт жоргүйгээр ханиадны эм (かぜぐすり), өвчин намдаах эм (いたみどめ), ходоодны эм (いぐすり) болон бусад олон зүйл зардаг. Жортой эмийг эмнэлгийн ойролцоох やっきょく-оос しょほうせん (жор)-гоор авна.\n\nЗаавар: しょくご (хоолны дараа), しょくぜん (хоолны өмнө), いちにち さんかい (өдөрт гурван удаа), いっかい にじょう (нэг удаад хоёр шахмал), ねる まえに (унтахын өмнө).",
      ),
      T(
        "Giving advice: 〜たほうが いい",
        "Зөвлөгөө өгөх: 〜たほうが いい",
        "Plain past + ほうが いいです = you'd better …: はやく ねた ほうが いいですよ (you'd better go to bed early). Negative: plain negative + ほうが いい: むりを しない ほうが いいです (you'd better not overdo it).\n\nGet-well wishes: おだいじに (take care of yourself) — said to anyone who is ill.",
        "Энгийн өнгөрсөн + ほうが いいです = … хийсэн нь дээр: はやく ねた ほうが いいですよ (эрт унтсан нь дээр шүү). Үгүйсгэл: энгийн үгүйсгэл + ほうが いい: むりを しない ほうが いいです (хэт ачаалал авахгүй байсан нь дээр).\n\nЭдгэрэхийг ерөөх: おだいじに (биеэ сайн бодоорой) — өвчтэй хүнд хэлдэг.",
      ),
      N("Japanese cold medicine often has lower doses than Mongolian or Russian medicine. Read the box or ask the pharmacist (やくざいし).", "Японы ханиадны эм ихэвчлэн Монгол, Оросын эмээс бага тунтай байдаг. Хайрцгийг уншаарай эсвэл эм зүйчээс (やくざいし) асуугаарай."),
    ],
    [
      ["くすり", "күсүри", "medicine", "эм"],
      ["やっきょく", "яккёкү", "pharmacy (prescriptions)", "эмийн сан (жортой)"],
      ["しょくご", "шёкүго", "after meals", "хоолны дараа"],
      ["〜たほうが いい", "та хоо га ии", "you'd better …", "… сан нь дээр"],
      ["おだいじに", "одайжи ни", "get well soon", "биеэ сайн бодоорой"],
      ["むりを しない", "мүри о шинай", "don't overdo it", "хэт ачаалал авахгүй"],
    ],
    [
      ["この くすりを いちにち さんかい、しょくごに のんで ください。", "коно күсүри о ичиничи санкай, шёкүго ни нондэ күдасай.", "Энэ эмийг өдөрт гурван удаа хоолны дараа уугаарай."],
      ["ねつが あるなら、やすんだ ほうが いいですよ。", "нэцү га арү нара, ясүнда хоо га ии дэсү ё.", "Халуурч байгаа бол амарсан нь дээр шүү."],
      ["おだいじに。", "одайжи ни.", "Биеэ сайн бодоорой."],
    ],
    [
      ["しょくご means…", "しょくご гэдэг нь…", ["after meals", "before meals", "at night", "every hour"], 0],
      ["“You'd better rest.”", "«Амарсан нь дээр.»", ["やすんだ ほうが いいです", "やすむ ほうが いいでした", "やすみたいです", "やすみましょうか"], 0],
      ["You say おだいじに to someone who is…", "おだいじに-г… хүнд хэлдэг", ["ill", "getting married", "leaving work", "eating"], 0],
      ["Drugstore cold medicine is…", "Эмийн дэлгүүрийн ханиадны эм…", ["かぜぐすり", "いたみどめ", "めぐすり", "いぐすり"], 0],
    ],
  ),
  L(
    "ja2-doctor",
    ["At the doctor", "Эмчид үзүүлэх"],
    ["Insurance cards, forms and the doctor's questions.", "Даатгалын карт, маягт, эмчийн асуулт."],
    15,
    [
      T(
        "Going to a clinic",
        "Эмнэлэгт очих",
        "For everyday illness, go to a small clinic (クリニック or 〜いいん), not a big hospital (びょういん), which may charge extra without a referral. Bring your health insurance card (ほけんしょう): residents pay 30% of the cost.\n\nAt reception (うけつけ) you fill in a もんしんひょう (medical questionnaire): symptoms, allergies (アレルギー), medicines you take. Then you wait to be called by name.",
        "Энгийн өвчинд том эмнэлэг (びょういん) биш, жижиг клиник (クリニック эсвэл 〜いいん)-т оч; том эмнэлэг жолгүйгээр нэмэлт төлбөр авч магадгүй. Эрүүл мэндийн даатгалын картаа (ほけんしょう) авч яваарай: оршин суугчид зардлын 30%-ийг төлдөг.\n\nХүлээн авах (うけつけ) хэсэгт もんしんひょう (эмнэлгийн асуулга) бөглөнө: шинж тэмдэг, харшил (アレルギー), ууж буй эм. Дараа нь нэрээр чинь дуудахыг хүлээнэ.",
      ),
      T(
        "Instructions: 〜てください and 〜ないでください",
        "Заавар: 〜てください ба 〜ないでください",
        "The doctor will say things like:\n• どう しましたか — What's wrong?\n• いつからですか — Since when?\n• くちを あけて ください — Please open your mouth.\n• ふくを あげて ください — Please lift your shirt.\n• おふろに はいらないで ください — Please don't take a bath.\n• おさけを のまないで ください — Please don't drink alcohol.\n\n〜ないで ください = please don't …: plain negative + で ください.",
        "Эмч ийм зүйл хэлнэ:\n• どう しましたか — Юу болов?\n• いつからですか — Хэзээнээс хойш?\n• くちを あけて ください — Амаа ангайгаарай.\n• ふくを あげて ください — Цамцаа дээш өргөөрэй.\n• おふろに はいらないで ください — Ваннд бүү ороорой.\n• おさけを のまないで ください — Архи бүү уугаарай.\n\n〜ないで ください = … бүү хийгээрэй: энгийн үгүйсгэл + で ください.",
      ),
      N("Many cities have hospitals with interpreters or multilingual phone lines. In an emergency call 119 (ambulance is free).", "Олон хотод орчуулагчтай эмнэлэг эсвэл олон хэлний утасны шугам бий. Яаралтай үед 119 руу залга (түргэн тусламж үнэгүй)."),
    ],
    [
      ["びょういん", "бёоин", "hospital", "эмнэлэг"],
      ["ほけんしょう", "хокэншёо", "insurance card", "даатгалын карт"],
      ["うけつけ", "үкэцүкэ", "reception", "хүлээн авах"],
      ["アレルギー", "арэругии", "allergy", "харшил"],
      ["どう しましたか", "доо шимашита ка", "what's wrong?", "юу болов?"],
      ["〜ないで ください", "найдэ күдасай", "please don't …", "… бүү хийгээрэй"],
    ],
    [
      ["どう しましたか。— きのうから おなかが いたいんです。", "доо шимашита ка. — киноо кара онака га итайн дэсү.", "Юу болов? — Өчигдрөөс хойш гэдэс өвдөөд байна."],
      ["ほけんしょうを みせて ください。", "хокэншёо о мисэтэ күдасай.", "Даатгалын картаа үзүүлнэ үү."],
      ["きょうは おふろに はいらないで ください。", "кёо ва офүро ни хайранайдэ күдасай.", "Өнөөдөр ваннд бүү ороорой."],
    ],
    [
      ["ほけんしょう is…", "ほけんしょう бол…", ["a health insurance card", "a prescription", "a passport", "a bill"], 0],
      ["“Please don't drink alcohol.”", "«Архи бүү уугаарай.»", ["おさけを のまないで ください", "おさけを のんで ください", "おさけを のみたいです", "おさけを のみませんか"], 0],
      ["どう しましたか means…", "どう しましたか гэдэг нь…", ["What's wrong?", "How much?", "Where is it?", "Who is it?"], 0],
      ["The ambulance number in Japan is…", "Японы түргэн тусламжийн дугаар…", ["119", "110", "112", "103"], 0],
    ],
  ),
  L(
    "ja2-feelings-and-reasons",
    ["Explaining: 〜んです and から", "Тайлбарлах: 〜んです ба から"],
    ["Giving reasons and explaining your situation.", "Шалтгаан хэлэх, нөхцөл байдлаа тайлбарлах."],
    15,
    [
      T(
        "〜んです: explaining",
        "〜んです: тайлбарлах",
        "Japanese often adds んです (の です) to explain or to ask for an explanation. Plain form + んです:\n• どうしたんですか — What happened? (I can see something is wrong.)\n• あたまが いたいんです — (The thing is,) I have a headache.\n• な-adjectives and nouns take な: ひまなんです, びょうきなんです.\n\nIt sounds softer and more personal than a plain statement.",
        "Япон хэлэнд тайлбарлах эсвэл тайлбар асуухдаа んです (の です) ихэвчлэн нэмдэг. Энгийн хэлбэр + んです:\n• どうしたんですか — Юу болсон бэ? (Ямар нэг юм болсон нь харагдаж байна.)\n• あたまが いたいんです — (Учир нь) толгой өвдөөд байна.\n• な- тэмдэг нэр, нэр үг な авна: ひまなんです, びょうきなんです.\n\nЭнгийн мэдэгдлээс илүү зөөлөн, хувийн сонсогддог.",
      ),
      T(
        "Reasons with から and ので",
        "から ба ので-оор шалтгаан хэлэх",
        "• から = because, after the reason: かぜを ひいたから、やすみます (I caught a cold, so I'll rest). Like Mongolian -аас болж / учраас, the reason comes first.\n• ので = because (softer, more polite — good for excuses): でんしゃが おくれたので、ちこくしました (I was late because the train was delayed).\n• Why? = どうして / なぜ. Answer with 〜からです.",
        "• から = учир нь, шалтгааны араас: かぜを ひいたから、やすみます (ханиад хүрсэн учраас амарна). Монгол -аас болж / учраас шиг шалтгаан түрүүлнэ.\n• ので = учир нь (зөөлөн, илүү эелдэг — шалтаг хэлэхэд тохиромжтой): でんしゃが おくれたので、ちこくしました (галт тэрэг хоцорсон учраас хоцорсон).\n• Яагаад? = どうして / なぜ. 〜からです-ээр хариулна.",
      ),
      N("When you call in sick to work or school, use ので: ねつが あるので、きょうは やすませて ください (I have a fever, so please let me take today off).", "Ажил, сургуульдаа өвчтэй гэж мэдэгдэхдээ ので хэрэглэ: ねつが あるので、きょうは やすませて ください (халуурч байгаа тул өнөөдөр чөлөө өгнө үү)."),
    ],
    [
      ["どうしたんですか", "доо шитан дэсү ка", "what happened?", "юу болсон бэ?"],
      ["から", "кара", "because, so", "учраас"],
      ["ので", "нодэ", "because (soft)", "учраас (зөөлөн)"],
      ["どうして", "доошитэ", "why", "яагаад"],
      ["ちこく", "чикокү", "being late", "хоцролт"],
      ["やすませて ください", "ясүмасэтэ күдасай", "please let me rest / take off", "чөлөө өгнө үү"],
    ],
    [
      ["どうして きのう こなかったんですか。— びょうきだったんです。", "доошитэ киноо конакаттан дэсү ка. — бёоки даттан дэсү.", "Яагаад өчигдөр ирээгүй юм бэ? — Өвчтэй байсан юм."],
      ["あついから、まどを あけましょう。", "ацүй кара, мадо о акэмашёо.", "Халуун байгаа учраас цонх онгойлгоё."],
      ["ねつが あるので、きょうは やすませて ください。", "нэцү га арү нодэ, кёо ва ясүмасэтэ күдасай.", "Халуурч байгаа тул өнөөдөр чөлөө өгнө үү."],
    ],
    [
      ["から comes…", "から … ирдэг", ["after the reason", "before the reason", "at the start of the sentence", "only in questions"], 0],
      ["For a polite excuse ___ is softer.", "Эелдэг шалтагт ___ илүү зөөлөн.", ["ので", "から", "でも", "けど"], 0],
      ["どうして means…", "どうして гэдэг нь…", ["why", "how much", "where", "when"], 0],
      ["びょうき + んです becomes…", "びょうき + んです…", ["びょうきなんです", "びょうきんです", "びょうきだんです", "びょうきのんです"], 0],
    ],
  ),
  L(
    "ja2-emergencies",
    ["Emergencies and earthquakes", "Яаралтай тусламж ба газар хөдлөлт"],
    ["たすけて, 110 and 119, and what to do in an earthquake.", "たすけて, 110 ба 119, газар хөдлөхөд юу хийх вэ."],
    14,
    [
      T(
        "Calling for help",
        "Тусламж дуудах",
        "• たすけて！ (Help!), だれか！ (Somebody!), きをつけて！ (Watch out!)\n• 110 (ひゃくとおばん) — police: どろぼう (thief), じこ (accident).\n• 119 — fire and ambulance: かじです (there's a fire), きゅうきゅうしゃを おねがいします (an ambulance, please).\n• Say where you are: ここは 〜です. Look for the address on nearby electricity poles (でんちゅう).\n\nLost something? Go to a こうばん (police box). Lost items in Japan are very often returned.",
        "• たすけて！ (Туслаарай!), だれか！ (Хэн нэгэн!), きをつけて！ (Болгоомжил!)\n• 110 (ひゃくとおばん) — цагдаа: どろぼう (хулгайч), じこ (осол).\n• 119 — гал, түргэн тусламж: かじです (гал гарлаа), きゅうきゅうしゃを おねがいします (түргэн тусламж дуудаж өгөөч).\n• Хаана байгаагаа хэл: ここは 〜です. Ойролцоох цахилгааны шон (でんちゅう) дээрх хаягийг хайгаарай.\n\nЮм гээсэн үү? こうばん (цагдаагийн жижиг пост) руу оч. Японд гээсэн зүйл маш олон удаа олдож буцаагддаг.",
      ),
      T(
        "Earthquakes",
        "Газар хөдлөлт",
        "じしん (earthquake) happen often. What to do:\n1. つくえの したに はいって ください — get under a table and protect your head.\n2. Don't run outside while it is shaking.\n3. After the shaking: turn off the gas, open the door, put on shoes (broken glass).\n4. Follow announcements and go to the ひなんじょ (evacuation shelter), usually a school.\n\nWords on alerts: つなみ (tsunami) — move to high ground immediately; よしん (aftershock). Phones receive きんきゅう じしん そくほう (emergency earthquake alerts) seconds before strong shaking.",
        "じしん (газар хөдлөлт) олонтаа болдог. Юу хийх вэ:\n1. つくえの したに はいって ください — ширээн доор орж толгойгоо хамгаал.\n2. Чичирч байхад гадаа бүү гүй.\n3. Чичирхийлэл зогссоны дараа: хийг унтрааж, хаалга онгойлгож, гутлаа өмс (хагархай шил).\n4. Мэдэгдлийг дагаж ひなんじょ (нүүлгэн шилжүүлэх байр, ихэвчлэн сургууль) руу оч.\n\nАнхааруулгын үгс: つなみ (цунами) — нэн даруй өндөрлөг газар руу яв; よしん (дагалдах чичирхийлэл). Хүчтэй чичирхийллээс хэдэн секундийн өмнө утсанд きんきゅう じしん そくほう (газар хөдлөлтийн яаралтай анхааруулга) ирдэг.",
      ),
      N("Save the app “Safety tips” (Japan Tourism Agency): it gives earthquake and tsunami alerts in many languages.", "«Safety tips» (Японы аялал жуулчлалын газар) аппыг суулга: газар хөдлөлт, цунамийн анхааруулгыг олон хэлээр өгдөг."),
    ],
    [
      ["たすけて", "тасүкэтэ", "help!", "туслаарай!"],
      ["けいさつ", "кэйсацү", "police", "цагдаа"],
      ["きゅうきゅうしゃ", "кюүкюүша", "ambulance", "түргэн тусламж"],
      ["じしん", "жишин", "earthquake", "газар хөдлөлт"],
      ["つなみ", "цүнами", "tsunami", "цунами"],
      ["ひなんじょ", "хинанжё", "evacuation shelter", "нүүлгэн шилжүүлэх байр"],
    ],
    [
      ["かじです！きゅうきゅうしゃも おねがいします。", "кажи дэсү! кюүкюүша мо онэгайшимасү.", "Гал гарлаа! Түргэн тусламж ч бас дуудаж өгөөч."],
      ["さいふを なくしました。こうばんは どこですか。", "сайфү о накүшимашита. кообан ва доко дэсү ка.", "Түрийвчээ гээчихлээ. Цагдаагийн пост хаана байдаг вэ?"],
      ["じしんです！つくえの したに はいって ください。", "жишин дэсү! цүкүэ но шита ни хайттэ күдасай.", "Газар хөдөлж байна! Ширээн доор ороорой."],
    ],
    [
      ["The police number is…", "Цагдаагийн дугаар…", ["110", "119", "911", "102"], 0],
      ["During an earthquake you should…", "Газар хөдлөхөд…", ["get under a table and protect your head", "run outside", "use the elevator", "open the gas"], 0],
      ["つなみ warning means…", "つなみ анхааруулга гэдэг нь…", ["move to high ground", "close the windows", "stay at the beach", "nothing"], 0],
      ["A こうばん is…", "こうばん бол…", ["a small police box", "a hospital", "a school", "a shrine"], 0],
    ],
  ),
];

export const japaneseA2Part2: Module[] = [
  mod(3, "shopping-and-comparing", bi("Shopping and comparing", "Дэлгүүр хэсэх, харьцуулах"), bi("Counters, clothes, comparisons, the register and gifts.", "Тоолох үг, хувцас, харьцуулалт, касс, бэлэг."), m3),
  mod(4, "health-and-the-body", bi("Health and the body", "Эрүүл мэнд ба бие"), bi("The body, the pharmacy, the doctor, reasons and emergencies.", "Бие, эмийн сан, эмч, шалтгаан, яаралтай тусламж."), m4),
];
