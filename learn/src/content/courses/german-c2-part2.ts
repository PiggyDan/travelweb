import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * German — C2 (Mastery, Goethe-Zertifikat C2 level), modules 3–4, for Mongolian speakers. To be checked by a German teacher.
 * The reading column gives an approximate pronunciation in Mongolian Cyrillic.
 */

/* ───────────── Module 3: Rhetoric and debate ───────────── */

const m3 = [
  L(
    "gc2-rhetorik-grundlagen",
    ["Classical rhetoric in German", "Герман хэл дээрх сонгодог уран илтгэх ухаан"],
    ["Ethos, pathos, logos and the figures every speaker uses.", "Этос, патос, логос ба илтгэгч бүрийн хэрэглэдэг хэрэглүүр."],
    30,
    [
      T(
        "Three ways to persuade",
        "Ятгах гурван арга",
        "German rhetoric still uses Aristotle's three means of persuasion (Überzeugungsmittel):\n• Ethos: the speaker's credibility (Glaubwürdigkeit): „Als Ärztin, die seit zwanzig Jahren in der Notaufnahme arbeitet, …“\n• Pathos: emotion (Gefühl): stories, images, appeals to fear, hope, pride.\n• Logos: logic and evidence (Argumente, Zahlen, Belege).\n\nA good speech has a clear structure (Gliederung): Einleitung (catch attention, Captatio benevolentiae — win the audience's goodwill), Hauptteil (arguments, ordered from weaker to strongest), Schluss (summary and appeal: „Lassen Sie uns gemeinsam …“).",
        "Германы уран илтгэх ухаан Аристотелийн ятгах гурван аргыг (Überzeugungsmittel) одоо ч хэрэглэдэг:\n• Ethos: илтгэгчийн итгэл үнэмшил (Glaubwürdigkeit): „Яаралтай тусламжид хорин жил ажилласан эмчийн хувьд …“\n• Pathos: сэтгэл хөдлөл (Gefühl): түүх, дүрслэл, айдас, итгэл найдвар, бахархалд хандах.\n• Logos: логик, нотолгоо (Argumente, Zahlen, Belege).\n\nСайн илтгэл тодорхой бүтэцтэй (Gliederung): Einleitung (анхаарал татах, Captatio benevolentiae — үзэгчдийн сайн санааг олох), Hauptteil (сулаас хамгийн хүчтэй рүү эрэмбэлсэн үндэслэл), Schluss (дүгнэлт ба уриалга: „Lassen Sie uns gemeinsam …“ — Хамтдаа … -цгаая).",
      ),
      T(
        "Rhetorical figures",
        "Уран илтгэлийн хэрэглүүр",
        "• Rhetorische Frage: „Wollen wir wirklich zusehen, wie …?“\n• Trikolon (rule of three): „Wir brauchen Mut, Geduld und Vertrauen.“\n• Anapher: „Wir haben gekämpft. Wir haben gelitten. Wir haben gesiegt.“\n• Antithese: „Nicht die Angst, sondern die Hoffnung muss uns leiten.“\n• Klimax: rising order: „Es ist ein Fehler, ein Skandal, ein Verbrechen.“\n• Chiasmus: crossed order: „Wir leben nicht, um zu arbeiten, wir arbeiten, um zu leben.“\n• Ellipse and Parallelismus for rhythm.\n\nAt C2 you must both use these and recognise them in political speeches.",
        "• Rhetorische Frage (уран асуулт): „Бид үнэхээр … -ыг зүгээр харж суух уу?“\n• Trikolon (гурвын дүрэм): „Wir brauchen Mut, Geduld und Vertrauen.“ (Бидэнд зориг, тэвчээр, итгэл хэрэгтэй.)\n• Anapher (эхний давталт): „Wir haben gekämpft. Wir haben gelitten. Wir haben gesiegt.“\n• Antithese (эсрэгцүүлэл): „Nicht die Angst, sondern die Hoffnung muss uns leiten.“ (Айдас биш, итгэл найдвар биднийг удирдах ёстой.)\n• Klimax (өсөх дараалал): „Es ist ein Fehler, ein Skandal, ein Verbrechen.“ (Энэ бол алдаа, дуулиан, гэмт хэрэг.)\n• Chiasmus (загалмай дараалал): „Wir leben nicht, um zu arbeiten, wir arbeiten, um zu leben.“ (Бид ажиллахын тулд амьдардаггүй, амьдрахын тулд ажилладаг.)\n• Ellipse, Parallelismus — хэмнэлийн төлөө.\n\nC2 түвшинд эдгээрийг хэрэглэж, улс төрийн илтгэлээс таних ёстой.",
      ),
      N("Mongolian oratory (ерөөл, магтаал) is rich in parallelism and alliteration. German speeches use parallelism too, but rhyme or alliteration easily sound like advertising.", "Монгол уран үг (ерөөл, магтаал) зэрэгцүүлэл, толгой холбоцоор баялаг. Герман илтгэл ч зэрэгцүүлэл хэрэглэдэг ч холбоц эсвэл толгой холбоц амархан сурталчилгаа шиг сонсогдоно."),
    ],
    [
      ["die Glaubwürdigkeit", "ди глаупвүрдихкайт", "credibility", "итгэл үнэмшил"],
      ["überzeugen", "үүбэрцойгэн", "to convince", "итгүүлэх"],
      ["die rhetorische Frage", "ди рэтоориишэ фраагэ", "rhetorical question", "уран асуулт"],
      ["die Antithese", "ди антитээзэ", "antithesis", "эсрэгцүүлэл"],
      ["der Appell", "дэр апэль", "appeal", "уриалга"],
      ["die Gliederung", "ди глиидэрунг", "structure, outline", "бүтэц"],
    ],
    [
      ["Wir leben nicht, um zu arbeiten, wir arbeiten, um zu leben.", "вир лээбэн нихт ум цу арбайтэн вир арбайтэн ум цу лээбэн", "Бид ажиллахын тулд амьдардаггүй, амьдрахын тулд ажилладаг."],
      ["Nicht die Angst, sondern die Hoffnung muss uns leiten.", "нихт ди ангст зондэрн ди хоффнунг мус унс лайтэн", "Айдас биш, итгэл найдвар биднийг удирдах ёстой."],
      ["Lassen Sie uns gemeinsam handeln!", "лассэн зи унс гэмайнзаам хандэльн", "Хамтдаа үйлдэцгээе!"],
      ["Seine Glaubwürdigkeit hat stark gelitten.", "зайнэ глаупвүрдихкайт хат штарк гэлиттэн", "Түүний итгэл үнэмшил ихээхэн хохирсон."],
    ],
    [
      ["„Ethos“ refers to the speaker's…", "„Ethos“ нь илтгэгчийн … -ыг заадаг", ["emotions", "credibility", "statistics", "voice"], 1],
      ["„Wir arbeiten, um zu leben, nicht leben, um zu arbeiten“ is a…", "„Wir arbeiten, um zu leben, …“ бол…", ["chiasmus", "rhyme", "metaphor", "dialect"], 0],
      ["A list of three for rhythm is called…", "Хэмнэлийн төлөөх гурвын жагсаалтыг … гэдэг", ["Trikolon", "Anapher", "Oxymoron", "Ellipse"], 0],
      ["„Captatio benevolentiae“ aims to…", "„Captatio benevolentiae“ … зорилготой", ["win the audience's goodwill", "end the speech", "attack the opponent", "show statistics"], 0],
    ],
  ),
  L(
    "gc2-grosse-reden",
    ["Great speeches in German", "Герман хэл дээрх агуу илтгэлүүд"],
    ["Kennedy in Berlin, Weizsäcker on 8 May and Genscher in Prague.", "Кеннеди Берлинд, Вайцзеккер 5-р сарын 8-нд, Геншер Прагад."],
    30,
    [
      T(
        "Three moments",
        "Гурван мөч",
        "• John F. Kennedy, West Berlin, 26 June 1963: „Ich bin ein Berliner.“ Two years after the Wall was built, the US president promised solidarity — and said the key sentence in German. (The myth that it means „I am a doughnut“ is false: in German the sentence is correct and was understood perfectly.)\n• Richard von Weizsäcker, Bundestag, 8 May 1985: forty years after the end of the war, the Federal President called 8 May a „Tag der Befreiung“ (day of liberation) — also for the Germans — and said: „Wer aber vor der Vergangenheit die Augen verschließt, wird blind für die Gegenwart.“ The speech changed how Germany remembered the war.\n• Hans-Dietrich Genscher, balcony of the West German embassy in Prague, 30 September 1989: to thousands of East German refugees in the garden: „Wir sind zu Ihnen gekommen, um Ihnen mitzuteilen, dass heute Ihre Ausreise …“ — the rest was lost in cheering.",
        "• Жон Ф. Кеннеди, Баруун Берлин, 1963 оны 6-р сарын 26: „Ich bin ein Berliner.“ (Би бол берлинч.) Хана баригдсанаас хойш хоёр жилийн дараа АНУ-ын ерөнхийлөгч эв нэгдлээ амлаж, гол өгүүлбэрийг германаар хэлсэн. („Би бол пончик“ гэсэн утгатай гэх домог худал: герман хэлэнд өгүүлбэр зөв бөгөөд бүрэн ойлгогдсон.)\n• Рихард фон Вайцзеккер, Бундестаг, 1985 оны 5-р сарын 8: дайн дууссанаас хойш дөчин жилийн дараа Холбооны ерөнхийлөгч 5-р сарын 8-ыг германчуудын хувьд ч „Tag der Befreiung“ (чөлөөлөлтийн өдөр) гэж нэрлээд: „Өнгөрсөнд нүдээ аньдаг хүн одоог харахгүй сохор болно.“ гэсэн. Энэ илтгэл Герман дайныг хэрхэн дурсахыг өөрчилсөн.\n• Ханс-Дитрих Геншер, Прага дахь Баруун Германы элчин сайдын яамны тагт, 1989 оны 9-р сарын 30: цэцэрлэгт байсан мянга мянган зүүн герман дүрвэгчдэд: „Бид өнөөдөр та бүхний гарах …-ыг мэдэгдэхээр ирлээ“ — үлдсэн хэсэг нь алга ташилтад живсэн.",
      ),
      T(
        "Analysing a speech",
        "Илтгэлийг задлан шинжлэх",
        "Questions for a Redeanalyse:\n• Anlass und Situation: Who speaks, when, where, to whom?\n• Redeabsicht: inform, persuade, appeal, commemorate?\n• Aufbau: how is it structured?\n• Sprachliche Mittel: which figures, which register, which key words (Schlüsselwörter)?\n• Wirkung: what effect does it have — then and now?\n\nUseful phrases: „Der Redner appelliert an …“, „Durch die rhetorische Frage bezieht er das Publikum ein.“, „Die Rede gipfelt in dem Satz …“, „Damit wertet er … auf / ab.“",
        "Илтгэлийн задлан шинжилгээний (Redeanalyse) асуулт:\n• Anlass und Situation (шалтгаан ба нөхцөл): Хэн, хэзээ, хаана, хэнд ярьж байна?\n• Redeabsicht (илтгэлийн зорилго): мэдээлэх, ятгах, уриалах, дурсах?\n• Aufbau (бүтэц): хэрхэн бүтэцлэгдсэн бэ?\n• Sprachliche Mittel (хэлний хэрэглүүр): ямар хэрэглүүр, хэв маяг, гол үг (Schlüsselwörter)?\n• Wirkung (нөлөө): тухайн үед ба одоо ямар нөлөөтэй вэ?\n\nХэрэгтэй хэллэг: „Der Redner appelliert an …“ (Илтгэгч … -д уриалж байна), „Durch die rhetorische Frage bezieht er das Publikum ein.“ (Уран асуултаар тэр үзэгчдийг оролцуулдаг.), „Die Rede gipfelt in dem Satz …“ (Илтгэл … гэсэн өгүүлбэрээр оргилдоо хүрдэг), „Damit wertet er … auf / ab.“ (Ингэснээр тэр … -ыг өргөмжилж / доромжилж байна.)",
      ),
      N("Recordings of all three speeches are freely available online. Listen to Genscher's unfinished sentence: a perfect example of context completing language.", "Гурван илтгэлийн бичлэг онлайнаар үнэгүй байдаг. Геншерийн дуусаагүй өгүүлбэрийг сонс: нөхцөл байдал хэлийг гүйцээдгийн төгс жишээ."),
    ],
    [
      ["die Befreiung", "ди бэфрайунг", "liberation", "чөлөөлөлт"],
      ["die Rede", "ди рээдэ", "speech", "илтгэл"],
      ["der Anlass", "дэр анлас", "occasion", "шалтгаан, үйл явдал"],
      ["gipfeln in", "гипфэльн ин", "to culminate in", "оргилдоо хүрэх"],
      ["die Ausreise", "ди аусрайзэ", "departure (from a country)", "улсаас гарах"],
      ["verschließen", "фэршлиисэн", "to close, to lock", "хаах, түгжих"],
    ],
    [
      ["Ich bin ein Berliner.", "их бин айн бэрлиинэр", "Би бол берлинч."],
      ["Wer vor der Vergangenheit die Augen verschließt, wird blind für die Gegenwart.", "вээр фоор дэр фэргангэнхайт ди аугэн фэршлийст вирт блинт фүр ди гээгэнварт", "Өнгөрсөнд нүдээ аньдаг хүн одоог харахгүй сохор болно."],
      ["Der 8. Mai war ein Tag der Befreiung.", "дэр ахтэ май ваар айн таак дэр бэфрайунг", "5-р сарын 8 бол чөлөөлөлтийн өдөр байсан."],
      ["Die Rede gipfelt in einem einzigen Satz.", "ди рээдэ гипфэльт ин айнэм айнцигэн зац", "Илтгэл ганц өгүүлбэрээр оргилдоо хүрдэг."],
    ],
    [
      ["Who said „Ich bin ein Berliner“?", "„Ich bin ein Berliner“ гэж хэн хэлсэн бэ?", ["Reagan", "Kennedy", "Churchill", "Genscher"], 1],
      ["Weizsäcker called 8 May a day of…", "Вайцзеккер 5-р сарын 8-ыг … өдөр гэж нэрлэсэн", ["defeat", "liberation", "mourning only", "celebration of the army"], 1],
      ["Genscher spoke in 1989 in…", "Геншер 1989 онд хаана үг хэлсэн бэ?", ["Warsaw", "Prague", "Budapest", "Leipzig"], 1],
      ["„Redeabsicht“ means…", "„Redeabsicht“ гэдэг нь…", ["the purpose of a speech", "the length of a speech", "the speaker's name", "the audience"], 0],
    ],
  ),
  L(
    "gc2-manipulation",
    ["Manipulation, euphemism and the Unwort des Jahres", "Заль мэх, эвфемизм ба оны муу үг"],
    ["How language hides, softens and frames reality.", "Хэл бодит байдлыг хэрхэн нууж, зөөлрүүлж, хүрээлдэг вэ."],
    30,
    [
      T(
        "Euphemism and framing",
        "Эвфемизм ба хүрээлэл",
        "Euphemismen soften unpleasant facts:\n• Freisetzung von Mitarbeitern / Personalanpassung (= dismissals)\n• Kollateralschaden (= civilian deaths)\n• Nullwachstum / negatives Wachstum (= no growth / decline)\n• sozial schwach (= poor; critics say it wrongly suggests poor social behaviour: better „einkommensschwach“)\n\nFraming: words activate pictures. „Flüchtlingswelle“ / „Flüchtlingsstrom“ makes people think of a natural disaster; „Schutzsuchende“ (people seeking protection) creates sympathy. „Steueroase“ sounds pleasant, „Steuerflucht“ criminal.\n\nIn Nazi propaganda, language was used systematically to hide crimes: „Endlösung“ (final solution), „Sonderbehandlung“ (special treatment). The philologist Victor Klemperer documented this in „LTI — Notizbuch eines Philologen“ (1947).",
        "Эвфемизм (Euphemismen) таагүй баримтыг зөөлрүүлдэг:\n• Freisetzung von Mitarbeitern / Personalanpassung (ажилтнуудыг „чөлөөлөх“ / боловсон хүчний „тохируулга“ = халалт)\n• Kollateralschaden (хажуугийн хохирол = энгийн иргэдийн үхэл)\n• Nullwachstum / negatives Wachstum (тэг өсөлт / сөрөг өсөлт = өсөлтгүй / бууралт)\n• sozial schwach (нийгмийн сул = ядуу; шүүмжлэгчид энэ нь нийгмийн муу зан үйлийг буруугаар илтгэдэг гэдэг: „einkommensschwach“ илүү зөв)\n\nХүрээлэл (Framing): үгс дүр зургийг идэвхжүүлдэг. „Flüchtlingswelle“ / „Flüchtlingsstrom“ (дүрвэгсдийн давалгаа / урсгал) хүмүүст байгалийн гамшгийг бодогдуулдаг; „Schutzsuchende“ (хамгаалалт хайгчид) өрөвдөх сэтгэл төрүүлдэг. „Steueroase“ (татварын баян бүрд) тааламжтай, „Steuerflucht“ (татвараас зугтах) гэмт хэрэг мэт сонсогдоно.\n\nНацистын суртал ухуулгад хэлийг гэмт хэргийг нуухад системтэйгээр ашигласан: „Endlösung“ (эцсийн шийдэл), „Sonderbehandlung“ (онцгой харьцаа). Хэл шинжээч Виктор Клемперер үүнийг „LTI — Notizbuch eines Philologen“ (1947)-д баримтжуулсан.",
      ),
      T(
        "Unwort des Jahres",
        "Оны муу үг",
        "Since 1991 a jury of linguists chooses the „Unwort des Jahres“ (non-word of the year): a word that is inhumane, hides facts or discriminates. Examples: „ausländerfrei“ (1991), „Humankapital“ (2004), „alternativlos“ (2010), „Lügenpresse“ (2014), „Rückführungspatenschaften“ (2020). (Check the current list on unwortdesjahres.net.)\n\nThe parallel „Wort des Jahres“ is chosen by the Gesellschaft für deutsche Sprache and shows what moved society.\n\nC2 skill: notice when a text tries to steer you with word choice, and be able to name it: „Der Begriff … suggeriert, dass …“, „Hier wird verschleiert, dass …“, „Diese Wortwahl ist euphemistisch / tendenziös.“",
        "1991 оноос хойш хэл шинжээчдийн шүүгчид „Unwort des Jahres“ (оны муу үг)-ийг сонгодог: хүнлэг бус, баримтыг нуудаг эсвэл ялгаварлан гадуурхдаг үг. Жишээ: „ausländerfrei“ (гадаадын иргэнгүй, 1991), „Humankapital“ (хүний капитал, 2004), „alternativlos“ (өөр хувилбаргүй, 2010), „Lügenpresse“ (худалч хэвлэл, 2014), „Rückführungspatenschaften“ (2020). (Одоогийн жагсаалтыг unwortdesjahres.net-ээс шалга.)\n\nЗэрэгцээ „Wort des Jahres“ (оны үг)-ийг Германы хэлний нийгэмлэг (Gesellschaft für deutsche Sprache) сонгодог бөгөөд нийгмийг юу хөдөлгөснийг харуулдаг.\n\nC2 чадвар: бичвэр үгийн сонголтоор таныг чиглүүлэх гэж буйг анзаарч, нэрлэж чадах: „Der Begriff … suggeriert, dass …“ (Энэ нэр томьёо … гэж санал болгож байна), „Hier wird verschleiert, dass …“ (Энд … нь нуугдаж байна), „Diese Wortwahl ist euphemistisch / tendenziös.“ (Энэ үгийн сонголт эвфемизм / нэг талыг барьсан.)",
      ),
      N("„alternativlos“ was chosen because it suggests there is no room for debate — the opposite of democratic discussion.", "„alternativlos“-ийг хэлэлцэх зай байхгүй гэж илтгэдэг тул сонгосон — ардчилсан хэлэлцүүлгийн эсрэг."),
    ],
    [
      ["der Euphemismus", "дэр ойфэмисмус", "euphemism", "эвфемизм, зөөлрүүлсэн үг"],
      ["verschleiern", "фэршлайэрн", "to veil, to conceal", "нуух, халхлах"],
      ["suggerieren", "зугэриирэн", "to suggest, to imply", "далдуур илтгэх"],
      ["tendenziös", "тэндэнциёос", "biased", "нэг талыг барьсан"],
      ["das Unwort", "дас унворт", "non-word, bad word", "муу үг"],
      ["die Propaganda", "ди пропаганда", "propaganda", "суртал ухуулга"],
    ],
    [
      ["Der Begriff verschleiert, dass Menschen entlassen werden.", "дэр бэгриф фэршлайэрт дас мэншэн энтлассэн вэрдэн", "Энэ нэр томьёо хүмүүсийг ажлаас халж байгааг нууж байна."],
      ["„Alternativlos“ wurde zum Unwort des Jahres gewählt.", "альтэрнатиифлоос вурдэ цум унворт дэс яарэс гэвээльт", "„Alternativlos“ оны муу үгээр сонгогдсон."],
      ["Diese Wortwahl ist tendenziös.", "диизэ вортваль ист тэндэнциёос", "Энэ үгийн сонголт нэг талыг барьсан."],
      ["Klemperer analysierte die Sprache des Dritten Reiches.", "клэмпэрэр аналюзиртэ ди шпраахэ дэс дриттэн райхэс", "Клемперер Гуравдугаар Рейхийн хэлийг задлан шинжилсэн."],
    ],
    [
      ["„Personalanpassung“ is a euphemism for…", "„Personalanpassung“ нь юуны эвфемизм вэ?", ["hiring", "dismissals", "training", "promotion"], 1],
      ["Who chooses the „Unwort des Jahres“?", "„Unwort des Jahres“-ийг хэн сонгодог вэ?", ["the government", "a jury of linguists", "TV viewers only", "the Duden company"], 1],
      ["„verschleiern“ means…", "„verschleiern“ гэдэг нь…", ["to reveal", "to conceal", "to repeat", "to translate"], 1],
      ["Victor Klemperer studied…", "Виктор Клемперер юуг судалсан бэ?", ["the language of Nazi Germany", "Bavarian dialect", "Mongolian", "youth slang"], 0],
    ],
  ),
  L(
    "gc2-debattieren",
    ["Formal debate", "Албан мэтгэлцээн"],
    ["„Jugend debattiert“ format, rebuttal techniques and fair play.", "„Jugend debattiert“ хэлбэр, няцаах арга, шударга тоглолт."],
    30,
    [
      T(
        "A German debate format",
        "Германы мэтгэлцээний хэлбэр",
        "„Jugend debattiert“ is Germany's largest school debating competition. Its format is a good model:\n• A Streitfrage beginning with „Soll …?“: „Soll in Innenstädten ein generelles Tempolimit von 30 km/h gelten?“\n• Two speakers pro, two contra.\n• Eröffnungsrunde: each speaker has two minutes without interruption.\n• Freie Aussprache: twelve minutes of open debate.\n• Schlussrunde: each speaker has one minute to say whether and how their view has changed.\n\nJudges evaluate Sachkenntnis (knowledge), Ausdrucksvermögen (expression), Gesprächsfähigkeit (ability to respond) and Überzeugungskraft (persuasiveness).",
        "„Jugend debattiert“ (Залуучууд мэтгэлцэнэ) бол Германы сургуулийн хамгийн том мэтгэлцээний тэмцээн. Түүний хэлбэр сайн жишиг:\n• „Soll …?“ (… ёстой юу?)-гээр эхэлсэн маргааны асуулт (Streitfrage): „Хотын төвд хурдны ерөнхий хязгаарыг 30 км/ц болгох уу?“\n• Дэмжих тал хоёр, эсэргүүцэх тал хоёр илтгэгч.\n• Eröffnungsrunde (нээлтийн шат): илтгэгч бүр хоёр минут тасалдалгүй ярина.\n• Freie Aussprache (чөлөөт хэлэлцүүлэг): арван хоёр минутын нээлттэй мэтгэлцээн.\n• Schlussrunde (төгсгөлийн шат): илтгэгч бүр байр суурь нь өөрчлөгдсөн эсэх, хэрхэн өөрчлөгдсөнийг нэг минутад хэлнэ.\n\nШүүгчид Sachkenntnis (мэдлэг), Ausdrucksvermögen (илэрхийлэх чадвар), Gesprächsfähigkeit (хариулах чадвар), Überzeugungskraft (итгүүлэх хүч)-ийг үнэлдэг.",
      ),
      T(
        "Rebuttal and fair play",
        "Няцаалт ба шударга тоглолт",
        "Refuting (widerlegen) an argument:\n• Attack the premise: „Ihr Argument setzt voraus, dass … Das ist jedoch nicht belegt.“\n• Attack the evidence: „Die Studie, auf die Sie sich beziehen, ist veraltet / nicht repräsentativ.“\n• Weigh: „Selbst wenn das zuträfe, wöge der Nachteil … schwerer.“ (Konjunktiv II: even if that were true…)\n• Turn the argument: „Genau dieses Beispiel zeigt doch, dass …“\n\nUnfair techniques to recognise: Strohmann-Argument (distorting the opponent's view), Ad-hominem (attacking the person), Totschlagargument (an argument that ends discussion: „Das war schon immer so.“), falsches Dilemma (only two options).",
        "Үндэслэлийг няцаах (widerlegen):\n• Үндсэн таамаглалд халдах: „Ihr Argument setzt voraus, dass … Das ist jedoch nicht belegt.“ (Таны үндэслэл … гэж үзэж байна. Гэвч энэ нотлогдоогүй.)\n• Нотолгоонд халдах: „Die Studie, auf die Sie sich beziehen, ist veraltet / nicht repräsentativ.“ (Таны иш татсан судалгаа хуучирсан / төлөөлөл муутай.)\n• Жинлэх: „Selbst wenn das zuträfe, wöge der Nachteil … schwerer.“ (Тийм байсан ч … -ын сул тал илүү хүнд жинтэй.)\n• Үндэслэлийг эргүүлэх: „Genau dieses Beispiel zeigt doch, dass …“ (Яг энэ жишээ … гэдгийг харуулж байна шүү дээ.)\n\nТаних ёстой шударга бус арга: Strohmann-Argument (өрсөлдөгчийн санааг гуйвуулах), Ad-hominem (хүн рүү нь дайрах), Totschlagargument (хэлэлцүүлгийг таслах үндэслэл: „Үргэлж л ийм байсан.“), falsches Dilemma (зөвхөн хоёр сонголт).",
      ),
      N("„zuträfe“ and „wöge“ are rare Konjunktiv II forms of zutreffen and wiegen: using them correctly in a debate is a clear C2 marker.", "„zuträfe“, „wöge“ нь zutreffen, wiegen-ий ховор Konjunktiv II хэлбэр: мэтгэлцээнд зөв хэрэглэх нь C2-ийн тод шинж тэмдэг."),
    ],
    [
      ["die Streitfrage", "ди штрайтфраагэ", "debate question", "маргааны асуулт"],
      ["widerlegen", "виидэрлээгэн", "to refute", "няцаах"],
      ["voraussetzen", "фораусзэцэн", "to presuppose", "урьдчилан таамаглах"],
      ["zutreffen", "цуутрэффэн", "to apply, to be true", "үнэн байх, тохирох"],
      ["das Totschlagargument", "дас тоотшлаакаргумэнт", "conversation-killer argument", "хэлэлцүүлэг таслах үндэслэл"],
      ["veraltet", "фэральтэт", "outdated", "хуучирсан"],
    ],
    [
      ["Ihr Argument setzt voraus, dass alle ein Auto besitzen.", "иир аргумэнт зэцт фораус дас аллэ айн ауто бэзицэн", "Таны үндэслэл хүн бүр машинтай гэж үзэж байна."],
      ["Selbst wenn das zuträfe, wäre es kein Grund für ein Verbot.", "зэльпст вэн дас цуутрээфэ вээрэ эс кайн грунт фүр айн фэрбоот", "Тийм байсан ч энэ нь хориглох үндэслэл болохгүй."],
      ["Die Studie ist leider veraltet.", "ди штудиэ ист ляйдэр фэральтэт", "Харамсалтай нь судалгаа хуучирсан."],
      ["„Das war schon immer so“ ist ein Totschlagargument.", "дас ваар шоон иммэр зоо ист айн тоотшлаакаргумэнт", "„Үргэлж л ийм байсан“ гэдэг бол хэлэлцүүлэг таслах үндэслэл."],
    ],
    [
      ["„widerlegen“ means…", "„widerlegen“ гэдэг нь…", ["to repeat", "to refute", "to agree", "to postpone"], 1],
      ["Attacking the person instead of the argument is…", "Үндэслэлийн оронд хүн рүү нь дайрах нь…", ["ad hominem", "chiasmus", "rebuttal", "Trikolon"], 0],
      ["„Selbst wenn das …, …“ (Konjunktiv II of zutreffen):", "„Selbst wenn das …, …“ (zutreffen-ий Konjunktiv II):", ["zutrifft", "zuträfe", "zutreffe", "zugetroffen"], 1],
      ["In „Jugend debattiert“, the question always begins with…", "„Jugend debattiert“-д асуулт үргэлж … эхэлдэг", ["Warum …?", "Soll …?", "Wie …?", "Wer …?"], 1],
    ],
  ),
  L(
    "gc2-rede-halten",
    ["Writing and giving your own speech", "Өөрийн илтгэлийг бичиж, тавих"],
    ["From the occasion speech (Festrede) to the toast: practice in all registers.", "Баярын илтгэлээс хундага өргөх үг хүртэл: бүх хэв маягт дадлага."],
    30,
    [
      T(
        "Occasions and forms",
        "Үйл явдал ба хэлбэр",
        "• Festrede (ceremonial speech: anniversary, award): „Sehr geehrte Frau Bürgermeisterin, liebe Gäste, es ist mir eine große Ehre, heute …“\n• Laudatio: praise of a prize winner: „Wenn man an … denkt, denkt man an …“\n• Grußwort: short greeting at an event, two or three minutes.\n• Trauerrede (eulogy): calm, personal, without irony.\n• Tischrede / Toast: at a wedding or birthday: „Ich möchte mein Glas erheben auf …“, „Auf das Brautpaar!“, „Zum Wohl!“\n\nGermans give fewer and shorter toasts than Mongolians. A long Mongolian-style toast with many blessings (ерөөл) can be a charming surprise at a German party — but keep it under two minutes.",
        "• Festrede (ёслолын илтгэл: ой, шагнал): „Эрхэм хотын дарга аа, эрхэм зочид оо, өнөөдөр … нь надад их хүндтэй байна.“\n• Laudatio: шагналтныг магтан сайшаах: „… -ын тухай бодоход … бодогддог.“\n• Grußwort: арга хэмжээн дээрх хоёр гурван минутын богино мэндчилгээ.\n• Trauerrede (эмгэнэлийн үг): тайван, хувийн, ёгтгүй.\n• Tischrede / Toast: хурим, төрсөн өдөр дээр: „Ich möchte mein Glas erheben auf …“ (Би … -ын төлөө хундага өргөмөөр байна), „Auf das Brautpaar!“ (Шинэ хосын төлөө!), „Zum Wohl!“ (Эрүүл мэндийн төлөө!)\n\nГерманчууд монголчуудаас цөөн, богино хундага өргөх үг хэлдэг. Олон ерөөлтэй урт монгол маягийн хундага германы үдэшлэгт сэтгэл татам гэнэтийн бэлэг болж чадна — гэхдээ хоёр минутаас бага байлга.",
      ),
      T(
        "Delivery",
        "Илтгэх ур чадвар",
        "Content is half of a speech; delivery (Vortragsweise) is the other half.\n• Pausen: pause before and after key sentences.\n• Betonung: stress the new information; in German usually towards the end of the sentence.\n• Blickkontakt: look at different parts of the audience.\n• Stichwortkarten (cue cards) instead of a full text.\n• Speak a little slower than in conversation; German listeners appreciate clarity over speed.\n\nExercise: write a two-minute Grußwort for a German–Mongolian friendship evening, record it, and check: pauses, stress, a strong first and last sentence.",
        "Илтгэлийн тал нь агуулга; нөгөө тал нь илтгэх арга (Vortragsweise).\n• Pausen (завсарлага): гол өгүүлбэрийн өмнө, дараа завсарла.\n• Betonung (өргөлт): шинэ мэдээллийг онцол; герман хэлэнд ихэвчлэн өгүүлбэрийн төгсгөл рүү.\n• Blickkontakt (нүдний харилцаа): үзэгчдийн өөр өөр хэсэг рүү хар.\n• Бүтэн текстийн оронд Stichwortkarten (гол үгийн карт).\n• Ярианаас арай удаан ярь; германы сонсогчид хурдаас илүү тодорхой байдлыг үнэлдэг.\n\nДасгал: Герман-Монголын найрамдлын үдэшлэгт зориулсан хоёр минутын мэндчилгээ бичиж, бичлэг хийгээд шалга: завсарлага, өргөлт, хүчтэй эхний ба сүүлийн өгүүлбэр.",
      ),
      N("Begin a Festrede by addressing the most senior person first, then the others: „Sehr geehrter Herr Botschafter, sehr geehrte Damen und Herren, liebe Freundinnen und Freunde, …“", "Ёслолын илтгэлийг хамгийн ахмад албан тушаалтанд эхэлж хандаж, дараа нь бусдад хандан эхэл: „Эрхэм Элчин сайд аа, эрхэм ноёд хатагтай нар аа, эрхэм найзууд аа, …“"),
    ],
    [
      ["die Festrede", "ди фэстрээдэ", "ceremonial speech", "ёслолын илтгэл"],
      ["die Laudatio", "ди лаудаациё", "speech in praise", "магтаал үг"],
      ["das Grußwort", "дас груусворт", "word of greeting", "мэндчилгээ"],
      ["das Glas erheben", "дас глаас эрхээбэн", "to raise one's glass", "хундага өргөх"],
      ["die Betonung", "ди бэтоонунг", "stress, emphasis", "өргөлт, онцлох"],
      ["die Stichwortkarte", "ди штихворткартэ", "cue card", "гол үгийн карт"],
    ],
    [
      ["Es ist mir eine große Ehre, heute hier zu sprechen.", "эс ист миир айнэ гроосэ ээрэ хойтэ хиир цу шпрэхэн", "Өнөөдөр энд үг хэлэх нь надад их хүндтэй байна."],
      ["Ich möchte mein Glas auf das Brautpaar erheben.", "их мёхтэ майн глаас ауф дас браутпаар эрхээбэн", "Би шинэ хосын төлөө хундага өргөмөөр байна."],
      ["Sehr geehrter Herr Botschafter, liebe Gäste, …", "зээр гээртэр хэр боотшафтэр лиибэ гэстэ", "Эрхэм Элчин сайд аа, эрхэм зочид оо, …"],
      ["Machen Sie vor dem wichtigsten Satz eine Pause.", "махэн зи фоор дэм вихтихстэн зац айнэ паузэ", "Хамгийн чухал өгүүлбэрийн өмнө завсарлаарай."],
    ],
    [
      ["A speech praising a prize winner is a…", "Шагналтныг магтсан илтгэл бол…", ["Laudatio", "Trauerrede", "Grußwort", "Protokoll"], 0],
      ["„Zum Wohl!“ is said when…", "„Zum Wohl!“-ийг … хэлдэг", ["toasting", "leaving", "apologising", "starting work"], 0],
      ["German listeners generally prefer speeches that are…", "Германы сонсогчид ерөнхийдөө … илтгэлийг илүүд үздэг", ["very long and fast", "clear and not too long", "only emotional", "in English"], 1],
      ["Who is addressed first in a formal speech?", "Албан илтгэлд хэнд эхэлж хандах вэ?", ["the youngest guest", "the most senior person", "the waiter", "nobody"], 1],
    ],
  ),
];

