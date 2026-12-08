import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/* Chinese (Mandarin) — C1 (Advanced), modules 7–8, for Mongolian speakers. DRAFT until reviewed by a Chinese teacher. Reading = pinyin. */

/* ───────────── Module 7: Literature and classical Chinese ───────────── */

const m7 = [
  L(
    "zc1-classical-particles",
    ["Classical Chinese: 之, 乎, 者, 也, 而", "Эртний хятад хэл: 之, 乎, 者, 也, 而"],
    ["Recognise the five classical words that still appear in idioms, signs and essays.", "成语, тэмдэг, эсээнд одоо ч гардаг эртний таван үгийг таних."],
    25,
    [
      T(
        "Why learn a little 文言文?",
        "Яагаад бага зэрэг 文言文 сурах вэ?",
        "文言文 (classical Chinese) was the written language for over two thousand years. Modern Chinese still uses its words in 成语, formal writing and set phrases, so a C1 reader needs the basics. The joking phrase 之乎者也 ('zhi, hu, zhe, ye') describes pedantic, old-fashioned talk, and lists the most famous particles.\n\n之 = 的 (of) or 'it/him': 赤子之心 (the heart of a child), 总之 (in short). 乎 = 吗 / 呢 (question) or 于: 不亦乐乎 (isn't it a joy?), 在乎 (to care about). 者 = 'one who…': 记者 (journalist), 读者 (reader), 学者 (scholar). 也 = 'is' at the end of a statement (not 'also'!): 非不能也，是不为也 (it is not that one cannot, it is that one does not). 而 = and / but / yet: 学而时习之 (learn and practise it regularly), 而且, 然而.",
        "文言文 (эртний бичгийн хятад хэл) хоёр мянга гаруй жил бичгийн хэл байсан. Орчин үеийн хятад хэл түүний үгсийг 成语, албан бичиг, тогтмол хэллэгт хэрэглэсээр байгаа тул C1 уншигчид үндсийг нь мэдэх хэрэгтэй. 之乎者也 гэсэн шоглосон хэллэг нь номхон, хуучинсаг яриаг тодорхойлдог бөгөөд хамгийн алдартай сул үгсийг жагсаадаг.\n\n之 = 的 (-ын) эсвэл «үүнийг/түүнийг»: 赤子之心 (хүүхдийн цагаан сэтгэл), 总之 (товчхондоо). 乎 = 吗 / 呢 (асуулт) эсвэл 于: 不亦乐乎 (баяр хөөр биш гэж үү?), 在乎 (тоох, анхаарах). 者 = «…-сан хүн»: 记者 (сэтгүүлч), 读者 (уншигч), 学者 (эрдэмтэн). 也 = мэдэгдлийн төгсгөлд «болно, юм» (мөн гэсэн утга биш!): 非不能也，是不为也 (чадахгүй байгаа юм биш, хийхгүй байгаа юм). 而 = ба / гэвч / харин: 学而时习之 (сураад цаг тухайд нь давтах), 而且, 然而.",
      ),
      T(
        "Where you meet them today",
        "Өнөөдөр хаана тааралдах вэ",
        "You have already used classical grammar in this course: 所 and 其 (Module 1), 者 in notices, 之 in 之所以 and 之日起. Many 成语 keep classical word order: 一举两得 (one action, two gains), 自相矛盾 (self-contradictory), 塞翁失马 (a loss may turn out to be a blessing).\n\nThe opening of the Analects of Confucius (论语) is the most famous classical sentence: 学而时习之，不亦说乎？ (Is it not a pleasure to learn and to practise regularly what you have learned?). Here 说 is read yuè and means 悦 (pleased).",
        "Та энэ курст эртний дүрмийг аль хэдийн хэрэглэсэн: 所 ба 其 (1-р модуль), зар дахь 者, 之所以 ба 之日起 дахь 之. Олон 成语 эртний үгийн дарааллыг хадгалдаг: 一举两得 (нэг үйлдлээр хоёр ашиг), 自相矛盾 (өөртэйгөө зөрчилдсөн), 塞翁失马 (алдагдал ч буян болж мэднэ).\n\nКүнзийн «Шүүн яриа» (论语)-ны эхлэл бол хамгийн алдартай эртний өгүүлбэр: 学而时习之，不亦说乎？ (Сурсан зүйлээ цаг тухайд нь давтах нь баяр биш гэж үү?). Энд 说-г yuè гэж уншиж, 悦 (баярлах) гэсэн утгатай.",
      ),
      N("In classical Chinese one character is usually one word; in modern Chinese most words have two characters. That is why 文言文 feels so compact.", "Эртний хятад хэлэнд нэг ханз ихэвчлэн нэг үг; орчин үеийн хятад хэлэнд ихэнх үг хоёр ханзтай. Тиймээс 文言文 маш нягт санагддаг."),
    ],
    [
      ["文言文", "wényánwén", "classical Chinese", "эртний бичгийн хятад хэл"],
      ["之", "zhī", "of; it (classical)", "-ын; үүнийг (эртний)"],
      ["乎", "hū", "question particle (classical)", "асуултын сул үг (эртний)"],
      ["者", "zhě", "one who…", "…-сан хүн"],
      ["而", "ér", "and, but, yet", "ба, гэвч, харин"],
      ["论语", "Lúnyǔ", "the Analects of Confucius", "Күнзийн «Шүүн яриа»"],
    ],
    [
      ["总之，这次活动很成功。", "Zǒngzhī, zhè cì huódòng hěn chénggōng.", "Товчхондоо энэ арга хэмжээ амжилттай болов."],
      ["学而时习之，不亦说乎？", "Xué ér shí xí zhī, bú yì yuè hū?", "Сурсан зүйлээ цаг тухайд нь давтах нь баяр биш гэж үү?"],
      ["我不在乎别人怎么说。", "Wǒ bú zàihu biérén zěnme shuō.", "Бусад хүн юу гэх нь надад хамаагүй."],
    ],
    [
      ["In classical Chinese, 也 at the end of a sentence means…", "Эртний хятад хэлэнд өгүүлбэрийн төгсгөлд 也 нь…", ["also", "a statement marker, 'it is'", "a question", "a plural"], 1],
      ["What does 者 mean in 读者?", "读者 дахь 者 юу гэсэн утгатай вэ?", ["book", "one who", "place", "time"], 1],
      ["Which word means 'in short'?", "Аль үг «товчхондоо» гэсэн утгатай вэ?", ["在乎", "总之", "而且", "学者"], 1],
      ["In 学而时习之，不亦说乎, 说 is read…", "学而时习之，不亦说乎-д 说-г … гэж уншина", ["shuō", "shuì", "yuè", "tuō"], 2],
    ],
  ),
  L(
    "zc1-li-bai-poem",
    ["A Tang poem: Li Bai's 'Quiet Night Thoughts'", "Тан улсын шүлэг: Ли Байн «Нам гүм шөнийн бодол»"],
    ["Read, understand and recite the most famous Chinese poem.", "Хамгийн алдартай хятад шүлгийг уншиж, ойлгож, цээжлэх."],
    25,
    [
      T(
        "静夜思 by 李白 (701–762)",
        "李白-ын 静夜思 (701–762)",
        "床前明月光，\n疑是地上霜。\n举头望明月，\n低头思故乡。\n\nchuáng qián míng yuè guāng,\nyí shì dì shàng shuāng.\njǔ tóu wàng míng yuè,\ndī tóu sī gùxiāng.\n\nBefore my bed, bright moonlight;\nI wonder if it is frost on the ground.\nI raise my head and gaze at the bright moon,\nI lower my head and think of my home town.",
        "Үгчилсэн орчуулга:\nОрны минь өмнө тунгалаг сарны гэрэл,\nГазар дээрх цан болов уу гэж эргэлзэнэ.\nТолгойгоо өндийлгөн гэгээн сарыг ширтээд,\nТолгойгоо гудайлган төрсөн нутгаа санана.\n\nЭнэ шүлгийг Хятадын бараг бүх хүүхэд цээжээр мэддэг. Ли Бай (李白) бол Тан улсын (唐朝) хамгийн алдартай яруу найрагчдын нэг, «яруу найргийн бурхан» (诗仙) гэж нэрлэгддэг.",
      ),
      T(
        "How the poem works",
        "Шүлэг хэрхэн бүтсэн бэ",
        "This is a 五言绝句: four lines of five characters. Lines 2 and 4 rhyme (霜 shuāng, 乡 xiāng). Lines 3 and 4 are a perfect parallel pair (对仗): 举头 / 低头 (raise the head / lower the head), 望 / 思 (gaze / think), 明月 / 故乡 (bright moon / home town). The movement of the head mirrors the movement of the mind, from the sky to the home far away.\n\nThe moon is the classic symbol of homesickness in Chinese culture: people far apart look at the same moon. Classical words: 疑 = 怀疑 (to suspect, wonder), 举 = 抬 (to lift), 思 = 想念 (to miss).",
        "Энэ бол 五言绝句: тус бүр таван ханзтай дөрвөн мөр. 2, 4-р мөр холбоцтой (霜 shuāng, 乡 xiāng). 3, 4-р мөр төгс зэрэгцээ хос (对仗): 举头 / 低头 (толгой өргөх / гудайлгах), 望 / 思 (ширтэх / санах), 明月 / 故乡 (гэгээн сар / төрсөн нутаг). Толгойн хөдөлгөөн оюун санааны хөдөлгөөнийг тусгаж, тэнгэрээс алс холын нутаг руу шилждэг.\n\nСар бол хятад соёлд нутгаа санахын сонгодог бэлгэдэл: хол байгаа хүмүүс нэг сарыг хардаг. Эртний үгс: 疑 = 怀疑 (сэжиглэх, эргэлзэх), 举 = 抬 (өргөх), 思 = 想念 (санах).",
      ),
      N("Mongolian poetry also loves parallel lines and the moon over the steppe. Try writing two parallel lines of your own about your home.", "Монгол яруу найраг ч зэрэгцээ мөр, тал нутгийн сарыг их хайрладаг. Нутгийнхаа тухай өөрөө хоёр зэрэгцээ мөр бичээд үзээрэй."),
    ],
    [
      ["明月", "míngyuè", "bright moon", "гэгээн сар"],
      ["霜", "shuāng", "frost", "цан"],
      ["举头", "jǔ tóu", "to raise one's head", "толгой өргөх"],
      ["故乡", "gùxiāng", "home town, native place", "төрсөн нутаг"],
      ["诗人", "shīrén", "poet", "яруу найрагч"],
      ["对仗", "duìzhàng", "parallelism (in poetry)", "зэрэгцээ хос"],
    ],
    [
      ["每到中秋节，在外地的人都会思念故乡。", "Měi dào Zhōngqiū Jié, zài wàidì de rén dōu huì sīniàn gùxiāng.", "Намрын дунд сарын баяр болгонд хол байгаа хүмүүс нутгаа санадаг."],
      ["李白是唐代最有名的诗人之一。", "Lǐ Bái shì Tángdài zuì yǒumíng de shīrén zhī yī.", "Ли Бай бол Тан улсын хамгийн алдартай яруу найрагчдын нэг."],
      ["举头望明月，低头思故乡。", "Jǔ tóu wàng míng yuè, dī tóu sī gùxiāng.", "Толгойгоо өндийлгөн гэгээн сарыг ширтээд, толгойгоо гудайлган нутгаа санана."],
    ],
    [
      ["What does the poet first think the moonlight is?", "Яруу найрагч сарны гэрлийг эхлээд юу гэж бодсон бэ?", ["Snow", "Frost on the ground", "A lamp", "Water"], 1],
      ["How many characters are in each line?", "Мөр бүр хэдэн ханзтай вэ?", ["Four", "Five", "Six", "Seven"], 1],
      ["Which pair shows parallelism (对仗)?", "Аль хос зэрэгцээ хос (对仗)-ыг харуулж байна вэ?", ["床前 / 地上", "明月光 / 地上霜", "举头 / 低头", "疑是 / 思故乡"], 2],
      ["What does the moon symbolise here?", "Энд сар юуг бэлгэдэж байна вэ?", ["Wealth", "Love", "Homesickness", "Danger"], 2],
    ],
  ),
  L(
    "zc1-lu-xun",
    ["Lu Xun and modern literature", "Лу Шүнь ба орчин үеийн уран зохиол"],
    ["Meet the father of modern Chinese literature and his famous lines.", "Орчин үеийн хятад уран зохиолын эцэг болон түүний алдартай мөрүүдтэй танилцах."],
    25,
    [
      T(
        "Lu Xun (鲁迅, 1881–1936)",
        "Лу Шүнь (鲁迅, 1881–1936)",
        "Lu Xun gave up medicine to become a writer, because he believed China needed to heal people's minds more than their bodies. In 1918 he published 狂人日记 (Diary of a Madman), one of the first major stories written in 白话 (modern vernacular Chinese) instead of classical Chinese. His other famous works include 阿Q正传 (The True Story of Ah Q), a satire of self-deception, and 故乡 (My Old Home).\n\nHis style is sharp, ironic and critical of society. Many of his phrases have entered everyday language: 阿Q精神 ('Ah Q spirit', explaining away every defeat as a victory).",
        "Лу Шүнь Хятадад хүмүүсийн биеэс илүү оюун санааг эмчлэх хэрэгтэй гэж үзэн анагаах ухаанаа орхиж зохиолч болсон. 1918 онд тэрээр эртний бичгийн хэлээр биш, 白话 (орчин үеийн ярианы хятад хэл)-аар бичсэн анхны томоохон өгүүллэгүүдийн нэг болох 狂人日记 (Галзуугийн тэмдэглэл)-ийг хэвлүүлсэн. Түүний бусад алдартай бүтээл: өөрийгөө хуурахыг шоолсон 阿Q正传 (А Кьюгийн үнэн түүх), 故乡 (Төрсөн нутаг).\n\nТүүний хэв маяг хурц, егөөдөлтэй, нийгмийг шүүмжилсэн. Түүний олон хэллэг өдөр тутмын хэлэнд орсон: 阿Q精神 («А Кьюгийн сэтгэлгээ» — ялагдал бүрийг ялалт гэж тайлбарлах).",
      ),
      T(
        "The last lines of 'My Old Home'",
        "«Төрсөн нутаг»-ийн сүүлийн мөрүүд",
        "希望是本无所谓有，无所谓无的。这正如地上的路；其实地上本没有路，走的人多了，也便成了路。\n\n'Hope cannot be said to exist, nor can it be said not to exist. It is just like roads across the earth; for actually the earth had no roads to begin with, but when many people walk the same way, a road is made.'\n\nNotice the classical touches: 本 (originally), 无所谓 (cannot be called), 便 (= 就). The last sentence is quoted everywhere, from school essays to business speeches, to say that progress comes from people trying.",
        "Орчуулга: «Найдвар гэдэг байна гэж ч хэлж болохгүй, байхгүй гэж ч хэлж болохгүй зүйл. Энэ яг л газар дээрх зам шиг; үнэндээ газар дээр анхнаасаа зам байгаагүй, олон хүн явсаар зам болсон юм.»\n\nЭртний хэлний шинжийг анзаар: 本 (анхнаасаа), 无所谓 (… гэж нэрлэж болохгүй), 便 (= 就). Сүүлийн өгүүлбэрийг сургуулийн эсээнээс бизнесийн илтгэл хүртэл хаа сайгүй иш татаж, дэвшил хүмүүсийн хичээл зүтгэлээс үүсдэг гэдгийг хэлдэг.",
      ),
      N("Lu Xun's works are in the public domain and taught in every Chinese middle school; quoting him well impresses Chinese readers.", "Лу Шүнийн бүтээлүүд нийтийн өмч бөгөөд Хятадын дунд сургууль бүрт заагддаг; түүнийг зөв иш татах нь хятад уншигчдад сайн сэтгэгдэл төрүүлнэ."),
    ],
    [
      ["鲁迅", "Lǔ Xùn", "Lu Xun (writer)", "Лу Шүнь (зохиолч)"],
      ["白话", "báihuà", "vernacular (modern written) Chinese", "ярианы хэлээр бичсэн хятад хэл"],
      ["小说", "xiǎoshuō", "novel, story", "роман, өгүүллэг"],
      ["讽刺", "fěngcì", "satire; to satirise", "егөөдөл"],
      ["希望", "xīwàng", "hope", "найдвар"],
      ["便", "biàn", "then (written = 就)", "тэгээд (бичгийн = 就)"],
    ],
    [
      ["其实地上本没有路，走的人多了，也便成了路。", "Qíshí dìshang běn méiyǒu lù, zǒu de rén duō le, yě biàn chéng le lù.", "Үнэндээ газар дээр анхнаасаа зам байгаагүй, олон хүн явсаар зам болсон юм."],
      ["鲁迅原来是学医的。", "Lǔ Xùn yuánlái shì xué yī de.", "Лу Шүнь анх анагаах ухаан сурч байсан."],
      ["这篇小说讽刺了当时的社会。", "Zhè piān xiǎoshuō fěngcì le dāngshí de shèhuì.", "Энэ өгүүллэг тухайн үеийн нийгмийг егөөдсөн."],
    ],
    [
      ["What did Lu Xun study before becoming a writer?", "Лу Шүнь зохиолч болохоосоо өмнө юу сурч байсан бэ?", ["Law", "Medicine", "Engineering", "Music"], 1],
      ["Diary of a Madman was important because it was written in…", "«Галзуугийн тэмдэглэл» … бичигдсэн учраас чухал", ["English", "classical Chinese", "vernacular Chinese (白话)", "Mongolian"], 2],
      ["What does 阿Q精神 describe?", "阿Q精神 юуг тодорхойлдог вэ?", ["Hard work", "Explaining every defeat as a victory", "Love of home", "Generosity"], 1],
      ["In 走的人多了，也便成了路, 便 means…", "走的人多了，也便成了路-д 便 нь…", ["convenient", "cheap", "then (= 就)", "toilet"], 2],
    ],
  ),
  L(
    "zc1-rhetorical-devices",
    ["Rhetorical devices: 比喻, 拟人, 排比, 夸张", "Уран илэрхийллийн хэрэгсэл: 比喻, 拟人, 排比, 夸张"],
    ["Name and use the main figures of speech taught in Chinese schools.", "Хятадын сургуульд заадаг гол уран дүрслэлийг нэрлэж, хэрэглэх."],
    25,
    [
      T(
        "Four figures every Chinese student knows",
        "Хятад сурагч бүрийн мэддэг дөрвөн дүрслэл",
        "比喻 (metaphor / simile) compares one thing to another with 像, 好像, 仿佛, 如同 or directly: 时间像流水一样 (time is like flowing water). 拟人 (personification) gives human actions to things: 春风轻轻地抚摸着大地 (the spring wind gently strokes the earth). 排比 (parallelism) uses three or more phrases with the same structure: 我们要爱护草原，爱护河流，爱护每一片蓝天. 夸张 (hyperbole) exaggerates: 他的声音大得能把屋顶掀翻 (his voice is loud enough to lift the roof).\n\nChinese exams ask students to name these (这句话用了什么修辞手法？) and to use them in essays.",
        "比喻 (зүйрлэл) нь нэг зүйлийг нөгөөтэй 像, 好像, 仿佛, 如同-оор эсвэл шууд харьцуулна: 时间像流水一样 (цаг хугацаа урсах ус шиг). 拟人 (хүншүүлэх) нь эд зүйлд хүний үйлдэл өгнө: 春风轻轻地抚摸着大地 (хаврын салхи газар шороог зөөлхөн илбэнэ). 排比 (зэрэгцүүлэл) нь ижил бүтэцтэй гурав ба түүнээс дээш хэллэг хэрэглэнэ: 我们要爱护草原，爱护河流，爱护每一片蓝天 (Бид тал нутгаа, гол мөрнөө, хөх тэнгэр бүрээ хайрлах ёстой). 夸张 (хэтрүүлэл) хэтрүүлнэ: 他的声音大得能把屋顶掀翻 (түүний хоолой дээврийг хуулах шахам чанга).\n\nХятад шалгалтад сурагчдаас эдгээрийг нэрлэхийг (这句话用了什么修辞手法？ — энэ өгүүлбэрт ямар уран илэрхийллийн хэрэгсэл хэрэглэсэн бэ?) болон эсээнд хэрэглэхийг шаарддаг.",
      ),
      T(
        "Using them in your writing",
        "Бичвэртээ хэрэглэх",
        "One good 比喻 or 排比 can lift an essay. A 排比 is especially effective at the start or end: 读书可以开阔眼界，读书可以丰富知识，读书可以陶冶情操 (Reading broadens the mind, enriches knowledge and cultivates character). Keep images fresh and connected to your topic; Mongolian images (the steppe, the horse, the blue sky) work well and make your text personal.\n\n仿佛 (as if) is more literary than 好像: 草原仿佛一片绿色的海洋 (the grassland is like a green ocean).",
        "Нэг сайн 比喻 эсвэл 排比 эсээг дээшлүүлж чадна. 排比 эхэнд эсвэл төгсгөлд ялангуяа үр дүнтэй: 读书可以开阔眼界，读书可以丰富知识，读书可以陶冶情操 (Ном унших нь алсын харааг тэлж, мэдлэгийг баяжуулж, зан чанарыг төлөвшүүлнэ). Дүрслэлээ шинэлэг, сэдэвтэйгээ холбоотой байлга; Монголын дүр зураг (тал нутаг, морь, хөх тэнгэр) сайн тохирч, бичвэрийг тань хувийн өнгөтэй болгоно.\n\n仿佛 (… мэт) нь 好像-аас илүү уран зохиолын: 草原仿佛一片绿色的海洋 (тал нутаг ногоон далай мэт).",
      ),
      N("修辞 (rhetoric) + 手法 (technique) = 修辞手法. Learn the four names; they appear in every Chinese reading test.", "修辞 (уран илэрхийлэл) + 手法 (арга) = 修辞手法. Дөрвөн нэрийг цээжил; хятад унших шалгалт бүрт гардаг."),
    ],
    [
      ["比喻", "bǐyù", "metaphor, simile", "зүйрлэл"],
      ["拟人", "nǐrén", "personification", "хүншүүлэх"],
      ["排比", "páibǐ", "parallelism (three or more)", "зэрэгцүүлэл"],
      ["夸张", "kuāzhāng", "hyperbole, exaggeration", "хэтрүүлэл"],
      ["仿佛", "fǎngfú", "as if, like (literary)", "… мэт"],
      ["修辞手法", "xiūcí shǒufǎ", "rhetorical device", "уран илэрхийллийн хэрэгсэл"],
    ],
    [
      ["草原仿佛一片绿色的海洋。", "Cǎoyuán fǎngfú yí piàn lǜsè de hǎiyáng.", "Тал нутаг ногоон далай мэт."],
      ["小鸟在枝头唱着欢快的歌。", "Xiǎoniǎo zài zhītóu chàngzhe huānkuài de gē.", "Бяцхан шувуу мөчир дээр хөгжилтэй дуу дуулна."],
      ["他饿得能吃下一头牛。", "Tā è de néng chī xià yì tóu niú.", "Тэр нэг үхэр идчих шахам өлсчээ."],
    ],
    [
      ["小鸟在枝头唱着欢快的歌 uses…", "小鸟在枝头唱着欢快的歌-д … хэрэглэсэн", ["夸张", "拟人", "排比", "对仗"], 1],
      ["他饿得能吃下一头牛 uses…", "他饿得能吃下一头牛-д … хэрэглэсэн", ["比喻", "拟人", "夸张", "排比"], 2],
      ["How many parallel phrases does a 排比 usually have?", "排比 ихэвчлэн хэдэн зэрэгцээ хэллэгтэй байдаг вэ?", ["One", "Two", "Three or more", "None"], 2],
      ["Which word is a literary 'as if'?", "Аль үг уран зохиолын «… мэт» вэ?", ["仿佛", "简直", "未必", "据说"], 0],
    ],
  ),
  L(
    "zc1-book-review",
    ["Writing a book review (书评)", "Номын шүүмж (书评) бичих"],
    ["Summarise, analyse and evaluate a book or film in Chinese.", "Ном эсвэл киног хятадаар хураангуйлах, задлан шинжлэх, үнэлэх."],
    30,
    [
      T(
        "The structure of a review",
        "Шүүмжийн бүтэц",
        "A 书评 (book review) or 影评 (film review) has four parts. 1. Introduction: title, author, genre. 《故乡》是鲁迅于1921年创作的短篇小说. 2. Summary (内容简介): 小说讲述了…的故事 (the story tells of…), 主人公 (protagonist), 情节 (plot). 3. Analysis: 主题 (theme), 人物形象 (characterisation), 语言风格 (style), 作者通过…表达了… (through…, the author expresses…). 4. Evaluation: 这部作品值得一读 (worth reading), 美中不足的是… (the only flaw is…), 我推荐给…的读者.\n\nUse 通过…表达/反映/揭示了… to connect form and meaning: 作者通过人物的对话，反映了当时农村的贫困 (Through the characters' dialogue, the author reflects the poverty of the countryside at that time).",
        "书评 (номын шүүмж) эсвэл 影评 (киноны шүүмж) дөрвөн хэсэгтэй. 1. Оршил: нэр, зохиолч, төрөл. 《故乡》是鲁迅于1921年创作的短篇小说 (Төрсөн нутаг бол Лу Шүнийн 1921 онд бичсэн богино өгүүллэг). 2. Хураангуй (内容简介): 小说讲述了…的故事 (өгүүллэг …-ийн түүхийг өгүүлдэг), 主人公 (гол дүр), 情节 (үйл явдал). 3. Задлан шинжилгээ: 主题 (сэдэв), 人物形象 (дүрийн дүрслэл), 语言风格 (хэлний хэв маяг), 作者通过…表达了… (зохиолч …-аар дамжуулан …-г илэрхийлсэн). 4. Үнэлгээ: 这部作品值得一读 (уншихад үнэ цэнэтэй), 美中不足的是… (цорын ганц дутагдал нь…), 我推荐给…的读者 (… уншигчдад санал болгож байна).\n\n通过…表达/反映/揭示了…-г хэлбэр ба утгыг холбоход хэрэглэ: 作者通过人物的对话，反映了当时农村的贫困 (Зохиолч дүрүүдийн яриагаар дамжуулан тухайн үеийн хөдөөгийн ядуурлыг тусгасан).",
      ),
      T(
        "A short model review",
        "Богино жишээ шүүмж",
        "《故乡》是鲁迅的一篇短篇小说。小说讲述了“我”回到阔别二十年的故乡，与童年好友闰土重逢的故事。小时候的闰土活泼勇敢，而二十年后的他却变得麻木、拘谨，一声“老爷”让两人之间隔了一层“可悲的厚障壁”。作者通过闰土的变化，揭示了当时农民生活的艰难。小说语言朴素而深刻，结尾关于“路”的比喻更是发人深思。美中不足的是，对现代读者来说，部分词语略显陈旧。总的来说，这部作品值得一读。",
        "Орчуулга: «Төрсөн нутаг бол Лу Шүнийн богино өгүүллэг. Өгүүллэгт «би» хорин жил салсан төрсөн нутагтаа буцаж ирээд бага насны найз Рүньтүтэйгээ дахин уулзсан түүхийг өгүүлдэг. Бага байхдаа Рүньтү цовоо, зоригтой байсан бол хорин жилийн дараа мэдрэмжгүй, ичимхий болжээ; «эзэн минь» гэсэн ганц үг хоёрын хооронд «гунигт зузаан хана» босгов. Зохиолч Рүньтүгийн өөрчлөлтөөр дамжуулан тухайн үеийн тариачдын хүнд амьдралыг илчилсэн. Өгүүллэгийн хэл энгийн хэрнээ гүнзгий, төгсгөл дэх «зам»-ын зүйрлэл бол бүр ч бодлогошруулам. Цорын ганц дутагдал нь орчин үеийн уншигчдад зарим үг бага зэрэг хуучирсан санагддаг. Ерөнхийдөө энэ бүтээл уншихад үнэ цэнэтэй.»",
      ),
      N("发人深思 (thought-provoking) and 值得一读 (worth reading) are two safe, elegant phrases for any review.", "发人深思 (бодлогошруулам) ба 值得一读 (уншихад үнэ цэнэтэй) нь аливаа шүүмжид тохирох найдвартай, гоё хоёр хэллэг."),
    ],
    [
      ["书评", "shūpíng", "book review", "номын шүүмж"],
      ["情节", "qíngjié", "plot", "үйл явдал"],
      ["主人公", "zhǔréngōng", "protagonist", "гол дүр"],
      ["主题", "zhǔtí", "theme", "сэдэв, гол санаа"],
      ["揭示", "jiēshì", "to reveal, to expose", "илчлэх"],
      ["发人深思", "fā rén shēn sī", "thought-provoking", "бодлогошруулам"],
      ["美中不足", "měi zhōng bù zú", "a flaw in something otherwise good", "цорын ганц дутагдал"],
    ],
    [
      ["小说讲述了一个普通家庭的故事。", "Xiǎoshuō jiǎngshù le yí ge pǔtōng jiātíng de gùshi.", "Роман нэгэн энгийн гэр бүлийн түүхийг өгүүлдэг."],
      ["作者通过这个人物，表达了对自由的向往。", "Zuòzhě tōngguò zhège rénwù, biǎodá le duì zìyóu de xiàngwǎng.", "Зохиолч энэ дүрээр дамжуулан эрх чөлөөг хүсэмжлэхээ илэрхийлсэн."],
      ["美中不足的是，电影有点儿长。", "Měi zhōng bù zú de shì, diànyǐng yǒudiǎnr cháng.", "Цорын ганц дутагдал нь кино арай урт."],
    ],
    [
      ["In which part of a review do you write 小说讲述了…的故事?", "Шүүмжийн аль хэсэгт 小说讲述了…的故事 гэж бичих вэ?", ["Introduction", "Summary", "Evaluation", "Title"], 1],
      ["How did Runtu change, according to the model review?", "Жишээ шүүмжийн дагуу Рүньтү хэрхэн өөрчлөгдсөн бэ?", ["He became rich.", "He became numb and reserved.", "He moved to the city.", "He became a writer."], 1],
      ["What does 美中不足的是 introduce?", "美中不足的是 юуг оруулдаг вэ?", ["The main theme", "The plot", "A small flaw", "The author's name"], 2],
      ["Which phrase means 'thought-provoking'?", "Аль хэллэг «бодлогошруулам» гэсэн утгатай вэ?", ["值得一读", "主人公", "人物形象", "发人深思"], 3],
    ],
  ),
];

