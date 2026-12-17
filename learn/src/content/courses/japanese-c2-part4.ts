import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * Japanese — Mastery C2, modules 7–8, for Mongolian speakers. To be checked by a Japanese teacher.
 */

/* ───────────── Module 7: Keigo mastery ───────────── */

const m7 = [
  L(
    "jc2-keigo-five-types",
    ["The five types of keigo", "Хүндэтгэлийн хэлний таван төрөл"],
    ["The 2007 official guideline, beyond the usual three.", "2007 оны албан ёсны удирдамж — ердийн гурваас цааш."],
    17,
    [
      T(
        "From three to five",
        "Гурваас тав руу",
        "School grammar teaches three kinds of keigo: 尊敬語, 謙譲語 and 丁寧語. In 2007 the 文化審議会 (Council for Cultural Affairs) published 敬語の指針, which splits them into five:\n\n• 尊敬語 — raises the person who acts: いらっしゃる, おっしゃる, ご覧になる.\n• 謙譲語I — lowers yourself towards someone you respect: 伺う, 申し上げる, お届けする. There must be a person you are showing respect to.\n• 謙譲語II (丁重語) — speaks politely to the listener about your own action, with no one to raise: 参る, 申す, いたす, おる. 「明日から 出張に 参ります」 raises nobody — it is courtesy to the listener.\n• 丁寧語 — です and ます.\n• 美化語 — beautifies the word itself: お酒, お茶, ご飯.\n\nThe test: 「先生の ところに 伺います」 is 謙譲語I (the teacher is raised). 「電車が 参ります」 on a station platform is 謙譲語II — the train is not lowering itself before anyone.",
        "Сургуулийн дүрэм хүндэтгэлийн хэлний гурван төрлийг заадаг: 尊敬語, 謙譲語, 丁寧語. 2007 онд 文化審議会 (Соёлын асуудлын зөвлөл) 敬語の指針-г нийтэлж, тэдгээрийг тав болгон хуваасан:\n\n• 尊敬語 — үйлдэгчийг өргөмжилнө: いらっしゃる, おっしゃる, ご覧になる.\n• 謙譲語I — хүндэлдэг хүнийхээ өмнө өөрийгөө даруу болгоно: 伺う, 申し上げる, お届けする. Хүндэтгэл үзүүлэх хүн заавал байх ёстой.\n• 謙譲語II (丁重語) — хэнийг ч өргөмжлөхгүйгээр өөрийн үйлдлийн тухай сонсогчид эелдгээр хэлнэ: 参る, 申す, いたす, おる. 「明日から 出張に 参ります」 хэнийг ч өргөмжлөхгүй — сонсогчид үзүүлж буй эелдэг байдал.\n• 丁寧語 — です ба ます.\n• 美化語 — үгийг өөрийг нь гоёсгоно: お酒, お茶, ご飯.\n\nШалгах арга: 「先生の ところに 伺います」 бол 謙譲語I (багшийг өргөмжилж байна). Буудлын тавцан дээрх 「電車が 参ります」 бол 謙譲語II — галт тэрэг хэний ч өмнө даруу болж байгаа юм биш.",
      ),
    ],
    [
      ["敬語の指針", "кэйго но шишин", "Guidelines on Keigo (2007)", "Хүндэтгэлийн хэлний удирдамж"],
      ["謙譲語", "кэнжёого", "humble language", "даруу хэл"],
      ["丁重語", "тэйчёого", "courteous language (humble II)", "эелдэг хэл (даруу II)"],
      ["美化語", "бикаго", "beautifying language", "гоёсгох хэл"],
      ["立てる", "татэрү", "to raise, to show respect to", "өргөмжлөх"],
      ["聞き手", "кикитэ", "listener", "сонсогч"],
    ],
    [
      ["明日 御社に 伺います。", "ашита онша ни үкагаимасү.", "Маргааш танай компанид очно (даруу I)."],
      ["週末は 実家に 参ります。", "шюүмацү ва жикка ни маиримасү.", "Амралтын өдөр төрсөн гэртээ очно (даруу II)."],
      ["まもなく 一番線に 電車が 参ります。", "мамонакү ичибансэн ни дэнша га маиримасү.", "Удахгүй нэгдүгээр замд галт тэрэг ирнэ."],
    ],
    [
      ["The 2007 guideline divides keigo into…", "2007 оны удирдамж хүндэтгэлийн хэлийг… хуваадаг", ["five types", "three types", "two types", "seven types"], 0],
      ["「電車が 参ります」 is an example of…", "「電車が 参ります」 бол… -ын жишээ", ["謙譲語II (丁重語)", "尊敬語", "美化語", "謙譲語I"], 0],
      ["謙譲語I always needs…", "謙譲語I-д заавал… хэрэгтэй", ["a person being shown respect", "a train", "the word お", "a past tense"], 0],
      ["お茶 and ご飯 are…", "お茶 ба ご飯 бол…", ["美化語", "尊敬語", "丁重語", "dialect"], 0],
    ],
  ),
  L(
    "jc2-keigo-errors",
    ["Double keigo and baito keigo", "Давхар хүндэтгэл ба «байто кэйго»"],
    ["Mistakes that even native speakers make.", "Япон хүмүүс ч гаргадаг алдаа."],
    16,
    [
      T(
        "Too much respect",
        "Хэт их хүндэтгэл",
        "二重敬語 (double keigo) stacks two forms of the same type on one word:\n• おっしゃられる — おっしゃる is already 尊敬語; adding 〜られる doubles it. Say おっしゃる.\n• お見えに なられる → お見えに なる.\n• お伺いする is technically double (伺う + お〜する) but is now accepted as a fixed expression — the 2007 guideline says customs like this can be allowed.\n\n〜させていただく is correct when you do something with the listener's permission and benefit from it (「発表させていただきます」 at a conference you were invited to). Overused, it sounds stiff and evasive: 「結婚させていただきました」 is a well-known example of excess.",
        "二重敬語 (давхар хүндэтгэл) нэг үгэнд ижил төрлийн хоёр хэлбэрийг давхарлана:\n• おっしゃられる — おっしゃる аль хэдийн 尊敬語; 〜られる нэмбэл давхардана. おっしゃる гэж хэлнэ.\n• お見えに なられる → お見えに なる.\n• お伺いする нь онолын хувьд давхар (伺う + お〜する) боловч одоо тогтсон хэллэг болж хүлээн зөвшөөрөгдсөн — 2007 оны удирдамж ийм заншлыг зөвшөөрч болно гэж хэлдэг.\n\n〜させていただく нь сонсогчийн зөвшөөрлөөр, түүний ачаар ямар нэг зүйл хийхэд зөв (урьсан хурал дээр 「発表させていただきます」). Хэт их хэрэглэвэл хөшүүн, мултрах гэсэн мэт сонсогдоно: 「結婚させていただきました」 хэтрүүлгийн алдартай жишээ.",
      ),
      T(
        "Baito keigo",
        "Байто кэйго",
        "バイト敬語 (or コンビニ敬語) is the shop-counter Japanese that style guides criticise:\n• 「こちら コーヒーに なります」 → 「こちら コーヒーで ございます」. (〜に なる means “becomes”.)\n• 「よろしかったでしょうか」 → 「よろしいでしょうか」 — the past tense is illogical for a present question.\n• 「1000円からお預かりします」 → 「1000円 お預かりします」.\n• 「〜のほう」 used for everything: 「お箸のほう お付けしますか」 → 「お箸を お付けしますか」.\n\nKnow these so you can avoid them in formal writing — and recognise them without judging the shop clerk.",
        "バイト敬語 (эсвэл コンビニ敬語) бол хэлний зөвлөмжүүд шүүмжилдэг дэлгүүрийн лангууны япон хэл:\n• 「こちら コーヒーに なります」 → 「こちら コーヒーで ございます」. (〜に なる нь «болно» гэсэн утгатай.)\n• 「よろしかったでしょうか」 → 「よろしいでしょうか」 — одоо цагийн асуултад өнгөрсөн цаг логикгүй.\n• 「1000円からお預かりします」 → 「1000円 お預かりします」.\n• Бүх зүйлд 「〜のほう」: 「お箸のほう お付けしますか」 → 「お箸を お付けしますか」.\n\nАлбан бичигт эдгээрээс зайлсхийхийн тулд мэдэж ав — гэхдээ дэлгүүрийн ажилтныг шүүмжлэлгүйгээр таньж сур.",
      ),
    ],
    [
      ["二重敬語", "нижюү кэйго", "double keigo", "давхар хүндэтгэл"],
      ["過剰", "кажёо", "excessive", "хэтэрхий"],
      ["慣用", "каньёо", "established usage", "тогтсон хэрэглээ"],
      ["誤用", "гоёо", "misuse", "буруу хэрэглээ"],
      ["許容", "кёёо", "acceptance, tolerance", "зөвшөөрөх"],
      ["言い回し", "иимаваши", "turn of phrase", "хэллэг"],
    ],
    [
      ["社長が そう おっしゃいました。", "шячёо га соо ошшяимашита.", "Захирал тэгж хэлсэн."],
      ["こちらが ご注文の コーヒーで ございます。", "кочира га гочюүмон но коохии дэ гозаимасү.", "Энэ бол таны захиалсан кофе."],
      ["本日 発表させて いただきます 田中です。", "хонжицү хаппёо сасэтэ итадакимасү танака дэсү.", "Өнөөдөр илтгэл тавих Танака байна."],
    ],
    [
      ["The correct form of おっしゃられる is…", "おっしゃられる-гийн зөв хэлбэр…", ["おっしゃる", "おっしゃられます", "言われられる", "申される"], 0],
      ["「よろしかったでしょうか」 is criticised because…", "「よろしかったでしょうか」-г шүүмжилдэг шалтгаан…", ["it uses past tense for a present question", "it is too short", "it is dialect", "it is rude slang"], 0],
      ["お伺いする is…", "お伺いする бол…", ["double keigo but accepted by custom", "always wrong", "尊敬語", "casual speech"], 0],
      ["〜させていただく fits best when…", "〜させていただく хамгийн тохирох үе…", ["you act with the listener's permission", "you describe the weather", "you talk to a child", "you give an order"], 0],
    ],
  ),
  L(
    "jc2-formal-letters",
    ["Formal letters and seasonal greetings", "Албан захидал ба улирлын мэндчилгээ"],
    ["拝啓, 敬具 and the language of the seasons.", "拝啓, 敬具 ба улирлын хэл."],
    17,
    [
      T(
        "The frame of a letter",
        "Захидлын бүтэц",
        "A formal Japanese letter (手紙 or ビジネス文書) has fixed pairs of opening and closing words (頭語 and 結語):\n• 拝啓 … 敬具 — the standard pair.\n• 謹啓 … 謹白 (or 敬白) — more formal.\n• 前略 … 草々 — “skipping the preliminaries”, for short notes; not for superiors.\n• 拝復 … 敬具 — replying to a letter.\n\nAfter 拝啓 comes a 時候の挨拶 (seasonal greeting), then wishes for the reader's health or prosperity: 「貴社 ますます ご清栄の こととお慶び申し上げます」. The ending often has 末筆ながら (“last but not least”) and wishes for health.",
        "Японы албан захидалд (手紙 эсвэл ビジネス文書) эхлэх ба төгсөх тогтсон хос үг (頭語 ба 結語) байдаг:\n• 拝啓 … 敬具 — стандарт хос.\n• 謹啓 … 謹白 (эсвэл 敬白) — илүү албан.\n• 前略 … 草々 — «оршлыг алгасаж», богино тэмдэглэлд; дээд албан тушаалтанд биш.\n• 拝復 … 敬具 — захидалд хариулахад.\n\n拝啓-ийн дараа 時候の挨拶 (улирлын мэндчилгээ), дараа нь уншигчийн эрүүл мэнд, хөгжил цэцэглэлтийг ерөөнө: 「貴社 ますます ご清栄の こととお慶び申し上げます」. Төгсгөлд ихэвчлэн 末筆ながら («эцэст нь хэлэхэд») гэж эрүүл мэндийг ерөөнө.",
      ),
      T(
        "Seasonal greetings",
        "Улирлын мэндчилгээ",
        "In business letters a short 〜の候 form is common:\n• January: 新春の候 / 厳寒の候\n• April: 陽春の候\n• August: 残暑の候 (summer heat “remaining” after the calendar autumn begins)\n• November: 晩秋の候\n• December: 師走の候 (師走 — the old name for the twelfth month)\n\nIn personal letters a softer phrase is used: 「桜の 便りが 聞かれる 頃と なりました」 (“the season when we hear news of the cherry blossoms has come”).",
        "Бизнесийн захидалд 〜の候 гэсэн богино хэлбэр түгээмэл:\n• 1-р сар: 新春の候 / 厳寒の候\n• 4-р сар: 陽春の候\n• 8-р сар: 残暑の候 (хуанлийн намар эхэлсний дараа «үлдсэн» зуны халуун)\n• 11-р сар: 晩秋の候\n• 12-р сар: 師走の候 (師走 — арван хоёрдугаар сарын хуучин нэр)\n\nХувийн захидалд зөөлөн хэллэг хэрэглэнэ: 「桜の 便りが 聞かれる 頃と なりました」 («интоорын цэцгийн мэдээ сонсогдох цаг ирлээ»).",
      ),
    ],
    [
      ["拝啓", "хайкэй", "Dear… (formal opening)", "Эрхэм… (албан эхлэл)"],
      ["敬具", "кэйгү", "Sincerely (formal closing)", "Хүндэтгэсэн (албан төгсгөл)"],
      ["頭語", "тоого", "opening word of a letter", "захидлын эхлэх үг"],
      ["時候の挨拶", "жикоо но айсацү", "seasonal greeting", "улирлын мэндчилгээ"],
      ["師走", "шивасү", "December (old name)", "арван хоёрдугаар сар (хуучин нэр)"],
      ["末筆ながら", "маппицү нагара", "last but not least (in letters)", "эцэст нь хэлэхэд"],
    ],
    [
      ["拝啓 師走の候、貴社 ますます ご清栄の こととお慶び申し上げます。", "хайкэй шивасү но коо, киша масүмасү госэйэй но кото то оёрокоби моошиагэмасү.", "Эрхэм хүндэт… Арван хоёрдугаар сарын энэ үед танай компани улам цэцэглэн хөгжиж байгаад баяр хүргэе."],
      ["末筆ながら、皆様の ご健康を お祈り申し上げます。", "маппицү нагара, минасама но гокэнкоо о оинори мооши агэмасү.", "Эцэст нь хэлэхэд, та бүхний эрүүл энхийг хүсэн ерөөе."],
      ["前略 取り急ぎ ご連絡まで。草々", "зэнрякү ториисоги горэнраку мадэ. соосоо", "Оршлыг алгасаж, яаралтай мэдэгдэв."],
    ],
    [
      ["拝啓 is closed with…", "拝啓-г… -аар хаадаг", ["敬具", "草々", "謹白", "前略"], 0],
      ["前略 is NOT suitable for…", "前略 нь… -д тохирохгүй", ["letters to superiors", "short notes", "friends", "quick replies"], 0],
      ["師走 is the old name of…", "師走 бол… -ын хуучин нэр", ["December", "April", "August", "January"], 0],
      ["残暑の候 is used in…", "残暑の候-г… хэрэглэдэг", ["late summer (August)", "January", "April", "November"], 0],
    ],
  ),
  L(
    "jc2-ceremonial-language",
    ["Weddings, funerals and taboo words", "Хурим, оршуулга ба цээрлэх үгс"],
    ["忌み言葉 and the words for life's big moments.", "忌み言葉 ба амьдралын чухал үеийн үгс."],
    16,
    [
      T(
        "Imikotoba",
        "Цээрлэх үгс",
        "At ceremonies Japanese avoid 忌み言葉 (taboo words) whose meaning suggests bad luck:\n• At weddings: 切れる, 別れる, 離れる, 終わる, 戻る, 割れる. The end of a wedding speech is not 「終わり」 but 「お開き」 (“opening up”). A cake is “入刀” (put a knife in), not cut.\n• 重ね言葉 (repeated words) like 重ね重ね, 度々, ますます suggest repetition — good for business letters, but avoided at weddings (remarriage) and funerals (repeated misfortune).\n• At funerals: avoid 重ね重ね, 再び, 続いて, and direct words for death like 死ぬ; say 亡くなる, ご逝去.\n\nCondolence phrases: 「この度は ご愁傷様でございます」, 「心より お悔やみ申し上げます」. 「ご冥福を お祈りします」 is common, but some Buddhist schools (e.g. 浄土真宗) avoid 冥福, so お悔やみ is safer when you do not know the family's tradition.",
        "Ёслолын үеэр японууд утга нь муу ёр бэлгэдсэн 忌み言葉 (цээрлэх үг)-ээс зайлсхийдэг:\n• Хуриманд: 切れる, 別れる, 離れる, 終わる, 戻る, 割れる. Хуримын илтгэлийн төгсгөлийг 「終わり」 биш 「お開き」 («нээх») гэнэ. Бялууг «入刀» (хутга оруулах) гэдэг, огтлох биш.\n• 重ね言葉 (давтсан үг) 重ね重ね, 度々, ますます нь давталтыг илтгэнэ — бизнесийн захидалд сайн, харин хурим (дахин гэрлэх), оршуулга (гай гамшиг давтагдах)-д зайлсхийдэг.\n• Оршуулгад: 重ね重ね, 再び, 続いて, үхлийг шууд илэрхийлэх 死ぬ гэх мэтээс зайлсхийж, 亡くなる, ご逝去 гэнэ.\n\nЭмгэнэлийн хэллэг: 「この度は ご愁傷様でございます」, 「心より お悔やみ申し上げます」. 「ご冥福を お祈りします」 түгээмэл боловч зарим буддын урсгал (жишээ нь 浄土真宗) 冥福-ээс зайлсхийдэг тул гэр бүлийн уламжлалыг мэдэхгүй бол お悔やみ илүү найдвартай.",
      ),
      N("Mongolian has similar customs: at a wedding or Tsagaan Sar people avoid words of loss and breaking. Comparing such taboos is a good topic for a C2 essay.", "Монголд ч ижил заншил бий: хурим, Цагаан сараар алдах, хугарах утгатай үгээс зайлсхийдэг. Ийм цээрийг харьцуулах нь C2 эссэний сайн сэдэв."),
    ],
    [
      ["忌み言葉", "имикотоба", "taboo words", "цээрлэх үг"],
      ["重ね言葉", "касанэкотоба", "repeated words", "давтсан үг"],
      ["お開き", "охираки", "closing (of a party)", "(найр) өндөрлөх"],
      ["ご愁傷様", "гошюүшёосама", "my condolences", "эмгэнэл илэрхийлье"],
      ["お悔やみ", "окуями", "condolence", "эмгэнэл"],
      ["逝去", "сэйкё", "passing away (respectful)", "таалал төгсөх"],
    ],
    [
      ["これにて お開きと させて いただきます。", "корэ ни тэ охираки то сасэтэ итадакимасү.", "Ингээд найраа өндөрлүүлье."],
      ["この度は ご愁傷様でございます。", "коно таби ва гошюүшёосама дэ гозаимасү.", "Эмгэнэл илэрхийлье."],
      ["心より お悔やみ申し上げます。", "кокоро ёри окуями мооши агэмасү.", "Чин сэтгэлээсээ эмгэнэл илэрхийлье."],
    ],
    [
      ["At a wedding the end of a speech is called…", "Хуримын илтгэлийн төгсгөлийг… гэдэг", ["お開き", "終わり", "別れ", "切れ目"], 0],
      ["重ね重ね is avoided at funerals because it suggests…", "重ね重ね-г оршуулгад цээрлэх шалтгаан…", ["repeated misfortune", "joy", "money", "speed"], 0],
      ["The respectful word for someone's death is…", "Хэн нэгний нас барсныг хүндэтгэн…", ["ご逝去", "死ぬ", "終わる", "切れる"], 0],
      ["When unsure of a family's Buddhist school, a safer phrase is…", "Гэр бүлийн буддын урсгалыг мэдэхгүй бол илүү найдвартай нь…", ["お悔やみ申し上げます", "ご冥福をお祈りします", "おめでとうございます", "お疲れ様です"], 0],
    ],
  ),
  L(
    "jc2-uchi-soto-keigo",
    ["Uchi, soto and the politics of keigo", "Учи, сото ба хүндэтгэлийн хэлний «улс төр»"],
    ["Whose side you speak from changes everything.", "Хэний талаас ярихаас бүх зүйл шалтгаална."],
    16,
    [
      T(
        "Relative keigo",
        "Харьцангуй хүндэтгэл",
        "Japanese keigo is 相対敬語 (relative keigo): the form depends on who is inside your group (内, uchi) and who is outside (外, soto). To a customer you lower your own boss: 「部長の 山田は ただいま 席を 外して おります」 — no さん, and 謙譲語 for your own boss. Korean traditionally uses 絶対敬語 (absolute keigo), raising elders even to outsiders.\n\nCompany names: 弊社 / 当社 (our company), 御社 (your company, spoken), 貴社 (your company, written).\n\nKeigo also creates distance. Switching from です/ます to タメ口 (casual speech) signals closeness; switching back to keigo in an argument can be cold. 敬遠 (literally “respect and keep away”) means to keep someone at a polite distance.",
        "Японы хүндэтгэлийн хэл бол 相対敬語 (харьцангуй хүндэтгэл): хэлбэр нь хэн танай бүлгийн дотор (内, учи), хэн гадна (外, сото) байгаагаас хамаарна. Үйлчлүүлэгчтэй ярихдаа өөрийн даргаа даруу болгоно: 「部長の 山田は ただいま 席を 外して おります」 — さん-гүй, өөрийн даргад 謙譲語. Солонгос хэл уламжлалт ёсоор 絶対敬語 (үнэмлэхүй хүндэтгэл) хэрэглэдэг тул ахмадыг гадны хүний өмнө ч өргөмжилнө.\n\nКомпанийн нэр: 弊社 / 当社 (манай компани), 御社 (танай компани, ярианд), 貴社 (танай компани, бичигт).\n\nХүндэтгэлийн хэл зай ч үүсгэдэг. です/ます-аас タメ口 (энгийн яриа) руу шилжих нь ойр дотно болсныг илтгэнэ; маргааны үеэр хүндэтгэлийн хэл рүү буцах нь хүйтэн сонсогдож болно. 敬遠 (шууд утга нь «хүндэтгээд хол байлгах») нь хэн нэгнийг эелдгээр хол байлгахыг хэлнэ.",
      ),
    ],
    [
      ["相対敬語", "соотай кэйго", "relative keigo", "харьцангуй хүндэтгэл"],
      ["弊社", "хэйша", "our company (humble)", "манай компани (даруу)"],
      ["御社", "онша", "your company (spoken)", "танай компани (ярианд)"],
      ["貴社", "киша", "your company (written)", "танай компани (бичигт)"],
      ["タメ口", "тамэгүчи", "casual speech", "энгийн яриа"],
      ["敬遠", "кэйэн", "keeping at a polite distance", "эелдгээр хол байлгах"],
    ],
    [
      ["部長の 山田は ただいま 席を 外して おります。", "бүчёо но ямада ва тадаима сэки о хазүшитэ оримасү.", "Манай хэлтсийн дарга Ямада яг одоо суудалдаа байхгүй байна."],
      ["弊社の 製品に ついて ご説明いたします。", "хэйша но сэйхин ни цүитэ госэцүмэй иташимасү.", "Манай компанийн бүтээгдэхүүний талаар тайлбарлая."],
      ["貴社の ますますの ご発展を お祈り申し上げます。", "киша но масүмасү но гохаттэн о оинори мооши агэмасү.", "Танай компани улам хөгжихийг ерөөе."],
    ],
    [
      ["To a customer, you refer to your own boss Yamada as…", "Үйлчлүүлэгчид өөрийн дарга Ямадаг… гэж хэлнэ", ["山田 (no さん)", "山田さん", "山田様", "山田先生"], 0],
      ["In a written application you call the company…", "Бичгээр өргөдөл гаргахдаа компанийг… гэнэ", ["貴社", "御社", "弊社", "当社"], 0],
      ["Japanese keigo is called relative because…", "Японы хүндэтгэлийн хэлийг харьцангуй гэдэг нь…", ["it depends on in-group and out-group", "it changes with the weather", "only relatives use it", "it is optional"], 0],
      ["敬遠 means…", "敬遠 гэдэг нь…", ["keeping someone at a polite distance", "deep friendship", "a long journey", "a holiday"], 0],
    ],
  ),
];

