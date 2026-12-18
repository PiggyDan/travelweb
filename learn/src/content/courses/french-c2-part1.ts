import type { Module } from "../types";
import { FL, mod, N, T } from "./french-common";

/* French — Mastery C2, modules 1–2 (near-native comprehension; idioms). For Mongolian speakers. To be checked by a French teacher. */

const m1 = [
  FL(
    "fc2-implicit-cultural-references",
    ["Implicit cultural references", "Далд соёлын ишлэл"],
    ["Understand allusions to history, literature and pop culture that natives take for granted.", "Төрөлх хэлтнүүдийн мэдээжид тооцдог түүх, уран зохиол, олон нийтийн соёлын сануулгыг ойлгох."],
    16,
    [
      T(
        "Ce que tout le monde sait",
        "Хүн бүрийн мэддэг зүйл",
        "At C2, the difficulty is often not the words but the shared culture behind them. Journalists and speakers constantly allude to:\n• History: « C'est son Waterloo » (a final defeat); « Après moi, le déluge » (Louis XV, indifference to consequences); « Qu'ils mangent de la brioche » (contempt for the people, attributed to Marie-Antoinette, probably wrongly); « Je vous ai compris » (de Gaulle, 1958, an ambiguous promise).\n• Literature: « un Tartuffe » (a hypocrite, Molière); « le cœur a ses raisons… » (Pascal); « une madeleine de Proust » (a sensory trigger of memories); « Il faut cultiver notre jardin » (Voltaire, mind your own work); « Rodrigue, as-tu du cœur ? » (Corneille, a call to courage).\n• School memories: la dictée, le bac de philo, « la cigale et la fourmi ».\nStrategy: when a sentence seems strange or too emphatic, look for a quotation or allusion behind it.",
        "C2 түвшинд хүндрэл нь ихэвчлэн үгэнд биш, түүний ард буй нийтлэг соёлд байдаг. Сэтгүүлчид, илтгэгчид байнга сануулдаг:\n• Түүх: « C'est son Waterloo » (эцсийн ялагдал); « Après moi, le déluge » (XV Людовик, үр дагаварт хайхрамжгүй хандах); « Qu'ils mangent de la brioche » (ард түмнийг дорд үзэх, Мари-Антуанеттад буруу холбогдуулсан бололтой); « Je vous ai compris » (де Голль, 1958, хоёрдмол утгатай амлалт).\n• Уран зохиол: « un Tartuffe » (хоёр нүүртэн, Мольер); « le cœur a ses raisons… » (Паскаль — зүрх өөрийн шалтгаантай); « une madeleine de Proust » (дурсамж сэргээх мэдрэхүйн өдөөгч); « Il faut cultiver notre jardin » (Вольтер, өөрийн ажлаа хий); « Rodrigue, as-tu du cœur ? » (Корнель, зоригт уриалах).\n• Сургуулийн дурсамж: la dictée (цээж бичиг), философийн бакалаврын шалгалт, « la cigale et la fourmi » (царцаа ба шоргоолж).\нАрга: өгүүлбэр сонин эсвэл хэт онцолсон санагдвал ард нь ишлэл, сануулга хай.",
      ),
    ],
    [
      ["l'allusion (f)", "лалюзьон", "allusion", "сануулга"],
      ["un Tartuffe", "эн тартюф", "a hypocrite", "хоёр нүүртэн"],
      ["la madeleine de Proust", "ла мадлэн дө пруст", "a trigger of memories", "дурсамж сэргээгч"],
      ["le déluge", "лө дэлюж", "flood, deluge", "үер, их үер"],
      ["le clin d'œil", "лө клэн дөй", "wink, nod (reference)", "нүд ирмэх, сануулга"],
      ["le bagage culturel", "лө багаж кюльтюрэль", "cultural background", "соёлын мэдлэг"],
    ],
    [
      ["Cette défaite électorale, c'est son Waterloo.", "сэт дэфэт элэктораль, сэ сон ватэрло", "This electoral defeat is his Waterloo.", "Энэ сонгуулийн ялагдал бол түүний Ватерлоо."],
      ["L'odeur du lait chaud, c'est ma madeleine de Proust.", "лодөр дү лэ шо, сэ ма мадлэн дө пруст", "The smell of warm milk is my Proust's madeleine.", "Халуун сүүний үнэр бол миний Прустын мадлен."],
      ["Le titre de l'article est un clin d'œil à Molière.", "лө титр дө лартикль э тэн клэн дөй а мольер", "The article's title is a nod to Molière.", "Нийтлэлийн гарчиг бол Мольерт хийсэн сануулга."],
    ],
    [
      ["“C'est son Waterloo” means…", "“C'est son Waterloo” гэдэг нь…", [["it's his/her final defeat", "энэ бол түүний эцсийн ялагдал"], ["it's his/her favourite place", "энэ бол түүний дуртай газар"], ["he/she is British", "тэр британи хүн"]], 0],
      ["“un Tartuffe” is…", "“un Tartuffe” бол…", [["a hypocrite", "хоёр нүүртэн"], ["a pastry", "гурилан бүтээгдэхүүн"], ["a brave man", "зоригтой эр"]], 0],
      ["“Après moi, le déluge” expresses…", "“Après moi, le déluge” нь… -ийг илэрхийлдэг", [["indifference to what happens afterwards", "дараа нь юу болохыг үл тоох"], ["fear of floods", "үерээс айх"], ["hope for the future", "ирээдүйн итгэл найдвар"]], 0],
    ],
  ),
  FL(
    "fc2-wordplay-and-puns",
    ["Wordplay and puns", "Үгийн тоглоом"],
    ["Calembours, double meanings and the art of headlines.", "Calembour, давхар утга ба гарчгийн урлаг."],
    16,
    [
      T(
        "Les jeux de mots",
        "Үгийн тоглоом",
        "French loves wordplay (les jeux de mots), especially in headlines, adverts and shop names.\n• Le calembour: a pun on sounds. Hairdressers' names: « L'Hair du temps » (sounds like l'air du temps = the spirit of the times), « Faudra Tif'Hair » (sounds like il faudra s'y faire).\n• Double meaning: « Les poissons sont rouges de colère » (rouge = red / angry).\n• Defigured expressions (le détournement): changing a well-known phrase: « Qui vivra verra » → « Qui vivra Vélib' » (bike-sharing advert).\n• Le contrepet / la contrepèterie: swapping sounds to make a hidden (often rude) sentence — a French national sport, cultivated by the satirical weekly Le Canard enchaîné.\n• L'homophonie: ver, vert, verre, vers, vair — five words, one sound.",
        "Франц хэл үгийн тоглоомд (les jeux de mots), ялангуяа гарчиг, сурталчилгаа, дэлгүүрийн нэрэнд дуртай.\n• Le calembour: авианы тоглоом. Үсчний газрын нэр: « L'Hair du temps » (l'air du temps = цаг үеийн сүнс-тэй ижил дуудлагатай), « Faudra Tif'Hair » (« il faudra s'y faire »-тэй ижил).\n• Давхар утга: « Les poissons sont rouges de colère » (rouge = улаан / уурласан).\n• Алдартай хэллэгийг өөрчлөх (le détournement): « Qui vivra verra » (амьд явбал харна) → « Qui vivra Vélib' » (дугуй хуваалцах үйлчилгээний сурталчилгаа).\n• Le contrepet / la contrepèterie: авиануудыг сольж далд (ихэвчлэн бүдүүлэг) өгүүлбэр үүсгэх — Францын үндэсний спорт, хошин сонин Le Canard enchaîné хөгжүүлдэг.\n• Ижил дуудлага: ver (өт), vert (ногоон), verre (шил), vers (руу / шүлгийн мөр), vair (үслэг эдлэл) — таван үг, нэг авиа.",
      ),
      N(
        "Puns are almost impossible to translate. When you meet a strange headline, read it aloud: the joke is often in the sound, not the spelling.",
        "Үгийн тоглоомыг орчуулах бараг боломжгүй. Сонин гарчигтай тааралдвал чанга уншаарай: хошигнол ихэвчлэн бичлэгт биш, авианд байдаг.",
      ),
    ],
    [
      ["le jeu de mots", "лө жө дө мо", "wordplay", "үгийн тоглоом"],
      ["le calembour", "лө калэмбур", "pun", "авианы тоглоом"],
      ["l'homophone (m)", "ломофон", "homophone", "ижил дуудлагатай үг"],
      ["le détournement", "лө дэтурнөман", "twisting (of a phrase)", "хэллэгийг гажуудуулах"],
      ["la contrepèterie", "ла контрөпэтри", "spoonerism", "авиа сольсон тоглоом"],
      ["satirique", "сатирик", "satirical", "егөөдлийн"],
    ],
    [
      ["Le titre de ce salon de coiffure est un calembour.", "лө титр дө сө салон дө куафюр э тэн калэмбур", "The name of this hair salon is a pun.", "Энэ үсчний газрын нэр бол үгийн тоглоом."],
      ["Ver, vert, verre et vers se prononcent de la même façon.", "вэр, вэр, вэр э вэр сө прононс дө ла мэм фасон", "Ver, vert, verre and vers are pronounced the same way.", "Ver, vert, verre, vers ижил дуудагддаг."],
      ["La publicité détourne un proverbe célèbre.", "ла публиситэ дэтурн эн провэрб сэлэбр", "The advert twists a famous proverb.", "Сурталчилгаа алдартай зүйр үгийг гажуудуулж байна."],
    ],
    [
      ["A “calembour” is based on…", "“Calembour” нь… -д тулгуурладаг", [["similar sounds", "ижил төстэй авиа"], ["spelling mistakes", "бичгийн алдаа"], ["numbers", "тоо"]], 0],
      ["How many different words share the sound of “ver” in the lesson?", "Хичээлд “ver”-ийн авиатай хэдэн өөр үг байсан бэ?", ["five", "two", "three"], 0],
      ["Which newspaper is famous for contrepèteries?", "Аль сонин contrepèterie-гээрээ алдартай вэ?", ["Le Canard enchaîné", "Le Figaro économie", "L'Équipe"], 0],
    ],
  ),
  FL(
    "fc2-slang-and-verlan",
    ["Slang, verlan and youth language", "Хар яриа, верлан ба залуучуудын хэл"],
    ["Recognise argot, verlan and recent borrowings in films, songs and the street.", "Кино, дуу, гудамжинд хар яриа, верлан, шинэ зээл үгийг таних."],
    16,
    [
      T(
        "L'argot et le verlan",
        "Хар яриа ба верлан",
        "L'argot (slang) is everywhere in films, rap and conversation. Common words: le fric / le pognon / la thune (money), le boulot / le taf (work), la bagnole (car), le mec / la meuf (guy / girl), bouffer (to eat), se casser (to leave), kiffer (to love, from Arabic), avoir la flemme (to feel lazy), c'est relou (annoying), chelou (weird).\nLe verlan (l'envers = reversed) inverts syllables: femme → meuf, louche → chelou, lourd → relou, fou → ouf, mère → reum, flic → keuf, fête → teuf. Some verlan words are re-reversed: arabe → beur → rebeu.\nRecent borrowings: wesh (hi, from Algerian Arabic), le seum (bitterness, avoir le seum), frère / frérot (buddy), c'est carré (it's sorted), en mode (in the style of).\nRegister: understand everything, use little. A foreigner using too much slang can sound comic. Never use it in writing or at work.",
        "L'argot (хар яриа) кино, рэп, ярианд хаа сайгүй. Түгээмэл үгс: le fric / le pognon / la thune (мөнгө), le boulot / le taf (ажил), la bagnole (машин), le mec / la meuf (залуу / бүсгүй), bouffer (идэх), se casser (явах), kiffer (их таалагдах, араб гаралтай), avoir la flemme (залхуурах), c'est relou (залхаамаар), chelou (сонин).\nLe verlan (l'envers = урвуу) үеийг сольдог: femme → meuf, louche → chelou, lourd → relou, fou → ouf, mère → reum, flic → keuf, fête → teuf. Зарим верлан үгийг дахин урвуулдаг: arabe → beur → rebeu.\нШинэ зээл үгс: wesh (сайн уу, Алжирын араб хэлнээс), le seum (гашуудал, avoir le seum), frère / frérot (найз), c'est carré (бүх зүйл болсон), en mode (… маягаар).\нТүвшин: бүгдийг ойлго, бага хэрэглэ. Хэт их хар яриа хэрэглэдэг гадаад хүн инээдтэй сонсогдож магадгүй. Бичиг болон ажил дээр хэзээ ч бүү хэрэглэ.",
      ),
    ],
    [
      ["l'argot (m)", "ларго", "slang", "хар яриа"],
      ["le verlan", "лө вэрлан", "verlan (reversed slang)", "верлан"],
      ["le fric", "лө фрик", "money (slang)", "мөнгө (хар яриа)"],
      ["avoir la flemme", "авуар ла флэм", "to feel too lazy", "залхуурах"],
      ["chelou", "шөлу", "weird (verlan of louche)", "сонин"],
      ["ouf", "уф", "crazy (verlan of fou)", "галзуу"],
    ],
    [
      ["J'ai la flemme d'aller au boulot.", "жэ ла флэм далэ о була", "I can't be bothered to go to work.", "Ажилдаа явах залхуу хүрч байна."],
      ["Ce mec est un peu chelou.", "сө мэк э тэн пө шөлу", "This guy is a bit weird.", "Энэ залуу жаахан сонин юм."],
      ["C'est ouf, ce concert !", "сэ туф, сө консэр", "This concert is crazy!", "Энэ тоглолт галзуу юм!"],
    ],
    [
      ["“meuf” is the verlan of…", "“meuf” бол… -ийн верлан", ["femme", "mère", "neuf"], 0],
      ["“avoir la flemme” means…", "“avoir la flemme” гэдэг нь…", [["to feel too lazy", "залхуурах"], ["to be on fire", "шатаж байх"], ["to be in love", "дурласан байх"]], 0],
      ["Where should you avoid slang?", "Хар яриаг хаана хэрэглэхээс зайлсхийх вэ?", [["in writing and at work", "бичиг болон ажил дээр"], ["when watching films", "кино үзэхдээ"], ["when listening to rap", "рэп сонсохдоо"]], 0],
    ],
  ),
  FL(
    "fc2-humour-irony-satire",
    ["Humour, irony and satire", "Хошигнол, егөөдөл, элэглэл"],
    ["Second degré, self-mockery and the French tradition of satire.", "Second degré, өөрийгөө шоолох ба Францын элэглэлийн уламжлал."],
    16,
    [
      T(
        "Le second degré",
        "Хоёрдугаар зэрэг",
        "French humour often works « au second degré »: you must not take it literally. Saying « Quelle belle journée ! » under pouring rain is ironic; « Merci, c'est très aimable » after an insult is sarcastic. Someone who takes everything literally « prend tout au premier degré ».\nOther forms:\n• L'autodérision (self-mockery): very valued; the French like to mock their own complaining (« Les Français râlent tout le temps »).\n• L'humour pince-sans-rire (deadpan): saying absurd things with a straight face.\n• La satire: a long tradition, from Rabelais and Voltaire to Le Canard enchaîné and political cartoonists. La caricature is protected by freedom of expression.\n• L'humour noir: joking about death or disaster.\nUseful: C'était pour rire. / Je te charrie (I'm teasing you). / Il ne faut pas le prendre mal. / Tu n'as pas d'humour !",
        "Францын хошигнол ихэвчлэн « au second degré » буюу шууд утгаар бус ажилладаг. Аадар бороонд « Quelle belle journée ! » (Ямар сайхан өдөр вэ!) гэвэл егөөдөл; доромжлолын дараа « Merci, c'est très aimable » (Баярлалаа, их эелдэг юм) гэвэл хорон егөөдөл. Бүгдийг шууд утгаар ойлгодог хүнийг « prend tout au premier degré » гэдэг.\нБусад хэлбэр:\n• L'autodérision (өөрийгөө шоолох): маш үнэлэгддэг; францчууд гомдоллох зангаа шоолох дуртай (« Les Français râlent tout le temps » — францчууд байнга гомдоллодог).\n• L'humour pince-sans-rire (царай хувиргалгүй хошигнол): утгагүй зүйлийг ширүүн царайтай хэлэх.\n• La satire: Рабле, Вольтероос Le Canard enchaîné болон улс төрийн шог зураачид хүртэл урт уламжлалтай. La caricature (шог зураг) үзэл бодлоо илэрхийлэх эрх чөлөөгөөр хамгаалагдсан.\n• L'humour noir: үхэл, гамшгийн тухай хошигнол.\нХэрэгтэй: C'était pour rire. (Тоглоом байсан.) / Je te charrie. (Би чамайг шоолж байна.) / Il ne faut pas le prendre mal. (Муугаар бүү ойлго.) / Tu n'as pas d'humour ! (Чамд хошин шог алга!)",
      ),
    ],
    [
      ["au second degré", "о сөгон дөгрэ", "not literally, ironically", "шууд бус утгаар"],
      ["l'autodérision (f)", "лотодэризьон", "self-mockery", "өөрийгөө шоолох"],
      ["pince-sans-rire", "пэнс-сан-рир", "deadpan", "царай хувиргалгүй"],
      ["charrier", "шарье", "to tease", "шоолох"],
      ["râler", "ралэ", "to grumble", "гомдоллох"],
      ["la caricature", "ла карикатюр", "caricature", "шог зураг"],
    ],
    [
      ["Il ne faut pas tout prendre au premier degré.", "иль нө фо па ту прандр о прөмье дөгрэ", "You mustn't take everything literally.", "Бүх зүйлийг шууд утгаар нь ойлгож болохгүй."],
      ["Je te charrie, ne le prends pas mal !", "жө тө шари, нө лө пран па маль", "I'm teasing you, don't take it badly!", "Би чамайг шоолж байна, муугаар бүү ойлго!"],
      ["Les Français adorent râler.", "лэ франсэ задор ралэ", "The French love to grumble.", "Францчууд гомдоллох их дуртай."],
    ],
    [
      ["Saying “Quelle belle journée !” in the rain is…", "Бороонд “Quelle belle journée !” гэх нь…", [["ironic (second degré)", "егөөдөл (second degré)"], ["a weather forecast", "цаг агаарын мэдээ"], ["a compliment", "магтаал"]], 0],
      ["“l'humour pince-sans-rire” is…", "“l'humour pince-sans-rire” бол…", [["deadpan humour", "царай хувиргалгүй хошигнол"], ["slapstick", "хөдөлгөөний инээдмийн жүжиг"], ["children's humour", "хүүхдийн хошигнол"]], 0],
      ["“Je te charrie” means…", "“Je te charrie” гэдэг нь…", [["I'm teasing you", "би чамайг шоолж байна"], ["I'm carrying you", "би чамайг үүрч байна"], ["I'm angry with you", "би чамд уурласан"]], 0],
    ],
  ),
  FL(
    "fc2-listening-natural-conversation",
    ["Listening: a natural conversation", "Сонсгол: байгалийн яриа"],
    ["A fast, informal conversation between friends, with elisions and slang.", "Найз нөхдийн хурдан, албан бус яриа, авиа хасалт ба хар ярианы хамт."],
    16,
    [
      T(
        "Au café",
        "Кафед",
        "Julie : T'as vu Thomas hier soir ?\nKarim : Ouais, vite fait. Il était grave en retard, comme d'hab.\nJulie : Ah, ça m'étonne pas. Et alors, il a dit quoi pour son taf ?\nKarim : Ben, il s'est fait virer. Enfin, « rupture conventionnelle », qu'il dit. Il a un peu le seum, mais bon, il kiffait pas trop sa boîte.\nJulie : Tu m'étonnes. Son chef, il était relou de chez relou.\nKarim : Grave. Là, il veut se barrer à Montréal. Il dit qu'il en a ras-le-bol de Paris.\nJulie : Montréal ? En plein hiver ? Il est ouf !\nKarim : C'est ce que j'lui ai dit. Mais t'sais, quand il a un truc en tête…\nJulie : … il l'a pas ailleurs. Bon, on se fait une bouffe avant qu'il parte ?",
        "Жюли: Өчигдөр орой Томаг харсан уу?\нКарим: Тийм, түр зуур. Тэр урьдын адил аймаар хоцорсон.\нЖюли: Аа, гайхахгүй байна. Тэгээд ажлынхаа талаар юу гэсэн бэ?\нКарим: За, ажлаас халагдсан. Үгүй ээ, өөрийнх нь хэлснээр « харилцан тохиролцож гэрээ цуцалсан ». Жаахан гомдолтой байгаа, гэхдээ компанидаа тийм ч их дургүй байсан.\нЖюли: Мэдээж шүү дээ. Дарга нь туйлын залхаамаар хүн байсан.\нКарим: Тийм. Одоо Монреаль руу явахыг хүсч байна. Парист туйлын уйдсан гэж байна.\нЖюли: Монреаль уу? Өвлийн оргилд уу? Галзуу юм!\нКарим: Би ч гэсэн түүнд тэгж хэлсэн. Гэхдээ чи мэднэ, нэг юм толгойдоо оруулчихвал…\нЖюли: … өөр газар байхгүй. За, түүнийг явахаас өмнө хамтдаа хоол идэх үү?",
      ),
      N(
        "Spoken features: dropped ne (ça m'étonne pas), t'as = tu as, j'lui = je lui, t'sais = tu sais, intensifiers grave and de chez (relou de chez relou). « Quand il a un truc en tête, il l'a pas ailleurs » is a playful twist on « avoir une idée en tête ».",
        "Ярианы онцлог: ne хасагдсан (ça m'étonne pas), t'as = tu as, j'lui = je lui, t'sais = tu sais, эрчимжүүлэгч grave ба de chez (relou de chez relou). « Quand il a un truc en tête, il l'a pas ailleurs » бол « avoir une idée en tête » хэллэгийн тоглоом.",
      ),
    ],
    [
      ["vite fait", "вит фэ", "quickly, briefly", "түр зуур"],
      ["grave", "грав", "really, totally (slang)", "аймаар, их (хар яриа)"],
      ["se faire virer", "сө фэр вирэ", "to get fired", "ажлаас халагдах"],
      ["la boîte", "ла буат", "company (informal)", "компани (ярианы)"],
      ["en avoir ras-le-bol", "ан навуар ра-лө-боль", "to be fed up", "туйлын уйдах"],
      ["se barrer", "сө барэ", "to leave, clear off", "явах, зайлах"],
    ],
    [
      ["Il était grave en retard, comme d'hab.", "иль этэ грав ан рөтар, ком даб", "He was really late, as usual.", "Тэр урьдын адил аймаар хоцорсон."],
      ["Il en a ras-le-bol de Paris.", "иль ан на ра-лө-боль дө пари", "He's fed up with Paris.", "Тэр Парист туйлын уйдсан."],
      ["On se fait une bouffe avant qu'il parte ?", "он сө фэ үн буф аван киль парт", "Shall we have a meal together before he leaves?", "Түүнийг явахаас өмнө хамтдаа хоол идэх үү?"],
    ],
    [
      ["What happened to Thomas at work?", "Тома ажил дээрээ юу болсон бэ?", [["he lost his job", "ажлаа алдсан"], ["he got promoted", "албан тушаал ахисан"], ["he started his own company", "өөрийн компани нээсэн"]], 0],
      ["Where does Thomas want to go?", "Тома хаашаа явахыг хүсч байна вэ?", ["Montréal", "Marseille", "Bruxelles"], 0],
      ["“relou de chez relou” means…", "“relou de chez relou” гэдэг нь…", [["extremely annoying", "туйлын залхаамаар"], ["at home", "гэртээ"], ["very kind", "их эелдэг"]], 0],
      ["What do Julie and Karim plan to do?", "Жюли, Карим юу хийхээр төлөвлөж байна вэ?", [["have a meal with Thomas before he leaves", "Томаг явахаас өмнө түүнтэй хоол идэх"], ["go to Montréal with him", "түүнтэй Монреаль явах"], ["call his boss", "даргатай нь утсаар ярих"]], 0],
    ],
  ),
];