/* ───────────── Module 8: Economy and environment ───────────── */

const m8 = [
  L(
    "zc1-economy-vocabulary",
    ["The language of the economy", "Эдийн засгийн үг хэллэг"],
    ["Inflation, exchange rates, investment and trade.", "Инфляц, валютын ханш, хөрөнгө оруулалт, худалдаа."],
    25,
    [
      T(
        "Key terms",
        "Гол нэр томьёо",
        "经济增长 (economic growth), 国内生产总值 / GDP, 通货膨胀 (inflation; 通胀 for short), 物价 (prices of goods; 物价上涨 prices rise), 汇率 (exchange rate), 人民币 (yuan), 图格里克 (tögrög), 贬值 / 升值 (depreciate / appreciate), 投资 (investment), 进口 / 出口 (import / export), 贸易 (trade), 失业率 (unemployment rate), 就业 (employment).\n\nNews sentences: 今年图格里克对人民币汇率有所下降 (This year the tögrög's exchange rate against the yuan fell somewhat). 通胀导致物价上涨，老百姓的生活成本增加了 (Inflation pushed prices up and raised people's cost of living).",
        "经济增长 (эдийн засгийн өсөлт), 国内生产总值 / GDP (дотоодын нийт бүтээгдэхүүн), 通货膨胀 (инфляц; товчоор 通胀), 物价 (барааны үнэ; 物价上涨 үнэ өсөх), 汇率 (валютын ханш), 人民币 (юань), 图格里克 (төгрөг), 贬值 / 升值 (ханш унах / өсөх), 投资 (хөрөнгө оруулалт), 进口 / 出口 (импорт / экспорт), 贸易 (худалдаа), 失业率 (ажилгүйдлийн түвшин), 就业 (ажил эрхлэлт).\n\nМэдээний өгүүлбэр: 今年图格里克对人民币汇率有所下降 (Энэ жил төгрөгийн юаньтай харьцах ханш тодорхой хэмжээгээр суларсан). 通胀导致物价上涨，老百姓的生活成本增加了 (Инфляц үнийг өсгөж, ард иргэдийн амьжиргааны зардал нэмэгдсэн).",
      ),
      T(
        "Cause and effect in economics",
        "Эдийн засаг дахь шалтгаан, үр дагавар",
        "Economic writing chains causes: 导致 (to lead to, usually negative), 引起 (to cause, to give rise to), 促进 (to promote, positive), 拉动 (to drive, boost: 拉动经济增长), 带动 (to drive, lead along: 旅游业带动了当地经济). Opposite: 抑制 (to curb: 抑制通胀), 制约 (to restrict).\n\nA chain: 矿产品价格上涨，促进了出口，从而拉动了经济增长 (Rising mineral prices promoted exports and thereby boosted economic growth).",
        "Эдийн засгийн бичвэр шалтгааныг гинжилдэг: 导致 (хүргэх, ихэвчлэн сөрөг), 引起 (үүсгэх, дагуулах), 促进 (дэмжих, эерэг), 拉动 (хөтлөх, түлхэц өгөх: 拉动经济增长 эдийн засгийн өсөлтийг хөтлөх), 带动 (дагуулан хөгжүүлэх: 旅游业带动了当地经济 аялал жуулчлал орон нутгийн эдийн засгийг дагуулан хөгжүүлсэн). Эсрэг: 抑制 (хязгаарлах: 抑制通胀 инфляцыг дарах), 制约 (хязгаарлах, саатуулах).\n\nГинжин хэлхээ: 矿产品价格上涨，促进了出口，从而拉动了经济增长 (Эрдэс бүтээгдэхүүний үнэ өсөж, экспортыг дэмжиж, улмаар эдийн засгийн өсөлтийг хөтөлсөн).",
      ),
      N("贬值 / 升值 are about currency value; 涨价 / 降价 are about the price of goods. Don't mix them.", "贬值 / 升值 нь валютын үнэ цэнийн тухай; 涨价 / 降价 нь барааны үнийн тухай. Бүү холь."),
    ],
    [
      ["通货膨胀", "tōnghuò péngzhàng", "inflation", "инфляц"],
      ["汇率", "huìlǜ", "exchange rate", "валютын ханш"],
      ["贬值", "biǎnzhí", "to depreciate", "ханш унах"],
      ["投资", "tóuzī", "investment; to invest", "хөрөнгө оруулалт"],
      ["促进", "cùjìn", "to promote, to boost", "дэмжих"],
      ["导致", "dǎozhì", "to lead to (often bad)", "хүргэх"],
      ["失业率", "shīyèlǜ", "unemployment rate", "ажилгүйдлийн түвшин"],
    ],
    [
      ["旅游业带动了当地经济的发展。", "Lǚyóuyè dàidòng le dāngdì jīngjì de fāzhǎn.", "Аялал жуулчлал орон нутгийн эдийн засгийн хөгжлийг дагуулан хөгжүүлсэн."],
      ["央行采取措施抑制通货膨胀。", "Yāngháng cǎiqǔ cuòshī yìzhì tōnghuò péngzhàng.", "Төв банк инфляцыг дарах арга хэмжээ авав."],
      ["货币贬值导致进口商品涨价。", "Huòbì biǎnzhí dǎozhì jìnkǒu shāngpǐn zhǎngjià.", "Мөнгөн тэмдэгтийн ханш унаснаас импортын барааны үнэ өсөв."],
    ],
    [
      ["What is 汇率?", "汇率 гэж юу вэ?", ["interest rate", "exchange rate", "unemployment rate", "growth rate"], 1],
      ["Which verb is positive?", "Аль үйл үг эерэг вэ?", ["导致", "抑制", "促进", "制约"], 2],
      ["货币贬值 means…", "货币贬值 гэдэг нь…", ["the currency loses value", "prices go down", "salaries rise", "exports fall"], 0],
      ["Which word means 'to curb'?", "Аль үг «хязгаарлах, дарах» гэсэн утгатай вэ?", ["拉动", "带动", "促进", "抑制"], 3],
    ],
  ),
  L(
    "zc1-mongolia-china-trade",
    ["Mongolia–China trade and cooperation", "Монгол-Хятадын худалдаа, хамтын ажиллагаа"],
    ["Talk about borders, exports and cooperation between the two neighbours.", "Хоёр хөршийн хил, экспорт, хамтын ажиллагааны тухай ярих."],
    25,
    [
      T(
        "Two neighbours",
        "Хоёр хөрш",
        "中国是蒙古国最大的贸易伙伴 (China is Mongolia's largest trading partner). Most of Mongolia's exports go south: 煤炭 (coal), 铜精矿 (copper concentrate), 铁矿石 (iron ore), 羊绒 (cashmere) and 畜产品 (livestock products). Mongolia imports 日用品 (daily goods), 蔬菜水果, 建材 (building materials) and 机械 (machinery).\n\nBorder ports: 扎门乌德—二连浩特 (Zamyn-Üüd – Erenhot, rail and road), 嘎顺苏海图—甘其毛都 (Gashuunsukhait – Gants Mod, coal trucks). 口岸 means 'port of entry' and 通关 'customs clearance'.",
        "中国是蒙古国最大的贸易伙伴 (Хятад бол Монгол Улсын хамгийн том худалдааны түнш). Монголын экспортын ихэнх нь урагшаа явдаг: 煤炭 (нүүрс), 铜精矿 (зэсийн баяжмал), 铁矿石 (төмрийн хүдэр), 羊绒 (ноолуур), 畜产品 (мал аж ахуйн бүтээгдэхүүн). Монгол Улс 日用品 (өргөн хэрэглээний бараа), 蔬菜水果 (жимс ногоо), 建材 (барилгын материал), 机械 (машин механизм) импортолдог.\n\nХилийн боомтууд: 扎门乌德—二连浩特 (Замын-Үүд – Эрээн, төмөр зам ба авто зам), 嘎顺苏海图—甘其毛都 (Гашуунсухайт – Ганц мод, нүүрсний машин). 口岸 «боомт», 通关 «гаалийн бүрдүүлэлт».",
      ),
      T(
        "Talking about cooperation",
        "Хамтын ажиллагааны тухай ярих",
        "Diplomatic and business vocabulary: 合作 (cooperation), 互利 (mutual benefit), 睦邻友好 (good-neighbourly friendship), 基础设施 (infrastructure), 中蒙俄经济走廊 (the China–Mongolia–Russia Economic Corridor), 过度依赖 (over-dependence). Balanced statements: 两国经济互补性强 (the two economies complement each other strongly), 但蒙古国也希望实现出口多元化 (but Mongolia also hopes to diversify its exports).\n\n多元化 (diversification) is a key word in Mongolian economic debate: reducing dependence on one product and one market.",
        "Дипломат болон бизнесийн үгс: 合作 (хамтын ажиллагаа), 互利 (харилцан ашигтай), 睦邻友好 (сайн хөршийн найрамдал), 基础设施 (дэд бүтэц), 中蒙俄经济走廊 (Хятад-Монгол-Оросын эдийн засгийн коридор), 过度依赖 (хэт хамааралтай байдал). Тэнцвэртэй мэдэгдэл: 两国经济互补性强 (хоёр орны эдийн засаг бие биеэ нөхөх чадвар өндөр), 但蒙古国也希望实现出口多元化 (гэхдээ Монгол Улс экспортоо төрөлжүүлэхийг хүсч байна).\n\n多元化 (төрөлжилт) нь Монголын эдийн засгийн мэтгэлцээний гол үг: нэг бүтээгдэхүүн, нэг зах зээлээс хамааралтай байдлыг бууруулах.",
      ),
      N("口岸 (port of entry) is used for land borders too, not only seaports.", "口岸 (боомт) нь зөвхөн далайн боомт биш, хуурай замын хилд ч хэрэглэгдэнэ."),
    ],
    [
      ["贸易伙伴", "màoyì huǒbàn", "trading partner", "худалдааны түнш"],
      ["煤炭", "méitàn", "coal", "нүүрс"],
      ["口岸", "kǒu'àn", "port of entry", "боомт"],
      ["通关", "tōngguān", "customs clearance", "гаалийн бүрдүүлэлт"],
      ["互补", "hùbǔ", "complementary", "харилцан нөхөх"],
      ["多元化", "duōyuánhuà", "diversification", "төрөлжилт"],
    ],
    [
      ["中国是蒙古国最大的贸易伙伴。", "Zhōngguó shì Měnggǔguó zuì dà de màoyì huǒbàn.", "Хятад бол Монгол Улсын хамгийн том худалдааны түнш."],
      ["每天有上千辆运煤车通过这个口岸。", "Měitiān yǒu shàng qiān liàng yùnméichē tōngguò zhège kǒu'àn.", "Өдөр бүр мянга гаруй нүүрс тээврийн машин энэ боомтоор нэвтэрдэг."],
      ["蒙古国希望实现出口多元化。", "Měnggǔguó xīwàng shíxiàn chūkǒu duōyuánhuà.", "Монгол Улс экспортоо төрөлжүүлэхийг хүсч байна."],
    ],
    [
      ["Which port faces Zamyn-Üüd?", "Замын-Үүдийн эсрэг талд аль боомт байдаг вэ?", ["甘其毛都", "二连浩特", "天津", "满洲里"], 1],
      ["What does 出口多元化 mean?", "出口多元化 юу гэсэн утгатай вэ?", ["more coal exports", "export diversification", "stopping exports", "export taxes"], 1],
      ["Which is a main Mongolian export to China?", "Аль нь Монголоос Хятадад экспортлох гол бүтээгдэхүүн вэ?", ["Vegetables", "Machinery", "Coal", "Building materials"], 2],
      ["两国经济互补性强 means…", "两国经济互补性强 гэдэг нь…", ["The two economies compete strongly.", "The two economies are the same size.", "The two economies complement each other.", "Trade is falling."], 2],
    ],
  ),
  L(
    "zc1-environment-desertification",
    ["Desertification and dust storms", "Цөлжилт ба шороон шуурга"],
    ["Discuss sustainable development and the problems of the Gobi and the grasslands.", "Тогтвортой хөгжил, говь, тал нутгийн асуудлын тухай ярилцах."],
    25,
    [
      T(
        "A shared problem",
        "Нийтлэг асуудал",
        "荒漠化 / 沙漠化 (desertification) affects large parts of Mongolia and northern China. Causes: 过度放牧 (overgrazing), 气候变化 (climate change), 干旱 (drought), 采矿 (mining). Results: 草场退化 (grassland degradation), 水土流失 (soil erosion), 沙尘暴 (sandstorms, dust storms) that blow from the Gobi to Beijing and even Korea each spring.\n\nSolutions: 植树造林 (planting trees, afforestation), 退牧还草 (returning pasture to grass), 轮牧 (rotational grazing), 可持续发展 (sustainable development). China's 'Three-North Shelterbelt' (三北防护林) is a huge tree-planting project; Mongolia has its 'Billion Trees' (十亿棵树) campaign.",
        "荒漠化 / 沙漠化 (цөлжилт) Монгол болон Хятадын хойд хэсгийн томоохон нутагт нөлөөлж байна. Шалтгаан: 过度放牧 (хэт бэлчээрлэлт), 气候变化 (уур амьсгалын өөрчлөлт), 干旱 (ган), 采矿 (уул уурхай). Үр дагавар: 草场退化 (бэлчээрийн доройтол), 水土流失 (хөрсний элэгдэл), хавар бүр Говиос Бээжин, бүр Солонгос хүртэл хийсдэг 沙尘暴 (шороон шуурга).\n\nШийдэл: 植树造林 (мод тарих, ойжуулах), 退牧还草 (бэлчээрийг өвс ургамалд буцаах), 轮牧 (сэлгэн бэлчээрлэлт), 可持续发展 (тогтвортой хөгжил). Хятадын «Гурван хойдын хамгаалалтын ойн зурвас» (三北防护林) бол асар том мод тарих төсөл; Монгол Улс «Тэрбум мод» (十亿棵树) аянтай.",
      ),
      T(
        "Arguing for the environment",
        "Байгаль орчны төлөө маргах",
        "Useful frames: …刻不容缓 (… brooks no delay, is urgent): 保护草原刻不容缓. 既要…又要… (we must both… and…): 既要发展经济，又要保护环境. 以…为代价 (at the cost of…): 不能以牺牲环境为代价换取经济增长 (we cannot trade the environment for economic growth). 人与自然和谐相处 (people and nature living in harmony).\n\nThese phrases appear constantly in Chinese official speech and HSK essays about the environment.",
        "Хэрэгтэй хэв маяг: …刻不容缓 (… нэг ч хором хойшлуулж болохгүй): 保护草原刻不容缓 (тал нутгийг хамгаалах нь яаралтай). 既要…又要… (… ч хийх, … ч хийх ёстой): 既要发展经济，又要保护环境 (эдийн засгаа ч хөгжүүлэх, байгаль орчноо ч хамгаалах ёстой). 以…为代价 (…-ийн төлөөсөөр): 不能以牺牲环境为代价换取经济增长 (байгаль орчныг золиосолж эдийн засгийн өсөлт олж болохгүй). 人与自然和谐相处 (хүн байгаль хоёр эв зохицолтой амьдрах).\n\nЭдгээр хэллэг хятад албан ёсны илтгэл болон байгаль орчны тухай HSK эсээнд байнга гардаг.",
      ),
      N("Mongolian herders' tradition of moving with the seasons (нүүдэл) is itself a form of 轮牧 — a strong point to make in a debate.", "Монгол малчдын улирлаар нүүдэг уламжлал өөрөө 轮牧-ын нэг хэлбэр — мэтгэлцээнд хэлэх хүчтэй санаа."),
    ],
    [
      ["荒漠化", "huāngmòhuà", "desertification", "цөлжилт"],
      ["过度放牧", "guòdù fàngmù", "overgrazing", "хэт бэлчээрлэлт"],
      ["沙尘暴", "shāchénbào", "sandstorm, dust storm", "шороон шуурга"],
      ["植树造林", "zhíshù zàolín", "afforestation", "мод тарих, ойжуулах"],
      ["可持续发展", "kě chíxù fāzhǎn", "sustainable development", "тогтвортой хөгжил"],
      ["刻不容缓", "kè bù róng huǎn", "extremely urgent", "нэн яаралтай"],
      ["代价", "dàijià", "price, cost", "төлөөс"],
    ],
    [
      ["每年春天，沙尘暴从戈壁吹向北京。", "Měinián chūntiān, shāchénbào cóng Gēbì chuī xiàng Běijīng.", "Жил бүрийн хавар шороон шуурга Говиос Бээжин рүү хийсдэг."],
      ["既要发展经济，又要保护环境。", "Jì yào fāzhǎn jīngjì, yòu yào bǎohù huánjìng.", "Эдийн засгаа ч хөгжүүлэх, байгаль орчноо ч хамгаалах ёстой."],
      ["保护草原刻不容缓。", "Bǎohù cǎoyuán kè bù róng huǎn.", "Тал нутгийг хамгаалах нь нэн яаралтай."],
    ],
    [
      ["Which is a cause of desertification?", "Аль нь цөлжилтийн шалтгаан вэ?", ["植树造林", "过度放牧", "轮牧", "退牧还草"], 1],
      ["What is 沙尘暴?", "沙尘暴 гэж юу вэ?", ["a flood", "a dust storm", "an earthquake", "a heatwave"], 1],
      ["Which phrase means 'extremely urgent'?", "Аль хэллэг «нэн яаралтай» гэсэн утгатай вэ?", ["和谐相处", "可持续发展", "刻不容缓", "以…为代价"], 2],
      ["不能以牺牲环境为代价 means…", "不能以牺牲环境为代价 гэдэг нь…", ["We must sacrifice the environment.", "The environment has no price.", "We cannot pay for nature.", "We must not sacrifice the environment as the price."], 3],
    ],
  ),
  L(
    "zc1-yuqishuo-buzhiyu",
    ["与其说…不如说 and 不至于", "与其说…不如说 ба 不至于"],
    ["Correct a description and say that things are not as bad as that.", "Тайлбарыг засах, бүх юм тийм ч муу биш гэж хэлэх."],
    25,
    [
      T(
        "与其说 A，不如说 B: it's not so much A as B",
        "与其说 A，不如说 B: A гэхээсээ илүү B",
        "In B2 you learned 与其 A 不如 B for choices (rather than doing A, better do B). 与其说 A，不如说 B is different: it corrects a description. 与其说他是老师，不如说他是朋友 (He's not so much a teacher as a friend). 与其说这是经济问题，不如说是教育问题 (This is less an economic problem than an educational one).\n\nIt is very effective in essays to reframe an issue and show deeper thinking.",
        "B2-т та 与其 A 不如 B-г сонголтод (A хийхийн оронд B хийсэн нь дээр) сурсан. 与其说 A，不如说 B өөр: тайлбарыг засна. 与其说他是老师，不如说他是朋友 (Тэр багш гэхээсээ илүү найз). 与其说这是经济问题，不如说是教育问题 (Энэ бол эдийн засгийн асуудал гэхээсээ илүү боловсролын асуудал).\n\nАсуудлыг шинэ өнцгөөс харуулж, илүү гүн бодлыг илтгэхэд эсээнд маш үр дүнтэй.",
      ),
      T(
        "不至于: not to the extent of",
        "不至于: тийм хэмжээнд хүрэхгүй",
        "不至于 means 'it won't go as far as, not so bad that': 他只是有点累，不至于生病吧 (He's just a bit tired; it's not as if he's ill). It reassures, or rejects an exaggeration: 一次考试没考好，不至于这么难过吧？ (One bad exam — surely there's no need to be this upset?).\n\nThe positive 至于 also means 'as for, as to' (changing topic): 至于价格，我们以后再谈 (As for the price, we'll talk later). Context tells you which meaning is used.",
        "不至于 «тэр хэмжээнд хүрэхгүй, тийм ч муу биш» гэсэн утгатай: 他只是有点累，不至于生病吧 (Тэр зүгээр л жаахан ядарсан, өвчтэй болтлоо биш байлгүй). Тайвшруулах эсвэл хэтрүүлгийг няцаана: 一次考试没考好，不至于这么难过吧？ (Нэг шалгалт муу өгсөн гээд ингэтлээ гуних хэрэг байна уу?).\n\nБатлах 至于 нь «… тухайд гэвэл» (сэдэв солих) гэсэн утгатай: 至于价格，我们以后再谈 (Үнийн тухайд дараа ярилцъя). Аль утгаар хэрэглэснийг нөхцөл байдал харуулна.",
      ),
      N("与其说 corrects a label; 与其…不如 chooses an action. Look for 说.", "与其说 тодорхойлолтыг засна; 与其…不如 үйлдлийг сонгоно. 说-г хай."),
    ],
    [
      ["与其说…不如说", "yǔqí shuō… bùrú shuō", "it's not so much… as…", "… гэхээсээ илүү …"],
      ["不至于", "búzhìyú", "not go so far as to", "тэр хэмжээнд хүрэхгүй"],
      ["至于", "zhìyú", "as for, as to", "… тухайд гэвэл"],
      ["难过", "nánguò", "sad, upset", "гунигтай"],
      ["本质", "běnzhì", "essence, nature", "мөн чанар"],
      ["夸大", "kuādà", "to exaggerate", "хэтрүүлэх"],
    ],
    [
      ["与其说这是一次旅行，不如说是一次学习。", "Yǔqí shuō zhè shì yí cì lǚxíng, bùrú shuō shì yí cì xuéxí.", "Энэ бол аялал гэхээсээ илүү суралцахуй байлаа."],
      ["问题虽然不少，但还不至于失败。", "Wèntí suīrán bù shǎo, dàn hái búzhìyú shībài.", "Асуудал олон ч бүтэлгүйтэх хэмжээнд хүрээгүй."],
      ["至于时间，你来决定吧。", "Zhìyú shíjiān, nǐ lái juédìng ba.", "Цагийн тухайд гэвэл чи шийд."],
    ],
    [
      ["与其说他是老板，不如说他是朋友 means…", "与其说他是老板，不如说他是朋友 гэдэг нь…", ["He is a boss, not a friend.", "He is more a friend than a boss.", "He would rather be a boss.", "He has no friends."], 1],
      ["Which word reassures that things won't be that bad?", "Аль үг тийм ч муу болохгүй гэж тайвшруулдаг вэ?", ["至于", "不至于", "与其", "以致"], 1],
      ["至于价格，以后再谈 — 至于 means…", "至于价格，以后再谈 — 至于 нь…", ["not so bad", "as for", "rather than", "because"], 1],
      ["Complete: 一点小感冒，___住院吧？", "Гүйцээ: 一点小感冒，___住院吧？", ["以免", "至于", "与其说", "不至于"], 3],
    ],
  ),
  L(
    "zc1-reading-saxaul-belt",
    ["Reading: a green wall in the Gobi", "Уншлага: Говь дахь ногоон хэрэм"],
    ["Read about tree-planting projects and the debate around them.", "Мод тарих төслүүд ба тэдгээрийн эргэн тойрон дахь мэтгэлцээний тухай унших."],
    30,
    [
      T(
        "The article",
        "Нийтлэл",
        "戈壁里的绿色长城\n\n近年来，蒙古国荒漠化问题日益严重。据统计，全国约四分之三的土地受到不同程度的荒漠化影响。为此，蒙古国政府发起了“十亿棵树”运动，计划到2030年种植十亿棵树。\n在戈壁地区，人们大量种植梭梭树。这种植物耐旱、耐寒，根系发达，能有效防风固沙，被称为“沙漠卫士”。\n然而，也有专家指出，植树与其说是解决办法，不如说只是第一步。在降水量很少的地区，种了树如果没人管理，成活率往往很低，甚至会消耗本来就很少的地下水。他们认为，合理放牧、保护天然草场同样重要。\n当然，问题虽然严重，但还不至于无法解决。只要政府、牧民和企业共同努力，草原和戈壁的未来仍然充满希望。",
        "Орчуулга: «Говь дахь ногоон цагаан хэрэм. Сүүлийн жилүүдэд Монгол Улсын цөлжилтийн асуудал улам бүр хүндэрч байна. Статистикаар нийт газар нутгийн дөрөвний гурав орчим нь янз бүрийн хэмжээгээр цөлжилтөд өртсөн. Үүний тулд Монгол Улсын Засгийн газар 2030 он гэхэд тэрбум мод тарих «Тэрбум мод» аяныг өрнүүлсэн. Говийн бүсэд хүмүүс заг их хэмжээгээр тарьж байна. Энэ ургамал ган, хүйтэнд тэсвэртэй, үндэс нь сайн хөгжсөн, салхинаас хамгаалж, элсийг тогтоох чадвартай тул «цөлийн манаач» гэж нэрлэгддэг. Гэсэн хэдий ч зарим мэргэжилтэн мод тарих нь шийдэл гэхээсээ илүү зөвхөн эхний алхам гэж онцолж байна. Хур тунадас бага бүсэд мод тарьчихаад арчлахгүй бол амьдрах чадвар нь ихэвчлэн бага, бүр угаасаа ховор газрын доорх усыг шавхаж мэднэ. Тэд зохистой бэлчээрлэлт, байгалийн бэлчээрийг хамгаалах нь мөн адил чухал гэж үзэж байна. Мэдээж асуудал ноцтой боловч шийдэх аргагүй хэмжээнд хүрээгүй. Засгийн газар, малчид, аж ахуйн нэгжүүд хамтран хичээвэл тал нутаг, говийн ирээдүй найдвараар дүүрэн хэвээр байна.»",
      ),
      T(
        "Language in the article",
        "Нийтлэл дэх хэл",
        "Find: 日益, 据统计, 四分之三 (three quarters), 受到…影响, 为此 (for this purpose), 被称为 (is called), 然而 (however, written), 专家指出, 与其说…不如说, 甚至 (B2), 同样重要, 不至于, 只要…就 (B2, here without 就), 共同努力.\n\nThe article moves from problem to solution to criticism to a hopeful conclusion — a balanced structure you can copy.",
        "Ол: 日益, 据统计, 四分之三 (дөрөвний гурав), 受到…影响 (…-ийн нөлөөнд өртөх), 为此 (үүний тулд), 被称为 (… гэж нэрлэгддэг), 然而 (гэсэн хэдий ч, бичгийн), 专家指出, 与其说…不如说, 甚至 (B2), 同样重要 (мөн адил чухал), 不至于, 只要…就 (B2, энд 就-гүй), 共同努力 (хамтран хичээх).\n\nНийтлэл асуудлаас шийдэл, шүүмж, найдвартай дүгнэлт рүү шилждэг — хуулж болох тэнцвэртэй бүтэц.",
      ),
      N("梭梭 (saxaul, заг) is the classic Gobi shrub; its wood was once the main fuel of Gobi families.", "梭梭 (заг) бол говийн сонгодог бут; түүний мод нэгэн цагт говийн айлуудын гол түлш байсан."),
    ],
    [
      ["梭梭树", "suōsuōshù", "saxaul (заг)", "заг"],
      ["耐旱", "nàihàn", "drought-resistant", "ганд тэсвэртэй"],
      ["防风固沙", "fángfēng gùshā", "to block wind and fix sand", "салхинаас хамгаалж элс тогтоох"],
      ["成活率", "chénghuólǜ", "survival rate (of plants)", "амьдрах чадварын хувь"],
      ["地下水", "dìxiàshuǐ", "groundwater", "газрын доорх ус"],
      ["然而", "rán'ér", "however (written)", "гэсэн хэдий ч"],
    ],
    [
      ["全国约四分之三的土地受到荒漠化影响。", "Quánguó yuē sì fēn zhī sān de tǔdì shòudào huāngmòhuà yǐngxiǎng.", "Нийт газар нутгийн дөрөвний гурав орчим нь цөлжилтөд өртсөн."],
      ["梭梭树被称为“沙漠卫士”。", "Suōsuōshù bèi chēngwéi “shāmò wèishì”.", "Загийг «цөлийн манаач» гэж нэрлэдэг."],
      ["植树与其说是解决办法，不如说只是第一步。", "Zhíshù yǔqí shuō shì jiějué bànfǎ, bùrú shuō zhǐ shì dì yī bù.", "Мод тарих нь шийдэл гэхээсээ илүү зөвхөн эхний алхам."],
    ],
    [
      ["How much of Mongolia's land is affected by desertification?", "Монгол Улсын газар нутгийн хэдэн хувь цөлжилтөд өртсөн бэ?", ["About a quarter", "About three quarters", "About half", "All of it"], 1],
      ["Why is saxaul planted?", "Загийг яагаад тарьдаг вэ?", ["For fruit", "It blocks wind and fixes sand", "For furniture", "It needs a lot of water"], 1],
      ["What is the experts' criticism?", "Мэргэжилтнүүдийн шүүмж юу вэ?", ["Trees are too expensive.", "Planting is only a first step; unmanaged trees may die and use groundwater.", "Saxaul is not native.", "There are too many trees already."], 1],
      ["How does the article end?", "Нийтлэл хэрхэн төгсдөг вэ?", ["With despair", "With a statistic", "With a question", "With hope, if everyone works together"], 3],
    ],
  ),
];

export const chineseC1Part4: Module[] = [
  mod(7, "literature-and-classical-chinese", bi("Literature and classical Chinese", "Уран зохиол ба эртний хятад хэл"), bi("之乎者也, Li Bai's 'Quiet Night Thoughts', Lu Xun, rhetorical devices, and writing a book review.", "之乎者也, Ли Байн «Нам гүм шөнийн бодол», Лу Шүнь, уран илэрхийллийн хэрэгсэл, номын шүүмж бичих."), m7),
  mod(8, "economy-and-environment", bi("Economy and environment", "Эдийн засаг ба байгаль орчин"), bi("Economic vocabulary, Mongolia–China trade, desertification, 与其说/不至于, and a reading on tree planting in the Gobi.", "Эдийн засгийн үгс, Монгол-Хятадын худалдаа, цөлжилт, 与其说/不至于, Говьд мод тарих тухай уншлага."), m8),
];
