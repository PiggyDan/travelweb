import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * German — C1 (Advanced, Goethe-Zertifikat C1 level), modules 9–10, for Mongolian speakers. To be checked by a German teacher.
 * The reading column gives an approximate pronunciation in Mongolian Cyrillic.
 */

/* ───────────── Module 9: Idioms and varieties of German ───────────── */

const m9 = [
  L(
    "gc1-redewendungen-1",
    ["Idioms with body parts and animals", "Биеийн эрхтэн, амьтантай хэвшмэл хэллэг"],
    ["Daumen drücken, Schwein haben, die Katze im Sack kaufen and more.", "Daumen drücken, Schwein haben, die Katze im Sack kaufen гэх мэт."],
    25,
    [
      T(
        "Body parts",
        "Биеийн эрхтэн",
        "• jemandem die Daumen drücken: to keep your fingers crossed for someone (literally: press the thumbs).\n• Hals- und Beinbruch!: good luck! (literally: break your neck and leg — said to actors and before exams).\n• etwas auf die leichte Schulter nehmen: not to take something seriously.\n• die Nase voll haben: to be fed up.\n• jemandem auf den Wecker gehen / auf die Nerven gehen: to annoy someone.\n• kein Blatt vor den Mund nehmen: to speak openly, not mince words.\n• sich kein Bein ausreißen: not to make much effort.\n• etwas aus dem Ärmel schütteln: to do something easily, without preparation.",
        "• jemandem die Daumen drücken: хэн нэгний төлөө амжилт хүсэх (шууд утга: эрхий хуруугаа дарах).\n• Hals- und Beinbruch!: амжилт хүсье! (шууд утга: хүзүү, хөлөө хугал — жүжигчид, шалгалтын өмнө хэлдэг).\n• etwas auf die leichte Schulter nehmen: ямар нэг зүйлийг ноцтой авч үзэхгүй байх.\n• die Nase voll haben: залхах, уйдах.\n• jemandem auf den Wecker gehen / auf die Nerven gehen: хэн нэгнийг залхаах.\n• kein Blatt vor den Mund nehmen: шулуухан хэлэх.\n• sich kein Bein ausreißen: тийм ч их хичээл гаргахгүй байх.\n• etwas aus dem Ärmel schütteln: ямар нэг зүйлийг бэлтгэлгүй амархан хийх (шууд утга: ханцуйнаасаа сэгсрэх).",
      ),
      T(
        "Animals",
        "Амьтан",
        "• Schwein haben: to be lucky (pigs are a symbol of luck; at New Year Germans give marzipan pigs).\n• die Katze im Sack kaufen: to buy something without seeing it first.\n• Da liegt der Hund begraben.: That's the real problem / the crux.\n• einen Bärenhunger haben: to be very hungry.\n• Ich glaub, mein Schwein pfeift!: I can't believe it! (surprise, colloquial)\n• mit den Hühnern ins Bett gehen: to go to bed very early.\n• jemandem einen Bären aufbinden: to tell someone a tall story.\n• wie ein Pferd arbeiten: to work very hard.\n\nMongolian also has many animal idioms (морин хуур, тэмээ харсан). Compare: German „Schwein haben“ is positive, while calling someone „гахай“ in Mongolian is an insult!",
        "• Schwein haben: азтай байх (гахай бол азын бэлгэдэл; шинэ жилээр германчууд марципан гахай бэлэглэдэг).\n• die Katze im Sack kaufen: юмыг үзэлгүйгээр худалдаж авах (шууд утга: шуудайтай муур худалдаж авах).\n• Da liegt der Hund begraben.: Жинхэнэ асуудал нь энд байна (шууд утга: нохой энд булагдсан).\n• einen Bärenhunger haben: маш их өлсөх (баавгайн өлсгөлөн).\n• Ich glaub, mein Schwein pfeift!: Итгэмээргүй юм! (гайхал, ярианы)\n• mit den Hühnern ins Bett gehen: маш эрт унтах (тахиатай хамт унтах).\n• jemandem einen Bären aufbinden: хэн нэгэнд худал юм ярьж итгүүлэх.\n• wie ein Pferd arbeiten: морь шиг шаргуу ажиллах.\n\nМонгол хэлэнд ч амьтантай олон хэлц бий. Харьцуул: германы „Schwein haben“ эерэг утгатай, харин монголоор хэн нэгнийг „гахай“ гэвэл доромжлол!",
      ),
      N("Use idioms sparingly in writing and only when you are sure of the form. One well-placed idiom impresses; five wrong ones confuse.", "Бичгэнд хэвшмэл хэллэгийг цөөн, зөвхөн хэлбэрт нь итгэлтэй үедээ хэрэглэ. Зөв байрласан нэг хэлц сэтгэгдэл төрүүлнэ; буруу таван хэлц төөрөгдүүлнэ."),
    ],
    [
      ["die Daumen drücken", "ди даумэн дрүкэн", "to keep fingers crossed", "амжилт хүсэх"],
      ["die Nase voll haben", "ди наазэ фоль хаабэн", "to be fed up", "залхах"],
      ["Schwein haben", "швайн хаабэн", "to be lucky", "азтай байх"],
      ["auf die leichte Schulter nehmen", "ауф ди ляйхтэ шультэр нээмэн", "to take lightly", "хөнгөн хандах"],
      ["kein Blatt vor den Mund nehmen", "кайн блат фоор дээн мунт нээмэн", "to speak frankly", "шулуухан хэлэх"],
      ["einen Bären aufbinden", "айнэн бээрэн ауфбиндэн", "to tell a tall story", "худал ярьж итгүүлэх"],
    ],
    [
      ["Ich drücke dir die Daumen für die Prüfung!", "их дрүкэ дир ди даумэн фүр ди прүүфунг", "Шалгалтад чинь амжилт хүсье!"],
      ["Da hast du aber Schwein gehabt!", "да хаст ду аабэр швайн гэхаапт", "Чи ёстой азтай байжээ!"],
      ["Ich habe die Nase voll von dem Lärm.", "их хаабэ ди наазэ фоль фон дэм лэрм", "Би энэ чимээнээс залхаж байна."],
      ["Sie nimmt kein Blatt vor den Mund.", "зи нимт кайн блат фоор дээн мунт", "Тэр шулуухан ярьдаг."],
    ],
    [
      ["„Schwein haben“ means…", "„Schwein haben“ гэдэг нь…", ["to be dirty", "to be lucky", "to be hungry", "to be rude"], 1],
      ["„Hals- und Beinbruch!“ is said to wish…", "„Hals- und Beinbruch!“-ийг … хүсэхэд хэлдэг", ["an accident", "good luck", "a quick recovery", "bon appétit"], 1],
      ["„die Katze im Sack kaufen“ =", "„die Katze im Sack kaufen“ =", ["buy without checking", "buy a pet", "steal", "sell cheaply"], 0],
      ["„Da liegt der Hund begraben“ points to…", "„Da liegt der Hund begraben“ юуг заадаг вэ?", ["a cemetery", "the core of a problem", "a lost dog", "a holiday spot"], 1],
    ],
  ),
  L(
    "gc1-redewendungen-2",
    ["Proverbs and everyday idioms", "Зүйр үг ба өдөр тутмын хэлц"],
    ["Ende gut, alles gut: proverbs and their Mongolian equivalents.", "Ende gut, alles gut: зүйр үг ба тэдгээрийн монгол дүйцэл."],
    25,
    [
      T(
        "Common proverbs",
        "Түгээмэл зүйр үг",
        "• Ende gut, alles gut. (All's well that ends well.)\n• Übung macht den Meister. (Practice makes perfect.) — Mongolian: Хичээвэл бүтэхгүй юм гэж үгүй.\n• Wer A sagt, muss auch B sagen. (If you start something, you must finish it.)\n• Der Apfel fällt nicht weit vom Stamm. (Like father, like son.) — Mongolian: Эцгийн хийснийг хүү нь хийдэг.\n• Viele Köche verderben den Brei. (Too many cooks spoil the broth.)\n• Morgenstund hat Gold im Mund. (The early bird catches the worm.)\n• Was du heute kannst besorgen, das verschiebe nicht auf morgen. (Don't put off until tomorrow…)\n• Lügen haben kurze Beine. (Lies have short legs: they are soon found out.)\n• Aller Anfang ist schwer. (Every beginning is hard.)",
        "• Ende gut, alles gut. (Төгсгөл сайн бол бүх юм сайн.)\n• Übung macht den Meister. (Дасгал мастер төрүүлнэ.) — Монгол: Хичээвэл бүтэхгүй юм гэж үгүй.\n• Wer A sagt, muss auch B sagen. (А гэсэн бол Б гэх ёстой: эхэлсэн бол дуусга.)\n• Der Apfel fällt nicht weit vom Stamm. (Алим модноосоо хол унадаггүй.) — Монгол: Эцгийн хийснийг хүү нь хийдэг.\n• Viele Köche verderben den Brei. (Олон тогооч будаа муутгана.)\n• Morgenstund hat Gold im Mund. (Өглөөний цаг амандаа алттай: эрт босвол бүтэмжтэй.)\n• Was du heute kannst besorgen, das verschiebe nicht auf morgen. (Өнөөдөр хийж болох юмаа маргаашид бүү хойшлуул.)\n• Lügen haben kurze Beine. (Худал богино хөлтэй: удахгүй илэрнэ.)\n• Aller Anfang ist schwer. (Бүх эхлэл хэцүү.)",
      ),
      T(
        "Everyday idioms",
        "Өдөр тутмын хэлц",
        "• Das ist nicht mein Bier. (That's not my business.)\n• Ich verstehe nur Bahnhof. (I don't understand a thing.)\n• Tomaten auf den Augen haben (not to see something obvious).\n• Das ist mir Wurst / egal. (I don't care.)\n• alles in Butter (everything is fine).\n• den Nagel auf den Kopf treffen (to hit the nail on the head).\n• ins Fettnäpfchen treten (to put your foot in it, to make a social blunder).\n• um den heißen Brei herumreden (to beat around the bush).\n• Jetzt geht's um die Wurst! (Now it really matters!)\n\nNotice how many German idioms involve food: Wurst, Brei, Butter, Bier, Tomaten.",
        "• Das ist nicht mein Bier. (Энэ миний ажил биш.)\n• Ich verstehe nur Bahnhof. (Би юу ч ойлгохгүй байна; шууд утга: зөвхөн „вокзал“ гэдгийг ойлгож байна.)\n• Tomaten auf den Augen haben (илэрхий зүйлийг харахгүй байх; нүдэндээ улаан лооль).\n• Das ist mir Wurst / egal. (Надад хамаагүй.)\n• alles in Butter (бүх юм сайхан).\n• den Nagel auf den Kopf treffen (хадаасны толгойг яг онох: яг зөв хэлэх).\n• ins Fettnäpfchen treten (нийгмийн алдаа гаргах, хэлж болохгүй юм хэлэх).\n• um den heißen Brei herumreden (халуун будааг тойрч ярих: гол руугаа орохгүй тойруулах).\n• Jetzt geht's um die Wurst! (Одоо л шийдвэрлэх мөч!)\n\nХичнээн олон герман хэлц хоолтой холбоотойг анзаараарай: Wurst, Brei, Butter, Bier, Tomaten.",
      ),
      N("Mongolian proverbs make great conversation starters: try translating „Ус уувал ундаргыг нь бод“ for German friends: „Wenn du Wasser trinkst, denk an die Quelle.“", "Монгол зүйр үг ярианы гоё эхлэл болно: „Ус уувал ундаргыг нь бод“-ыг герман найздаа орчуулаад үз: „Wenn du Wasser trinkst, denk an die Quelle.“"),
    ],
    [
      ["das Sprichwort", "дас шприхворт", "proverb", "зүйр үг"],
      ["die Redewendung", "ди рээдэвэндунг", "idiom", "хэвшмэл хэллэг"],
      ["verderben", "фэрдэрбэн", "to spoil", "муутгах"],
      ["verschieben", "фэршиибэн", "to postpone", "хойшлуулах"],
      ["das Fettnäpfchen", "дас фэтнэпфхэн", "faux pas (in idiom)", "алдаа (хэлцэд)"],
      ["egal", "эгаал", "all the same, I don't care", "хамаагүй"],
    ],
    [
      ["Übung macht den Meister.", "үүбунг махт дээн майстэр", "Дасгал мастер төрүүлнэ."],
      ["Ich verstehe nur Bahnhof.", "их фэрштээ нуур баанхоф", "Би юу ч ойлгохгүй байна."],
      ["Mit dieser Bemerkung bin ich ins Fettnäpfchen getreten.", "мит диизэр бэмэркунг бин их инс фэтнэпфхэн гэтрээтэн", "Энэ үгээрээ би эвгүй байдалд орлоо."],
      ["Du hast den Nagel auf den Kopf getroffen.", "ду хаст дээн наагэль ауф дээн копф гэтроффэн", "Чи яг зөв хэллээ."],
    ],
    [
      ["„Ich verstehe nur Bahnhof“ means…", "„Ich verstehe nur Bahnhof“ гэдэг нь…", ["I'm at the station.", "I don't understand anything.", "I love trains.", "I understand perfectly."], 1],
      ["„Das ist nicht mein Bier“ =", "„Das ist nicht mein Bier“ =", ["That's not my business.", "I don't drink.", "That's not my glass.", "That's not cheap."], 0],
      ["„um den heißen Brei herumreden“ means…", "„um den heißen Brei herumreden“ гэдэг нь…", ["to cook", "to beat around the bush", "to eat quickly", "to burn food"], 1],
      ["„Lügen haben kurze Beine“ means lies…", "„Lügen haben kurze Beine“ — худал…", ["are funny", "are soon discovered", "are small", "run fast"], 1],
    ],
  ),
  L(
    "gc1-jugendsprache-anglizismen",
    ["Youth language and anglicisms", "Залуучуудын хэл ба англи үг"],
    ["cringe, lost, Digga and downloaden: how English and youth culture shape German.", "cringe, lost, Digga, downloaden: англи хэл, залуучуудын соёл герман хэлийг хэрхэн өөрчилж байна."],
    25,
    [
      T(
        "Youth language",
        "Залуучуудын хэл",
        "Jugendsprache changes fast. Every year the publisher Langenscheidt runs a vote for the „Jugendwort des Jahres“ (youth word of the year); recent winners include „cringe“, „smash“, „goofy“ and „Aura“.\nOther common words: Digga / Diggi (mate, bro), Alter! (dude! / wow!), lost (clueless), sus (suspicious), Ehrenmann / Ehrenfrau (a decent, generous person), wild (crazy, amazing), safe (definitely: „Kommst du?“ – „Safe!“), lit, chillen, Bro.\n\nTeachers and parents using these words are often considered „cringe“. Understanding them helps with social media, films and series. Use them only with friends of your age.",
        "Залуучуудын хэл (Jugendsprache) хурдан өөрчлөгддөг. Langenscheidt хэвлэлийн газар жил бүр „Jugendwort des Jahres“ (оны залуучуудын үг) санал асуулга явуулдаг; сүүлийн үеийн ялагчид: „cringe“, „smash“, „goofy“, „Aura“.\nБусад түгээмэл үг: Digga / Diggi (найз минь), Alter! (ёо! / ёстой!), lost (юу ч мэдэхгүй, төөрсөн), sus (сэжигтэй), Ehrenmann / Ehrenfrau (зохистой, өгөөмөр хүн), wild (галзуу, гайхалтай), safe (лав: „Ирэх үү?“ – „Safe!“), lit, chillen (амрах), Bro.\n\nЭдгээр үгийг хэрэглэдэг багш, эцэг эхийг ихэвчлэн „cringe“ гэж үздэг. Ойлгох нь сошиал медиа, кино, цуврал үзэхэд тусална. Зөвхөн үе тэнгийн найзуудтайгаа хэрэглэ.",
      ),
      T(
        "Anglicisms and Denglisch",
        "Англи үг ба Denglisch",
        "German has absorbed many English words: das Meeting, der Job, das Team, das Feedback, das Update, die Deadline, cool, online. English verbs get German endings: downloaden – ich habe downgeloadet (or heruntergeladen), googeln – ich habe gegoogelt, chatten, liken.\n\nCareful with Scheinanglizismen (false anglicisms) that English speakers do not use:\n• das Handy = mobile phone\n• der Beamer = projector\n• das Public Viewing = watching a match on a big screen in public\n• der Oldtimer = vintage car\n• der Smoking = dinner jacket / tuxedo\n\nDenglisch (Deutsch + Englisch) is criticised by language purists, but it is part of modern German.",
        "Герман хэл олон англи үгийг шингээсэн: das Meeting, der Job, das Team, das Feedback, das Update, die Deadline, cool, online. Англи үйл үг герман нөхцөл авна: downloaden – ich habe downgeloadet (эсвэл heruntergeladen), googeln – ich habe gegoogelt, chatten, liken.\n\nАнгличууд хэрэглэдэггүй хуурамч англи үг (Scheinanglizismen)-ээс болгоомжил:\n• das Handy = гар утас\n• der Beamer = проектор\n• das Public Viewing = тоглолтыг олон нийтийн газар том дэлгэцээр үзэх\n• der Oldtimer = хуучин үеийн машин\n• der Smoking = оройн хүндэтгэлийн хувцас, смокинг\n\nDenglisch (Deutsch + Englisch)-ийг хэлний цэвэршүүлэгчид шүүмжилдэг ч энэ нь орчин үеийн герман хэлний нэг хэсэг.",
      ),
      N("Mongolian also has „Монглиш“: компьютер, файл, онлайн. Compare which English words entered both languages.", "Монгол хэлэнд ч „Монглиш“ бий: компьютер, файл, онлайн. Аль англи үгс хоёр хэлэнд хоёуланд нь орсныг харьцуулаарай."),
    ],
    [
      ["die Jugendsprache", "ди юүгэнтшпраахэ", "youth language", "залуучуудын хэл"],
      ["das Handy", "дас хэнди", "mobile phone", "гар утас"],
      ["der Beamer", "дэр биимэр", "projector", "проектор"],
      ["peinlich", "пайнлих", "embarrassing", "ичмээр"],
      ["der Anglizismus", "дэр англицисмус", "anglicism", "англи үг"],
      ["herunterladen", "хэрунтэрлаадэн", "to download", "татаж авах"],
    ],
    [
      ["Alter, das ist ja wild!", "альтэр дас ист яа вильт", "Ёо, энэ ёстой галзуу юм!"],
      ["Wo ist mein Handy?", "воо ист майн хэнди", "Миний гар утас хаана байна?"],
      ["Ich habe die Datei heruntergeladen.", "их хаабэ ди датай хэрунтэргэлаадэн", "Би файлыг татаж авсан."],
      ["Kannst du bitte den Beamer anmachen?", "канст ду биттэ дээн биимэр анмахэн", "Проекторыг асаагаад өгөөч?"],
    ],
    [
      ["In German, „das Handy“ is…", "Герман хэлэнд „das Handy“ бол…", ["a handbag", "a mobile phone", "a glove", "a tool"], 1],
      ["„der Beamer“ is…", "„der Beamer“ бол…", ["a BMW car", "a projector", "a light beam", "a lamp"], 1],
      ["Past participle of „googeln“:", "„googeln“-ийн Partizip II:", ["gegoogelt", "googelte", "gegoogeln", "googelt"], 0],
      ["„Jugendwort des Jahres“ is chosen by…", "„Jugendwort des Jahres“-ийг хэн сонгодог вэ?", ["the government", "a public vote run by a publisher", "the Goethe-Institut", "teachers only"], 1],
    ],
  ),
  L(
    "gc1-oesterreich",
    ["Austrian German", "Австрийн герман хэл"],
    ["Servus, Jänner, Paradeiser: standard German as spoken in Austria.", "Servus, Jänner, Paradeiser: Австрид ярьдаг стандарт герман хэл."],
    25,
    [
      T(
        "A national variety",
        "Үндэсний хувилбар",
        "German is a pluricentric language: it has several standard varieties. Austrian Standard German (Österreichisches Deutsch) is not a mistake or a dialect; it is the official language of Austria, used in schools, newspapers and parliament, and it has its own dictionary (Österreichisches Wörterbuch).\n\nGreetings: Grüß Gott (formal), Servus (hello and goodbye, informal), Baba (bye, Vienna).\n\nVocabulary (Austria — Germany):\n• der Jänner — der Januar\n• die Paradeiser — die Tomaten\n• die Erdäpfel — die Kartoffeln\n• das Obers / Schlagobers — die Sahne\n• die Marille — die Aprikose\n• der Sessel — der Stuhl\n• heuer — dieses Jahr\n• die Matura — das Abitur",
        "Герман хэл бол олон төвтэй хэл: хэд хэдэн стандарт хувилбартай. Австрийн стандарт герман хэл (Österreichisches Deutsch) алдаа ч биш, аялга ч биш; Австрийн албан ёсны хэл, сургууль, сонин, парламентад хэрэглэгддэг бөгөөд өөрийн толь бичигтэй (Österreichisches Wörterbuch).\n\nМэндчилгээ: Grüß Gott (албан), Servus (сайн уу, баяртай, албан бус), Baba (баяртай, Вена).\n\nҮгс (Австри — Герман):\n• der Jänner — der Januar (1-р сар)\n• die Paradeiser — die Tomaten (улаан лооль)\n• die Erdäpfel — die Kartoffeln (төмс)\n• das Obers / Schlagobers — die Sahne (цөцгий)\n• die Marille — die Aprikose (чангаанз)\n• der Sessel — der Stuhl (сандал)\n• heuer — dieses Jahr (энэ жил)\n• die Matura — das Abitur (бүрэн дунд сургуулийн төгсөлтийн шалгалт)",
      ),
      T(
        "Austria in brief",
        "Австрийн тухай товчхон",
        "Austria (Österreich) has about 9 million inhabitants; Vienna (Wien) is its capital. It is famous for:\n• music: Mozart (Salzburg), Haydn, Schubert, Johann Strauss (the Viennese waltz);\n• the Kaffeehauskultur of Vienna: you can sit for hours over a Melange (coffee with milk foam);\n• Sigmund Freud, the founder of psychoanalysis;\n• the Habsburg empire, which ruled much of Central Europe until 1918;\n• skiing and the Alps.\n\nGrammar differences are small: Austrians often use the Perfekt with sein for sitzen, stehen, liegen (ich bin gesessen), and many nouns have a different gender or plural (das Cola, die Schokolade but der Gehalt in some regions).",
        "Австри (Österreich) 9 сая орчим хүн амтай; нийслэл нь Вена (Wien). Алдартай нь:\n• хөгжим: Моцарт (Зальцбург), Гайдн, Шуберт, Иоганн Штраус (Венийн вальс);\n• Венийн кофе шопын соёл (Kaffeehauskultur): нэг аяга Melange (сүүн хөөстэй кофе)-ийн ард олон цаг сууж болно;\n• психоанализыг үндэслэгч Зигмунд Фрейд;\n• 1918 он хүртэл Төв Европын ихэнхийг захирч байсан Хабсбургийн эзэнт гүрэн;\n• цанаар гулгах ба Альпийн нуруу.\n\nХэл зүйн ялгаа бага: австричууд sitzen, stehen, liegen үйл үгэнд Perfekt-ийг ихэвчлэн sein-тэй хэрэглэдэг (ich bin gesessen), олон нэр үг өөр хүйс, олон тоотой (das Cola, зарим нутагт der Gehalt).",
      ),
      N("In an Austrian restaurant, ask for „Paradeiser“ and „Erdäpfel“: the waiter will smile and you will practise real Austrian German.", "Австрийн ресторанд „Paradeiser“, „Erdäpfel“ гэж захиал: зөөгч инээмсэглэх бөгөөд та жинхэнэ австри герман хэлээр дадлага хийнэ."),
    ],
    [
      ["Grüß Gott", "грүүс гот", "hello (formal, south)", "сайн байна уу (албан, өмнөд нутаг)"],
      ["Servus", "сэрвус", "hi / bye (informal)", "сайн уу / баяртай"],
      ["der Jänner", "дэр йэннэр", "January (Austria)", "1-р сар (Австри)"],
      ["die Paradeiser", "ди парадайзэр", "tomatoes (Austria)", "улаан лооль (Австри)"],
      ["die Erdäpfel", "ди ээрдэпфэль", "potatoes (Austria)", "төмс (Австри)"],
      ["heuer", "хойэр", "this year (south)", "энэ жил (өмнөд нутаг)"],
    ],
    [
      ["Grüß Gott, was darf's sein?", "грүүс гот вас дарфс зайн", "Сайн байна уу, юу авах вэ?"],
      ["Heuer fahren wir im Jänner nach Wien.", "хойэр фаарэн вир им йэннэр наах виин", "Энэ жил бид 1-р сард Вена руу явна."],
      ["Ich hätte gern einen Salat mit Paradeisern.", "их хэттэ гэрн айнэн залаат мит парадайзэрн", "Улаан лоольтой салат авмаар байна."],
      ["Servus, bis morgen!", "сэрвус бис моргэн", "Баяртай, маргааш уулзъя!"],
    ],
    [
      ["Austrian German is…", "Австрийн герман хэл бол…", ["a mistake", "a standard variety of German", "a separate language", "a dialect only"], 1],
      ["„der Jänner“ is…", "„der Jänner“ бол…", ["June", "January", "a jacket", "a cake"], 1],
      ["„Erdäpfel“ are…", "„Erdäpfel“ бол…", ["apples", "potatoes", "pears", "tomatoes"], 1],
      ["„heuer“ means…", "„heuer“ гэдэг нь…", ["today", "this year", "hay", "here"], 1],
    ],
  ),
  L(
    "gc1-schweiz-dialekte",
    ["Swiss German and German dialects", "Швейцарийн герман хэл ба Германы аялгууд"],
    ["Grüezi, Velo, Natel; Bavarian, Saxon and Plattdeutsch.", "Grüezi, Velo, Natel; Бавар, Саксон, Платдойч."],
    25,
    [
      T(
        "Switzerland: diglossia",
        "Швейцари: хоёр хэлт байдал",
        "Switzerland has four national languages: German, French, Italian and Romansh. About 60 percent speak German. There is a special situation called diglossia:\n• Schweizerdeutsch (Swiss German dialects, „Schwiizerdütsch“) is spoken in everyday life by everyone, including on TV and in parliament debates.\n• Schweizer Hochdeutsch (Swiss Standard German) is used for writing and formal speech.\n\nSwiss Standard German: no ß (always ss: Strasse, gross), and its own words: das Velo (bicycle), das Natel (mobile phone, older), parkieren (to park), das Trottoir (pavement), merci (thanks), grüezi (hello), die Glace (ice cream).\n\nThe dialects are very different from standard German, so even Germans often need subtitles to understand them.",
        "Швейцари дөрвөн үндэсний хэлтэй: герман, франц, итали, романш. 60 орчим хувь нь герман хэлээр ярьдаг. Diglossia (хоёр хэлт байдал) хэмээх онцгой нөхцөл бий:\n• Schweizerdeutsch (Швейцарийн герман аялгууд, „Schwiizerdütsch“)-ийг өдөр тутамд хүн бүр ярьдаг, телевиз, парламентын мэтгэлцээнд ч.\n• Schweizer Hochdeutsch (Швейцарийн стандарт герман хэл)-ийг бичиг, албан ярианд хэрэглэнэ.\n\nШвейцарийн стандарт герман хэл: ß байхгүй (үргэлж ss: Strasse, gross), өөрийн үгстэй: das Velo (дугуй), das Natel (гар утас, хуучин), parkieren (машин тавих), das Trottoir (явган зам), merci (баярлалаа), grüezi (сайн байна уу), die Glace (зайрмаг).\n\nАялгууд стандарт герман хэлнээс маш өөр тул германчууд хүртэл ойлгохын тулд ихэвчлэн хадмал орчуулга хэрэглэдэг.",
      ),
      T(
        "Dialects in Germany",
        "Германы аялгууд",
        "Germany has many dialects (Dialekte, Mundarten):\n• Bairisch (Bavarian): Servus, Grüß Gott, „I mog di“ (Ich mag dich), „a Mass Bier“ (a litre of beer).\n• Sächsisch (Saxon, around Leipzig and Dresden): soft consonants, „nu“ for ja.\n• Schwäbisch (Swabian, around Stuttgart): diminutives in -le: Häusle, Spätzle.\n• Berlinerisch: „icke“ (ich), „wat“ (was), „det“ (das).\n• Kölsch (Cologne): „Alaaf!“ at carnival.\n• Plattdeutsch (Low German) in the north: „Moin!“ (hello, any time of day), „Wat mutt, dat mutt.“\n\nToday most people speak regional standard German with a dialect colour. Dialects are a matter of local pride, and some are protected as regional languages (Plattdeutsch).",
        "Германд олон аялга (Dialekte, Mundarten) бий:\n• Bairisch (Бавар): Servus, Grüß Gott, „I mog di“ (Ich mag dich — Чамд дуртай), „a Mass Bier“ (нэг литр шар айраг).\n• Sächsisch (Саксон, Лейпциг, Дрезденийн орчим): зөөлөн гийгүүлэгч, ja-гийн оронд „nu“.\n• Schwäbisch (Швабын, Штутгартын орчим): -le жижигрүүлэх дагавар: Häusle, Spätzle.\n• Berlinerisch: „icke“ (ich), „wat“ (was), „det“ (das).\n• Kölsch (Кёльн): багт наадмаар „Alaaf!“.\n• Хойд нутгийн Plattdeutsch (Доод герман): „Moin!“ (сайн уу, өдрийн аль ч цагт), „Wat mutt, dat mutt.“ (Хийх ёстойгоо хийх л ёстой.)\n\nӨнөөдөр ихэнх хүн аялгын өнгө аястай бүс нутгийн стандарт герман хэлээр ярьдаг. Аялга бол нутгийн бахархал бөгөөд заримыг нь бүс нутгийн хэл болгон хамгаалдаг (Plattdeutsch).",
      ),
      N("Mongolian has dialects too (Khalkha, Oirat, Buryat). Comparing them is a good C1 speaking topic: „Welche Rolle spielen Dialekte in Ihrem Land?“", "Монгол хэлэнд ч аялга бий (халх, ойрад, буриад). Харьцуулах нь C1 ярианы сайн сэдэв: „Танай оронд аялга ямар үүрэгтэй вэ?“"),
    ],
    [
      ["der Dialekt", "дэр диалэкт", "dialect", "аялга"],
      ["Grüezi", "грүэци", "hello (Swiss)", "сайн байна уу (Швейцари)"],
      ["das Velo", "дас вээло", "bicycle (Swiss)", "дугуй (Швейцари)"],
      ["Moin", "мойн", "hello (north)", "сайн уу (хойд нутаг)"],
      ["die Mundart", "ди мунтаарт", "dialect, vernacular", "нутгийн аялга"],
      ["verständlich", "фэрштэнтлих", "understandable", "ойлгомжтой"],
    ],
    [
      ["Grüezi mitenand!", "грүэци митэнанд", "Бүгдэд нь сайн байна уу! (Швейцари)"],
      ["In Zürich fahren viele mit dem Velo.", "ин цүүрих фаарэн фиилэ мит дэм вээло", "Цюрихт олон хүн дугуй унадаг."],
      ["Moin! Wie geht's?", "мойн вии гээтс", "Сайн уу! Яаж байна?"],
      ["Den Dialekt verstehe ich kaum.", "дээн диалэкт фэрштээ их каум", "Би энэ аялгыг бараг ойлгохгүй байна."],
    ],
    [
      ["Swiss Standard German does not use…", "Швейцарийн стандарт герман хэлэнд … хэрэглэдэггүй", ["umlauts", "the letter ß", "capital letters", "articles"], 1],
      ["„das Velo“ in Switzerland is…", "Швейцарьт „das Velo“ бол…", ["a car", "a bicycle", "a bus", "a train"], 1],
      ["„Moin!“ is a greeting from…", "„Moin!“ хаанахын мэндчилгээ вэ?", ["Bavaria", "northern Germany", "Austria", "Saxony"], 1],
      ["Diglossia in Switzerland means…", "Швейцари дахь diglossia гэдэг нь…", ["two currencies", "dialect for speaking, standard German for writing", "two governments", "no German at all"], 1],
    ],
  ),
];

