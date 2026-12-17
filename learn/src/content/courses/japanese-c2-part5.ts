import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * Japanese — Mastery C2, modules 9–10, for Mongolian speakers. To be checked by a Japanese teacher.
 * Quotations are only from public-domain authors.
 */

/* ───────────── Module 9: Literary translation ───────────── */

const m9 = [
  L(
    "jc2-translating-haiku",
    ["Translating haiku", "Хайку орчуулах"],
    ["One frog, many frogs, or no frog at all?", "Нэг мэлхий, олон мэлхий, эсвэл огт мэлхийгүй юу?"],
    17,
    [
      T(
        "古池や",
        "Хуучин цөөрөм",
        "Bashō's most famous haiku (1686):\n\n古池や 蛙飛び込む 水の音\n(furuike ya / kawazu tobikomu / mizu no oto)\n\nEvery word is a decision for a translator:\n• や is a 切れ字 (cutting word). It has no meaning of its own but creates a pause and a feeling of wonder. English translators use a dash, an exclamation mark or nothing.\n• 蛙 — one frog or many? Japanese does not say. Most translators choose one, because the single sound in the silence is the point.\n• 水の音 — “the sound of water”, “splash”, or even the onomatopoeia “plop”. A sound word makes it lively; “the sound of water” keeps the calm.\n• 5-7-5: keeping the syllable count in another language often forces padding. Many translators keep three short lines instead.\n\nThere are well over a hundred published English translations of this one poem.",
        "Башёогийн хамгийн алдартай хайку (1686):\n\n古池や 蛙飛び込む 水の音\n(фүрүикэ я / кавазү тобикому / мизү но ото)\n\nҮг бүр орчуулагчийн хувьд шийдвэр:\n• や бол 切れ字 (таслах үг). Өөрөө утгагүй боловч завсарлага, гайхшралын мэдрэмж төрүүлдэг. Англи орчуулагчид зураас, анхаарлын тэмдэг тавих эсвэл юу ч тавихгүй.\n• 蛙 — нэг мэлхий юу, олон уу? Япон хэл үүнийг хэлдэггүй. Ихэнх орчуулагч нэгийг сонгодог, учир нь чимээгүйд гарсан ганц дуу л гол санаа.\n• 水の音 — «усны чимээ», «пал хийх», эсвэл дуу дуурайсан үг. Дуу дуурайсан үг амьд болгоно; «усны чимээ» нам гүмийг хадгална.\n• 5-7-5: өөр хэлэнд үеийн тоог хадгалах нь илүүц үг нэмэхэд хүргэдэг. Олон орчуулагч оронд нь гурван богино мөр хадгалдаг.\n\nЭнэ ганц шүлгийн хэвлэгдсэн англи орчуулга зуу гаруй бий.",
      ),
      N("Try it yourself: translate 古池や into Mongolian in three lines. Do you keep 5-7-5, use alliteration (толгой холбох) like Mongolian poetry, or keep it free?", "Өөрөө оролдоорой: 古池や-г монгол хэлээр гурван мөрөөр орчуул. 5-7-5-г хадгалах уу, монгол шүлгийн толгой холбоог хэрэглэх үү, эсвэл чөлөөтэй үлдээх үү?"),
    ],
    [
      ["切れ字", "кирэжи", "cutting word", "таслах үг"],
      ["蛙", "кавазү", "frog (poetic)", "мэлхий (яруу найргийн)"],
      ["直訳", "чёкүяку", "literal translation", "шууд орчуулга"],
      ["意訳", "ияку", "free translation", "утгын орчуулга"],
      ["音数", "онсү", "syllable count", "үеийн тоо"],
      ["余白", "ёхакү", "blank space, room left", "хоосон зай"],
    ],
    [
      ["直訳と 意訳の どちらを 選ぶかは 目的に よる。", "чёкүяку то ияку но дочира о эрабү ка ва мокүтэки ни ёрү.", "Шууд орчуулга, утгын орчуулгын алийг сонгох нь зорилгоос хамаарна."],
      ["切れ字の 「や」は 訳しにくい。", "кирэжи но «я» ва якүшиникүй.", "Таслах үг «я»-г орчуулахад хэцүү."],
      ["俳句の 余白を 残して 訳したい。", "хайкү но ёхакү о нокошитэ якүшитай.", "Хайкугийн хоосон зайг үлдээж орчуулмаар байна."],
    ],
    [
      ["や in 古池や is…", "古池や дахь や бол…", ["a cutting word (kireji)", "a verb", "a place name", "a number"], 0],
      ["Japanese 蛙 does not tell you…", "Японы 蛙 нь… -г хэлдэггүй", ["whether there is one frog or many", "that it is an animal", "that it jumps", "anything at all"], 0],
      ["意訳 is…", "意訳 бол…", ["free translation", "literal translation", "a dictionary", "a footnote"], 0],
      ["Keeping 5-7-5 in another language often forces…", "Өөр хэлэнд 5-7-5-г хадгалах нь ихэвчлэн… -д хүргэдэг", ["padding with extra words", "shorter poems", "no changes", "rhymes in Japanese"], 0],
    ],
  ),
  L(
    "jc2-translating-humour",
    ["Translating puns and humour", "Үгийн тоглоом, хошигнол орчуулах"],
    ["Dajare, rakugo and what to do when a joke will not cross.", "Дажарэ, ракүго ба хошигнол дамжихгүй үед юу хийх вэ."],
    16,
    [
      T(
        "Dajare and rakugo",
        "Дажарэ ба ракүго",
        "Japanese has many homophones, so puns are everywhere. ダジャレ (or 親父ギャグ, “dad jokes”):\n• 布団が 吹っ飛んだ — “the futon blew away” (futon / futtonda).\n• 内容が ないよう — “there's no content” (naiyou / nai you).\n• アルミ缶の 上に ある みかん — “a mandarin on an aluminium can”.\n\n落語 (rakugo) is a one-person comic storytelling art, performed kneeling with only a fan and a cloth. The punchline is called the オチ or サゲ, and many depend on wordplay.\n\nStrategies for a translator:\n1. 補償 (compensation) — drop the pun here, add a different joke nearby.\n2. 置き換え (replacement) — make a Mongolian pun with a similar effect.\n3. 訳注 (translator's note) — explain it; accurate but kills the laugh.\n4. Keep the original word and gloss it — useful in subtitles for anime fans.",
        "Япон хэлэнд ижил дуудлагатай үг олон тул үгийн тоглоом хаа сайгүй. ダジャレ (эсвэл 親父ギャグ, «аавын хошигнол»):\n• 布団が 吹っ飛んだ — «гудас нисчихлээ» (фүтон / фүттонда).\n• 内容が ないよう — «агуулга байхгүй бололтой» (найёо / най ёо).\n• アルミ缶の 上に ある みかん — «хөнгөн цагаан лаазан дээрх мандарин».\n\n落語 (ракүго) бол ганц хүний инээдмийн үлгэрлэх урлаг; өвдөг сөгдөн сууж, зөвхөн сэнс, алчуур хэрэглэнэ. Төгсгөлийн инээдмийг オチ эсвэл サゲ гэх бөгөөд ихэнх нь үгийн тоглоомд тулгуурладаг.\n\nОрчуулагчийн арга:\n1. 補償 (нөхөх) — энд үгийн тоглоомыг орхиж, ойролцоо өөр хошигнол нэмэх.\n2. 置き換え (орлуулах) — ижил нөлөөтэй монгол үгийн тоглоом зохиох.\n3. 訳注 (орчуулагчийн тайлбар) — тайлбарлах; үнэн зөв боловч инээдийг алдагдуулна.\n4. Эх үгийг үлдээж тайлбар өгөх — анимэ сонирхогчдын хадмалд хэрэгтэй.",
      ),
    ],
    [
      ["ダジャレ", "дажярэ", "pun", "үгийн тоглоом"],
      ["同音異義語", "дооон игиго", "homophone", "ижил дуудлагатай үг"],
      ["落語", "ракүго", "rakugo (comic storytelling)", "ракүго (инээдмийн үлгэр)"],
      ["オチ", "очи", "punchline", "инээдмийн төгсгөл"],
      ["訳注", "якүчюү", "translator's note", "орчуулагчийн тайлбар"],
      ["補償", "хошёо", "compensation", "нөхөх"],
    ],
    [
      ["この ダジャレは 訳せない。", "коно дажярэ ва якүсэнай.", "Энэ үгийн тоглоомыг орчуулах боломжгүй."],
      ["落語の オチは 言葉遊びが 多い。", "ракүго но очи ва котоба асоби га оои.", "Ракүгогийн төгсгөлд үгийн тоглоом их байдаг."],
      ["訳注を 付けると 笑いが 消えて しまう。", "якүчюү о цүкэрү то варай га киэтэ шимаү.", "Орчуулагчийн тайлбар нэмбэл инээд алга болчихно."],
    ],
    [
      ["布団が 吹っ飛んだ is an example of…", "布団が 吹っ飛んだ бол… -ын жишээ", ["a dajare (pun)", "a haiku", "keigo", "a proverb"], 0],
      ["The punchline of a rakugo story is called…", "Ракүгогийн төгсгөлийн инээдмийг… гэдэг", ["オチ (サゲ)", "マクラ", "オノマトペ", "キレ"], 0],
      ["補償 as a translation strategy means…", "Орчуулгын арга болох 補償 гэдэг нь…", ["adding a joke elsewhere to make up for a lost one", "deleting the whole text", "copying the original", "paying the author"], 0],
      ["Japanese has many puns because it has many…", "Япон хэлэнд үгийн тоглоом их байдаг нь… олон байдагтай холбоотой", ["homophones", "vowels", "alphabets", "verbs at the start"], 0],
    ],
  ),
  L(
    "jc2-role-language-onomatopoeia",
    ["Role language and onomatopoeia", "Дүрийн хэл ба дуу дуурайх үг"],
    ["How a character's speech tells you who they are.", "Дүрийн яриа түүнийг хэн болохыг хэрхэн илтгэдэг вэ."],
    17,
    [
      T(
        "役割語",
        "Дүрийн хэл",
        "役割語 (role language) is a stereotyped way of speaking that instantly marks a character type in fiction:\n• Old professor: 「わしは 知っとるんじゃ」 — わし, 〜じゃ.\n• Rich young lady: 「よろしくてよ」, 「〜ですわ」.\n• Samurai: 「拙者」, 「〜でござる」.\n• Rough young man: 「俺」, 「〜だぜ」.\n\nReal old people rarely talk like the professor. The translator's question is: does Mongolian have its own role language? A Mongolian old man in a story might say «хүү минь», «за за» — find natural equivalents rather than inventing a fake dialect.",
        "役割語 (дүрийн хэл) бол уран зохиолд дүрийн төрлийг шууд илтгэдэг загварчилсан яриа:\n• Өндөр настай профессор: 「わしは 知っとるんじゃ」 — わし, 〜じゃ.\n• Баян залуу хатагтай: 「よろしくてよ」, 「〜ですわ」.\n• Самурай: 「拙者」, 「〜でござる」.\n• Ширүүн залуу: 「俺」, 「〜だぜ」.\n\nБодит ахмадууд профессор шиг бараг ярьдаггүй. Орчуулагчийн асуулт: монгол хэлэнд өөрийн дүрийн хэл бий юу? Үлгэрийн монгол өвгөн «хүү минь», «за за» гэж болно — хуурамч аялга зохиохын оронд байгалийн дүйцэл хай.",
      ),
      T(
        "Onomatopoeia",
        "Дуу дуурайх үг",
        "Japanese has thousands of オノマトペ: 擬音語 (sounds) and 擬態語 (states and manners, with no sound):\n• Rain: しとしと (gentle, steady), ぱらぱら (a few drops), ざあざあ (pouring).\n• Smiles: にこにこ (warm), にやにや (smirking), くすくす (giggling).\n• Light: きらきら (sparkling), ぴかぴか (shiny clean).\n\nMongolian is also rich in image words: гялалзах (sparkle) matches きらきら, бороо шаагих matches ざあざあ. When there is no match, translate the meaning with a verb or adverb: にやにや笑う → «ёжтойгоор инээмсэглэх».",
        "Япон хэлэнд мянга мянган オノマトペ бий: 擬音語 (дуу) ба 擬態語 (дуугүй байдал, хэв маяг):\n• Бороо: しとしと (зөөлөн, тасралтгүй), ぱらぱら (хэдэн дусал), ざあざあ (асгарах).\n• Инээмсэглэл: にこにこ (дулаан), にやにや (ёжтой), くすくす (хөхрөх).\n• Гэрэл: きらきら (гялалзах), ぴかぴか (гялтганатал цэвэр).\n\nМонгол хэл ч дүрслэх үгээр баян: гялалзах нь きらきら-тай, бороо шаагих нь ざあざあ-тай дүйнэ. Дүйцэл байхгүй бол утгыг үйл үг, дайвар үгээр орчуул: にやにや笑う → «ёжтойгоор инээмсэглэх».",
      ),
    ],
    [
      ["役割語", "якүвариго", "role language", "дүрийн хэл"],
      ["擬音語", "гионго", "sound-imitating word", "дуу дуурайх үг"],
      ["擬態語", "гитайго", "mimetic word (manner, state)", "байдал дүрслэх үг"],
      ["拙者", "сэшшя", "I (samurai, humble)", "би (самурай, даруу)"],
      ["しとしと", "шитошито", "(rain) gently and steadily", "(бороо) шиврэх"],
      ["にやにや", "нияния", "smirking", "ёжтой инээх"],
    ],
    [
      ["朝から 雨が しとしと 降って いる。", "аса кара амэ га шитошито фүттэ ирү.", "Өглөөнөөс хойш бороо шиврэн орж байна."],
      ["彼は にやにや しながら 話を 聞いて いた。", "карэ ва нияния шинагара ханаши о киитэ ита.", "Тэр ёжтойгоор инээмсэглэн яриаг сонсож байв."],
      ["「拙者は 旅の 者で ござる」と 侍が 言った。", "«сэшшя ва таби но моно дэ гозарү» то самурай га итта.", "«Би аян замын хүн байна» гэж самурай хэлэв."],
    ],
    [
      ["「〜じゃ」 and わし usually mark…", "「〜じゃ」 ба わし ихэвчлэн… -г илтгэнэ", ["an old man or professor", "a young lady", "a child", "a robot"], 0],
      ["擬態語 describe…", "擬態語 нь… -г дүрсэлнэ", ["states and manners, not sounds", "only animal sounds", "only colours", "numbers"], 0],
      ["Pouring rain is…", "Асгарах борооны…", ["ざあざあ", "しとしと", "ぱらぱら", "きらきら"], 0],
      ["A good Mongolian match for きらきら is…", "きらきら-гийн сайн монгол дүйцэл…", ["гялалзах", "шаагих", "хөхрөх", "шиврэх"], 0],
    ],
  ),
  L(
    "jc2-subtitling",
    ["Subtitling and dubbing", "Хадмал ба дуу оруулга"],
    ["Four characters a second and other hard limits.", "Секундэд дөрвөн тэмдэгт ба бусад хатуу хязгаар."],
    16,
    [
      T(
        "The rules of 字幕",
        "Хадмалын дүрэм",
        "Subtitles (字幕) are not a full translation — they are a summary that fits the screen and the viewer's reading speed. Japanese subtitlers traditionally work to about four characters per second (1秒4文字), with lines of around 13 to 16 characters.\n\nTechniques:\n• 要約 (summarising) and 省略 (leaving out) — repetition, fillers like えーと and names already on screen.\n• 尺 (the length of a shot) decides how much you can say.\n• Split lines at natural phrase breaks, never in the middle of a word.\n\n吹き替え (dubbing) has different limits: the translation must match the actor's mouth (リップシンク) and timing, so it is often freer than subtitles.\n\nMongolian TV dubs most foreign series with a small cast of voice actors; Japanese anime reaches young Mongolians mostly through fan subtitles.",
        "Хадмал (字幕) бол бүрэн орчуулга биш — дэлгэц ба үзэгчийн унших хурдад багтах хураангуй. Японы хадмал орчуулагчид уламжлал ёсоор секундэд дөрвөн тэмдэгт (1秒4文字), мөрөнд 13–16 орчим тэмдэгтээр ажилладаг.\n\nАрга:\n• 要約 (хураангуйлах), 省略 (орхих) — давталт, えーと гэх мэт дүүргэгч үг, дэлгэцэнд аль хэдийн байгаа нэр.\n• 尺 (кадрын урт) хэр их зүйл хэлж болохыг тодорхойлно.\n• Мөрийг хэллэгийн байгалийн завсараар таслах, хэзээ ч үгийн дундуур биш.\n\n吹き替え (дуу оруулга) өөр хязгаартай: орчуулга жүжигчний амны хөдөлгөөн (リップシンク), хэмнэлтэй таарах ёстой тул хадмалаас илүү чөлөөтэй байх нь элбэг.\n\nМонголын телевиз гадаадын олон ангит киног цөөн дуу оруулагчаар оруулдаг; японы анимэ монгол залууст голдуу сонирхогчдын хадмалаар хүрдэг.",
      ),
    ],
    [
      ["字幕", "жимакү", "subtitles", "хадмал"],
      ["吹き替え", "фүкикаэ", "dubbing", "дуу оруулга"],
      ["尺", "шякү", "length of a shot", "кадрын урт"],
      ["要約", "ёояку", "summary", "хураангуй"],
      ["省略", "шёорякү", "omission", "орхих"],
      ["改行", "кайгёо", "line break", "мөр шилжүүлэх"],
    ],
    [
      ["字幕は 1秒 4文字が 目安だ。", "жимакү ва ичибёо ён можи га мэясү да.", "Хадмалд секундэд дөрвөн тэмдэгт гэдэг нь баримжаа."],
      ["尺が 短いので、台詞を 要約した。", "шякү га мижикай нодэ, сэрифү о ёояку шита.", "Кадр богино тул ярианы үгийг хураангуйлсан."],
      ["吹き替えは 口の 動きに 合わせる 必要が ある。", "фүкикаэ ва кучи но угоки ни авасэрү хицүёо га арү.", "Дуу оруулга амны хөдөлгөөнтэй таарах шаардлагатай."],
    ],
    [
      ["A common guideline for Japanese subtitles is…", "Японы хадмалын түгээмэл баримжаа…", ["about 4 characters per second", "40 characters per second", "one word per minute", "no limit"], 0],
      ["吹き替え must match…", "吹き替え нь… -тай таарах ёстой", ["the actor's mouth movements", "the book cover", "the director's name", "the subtitles exactly"], 0],
      ["尺 means…", "尺 гэдэг нь…", ["the length of a shot", "a translator's note", "a pun", "a script"], 0],
      ["Subtitles are best described as…", "Хадмалыг хамгийн зөв тодорхойлбол…", ["a summary that fits the screen", "a word-for-word copy", "a new story", "a footnote"], 0],
    ],
  ),
  L(
    "jc2-mongolian-into-japanese",
    ["Mongolian into Japanese", "Монголоос япон руу"],
    ["Katakana for Mongolian names and a century of translation.", "Монгол нэрийг катаканаар бичих ба зуун жилийн орчуулга."],
    17,
    [
      T(
        "Writing Mongolian in katakana",
        "Монгол үгийг катаканаар бичих",
        "Mongolian long vowels become ー: ウランバートル (Улаанбаатар), ナーダム (Наадам), ツァガーンサル (Цагаан сар), チンギス・ハーン (Чингис хаан). Sounds Japanese lacks are approximated: Mongolian х is usually ハ/ホ, ө and ү become オ and ウ, and final consonants get a vowel added (ゲル for гэр, ホーミー for хөөмий).\n\nOlder Japanese called the ger パオ, from the Chinese word 包; today ゲル is standard. 馬頭琴 (batōkin) is the usual name for the morin khuur, though モリンホール is also used.\n\nA century of translation: in 1907 the historian 那珂通世 (Naka Michiyo) published 『成吉思汗実録』, the first Japanese translation of the Secret History of the Mongols (元朝秘史). Mongolian literature in Japanese is still rare — a real opportunity for C2 translators.",
        "Монгол урт эгшиг ー болно: ウランバートル (Улаанбаатар), ナーダム (Наадам), ツァガーンサル (Цагаан сар), チンギス・ハーン (Чингис хаан). Япон хэлэнд байхгүй авиаг ойролцоолно: монгол х ихэвчлэн ハ/ホ, ө ба ү нь オ ба ウ болж, төгсгөлийн гийгүүлэгчид эгшиг нэмэгдэнэ (гэр — ゲル, хөөмий — ホーミー).\n\nХуучин япон хэлэнд гэрийг хятадын 包 үгнээс パオ гэдэг байсан; одоо ゲル стандарт. Морин хуурыг ихэвчлэн 馬頭琴 (батоокин) гэх ба モリンホール ч хэрэглэгддэг.\n\nЗуун жилийн орчуулга: 1907 онд түүхч 那珂通世 (Нака Мичиё) «Монголын нууц товчоо» (元朝秘史)-ны анхны япон орчуулга 『成吉思汗実録』-г хэвлүүлсэн. Монгол уран зохиол япон хэлээр одоо ч ховор — C2 орчуулагчдад бодит боломж.",
      ),
      N("Exercise: translate the first stanza of D. Natsagdorj's «Миний нутаг» (public domain; he died in 1937) into Japanese. Decide how to render Хэнтий, Хангай, Соёны and the rhythm of the alliteration.", "Дасгал: Д. Нацагдоржийн «Миний нутаг» (нийтийн өмч; 1937 онд нас барсан)-ийн эхний бадгийг япон хэлээр орчуул. Хэнтий, Хангай, Соёныг хэрхэн бичих, толгой холбооны хэмнэлийг хэрхэн дамжуулахаа шийд."),
    ],
    [
      ["長音", "чёоон", "long vowel (ー)", "урт эгшиг (ー)"],
      ["音写", "оншя", "transcription", "галиглах"],
      ["元朝秘史", "гэнчёо хиши", "the Secret History of the Mongols", "Монголын нууц товчоо"],
      ["馬頭琴", "батоокин", "morin khuur", "морин хуур"],
      ["草原", "соогэн", "grassland, steppe", "тал нутаг"],
      ["遊牧民", "юүбокүмин", "nomads", "нүүдэлчид"],
    ],
    [
      ["ウランバートルは モンゴルの 首都です。", "уранбаатору ва монгору но шюто дэсү.", "Улаанбаатар бол Монголын нийслэл."],
      ["那珂通世は 元朝秘史を 日本語に 訳した。", "нака мичиё ва гэнчёо хиши о нихонго ни якүшита.", "Нака Мичиё «Монголын нууц товчоо»-г япон хэлэнд орчуулсан."],
      ["遊牧民の 暮らしを 日本の 読者に 伝えたい。", "юүбокүмин но кураши о нихон но докуша ни цүтаэтай.", "Нүүдэлчдийн амьдралыг японы уншигчдад хүргэмээр байна."],
    ],
    [
      ["Mongolian long vowels in katakana become…", "Монгол урт эгшиг катаканад… болно", ["ー", "ッ", "ン", "nothing"], 0],
      ["The first Japanese translation of the Secret History was by…", "«Нууц товчоо»-ны анхны япон орчуулгыг… хийсэн", ["Naka Michiyo", "Bashō", "Sōseki", "Motoori Norinaga"], 0],
      ["The older Japanese word for a ger was…", "Гэрийн хуучин япон нэр…", ["パオ", "テント", "ゲル", "イエ"], 0],
      ["ホーミー is…", "ホーミー бол…", ["khöömii (throat singing)", "a horse", "a dish", "a city"], 0],
    ],
  ),
];