const m2 = [
  FL(
    "fc2-idioms-body",
    ["Idioms with the body", "Биеийн эрхтэнтэй хэлц"],
    ["Avoir le bras long, coûter les yeux de la tête and many more.", "Avoir le bras long, coûter les yeux de la tête болон бусад."],
    14,
    [
      T(
        "Le corps dans la langue",
        "Хэл дэх бие",
        "• avoir le bras long — to have influence (lit. a long arm)\n• coûter les yeux de la tête — to cost a fortune\n• casser les pieds à qqn — to annoy someone\n• avoir la tête sur les épaules — to be level-headed\n• ne pas avoir froid aux yeux — to be bold\n• mettre les pieds dans le plat — to put one's foot in it\n• tirer les vers du nez — to worm information out of someone\n• avoir un poil dans la main — to be lazy (lit. a hair in the hand)\n• se mettre le doigt dans l'œil — to be completely wrong\n• avoir le cœur sur la main — to be very generous\n• sur le bout de la langue — on the tip of the tongue\nMongolian also has many body idioms (гар хөнгөн, нүүр улайх): compare them, but never translate word for word.",
        "• avoir le bras long — нөлөөтэй байх (шууд утга: урт гартай)\n• coûter les yeux de la tête — асар үнэтэй байх (шууд: толгойн нүд үнэтэй)\n• casser les pieds à qqn — хэн нэгнийг залхаах (шууд: хөлийг нь хугалах)\n• avoir la tête sur les épaules — ухаалаг, тэнцвэртэй байх\n• ne pas avoir froid aux yeux — зоригтой байх\n• mettre les pieds dans le plat — болхи үг хэлэх\n• tirer les vers du nez — хэн нэгнээс мэдээлэл сугалж авах\n• avoir un poil dans la main — залхуу байх (шууд: алган дээрээ үстэй)\n• se mettre le doigt dans l'œil — бүрэн буруу байх\n• avoir le cœur sur la main — их өгөөмөр байх (монголоор «гар нээлттэй»)\n• sur le bout de la langue — хэлний үзүүрт\нМонгол хэлэнд ч биеийн эрхтэнтэй олон хэлц бий (гар хөнгөн, нүүр улайх): харьцуул, гэхдээ хэзээ ч үгчлэн бүү орчуул.",
      ),
    ],
    [
      ["avoir le bras long", "авуар лө бра лон", "to have influence", "нөлөөтэй байх"],
      ["coûter les yeux de la tête", "кутэ лэ зьё дө ла тэт", "to cost a fortune", "асар үнэтэй байх"],
      ["casser les pieds", "касэ лэ пье", "to annoy", "залхаах"],
      ["mettre les pieds dans le plat", "мэтр лэ пье дан лө пла", "to put one's foot in it", "болхи үг хэлэх"],
      ["avoir un poil dans la main", "авуар эн пуаль дан ла мэн", "to be lazy", "залхуу байх"],
      ["avoir le cœur sur la main", "авуар лө кёр сюр ла мэн", "to be generous", "өгөөмөр байх"],
    ],
    [
      ["Cette voiture m'a coûté les yeux de la tête.", "сэт вуатюр ма кутэ лэ зьё дө ла тэт", "This car cost me a fortune.", "Энэ машин надад асар үнэтэй тусчээ."],
      ["Tu me casses les pieds avec tes questions !", "тү мө кас лэ пье авэк тэ кэстьон", "You're driving me mad with your questions!", "Асуултуудаараа намайг залхаалаа!"],
      ["Elle a le cœur sur la main.", "эль а лө кёр сюр ла мэн", "She is very generous.", "Тэр их өгөөмөр."],
    ],
    [
      ["“avoir le bras long” means…", "“avoir le bras long” гэдэг нь…", [["to have influence", "нөлөөтэй байх"], ["to be tall", "өндөр байх"], ["to steal", "хулгай хийх"]], 0],
      ["Someone with “un poil dans la main” is…", "“un poil dans la main”-тай хүн…", [["lazy", "залхуу"], ["hairy", "үсэрхэг"], ["skilful", "ур чадвартай"]], 0],
      ["“mettre les pieds dans le plat” means…", "“mettre les pieds dans le plat” гэдэг нь…", [["to say something tactless", "болхи үг хэлэх"], ["to cook badly", "муу хоол хийх"], ["to dance", "бүжиглэх"]], 0],
    ],
  ),
  FL(
    "fc2-idioms-animals",
    ["Idioms with animals", "Амьтантай хэлц"],
    ["Poser un lapin, avoir un chat dans la gorge, quand les poules auront des dents…", "Poser un lapin, avoir un chat dans la gorge, quand les poules auront des dents…"],
    14,
    [
      T(
        "Les animaux dans la langue",
        "Хэл дэх амьтад",
        "• poser un lapin à qqn — to stand someone up\n• avoir un chat dans la gorge — to have a frog in one's throat\n• quand les poules auront des dents — when pigs fly\n• il fait un froid de canard — it's freezing cold\n• avoir une faim de loup — to be starving\n• être une poule mouillée — to be a coward\n• donner sa langue au chat — to give up guessing\n• revenons à nos moutons — let's get back to the subject (from a medieval farce)\n• un temps de chien — awful weather\n• myope comme une taupe — blind as a bat (lit. a mole)\n• avoir d'autres chats à fouetter — to have bigger fish to fry\n• être comme un poisson dans l'eau — to be in one's element\nNote how the animals differ from English: chat vs frog, mole vs bat, cats vs fish.",
        "• poser un lapin à qqn — хэн нэгнийг хүлээлгээд ирэхгүй байх (шууд: туулай тавих)\n• avoir un chat dans la gorge — хоолой сөөх (шууд: хоолойд муур)\n• quand les poules auront des dents — хэзээ ч үгүй (шууд: тахиа шүдтэй болох үед)\n• il fait un froid de canard — тачигнасан хүйтэн\n• avoir une faim de loup — чонын өлсгөлөн\n• être une poule mouillée — хулчгар байх (шууд: норсон тахиа)\n• donner sa langue au chat — таахаа болих\n• revenons à nos moutons — сэдэв рүүгээ буцъя (шууд: хонинууд руугаа буцъя, дундад зууны хошин жүжгээс)\n• un temps de chien — аймшигтай цаг агаар\n• myope comme une taupe — туйлын холын хараа муу (шууд: мэлхий шиг)\n• avoir d'autres chats à fouetter — илүү чухал ажилтай байх\n• être comme un poisson dans l'eau — усанд загас шиг байх\нАмьтад англи хэлнийхээс хэрхэн ялгаатайг анзаар.",
      ),
    ],
    [
      ["poser un lapin", "позэ эн лапэн", "to stand someone up", "хүлээлгээд ирэхгүй байх"],
      ["un froid de canard", "эн фруа дө канар", "freezing cold", "тачигнасан хүйтэн"],
      ["une faim de loup", "үн фэн дө лу", "a ravenous hunger", "чонын өлсгөлөн"],
      ["une poule mouillée", "үн пуль муйэ", "a coward", "хулчгар хүн"],
      ["revenons à nos moutons", "рөвөнон а но мутон", "let's get back to the point", "сэдэв рүүгээ буцъя"],
      ["donner sa langue au chat", "донэ са ланг о ша", "to give up (guessing)", "таахаа болих"],
    ],
    [
      ["Il m'a posé un lapin hier soir.", "иль ма позэ эн лапэн ер суар", "He stood me up last night.", "Тэр өчигдөр орой намайг хүлээлгээд ирээгүй."],
      ["À Oulan-Bator, en janvier, il fait un froid de canard !", "а улан-батор, ан жанвье, иль фэ эн фруа дө канар", "In Ulaanbaatar in January, it's freezing cold!", "Нэгдүгээр сард Улаанбаатарт тачигнасан хүйтэн!"],
      ["Bon, revenons à nos moutons.", "бон, рөвөнон а но мутон", "Right, let's get back to the point.", "За, сэдэв рүүгээ буцъя."],
    ],
    [
      ["“poser un lapin à quelqu'un” means…", "“poser un lapin à quelqu'un” гэдэг нь…", [["to stand someone up", "хүлээлгээд ирэхгүй байх"], ["to give someone a pet", "хэн нэгэнд тэжээвэр амьтан өгөх"], ["to cook rabbit", "туулайн мах чанах"]], 0],
      ["“quand les poules auront des dents” means…", "“quand les poules auront des dents” гэдэг нь…", [["never", "хэзээ ч үгүй"], ["soon", "удахгүй"], ["in spring", "хавар"]], 0],
      ["“avoir un chat dans la gorge” corresponds to the English…", "“avoir un chat dans la gorge” нь англи хэлний… -тэй дүйнэ", ["have a frog in one's throat", "let the cat out of the bag", "raining cats and dogs"], 0],
    ],
  ),
  FL(
    "fc2-idioms-food",
    ["Idioms with food", "Хоол хүнстэй хэлц"],
    ["Raconter des salades, tomber dans les pommes, avoir du pain sur la planche…", "Raconter des salades, tomber dans les pommes, avoir du pain sur la planche…"],
    14,
    [
      T(
        "On en fait tout un fromage",
        "Бяслаг хийх нь",
        "Food is central to French culture, and to French idioms:\n• raconter des salades — to tell lies\n• tomber dans les pommes — to faint\n• avoir du pain sur la planche — to have a lot of work ahead\n• en faire tout un fromage — to make a big fuss about it\n• c'est la fin des haricots — it's the end, all is lost\n• ce n'est pas mes oignons — it's none of my business\n• avoir la pêche / la banane — to be in great shape, cheerful\n• être haut comme trois pommes — to be very small (a child)\n• couper la poire en deux — to split the difference\n• mettre du beurre dans les épinards — to improve one's finances\n• les carottes sont cuites — it's over, there's no hope\n• c'est du gâteau — it's a piece of cake",
        "Хоол Францын соёл, мөн францын хэлцийн гол хэсэг:\n• raconter des salades — худал ярих (шууд: салат ярих)\n• tomber dans les pommes — ухаан алдах (шууд: алим руу унах)\n• avoir du pain sur la planche — их ажил хүлээж байх (шууд: банзан дээр талх)\n• en faire tout un fromage — жижиг зүйлийг томруулах (шууд: бүхэл бяслаг хийх)\n• c'est la fin des haricots — бүх юм дууссан (шууд: шошны төгсгөл)\n• ce n'est pas mes oignons — миний хэрэг биш (шууд: миний сонгино биш)\n• avoir la pêche / la banane — эрч хүчтэй, хөгжилтэй байх\n• être haut comme trois pommes — их жижигхэн байх (хүүхэд)\n• couper la poire en deux — хагас хагасаар буулт хийх (шууд: лийрийг хоёр хуваах)\n• mettre du beurre dans les épinards — санхүүгээ сайжруулах (шууд: бууцайд цөцгийн тос хийх)\n• les carottes sont cuites — бүх юм дууссан, найдваргүй (шууд: лууван болчихсон)\n• c'est du gâteau — их амархан (шууд: бялуу)",
      ),
    ],
    [
      ["raconter des salades", "раконтэ дэ салад", "to tell lies", "худал ярих"],
      ["tomber dans les pommes", "томбэ дан лэ пом", "to faint", "ухаан алдах"],
      ["avoir du pain sur la planche", "авуар дү пэн сюр ла планш", "to have a lot of work", "их ажилтай байх"],
      ["en faire tout un fromage", "ан фэр ту тэн фромаж", "to make a fuss", "хэт томруулах"],
      ["couper la poire en deux", "купэ ла пуар ан дө", "to split the difference", "хагас хагасаар буулт хийх"],
      ["c'est du gâteau", "сэ дү гато", "it's a piece of cake", "их амархан"],
    ],
    [
      ["Arrête de me raconter des salades !", "арэт дө мө раконтэ дэ салад", "Stop telling me lies!", "Надад худал ярихаа боль!"],
      ["Avec ce projet, on a du pain sur la planche.", "авэк сө прожэ, он на дү пэн сюр ла планш", "With this project, we have a lot of work ahead.", "Энэ төслөөр бидэнд их ажил хүлээж байна."],
      ["On coupe la poire en deux : cinquante euros chacun ?", "он куп ла пуар ан дө : сэнкант өро шакэн", "Let's split the difference: fifty euros each?", "Хагас хагасаар буулт хийе: тус бүр тавин евро?"],
    ],
    [
      ["“tomber dans les pommes” means…", "“tomber dans les pommes” гэдэг нь…", [["to faint", "ухаан алдах"], ["to pick apples", "алим түүх"], ["to fall in love", "дурлах"]], 0],
      ["“Ce n'est pas mes oignons” means…", "“Ce n'est pas mes oignons” гэдэг нь…", [["it's none of my business", "миний хэрэг биш"], ["I don't like onions", "би сонгинод дургүй"], ["I'm not crying", "би уйлахгүй байна"]], 0],
      ["“Les carottes sont cuites” means…", "“Les carottes sont cuites” гэдэг нь…", [["it's over, there's no hope", "дууссан, найдваргүй"], ["dinner is ready", "оройн хоол бэлэн"], ["it's healthy", "эрүүл"]], 0],
    ],
  ),
  FL(
    "fc2-proverbs-and-sayings",
    ["Proverbs and sayings", "Зүйр цэцэн үг"],
    ["French proverbs, their meaning and their Mongolian equivalents.", "Францын зүйр үгс, тэдний утга ба монгол дүйцэл."],
    14,
    [
      T(
        "Les proverbes",
        "Зүйр үгс",
        "• Petit à petit, l'oiseau fait son nid. — Little by little the bird builds its nest. (Mongolian: Дусал дусал хуран далай болно.)\n• Il ne faut pas vendre la peau de l'ours avant de l'avoir tué. — Don't count your chickens before they hatch.\n• Qui sème le vent récolte la tempête. — Who sows the wind reaps the storm.\n• L'habit ne fait pas le moine. — Clothes don't make the man. (Mongolian: Гадар нь гоё, дотор нь годгор.)\n• Chat échaudé craint l'eau froide. — Once bitten, twice shy. (Mongolian: Сүүнд түлэгдсэн хүн усыг үлээж уудаг.)\n• Il n'y a pas de fumée sans feu. — No smoke without fire.\n• Mieux vaut tard que jamais. — Better late than never.\n• Les absents ont toujours tort. — The absent are always wrong.\n• À cheval donné, on ne regarde pas les dents. — Don't look a gift horse in the mouth.\nUse: in speech, people often say only the first half: « Petit à petit… », « Chat échaudé… » — the listener completes it.",
        "• Petit à petit, l'oiseau fait son nid. — Бага багаар шувуу үүрээ засна. (Монгол: Дусал дусал хуран далай болно.)\n• Il ne faut pas vendre la peau de l'ours avant de l'avoir tué. — Баавгайг алахаас өмнө арьсыг нь бүү зар.\n• Qui sème le vent récolte la tempête. — Салхи тарьсан хүн шуурга хураана.\n• L'habit ne fait pas le moine. — Дээл лам болгодоггүй. (Монгол: Гадар нь гоё, дотор нь годгор.)\n• Chat échaudé craint l'eau froide. — Халуун усанд түлэгдсэн муур хүйтэн уснаас айдаг. (Монгол: Сүүнд түлэгдсэн хүн усыг үлээж уудаг.)\n• Il n'y a pas de fumée sans feu. — Галгүй газар утаа гарахгүй.\n• Mieux vaut tard que jamais. — Огт үгүйгээс оройтсон нь дээр.\n• Les absents ont toujours tort. — Байхгүй хүн үргэлж буруутай.\n• À cheval donné, on ne regarde pas les dents. — Бэлэглэсэн морины шүдийг үздэггүй.\нХэрэглээ: ярианд ихэвчлэн эхний хагасыг л хэлдэг: « Petit à petit… », « Chat échaudé… » — сонсогч нь гүйцээдэг.",
      ),
    ],
    [
      ["le proverbe", "лө провэрб", "proverb", "зүйр үг"],
      ["semer", "сөмэ", "to sow", "тарих"],
      ["récolter", "рэколтэ", "to reap, harvest", "хураах"],
      ["l'habit (m)", "лаби", "garment, habit", "хувцас"],
      ["échaudé(e)", "эшодэ", "scalded", "түлэгдсэн"],
      ["la fumée", "ла фюмэ", "smoke", "утаа"],
    ],
    [
      ["Petit à petit, l'oiseau fait son nid.", "пөти та пөти, луазо фэ сон ни", "Little by little, the bird builds its nest.", "Бага багаар шувуу үүрээ засна."],
      ["Ne vends pas la peau de l'ours avant de l'avoir tué !", "нө ван па ла по дө лурс аван дө лавуар тюэ", "Don't sell the bear's skin before you've killed it!", "Баавгайг алахаас өмнө арьсыг нь бүү зар!"],
      ["Il n'y a pas de fumée sans feu.", "иль ни я па дө фюмэ сан фө", "There's no smoke without fire.", "Галгүй газар утаа гарахгүй."],
    ],
    [
      ["“Chat échaudé craint l'eau froide” means…", "“Chat échaudé craint l'eau froide” гэдэг нь…", [["once bitten, twice shy", "нэг удаа түлэгдсэн хүн болгоомжтой болдог"], ["cats hate water", "муур усанд дургүй"], ["winter is coming", "өвөл ирж байна"]], 0],
      ["Which French proverb matches “Don't count your chickens before they hatch”?", "Аль франц зүйр үг “Don't count your chickens before they hatch”-тэй дүйх вэ?", ["Il ne faut pas vendre la peau de l'ours avant de l'avoir tué.", "Mieux vaut tard que jamais.", "Les absents ont toujours tort."], 0],
      ["“L'habit ne fait pas le moine” means…", "“L'habit ne fait pas le moine” гэдэг нь…", [["appearances can be deceptive", "гадаад төрх хуурамч байж болно"], ["monks wear habits", "лам нар дээл өмсдөг"], ["clothes are expensive", "хувцас үнэтэй"]], 0],
    ],
  ),
  FL(
    "fc2-idioms-in-context",
    ["Idioms in context", "Хэлцийг нөхцөлд нь"],
    ["Using idioms naturally, avoiding clichés, and understanding regional expressions.", "Хэлцийг байгалиар хэрэглэж, хэвшмэл үгнээс зайлсхийж, бүс нутгийн хэллэгийг ойлгох."],
    16,
    [
      T(
        "Bien employer les expressions",
        "Хэллэгийг зөв хэрэглэх",
        "Knowing idioms is not enough; at C2 you must feel when to use them.\n• Register: « casser les pieds » is familiar; « importuner » is formal. « Tomber dans les pommes » works with friends, not in a medical report.\n• Dose: one well-placed idiom enlivens a talk; five in a row sound artificial.\n• Exact form: idioms are frozen. « Coûter les yeux de la tête », not « les yeux du visage ».\n• Clichés to avoid in writing: « à l'heure où », « force est de constater », « dans le monde d'aujourd'hui » — overused in student essays.\n• Regional variety: in Belgium « savoir » can mean « pouvoir » (je ne sais pas venir = I can't come); in Quebec « c'est plate » (it's boring), « tiguidou » (all right), « avoir de la misère » (to have trouble doing something); in Switzerland « septante, huitante, nonante »; in West Africa « gâter le coin » (to spoil the mood, from Ivorian French).",
        "Хэлц мэдэх нь хангалтгүй; C2 түвшинд хэзээ хэрэглэхээ мэдрэх ёстой.\n• Түвшин: « casser les pieds » дотно; « importuner » албан. « Tomber dans les pommes » найз нартай тохирно, эмнэлгийн тайланд биш.\n• Хэмжээ: нэг оновчтой хэлц илтгэлийг амилуулна; дараалсан тав нь зохиомол сонсогдоно.\n• Яг хэлбэр: хэлц тогтмол байдаг. « Coûter les yeux de la tête », « les yeux du visage » биш.\n• Бичигт зайлсхийх хэвшмэл үгс: « à l'heure où », « force est de constater », « dans le monde d'aujourd'hui » — оюутны эссэд хэт хэрэглэгддэг.\n• Бүс нутгийн ялгаа: Бельгид « savoir » нь « pouvoir » гэсэн утгатай байж болно (je ne sais pas venir = би ирж чадахгүй); Квебект « c'est plate » (уйтгартай), « tiguidou » (за, болж байна), « avoir de la misère » (… хийхэд бэрхшээлтэй); Швейцарьт « septante, huitante, nonante »; Баруун Африкт « gâter le coin » (сэтгэл санааг сүйтгэх, Кот-д'Ивуарын франц хэлнээс).",
      ),
    ],
    [
      ["figé(e)", "фижэ", "frozen, fixed", "тогтмол"],
      ["le cliché", "лө клишэ", "cliché", "хэвшмэл үг"],
      ["importuner", "эмпортюнэ", "to bother (formal)", "төвөг удах"],
      ["c'est plate (Québec)", "сэ плат", "it's boring", "уйтгартай"],
      ["force est de constater", "форс э дө констатэ", "one has to admit", "хүлээн зөвшөөрөх ёстой"],
      ["savoir (Belgique) = pouvoir", "савуар", "can (Belgian usage)", "чадах (Бельгид)"],
    ],
    [
      ["Une expression bien placée vaut mieux que cinq clichés.", "үн экспрэсьон бьен пласэ во мьё кө сэнк клишэ", "One well-placed expression is worth more than five clichés.", "Нэг оновчтой хэллэг таван хэвшмэл үгнээс дээр."],
      ["Au Québec, on dit « c'est plate » pour « c'est ennuyeux ».", "о кэбэк, он ди сэ плат пур сэ тан нюийё", "In Quebec they say “c'est plate” for “it's boring”.", "Квебект « c'est ennuyeux »-ийн оронд « c'est plate » гэдэг."],
      ["Je ne sais pas venir demain. (Belgique)", "жө нө сэ па вөнир дөмэн", "I can't come tomorrow. (Belgium)", "Би маргааш ирж чадахгүй. (Бельги)"],
    ],
    [
      ["Idioms are “figés”, which means…", "Хэлц “figés” гэдэг нь…", [["their form is fixed", "хэлбэр нь тогтмол"], ["they are old-fashioned", "хуучирсан"], ["they are cold", "хүйтэн"]], 0],
      ["In Belgium, “je ne sais pas venir” means…", "Бельгид “je ne sais pas venir” гэдэг нь…", [["I can't come", "би ирж чадахгүй"], ["I don't know how to come", "яаж ирэхээ мэдэхгүй"], ["I don't know if I'm coming", "ирэх эсэхээ мэдэхгүй"]], 0],
      ["Which phrase is a cliché to avoid in essays?", "Аль хэллэг эссэд зайлсхийх хэвшмэл үг вэ?", ["dans le monde d'aujourd'hui", "en revanche", "toutefois"], 0],
    ],
  ),
];

export const frenchC2Part1: Module[] = [
  mod(1, "near-native-comprehension", ["Near-native comprehension", "Төрөлх хэлтэнтэй ойролцоо ойлголт"], ["Cultural references, wordplay, slang and verlan, humour and natural conversation.", "Соёлын сануулга, үгийн тоглоом, хар яриа ба верлан, хошигнол, байгалийн яриа."], m1),
  mod(2, "idioms", ["Idioms and proverbs", "Хэлц ба зүйр үг"], ["Idioms with the body, animals and food, proverbs and using idioms in context.", "Биеийн эрхтэн, амьтан, хоолтой хэлц, зүйр үг, хэлцийг нөхцөлд нь хэрэглэх."], m2),
];