/* ───────────── Module 10: Translation and the C1 test ───────────── */

const m10 = [
  L(
    "gc1-fehler-und-uebersetzen",
    ["Typical mistakes and translating Mongolian–German", "Түгээмэл алдаа ба монгол-герман орчуулга"],
    ["Word order, articles, false friends and techniques for translation.", "Үгийн дараалал, тэмдэглэл, хуурамч найз үг, орчуулгын арга."],
    30,
    [
      T(
        "Mistakes typical for Mongolian speakers",
        "Монгол хэлтэй хүмүүсийн түгээмэл алдаа",
        "1. Articles and gender: Mongolian has no articles or grammatical gender. Learn every noun with der/die/das and its plural.\n2. Verb position: Mongolian puts the verb at the end; German main clauses need it in second position: „Morgen fahre ich nach Berlin“, not „Morgen ich nach Berlin fahre“. (In subordinate clauses the end position is correct!)\n3. Prepositions vs. case endings: Mongolian uses suffixes (-д, -аас, -тай); German uses prepositions + case: in der Stadt, aus der Stadt, mit dem Freund.\n4. Pronouns: Mongolian often drops „I/you“; German always needs a subject: „Komme morgen“ is only colloquial.\n5. du / Sie: Mongolian чи / та is similar, but Germans use Sie much longer, also with peers at work.\n6. Pronunciation: ü and ö (ү and ө are close but not identical), final -er (Lehrer: [ˈleːʁɐ]), and the glottal stop.",
        "1. Тэмдэглэл ба хүйс: монгол хэлэнд тэмдэглэл, хэл зүйн хүйс байхгүй. Нэр үг бүрийг der/die/das, олон тоотой нь цээжил.\n2. Үйл үгийн байр: монгол хэл үйл үгийг төгсгөлд тавьдаг; герман гол өгүүлбэрт хоёрдугаар байранд байх ёстой: „Morgen fahre ich nach Berlin“, „Morgen ich nach Berlin fahre“ биш. (Гишүүн өгүүлбэрт төгсгөл нь зөв!)\n3. Угтвар ба тийн ялгалын нөхцөл: монгол хэл дагавар (-д, -аас, -тай) хэрэглэдэг; герман угтвар + тийн ялгал хэрэглэдэг: in der Stadt, aus der Stadt, mit dem Freund.\n4. Төлөөний үг: монгол хэл „би/чи“-г ихэвчлэн орхидог; герман хэлэнд эзэн заавал хэрэгтэй: „Komme morgen“ зөвхөн ярианых.\n5. du / Sie: монгол чи / та-тай төстэй ч германчууд Sie-г хамаагүй удаан, ажил дээр үе тэнгийнхэнтэйгээ ч хэрэглэдэг.\n6. Дуудлага: ü ба ö (ү, ө ойролцоо ч яг ижил биш), төгсгөлийн -er (Lehrer), хоолойн зогсолт.",
      ),
      T(
        "Translation techniques",
        "Орчуулгын арга",
        "• Restructure, don't copy: Mongolian long attributive chains („Миний өчигдөр номын сангаас авсан ном“) can become a German participle phrase („das gestern von mir aus der Bibliothek geliehene Buch“), but a relative clause is usually more natural: „das Buch, das ich gestern aus der Bibliothek geliehen habe“.\n• Realia: explain or keep the Mongolian word: ger → Jurte (in German the yurt is called „Jurte“), aaruul → getrockneter Quark (Aaruul), Tsagaan Sar → das mongolische Neujahrsfest (Tsagaan Sar).\n• Names: Ulaanbaatar is traditionally „Ulan Bator“ in German; both forms are used today. Mongolian names: give the given name first; the patronymic is not a surname: „Bat-Erdene, Sohn des Dorj“ or simply „Herr Bat-Erdene“.\n• Politeness: Mongolian та → Sie; respectful verbs (морилох, бараалхах) have no German equivalent, so use polite grammar instead (Würden Sie bitte …).",
        "• Хуулах биш, бүтцийг өөрчил: монголын урт тодотгол („Миний өчигдөр номын сангаас авсан ном“) германы причастын хэллэг болж болно („das gestern von mir aus der Bibliothek geliehene Buch“), гэхдээ харьцангуй өгүүлбэр ихэвчлэн илүү байгалийн: „das Buch, das ich gestern aus der Bibliothek geliehen habe“.\n• Реали: тайлбарла эсвэл монгол үгийг хадгал: гэр → Jurte (герман хэлэнд гэрийг „Jurte“ гэдэг), ааруул → getrockneter Quark (Aaruul), Цагаан сар → das mongolische Neujahrsfest (Tsagaan Sar).\n• Нэр: Улаанбаатарыг герман хэлэнд уламжлал ёсоор „Ulan Bator“ гэдэг; өнөөдөр хоёр хэлбэрийг хоёуланг нь хэрэглэдэг. Монгол нэр: өөрийн нэрийг эхэнд бич; эцгийн нэр бол овог биш: „Bat-Erdene, Sohn des Dorj“ эсвэл зүгээр „Herr Bat-Erdene“.\n• Эелдэг байдал: монгол та → Sie; хүндэтгэлийн үйл үг (морилох, бараалхах)-т герман дүйцэл байхгүй тул эелдэг хэл зүй хэрэглэ (Würden Sie bitte …).",
      ),
      N("False friends between German and Mongolian loanwords: „Kabinett“ is a government cabinet (not a doctor's office as in Mongolian кабинет); „Akademiker“ is any university graduate.", "Герман ба монгол хэлний харь үгийн хуурамч найз: „Kabinett“ бол засгийн газрын танхим (монголын эмчийн кабинет биш); „Akademiker“ бол их сургууль төгссөн аливаа хүн."),
    ],
    [
      ["der Artikel", "дэр артикэль", "article", "тэмдэглэл"],
      ["die Wortstellung", "ди вортштэллунг", "word order", "үгийн дараалал"],
      ["die Jurte", "ди юртэ", "yurt, ger", "гэр"],
      ["übersetzen", "үүбэрзэцэн", "to translate", "орчуулах"],
      ["dolmetschen", "дольмэчэн", "to interpret", "аман орчуулга хийх"],
      ["der falsche Freund", "дэр фальшэ фройнт", "false friend", "хуурамч найз үг"],
    ],
    [
      ["Morgen fahre ich nach Berlin.", "моргэн фаарэ их наах бэрлиин", "Маргааш би Берлин рүү явна."],
      ["Wir haben im Sommer in einer Jurte übernachtet.", "вир хаабэн им зоммэр ин айнэр юртэ үүбэрнахтэт", "Бид зун гэрт хоносон."],
      ["Ulan Bator ist die Hauptstadt der Mongolei.", "улаан баатор ист ди хауптштат дэр монголай", "Улаанбаатар бол Монголын нийслэл."],
      ["Sie dolmetscht auf Konferenzen Deutsch und Mongolisch.", "зи дольмэчт ауф конфэрэнцэн дойч унт монгоолиш", "Тэр хурал дээр герман, монгол хэлээр аман орчуулга хийдэг."],
    ],
    [
      ["Correct word order:", "Зөв үгийн дараалал:", ["Heute ich arbeite.", "Heute arbeite ich.", "Heute ich arbeiten.", "Arbeite heute ich."], 1],
      ["A Mongolian ger in German is usually called…", "Монгол гэрийг германаар ихэвчлэн … гэдэг", ["das Zelt", "die Jurte", "das Haus", "die Hütte"], 1],
      ["„dolmetschen“ means…", "„dolmetschen“ гэдэг нь…", ["to write", "to interpret orally", "to type", "to correct"], 1],
      ["„das Kabinett“ in German politics is…", "Германы улс төрд „das Kabinett“ бол…", ["a doctor's office", "the cabinet of ministers", "a cupboard only", "a classroom"], 1],
    ],
  ),
  L(
    "gc1-pruefung-schreiben",
    ["The Goethe C1 exam: overview and writing", "Goethe C1 шалгалт: тойм ба бичих хэсэг"],
    ["What the four parts look like and how to write both C1 texts.", "Дөрвөн хэсэг ямар байдаг, C1-ийн хоёр бичвэрийг хэрхэн бичих."],
    30,
    [
      T(
        "The four modules",
        "Дөрвөн модуль",
        "The Goethe-Zertifikat C1 has four modules that can be taken together or separately: Lesen (reading), Hören (listening), Schreiben (writing) and Sprechen (speaking). You need at least 60 percent in each module to pass. Check the current format, timing and fees on goethe.de before you register — exam formats are revised from time to time. In Ulaanbaatar, the Goethe-Institut / Goethe-Zentrum offers courses and exams.\n\nOther C1 certificates: TestDaF (levels TDN 3–5, for universities), DSH (set by each university), telc C1 Hochschule. Universities usually accept Goethe C1 or C2, TestDaF 4×4 or DSH-2.",
        "Goethe-Zertifikat C1 нь хамт эсвэл тусад нь өгч болох дөрвөн модультай: Lesen (унших), Hören (сонсох), Schreiben (бичих), Sprechen (ярих). Тэнцэхийн тулд модуль бүрт дор хаяж 60 хувь авах ёстой. Бүртгүүлэхээсээ өмнө одоогийн хэлбэр, хугацаа, төлбөрийг goethe.de-ээс шалга — шалгалтын хэлбэр үе үе шинэчлэгддэг. Улаанбаатарт Гёте институт / Гёте төв сургалт, шалгалт зохион байгуулдаг.\n\nБусад C1 гэрчилгээ: TestDaF (TDN 3–5 түвшин, их сургуульд), DSH (их сургууль бүр өөрөө тогтоодог), telc C1 Hochschule. Их сургуулиуд ихэвчлэн Goethe C1 эсвэл C2, TestDaF 4×4 эсвэл DSH-2-ийг хүлээн зөвшөөрдөг.",
      ),
      T(
        "Writing: two tasks",
        "Бичих: хоёр даалгавар",
        "The writing module usually has two tasks:\n1. An argumentative text (around 230 words) on a social topic, often responding to statements or a graph. Use the structure from module 6: introduction, weighed arguments, conclusion with your opinion.\n2. A formal text (around 120 words), for example an e-mail or a forum post in which you ask for information, complain or make a suggestion. Use correct salutations, Konjunktiv II for politeness and a clear request.\n\nChecklist before handing in:\n• Did I answer every point of the task?\n• Is the register right (formal / semi-formal)?\n• Did I use varied connectors (zudem, folglich, dennoch, wohingegen)?\n• Did I check verb position, articles and endings?\n• Did I write roughly the required number of words?",
        "Бичих модуль ихэвчлэн хоёр даалгавартай:\n1. Нийгмийн сэдвээр үндэслэлтэй бичвэр (230 орчим үг), ихэвчлэн мэдэгдэл эсвэл графикт хариулна. 6-р бүлгийн бүтцийг ашигла: оршил, жинлэсэн үндэслэл, санал бодолтой төгсгөл.\n2. Албан бичвэр (120 орчим үг), жишээ нь мэдээлэл хүсэх, гомдол гаргах, санал оруулах имэйл эсвэл форумын бичлэг. Зөв мэндчилгээ, эелдэг байдлын Konjunktiv II, тодорхой хүсэлт хэрэглэ.\n\nӨгөхөөсөө өмнө шалгах жагсаалт:\n• Даалгаврын бүх асуултад хариулсан уу?\n• Хэв маяг зөв үү (албан / хагас албан)?\n• Олон янзын холбоос хэрэглэсэн үү (zudem, folglich, dennoch, wohingegen)?\n• Үйл үгийн байр, тэмдэглэл, нөхцөлөө шалгасан уу?\n• Шаардлагатай үгийн тоонд ойролцоо бичсэн үү?",
      ),
      N("Practise with the free model tests (Modellsatz / Übungssatz) on the Goethe-Institut website, under real time limits.", "Гёте институтын вэбсайт дээрх үнэгүй жишиг шалгалтаар (Modellsatz / Übungssatz) жинхэнэ хугацааны хязгаартайгаар дасгал хий."),
    ],
    [
      ["das Zertifikat", "дас цэртификаат", "certificate", "гэрчилгээ"],
      ["bestehen", "бэштээн", "to pass (an exam)", "тэнцэх"],
      ["die Aufgabenstellung", "ди ауфгаабэнштэллунг", "task instructions", "даалгаврын заавар"],
      ["der Modellsatz", "дэр модэльзац", "model test", "жишиг шалгалт"],
      ["sich anmelden", "зих анмэльдэн", "to register", "бүртгүүлэх"],
      ["die Wortanzahl", "ди вортанцааль", "word count", "үгийн тоо"],
    ],
    [
      ["Ich habe mich für die C1-Prüfung angemeldet.", "их хаабэ мих фүр ди цээ-айнс-прүүфунг ангэмэльдэт", "Би C1 шалгалтад бүртгүүлсэн."],
      ["Man muss in jedem Modul mindestens 60 Prozent erreichen.", "ман мус ин йээдэм модуул миндэстэнс зэхцих процэнт эррайхэн", "Модуль бүрт хамгийн багадаа 60 хувь авах ёстой."],
      ["Lesen Sie die Aufgabenstellung genau.", "лээзэн зи ди ауфгаабэнштэллунг гэнау", "Даалгаврын зааврыг анхааралтай уншина уу."],
      ["Sie hat die Prüfung mit „gut“ bestanden.", "зи хат ди прүүфунг мит гуут бэштандэн", "Тэр шалгалтыг „сайн“ дүнтэй өгсөн."],
    ],
    [
      ["The Goethe C1 exam has how many modules?", "Goethe C1 шалгалт хэдэн модультай вэ?", ["two", "three", "four", "six"], 2],
      ["Minimum score per module to pass:", "Модуль бүрт тэнцэх доод оноо:", ["40%", "50%", "60%", "80%"], 2],
      ["„bestehen“ in an exam context means…", "Шалгалтын нөхцөлд „bestehen“ гэдэг нь…", ["to fail", "to pass", "to register", "to cheat"], 1],
      ["The second writing task is usually…", "Бичгийн хоёр дахь даалгавар ихэвчлэн…", ["a poem", "a formal e-mail or forum post", "a novel chapter", "a translation"], 1],
    ],
  ),
  L(
    "gc1-pruefung-sprechen",
    ["Speaking at C1: presentation and discussion", "C1 ярих: илтгэл ба хэлэлцүүлэг"],
    ["How to prepare, speak fluently and recover from mistakes.", "Хэрхэн бэлтгэх, чөлөөтэй ярих, алдаанаас сэргэх."],
    25,
    [
      T(
        "The speaking test",
        "Ярианы шалгалт",
        "The speaking module usually has two parts:\n1. A short presentation (Vortrag) on a topic you choose from two, after a short preparation time. Structure it: introduction, two or three points with examples (Germany and Mongolia make a good comparison), conclusion.\n2. A discussion with your partner in which you must exchange arguments and reach a joint decision.\n\nThe examiners assess: task fulfilment, coherence (Kohärenz), range of vocabulary, grammatical accuracy and pronunciation. Fluency matters more than perfection.",
        "Ярих модуль ихэвчлэн хоёр хэсэгтэй:\n1. Богино бэлтгэлийн дараа хоёр сэдвээс сонгож тавих богино илтгэл (Vortrag). Бүтэцлэ: оршил, жишээтэй хоёр гурван санаа (Герман, Монголыг харьцуулах нь сайн), төгсгөл.\n2. Хамтрагчтайгаа үндэслэл солилцож, хамтдаа шийдвэрт хүрэх ёстой хэлэлцүүлэг.\n\nШалгагчид үнэлэх нь: даалгаврын биелэлт, уялдаа холбоо (Kohärenz), үгсийн сангийн хүрээ, хэл зүйн нарийвчлал, дуудлага. Төгс байхаас чөлөөтэй ярих нь илүү чухал.",
      ),
      T(
        "Strategies for fluency",
        "Чөлөөтэй ярих арга",
        "• Gaining time naturally: Das ist eine gute Frage. / Wie soll ich sagen … / Lassen Sie mich kurz nachdenken.\n• Paraphrasing a missing word: Ich weiß das genaue Wort nicht, aber es ist so etwas wie … / Das Ding, mit dem man …\n• Self-correction: …, ich meine … / Besser gesagt: … / Oder anders ausgedrückt: …\n• Involving your partner: Was meinen Sie dazu? / Sehen Sie das ähnlich? / Da möchte ich direkt an Ihren Punkt anknüpfen.\n• Ending: Wollen wir uns also auf … einigen?\n\nRecord yourself speaking for three minutes on a topic every day, listen back and note one thing to improve.",
        "• Байгалийн жамаар хугацаа авах: Das ist eine gute Frage. / Wie soll ich sagen … (Яаж хэлэх вэ дээ …) / Lassen Sie mich kurz nachdenken.\n• Мэдэхгүй үгийг тайлбарлах: Ich weiß das genaue Wort nicht, aber es ist so etwas wie … (Яг үгийг нь мэдэхгүй ч … гэх мэт зүйл) / Das Ding, mit dem man … (… -ыг хийдэг тэр юм)\n• Өөрийгөө засах: …, ich meine … / Besser gesagt: … (Илүү зөв хэлбэл: …) / Oder anders ausgedrückt: …\n• Хамтрагчаа оролцуулах: Was meinen Sie dazu? / Sehen Sie das ähnlich? / Da möchte ich direkt an Ihren Punkt anknüpfen. (Таны санаанд шууд залгамжлуулъя.)\n• Дуусгах: Wollen wir uns also auf … einigen? (Тэгэхээр … дээр тохиролцох уу?)\n\nӨдөр бүр нэг сэдвээр гурван минут ярьж бичлэг хийгээд, буцааж сонсож, сайжруулах нэг зүйлийг тэмдэглэ.",
      ),
      N("Examiners like personal examples. „In der Mongolei ist das anders: …“ turns a general topic into a lively answer.", "Шалгагчид хувийн жишээнд дуртай. „In der Mongolei ist das anders: …“ (Монголд энэ өөр: …) гэх нь ерөнхий сэдвийг амьд хариулт болгоно."),
    ],
    [
      ["die Kohärenz", "ди коэрэнц", "coherence", "уялдаа холбоо"],
      ["umschreiben", "умшрайбэн", "to paraphrase", "тойруулан тайлбарлах"],
      ["anknüpfen an", "анкнүпфэн ан", "to link to, follow on from", "залгамжлуулах"],
      ["die Aussprache", "ди аусшпраахэ", "pronunciation", "дуудлага"],
      ["flüssig", "флүссих", "fluent", "чөлөөтэй, урсгалтай"],
      ["nachdenken", "наахдэнкэн", "to think about", "бодох, эргэцүүлэх"],
    ],
    [
      ["Ich weiß das genaue Wort nicht, aber es ist so etwas wie ein Zelt.", "их вайс дас гэнауэ ворт нихт аабэр эс ист зоо этвас вии айн цэльт", "Яг үгийг нь мэдэхгүй ч майхан шиг юм."],
      ["Da möchte ich direkt an Ihren Punkt anknüpfen.", "да мёхтэ их дирэкт ан иирэн пункт анкнүпфэн", "Энд би таны санаанд шууд залгамжлуулмаар байна."],
      ["In der Mongolei ist das ganz anders.", "ин дэр монголай ист дас ганц андэрс", "Монголд энэ огт өөр."],
      ["Sie spricht flüssig und sicher.", "зи шприхт флүссих унт зихэр", "Тэр чөлөөтэй, итгэлтэй ярьдаг."],
    ],
    [
      ["If you don't know a word, you should…", "Үг мэдэхгүй бол та…", ["stop speaking", "paraphrase it", "switch to English", "say nothing"], 1],
      ["„Besser gesagt …“ is used for…", "„Besser gesagt …“-ийг … хэрэглэдэг", ["self-correction", "greeting", "ending", "disagreeing"], 0],
      ["„Sehen Sie das ähnlich?“ asks your partner…", "„Sehen Sie das ähnlich?“ хамтрагчаасаа … асууж байна", ["if they agree / see it similarly", "to look at a picture", "to leave", "to repeat"], 0],
      ["Examiners value most…", "Шалгагчид хамгийн их … үнэлдэг", ["perfect grammar only", "fluency and coherence", "speed only", "memorised texts"], 1],
    ],
  ),
  L(
    "gc1-grammatik-wiederholung",
    ["C1 grammar review", "C1 хэл зүйн давтлага"],
    ["A compact review of the structures of the whole course.", "Бүх сургалтын бүтцийн товч давтлага."],
    30,
    [
      T(
        "Key structures",
        "Гол бүтэц",
        "• Nominalstil: wegen / trotz / bei / nach / vor + noun ↔ weil / obwohl / wenn / nachdem / bevor + clause.\n• Funktionsverbgefüge: eine Entscheidung treffen, in Kraft treten, zur Verfügung stellen, in Frage kommen.\n• Subjective modal verbs: muss (sure), dürfte (probable), kann/könnte (possible), soll (it is said), will (claims).\n• Passive alternatives: sich lassen, -bar, sein + zu, bekommen-Passiv.\n• Extended participles: die von Experten geforderte Reform; die zu lösenden Probleme.\n• Konjunktiv I in reports: Er sagte, er sei krank / er habe keine Zeit.\n• Konjunktiv II for politeness and unreal past: Hätten Sie Zeit? Ich hätte es gewusst, wenn …\n• Connectors: zumal, es sei denn, geschweige denn, wohingegen, insofern … als, folglich, dennoch.",
        "• Nominalstil: wegen / trotz / bei / nach / vor + нэр ↔ weil / obwohl / wenn / nachdem / bevor + өгүүлбэр.\n• Funktionsverbgefüge: eine Entscheidung treffen, in Kraft treten, zur Verfügung stellen, in Frage kommen.\n• Субъектив модаль үйл үг: muss (итгэлтэй), dürfte (магадлалтай), kann/könnte (боломжтой), soll (гэж ярьдаг), will (өөрөө мэдэгддэг).\n• Үйлдэгдэх хэвийн хувилбар: sich lassen, -bar, sein + zu, bekommen-Passiv.\n• Өргөтгөсөн причастие: die von Experten geforderte Reform; die zu lösenden Probleme.\n• Тайлан дахь Konjunktiv I: Er sagte, er sei krank / er habe keine Zeit.\n• Эелдэг ба бодит бус өнгөрсөн Konjunktiv II: Hätten Sie Zeit? Ich hätte es gewusst, wenn …\n• Холбоос: zumal, es sei denn, geschweige denn, wohingegen, insofern … als, folglich, dennoch.",
      ),
      T(
        "Practice: transform the sentences",
        "Дасгал: өгүүлбэрийг хувирга",
        "Try these before reading the answers below.\n1. Weil es stark regnete, wurde das Konzert abgesagt. (→ Nominalstil)\n2. Man kann das Problem nicht lösen. (→ sich lassen)\n3. Die Leute sagen, dass er Millionär ist. (→ sollen)\n4. Die Brücke, die im letzten Jahr gebaut wurde, ist schon kaputt. (→ participle)\n5. Wir fahren, wenn es nicht schneit. (→ es sei denn)\n\nAnswers:\n1. Wegen des starken Regens wurde das Konzert abgesagt.\n2. Das Problem lässt sich nicht lösen.\n3. Er soll Millionär sein.\n4. Die im letzten Jahr gebaute Brücke ist schon kaputt.\n5. Wir fahren, es sei denn, es schneit.",
        "Доорх хариултыг уншихаасаа өмнө оролдоод үз.\n1. Weil es stark regnete, wurde das Konzert abgesagt. (→ Nominalstil)\n2. Man kann das Problem nicht lösen. (→ sich lassen)\n3. Die Leute sagen, dass er Millionär ist. (→ sollen)\n4. Die Brücke, die im letzten Jahr gebaut wurde, ist schon kaputt. (→ причастие)\n5. Wir fahren, wenn es nicht schneit. (→ es sei denn)\n\nХариулт:\n1. Wegen des starken Regens wurde das Konzert abgesagt. (Хүчтэй борооны улмаас тоглолт цуцлагдсан.)\n2. Das Problem lässt sich nicht lösen. (Асуудлыг шийдэх боломжгүй.)\n3. Er soll Millionär sein. (Тэр саятан гэнэ.)\n4. Die im letzten Jahr gebaute Brücke ist schon kaputt. (Өнгөрсөн жил барьсан гүүр аль хэдийн эвдэрсэн.)\n5. Wir fahren, es sei denn, es schneit. (Цас орохгүй л бол бид явна.)",
      ),
      N("If one structure still feels uncertain, go back to its lesson before the final test: modules 1 and 2 hold most of the grammar.", "Аль нэг бүтэц эргэлзээтэй хэвээр байвал төгсгөлийн шалгалтын өмнө тэр хичээл рүүгээ буц: хэл зүйн ихэнх нь 1, 2-р бүлэгт бий."),
    ],
    [
      ["die Wiederholung", "ди виидэрхоолунг", "review, repetition", "давтлага"],
      ["umformen", "умформэн", "to transform", "хувиргах"],
      ["absagen", "апзаагэн", "to cancel", "цуцлах"],
      ["die Struktur", "ди штруктуур", "structure", "бүтэц"],
      ["sicher", "зихэр", "sure, confident", "итгэлтэй"],
      ["die Lösung", "ди лёозунг", "solution, answer", "шийдэл, хариулт"],
    ],
    [
      ["Wegen des starken Regens wurde das Konzert abgesagt.", "вээгэн дэс штаркэн рээгэнс вурдэ дас концэрт апгэзаакт", "Хүчтэй борооны улмаас тоглолт цуцлагдсан."],
      ["Das Problem lässt sich nicht lösen.", "дас проблээм лэст зих нихт лёозэн", "Асуудлыг шийдэх боломжгүй."],
      ["Er soll Millionär sein.", "эр золь миллионээр зайн", "Тэр саятан гэнэ."],
      ["Die im letzten Jahr gebaute Brücke ist schon kaputt.", "ди им лэцтэн яар гэбаутэ брүкэ ист шоон капут", "Өнгөрсөн жил барьсан гүүр аль хэдийн эвдэрсэн."],
    ],
    [
      ["„Obwohl er krank war, …“ in Nominalstil:", "„Obwohl er krank war, …“ Nominalstil-ээр:", ["Trotz seiner Krankheit …", "Wegen seiner Krankheit …", "Bei seiner Krankheit …", "Nach seiner Krankheit …"], 0],
      ["„Das lässt sich machen“ =", "„Das lässt sich machen“ =", ["That can be done.", "Leave it.", "Let him do it.", "That was done."], 0],
      ["Konjunktiv I of „haben“ (er):", "„haben“-ий Konjunktiv I (er):", ["hat", "habe", "hätte", "hatte"], 1],
      ["„Sie dürfte schon da sein“ means she…", "„Sie dürfte schon da sein“ — тэр…", ["is allowed to be there", "is probably there already", "must not be there", "was there"], 1],
    ],
  ),
  L(
    "gc1-abschlusstest",
    ["C1 final test", "C1 төгсгөлийн шалгалт"],
    ["Check your C1 German across the whole course.", "Бүх сургалтын хүрээнд C1 герман хэлээ шалгах."],
    35,
    [
      T(
        "Before the test",
        "Шалгалтын өмнө",
        "This test covers registers, grammar, particles, academic and business German, politics, history, literature, idioms, varieties and translation. Read each question carefully: many answers look similar and differ in one ending or one preposition.\n\nAfter the test, go back to the lessons where you made mistakes. Congratulations on reaching C1: you can now study at a German university, work in German and follow the news, books and debates in German.",
        "Энэ шалгалт хэв маягийн түвшин, хэл зүй, сул үг, эрдэм шинжилгээ, бизнесийн герман хэл, улс төр, түүх, уран зохиол, хэвшмэл хэллэг, хэлний хувилбар, орчуулгыг хамарна. Асуулт бүрийг анхааралтай унш: олон хариулт төстэй бөгөөд нэг нөхцөл, нэг угтвараар ялгардаг.\n\nШалгалтын дараа алдаа гаргасан хичээлүүддээ эргэж ор. C1 түвшинд хүрсэнд баяр хүргэе: та одоо Германы их сургуульд суралцаж, германаар ажиллаж, мэдээ, ном, мэтгэлцээнийг германаар дагаж чадна.",
      ),
      N("Next step: the C2 course, where you will read the classics in the original, write like a journalist and master the finest shades of German.", "Дараагийн алхам: C2 сургалт. Тэнд та сонгодог зохиолыг эх хэлээр нь уншиж, сэтгүүлч шиг бичиж, герман хэлний хамгийн нарийн өнгө аясыг эзэмшинэ."),
    ],
    [
      ["die Prüfung", "ди прүүфунг", "exam", "шалгалт"],
      ["das Niveau", "дас нивоо", "level", "түвшин"],
      ["erfolgreich", "эрфольграйх", "successful", "амжилттай"],
      ["der Abschluss", "дэр апшлус", "completion, degree", "төгсөлт"],
      ["herzlichen Glückwunsch", "хэрцлихэн глүквунш", "congratulations", "баяр хүргэе"],
    ],
    [
      ["Sie hat die C1-Prüfung erfolgreich bestanden.", "зи хат ди цээ-айнс-прүүфунг эрфольграйх бэштандэн", "Тэр C1 шалгалтыг амжилттай өгсөн."],
      ["Herzlichen Glückwunsch zum Abschluss des Kurses!", "хэрцлихэн глүквунш цум апшлус дэс курзэс", "Сургалтаа төгссөнд баяр хүргэе!"],
    ],
    [
      ["„Zwecks Bearbeitung …“ belongs to which register?", "„Zwecks Bearbeitung …“ аль түвшинд хамаарах вэ?", ["youth language", "officialese", "poetry", "dialect"], 1],
      ["„Er soll krank gewesen sein.“ means…", "„Er soll krank gewesen sein.“ гэдэг нь…", ["He must be ill.", "People say he was ill.", "He wants to be ill.", "He will be ill."], 1],
      ["Choose: „eine Entscheidung …“", "Сонго: „eine Entscheidung …“", ["machen", "treffen", "stellen", "nehmen"], 1],
      ["„— Kommst du nicht? (You are coming.) — …“", "„— Kommst du nicht? (Та ирнэ.) — …“", ["Ja!", "Doch!", "Nein!", "Mal!"], 1],
      ["„Einer Studie … steigen die Mieten.“", "„Einer Studie … steigen die Mieten.“", ["zufolge", "wegen", "trotz", "laut von"], 0],
      ["Who wrote „Die Verwandlung“?", "„Die Verwandlung“-ийг хэн бичсэн бэ?", ["Goethe", "Kafka", "Brecht", "Grass"], 1],
      ["„Ich verstehe nur Bahnhof“ means…", "„Ich verstehe nur Bahnhof“ гэдэг нь…", ["I don't understand anything.", "I love trains.", "I'm going home.", "I understand everything."], 0],
      ["„der Jänner“ is Austrian for…", "„der Jänner“ бол австриар…", ["June", "January", "jacket", "journey"], 1],
      ["German Unity Day is on…", "Германы нэгдлийн өдөр…", ["9 November", "3 October", "8 May", "1 January"], 1],
      ["„Wir fahren, es sei denn, es regnet.“ means we go…", "„Wir fahren, es sei denn, es regnet.“ — бид…", ["only if it rains", "unless it rains", "because it rains", "although it rains"], 1],
      ["„die von der Regierung beschlossene Reform“ is a…", "„die von der Regierung beschlossene Reform“ бол…", ["reform the government decided on", "reform against the government", "reform that failed", "future reform"], 0],
      ["A ger in German is usually called…", "Гэрийг германаар ихэвчлэн … гэдэг", ["die Jurte", "das Zelt", "die Hütte", "der Bau"], 0],
    ],
  ),
];

export const germanC1Part5: Module[] = [
  mod(9, "redewendungen-und-varietaeten", bi("Idioms and varieties of German", "Хэвшмэл хэллэг ба герман хэлний хувилбарууд"), bi("Idioms, proverbs, youth language and anglicisms, Austrian German, Swiss German and dialects.", "Хэвшмэл хэллэг, зүйр үг, залуучуудын хэл, англи үг, Австрийн ба Швейцарийн герман хэл, аялгууд."), m9),
  mod(10, "uebersetzung-und-pruefung-c1", bi("Translation and the C1 test", "Орчуулга ба C1 шалгалт"), bi("Typical mistakes and translation, the Goethe C1 exam, writing and speaking, grammar review and the final test.", "Түгээмэл алдаа ба орчуулга, Goethe C1 шалгалт, бичих, ярих, хэл зүйн давтлага, төгсгөлийн шалгалт."), m10),
];