/* ───────────── Module 10: Review and assessment ───────────── */

const m10 = [
  L(
    "jc2-summary-writing",
    ["Summary writing", "Хураангуй бичих"],
    ["From two thousand characters to two hundred.", "Хоёр мянган тэмдэгтээс хоёр зуу хүртэл."],
    17,
    [
      T(
        "How to summarise",
        "Хэрхэн хураангуйлах вэ",
        "University exams and the workplace often ask for a 要約 (summary) in a fixed number of characters (〜字以内). A method:\n1. Find the 主張 (main claim) — often in the first or last paragraph, signalled by つまり, 要するに, 〜のではないだろうか.\n2. Mark the 根拠 (reasons) and drop the 具体例 (examples).\n3. Rewrite in your own words in である style; never copy whole sentences.\n4. Keep the author's view separate from yours: 「筆者は〜と述べている」, 「〜と主張している」.\n\nA summary of a 2,000-character editorial is usually 200 characters: one claim, two reasons, one conclusion.",
        "Их сургуулийн шалгалт, ажлын байранд тогтсон тэмдэгтийн тоонд (〜字以内) 要約 (хураангуй) бичихийг ихэвчлэн шаарддаг. Арга:\n1. 主張 (гол санаа)-г ол — ихэвчлэн эхний эсвэл сүүлийн догол мөрөнд, つまり, 要するに, 〜のではないだろうか гэсэн дохиотой.\n2. 根拠 (үндэслэл)-ийг тэмдэглэж, 具体例 (жишээ)-г хас.\n3. である хэвээр өөрийн үгээр дахин бич; бүтэн өгүүлбэрийг хэзээ ч хуулахгүй.\n4. Зохиогчийн үзлийг өөрийнхөөс тусад нь байлга: 「筆者は〜と述べている」, 「〜と主張している」.\n\n2,000 тэмдэгттэй нийтлэлийн хураангуй ихэвчлэн 200 тэмдэгт: нэг гол санаа, хоёр үндэслэл, нэг дүгнэлт.",
      ),
    ],
    [
      ["要約", "ёояку", "summary", "хураангуй"],
      ["主張", "шючёо", "claim", "гол санаа, байр суурь"],
      ["根拠", "конкё", "grounds, reason", "үндэслэл"],
      ["具体例", "гүтайрэй", "concrete example", "тодорхой жишээ"],
      ["筆者", "хишшя", "the author (of a text)", "зохиогч"],
      ["字以内", "жи инай", "within … characters", "… тэмдэгтэд багтаан"],
    ],
    [
      ["本文を 200字以内で 要約せよ。", "хонбүн о нихякү жи инай дэ ёояку сэё.", "Эх бичвэрийг 200 тэмдэгтэд багтаан хураангуйл."],
      ["筆者は 伝統の 保存が 必要だと 主張して いる。", "хишшя ва дэнтоо но хозон га хицүёо да то шючёо шитэ ирү.", "Зохиогч уламжлалыг хадгалах шаардлагатай гэж үзэж байна."],
      ["具体例は 省いて、根拠だけを 残す。", "гүтайрэй ва хабүитэ, конкё дакэ о нокосү.", "Жишээг хасаж, зөвхөн үндэслэлийг үлдээнэ."],
    ],
    [
      ["In a summary you should usually drop…", "Хураангуйд ихэвчлэн… -г хасна", ["concrete examples", "the main claim", "the conclusion", "the reasons"], 0],
      ["「筆者は〜と述べている」 is used to…", "「筆者は〜と述べている」-г… хэрэглэнэ", ["report the author's view", "give your own opinion", "ask a question", "apologise"], 0],
      ["〜字以内 means…", "〜字以内 гэдэг нь…", ["within a number of characters", "at least a number of pages", "a time limit", "a word list"], 0],
      ["根拠 means…", "根拠 гэдэг нь…", ["grounds, reasons", "examples", "the title", "the author"], 0],
    ],
  ),
  L(
    "jc2-critical-reading",
    ["Critical reading", "Шүүмжлэлтэй унших"],
    ["Spotting leaps in logic and hidden assumptions.", "Логикийн үсрэлт, далд таамаглалыг илрүүлэх."],
    18,
    [
      T(
        "A short editorial",
        "Богино нийтлэл",
        "Read this passage (written for this course):\n\n「近年、ウランバートルへの 人口集中が 進んでいる。若者は 草原を 離れ、都市で 働く ことを 選ぶ。遊牧は もはや 時代遅れだと 言う 人も いる。しかし、遊牧は 厳しい 自然の 中で 何千年も 磨かれて きた 知恵である。したがって、政府は すべての 若者に 遊牧を 学ばせるべきだ。」\n\nQuestions a C2 reader asks:\n• Where is the 論理の飛躍 (leap in logic)? Valuing nomadic knowledge does not prove that every young person must learn herding.\n• What 前提 (assumption) is hidden? That knowledge can only be kept by everyone practising it.\n• Is there 過度の一般化 (overgeneralisation)? 「若者は 草原を 離れ」 — all young people?\n• What 反論 (counter-argument) is missing? Archives, museums, schools, or support for families who choose herding.",
        "Энэ хэсгийг уншина уу (энэ сургалтад зориулж бичсэн):\n\n「近年、ウランバートルへの 人口集中が 進んでいる。若者は 草原を 離れ、都市で 働く ことを 選ぶ。遊牧は もはや 時代遅れだと 言う 人も いる。しかし、遊牧は 厳しい 自然の 中で 何千年も 磨かれて きた 知恵である。したがって、政府は すべての 若者に 遊牧を 学ばせるべきだ。」\n\nC2 уншигчийн асуух асуулт:\n• 論理の飛躍 (логикийн үсрэлт) хаана байна? Нүүдлийн мэдлэгийг үнэлэх нь бүх залуу мал маллаж сурах ёстойг нотлохгүй.\n• Ямар 前提 (далд таамаглал) нуугдсан бэ? Мэдлэгийг зөвхөн бүгд хэрэгжүүлж байж хадгална гэсэн санаа.\n• 過度の一般化 (хэт ерөнхийлөл) бий юу? 「若者は 草原を 離れ」 — бүх залуус уу?\n• Ямар 反論 (эсрэг үндэслэл) дутуу байна? Архив, музей, сургууль, мал маллахыг сонгосон гэр бүлийг дэмжих.",
      ),
    ],
    [
      ["論理の飛躍", "ронри но хияку", "leap in logic", "логикийн үсрэлт"],
      ["前提", "зэнтэй", "premise, assumption", "урьдчилсан нөхцөл, таамаглал"],
      ["一般化", "иппанка", "generalisation", "ерөнхийлөл"],
      ["反論", "ханрон", "counter-argument", "эсрэг үндэслэл"],
      ["時代遅れ", "жидай окурэ", "outdated", "хоцрогдсон"],
      ["したがって", "шитагаттэ", "therefore", "тиймээс"],
    ],
    [
      ["この 結論には 論理の 飛躍が ある。", "коно кэцүрон ни ва ронри но хияку га арү.", "Энэ дүгнэлтэд логикийн үсрэлт байна."],
      ["筆者の 前提を 疑う べきだ。", "хишшя но зэнтэй о үтагаү бэки да.", "Зохиогчийн далд таамаглалд эргэлзэх хэрэгтэй."],
      ["予想される 反論にも 答えて ほしい。", "ёсоо сарэрү ханрон ни мо котаэтэ хошии.", "Гарч болох эсрэг үндэслэлд ч хариулаасай."],
    ],
    [
      ["The weakest step in the passage is…", "Энэ хэсгийн хамгийн сул алхам…", ["from “nomadism is wisdom” to “all youth must learn it”", "the population fact", "the word 草原", "the first sentence"], 0],
      ["前提 means…", "前提 гэдэг нь…", ["an assumption or premise", "a conclusion", "an example", "a summary"], 0],
      ["「若者は 草原を 離れ」 may be…", "「若者は 草原を 離れ」 нь… байж болно", ["an overgeneralisation", "a pun", "keigo", "a quotation"], 0],
      ["したがって signals…", "したがって нь… -г илтгэнэ", ["a conclusion drawn from what came before", "a contrast", "an example", "a question"], 0],
    ],
  ),
  L(
    "jc2-mediation-and-debate",
    ["Chairing, mediation and debate", "Хурал удирдах, зуучлах, мэтгэлцэх"],
    ["Moving a group from conflict to agreement.", "Бүлгийг зөрчлөөс зөвшилцөл рүү хөтлөх."],
    17,
    [
      T(
        "The chair's language",
        "Даргалагчийн хэл",
        "As 司会 (chair) or mediator you need phrases that are neutral and move the discussion on:\n• Organising: 「論点を 整理しますと、〜と〜の 二点です」.\n• Inviting: 「〜さんは いかがお考えですか」.\n• Reframing: 「つまり、〜という ことでしょうか」 — check you understood before responding.\n• Finding common ground: 「お二人とも 〜という 点では 一致して いますね」.\n• Proposing a compromise: 「折衷案として 〜は いかがでしょうか」.\n• Closing: 「本日の 議論を まとめますと…」.\n\nJapanese meetings value 合意形成 (consensus building). Arguing to win is less effective than helping others 歩み寄る (meet halfway). C2 speakers can disagree firmly while keeping the other person's face: 「おっしゃる ことは よく 分かります。ただ、〜」.",
        "司会 (даргалагч) эсвэл зуучлагчийн хувьд төвийг сахисан, хэлэлцүүлгийг урагшлуулах хэллэг хэрэгтэй:\n• Цэгцлэх: 「論点を 整理しますと、〜と〜の 二点です」.\n• Урих: 「〜さんは いかがお考えですか」.\n• Дахин томьёолох: 「つまり、〜という ことでしょうか」 — хариулахаас өмнө зөв ойлгосноо шалга.\n• Нийтлэг цэг олох: 「お二人とも 〜という 点では 一致して いますね」.\n• Буулт санал болгох: 「折衷案として 〜は いかがでしょうか」.\n• Дүгнэх: 「本日の 議論を まとめますと…」.\n\nЯпоны хурал 合意形成 (зөвшилцөл бий болгох)-г эрхэмлэдэг. Ялахын тулд маргахаас илүү бусдыг 歩み寄る (харилцан буулт хийх)-д туслах нь үр дүнтэй. C2 түвшний хүн нөгөө хүнийхээ нүүрийг хадгалж байгаад хатуу санал зөрөлдөж чадна: 「おっしゃる ことは よく 分かります。ただ、〜」.",
      ),
    ],
    [
      ["司会", "шикай", "chair, moderator", "даргалагч, хөтлөгч"],
      ["論点", "ронтэн", "point at issue", "маргааны цэг"],
      ["折衷案", "сэццюүан", "compromise proposal", "буултын санал"],
      ["合意形成", "гооикэйсэй", "consensus building", "зөвшилцөл бий болгох"],
      ["歩み寄る", "аюмиёрү", "to meet halfway", "харилцан буулт хийх"],
      ["一致する", "иччи сүрү", "to agree, coincide", "санал нийлэх"],
    ],
    [
      ["論点を 整理しますと、費用と 安全の 二点です。", "ронтэн о сэйри шимасү то, хиёо то анзэн но нитэн дэсү.", "Маргааны цэгийг цэгцэлбэл зардал, аюулгүй байдал гэсэн хоёр зүйл."],
      ["折衷案として、試験的に 一年 実施しては いかがでしょうか。", "сэццюүан то шитэ, шикэнтэки ни ичинэн жиссии шитэ ва икага дэшёо ка.", "Буултын санал болгож, туршилтаар нэг жил хэрэгжүүлбэл ямар вэ?"],
      ["おっしゃる ことは よく 分かります。ただ、予算が 足りません。", "ошшярү кото ва ёкү вакаримасү. тада, ёсан га таримасэн.", "Таны хэлснийг сайн ойлгож байна. Гэхдээ төсөв хүрэлцэхгүй."],
    ],
    [
      ["折衷案 is…", "折衷案 бол…", ["a compromise proposal", "a final decision", "a protest", "a vote"], 0],
      ["「つまり、〜という ことでしょうか」 is used to…", "「つまり、〜という ことでしょうか」-г… хэрэглэнэ", ["check that you understood", "end the meeting", "insult someone", "change the topic"], 0],
      ["Japanese meetings especially value…", "Японы хурал ялангуяа… -г эрхэмлэдэг", ["consensus building", "winning arguments", "speed only", "silence only"], 0],
      ["A polite way to disagree begins…", "Эелдгээр санал зөрөлдөх нь… -ээр эхэлнэ", ["おっしゃる ことは よく 分かります。ただ…", "違います！", "ダメです", "知りません"], 0],
    ],
  ),
  L(
    "jc2-final-test",
    ["C2 final test", "C2 эцсийн шалгалт"],
    ["Twelve questions across the whole level.", "Бүх түвшнийг хамарсан арван хоёр асуулт."],
    20,
    [
      T(
        "Before you start",
        "Эхлэхийн өмнө",
        "This test covers the history of the script, classical grammar, poetry and literature, aesthetics, rhetoric, keigo, specialist Japanese and translation. Aim for 9 out of 12 or more. Review any module where you miss a question.",
        "Энэ шалгалт бичгийн түүх, сонгодог дүрэм, яруу найраг ба уран зохиол, гоо зүй, уран илтгэл, хүндэтгэлийн хэл, мэргэжлийн япон хэл, орчуулгыг хамарна. 12-оос 9 буюу түүнээс дээш оноо авахыг зорь. Алдсан асуултынхаа модулийг давт.",
      ),
    ],
    [
      ["総復習", "соофүкүшюү", "complete review", "бүрэн давтлага"],
      ["到達", "тоотацү", "attainment", "хүрэх"],
      ["熟達", "жюкүтацү", "mastery", "төгс эзэмшил"],
      ["振り返る", "фүрикаэрү", "to look back", "эргэн харах"],
      ["自信", "жишин", "confidence", "өөртөө итгэх итгэл"],
      ["生涯学習", "шёогай гакүшюү", "lifelong learning", "насан туршийн суралцахуй"],
    ],
    [
      ["これまでの 学びを 振り返ろう。", "корэмадэ но манаби о фүрикаэроо.", "Өнөөг хүртэлх суралцсанаа эргэн харъя."],
      ["C2は 熟達した 使い手の レベルだ。", "шии цү ва жюкүтацү шита цүкаитэ но рэбэрү да.", "C2 бол төгс эзэмшсэн хэрэглэгчийн түвшин."],
      ["言葉の 学びは 生涯 続く。", "котоба но манаби ва шёогай цүзүкү.", "Хэлний суралцахуй насан турш үргэлжилнэ."],
    ],
    [
      ["万葉仮名 used kanji mainly for their…", "万葉仮名 ханзыг голдуу… -ыг нь ашигласан", ["sound", "meaning only", "shape as pictures", "stroke count"], 0],
      ["In kakari-musubi, こそ is followed by…", "Какари-мүсүбид こそ-гийн дараа…", ["已然形", "連体形", "終止形", "命令形"], 0],
      ["The Hyakunin Isshu is linked with…", "«Хякүнин иссюү» нь… -тэй холбоотой", ["Fujiwara no Teika", "Sen no Rikyū", "Naka Michiyo", "Zeami"], 0],
      ["もののあはれ was defined by…", "もののあはれ-г… тодорхойлсон", ["Motoori Norinaga", "Natsume Sōseki", "Bashō", "Nishida Kitarō"], 0],
      ["幽玄 is the ideal of…", "幽玄 бол… -ын туйлын зорилго", ["Noh theatre", "sumo", "rakugo", "manga"], 0],
      ["The correct form of おっしゃられる is…", "おっしゃられる-гийн зөв хэлбэр…", ["おっしゃる", "言われられる", "申される", "おっしゃらせる"], 0],
      ["拝啓 is closed with…", "拝啓-г… -аар хаадаг", ["敬具", "草々", "前略", "拝復"], 0],
      ["In 「A若しくはB又はC」, the outer “or” is…", "「A若しくはB又はC」-д гадна талын «эсвэл»…", ["又は", "若しくは", "及び", "並びに"], 0],
      ["「遺憾の意を表明する」 is…", "「遺憾の意を表明する」 бол…", ["regret without an apology", "a full apology", "thanks", "a joke"], 0],
      ["増収増益 means…", "増収増益 гэдэг нь…", ["higher sales and higher profit", "lower sales and profit", "higher sales, lower profit", "no change"], 0],
      ["Japanese subtitles usually allow about…", "Японы хадмал ихэвчлэн… зөвшөөрдөг", ["4 characters per second", "20 characters per second", "1 character per second", "unlimited text"], 0],
      ["『成吉思汗実録』 (1907) is…", "『成吉思汗実録』 (1907) бол…", ["the first Japanese translation of the Secret History", "a haiku collection", "a sumo record", "a modern novel"], 0],
    ],
  ),
  L(
    "jc2-beyond-c2",
    ["Beyond C2", "C2-оос цааш"],
    ["Teaching, translating and a lifetime with Japanese.", "Багшлах, орчуулах, насан туршдаа япон хэлтэй байх."],
    12,
    [
      T(
        "Where to go next",
        "Дараа нь хаашаа",
        "There is no JLPT level above N1, so after C2 people show their Japanese through work and other qualifications:\n• 日本語教育能力検定試験 — the exam for Japanese language teachers. Since April 2024 Japan also has a national qualification, 登録日本語教員 (registered Japanese language teacher).\n• BJT ビジネス日本語能力テスト — business Japanese.\n• Translation and interpreting: start with tourism, business documents and subtitles, then build towards literature.\n• Study in Japan: graduate schools and scholarships such as the Japanese government (MEXT, 国費留学) scholarship.\n\nKeep your Japanese alive: read one 新書 (a short non-fiction paperback) a month, listen to radio and podcasts, and translate something Mongolian into Japanese — few people in the world can.",
        "JLPT-д N1-ээс дээш түвшин байхгүй тул C2-оос хойш хүмүүс япон хэлээ ажил, бусад мэргэшлээр харуулдаг:\n• 日本語教育能力検定試験 — япон хэлний багшийн шалгалт. 2024 оны 4-р сараас Японд 登録日本語教員 (бүртгэлтэй япон хэлний багш) гэсэн улсын мэргэшил бий болсон.\n• BJT ビジネス日本語能力テスト — бизнесийн япон хэл.\n• Бичгийн болон аман орчуулга: аялал жуулчлал, бизнесийн баримт, хадмалаас эхэлж, уран зохиол руу ахи.\n• Японд суралцах: магистр, докторантур, Японы засгийн газрын (MEXT, 国費留学) тэтгэлэг зэрэг.\n\nЯпон хэлээ амьд байлга: сард нэг 新書 (богино баримтат ном) унш, радио, подкаст сонс, монгол зүйлийг япон хэлэнд орчуул — дэлхийд үүнийг чаддаг хүн цөөхөн.",
      ),
      N("おめでとうございます！ You have finished the Japanese course from A1 to C2. 七転び八起き — keep going.", "おめでとうございます！ Та япон хэлний A1-ээс C2 хүртэлх сургалтыг дуусгалаа. 七転び八起き — долоо унаад найм босно, үргэлжлүүлээрэй."),
    ],
    [
      ["日本語教師", "нихонго кёоши", "Japanese language teacher", "япон хэлний багш"],
      ["国費留学", "кокүхи рюүгакү", "government-funded study abroad", "засгийн газрын тэтгэлгээр суралцах"],
      ["新書", "шиншо", "short non-fiction paperback", "богино баримтат ном"],
      ["通訳", "цүүяку", "interpreting, interpreter", "аман орчуулга"],
      ["翻訳家", "хон-якүка", "translator", "орчуулагч"],
      ["七転び八起き", "нанакороби якиоки", "fall seven times, rise eight", "долоо унаад найм босох"],
    ],
    [
      ["将来は 日本語教師に なりたい。", "шёорай ва нихонго кёоши ни наритай.", "Ирээдүйд япон хэлний багш болмоор байна."],
      ["モンゴル文学を 日本語に 翻訳する 夢が ある。", "монгору бүнгакү о нихонго ни хон-яку сүрү юмэ га арү.", "Монгол уран зохиолыг япон хэлэнд орчуулах мөрөөдөлтэй."],
      ["七転び八起きの 精神で 頑張ろう。", "нанакороби якиоки но сэйшин дэ ганбароо.", "Долоо унаад найм босох сэтгэлээр хичээе."],
    ],
    [
      ["Above JLPT N1 there is…", "JLPT N1-ээс дээш…", ["no higher JLPT level", "N0", "N1+", "a C3 test"], 0],
      ["登録日本語教員 is…", "登録日本語教員 бол…", ["a national qualification for Japanese teachers", "a business test", "a scholarship", "a dictionary"], 0],
      ["国費留学 refers to…", "国費留学 нь… -г хэлнэ", ["study abroad funded by the Japanese government", "private tourism", "a language app", "a university entrance exam"], 0],
      ["七転び八起き means…", "七転び八起き гэдэг нь…", ["fall seven times, get up eight", "seven days a week", "eight languages", "a lucky number"], 0],
    ],
  ),
];

export const japaneseC2Part5: Module[] = [
  mod(9, "literary-translation", bi("Literary translation", "Уран зохиолын орчуулга"), bi("Haiku, puns and rakugo, role language and onomatopoeia, subtitling and Mongolian into Japanese.", "Хайку, үгийн тоглоом ба ракүго, дүрийн хэл ба дуу дуурайх үг, хадмал, монголоос япон руу."), m9),
  mod(10, "review-and-assessment", bi("Review and assessment", "Давтлага ба үнэлгээ"), bi("Summary writing, critical reading, chairing and mediation, the final test and life beyond C2.", "Хураангуй бичих, шүүмжлэлтэй унших, хурал удирдах ба зуучлах, эцсийн шалгалт, C2-оос цаашх амьдрал."), m10),
];
