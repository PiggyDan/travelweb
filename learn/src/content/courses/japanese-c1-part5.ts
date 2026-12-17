import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * Japanese — Advanced C1 (about JLPT N1), modules 9–10, for Mongolian speakers. To be checked by a Japanese teacher.
 */

/* ───────────── Module 9: Japanese–Mongolian translation ───────────── */

const m9 = [
  L(
    "jc1-translation-principles",
    ["Principles of translation", "Орчуулгын зарчим"],
    ["Word order, omitted subjects and natural output.", "Үгийн дараалал, орхигдсон өгүүлэгдэхүүн, жам ёсны орчуулга."],
    16,
    [
      T(
        "Two languages, similar skeletons",
        "Ижил араг ястай хоёр хэл",
        "Japanese and Mongolian are both SOV with postpositions/case endings, modifiers before nouns and verb-final sentences — so word order often transfers directly:\n私は 毎朝 コーヒーを 飲む → Би өглөө бүр кофе уудаг.\n\nThe traps:\n• Omitted subjects: Japanese often drops 私/あなた; Mongolian can also drop them, but check the verb ending makes the person clear.\n• は vs が: topic vs subject — Mongolian marks this with word order and particles like «бол», «нь».\n• Long relative clauses: 昨日 駅前で 会った 留学生が 書いた 論文 → split into two sentences if the Mongolian becomes heavy.\n• 直訳 (literal) vs 意訳 (free): aim for 自然な 訳 (natural translation) that keeps the meaning and register.",
        "Япон, монгол хэл хоёулаа SOV, дагавар үг/тийн ялгалтай, тодотгол нь нэрийн өмнө, үйл үг өгүүлбэрийн төгсгөлд байдаг — тиймээс үгийн дараалал ихэвчлэн шууд шилждэг:\n私は 毎朝 コーヒーを 飲む → Би өглөө бүр кофе уудаг.\n\nСаад:\n• Орхигдсон өгүүлэгдэхүүн: япончууд 私/あなた-г ихэвчлэн орхидог; монгол хэлэнд ч орхиж болох ч хэн гэдэг нь тодорхой эсэхийг шалга.\n• は ба が: сэдэв ба өгүүлэгдэхүүн — монгол хэлэнд үгийн дараалал, «бол», «нь» сул үгээр илэрхийлдэг.\n• Урт харьцангуй өгүүлбэр: 昨日 駅前で 会った 留学生が 書いた 論文 → монголоор хүнд болбол хоёр өгүүлбэр болгон хуваа.\n• 直訳 (шууд) ба 意訳 (чөлөөт): утга, хэв маягийг хадгалсан 自然な 訳 (жам ёсны орчуулга)-ыг зорь.",
      ),
    ],
    [
      ["翻訳", "хон'якү", "translation (written)", "орчуулга (бичгийн)"],
      ["通訳", "цүүякү", "interpreting (spoken)", "орчуулга (аман)"],
      ["直訳", "чокүякү", "literal translation", "шууд орчуулга"],
      ["意訳", "иякү", "free translation", "чөлөөт орчуулга"],
      ["語順", "гожюн", "word order", "үгийн дараалал"],
      ["原文", "гэнбүн", "source text", "эх бичвэр"],
    ],
    [
      ["日本語と モンゴル語は 語順が よく 似て いる。", "нихонго то монгору го ва гожюн га ёкү нитэ ирү.", "Япон, монгол хэлний үгийн дараалал маш төстэй."],
      ["直訳すると 不自然に なる 場合が ある。", "чокүякү сүрү то фүшизэн ни нарү баай га арү.", "Шууд орчуулбал жам ёсгүй болох тохиолдол бий."],
      ["原文の ニュアンスを 生かして 訳す。", "гэнбүн но нюансү о икашитэ якүсү.", "Эх бичвэрийн өнгө аясыг хадгалж орчуулна."],
    ],
    [
      ["翻訳 vs 通訳: 通訳 is…", "翻訳 ба 通訳: 通訳 бол…", ["spoken interpreting", "written translation", "subtitles", "a dictionary"], 0],
      ["Japanese and Mongolian share…", "Япон, монгол хэл… -ээрээ төстэй", ["SOV word order", "the same alphabet", "tones", "articles"], 0],
      ["A very long relative clause in Mongolian should often be…", "Монголоор маш урт харьцангуй өгүүлбэрийг ихэвчлэн…", ["split into two sentences", "deleted", "left in Japanese", "put in brackets"], 0],
      ["意訳 is…", "意訳 бол…", ["free translation", "literal translation", "machine translation", "interpreting"], 0],
    ],
  ),
  L(
    "jc1-translating-keigo",
    ["Translating keigo and tone", "Хүндэтгэлийн хэл ба өнгө аясыг орчуулах"],
    ["Carrying politeness across languages.", "Эелдэг байдлыг хэл хооронд дамжуулах."],
    16,
    [
      T(
        "Politeness has to land somewhere",
        "Эелдэг байдал хаа нэгтээ илэрх ёстой",
        "Mongolian has respectful forms too: та (polite you) vs чи, honorific vocabulary (бие — for an elder's body, морилох — to go/come respectfully, зоог — meal), and the verb ending -на уу / -аарай.\n\n• いらっしゃいませ → Тавтай морилно уу.\n• 社長が お見えに なりました → Захирал морилж ирлээ.\n• お召し上がりください → Зоог барина уу / Идээрэй.\n• 申し訳 ございません → Уучлаарай (very formal: Хүлцэл өчье).\n\nHumble Japanese (謙譲語) often has no Mongolian equivalent — translate it with polite neutral verbs, not exaggerated self-lowering. And the reverse: when translating Mongolian into Japanese for a business letter, raise the keigo level; Mongolian directness can sound rude if left as is.",
        "Монгол хэлэнд ч хүндэтгэлийн хэлбэр бий: та (эелдэг) ба чи, хүндэтгэлийн үгс (бие, морилох, зоог), -на уу / -аарай гэсэн үйл үгийн нөхцөл.\n\n• いらっしゃいませ → Тавтай морилно уу.\n• 社長が お見えに なりました → Захирал морилж ирлээ.\n• お召し上がりください → Зоог барина уу / Идээрэй.\n• 申し訳 ございません → Уучлаарай (маш албан: Хүлцэл өчье).\n\nЯпоны даруу хэлбэр (謙譲語) монголд ихэвчлэн дүйцэлгүй — хэтрүүлсэн даруу байдлаар бус, эелдэг төвийг сахисан үйл үгээр орчуул. Мөн эсрэгээр: бизнесийн захидлыг монголоос японоор орчуулахдаа хүндэтгэлийн түвшинг өндөрсгө; монгол шулуун байдал хэвээр үлдвэл бүдүүлэг сонсогдож болно.",
      ),
    ],
    [
      ["敬語", "кэйго", "honorific language", "хүндэтгэлийн хэл"],
      ["謙譲語", "кэнжёого", "humble language", "даруу хэл"],
      ["文体", "бүнтай", "writing style, register", "хэв маяг"],
      ["失礼", "шицүрэй", "rude", "бүдүүлэг"],
      ["丁寧", "тэйнэй", "polite", "эелдэг"],
      ["調整", "чёосэй", "adjustment", "тохируулга"],
    ],
    [
      ["社長が お見えに なりました。", "шячёо га омиэ ни наримашита.", "Захирал морилж ирлээ."],
      ["敬語の レベルを 調整して 訳す 必要が ある。", "кэйго но рэбэрү о чёосэй шитэ якүсү хицүё га арү.", "Хүндэтгэлийн түвшинг тохируулж орчуулах шаардлагатай."],
      ["直訳すると 失礼に 聞こえる かもしれない。", "чокүякү сүрү то шицүрэй ни кикоэрү камоширэнай.", "Шууд орчуулбал бүдүүлэг сонсогдож магадгүй."],
    ],
    [
      ["いらっしゃいませ in Mongolian is best…", "いらっしゃいませ-г монголоор хамгийн сайн нь…", ["Тавтай морилно уу", "Чи ир", "Сайн уу, найз аа", "Яв"], 0],
      ["Japanese humble forms should be translated with…", "Японы даруу хэлбэрийг… -аар орчуулна", ["polite neutral verbs", "exaggerated self-lowering", "slang", "nothing at all"], 0],
      ["When translating Mongolian business letters into Japanese, you should…", "Монгол бизнесийн захидлыг японоор орчуулахдаа…", ["raise the keigo level", "lower it", "use casual style", "use dialect"], 0],
      ["The Mongolian honorific word for “meal” is…", "«Хоол»-ны хүндэтгэлийн үг…", ["зоог", "идээ", "хоолой", "тэжээл"], 0],
    ],
  ),
  L(
    "jc1-culture-bound-words",
    ["Culture-bound words", "Соёлын онцлогтой үгс"],
    ["Translating ger, airag, omotenashi and other untranslatables.", "Гэр, айраг, омотэнаши зэрэг орчуулахад бэрх үгсийг орчуулах."],
    16,
    [
      T(
        "Strategies",
        "Аргачлал",
        "Some words have no equivalent. Strategies:\n1. 音訳 (transliterate) + explanation the first time: ゲル（モンゴルの 移動式住居）, アイラグ（馬乳酒）, ナーダム（夏の 祭典）.\n2. Use an established Japanese term: 馬頭琴 for морин хуур, ホーミー for хөөмий, 草原 for тал.\n3. Paraphrase: おもてなし → «зочломтгой, сэтгэлээ зориулсан үйлчилгээ»; 木漏れ日 → «модны навчны завсраар тусах нарны гэрэл».\n4. Keep and footnote in literary texts — the foreignness is part of the meaning.\n\nNames: write Mongolian names in katakana by sound (Батболд → バトボルド), and follow the person's own preference.",
        "Зарим үг дүйцэлгүй байдаг. Аргачлал:\n1. 音訳 (дуудлагаар бичих) + анх удаа тайлбар: ゲル（モンゴルの 移動式住居）, アイラグ（馬乳酒）, ナーダム（夏の 祭典）.\n2. Тогтсон япон нэр томьёо хэрэглэх: морин хуур → 馬頭琴, хөөмий → ホーミー, тал → 草原.\n3. Утгыг өөр үгээр илэрхийлэх: おもてなし → «зочломтгой, сэтгэлээ зориулсан үйлчилгээ»; 木漏れ日 → «модны навчны завсраар тусах нарны гэрэл».\n4. Уран зохиолд хэвээр үлдээж тайлбар хийх — харь байдал нь утгын нэг хэсэг.\n\nНэр: монгол нэрийг дуудлагаар нь катаканаар бич (Батболд → バトボルド), тухайн хүний хүслийг дага.",
      ),
      N("Steppeum's own trip pages face this daily: ゲル or ger? Most Japanese guidebooks use ゲル, with パオ (from Chinese 包) as an older word.", "Steppeum-ийн аяллын хуудас өдөр бүр үүнтэй тулгардаг: ゲル уу, ger үү? Японы ихэнх аялалын хөтөч ゲル гэж бичдэг, パオ (хятад 包-оос) нь хуучин үг."),
    ],
    [
      ["音訳", "он'якү", "transliteration", "дуудлагаар бичих"],
      ["馬頭琴", "батоокин", "morin khuur (horse-head fiddle)", "морин хуур"],
      ["馬乳酒", "банюүшю", "airag (fermented mare's milk)", "айраг"],
      ["移動式住居", "идоошики жюүкё", "mobile dwelling", "зөөврийн орон сууц"],
      ["注釈", "чюүшякү", "note, annotation", "тайлбар"],
      ["言い換え", "иикаэ", "paraphrase", "өөр үгээр хэлэх"],
    ],
    [
      ["ゲルは モンゴルの 伝統的な 移動式住居で ある。", "гэрү ва монгору но дэнтоотэки на идоошики жюүкё дэ арү.", "Гэр бол монголын уламжлалт зөөврийн орон сууц."],
      ["初出の 際は 注釈を 付ける。", "шошюцү но сай ва чюүшякү о цүкэрү.", "Анх гарахад нь тайлбар хавсаргана."],
      ["馬頭琴の 音色は 草原の 風を 思わせる。", "батоокин но нэиро ва соогэн но казэ о омовасэрү.", "Морин хуурын эгшиг талын салхийг санагдуулна."],
    ],
    [
      ["The Japanese term for morin khuur is…", "Морин хуурын япон нэр…", ["馬頭琴", "三味線", "琵琶", "琴"], 0],
      ["The first time an untranslatable word appears, you should…", "Орчуулахад бэрх үг анх гарахад…", ["transliterate and explain it", "delete it", "replace it with an English word", "leave a blank"], 0],
      ["馬乳酒 is…", "馬乳酒 бол…", ["airag", "milk tea", "vodka", "yoghurt"], 0],
      ["Mongolian personal names should be written…", "Монгол хүний нэрийг…", ["in katakana by sound, following the person's preference", "in kanji by meaning", "in romaji only", "translated"], 0],
    ],
  ),
  L(
    "jc1-business-translation",
    ["Business and document translation", "Бизнес ба баримт бичгийн орчуулга"],
    ["Contracts, terms and consistency.", "Гэрээ, нэр томьёо, нэгэн хэвийн байдал."],
    15,
    [
      T(
        "Accuracy first",
        "Нарийвчлал нэгдүгээрт",
        "In contracts and official documents, accuracy beats style.\n• Build a 用語集 (glossary): 甲 / 乙 (Party A / Party B → «Нэгдүгээр тал / Хоёрдугаар тал»), 契約書 (гэрээ), 納品 (нийлүүлэлт), 瑕疵 (гэмтэл, согог), 損害賠償 (хохирол нөхөн төлбөр).\n• Keep terms consistent (表記の 統一): don't switch between «гэрээ» and «хэлэлцээр» for the same word.\n• Numbers, dates and currency: 2027年3月31日 → 2027 оны 3-р сарын 31; 税込 (tax included) / 税抜 (tax excluded).\n• Never guess: mark unclear points for the client (要確認).\n• Machine translation (機械翻訳) helps with drafts, but a human must 校正 (proofread) — especially honorifics and legal terms.",
        "Гэрээ, албан баримтад хэв маягаас илүү нарийвчлал чухал.\n• 用語集 (нэр томьёоны жагсаалт) үүсгэ: 甲 / 乙 (Нэгдүгээр тал / Хоёрдугаар тал), 契約書 (гэрээ), 納品 (нийлүүлэлт), 瑕疵 (гэмтэл, согог), 損害賠償 (хохирол нөхөн төлбөр).\n• Нэр томьёог нэгэн хэвийн байлга (表記の 統一): нэг үгийг «гэрээ», «хэлэлцээр» гэж сэлгэж бүү орчуул.\n• Тоо, огноо, мөнгөн тэмдэгт: 2027年3月31日 → 2027 оны 3-р сарын 31; 税込 (татвар орсон) / 税抜 (татваргүй).\n• Хэзээ ч таамаглаж болохгүй: тодорхойгүй зүйлийг захиалагчид тэмдэглэ (要確認).\n• Машин орчуулга (機械翻訳) нь ноорогт тусалдаг ч хүн заавал 校正 (хянан засах) хийх ёстой — ялангуяа хүндэтгэлийн хэл, хуулийн нэр томьёонд.",
      ),
    ],
    [
      ["契約書", "кэйякүшё", "contract", "гэрээ"],
      ["用語集", "ёогошюү", "glossary", "нэр томьёоны жагсаалт"],
      ["損害賠償", "сонгай байшёо", "damages, compensation", "хохирол нөхөн төлбөр"],
      ["税込", "зэйкоми", "tax included", "татвар орсон"],
      ["要確認", "ёо какүнин", "needs checking", "шалгах шаардлагатай"],
      ["校正", "коосэй", "proofreading", "хянан засах"],
    ],
    [
      ["甲は 乙に 対し、納品後 30日以内に 支払う。", "коо ва оцү ни тайши, ноохин го санжюүничи инай ни шихараү.", "Нэгдүгээр тал хоёрдугаар талд нийлүүлэлтээс хойш 30 хоногийн дотор төлнө."],
      ["用語を 統一して ください。", "ёого о тоойцү шитэ күдасай.", "Нэр томьёог нэгэн хэвийн болгоно уу."],
      ["機械翻訳の 後、必ず 人が 校正する。", "кикай хон'якү но ато, канаразү хито га коосэй сүрү.", "Машин орчуулгын дараа хүн заавал хянан засна."],
    ],
    [
      ["甲 and 乙 in a contract mean…", "Гэрээнд 甲, 乙 нь…", ["Party A and Party B", "first and second pages", "yes and no", "buyer's two names"], 0],
      ["税込 means…", "税込 гэдэг нь…", ["tax included", "tax excluded", "tax-free", "a tax office"], 0],
      ["If something is unclear in a contract, you should…", "Гэрээнд тодорхойгүй зүйл байвал…", ["mark it 要確認 and ask the client", "guess", "leave it out", "rewrite the contract"], 0],
      ["表記の 統一 means…", "表記の 統一 гэдэг нь…", ["consistent terminology", "a unified country", "a font choice", "spelling reform"], 0],
    ],
  ),
  L(
    "jc1-interpreting",
    ["Interpreting skills", "Аман орчуулгын ур чадвар"],
    ["Consecutive interpreting, note-taking and ethics.", "Дараалсан аман орчуулга, тэмдэглэл хөтлөх, ёс зүй."],
    16,
    [
      T(
        "逐次通訳",
        "Дараалсан аман орчуулга",
        "In 逐次通訳 (consecutive interpreting) the speaker pauses and you render each part; in 同時通訳 (simultaneous) you speak at the same time, usually in a booth.\n\nTechniques:\n• ノートテイキング: note key words, numbers and logic symbols (→ because, ≠ not, ↑ increase), not full sentences.\n• チャンキング: split long Japanese sentences at natural points.\n• Anticipation: Japanese verbs come at the end — wait for the negative (〜ない) before committing!\n• Ask for clarification politely: 恐れ入りますが、もう 一度 お願いできますか.\n\nEthics (通訳者の 倫理): accuracy, 守秘義務 (confidentiality), neutrality — don't add your own opinions or soften a refusal so much that its meaning changes.",
        "逐次通訳 (дараалсан аман орчуулга)-д илтгэгч завсарлаж, та хэсэг бүрийг орчуулна; 同時通訳 (зэрэгцээ орчуулга)-д ихэвчлэн бүхээгт зэрэг ярина.\n\nАрга барил:\n• ノートテイキング: бүтэн өгүүлбэр бус, түлхүүр үг, тоо, логик тэмдэг (→ учир нь, ≠ биш, ↑ өсөлт) тэмдэглэ.\n• チャンキング: урт япон өгүүлбэрийг жам ёсны цэгт хуваа.\n• Урьдчилан таах: японы үйл үг төгсгөлдөө ирдэг — үгүйсгэл (〜ない)-ийг сонсохоос өмнө шийдэж болохгүй!\n• Эелдгээр тодруулах: 恐れ入りますが、もう 一度 お願いできますか (Уучлаарай, дахин хэлж өгөхгүй юу).\n\nЁс зүй (通訳者の 倫理): нарийвчлал, 守秘義務 (нууцыг хадгалах), төвийг сахих — өөрийн санаа бодлыг бүү нэм, татгалзлыг утгыг нь өөрчлөх хэмжээнд бүү зөөлрүүл.",
      ),
      N("Mongolian is also verb-final, so the “wait for the end” skill transfers — but Japanese pre-verbal clauses are often longer.", "Монгол хэл ч үйл үгээр төгсдөг тул «төгсгөлийг хүлээх» чадвар шилжинэ — гэхдээ японы үйл үгийн өмнөх хэсэг ихэвчлэн урт байдаг."),
    ],
    [
      ["逐次通訳", "чикүжи цүүякү", "consecutive interpreting", "дараалсан аман орчуулга"],
      ["同時通訳", "доожи цүүякү", "simultaneous interpreting", "зэрэгцээ орчуулга"],
      ["守秘義務", "шюхи гимү", "duty of confidentiality", "нууц хадгалах үүрэг"],
      ["中立", "чюүрицү", "neutrality", "төвийг сахих"],
      ["倫理", "ринри", "ethics", "ёс зүй"],
      ["聞き返す", "кикикаэсү", "to ask again", "дахин асуух"],
    ],
    [
      ["通訳者には 守秘義務が ある。", "цүүякүша ни ва шюхи гимү га арү.", "Орчуулагч нууц хадгалах үүрэгтэй."],
      ["文末まで 聞いてから 訳す。", "бүнмацү мадэ киитэ кара якүсү.", "Өгүүлбэрийн төгсгөл хүртэл сонсоод орчуулна."],
      ["恐れ入りますが、もう 一度 お願いできますか。", "осорэиримасү га, моо ичидо онэгай дэкимасү ка.", "Уучлаарай, дахин хэлж өгөхгүй юу?"],
    ],
    [
      ["逐次通訳 is…", "逐次通訳 бол…", ["consecutive interpreting", "simultaneous interpreting", "written translation", "subtitling"], 0],
      ["Why wait for the end of a Japanese sentence?", "Японы өгүүлбэрийн төгсгөлийг яагаад хүлээх вэ?", ["the negative or key verb comes last", "it's polite", "the subject comes last", "to save time"], 0],
      ["守秘義務 means…", "守秘義務 гэдэг нь…", ["duty of confidentiality", "duty to translate fast", "right to refuse", "neutral tone"], 0],
      ["An interpreter should…", "Орчуулагч…", ["stay neutral and accurate", "add their own opinions", "soften every refusal into yes", "skip difficult parts"], 0],
    ],
  ),
];

