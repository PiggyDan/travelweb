import type { Module } from "../types";
import { FL, mod, T } from "./french-common";

/* French — Mastery C2, modules 3–4 (stylistic writing; literary texts). For Mongolian speakers. To be checked by a French teacher.
   All literary quotations are from authors who died more than 70 years ago (public domain). */

const m3 = [
  FL(
    "fc2-passe-simple",
    ["The passé simple", "Passé simple — энгийн өнгөрсөн цаг"],
    ["The literary past tense: forms, use and recognition.", "Уран зохиолын өнгөрсөн цаг: хэлбэр, хэрэглээ, таних."],
    18,
    [
      T(
        "Le temps du récit",
        "Өгүүлэмжийн цаг",
        "The passé simple is the tense of written narration: novels, tales, history books, and newspaper stories in a literary style. It is almost never spoken. It presents completed actions, one after the other, cut off from the present. The imparfait gives the background.\nForms (3rd person is by far the most frequent):\n• -er verbs: il parla, ils parlèrent (je parlai, tu parlas, nous parlâmes, vous parlâtes)\n• -ir / most -re: il finit, ils finirent; il prit, ils prirent; il dit, ils dirent\n• -u type: il fut (être), il eut (avoir), il put, il voulut, il connut, il lut, ils furent\n• Special: il vint, ils vinrent (venir); il tint (tenir); il fit (faire); il vit (voir); il naquit (naître); il mourut (mourir).\nExample: Il ouvrit la porte, regarda la steppe et sortit sans un mot. Le vent soufflait.\nAt C2 you must recognise all forms instantly and be able to write a short story in the passé simple.",
        "Passé simple бол бичгийн өгүүлэмжийн цаг: роман, үлгэр, түүхийн ном, уран зохиолын хэв маягтай сонины нийтлэл. Ярианд бараг хэрэглэдэггүй. Одоогоос тасарсан, дараалан болсон дууссан үйлдлийг илэрхийлнэ. Imparfait арын дэвсгэрийг өгдөг.\нХэлбэр (3-р бие хамгийн их тохиолддог):\n• -er үйл үг: il parla, ils parlèrent (je parlai, tu parlas, nous parlâmes, vous parlâtes)\n• -ir / ихэнх -re: il finit, ils finirent; il prit, ils prirent; il dit, ils dirent\n• -u төрөл: il fut (être), il eut (avoir), il put, il voulut, il connut, il lut, ils furent\n• Онцгой: il vint, ils vinrent (venir); il tint (tenir); il fit (faire); il vit (voir); il naquit (naître — төрөх); il mourut (mourir — үхэх).\нЖишээ: Il ouvrit la porte, regarda la steppe et sortit sans un mot. Le vent soufflait. (Тэр хаалгаа онгойлгож, тал руу харж, үг хэлэлгүй гарав. Салхи үлээж байлаа.)\nC2 түвшинд бүх хэлбэрийг шууд таньж, passé simple-ээр богино өгүүллэг бичиж чаддаг байх ёстой.",
      ),
    ],
    [
      ["il fut", "иль фү", "he was (être)", "тэр байв"],
      ["il eut", "иль ү", "he had (avoir)", "тэр байсан (avoir)"],
      ["il fit", "иль фи", "he did, made (faire)", "тэр хийв"],
      ["il vint", "иль вэн", "he came (venir)", "тэр ирэв"],
      ["il naquit", "иль наки", "he was born (naître)", "тэр төрөв"],
      ["le récit", "лө рэси", "narrative, story", "өгүүлэмж"],
    ],
    [
      ["Il ouvrit la porte et sortit sans un mot.", "иль уври ла порт э сорти сан зэн мо", "He opened the door and went out without a word.", "Тэр хаалгаа онгойлгоод үг хэлэлгүй гарав."],
      ["Gengis Khan naquit vers 1162.", "жанжис кан наки вэр мийль сан суасант-дуз", "Genghis Khan was born around 1162.", "Чингис хаан 1162 оны орчим төрсөн."],
      ["Ils vinrent à cheval et repartirent à l'aube.", "иль вэнр а шөваль э рөпартир а лоб", "They came on horseback and left again at dawn.", "Тэд морьтой ирж, үүрээр буцав."],
    ],
    [
      ["The passé simple is mainly used…", "Passé simple-ийг голчлон… хэрэглэдэг", [["in written narration", "бичгийн өгүүлэмжид"], ["in everyday conversation", "өдөр тутмын ярианд"], ["for future plans", "ирээдүйн төлөвлөгөөнд"]], 0],
      ["“il fut” is the passé simple of…", "“il fut” бол… -ийн passé simple", ["être", "fuir", "faire"], 0],
      ["Passé simple of “venir”, 3rd person plural:", "“venir”-ийн passé simple, 3-р бие олон тоо:", ["ils vinrent", "ils venèrent", "ils vinurent"], 0],
      ["In a story, which tense gives the background?", "Өгүүллэгт аль цаг арын дэвсгэрийг өгдөг вэ?", ["l'imparfait", "le passé simple", "le futur"], 0],
    ],
  ),
  FL(
    "fc2-imparfait-du-subjonctif",
    ["The imperfect and pluperfect subjunctive", "Subjonctif-ийн imparfait ба plus-que-parfait"],
    ["Recognise literary subjunctives in classic texts.", "Сонгодог эхэд уран зохиолын subjonctif-ийг таних."],
    16,
    [
      T(
        "Un subjonctif littéraire",
        "Уран зохиолын subjonctif",
        "In classical and very formal French, the subjunctive follows the sequence of tenses: after a main verb in the past, the subordinate takes the imperfect subjunctive (simultaneous) or the pluperfect subjunctive (anterior).\n• Imperfect subjunctive, built from the passé simple: qu'il parlât, qu'il fût, qu'il eût, qu'il fît, qu'il vînt, qu'il prît. (Other persons — que nous parlassions — sound comic today.)\n• Pluperfect subjunctive: qu'il eût parlé, qu'il fût venu.\nModern French: Il fallait qu'il vienne. Literary French: Il fallait qu'il vînt.\nThe pluperfect subjunctive also appears as a literary past conditional (« conditionnel passé deuxième forme »): S'il l'eût voulu, il l'eût fait = S'il l'avait voulu, il l'aurait fait. Famous example from Pascal: « Le nez de Cléopâtre : s'il eût été plus court, toute la face de la terre aurait changé. »\nYou need to recognise these forms; you will rarely produce them, except in very formal or playful writing.",
        "Сонгодог болон маш албан франц хэлэнд subjonctif нь цагийн дарааллыг дагадаг: гол үйл үг өнгөрсөн цагт байвал дагавар өгүүлбэр imparfait du subjonctif (зэрэгцэн) эсвэл plus-que-parfait du subjonctif (өмнө нь)-ийг авна.\n• Imparfait du subjonctif нь passé simple-ээс үүснэ: qu'il parlât, qu'il fût, qu'il eût, qu'il fît, qu'il vînt, qu'il prît. (Бусад бие — que nous parlassions — өнөөдөр инээдтэй сонсогдоно.)\n• Plus-que-parfait du subjonctif: qu'il eût parlé, qu'il fût venu.\нОрчин үеийн франц: Il fallait qu'il vienne. Уран зохиолын франц: Il fallait qu'il vînt. (Тэр ирэх ёстой байсан.)\nPlus-que-parfait du subjonctif нь уран зохиолын өнгөрсөн нөхцөлт хэвийн үүрэг гүйцэтгэдэг (« conditionnel passé deuxième forme »): S'il l'eût voulu, il l'eût fait = S'il l'avait voulu, il l'aurait fait. (Хэрэв тэр хүссэн бол хийх байсан.) Паскалийн алдартай жишээ: « Le nez de Cléopâtre : s'il eût été plus court, toute la face de la terre aurait changé. » (Клеопатрын хамар: хэрэв арай богино байсан бол дэлхийн царай өөрчлөгдөх байсан.)\нЭдгээр хэлбэрийг таних хэрэгтэй; маш албан эсвэл тоглоомын бичгээс бусад тохиолдолд бараг хэрэглэхгүй.",
      ),
    ],
    [
      ["qu'il fût", "киль фү", "that he were (être)", "тэр байсан гэж (être)"],
      ["qu'il eût", "киль ү", "that he had (avoir)", "түүнд байсан гэж (avoir)"],
      ["qu'il vînt", "киль вэн", "that he came (venir)", "тэр ирсэн гэж"],
      ["la concordance des temps", "ла конкорданс дэ тан", "sequence of tenses", "цагийн дараалал"],
      ["soutenu(e)", "сутөню", "formal, elevated (register)", "өндөр (түвшин)"],
      ["désuet / désuète", "дэзюэ / дэзюэт", "old-fashioned", "хуучирсан"],
    ],
    [
      ["Il fallait qu'il vînt avant la nuit.", "иль фалэ киль вэн аван ла нюи", "He had to come before nightfall.", "Тэр шөнө болохоос өмнө ирэх ёстой байв."],
      ["S'il l'eût voulu, il l'eût fait.", "силь лү вули, иль лү фэ", "Had he wanted it, he would have done it.", "Хэрэв тэр хүссэн бол хийх байсан."],
      ["Ces formes sont aujourd'hui désuètes à l'oral.", "сэ форм сон тожурдюи дэзюэт а лораль", "These forms are now old-fashioned in speech.", "Эдгээр хэлбэр өнөөдөр ярианд хуучирсан."],
    ],
    [
      ["“qu'il fût” corresponds in modern French to…", "“qu'il fût” орчин үеийн франц хэлэнд… -тэй дүйнэ", ["qu'il soit", "qu'il fuie", "qu'il fait"], 0],
      ["“S'il l'eût voulu, il l'eût fait” means…", "“S'il l'eût voulu, il l'eût fait” гэдэг нь…", [["had he wanted it, he would have done it", "хэрэв тэр хүссэн бол хийх байсан"], ["he wants to do it", "тэр үүнийг хийхийг хүсч байна"], ["he will do it", "тэр үүнийг хийнэ"]], 0],
      ["When do you need these forms at C2?", "C2 түвшинд эдгээр хэлбэр хэзээ хэрэгтэй вэ?", [["mainly to recognise them in literary texts", "голчлон уран зохиолын эхэд таних"], ["in every conversation", "яриа бүрт"], ["in text messages", "мессежид"]], 0],
    ],
  ),
  FL(
    "fc2-figures-of-style",
    ["Figures of style", "Уран дүрслэлийн арга"],
    ["Metaphor, metonymy, chiasmus, oxymoron, hyperbole and more.", "Зүйрлэл, метоними, хиазм, оксюморон, гипербол болон бусад."],
    18,
    [
      T(
        "Les figures de style",
        "Уран дүрслэлийн арга",
        "• La comparaison: with a tool word (comme, tel, pareil à): « La steppe est comme une mer ».\n• La métaphore: without a tool word: « la mer d'herbe ».\n• La métonymie: naming a thing by something related: « boire un verre », « l'Élysée a réagi » (the presidency).\n• La personnification: « le vent hurle ».\n• L'hyperbole: exaggeration: « je meurs de faim ».\n• La litote: saying less to mean more: « Va, je ne te hais point » (Corneille) = I love you.\n• L'euphémisme: softening: « il nous a quittés » (he died).\n• L'oxymore: joining opposites: « cette obscure clarté qui tombe des étoiles » (Corneille).\n• Le chiasme: ABBA structure: « Il faut manger pour vivre et non pas vivre pour manger » (Molière).\n• L'anaphore: repetition at the start of clauses.\n• La gradation: rising sequence: « Va, cours, vole, et nous venge » (Corneille).\n• L'antithèse: contrasting ideas side by side.\nIn a commentary, never just name a figure: explain its effect.",
        "• La comparaison (харьцуулал): холбох үгтэй (comme, tel, pareil à): « La steppe est comme une mer » (Тал далай мэт).\n• La métaphore (зүйрлэл): холбох үггүй: « la mer d'herbe » (өвсний далай).\n• La métonymie (метоними): холбоотой зүйлээр нэрлэх: « boire un verre » (нэг аяга уух), « l'Élysée a réagi » (Элизе = ерөнхийлөгчийн газар хариу үйлдэл үзүүлэв).\n• La personnification (хүншүүлэл): « le vent hurle » (салхи улина).\n• L'hyperbole (хэтрүүлэл): « je meurs de faim » (өлсөж үхэх нь).\n• La litote (литот): их хэлэхийн тулд бага хэлэх: « Va, je ne te hais point » (Корнель — Яв, би чамайг үзэн яддаггүй) = Би чамд хайртай.\n• L'euphémisme (зөөлрүүлэл): « il nous a quittés » (тэр биднийг орхисон = нас барсан).\n• L'oxymore (оксюморон): эсрэг утгыг нэгтгэх: « cette obscure clarté qui tombe des étoiles » (одноос унах тэрхүү харанхуй гэгээ — Корнель).\n• Le chiasme (хиазм): ABBA бүтэц: « Il faut manger pour vivre et non pas vivre pour manger » (Амьдрахын тулд идэх ёстой, идэхийн тулд амьдрах биш — Мольер).\n• L'anaphore: өгүүлбэрийн эхэнд давтах.\n• La gradation (өсөлт): « Va, cours, vole, et nous venge » (Яв, гүй, нис, бидний өшөөг ав — Корнель).\n• L'antithèse: эсрэг санааг зэрэгцүүлэх.\нТайлбарт хэзээ ч зөвхөн арга нэрлээд орхиж болохгүй: үр нөлөөг нь тайлбарла.",
      ),
    ],
    [
      ["la métaphore", "ла мэтафор", "metaphor", "зүйрлэл"],
      ["la métonymie", "ла мэтоними", "metonymy", "метоними"],
      ["l'oxymore (m)", "локсимор", "oxymoron", "оксюморон"],
      ["le chiasme", "лө кьясм", "chiasmus", "хиазм"],
      ["la litote", "ла литот", "litotes, understatement", "литот"],
      ["la gradation", "ла градасьон", "climax, gradation", "өсөлт"],
    ],
    [
      ["« Va, je ne te hais point » est une litote célèbre.", "ва, жө нө тө э пуэн э түн литот сэлэбр", "“Go, I do not hate you” is a famous litotes.", "« Va, je ne te hais point » бол алдартай литот."],
      ["« L'Élysée a réagi » est une métonymie.", "лэлизэ а рэажи э түн мэтоними", "“The Élysée reacted” is a metonymy.", "« L'Élysée a réagi » бол метоними."],
      ["Ce chiasme met en valeur l'opposition entre manger et vivre.", "сө кьясм мэ тан валөр лопозисьон антр манжэ э вивр", "This chiasmus highlights the opposition between eating and living.", "Энэ хиазм идэх ба амьдрахын эсрэгцлийг тодотгож байна."],
    ],
    [
      ["“cette obscure clarté” is…", "“cette obscure clarté” бол…", ["an oxymoron", "a metonymy", "a hyperbole"], 0],
      ["“Il faut manger pour vivre et non pas vivre pour manger” is…", "“Il faut manger pour vivre et non pas vivre pour manger” бол…", ["a chiasmus", "a litotes", "a euphemism"], 0],
      ["“Il nous a quittés” (for someone who died) is…", "“Il nous a quittés” (нас барсан хүний тухай) бол…", ["a euphemism", "a hyperbole", "an anaphora"], 0],
      ["In a commentary, after naming a figure you must…", "Тайлбарт арга нэрлэсний дараа та… ёстой", [["explain its effect", "үр нөлөөг нь тайлбарлах"], ["translate it", "орчуулах"], ["count the words", "үгийг тоолох"]], 0],
    ],
  ),
  FL(
    "fc2-rhythm-and-syntax",
    ["Rhythm, syntax and sentence craft", "Хэмнэл, өгүүлбэр зүй, өгүүлбэр бүтээх ур"],
    ["Period, short sentences, ternary rhythm and word order for effect.", "Урт өгүүлбэр, богино өгүүлбэр, гурвалсан хэмнэл ба нөлөө үзүүлэх үгийн дараалал."],
    16,
    [
      T(
        "Écrire avec style",
        "Хэв маягтай бичих",
        "At C2, style is a choice. Tools:\n• Sentence length: alternate long, balanced sentences (la période) with short ones that strike. A short sentence after a long one creates emphasis.\n• Rythme ternaire: three elements give a sense of completeness: « Je suis venu, j'ai vu, j'ai vaincu ». Rythme binaire gives balance or opposition.\n• Word order: move an element to the start for emphasis (« De cette époque, il ne reste rien »), or delay the key word to the end (« Ce qu'il voulait, c'était la liberté »).\n• Nominal sentences: « Silence. Puis un cri. » — dramatic, journalistic.\n• Asyndeton (no connectors) for speed: « Il entra, s'assit, se tut. » Polysyndeton (repeated et) for accumulation.\n• Avoid: repetition of the same word (use synonyms or pronouns), « il y a » and « faire » everywhere, chains of « qui… qui… que ».\nRead your text aloud: French prose is judged by the ear.",
        "C2 түвшинд хэв маяг бол сонголт. Хэрэгсэл:\n• Өгүүлбэрийн урт: урт, тэнцвэртэй өгүүлбэр (la période)-ийг цохилттой богино өгүүлбэртэй ээлжлүүл. Урт өгүүлбэрийн дараах богино өгүүлбэр онцлолт үүсгэнэ.\n• Rythme ternaire (гурвалсан хэмнэл): гурван элемент бүрэн мэдрэмж өгнө: « Je suis venu, j'ai vu, j'ai vaincu » (Ирэв, үзэв, ялав). Хоёрдмол хэмнэл тэнцвэр эсвэл эсрэгцэл өгнө.\n• Үгийн дараалал: онцлохын тулд элементийг эхэнд гарга (« De cette époque, il ne reste rien » — Тэр үеэс юу ч үлдсэнгүй), эсвэл гол үгийг төгсгөлд хойшлуул (« Ce qu'il voulait, c'était la liberté » — Түүний хүссэн зүйл бол эрх чөлөө байлаа).\n• Нэрэн өгүүлбэр: « Silence. Puis un cri. » (Нам гүм. Дараа нь хашгираан.) — драматик, сэтгүүлзүйн.\n• Холбоосгүй (асиндетон) хурдны тулд: « Il entra, s'assit, se tut. » (Орж ирэв, суув, дуугүй болов.) Давтан et (полисиндетон) хуримтлалын тулд.\n• Зайлсхий: нэг үгийг давтах (ойролцоо үг, төлөөний үг хэрэглэ), хаа сайгүй « il y a », « faire », « qui… qui… que »-ийн гинжин холбоо.\нЭхээ чанга унш: франц зохиолыг чихээр дүгнэдэг.",
      ),
    ],
    [
      ["le rythme ternaire", "лө ритм тэрнэр", "ternary rhythm", "гурвалсан хэмнэл"],
      ["la période", "ла пэрьод", "long balanced sentence", "урт тэнцвэртэй өгүүлбэр"],
      ["la phrase nominale", "ла фраз номиналь", "nominal sentence", "нэрэн өгүүлбэр"],
      ["l'asyndète (f)", "лазэндэт", "asyndeton", "холбоосгүй өгүүлбэр"],
      ["la répétition", "ла рэпэтисьон", "repetition", "давталт"],
      ["la prose", "ла проз", "prose", "зохиол"],
    ],
    [
      ["Il entra, s'assit, se tut.", "иль антра, саси, сө тю", "He came in, sat down, fell silent.", "Орж ирэв, суув, дуугүй болов."],
      ["Ce qu'il voulait, c'était la liberté.", "сө киль вулэ, сэтэ ла либэртэ", "What he wanted was freedom.", "Түүний хүссэн зүйл бол эрх чөлөө байлаа."],
      ["Silence. Puis un cri.", "силанс. пюи эн кри", "Silence. Then a cry.", "Нам гүм. Дараа нь хашгираан."],
    ],
    [
      ["A short sentence after a long one creates…", "Урт өгүүлбэрийн дараах богино өгүүлбэр… үүсгэнэ", [["emphasis", "онцлолт"], ["confusion", "төөрөгдөл"], ["a grammar mistake", "дүрмийн алдаа"]], 0],
      ["“Je suis venu, j'ai vu, j'ai vaincu” has a…", "“Je suis venu, j'ai vu, j'ai vaincu” нь… -тай", [["ternary rhythm", "гурвалсан хэмнэл"], ["binary rhythm", "хоёрдмол хэмнэл"], ["no rhythm", "хэмнэлгүй"]], 0],
      ["“Il entra, s'assit, se tut.” uses…", "“Il entra, s'assit, se tut.” нь… -ийг хэрэглэсэн", [["asyndeton, for speed", "хурдны тулд холбоосгүй бүтэц"], ["polysyndeton", "давтан холбоос"], ["a metaphor", "зүйрлэл"]], 0],
    ],
  ),
  FL(
    "fc2-pastiche-and-rewriting",
    ["Pastiche and rewriting exercises", "Пастиш ба дахин бичих дасгал"],
    ["Rewrite a text in different registers and styles, after Queneau.", "Кенод тулгуурлан эхийг өөр түвшин, хэв маягаар дахин бичих."],
    16,
    [
      T(
        "Exercices de style",
        "Хэв маягийн дасгал",
        "In Exercices de style (1947), Raymond Queneau tells the same banal story — a man on a bus, a quarrel, a button on a coat — 99 times in 99 styles. It is the perfect C2 exercise. Take a simple event and rewrite it:\n• Neutral: Ce matin, dans le bus, un homme a marché sur le pied d'une femme. Elle s'est fâchée.\n• Familiar: Ce matin, dans le bus, y a un type qui a écrasé le pied d'une nana. Elle l'a pas raté !\n• Formal / administrative: Il a été porté à notre connaissance qu'un usager aurait occasionné un préjudice podal à une passagère.\n• Literary (passé simple): Ce matin-là, un homme, dans la foule du bus, posa le pied sur celui d'une inconnue. Elle se retourna, furieuse.\n• Journalistic headline: Ligne 21 : un pied écrasé tourne à l'altercation.\nAlso practise pastiche: imitating an author's style (long Proustian sentences, La Fontaine's moral at the end) — a classic exercise in French schools.",
        "Раймон Кено «Хэв маягийн дасгал» (1947)-даа нэгэн энгийн түүх — автобусанд суусан эр, маргаан, пальтоны товч — -ийг 99 хэв маягаар 99 удаа өгүүлдэг. Энэ бол C2-ын төгс дасгал. Энгийн үйл явдлыг аваад дахин бич:\n• Саармаг: Өнөө өглөө автобусанд нэг эр эмэгтэйн хөлийг гишгэв. Эмэгтэй уурлав.\n• Дотно: Өнөө өглөө автобусанд нэг залуу бүсгүйн хөлийг дэвсчихсэн. Бүсгүй түүнийг сайн загнасан!\n• Албан / захиргааны: Нэгэн зорчигч эмэгтэй зорчигчийн хөлд хохирол учруулсан байж болзошгүй тухай бидэнд мэдэгдсэн.\n• Уран зохиолын (passé simple): Тэр өглөө автобусны олны дунд нэгэн эр үл таних эмэгтэйн хөл дээр хөлөө тавив. Эмэгтэй эргэж харав, уур хилэнтэйгээр.\n• Сонины гарчиг: 21-р чиглэл: гишгэгдсэн хөл маргаан болон хувирав.\нМөн пастиш дадлагажуул: зохиолчийн хэв маягийг дуурайх (Прустын урт өгүүлбэр, Ла Фонтений төгсгөлийн сургамж) — Францын сургуулийн сонгодог дасгал.",
      ),
    ],
    [
      ["le pastiche", "лө пастиш", "pastiche, imitation of style", "хэв маягийн дуурайлал"],
      ["réécrire", "рээкрир", "to rewrite", "дахин бичих"],
      ["banal(e)", "баналь", "ordinary, banal", "энгийн"],
      ["l'altercation (f)", "лальтэркасьон", "altercation, quarrel", "маргаан"],
      ["l'usager (m)", "люзажэ", "user (of a public service)", "хэрэглэгч, зорчигч"],
      ["le préjudice", "лө прэжюдис", "harm, damage", "хохирол"],
    ],
    [
      ["Un homme posa le pied sur celui d'une inconnue.", "эн ном поза лө пье сюр сөлюи дүн нэнкону", "A man set his foot on that of a stranger.", "Нэгэн эр үл таних эмэгтэйн хөл дээр хөлөө тавив."],
      ["Ligne 21 : un pied écrasé tourne à l'altercation.", "линь вэн-тэ-эн : эн пье экразэ турн а лальтэркасьон", "Line 21: a crushed foot turns into a quarrel.", "21-р чиглэл: гишгэгдсэн хөл маргаан болон хувирав."],
      ["Réécrivez ce texte dans un registre soutenu.", "рээкривэ сө тэкст дан зэн рөжистр сутөню", "Rewrite this text in a formal register.", "Энэ эхийг өндөр түвшинд дахин бичнэ үү."],
    ],
    [
      ["In Exercices de style, Queneau tells the same story…", "«Хэв маягийн дасгал»-д Кено нэг түүхийг…", [["99 times in different styles", "өөр хэв маягаар 99 удаа"], ["once, very slowly", "нэг удаа, маш удаан"], ["in 99 languages", "99 хэлээр"]], 0],
      ["A pastiche is…", "Пастиш бол…", [["an imitation of an author's style", "зохиолчийн хэв маягийн дуурайлал"], ["a pastry", "гурилан бүтээгдэхүүн"], ["a summary", "хураангуй"]], 0],
      ["“Ligne 21 : un pied écrasé tourne à l'altercation” is in the style of…", "“Ligne 21 : un pied écrasé tourne à l'altercation” нь… -ийн хэв маягтай", [["a newspaper headline", "сонины гарчиг"], ["a love letter", "хайрын захидал"], ["a legal contract", "хуулийн гэрээ"]], 0],
    ],
  ),
];