/* ───────────── Module 8: Specialist Japanese ───────────── */

const m8 = [
  L(
    "jc2-legal-japanese",
    ["Legal Japanese", "Хуулийн япон хэл"],
    ["及び, 並びに, 若しくは and words with a legal meaning.", "及び, 並びに, 若しくは ба хуулийн утгатай үгс."],
    18,
    [
      T(
        "Connecting words in law",
        "Хууль дахь холбох үгс",
        "Japanese statutes use strict rules for “and” and “or”:\n• 及び joins items at the smallest level; 並びに joins larger groups: 「A及びB並びにC」 = (A and B) and C.\n• 又は joins at the largest level; 若しくは joins smaller items inside: 「A若しくはB又はC」 = (A or B) or C.\n\nOther key distinctions:\n• 場合 marks a condition, とき a narrower condition inside it, 時 a point in time.\n• 推定する (presume — can be disproved by evidence) vs みなす (deem — treated as true, cannot be disproved).\n• 善意 / 悪意 in civil law do not mean good/bad will: 善意 = not knowing a fact, 悪意 = knowing it. 「善意の 第三者」 is a third party who did not know.",
        "Японы хуульд «ба», «эсвэл»-ийн хатуу дүрэм бий:\n• 及び хамгийн жижиг түвшний зүйлсийг холбоно; 並びに том бүлгүүдийг холбоно: 「A及びB並びにC」 = (A ба B) ба C.\n• 又は хамгийн том түвшинд холбоно; 若しくは дотор нь жижиг зүйлсийг холбоно: 「A若しくはB又はC」 = (A эсвэл B) эсвэл C.\n\nБусад гол ялгаа:\n• 場合 нөхцөл, とき түүний доторх илүү нарийн нөхцөл, 時 цаг хугацааны цэг.\n• 推定する (таамаглах — нотлох баримтаар үгүйсгэж болно) ба みなす (тооцох — үнэн гэж үзнэ, үгүйсгэж болохгүй).\n• Иргэний хуульд 善意 / 悪意 нь сайн/муу санаа гэсэн утгатай биш: 善意 = баримтыг мэдээгүй, 悪意 = мэдэж байсан. 「善意の 第三者」 бол мэдээгүй гуравдагч этгээд.",
      ),
      N("Mongolian law also has precise terms: compare みなす with «тооцно» and 推定する with «гэж үзнэ» in Mongolian statutes.", "Монгол хуульд ч нарийн нэр томьёо бий: みなす-г «тооцно», 推定する-г «гэж үзнэ»-тэй харьцуулаарай."),
    ],
    [
      ["及び", "оёби", "and (small level)", "ба (жижиг түвшин)"],
      ["並びに", "нарабини", "and (larger level)", "мөн (том түвшин)"],
      ["若しくは", "мошикүва", "or (smaller level)", "эсвэл (жижиг түвшин)"],
      ["みなす", "минасү", "to deem", "тооцох"],
      ["推定する", "суйтэй сүрү", "to presume", "таамаглах"],
      ["善意の第三者", "зэнъи но дайсанша", "third party without knowledge", "мэдээгүй гуравдагч этгээд"],
    ],
    [
      ["未成年者が 婚姻を した ときは、成年に 達した ものと みなす。", "мисэйнэнша га кон-ин о шита токи ва, сэйнэн ни таши та моно то минасү.", "(Хуучин дүрэм) Насанд хүрээгүй хүн гэрлэсэн бол насанд хүрсэнд тооцно."],
      ["この 契約は 日本法 及び 国際条約に 従う。", "коно кэйяку ва нихонхоо оёби кокүсай жёояку ни шитагаү.", "Энэ гэрээ Японы хууль ба олон улсын гэрээг дагана."],
      ["善意の 第三者には 対抗できない。", "зэнъи но дайсанша ни ва тайкоо дэкинай.", "Мэдээгүй гуравдагч этгээдийн эсрэг үүнийг эсэргүүцэх боломжгүй."],
    ],
    [
      ["In 「A若しくはB又はC」, the outer “or” is…", "「A若しくはB又はC」-д гадна талын «эсвэл» нь…", ["又は", "若しくは", "及び", "並びに"], 0],
      ["善意 in civil law means…", "Иргэний хуульд 善意 гэдэг нь…", ["not knowing a fact", "being kind", "doing charity", "being honest"], 0],
      ["みなす differs from 推定する because…", "みなす нь 推定する-ээс ялгаатай нь…", ["it cannot be disproved", "it is informal", "it is about time", "it means to guess"], 0],
      ["及び joins items at…", "及び нь… түвшинд холбоно", ["the smallest level", "the largest level", "only numbers", "only verbs"], 0],
    ],
  ),
  L(
    "jc2-medical-japanese",
    ["Medical Japanese", "Анагаахын япон хэл"],
    ["At the clinic, the pharmacy and in an emergency.", "Эмнэлэг, эмийн сан ба яаралтай үед."],
    17,
    [
      T(
        "Describing symptoms",
        "Шинж тэмдэг тайлбарлах",
        "Japanese doctors expect onomatopoeia for pain:\n• ズキズキ — throbbing (headache, toothache)\n• ガンガン — pounding (bad headache)\n• キリキリ — sharp, piercing (stomach)\n• チクチク — prickling\n• ヒリヒリ — stinging, burning (skin, throat)\n• ムカムカ — nausea\n\nAt a clinic you fill in a 問診票 (medical questionnaire): 既往歴 (past illnesses), アレルギー, 服用中の薬 (medicine you are taking). The doctor does a 診察 (examination) and gives a 処方箋 (prescription) that you take to a 薬局. Ask about 副作用 (side effects) and 用法・用量 (how and how much to take).\n\nEmergency number for fire and ambulance: 119. Police: 110.",
        "Японы эмч нар өвдөлтийг дуу дуурайсан үгээр тайлбарлахыг хүлээдэг:\n• ズキズキ — лугшиж өвдөх (толгой, шүд)\n• ガンガン — хүчтэй лугших (толгой маш их өвдөх)\n• キリキリ — хатгаж өвдөх (гэдэс)\n• チクチク — шивэх\n• ヒリヒリ — хорсох, түлэх (арьс, хоолой)\n• ムカムカ — дотор муухайрах\n\nЭмнэлэгт 問診票 (асуумжийн хуудас) бөглөнө: 既往歴 (өмнөх өвчин), アレルギー, 服用中の薬 (ууж буй эм). Эмч 診察 (үзлэг) хийж, 処方箋 (жор) өгөх бөгөөд түүнийг 薬局-д аваачна. 副作用 (гаж нөлөө), 用法・用量 (хэрхэн, хэдийг уух)-ийг асуугаарай.\n\nГал түймэр, түргэн тусламжийн дугаар: 119. Цагдаа: 110.",
      ),
    ],
    [
      ["問診票", "моншинхёо", "medical questionnaire", "асуумжийн хуудас"],
      ["既往歴", "киоорэки", "medical history", "өмнөх өвчний түүх"],
      ["処方箋", "шохоосэн", "prescription", "жор"],
      ["副作用", "фүкүсаёо", "side effect", "гаж нөлөө"],
      ["用量", "ёорёо", "dosage", "тун"],
      ["救急車", "кюүкюүша", "ambulance", "түргэн тусламжийн машин"],
    ],
    [
      ["昨日から 頭が ズキズキ 痛みます。", "киноо кара атама га зүкизүки итамимасү.", "Өчигдрөөс хойш толгой лугшиж өвдөж байна."],
      ["この 薬に 副作用は ありますか。", "коно күсүри ни фүкүсаёо ва аримасү ка.", "Энэ эм гаж нөлөөтэй юу?"],
      ["すぐに 119番に 電話して 救急車を 呼んで ください。", "сүгү ни хякү жюүкюү бан ни дэнва шитэ кюүкюүша о ёндэ күдасай.", "Шууд 119 руу залгаж түргэн тусламж дуудна уу."],
    ],
    [
      ["Stinging skin or throat is…", "Арьс, хоолой хорсохыг… гэнэ", ["ヒリヒリ", "ズキズキ", "ムカムカ", "ガンガン"], 0],
      ["既往歴 means…", "既往歴 гэдэг нь…", ["medical history", "side effect", "dosage", "pharmacy"], 0],
      ["The ambulance number in Japan is…", "Японд түргэн тусламжийн дугаар…", ["119", "110", "112", "103"], 0],
      ["You take a 処方箋 to…", "処方箋-г… аваачна", ["a pharmacy", "a bank", "the police", "a school"], 0],
    ],
  ),
  L(
    "jc2-economic-japanese",
    ["Economic and financial Japanese", "Эдийн засаг, санхүүгийн япон хэл"],
    ["Reading the Nikkei, earnings reports and the yen.", "Никкэй, санхүүгийн тайлан, иенийг унших."],
    17,
    [
      T(
        "The language of the markets",
        "Зах зээлийн хэл",
        "Key terms in Japanese economic news:\n• 円高 / 円安 — strong yen / weak yen. A weak yen helps exporters and raises the cost of imports.\n• 日銀 (日本銀行) — the Bank of Japan; 金融緩和 = monetary easing, 利上げ = rate rise, 利下げ = rate cut.\n• 国内総生産 (GDP), 前年比 (compared with the previous year), 前期比 (compared with the previous quarter).\n• 決算 — financial results. Headlines use four-character compounds: 増収増益 (higher sales and profit), 減収減益 (lower sales and profit), 増収減益 (higher sales, lower profit).\n• 日経平均株価 — the Nikkei 225 stock average.\n\nNews style drops verbs: 「円安 進む」 = the yen weakens further.",
        "Японы эдийн засгийн мэдээний гол нэр томьёо:\n• 円高 / 円安 — иен чангарах / суларах. Иен суларвал экспортлогчдод ашигтай, импорт үнэтэй болно.\n• 日銀 (日本銀行) — Японы Төв банк; 金融緩和 = мөнгөний бодлогыг зөөлрүүлэх, 利上げ = хүү өсгөх, 利下げ = хүү бууруулах.\n• 国内総生産 (ДНБ), 前年比 (өмнөх онтой харьцуулахад), 前期比 (өмнөх улиралтай харьцуулахад).\n• 決算 — санхүүгийн үр дүн. Гарчигт дөрвөн ханзат нийлмэл үг хэрэглэнэ: 増収増益 (борлуулалт, ашиг өссөн), 減収減益 (хоёул буурсан), 増収減益 (борлуулалт өсч, ашиг буурсан).\n• 日経平均株価 — Никкэй 225 хувьцааны дундаж.\n\nМэдээний хэв үйл үгийг орхидог: 「円安 進む」 = иен улам суларч байна.",
      ),
      N("Japan is one of Mongolia's largest aid partners; the Japan–Mongolia Economic Partnership Agreement (EPA), Mongolia's first, came into force in 2016.", "Япон бол Монголын хамгийн том тусламжийн түнш орны нэг; Монголын анхны Эдийн засгийн түншлэлийн хэлэлцээр (EPA) Японтой байгуулагдаж, 2016 онд хүчин төгөлдөр болсон."),
    ],
    [
      ["円安", "энъясү", "weak yen", "иен суларах"],
      ["金融緩和", "кинъюү канва", "monetary easing", "мөнгөний бодлогыг зөөлрүүлэх"],
      ["前年比", "зэннэнхи", "year on year", "өмнөх онтой харьцуулахад"],
      ["決算", "кэссан", "financial results", "санхүүгийн үр дүн"],
      ["増収増益", "зоошюү зооэки", "higher sales and profit", "борлуулалт, ашиг өссөн"],
      ["株価", "кабүка", "share price", "хувьцааны үнэ"],
    ],
    [
      ["円安が 進み、輸入品の 価格が 上がった。", "энъясү га сүсүми, юнюүхин но какакү га агатта.", "Иен суларч, импортын барааны үнэ өссөн."],
      ["日銀は 利上げを 決めた。", "ничигин ва риагэ о кимэта.", "Японы Төв банк хүү өсгөхөөр шийдсэн."],
      ["同社の 決算は 前年比で 増収増益だった。", "дооша но кэссан ва зэннэнхи дэ зоошюү зооэки датта.", "Тус компанийн үр дүн өмнөх онтой харьцуулахад борлуулалт, ашиг аль аль нь өссөн."],
    ],
    [
      ["A weak yen usually helps…", "Иен суларвал ихэвчлэн… ашигтай", ["exporters", "importers", "tourists going abroad", "nobody"], 0],
      ["増収減益 means…", "増収減益 гэдэг нь…", ["higher sales, lower profit", "lower sales, higher profit", "higher sales and profit", "lower sales and profit"], 0],
      ["利下げ is…", "利下げ бол…", ["an interest rate cut", "a rate rise", "a tax", "a stock"], 0],
      ["Mongolia's first EPA was signed with…", "Монголын анхны EPA… -тай байгуулагдсан", ["Japan", "China", "Russia", "Korea"], 0],
    ],
  ),
  L(
    "jc2-diplomatic-japanese",
    ["Diplomatic Japanese", "Дипломат япон хэл"],
    ["遺憾, 前向きに検討 and reading between the lines.", "遺憾, 前向きに検討 ба далд утгыг унших."],
    17,
    [
      T(
        "Calibrated words",
        "Нарийн тохируулсан үгс",
        "Diplomatic Japanese grades disapproval carefully:\n• 懸念 (concern) < 遺憾 (regret) < 強い遺憾 < 抗議 (protest) < 断固抗議. 「遺憾の意を表明する」 expresses regret without apology — it can mean “we are displeased with you”.\n• 前向きに検討する (“consider positively”) and 善処する (“deal with appropriately”) often mean no firm commitment.\n• 共同声明 — joint statement; 首脳会談 — summit; 外相 — foreign minister; 覚書 — memorandum; 批准 — ratification.\n\nJapan and Mongolia established diplomatic relations on 24 February 1972 and raised them to a 戦略的パートナーシップ (strategic partnership) in 2010. Mongolian sumo wrestlers in Japan are often called a bridge between the two countries.",
        "Дипломат япон хэл дургүйцлийг нарийн шатлалтай илэрхийлдэг:\n• 懸念 (санаа зовнил) < 遺憾 (харамсал) < 強い遺憾 < 抗議 (эсэргүүцэл) < 断固抗議. 「遺憾の意を表明する」 нь уучлал гуйхгүйгээр харамсал илэрхийлнэ — «бид танд дургүйцэж байна» гэсэн утгатай байж болно.\n• 前向きに検討する («эерэгээр авч үзнэ»), 善処する («зохих ёсоор шийднэ») нь ихэвчлэн тодорхой амлалт биш.\n• 共同声明 — хамтарсан мэдэгдэл; 首脳会談 — дээд хэмжээний уулзалт; 外相 — гадаад хэргийн сайд; 覚書 — санамж бичиг; 批准 — соёрхон батлах.\n\nЯпон, Монгол 1972 оны 2-р сарын 24-нд дипломат харилцаа тогтоож, 2010 онд 戦略的パートナーシップ (стратегийн түншлэл) болгон өргөжүүлсэн. Японд барилддаг монгол сумо бөхчүүдийг хоёр орны гүүр гэж олонтоо нэрлэдэг.",
      ),
    ],
    [
      ["遺憾", "икан", "regret (official)", "харамсал (албан)"],
      ["懸念", "кэнэн", "concern", "санаа зовнил"],
      ["抗議", "коого", "protest", "эсэргүүцэл"],
      ["共同声明", "кёодоо сэймэй", "joint statement", "хамтарсан мэдэгдэл"],
      ["首脳会談", "шюноо кайдан", "summit meeting", "дээд хэмжээний уулзалт"],
      ["批准", "хижюн", "ratification", "соёрхон батлах"],
    ],
    [
      ["政府は 遺憾の 意を 表明した。", "сэйфү ва икан но и о хёомэй шита.", "Засгийн газар харамсаж буйгаа илэрхийлсэн."],
      ["両国の 首脳が 共同声明を 発表した。", "рёококү но шюноо га кёодоо сэймэй о хаппёо шита.", "Хоёр орны тэргүүн хамтарсан мэдэгдэл нийтэлсэн."],
      ["ご提案は 前向きに 検討いたします。", "готэйан ва маэмүки ни кэнтоо иташимасү.", "Таны саналыг эерэгээр авч үзье."],
    ],
    [
      ["Which is the strongest?", "Аль нь хамгийн хүчтэй вэ?", ["断固抗議", "懸念", "遺憾", "前向きに検討"], 0],
      ["「遺憾の意を表明する」 is…", "「遺憾の意を表明する」 бол…", ["an expression of regret, not an apology", "a full apology", "a declaration of war", "a thank-you"], 0],
      ["Japan and Mongolia established relations in…", "Япон, Монгол дипломат харилцаа… онд тогтоосон", ["1972", "1990", "1945", "2010"], 0],
      ["批准 means…", "批准 гэдэг нь…", ["ratification", "summit", "protest", "memo"], 0],
    ],
  ),
  L(
    "jc2-academic-research",
    ["Scientific and research Japanese", "Шинжлэх ухаан, судалгааны япон хэл"],
    ["Hypotheses, peer review and writing a paper.", "Таамаглал, хянан магадлал ба өгүүлэл бичих."],
    17,
    [
      T(
        "The research paper",
        "Судалгааны өгүүлэл",
        "A Japanese 論文 follows a standard order: 序論 / はじめに (introduction), 先行研究 (previous research), 研究方法 (method), 結果 (results), 考察 (discussion), 結論 (conclusion), 参考文献 (references), with an 要旨 (abstract) at the start.\n\nUseful verbs: 仮説を立てる (form a hypothesis), 検証する (verify, test), 示唆する (suggest), 明らかにする (make clear), 〜と考えられる (it is thought that — the impersonal hedge).\n\nStatistics: 有意差 (significant difference), 標本 (sample), 平均 (mean), 相関 (correlation), 因果関係 (causation). 「相関関係は 因果関係を 意味しない」 — correlation is not causation.\n\nPapers are 査読 (peer-reviewed) before publication.",
        "Японы 論文 стандарт дараалалтай: 序論 / はじめに (оршил), 先行研究 (өмнөх судалгаа), 研究方法 (арга зүй), 結果 (үр дүн), 考察 (хэлэлцүүлэг), 結論 (дүгнэлт), 参考文献 (ном зүй), эхэнд нь 要旨 (хураангуй).\n\nХэрэгтэй үйл үг: 仮説を立てる (таамаглал дэвшүүлэх), 検証する (шалгах, батлах), 示唆する (сануулах, илтгэх), 明らかにする (тодруулах), 〜と考えられる (… гэж үзэж болно — хувь хүнгүй зөөлрүүлэлт).\n\nСтатистик: 有意差 (ач холбогдолтой ялгаа), 標本 (түүвэр), 平均 (дундаж), 相関 (хамаарал), 因果関係 (шалтгаан-үр дагавар). 「相関関係は 因果関係を 意味しない」 — хамаарал нь шалтгааныг илэрхийлэхгүй.\n\nӨгүүллийг хэвлэхээс өмнө 査読 (хянан магадлал) хийдэг.",
      ),
    ],
    [
      ["仮説", "касэцү", "hypothesis", "таамаглал"],
      ["検証", "кэншёо", "verification", "шалгалт, баталгаа"],
      ["考察", "коосацү", "discussion, analysis", "хэлэлцүүлэг"],
      ["有意差", "юүиса", "significant difference", "ач холбогдолтой ялгаа"],
      ["因果関係", "инга канкэй", "causation", "шалтгаан-үр дагаврын холбоо"],
      ["査読", "садокү", "peer review", "хянан магадлал"],
    ],
    [
      ["本研究では 遊牧と 健康の 関係を 検証した。", "хон кэнкюү дэ ва юүбокү то кэнкоо но канкэй о кэншёо шита.", "Энэ судалгаагаар нүүдлийн амьдрал ба эрүүл мэндийн холбоог шалгасан."],
      ["両群の 間に 有意差は 見られなかった。", "рёогүн но айда ни юүиса ва мирарэнакатта.", "Хоёр бүлгийн хооронд ач холбогдолтой ялгаа ажиглагдаагүй."],
      ["この 結果は 新たな 可能性を 示唆して いる。", "коно кэкка ва аратана каноосэй о шиса шитэ ирү.", "Энэ үр дүн шинэ боломжийг илтгэж байна."],
    ],
    [
      ["要旨 is…", "要旨 бол…", ["an abstract", "a reference list", "a hypothesis", "a sample"], 0],
      ["「相関関係は 因果関係を 意味しない」 means…", "「相関関係は 因果関係を 意味しない」 гэдэг нь…", ["correlation is not causation", "samples are small", "results are final", "hypotheses are wrong"], 0],
      ["〜と考えられる is used to…", "〜と考えられる-г… хэрэглэнэ", ["hedge a claim impersonally", "give an order", "apologise", "ask a question"], 0],
      ["査読 means…", "査読 гэдэг нь…", ["peer review", "reading aloud", "a summary", "translation"], 0],
    ],
  ),
];

export const japaneseC2Part4: Module[] = [
  mod(7, "keigo-mastery", bi("Keigo mastery", "Хүндэтгэлийн хэлийг төгс эзэмших"), bi("The five types of keigo, common errors, formal letters, ceremonial language and uchi–soto.", "Хүндэтгэлийн хэлний таван төрөл, түгээмэл алдаа, албан захидал, ёслолын хэл, учи-сото."), m7),
  mod(8, "specialist-japanese", bi("Specialist Japanese", "Мэргэжлийн япон хэл"), bi("Legal, medical, economic, diplomatic and scientific Japanese.", "Хууль, анагаах, эдийн засаг, дипломат, шинжлэх ухааны япон хэл."), m8),
];