/* ───────────── Module 10: Review and assessment ───────────── */

const m10 = [
  L(
    "jc1-grammar-map",
    ["C1 grammar map", "C1 дүрмийн зураглал"],
    ["The N1 patterns from this level side by side, plus a few new ones to complete the set.", "Энэ түвшний N1 хэвүүдийг зэрэгцүүлэн харах, бүрэн болгох хэдэн шинэ хэв."],
    15,
    [
      T(
        "Patterns by function",
        "Үүргээр нь ангилсан хэвүүд",
        "• Formal occasion: 〜に あたって, 〜を もって, 〜に 際して\n• Extremes: 〜の 極み, 〜の 至り, 〜と いったら ない, 〜きわまりない\n• Concession: 〜とは いえ, 〜と いえども, 〜ながらも, 〜ものの\n• Scope and limits: 〜を 限りに, 〜に とどまらず, 〜を 問わず, 〜ならでは\n• Purpose: 〜べく, 〜んがため\n• Turning points and change: 〜を 境に, 〜に 伴い, 〜を 経て\n• Topic of debate: 〜を めぐって, 〜に おいて\n• Classical survivals: 〜べからず, 〜ずして, 〜ごとし, 少なからず\n\nNew here: 〜の 極み, 〜きわまりない, 〜ものの, 〜を 限りに, 〜に とどまらず, 〜んがため, 〜べからず — see the word list and examples below. Test yourself: make one sentence with each pattern about your own life or Mongolia.",
        "• Албан үйл явдал: 〜に あたって, 〜を もって, 〜に 際して\n• Туйлын хэмжээ: 〜の 極み, 〜の 至り, 〜と いったら ない, 〜きわまりない\n• Хүлээн зөвшөөрөл: 〜とは いえ, 〜と いえども, 〜ながらも, 〜ものの\n• Хүрээ, хязгаар: 〜を 限りに, 〜に とどまらず, 〜を 問わず, 〜ならでは\n• Зорилго: 〜べく, 〜んがため\n• Эргэлт, өөрчлөлт: 〜を 境に, 〜に 伴い, 〜を 経て\n• Маргааны сэдэв: 〜を めぐって, 〜に おいて\n• Сонгодог үлдэц: 〜べからず, 〜ずして, 〜ごとし, 少なからず\n\nШинэ хэвүүд: 〜の 極み, 〜きわまりない, 〜ものの, 〜を 限りに, 〜に とどまらず, 〜んがため, 〜べからず — доорх үгсийн жагсаалт, жишээг үзээрэй. Өөрийгөө шалга: хэв бүрээр өөрийн амьдрал эсвэл Монголын тухай нэг өгүүлбэр зохио.",
      ),
    ],
    [
      ["〜に 際して", "ни сайшитэ", "on the occasion of", "… -ын үеэр"],
      ["〜と いえども", "то иэдомо", "even though, even if", "… ч гэсэн"],
      ["〜を 限りに", "о кагири ни", "as of (the last time)", "… -аар дуусгаж"],
      ["〜ならでは", "нарадэ ва", "unique to", "зөвхөн … -д байдаг"],
      ["〜んがため", "н га тамэ", "in order to (literary)", "… -ын тулд (уран)"],
      ["〜べからず", "бэкаразү", "must not (written notices)", "… хориотой"],
    ],
    [
      ["出発に 際して、注意事項を 確認して ください。", "шюппацү ни сайшитэ, чюүи жикоо о какүнин шитэ күдасай.", "Хөдлөхийн өмнө анхааруулгыг шалгана уу."],
      ["今日を 限りに 煙草を やめる。", "кёо о кагири ни табако о ямэрү.", "Өнөөдрөөр тамхиа хаяна."],
      ["これは モンゴルならではの 体験だ。", "корэ ва монгору нарадэ ва но тайкэн да.", "Энэ бол зөвхөн Монголд л байх туршлага."],
    ],
    [
      ["〜ならでは means…", "〜ならでは гэдэг нь…", ["unique to", "except for", "if only", "unless"], 0],
      ["〜を 限りに means…", "〜を 限りに гэдэг нь…", ["as of / ending with", "without limit", "at least", "only if"], 0],
      ["〜と いえども expresses…", "〜と いえども нь… -ыг илэрхийлдэг", ["concession", "purpose", "cause", "time"], 0],
      ["〜べからず appears mainly in…", "〜べからず ихэвчлэн… -д гардаг", ["written notices and rules", "casual chat", "love letters", "song lyrics"], 0],
    ],
  ),
  L(
    "jc1-long-reading",
    ["Long reading: an editorial", "Урт уншлага: редакцийн нийтлэл"],
    ["Reading an opinion piece on tourism and the environment.", "Аялал жуулчлал, байгаль орчны тухай санал бодлын нийтлэл унших."],
    18,
    [
      T(
        "社説を 読む",
        "Редакцийн нийтлэл унших",
        "Read this editorial-style passage (written for this course):\n\n近年、モンゴルを 訪れる 日本人観光客が 増加して いる。広大な 草原や 遊牧文化への 関心が 高まって いる ことの 表れと 言えよう。しかし、観光客の 増加に 伴い、ごみ問題や 草原の 荒廃と いった 課題も 浮上して いる。観光が 地域の 収入源と なる 一方で、自然環境が 損なわれれば、その 魅力 自体が 失われかねない。持続可能な 観光を 実現するには、行政、業者、そして 旅行者 一人一人が 責任を 共有する ことが 不可欠で ある。\n\nTask: identify (1) the topic, (2) the problem, (3) the author's claim, (4) the pattern 〜かねない (could lead to — something bad).",
        "Энэ нийтлэлийн хэв маягтай хэсгийг уншаарай (энэ хичээлд зориулж бичсэн):\n\n(Орчуулга) Сүүлийн жилүүдэд Монголд ирэх японы жуулчдын тоо өсөж байна. Энэ нь өргөн уудам тал, нүүдлийн соёлыг сонирхох нь нэмэгдэж буйн илрэл гэж хэлж болно. Гэвч жуулчдын өсөлттэй зэрэгцэн хог хаягдал, бэлчээрийн доройтол зэрэг асуудал ч гарч ирж байна. Аялал жуулчлал орон нутгийн орлогын эх үүсвэр болохын зэрэгцээ байгаль орчин сүйдвэл тэр дур булаам байдал өөрөө алдагдаж болзошгүй. Тогтвортой аялал жуулчлалыг хэрэгжүүлэхийн тулд төр, аж ахуйн нэгж, жуулчин хүн бүр хариуцлагаа хуваалцах нь зайлшгүй.\n\nДаалгавар: (1) сэдэв, (2) асуудал, (3) зохиогчийн байр суурь, (4) 〜かねない (муу үр дагаварт хүргэж болзошгүй) хэвийг ол.",
      ),
    ],
    [
      ["荒廃", "коохай", "devastation, degradation", "доройтол"],
      ["浮上する", "фүжёо сүрү", "to emerge (issue)", "гарч ирэх"],
      ["損なう", "соконаү", "to damage", "гэмтээх"],
      ["〜かねない", "канэнай", "could (lead to something bad)", "… болзошгүй"],
      ["持続可能", "жизокү каноо", "sustainable", "тогтвортой"],
      ["不可欠", "фүкакэцү", "indispensable", "зайлшгүй"],
    ],
    [
      ["観光客の 増加に 伴い、課題も 浮上して いる。", "канкоокякү но зоока ни томонай, кадай мо фүжёо шитэ ирү.", "Жуулчдын өсөлттэй зэрэгцэн асуудал ч гарч ирж байна."],
      ["自然が 損なわれれば、魅力 自体が 失われかねない。", "шизэн га соконаварэрэба, мирёкү житай га үшинаварэканэнай.", "Байгаль сүйдвэл дур булаам байдал өөрөө алдагдаж болзошгүй."],
      ["責任を 共有する ことが 不可欠で ある。", "сэкинин о кёоюү сүрү кото га фүкакэцү дэ арү.", "Хариуцлагаа хуваалцах нь зайлшгүй."],
    ],
    [
      ["The editorial's main claim is that…", "Нийтлэлийн гол санаа…", ["everyone must share responsibility for sustainable tourism", "tourism should stop", "only the government is responsible", "Japanese tourists are the problem"], 0],
      ["〜かねない expresses…", "〜かねない нь… -ыг илэрхийлдэг", ["a risk of something bad", "a strong wish", "impossibility", "permission"], 0],
      ["荒廃 means…", "荒廃 гэдэг нь…", ["degradation", "development", "tourism", "income"], 0],
      ["言えよう is a formal way of saying…", "言えよう нь… -ын албан хэлбэр", ["it could be said", "say it!", "I said", "don't say"], 0],
    ],
  ),
  L(
    "jc1-debate",
    ["Seminar debate", "Семинарын мэтгэлцээн"],
    ["Defending a position in formal Japanese.", "Албан япон хэлээр байр сууриа хамгаалах."],
    16,
    [
      T(
        "ディベートの 流れ",
        "Мэтгэлцээний явц",
        "Motion: 「日本は 外国人労働者の 受け入れを さらに 拡大すべきで ある」 (Japan should further expand the intake of foreign workers.)\n\n• 立論 (opening): 私どもは この 論題に 賛成の 立場から 主張いたします。理由は 三点 ございます。\n• 反駁 (rebuttal): 先ほどの ご指摘に 対して 反論いたします。確かに 〜という 懸念は ございますが、〜\n• 質疑 (questions): 一点 確認させて いただきたいのですが…\n• 最終弁論 (closing): 以上の 理由から、本論題を 支持いたします。\n\nUse data, cite sources (〜の 調査に よると), and acknowledge the other side before rebutting — Japanese audiences value 冷静さ (calmness) over passion.",
        "Сэдэв: 「日本は 外国人労働者の 受け入れを さらに 拡大すべきで ある」 (Япон гадаад ажилчдыг хүлээн авахаа улам өргөжүүлэх ёстой).\n\n• 立論 (нээлтийн үг): 私どもは この 論題に 賛成の 立場から 主張いたします。理由は 三点 ございます。 (Бид энэ сэдвийг дэмжих байр сууринаас үзэл бодлоо илэрхийлье. Шалтгаан гурав бий.)\n• 反駁 (няцаалт): 先ほどの ご指摘に 対して 反論いたします。確かに 〜という 懸念は ございますが、〜 (Сая хэлсэн санаанд эсрэг байр сууриа илэрхийлье. Мэдээж … гэсэн санаа зоволт бий ч …)\n• 質疑 (асуулт): 一点 確認させて いただきたいのですが… (Нэг зүйл тодруулмаар байна…)\n• 最終弁論 (хаалтын үг): 以上の 理由から、本論題を 支持いたします。 (Дээрх шалтгаануудаар энэ сэдвийг дэмжинэ.)\n\nТоо баримт ашигла, эх сурвалжаа иш тат (〜の 調査に よると), няцаахаасаа өмнө нөгөө талын санааг хүлээн зөвшөөр — японы үзэгчид хүсэл тэмүүллээс илүү 冷静さ (тайван байдал)-ыг үнэлдэг.",
      ),
    ],
    [
      ["論題", "рондай", "debate motion", "мэтгэлцээний сэдэв"],
      ["立論", "рицүрон", "constructive speech", "нээлтийн үг"],
      ["反駁", "ханбакү", "rebuttal", "няцаалт"],
      ["賛成 / 反対", "сансэй / хантай", "for / against", "дэмжих / эсэргүүцэх"],
      ["懸念", "кэнэн", "concern", "санаа зоволт"],
      ["冷静", "рэйсэй", "calm", "тайван"],
    ],
    [
      ["理由は 三点 ございます。", "рийюү ва сантэн гозаймасү.", "Шалтгаан гурав бий."],
      ["確かに その 懸念は ございますが、対策は 可能です。", "ташика ни соно кэнэн ва гозаймасү га, тайсакү ва каноо дэсү.", "Мэдээж тийм санаа зоволт бий ч арга хэмжээ авах боломжтой."],
      ["厚生労働省の 調査に よると、外国人労働者は 年々 増えて いる。", "коосэй роодоошёо но чёоса ни ёрү то, гайкокүжин роодоша ва нэннэн фуэтэ ирү.", "Эрүүл мэнд, хөдөлмөрийн яамны судалгаагаар гадаад ажилчид жил ирэх тусам нэмэгдэж байна."],
    ],
    [
      ["反駁 is…", "反駁 бол…", ["a rebuttal", "an opening speech", "a question", "a vote"], 0],
      ["Before rebutting, it's effective to…", "Няцаахаасаа өмнө…", ["acknowledge the other side's point", "raise your voice", "change the topic", "insult the opponent"], 0],
      ["〜の 調査に よると is used to…", "〜の 調査に よると нь… -д хэрэглэгддэг", ["cite a source", "ask a question", "apologise", "close the debate"], 0],
      ["Japanese audiences tend to value…", "Японы үзэгчид… -ыг үнэлэх хандлагатай", ["calmness", "shouting", "jokes only", "speed"], 0],
    ],
  ),
  L(
    "jc1-final-test",
    ["C1 final test", "C1 эцсийн шалгалт"],
    ["Twelve questions across the whole level.", "Бүх түвшнийг хамарсан арван хоёр асуулт."],
    20,
    [
      T(
        "Before you start",
        "Эхлэхийн өмнө",
        "This test covers academic style, N1 grammar, business and politics, history, classical texts, idioms, dialects and translation. Aim for 9 out of 12 or more. Review any module where you miss a question.",
        "Энэ шалгалт эрдэм шинжилгээний хэв, N1 дүрэм, бизнес ба улс төр, түүх, сонгодог бичвэр, хэлц, аялга, орчуулгыг хамарна. 12-оос 9 буюу түүнээс дээш оноо авахыг зорь. Алдсан асуултынхаа модулийг давт.",
      ),
    ],
    [
      ["総まとめ", "соо матомэ", "overall review", "ерөнхий давтлага"],
      ["合格", "гоокакү", "pass", "тэнцэх"],
      ["実力", "жицүрёкү", "real ability", "бодит чадвар"],
      ["弱点", "жякүтэн", "weak point", "сул тал"],
      ["復習", "фүкүшюү", "review", "давтлага"],
      ["達成", "тассэй", "achievement", "амжилт"],
    ],
    [
      ["弱点を 復習してから、もう 一度 挑戦しよう。", "жякүтэн о фүкүшюү шитэ кара, моо ичидо чёосэн шёо.", "Сул талаа давтаад дахин оролдъё."],
      ["C1 合格を 目指して 頑張って きた。", "шии ван гоокакү о мэзашитэ ганбаттэ кита.", "C1-д тэнцэхийг зорин хичээсээр ирсэн."],
      ["この 試験で 実力を 確かめよう。", "коно шикэн дэ жицүрёкү о ташикамэёо.", "Энэ шалгалтаар бодит чадвараа шалгая."],
    ],
    [
      ["Academic である style avoids…", "Эрдэм шинжилгээний である хэв… -аас зайлсхийдэг", ["です/ます and emotional words", "kanji", "data", "conclusions"], 0],
      ["“Even a professional makes mistakes.”", "«Мэргэжилтэн ч гэсэн алддаг.»", ["プロと いえども ミスは する", "プロならでは ミスを する", "プロを 限りに ミスする", "プロべく ミスを する"], 0],
      ["根回し means…", "根回し гэдэг нь…", ["prior consultation before a meeting", "cutting roots", "a contract", "a bonus"], 0],
      ["第9条 of the constitution concerns…", "Үндсэн хуулийн 第9条…", ["renouncing war", "the emperor", "elections", "education"], 0],
      ["ノモンハン事件 is the Japanese name for…", "ノモンハン事件 бол… -ын япон нэр", ["the battle of Khalkhin Gol", "the Meiji Restoration", "Pearl Harbor", "the Genpei War"], 0],
      ["Japanese internees in Mongolia helped build…", "Монгол дахь японы олзлогдогсод… барихад тусалсан", ["buildings in Ulaanbaatar", "the Great Wall", "Tokyo Tower", "the Trans-Siberian Railway"], 0],
      ["春は あけぼの opens…", "春は あけぼの нь… -ын эхлэл", ["枕草子", "方丈記", "平家物語", "奥の細道"], 0],
      ["諸行無常 means…", "諸行無常 гэдэг нь…", ["all things are impermanent", "all is well", "the bell is loud", "spring is short"], 0],
      ["本末転倒 means…", "本末転倒 гэдэг нь…", ["getting priorities backwards", "trial and error", "unprecedented", "divided opinions"], 0],
      ["Kansai 分からへん is standard…", "Кансайн 分からへん нь стандарт…", ["分からない", "分かった", "分かる", "分かります"], 0],
      ["馬頭琴 is…", "馬頭琴 бол…", ["the morin khuur", "a horse saddle", "a drum", "a ger"], 0],
      ["〜かねない expresses…", "〜かねない нь… -ыг илэрхийлдэг", ["risk of a bad result", "certainty of success", "a request", "a past habit"], 0],
    ],
  ),
  L(
    "jc1-next-steps-c2",
    ["Next steps: JLPT N1 and C2", "Дараагийн алхам: JLPT N1 ба C2"],
    ["From advanced to mastery.", "Ахисан шатнаас төгс эзэмшил рүү."],
    12,
    [
      T(
        "JLPT N1",
        "JLPT N1",
        "N1 expects about 2,000 kanji and 10,000 words, and the ability to read editorials and critiques and follow lectures and news. Under Japan's points-based system for highly skilled professionals, N1 earns 15 points, and it helps with jobs in translation, interpreting, tourism and Japanese companies in Mongolia.\n\nStudy habits for N1: read a 新聞 article daily, listen to NHK news, keep a 単語帳 of yojijukugo, and time yourself on long readings.",
        "N1 нь 2,000 орчим ханз, 10,000 үг, редакцийн нийтлэл, шүүмж уншиж, лекц, мэдээг ойлгох чадварыг шаарддаг. Японы өндөр ур чадвартай мэргэжилтний онооны системд N1 нь 15 оноо өгдөг бөгөөд орчуулга, аман орчуулга, аялал жуулчлал, Монгол дахь японы компанид ажилд ороход тусална.\n\nN1-ийн суралцах дадал: өдөр бүр 新聞 (сонин)-ы нэг нийтлэл унш, NHK мэдээ сонс, дөрвөн ханзат хэлцийн 単語帳 (үгсийн дэвтэр) хөтөл, урт уншлагыг цаг хэмжин уншаарай.",
      ),
      T(
        "In C2",
        "C2-т",
        "In C2 you will study the history of the Japanese script, classical grammar in depth, waka and Bashō, modern literature in the original, philosophy and aesthetics, rhetoric and media writing, keigo mastery, specialist Japanese, and literary translation.",
        "C2-т япон бичгийн түүх, сонгодог дүрмийг гүнзгий, вака ба Башёо, орчин үеийн уран зохиолыг эхээр нь, гүн ухаан ба гоо зүй, уран илтгэх ба хэвлэлийн бичвэр, хүндэтгэлийн хэлийг төгс эзэмших, мэргэжлийн япон хэл, уран зохиолын орчуулгыг судална.",
      ),
      N("お疲れさまでした！ C1 means you can work, study and argue in Japanese at a professional level.", "お疲れさまでした！ C1 гэдэг нь та япон хэлээр мэргэжлийн түвшинд ажиллаж, суралцаж, маргаж чадна гэсэн үг."),
    ],
    [
      ["上級者", "жёокюүша", "advanced learner", "ахисан түвшний суралцагч"],
      ["単語帳", "тангочёо", "vocabulary notebook", "үгсийн дэвтэр"],
      ["評論", "хёорон", "critique, review essay", "шүүмж"],
      ["講義", "коого", "lecture", "лекц"],
      ["高度人材", "коодо жинзай", "highly skilled professional", "өндөр ур чадвартай мэргэжилтэн"],
      ["習熟", "шюүжюкү", "mastery, proficiency", "эзэмшил"],
    ],
    [
      ["毎日 新聞の 社説を 一つ 読む。", "майничи шинбүн но шясэцү о хитоцү ёмү.", "Өдөр бүр сонины нэг редакцийн нийтлэл уншина."],
      ["N1に 合格すれば、仕事の 選択肢が 広がる。", "эну ван ни гоокакү сүрэба, шигото но сэнтакүши га хирогарү.", "N1-д тэнцвэл ажлын сонголт өргөжинө."],
      ["次は C2を 目指そう。", "цүги ва шии цү о мэзасоо.", "Дараа нь C2-ыг зорьё."],
    ],
    [
      ["N1 requires about…", "N1 нь ойролцоогоор… шаарддаг", ["2,000 kanji", "300 kanji", "5,000 kanji", "no kanji"], 0],
      ["評論 is…", "評論 бол…", ["a critique", "a novel", "a poem", "a lecture"], 0],
      ["A good daily N1 habit is…", "N1-ийн сайн өдөр тутмын дадал…", ["reading one newspaper article", "watching only cartoons", "learning romaji", "skipping kanji"], 0],
      ["C2 includes…", "C2-т… багтана", ["literary translation and modern literature in the original", "hiragana basics", "numbers 1–10", "self-introductions"], 0],
    ],
  ),
];

export const japaneseC1Part5: Module[] = [
  mod(9, "translation", bi("Japanese–Mongolian translation", "Япон-монгол орчуулга"), bi("Principles, keigo and tone, culture-bound words, business documents and interpreting.", "Зарчим, хүндэтгэлийн хэл ба өнгө аяс, соёлын онцлогтой үгс, бизнесийн баримт, аман орчуулга."), m9),
  mod(10, "review-and-assessment", bi("Review and assessment", "Давтлага ба үнэлгээ"), bi("A grammar map, a long editorial, a seminar debate, the final test and next steps to JLPT N1 and C2.", "Дүрмийн зураглал, урт нийтлэл, семинарын мэтгэлцээн, эцсийн шалгалт, JLPT N1 ба C2 руу хийх алхам."), m10),
];