const m4 = [
  FL(
    "fc2-la-fontaine",
    ["La Fontaine: fables", "Ла Фонтен: ёгт үлгэр"],
    ["« Le Corbeau et le Renard » (1668): reading, verse and moral.", "« Хэрээ ба үнэг » (1668): уншлага, шүлэг, сургамж."],
    18,
    [
      T(
        "Le Corbeau et le Renard",
        "Хэрээ ба үнэг",
        "Jean de La Fontaine (1621–1695) adapted Aesop's fables into elegant verse. Every French child learns this one by heart:\n\nMaître Corbeau, sur un arbre perché,\nTenait en son bec un fromage.\nMaître Renard, par l'odeur alléché,\nLui tint à peu près ce langage :\n« Hé ! bonjour, Monsieur du Corbeau.\nQue vous êtes joli ! que vous me semblez beau !\nSans mentir, si votre ramage\nSe rapporte à votre plumage,\nVous êtes le Phénix des hôtes de ces bois. »\n[…] Le Renard s'en saisit, et dit : « Mon bon Monsieur,\nApprenez que tout flatteur\nVit aux dépens de celui qui l'écoute.\nCette leçon vaut bien un fromage, sans doute. »\n\nNotes: inversion for verse (sur un arbre perché), passé simple (tint), the irony of « Monsieur du Corbeau » (a fake noble title), the rhyme ramage / plumage (song / feathers), and the moral spoken by the fox himself.",
        "Жан де Ла Фонтен (1621–1695) Эзопын ёгт үлгэрүүдийг гоёмсог шүлэг болгосон. Францын хүүхэд бүр үүнийг цээжилдэг:\n\нМодон дээр суусан Хэрээ ноён\нХушуундаа бяслаг барьжээ.\нҮнэрт нь татагдсан Үнэг ноён\нТүүнд ойролцоогоор ингэж хэлэв:\n« Хөөе! Сайн байна уу, Хэрээ ноёнтон.\нТа ямар хөөрхөн! Ямар гоё харагдаж байна!\нХудалгүйгээр, хэрэв таны дуу\нӨдөнд тань тохирох юм бол,\нТа энэ ойн оршин суугчдын Галт шувуу мөн. »\n[…] Үнэг түүнийг шүүрэн авч хэлэв: « Сайн эрхэм минь,\нМэдэж аваарай, бусдыг магтагч бүр\нСонсогчийнхоо зардлаар амьдардаг.\нЭнэ сургамж нэг бяслагийн үнэ цэнэтэй нь лавтай. »\n\нТэмдэглэл: шүлгийн төлөө урвуу дараалал (sur un arbre perché), passé simple (tint), « Monsieur du Corbeau » (хуурамч язгууртны цол)-гийн егөөдөл, ramage / plumage (дуу / өд) холбоц, сургамжийг үнэг өөрөө хэлж байгаа нь.",
      ),
    ],
    [
      ["la fable", "ла фабль", "fable", "ёгт үлгэр"],
      ["perché(e)", "пэршэ", "perched", "суусан (өндөрт)"],
      ["alléché(e)", "алэшэ", "tempted, lured", "татагдсан"],
      ["le ramage", "лө рамаж", "birdsong", "шувууны дуу"],
      ["le plumage", "лө плюмаж", "plumage, feathers", "өд"],
      ["le flatteur", "лө флатөр", "flatterer", "бусдыг магтагч"],
    ],
    [
      ["Tout flatteur vit aux dépens de celui qui l'écoute.", "ту флатөр ви о дэпан дө сөлюи ки лэкут", "Every flatterer lives at the expense of the one who listens.", "Бусдыг магтагч бүр сонсогчийнхоо зардлаар амьдардаг."],
      ["Le renard, par l'odeur alléché, s'approche.", "лө рөнар, пар лодөр алэшэ, сапрош", "The fox, lured by the smell, comes closer.", "Үнэрт татагдсан үнэг ойртож ирнэ."],
      ["La morale est prononcée par le renard lui-même.", "ла мораль э прононсэ пар лө рөнар люи-мэм", "The moral is spoken by the fox himself.", "Сургамжийг үнэг өөрөө хэлдэг."],
    ],
    [
      ["What does the fox want?", "Үнэг юу хүсч байна вэ?", [["the crow's cheese", "хэрээний бяслаг"], ["to learn to sing", "дуулж сурах"], ["the crow's tree", "хэрээний мод"]], 0],
      ["What is the moral?", "Сургамж нь юу вэ?", [["flatterers live at the expense of those who listen to them", "магтагчид сонсогчийнхоо зардлаар амьдардаг"], ["crows sing beautifully", "хэрээ гоё дуулдаг"], ["cheese is precious", "бяслаг үнэтэй"]], 0],
      ["“ramage” and “plumage” refer to the crow's…", "“ramage” ба “plumage” нь хэрээний… -ийг хэлдэг", [["song and feathers", "дуу ба өд"], ["beak and claws", "хушуу ба хумс"], ["nest and eggs", "үүр ба өндөг"]], 0],
    ],
  ),
  FL(
    "fc2-baudelaire",
    ["Baudelaire: modern poetry", "Бодлер: орчин үеийн яруу найраг"],
    ["« L'Albatros » from Les Fleurs du mal (1857–1861).", "«Цомын шувуу» — «Хорон цэцэг»-ээс (1857–1861)."],
    18,
    [
      T(
        "L'Albatros",
        "Цомын шувуу",
        "Charles Baudelaire (1821–1867) is the father of modern French poetry. In « L'Albatros », sailors catch the great sea bird and mock it on deck. The last stanza gives the key:\n\nLe Poète est semblable au prince des nuées\nQui hante la tempête et se rit de l'archer ;\nExilé sur le sol au milieu des huées,\nSes ailes de géant l'empêchent de marcher.\n\nAnalysis: the whole poem is an extended metaphor (une allégorie): the albatross is the poet — magnificent in the sky (the world of art and the ideal), clumsy and ridiculed on the ground (society). Note the alexandrines (12-syllable lines), the paradox in the last line (wings that should give freedom prevent walking), and the rhymes nuées / huées.\nThe collection Les Fleurs du mal was prosecuted for offending public morals in 1857; six poems were banned until 1949.",
        "Шарль Бодлер (1821–1867) бол Францын орчин үеийн яруу найргийн эцэг. «Цомын шувуу»-нд далайчид далайн том шувууг барьж, тавцан дээр шоолдог. Сүүлийн бадаг түлхүүр нь:\n\нЯруу найрагч бол үүлсийн хунтайжтай адил,\нШуурганд эргэлдэж, харваачийг шоолдог;\нХашгираан дунд газарт цөлөгдсөн,\нАварга далавч нь түүнийг алхуулахгүй.\n\нШинжилгээ: шүлэг бүхэлдээ өргөтгөсөн зүйрлэл (une allégorie): цомын шувуу бол яруу найрагч — тэнгэрт (урлаг ба эрхэм зорилгын ертөнц) сүрлэг, газар (нийгэм) дээр болхи, шоолуулсан. Александрин мөрүүд (12 үетэй), сүүлийн мөрийн парадокс (эрх чөлөө өгөх ёстой далавч алхахад саад болдог), nuées / huées холбоцыг анзаар.\n«Хорон цэцэг» түүврийг 1857 онд олон нийтийн ёс суртахууныг доромжилсон хэмээн шүүхэд өгч; зургаан шүлгийг 1949 он хүртэл хориглосон.",
      ),
    ],
    [
      ["la nuée", "ла нюэ", "cloud (literary)", "үүл (уран зохиолын)"],
      ["la huée", "ла юэ", "booing, jeer", "шоолох хашгираан"],
      ["hanter", "антэ", "to haunt, frequent", "эргэлдэх, байнга очих"],
      ["l'alexandrin (m)", "лалэксандрэн", "alexandrine (12-syllable line)", "12 үетэй мөр"],
      ["l'allégorie (f)", "лалэгори", "allegory", "өргөтгөсөн зүйрлэл"],
      ["la strophe", "ла строф", "stanza", "бадаг"],
    ],
    [
      ["Le Poète est semblable au prince des nuées.", "лө поэт э самблабль о прэнс дэ нюэ", "The Poet is like the prince of the clouds.", "Яруу найрагч бол үүлсийн хунтайжтай адил."],
      ["Ses ailes de géant l'empêchent de marcher.", "сэ зэль дө жэан лампэш дө маршэ", "His giant's wings prevent him from walking.", "Аварга далавч нь түүнийг алхуулахгүй."],
      ["Le poème entier est une allégorie du poète.", "лө поэм антье э түн алэгори дү поэт", "The whole poem is an allegory of the poet.", "Шүлэг бүхэлдээ яруу найрагчийн тухай өргөтгөсөн зүйрлэл."],
    ],
    [
      ["What does the albatross represent?", "Цомын шувуу юуг төлөөлдөг вэ?", [["the poet", "яруу найрагчийг"], ["the sailors", "далайчдыг"], ["the sea", "далайг"]], 0],
      ["What is paradoxical in the last line?", "Сүүлийн мөрөнд юу парадокс вэ?", [["the giant wings prevent walking", "аварга далавч алхахад саад болдог"], ["the bird can swim", "шувуу сэлж чаддаг"], ["the poet is rich", "яруу найрагч баян"]], 0],
      ["An alexandrine has…", "Александрин мөр… -тэй", [["12 syllables", "12 үе"], ["8 syllables", "8 үе"], ["14 lines", "14 мөр"]], 0],
    ],
  ),
  FL(
    "fc2-flaubert",
    ["Flaubert: the realist novel", "Флобер: реалист роман"],
    ["Madame Bovary (1857), free indirect speech and the search for the right word.", "«Хатагтай Бовари» (1857), чөлөөт шууд бус яриа ба оновчтой үгийн эрэл."],
    18,
    [
      T(
        "Madame Bovary",
        "Хатагтай Бовари",
        "Gustave Flaubert (1821–1880) spent five years writing Madame Bovary, shouting his sentences aloud in his « gueuloir » to test their rhythm. He sought « le mot juste ». Emma, a doctor's wife in Normandy, dreams of the passions she has read about in novels and is crushed by provincial boredom. Excerpt:\n\n« Mais elle, sa vie était froide comme un grenier dont la lucarne est au nord, et l'ennui, araignée silencieuse, filait sa toile dans l'ombre à tous les coins de son cœur. »\n\nAnalysis: a comparison (froide comme un grenier), a metaphor (l'ennui, araignée silencieuse) developed into an image (filait sa toile), and the imparfait of habit and duration. Flaubert also masters le discours indirect libre (free indirect speech): the narrator adopts the character's thoughts without « elle pensait que »: « Pourquoi, mon Dieu, s'était-elle mariée ? »\nThe word « bovarysme » now means dissatisfaction caused by romantic illusions.",
        "Гюстав Флобер (1821–1880) «Хатагтай Бовари»-г таван жил бичиж, хэмнэлийг шалгахын тулд өгүүлбэрүүдээ « gueuloir » (хашгирах өрөө)-доо чангаар хашгирдаг байжээ. Тэр « le mot juste » (оновчтой үг)-ийг эрэлхийлдэг байв. Нормандын эмчийн эхнэр Эмма романд уншсан хүсэл тачаалаа мөрөөдөж, хөдөөний уйтгарт дарагддаг. Хэсэг:\n\n« Харин түүний амьдрал цонх нь хойш харсан дээврийн өрөө мэт хүйтэн байсан бөгөөд уйтгар хэмээх чимээгүй аалз зүрхнийх нь өнцөг булан бүрт сүүдэрт тороо нэхэж байв. »\n\нШинжилгээ: харьцуулал (froide comme un grenier), дүрслэл болон өргөжсөн зүйрлэл (l'ennui, araignée silencieuse … filait sa toile), зуршил, үргэлжлэлийн imparfait. Флобер мөн le discours indirect libre (чөлөөт шууд бус яриа)-г эзэмшсэн: өгүүлэгч « elle pensait que »-гүйгээр дүрийн бодлыг өөрийн болгодог: « Бурхан минь, тэр яагаад гэрлэсэн юм бэ? »\n« Bovarysme » гэдэг үг одоо романтик хуурмаг ойлголтоос үүдэлтэй сэтгэл ханамжгүй байдлыг илэрхийлдэг.",
      ),
    ],
    [
      ["le mot juste", "лө мо жюст", "the exact word", "оновчтой үг"],
      ["l'ennui (m)", "ланнюи", "boredom", "уйтгар"],
      ["le grenier", "лө грөнье", "attic", "дээврийн өрөө"],
      ["l'araignée (f)", "ларэнье", "spider", "аалз"],
      ["le discours indirect libre", "лө дискур эндирэкт либр", "free indirect speech", "чөлөөт шууд бус яриа"],
      ["le bovarysme", "лө боваризм", "romantic dissatisfaction", "романтик сэтгэл ханамжгүй байдал"],
    ],
    [
      ["Sa vie était froide comme un grenier.", "са ви этэ фруад ком эн грөнье", "Her life was cold as an attic.", "Түүний амьдрал дээврийн өрөө мэт хүйтэн байв."],
      ["Flaubert cherchait toujours le mot juste.", "флобэр шэршэ тужур лө мо жюст", "Flaubert always sought the exact word.", "Флобер үргэлж оновчтой үгийг эрэлхийлдэг байв."],
      ["Pourquoi, mon Dieu, s'était-elle mariée ?", "пуркуа, мон дьё, сэтэ-тэль марье", "Why, my God, had she married?", "Бурхан минь, тэр яагаад гэрлэсэн юм бэ?"],
    ],
    [
      ["In “l'ennui, araignée silencieuse”, boredom is compared to…", "“l'ennui, araignée silencieuse”-д уйтгарыг… -тэй зүйрлэсэн", [["a silent spider", "чимээгүй аалз"], ["a cold attic", "хүйтэн дээврийн өрөө"], ["a window", "цонх"]], 0],
      ["Free indirect speech presents a character's thoughts…", "Чөлөөт шууд бус яриа дүрийн бодлыг… илэрхийлдэг", [["without “she thought that”", "« elle pensait que »-гүйгээр"], ["in quotation marks", "хашилтанд"], ["in the future tense", "ирээдүй цагт"]], 0],
      ["“le bovarysme” means…", "“le bovarysme” гэдэг нь…", [["dissatisfaction caused by romantic illusions", "романтик хуурмаг ойлголтоос үүдэлтэй сэтгэл ханамжгүй байдал"], ["love of cows", "үхэрт хайртай байх"], ["a medical treatment", "эмчилгээ"]], 0],
    ],
  ),
  FL(
    "fc2-proust",
    ["Proust: memory and the long sentence", "Пруст: дурсамж ба урт өгүүлбэр"],
    ["The madeleine episode from Du côté de chez Swann (1913).", "«Сваны зүгт» (1913)-ийн мадлены хэсэг."],
    18,
    [
      T(
        "La madeleine",
        "Мадлен",
        "Marcel Proust (1871–1922) wrote À la recherche du temps perdu, a novel in seven volumes about time, memory and art. In the most famous episode, the narrator dips a small cake into his tea, and the taste brings back his whole childhood:\n\n« Et tout d'un coup le souvenir m'est apparu. Ce goût, c'était celui du petit morceau de madeleine que le dimanche matin à Combray […] ma tante Léonie m'offrait après l'avoir trempé dans son infusion de thé ou de tilleul. »\n\nThis is « la mémoire involontaire »: a memory triggered by the senses, not by will, which brings the past back alive. Proust's sentences are famously long, with many subordinate clauses and parentheses, imitating the movement of thought. Reading tip: find the main subject and verb first, then attach the subordinate parts.\nThe expression « une madeleine de Proust » is now in everyday French.",
        "Марсель Пруст (1871–1922) цаг хугацаа, дурсамж, урлагийн тухай долоон боть роман «Алдагдсан цагийг эрэлхийлэхүй»-г бичсэн. Хамгийн алдартай хэсэгт өгүүлэгч жижиг бялууг цайндаа дүрэхэд амт нь түүний бүх хүүхэд насыг эргүүлэн авчирдаг:\n\n« Тэгтэл гэнэт дурсамж надад илрэв. Энэ амт бол Комбрэд ням гарагийн өглөө […] Леони эгч маань цай эсвэл линден цэцгийн цайндаа дүрээд надад өгдөг байсан мадлены жижиг хэлтэрхийн амт байлаа. »\n\нЭнэ бол « la mémoire involontaire » (өөрийн эрхгүй дурсамж): хүслээр биш, мэдрэхүйгээр өдөөгдөж, өнгөрснийг амьдаар нь эргүүлэн авчирдаг дурсамж. Прустын өгүүлбэрүүд олон дагавар өгүүлбэр, хаалттай, бодлын хөдөлгөөнийг дуурайсан урт гэдгээрээ алдартай. Уншлагын зөвлөгөө: эхлээд гол өгүүлэгдэхүүн, өгүүлэхүүнийг олоод, дараа нь дагавар хэсгүүдийг холбо.\n« Une madeleine de Proust » гэдэг хэллэг одоо өдөр тутмын франц хэлэнд орсон.",
      ),
    ],
    [
      ["le souvenir", "лө сувнир", "memory, recollection", "дурсамж"],
      ["involontaire", "энволонтэр", "involuntary", "өөрийн эрхгүй"],
      ["tremper", "трампэ", "to dip, soak", "дүрэх"],
      ["l'infusion (f)", "лэнфюзьон", "herbal tea", "ургамлын цай"],
      ["le tilleul", "лө тийөль", "lime / linden blossom", "линден цэцэг"],
      ["la subordonnée", "ла сюбордонэ", "subordinate clause", "дагавар өгүүлбэр"],
    ],
    [
      ["Et tout d'un coup le souvenir m'est apparu.", "э ту дэн ку лө сувнир мэ тапарю", "And suddenly the memory appeared to me.", "Тэгтэл гэнэт дурсамж надад илрэв."],
      ["Le goût de la madeleine fait revivre le passé.", "лө гу дө ла мадлэн фэ рөвивр лө пасэ", "The taste of the madeleine brings the past back to life.", "Мадлены амт өнгөрснийг сэргээдэг."],
      ["Cherchez d'abord le sujet et le verbe principal.", "шэршэ дабор лө сюжэ э лө вэрб прэнсипаль", "First look for the subject and the main verb.", "Эхлээд өгүүлэгдэхүүн, гол үйл үгийг хай."],
    ],
    [
      ["What brings back the narrator's childhood?", "Өгүүлэгчийн хүүхэд насыг юу эргүүлэн авчирдаг вэ?", [["the taste of a madeleine dipped in tea", "цайнд дүрсэн мадлены амт"], ["a photograph", "гэрэл зураг"], ["a letter from his aunt", "эгчийн захидал"]], 0],
      ["“La mémoire involontaire” is a memory…", "“La mémoire involontaire” бол… дурсамж", [["triggered by the senses, not by will", "хүслээр биш, мэдрэхүйгээр өдөөгдсөн"], ["that we try hard to recall", "бид хичээж санадаг"], ["that is false", "худал"]], 0],
      ["How can you read a very long Proustian sentence?", "Прустын маш урт өгүүлбэрийг яаж унших вэ?", [["find the main subject and verb first", "эхлээд гол өгүүлэгдэхүүн, үйл үгийг олох"], ["read only the last word", "зөвхөн сүүлийн үгийг унших"], ["skip it", "алгасах"]], 0],
    ],
  ),
  FL(
    "fc2-explication-de-texte",
    ["The literary commentary (explication de texte)", "Уран зохиолын тайлбар (explication de texte)"],
    ["Method of the French commentaire: problématique, axes and quotations.", "Францын commentaire-ийн арга: problématique, тэнхлэг ба ишлэл."],
    18,
    [
      T(
        "Le commentaire littéraire",
        "Уран зохиолын тайлбар",
        "The commentaire is the backbone of French literary education (bac de français).\n1. Introduction: situate the text (author, work, date, movement), present it briefly, state the problématique (the question your reading answers: « En quoi ce poème fait-il de l'albatros une figure du poète ? »), announce the plan.\n2. Development: two or three axes (e.g. I. Un oiseau majestueux humilié; II. Une allégorie du poète maudit). Each paragraph: idea → short quotation in « » with line number → analysis of the effect (the figure, sound, rhythm, tense) → link to the problématique.\n3. Conclusion: answer the problématique, open (ouverture) to another work.\nGolden rule: never paraphrase (repeat what the text says); analyse how it says it. Useful verbs: souligner, mettre en évidence, suggérer, connoter, traduire (to express), renforcer.",
        "Commentaire бол Францын уран зохиолын боловсролын (франц хэлний бакалаврын шалгалт) нуруу.\n1. Оршил: эхийг байршуулах (зохиолч, бүтээл, огноо, урсгал), товч танилцуулах, problématique-ийг (таны уншлагын хариулах асуулт: « Энэ шүлэг цомын шувууг яруу найрагчийн дүр болгож байгаа нь юунд илэрдэг вэ? ») илэрхийлэх, төлөвлөгөөг зарлах.\n2. Үндсэн хэсэг: хоёр-гурван тэнхлэг (жишээ нь I. Доромжлогдсон сүрлэг шувуу; II. Хараал идсэн яруу найрагчийн өргөтгөсөн зүйрлэл). Догол мөр бүр: санаа → мөрийн дугаартай « »-д богино ишлэл → нөлөөний шинжилгээ (дүрслэл, авиа, хэмнэл, цаг) → problématique-тэй холбох.\n3. Дүгнэлт: problématique-д хариулах, өөр бүтээл рүү нээх (ouverture).\нАлтан дүрэм: хэзээ ч өгүүлэмжийг давтаж болохгүй (paraphrase); хэрхэн хэлж байгааг шинжил. Хэрэгтэй үйл үгс: souligner (тодотгох), mettre en évidence (илрүүлэх), suggérer (сануулах), connoter (дагалдах утга илэрхийлэх), traduire (илэрхийлэх), renforcer (хүчитгэх).",
      ),
    ],
    [
      ["le commentaire", "лө комантэр", "commentary, analysis", "тайлбар, шинжилгээ"],
      ["la problématique", "ла проблэматик", "central question", "гол асуулт"],
      ["l'axe (m)", "лакс", "axis, main section", "тэнхлэг"],
      ["paraphraser", "парафразэ", "to paraphrase", "давтан өгүүлэх"],
      ["souligner", "сулиньэ", "to highlight", "тодотгох"],
      ["l'ouverture (f)", "лувэртюр", "opening (to another work)", "нээлт"],
    ],
    [
      ["En quoi ce poème fait-il de l'albatros une figure du poète ?", "ан куа сө поэм фэ-тиль дө лальбатрос үн фигюр дү поэт", "How does this poem make the albatross a figure of the poet?", "Энэ шүлэг цомын шувууг яруу найрагчийн дүр болгож байгаа нь юунд илэрдэг вэ?"],
      ["L'allitération en « r » souligne la violence de la scène.", "лалитэрасьон ан эр сулинь ла вьоланс дө ла сэн", "The alliteration in “r” highlights the violence of the scene.", "« r »-ийн давталт үзэгдлийн хүчирхийллийг тодотгож байна."],
      ["Il ne faut pas paraphraser, mais analyser.", "иль нө фо па парафразэ, мэ занализэ", "You mustn't paraphrase, but analyse.", "Давтан өгүүлэх биш, шинжлэх хэрэгтэй."],
    ],
    [
      ["The “problématique” is…", "“Problématique” бол…", [["the question your analysis answers", "таны шинжилгээний хариулах асуулт"], ["a list of problems in the text", "эхийн алдааны жагсаалт"], ["the conclusion", "дүгнэлт"]], 0],
      ["The golden rule of the commentaire is…", "Commentaire-ийн алтан дүрэм бол…", [["analyse how the text says things, don't paraphrase", "эх хэрхэн хэлж байгааг шинжлэх, давтан өгүүлэхгүй байх"], ["summarise the plot", "үйл явдлыг хураах"], ["give your opinion of the author", "зохиолчийн талаар санал хэлэх"]], 0],
      ["“L'ouverture” in the conclusion…", "Дүгнэлт дэх “l'ouverture”…", [["opens to another work or question", "өөр бүтээл, асуулт руу нээдэг"], ["repeats the introduction", "оршлыг давтдаг"], ["lists quotations", "ишлэлүүдийг жагсаадаг"]], 0],
    ],
  ),
];

export const frenchC2Part2: Module[] = [
  mod(3, "stylistic-writing", ["Stylistic writing", "Хэв маягтай бичих"], ["The passé simple, literary subjunctives, figures of style, rhythm and rewriting.", "Passé simple, уран зохиолын subjonctif, уран дүрслэл, хэмнэл, дахин бичих."], m3),
  mod(4, "literary-texts", ["Literary texts", "Уран зохиолын эх"], ["La Fontaine, Baudelaire, Flaubert, Proust and the literary commentary.", "Ла Фонтен, Бодлер, Флобер, Пруст ба уран зохиолын тайлбар."], m4),
];