/* ───────────── Module 4: Journalism and editing ───────────── */

const m4 = [
  L(
    "gc2-textsorten-presse",
    ["Press genres", "Хэвлэлийн төрөл зүйл"],
    ["Meldung, Bericht, Reportage, Kommentar, Glosse, Feuilleton.", "Мэдээ, тайлан, сурвалжлага, тайлбар, ёгт нийтлэл, соёлын булан."],
    30,
    [
      T(
        "Informing genres",
        "Мэдээлэх төрөл",
        "German journalism distinguishes clearly between informing and opinion genres (Trennungsgebot: facts and opinion must be separated).\nInforming:\n• Meldung / Nachricht: short, objective; answers the W-Fragen (Wer? Was? Wann? Wo? Wie? Warum? Woher — the source).\n• Bericht: longer report with background.\n• Reportage: a vivid, personal, on-the-spot account with scenes and quotes; it begins with a scene, not with the facts.\n• Interview and Porträt.\n\nNews structure follows the umgekehrte Pyramide (inverted pyramid): the most important facts first, details later, so the text can be shortened from the end.",
        "Германы сэтгүүл зүй мэдээлэх ба санал бодлын төрлийг тодорхой ялгадаг (Trennungsgebot: баримт ба санал бодлыг тусгаарлах ёстой).\nМэдээлэх:\n• Meldung / Nachricht: богино, бодитой; W-асуултад хариулна (Хэн? Юу? Хэзээ? Хаана? Хэрхэн? Яагаад? Хаанаас — эх сурвалж).\n• Bericht: суурь мэдээлэлтэй урт тайлан.\n• Reportage: дүр зураг, ишлэлтэй, газар дээр нь хийсэн амьд, хувийн тайлбар; баримтаар биш, дүр зургаар эхэлдэг.\n• Interview, Porträt (ярилцлага, хөрөг нийтлэл).\n\nМэдээний бүтэц umgekehrte Pyramide (урвуу пирамид)-ийг дагана: хамгийн чухал баримт эхэнд, дэлгэрэнгүй сүүлд, тиймээс бичвэрийг төгсгөлөөс нь богиносгож болно.",
      ),
      T(
        "Opinion genres",
        "Санал бодлын төрөл",
        "• Kommentar: the author's reasoned opinion on current news, with a clear position.\n• Leitartikel: the editorial, expressing the newspaper's line.\n• Kolumne: a regular column by the same author, often personal.\n• Glosse: a short, ironic, witty comment — the most difficult genre for learners, because it lives from wordplay and irony.\n• Rezension / Kritik: review of a book, film, concert.\n• Feuilleton: the culture section of a newspaper — famous in German-speaking countries for long essays on culture, philosophy and society.\n\nC2 readers immediately recognise the genre and read the text accordingly.",
        "• Kommentar: өнөөгийн мэдээний талаарх зохиогчийн үндэслэлтэй, тодорхой байр суурьтай санал бодол.\n• Leitartikel: сонины бодлогыг илэрхийлэх редакцийн нийтлэл.\n• Kolumne: нэг зохиогчийн тогтмол булан, ихэвчлэн хувийн.\n• Glosse: богино, ёгтолсон, хурц тайлбар — үгийн тоглоом, ёгтоор амьсгалдаг тул суралцагчдад хамгийн хэцүү төрөл.\n• Rezension / Kritik: ном, кино, тоглолтын шүүмж.\n• Feuilleton: сонины соёлын хэсэг — герман хэлтэй орнуудад соёл, философи, нийгмийн тухай урт эссэгээрээ алдартай.\n\nC2 уншигчид төрлийг шууд таньж, бичвэрийг түүний дагуу уншдаг.",
      ),
      N("Read one Glosse a week (for example the „Streiflicht“ on the front page of the Süddeutsche Zeitung). If you can laugh at it, you have reached C2 reading.", "Долоо хоногт нэг Glosse унш (жишээ нь Süddeutsche Zeitung-ийн нүүр хуудсан дахь „Streiflicht“). Хэрэв түүнд инээж чадвал та C2 уншлагад хүрсэн."),
    ],
    [
      ["die Meldung", "ди мэльдунг", "news item", "мэдээ"],
      ["die Reportage", "ди рэпортаажэ", "feature report", "сурвалжлага"],
      ["der Kommentar", "дэр коммэнтаар", "commentary", "тайлбар нийтлэл"],
      ["die Glosse", "ди глоссэ", "satirical column", "ёгт нийтлэл"],
      ["das Feuilleton", "дас фёйэтоо", "culture section", "соёлын булан"],
      ["der Leitartikel", "дэр лайтартикэль", "editorial", "редакцийн нийтлэл"],
    ],
    [
      ["Eine Meldung beantwortet die W-Fragen.", "айнэ мэльдунг бэантвортэт ди вээ-фраагэн", "Мэдээ W-асуултад хариулдаг."],
      ["Die Reportage beginnt mit einer Szene am Bahnhof.", "ди рэпортаажэ бэгинт мит айнэр сцээнэ ам баанхоф", "Сурвалжлага галт тэрэгний буудал дээрх дүр зургаар эхэлдэг."],
      ["Im Kommentar vertritt die Autorin eine klare Position.", "им коммэнтаар фэртрит ди аутоорин айнэ клаарэ позициоон", "Тайлбар нийтлэлд зохиогч тодорхой байр суурьтай."],
      ["Ich lese jeden Samstag das Feuilleton.", "их лээзэ йээдэн замстаак дас фёйэтоо", "Би бямба гараг бүр соёлын булан уншдаг."],
    ],
    [
      ["The „umgekehrte Pyramide“ means…", "„umgekehrte Pyramide“ гэдэг нь…", ["important facts first", "a long introduction first", "the conclusion first only", "random order"], 0],
      ["A short, ironic, witty comment is a…", "Богино, ёгтолсон, хурц тайлбар бол…", ["Meldung", "Glosse", "Bericht", "Interview"], 1],
      ["The „Feuilleton“ is…", "„Feuilleton“ бол…", ["the sports section", "the culture section", "the weather report", "the ads"], 1],
      ["„Trennungsgebot“ requires journalists to separate…", "„Trennungsgebot“ сэтгүүлчдээс … тусгаарлахыг шаарддаг", ["text and images", "facts and opinion", "politics and sport", "German and English"], 1],
    ],
  ),
  L(
    "gc2-schlagzeilen",
    ["Headlines and wordplay", "Гарчиг ба үгийн тоглоом"],
    ["How German headlines compress meaning and play with idioms.", "Германы гарчиг утгыг хэрхэн шахаж, хэлцээр тоглодог вэ."],
    30,
    [
      T(
        "Headline grammar",
        "Гарчгийн хэл зүй",
        "Headlines (Schlagzeilen) leave out articles and verbs:\n• „Regierung plant Steuerreform“\n• „Brand in Chemiefabrik: Anwohner sollen Fenster schließen“\n• „Kanzler in Peking“ (= the chancellor is visiting Beijing)\n• Nominal style: „Einigung im Tarifstreit“ (= an agreement has been reached in the wage dispute)\n• Colon for quotations or sources: „Ministerin: ‚Wir halten am Plan fest‘“\n• Question headlines signal uncertainty: „Droht ein heißer Herbst?“\n\nThe Dachzeile (line above) and Unterzeile (subheading) add context.",
        "Гарчиг (Schlagzeilen) тэмдэглэл, үйл үгийг орхидог:\n• „Regierung plant Steuerreform“ (Засгийн газар татварын шинэчлэл төлөвлөж байна)\n• „Brand in Chemiefabrik: Anwohner sollen Fenster schließen“ (Химийн үйлдвэрт гал: оршин суугчид цонхоо хаах ёстой)\n• „Kanzler in Peking“ (= канцлер Бээжинд айлчилж байна)\n• Нэрийн хэв: „Einigung im Tarifstreit“ (= цалингийн маргаанд тохиролцоонд хүрсэн)\n• Ишлэл, эх сурвалжид хоёр цэг: „Ministerin: ‚Wir halten am Plan fest‘“ (Сайд: „Бид төлөвлөгөөгөө баримтална“)\n• Асуулт гарчиг тодорхойгүй байдлыг илтгэнэ: „Droht ein heißer Herbst?“ (Халуун намар (эсэргүүцлийн) болох уу?)\n\nDachzeile (дээд мөр), Unterzeile (дэд гарчиг) нөхцөл байдлыг нэмж өгдөг.",
      ),
      T(
        "Wordplay",
        "Үгийн тоглоом",
        "Headlines, especially in magazines and tabloids, love wordplay (Wortspiele):\n• Modified idioms: „Viel Lärm um nichts“ → „Viel Lärm um Lärmschutz“.\n• Modified titles and quotes: „Sein oder Nichtsein“ → „Bahn oder Nichtbahn“.\n• Double meanings: „Stau-Becken“ (Staubecken = reservoir; Stau = traffic jam) for a report on traffic.\n• Rhyme and alliteration: „Pleiten, Pech und Pannen“.\n\nThe tabloid Bild is famous for its headline „Wir sind Papst!“ (2005, when the German cardinal Ratzinger became Pope Benedict XVI) — grammatically odd and therefore memorable.",
        "Гарчиг, ялангуяа сэтгүүл, шар хэвлэлд үгийн тоглоомд (Wortspiele) дуртай:\n• Өөрчилсөн хэлц: „Viel Lärm um nichts“ (Хоосон юмны төлөө их чимээ) → „Viel Lärm um Lärmschutz“ (Чимээнээс хамгаалах тухай их чимээ).\n• Өөрчилсөн гарчиг, ишлэл: „Sein oder Nichtsein“ (Байх уу, эс байх уу) → „Bahn oder Nichtbahn“.\n• Давхар утга: замын хөдөлгөөний тухай тайланд „Stau-Becken“ (Staubecken = усан сан; Stau = түгжрэл).\n• Холбоц, толгой холбоц: „Pleiten, Pech und Pannen“ (Дампуурал, азгүйтэл, эвдрэл).\n\nBild шар хэвлэл „Wir sind Papst!“ (Бид бол Пап лам!, 2005 онд германы кардинал Ратцингер XVI Бенедикт пап болоход) гарчгаараа алдартай — хэл зүйн хувьд хачин тул санаанд үлддэг.",
      ),
      N("To understand wordplay you need the original idiom or quotation. When a headline seems strange, ask: which familiar phrase is hidden here?", "Үгийн тоглоомыг ойлгохын тулд эх хэлц, ишлэлийг мэдэх хэрэгтэй. Гарчиг хачин санагдвал: энд ямар танил хэллэг нуугдаж байна вэ? гэж асуу."),
    ],
    [
      ["die Schlagzeile", "ди шлаакцайлэ", "headline", "гарчиг"],
      ["das Wortspiel", "дас вортшпиль", "pun, wordplay", "үгийн тоглоом"],
      ["die Einigung", "ди айнигунг", "agreement", "тохиролцоо"],
      ["drohen", "дроон", "to threaten, to loom", "заналхийлэх, тохиолдох аюултай"],
      ["die Doppeldeutigkeit", "ди доппэльдойтихкайт", "ambiguity, double meaning", "давхар утга"],
      ["die Anspielung", "ди аншпиилунг", "allusion", "сануулга, далд утга"],
    ],
    [
      ["Einigung im Tarifstreit", "айнигунг им тариифштрайт", "Цалингийн маргаанд тохиролцоонд хүрэв"],
      ["Droht ein harter Winter?", "дроот айн хартэр винтэр", "Хатуу өвөл болох уу?"],
      ["Die Schlagzeile ist eine Anspielung auf Shakespeare.", "ди шлаакцайлэ ист айнэ аншпиилунг ауф шэкспиир", "Гарчиг нь Шекспирийг сануулж байна."],
      ["Das Wortspiel lässt sich kaum übersetzen.", "дас вортшпиль лэст зих каум үүбэрзэцэн", "Үгийн тоглоомыг бараг орчуулах боломжгүй."],
    ],
    [
      ["„Kanzler in Peking“ means the chancellor…", "„Kanzler in Peking“ гэдэг нь канцлер…", ["was born in Beijing", "is visiting Beijing", "lives in Beijing", "hates Beijing"], 1],
      ["Headlines often leave out…", "Гарчиг ихэвчлэн … орхидог", ["nouns", "articles and verbs", "numbers", "names"], 1],
      ["„eine Anspielung“ is…", "„eine Anspielung“ бол…", ["an allusion", "a game", "a headline", "a mistake"], 0],
      ["„Wir sind Papst!“ was a famous headline of…", "„Wir sind Papst!“ хэний алдартай гарчиг байсан бэ?", ["Die Zeit", "Bild", "FAZ", "Der Spiegel"], 1],
    ],
  ),
  L(
    "gc2-interview",
    ["Interviews and quoting correctly", "Ярилцлага ба зөв иш татах"],
    ["Asking good questions, authorising quotes and indirect speech in reports.", "Сайн асуулт тавих, ишлэлийг зөвшөөрүүлэх, тайлан дахь шууд бус яриа."],
    30,
    [
      T(
        "Conducting an interview",
        "Ярилцлага хийх",
        "Question types:\n• Offene Fragen (open questions): „Wie haben Sie …?“, „Was bedeutet für Sie …?“ — they get stories.\n• Geschlossene Fragen (yes/no): useful for clear positions: „Werden Sie kandidieren?“\n• Nachfragen (follow-ups): „Was genau meinen Sie damit?“, „Können Sie ein Beispiel nennen?“\n• Konfrontative Fragen: „Kritiker werfen Ihnen vor, … Was sagen Sie dazu?“\n\nA German specialty: Autorisierung. Politicians and companies often demand to read and approve (autorisieren) an interview before it is printed. Some newspapers have protested when answers were rewritten too much.",
        "Асуултын төрөл:\n• Offene Fragen (нээлттэй асуулт): „Wie haben Sie …?“, „Was bedeutet für Sie …?“ (Таны хувьд … юу гэсэн үг вэ?) — түүх ярихад хүргэдэг.\n• Geschlossene Fragen (тийм/үгүй): тодорхой байр суурь авахад хэрэгтэй: „Werden Sie kandidieren?“ (Та нэр дэвших үү?)\n• Nachfragen (тодруулах асуулт): „Was genau meinen Sie damit?“, „Können Sie ein Beispiel nennen?“\n• Konfrontative Fragen (сөргөлдөх асуулт): „Kritiker werfen Ihnen vor, … Was sagen Sie dazu?“ (Шүүмжлэгчид таныг … гэж буруутгадаг. Та юу гэх вэ?)\n\nГерманы онцлог: Autorisierung. Улс төрчид, компаниуд ярилцлагыг хэвлэгдэхээс өмнө уншиж батлахыг (autorisieren) ихэвчлэн шаарддаг. Хариултыг хэт их өөрчилсөн үед зарим сонин эсэргүүцэж байсан.",
      ),
      T(
        "Reporting what was said",
        "Хэлсэн зүйлийг дамжуулах",
        "In German reports, indirect speech must be marked with Konjunktiv I to show distance — the journalist reports, but does not confirm:\nDirect: Die Ministerin sagte: „Wir haben keine Fehler gemacht.“\nIndirect: Die Ministerin sagte, man habe keine Fehler gemacht.\n\nWhen Konjunktiv I = indicative (wir haben, sie haben), use Konjunktiv II: Sie sagten, sie hätten keine Zeit.\n\nReporting verbs carry judgement: sagen, erklären, betonen (neutral) — einräumen, zugeben (admit) — behaupten (claim, doubt) — unterstellen (insinuate) — beteuern (assure strongly). Choosing the verb is part of journalistic ethics.",
        "Германы тайланд шууд бус яриаг зай барихыг харуулахын тулд Konjunktiv I-ээр тэмдэглэх ёстой — сэтгүүлч дамжуулж байгаа боловч баталгаажуулахгүй:\nШууд: Die Ministerin sagte: „Wir haben keine Fehler gemacht.“\nШууд бус: Die Ministerin sagte, man habe keine Fehler gemacht. (Сайд алдаа гаргаагүй гэж хэлэв.)\n\nKonjunktiv I нь илэрхийлэх хэвтэй ижил бол (wir haben, sie haben) Konjunktiv II хэрэглэнэ: Sie sagten, sie hätten keine Zeit.\n\nДамжуулах үйл үг дүгнэлт агуулдаг: sagen, erklären, betonen (төвийг сахисан) — einräumen, zugeben (хүлээн зөвшөөрөх) — behaupten (батлах, эргэлзээтэй) — unterstellen (гүтгэх, далдуур буруутгах) — beteuern (хүчтэй баталгаажуулах). Үйл үгийг сонгох нь сэтгүүл зүйн ёс зүйн нэг хэсэг.",
      ),
      N("„Ein Sprecher wollte sich nicht äußern“ (a spokesperson declined to comment) is a standard phrase you will read daily.", "„Ein Sprecher wollte sich nicht äußern“ (хэвлэлийн төлөөлөгч тайлбар өгөхөөс татгалзав) бол өдөр бүр уншдаг стандарт хэллэг."),
    ],
    [
      ["die Nachfrage", "ди наахфраагэ", "follow-up question", "тодруулах асуулт"],
      ["vorwerfen", "форвэрфэн", "to accuse", "буруутгах"],
      ["autorisieren", "ауториизиирэн", "to authorise", "зөвшөөрөх, батлах"],
      ["zugeben", "цуугээбэн", "to admit", "хүлээн зөвшөөрөх"],
      ["beteuern", "бэтойэрн", "to assure, to protest", "чин сэтгэлээсээ батлах"],
      ["sich äußern", "зих ойсэрн", "to comment", "байр сууриа илэрхийлэх"],
    ],
    [
      ["Können Sie ein konkretes Beispiel nennen?", "кёнэн зи айн конкрээтэс байшпиль нэннэн", "Тодорхой жишээ хэлж өгч болох уу?"],
      ["Kritiker werfen Ihnen Untätigkeit vor.", "критикэр вэрфэн иинэн унтээтихкайт фоор", "Шүүмжлэгчид таныг идэвхгүй гэж буруутгадаг."],
      ["Der Minister beteuerte, er habe nichts gewusst.", "дэр министэр бэтойэртэ эр хаабэ нихтс гэвуст", "Сайд юу ч мэдээгүй гэдгээ чин сэтгэлээсээ батлав."],
      ["Ein Sprecher wollte sich nicht äußern.", "айн шпрэхэр вольтэ зих нихт ойсэрн", "Хэвлэлийн төлөөлөгч тайлбар өгөхөөс татгалзав."],
    ],
    [
      ["„Autorisierung“ of an interview means…", "Ярилцлагын „Autorisierung“ гэдэг нь…", ["the interviewee approves the text before printing", "the journalist signs a contract", "the police check it", "it is translated"], 0],
      ["Indirect speech of „Wir haben Zeit“ (they):", "„Wir haben Zeit“-ийн шууд бус яриа (тэд):", ["sie haben Zeit", "sie hätten Zeit", "sie hatten Zeit", "sie habe Zeit"], 1],
      ["Which verb suggests strong assurance?", "Аль үйл үг хүчтэй баталгааг илтгэх вэ?", ["beteuern", "sagen", "fragen", "zweifeln"], 0],
      ["„sich nicht äußern wollen“ means…", "„sich nicht äußern wollen“ гэдэг нь…", ["to decline to comment", "to go outside", "to be ill", "to agree"], 0],
    ],
  ),
  L(
    "gc2-redigieren",
    ["Editing a text (redigieren)", "Бичвэр засварлах (redigieren)"],
    ["Cut, clarify and correct: the editor's craft.", "Хасах, тодруулах, засах: редакторын ур чадвар."],
    30,
    [
      T(
        "Cutting and clarifying",
        "Хасах ба тодруулах",
        "Wolf Schneider (1925–2022), Germany's most famous teacher of journalists, gave rules still taught today:\n• Kurze Sätze: the main message in a main clause; one idea per sentence.\n• Verben statt Substantive: „Die Durchführung einer Überprüfung erfolgte“ → „Man prüfte“.\n• Aktiv statt Passiv when the actor matters.\n• Konkrete statt abstrakte Wörter: „Obst“ → „Äpfel und Birnen“.\n• Weg mit Füllwörtern: eigentlich, sozusagen, gewissermaßen, durchaus, im Grunde.\n• Keine Schachtelsätze: do not put a long subordinate clause between subject and verb.\n\nNote the tension with academic German (module 4 of C1): editing for newspapers means undoing Nominalstil.",
        "Германы сэтгүүлчдийн хамгийн алдартай багш Вольф Шнайдер (1925–2022) өнөөг хүртэл заагддаг дүрмүүдийг өгсөн:\n• Kurze Sätze (богино өгүүлбэр): гол санааг гол өгүүлбэрт; нэг өгүүлбэрт нэг санаа.\n• Verben statt Substantive (нэрийн оронд үйл үг): „Die Durchführung einer Überprüfung erfolgte“ → „Man prüfte“ (Шалгасан).\n• Үйлдэгч чухал бол үйлдэгдэх хэвийн оронд идэвхтэй хэв.\n• Хийсвэрийн оронд тодорхой үг: „Obst“ (жимс) → „Äpfel und Birnen“ (алим, лийр).\n• Weg mit Füllwörtern (дүүргэгч үгийг хас): eigentlich, sozusagen, gewissermaßen, durchaus, im Grunde.\n• Keine Schachtelsätze (давхардсан өгүүлбэр үгүй): эзэн ба үйл үгийн хооронд урт гишүүн өгүүлбэр бүү тавь.\n\nЭрдэм шинжилгээний герман хэлтэй (C1-ийн 4-р бүлэг) зөрчилдөж байгааг анзаар: сонинд засварлах нь Nominalstil-ийг буцаах явдал.",
      ),
      T(
        "Proofreading",
        "Хянан засварлах",
        "A Korrektorat checks spelling, grammar and punctuation; a Lektorat also checks style, logic and structure.\n\nTypical errors even native speakers make:\n• das / dass: „Ich glaube, dass das stimmt.“\n• seid / seit: „Ihr seid seit Montag hier.“\n• wieder (again) / wider (against): „wiederholen“ but „widersprechen“.\n• Apostrophitis: „Anna's Café“ is wrong in standard German (Annas Café), although „Anna’s“ is tolerated for names to clarify the base form.\n• Deppenleerzeichen (the „idiot's space“): „Kunden Parkplatz“ → „Kundenparkplatz“; compounds are written as one word.\n• Comma before „und“ in a series: not used in German („Äpfel, Birnen und Pflaumen“).",
        "Korrektorat нь үсгийн дүрэм, хэл зүй, цэг таслалыг шалгадаг; Lektorat мөн хэв маяг, логик, бүтцийг шалгадаг.\n\nЭх хэлтэн хүртэл гаргадаг түгээмэл алдаа:\n• das / dass: „Ich glaube, dass das stimmt.“ (Энэ үнэн гэдэгт итгэж байна.)\n• seid / seit: „Ihr seid seit Montag hier.“ (Та нар даваа гарагаас хойш энд байна.)\n• wieder (дахин) / wider (эсрэг): „wiederholen“ (давтах) харин „widersprechen“ (эсэргүүцэх).\n• Apostrophitis: стандарт герман хэлэнд „Anna's Café“ буруу (Annas Café), гэхдээ нэрийн үндсэн хэлбэрийг тодруулах зорилгоор „Anna’s“-ийг тэвчдэг.\n• Deppenleerzeichen („тэнэгийн зай“): „Kunden Parkplatz“ → „Kundenparkplatz“; нийлмэл үгийг нэг үг болгон бичнэ.\n• Цуваа дахь „und“-ийн өмнөх таслал: герман хэлэнд хэрэглэдэггүй („Äpfel, Birnen und Pflaumen“).",
      ),
      N("Editing exercise: take a sentence of 40 words from an official letter and rewrite it in two sentences of under 15 words each, without losing information.", "Засварлах дасгал: албан захидлаас 40 үгтэй өгүүлбэр аваад мэдээлэл алдалгүйгээр тус бүр 15 хүрэхгүй үгтэй хоёр өгүүлбэр болгон дахин бич."),
    ],
    [
      ["redigieren", "рэдигиирэн", "to edit", "засварлах"],
      ["kürzen", "күрцэн", "to shorten, to cut", "товчлох, хасах"],
      ["das Füllwort", "дас фүльворт", "filler word", "дүүргэгч үг"],
      ["der Schachtelsatz", "дэр шахтэльзац", "nested sentence", "давхардсан өгүүлбэр"],
      ["das Lektorat", "дас лэктораат", "editing (style and content)", "хэв маяг, агуулгын засвар"],
      ["die Zeichensetzung", "ди цайхэнзэцунг", "punctuation", "цэг таслал"],
    ],
    [
      ["Bitte kürzen Sie den Text auf 300 Wörter.", "биттэ күрцэн зи дээн тэкст ауф драйхундэрт вёртэр", "Бичвэрийг 300 үг болгон товчилно уу."],
      ["Streichen Sie alle überflüssigen Füllwörter.", "штрайхэн зи аллэ үүбэрфлүссигэн фүльвёртэр", "Илүүдэл бүх дүүргэгч үгийг хас."],
      ["Ich glaube, dass das stimmt.", "их глаубэ дас дас штимт", "Энэ үнэн гэдэгт итгэж байна."],
      ["Ihr seid seit Montag in Berlin.", "иир зайт зайт моонтаак ин бэрлиин", "Та нар даваа гарагаас хойш Берлинд байна."],
    ],
    [
      ["Wolf Schneider recommended…", "Вольф Шнайдер … зөвлөсөн", ["long nominal sentences", "short sentences and verbs", "more passive", "more filler words"], 1],
      ["Correct: „Ich weiß, … er kommt.“", "Зөв нь: „Ich weiß, … er kommt.“", ["das", "dass", "daß's", "des"], 1],
      ["Correct compound spelling:", "Нийлмэл үгийн зөв бичлэг:", ["Kunden Parkplatz", "Kundenparkplatz", "Kunden-parkplatz", "kundenParkplatz"], 1],
      ["„wider“ means…", "„wider“ гэдэг нь…", ["again", "against", "wide", "wider (comparative)"], 1],
    ],
  ),
  L(
    "gc2-kolumne-schreiben",
    ["Writing a column or Glosse", "Булан эсвэл ёгт нийтлэл бичих"],
    ["A personal voice, irony and a strong ending.", "Хувийн дуу хоолой, ёгт, хүчтэй төгсгөл."],
    30,
    [
      T(
        "Building a column",
        "Булан бүтээх",
        "A column (Kolumne) or Glosse needs:\n• Ein Aufhänger (hook): a current event or a small everyday observation: „Neulich an der Supermarktkasse …“\n• A clear thesis, often surprising or exaggerated.\n• A personal voice: ich is allowed, humour is welcome.\n• Irony and exaggeration (Übertreibung), but based on facts.\n• A Pointe (punchline) at the end that turns the text or links back to the beginning.\n\nLength: 2,000–4,000 characters. Every sentence must earn its place.",
        "Булан (Kolumne) эсвэл Glosse-д хэрэгтэй:\n• Ein Aufhänger (дэгээ): өнөөгийн үйл явдал эсвэл өдөр тутмын жижиг ажиглалт: „Neulich an der Supermarktkasse …“ (Саяхан супермаркетын кассан дээр …)\n• Тодорхой, ихэвчлэн гэнэтийн эсвэл хэтрүүлсэн санаа.\n• Хувийн дуу хоолой: ich зөвшөөрөгдөнө, хошигнолыг таатай хүлээн авна.\n• Ёгт, хэтрүүлэг (Übertreibung), гэхдээ баримтад тулгуурласан.\n• Төгсгөлд бичвэрийг эргүүлэх эсвэл эхлэлтэйгээ холбогдох Pointe (гол цэг).\n\nУрт: 2,000–4,000 тэмдэгт. Өгүүлбэр бүр байх эрхээ олох ёстой.",
      ),
      T(
        "Example opening",
        "Эхлэлийн жишээ",
        "Topic: Germans and their love of rules, seen by a Mongolian.\n\n„In der Mongolei sagt man: Wo kein Zaun ist, ist Freiheit. In Deutschland sagt man das nicht. In Deutschland gibt es für den Zaun eine Verordnung, für die Verordnung ein Formular und für das Formular eine Frist. Als ich zum ersten Mal meinen Müll falsch getrennt hatte, bekam ich keinen Brief vom Amt — sondern einen Zettel von Frau Schulze aus dem zweiten Stock. Handschriftlich. Mit Ausrufezeichen. Ich habe ihn aufbewahrt. Er ist das erste deutsche Dokument, das ich vollständig verstanden habe.“\n\nNote the short sentences, the climax (Zaun → Verordnung → Formular → Frist), the concrete detail (Frau Schulze, zweiter Stock) and the ironic punchline.",
        "Сэдэв: Германчууд ба тэдний дүрэмд хайртай байдал, монгол хүний нүдээр.\n\n„Монголд: хашаа байхгүй газар эрх чөлөө бий гэдэг. Германд ингэж хэлдэггүй. Германд хашаанд журам, журамд маягт, маягтад хугацаа байдаг. Анх удаа хогоо буруу ангилахад надад албан газраас захидал ирээгүй — харин хоёрдугаар давхрын хатагтай Шульцээс тэмдэглэл ирсэн. Гараар бичсэн. Анхаарлын тэмдэгтэй. Би түүнийг хадгалсан. Энэ бол миний бүрэн ойлгосон анхны герман баримт бичиг.“\n\nБогино өгүүлбэр, өсөх дараалал (хашаа → журам → маягт → хугацаа), тодорхой нарийн зүйл (хатагтай Шульц, хоёрдугаар давхар), ёгтолсон төгсгөлийг анзаар.",
      ),
      N("Your Mongolian perspective is your strength as a columnist in German: you see what Germans no longer notice.", "Таны монгол өнцөг бол германаар бичдэг булангийн зохиогчийн хувьд таны давуу тал: та германчуудын анзаарахаа больсон зүйлийг хардаг."),
    ],
    [
      ["die Kolumne", "ди колумнэ", "column", "булан"],
      ["der Aufhänger", "дэр ауфхэнгэр", "hook, peg", "дэгээ, сэдвийн эхлэл"],
      ["die Pointe", "ди поантэ", "punchline", "гол цэг, инээдэм"],
      ["die Übertreibung", "ди үүбэртрайбунг", "exaggeration", "хэтрүүлэг"],
      ["die Verordnung", "ди фэрордунг", "regulation", "журам"],
      ["aufbewahren", "ауфбэваарэн", "to keep, to store", "хадгалах"],
    ],
    [
      ["Wo kein Zaun ist, ist Freiheit.", "воо кайн цаун ист ист фрайхайт", "Хашаа байхгүй газар эрх чөлөө бий."],
      ["Neulich an der Supermarktkasse ist mir etwas passiert.", "нойлих ан дэр зупэрмарктькассэ ист миир этвас пасиирт", "Саяхан супермаркетын кассан дээр надад нэг юм тохиолдлоо."],
      ["Die Pointe kommt erst im letzten Satz.", "ди поантэ комт эрст им лэцтэн зац", "Гол цэг нь зөвхөн сүүлийн өгүүлбэрт ирдэг."],
      ["Ich habe den Zettel bis heute aufbewahrt.", "их хаабэ дээн цэттэль бис хойтэ ауфбэваарт", "Би тэр тэмдэглэлийг өнөөг хүртэл хадгалсан."],
    ],
    [
      ["„die Pointe“ is…", "„die Pointe“ бол…", ["the title", "the punchline", "the author's name", "the first paragraph"], 1],
      ["A column may use…", "Буланд … хэрэглэж болно", ["only passive", "„ich“ and humour", "no opinion", "only statistics"], 1],
      ["„der Aufhänger“ of a column is its…", "Булангийн „der Aufhänger“ бол түүний…", ["hook", "ending", "price", "photo"], 0],
      ["„Zaun → Verordnung → Formular → Frist“ is an example of…", "„Zaun → Verordnung → Formular → Frist“ бол юуны жишээ вэ?", ["Klimax", "Oxymoron", "Chiasmus", "Rhyme"], 0],
    ],
  ),
];

export const germanC2Part2: Module[] = [
  mod(3, "rhetorik-und-debatte", bi("Rhetoric and debate", "Уран илтгэх ухаан ба мэтгэлцээн"), bi("Classical rhetoric, great German speeches, manipulation and euphemism, formal debate and your own speech.", "Сонгодог уран илтгэх ухаан, агуу герман илтгэлүүд, заль мэх ба эвфемизм, албан мэтгэлцээн, өөрийн илтгэл."), m3),
  mod(4, "journalismus-und-redigieren", bi("Journalism and editing", "Сэтгүүл зүй ба засварлалт"), bi("Press genres, headlines and wordplay, interviews and reported speech, editing and writing a column.", "Хэвлэлийн төрөл, гарчиг ба үгийн тоглоом, ярилцлага ба шууд бус яриа, засварлах, булан бичих."), m4),
];
