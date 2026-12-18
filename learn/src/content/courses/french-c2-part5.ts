import type { Module } from "../types";
import { FL, mod, N, T } from "./french-common";

/* French — Mastery C2, modules 9–10 (media and arts; review and assessment). For Mongolian speakers. To be checked by a French teacher. */

const m9 = [
  FL(
    "fc2-film-criticism",
    ["Film criticism", "Киноны шүүмж"],
    ["From the Nouvelle Vague to today: writing and discussing cinema like a critic.", "Шинэ давалгаанаас өнөөг хүртэл: шүүмжлэгч шиг кино бичих, ярилцах."],
    16,
    [
      T(
        "La critique de cinéma",
        "Киноны шүүмж",
        "France invented cinema (the Lumière brothers, 1895) and the idea of the director as « auteur ». In the 1950s, critics of the Cahiers du cinéma (Truffaut, Godard) launched la Nouvelle Vague: shooting in the street, light cameras, free editing, personal stories (Les Quatre Cents Coups, 1959; À bout de souffle, 1960).\nVocabulary of criticism:\n• le réalisateur / la réalisatrice, le scénario, le montage (editing), le plan-séquence (long take), le gros plan (close-up), le hors-champ (off-screen), la bande originale, la photographie (cinematography), l'interprétation (acting).\n• Judgments with nuance: Le film pèche par sa longueur (suffers from). / On saluera la justesse de l'interprétation. / La mise en scène, d'une sobriété exemplaire, sert le propos. / Un premier film prometteur, malgré quelques maladresses. / Le scénario s'essouffle dans la dernière partie (runs out of steam).\nFrench cinema is supported by a unique system: a tax on cinema tickets funds new films (CNC). Every May, Cannes hosts the world's most famous film festival (la Palme d'or).",
        "Франц кино урлагийг (ах дүү Люмьер, 1895) болон найруулагчийг « зохиогч » гэх санааг бүтээсэн. 1950-иад онд Cahiers du cinéma сэтгүүлийн шүүмжлэгчид (Трюффо, Годар) Шинэ давалгааг (la Nouvelle Vague) эхлүүлсэн: гудамжинд зураг авах, хөнгөн камер, чөлөөт эвлүүлэг, хувийн түүх («Дөрвөн зуун цохилт», 1959; «Амьсгаа хураахуй», 1960).\нШүүмжийн үгсийн сан:\n• le réalisateur / la réalisatrice (найруулагч), le scénario (зохиол), le montage (эвлүүлэг), le plan-séquence (урт таслалгүй зураглал), le gros plan (ойрын зураглал), le hors-champ (кадраас гадуур), la bande originale (киноны хөгжим), la photographie (зураглаач), l'interprétation (жүжиглэлт).\n• Нарийн үнэлгээ: Le film pèche par sa longueur. (Кино уртаасаа болж сул.) / On saluera la justesse de l'interprétation. (Жүжиглэлтийн оновчтой байдлыг сайшаах хэрэгтэй.) / La mise en scène, d'une sobriété exemplaire, sert le propos. (Үлгэр жишээ даруу найруулга санааг дэмждэг.) / Un premier film prometteur, malgré quelques maladresses. (Хэдэн болхи тал байгаа ч ирээдүйтэй анхны кино.) / Le scénario s'essouffle dans la dernière partie. (Зохиол сүүлийн хэсэгт амьсгаадаж сулардаг.)\нФранцын кино өвөрмөц тогтолцоогоор дэмжигддэг: кино тасалбарын татвар шинэ киног санхүүжүүлдэг (CNC). Жил бүрийн 5-р сард Канн дэлхийн хамгийн алдартай кино наадмыг (la Palme d'or — Алтан далдуу) зохион байгуулдаг.",
      ),
    ],
    [
      ["le réalisateur", "лө рэализатөр", "film director", "найруулагч"],
      ["le montage", "лө монтаж", "editing", "эвлүүлэг"],
      ["le plan-séquence", "лө план-сэканс", "long take", "урт таслалгүй зураглал"],
      ["pécher par", "пэшэ пар", "to suffer from (a flaw)", "… -аасаа болж сул байх"],
      ["s'essouffler", "сэсуфлэ", "to run out of steam", "амьсгаадах, сулрах"],
      ["prometteur / prometteuse", "прометөр / прометөз", "promising", "ирээдүйтэй"],
    ],
    [
      ["Le film pèche par sa longueur.", "лө филм пэш пар са лонгөр", "The film suffers from its length.", "Кино уртаасаа болж сул."],
      ["On saluera la justesse de l'interprétation.", "он салюра ла жюстэс дө лэнтэрпрэтасьон", "One must praise the accuracy of the acting.", "Жүжиглэлтийн оновчтой байдлыг сайшаах хэрэгтэй."],
      ["Le scénario s'essouffle dans la dernière partie.", "лө сэнарьо сэсуфль дан ла дэрньер парти", "The script runs out of steam in the last part.", "Зохиол сүүлийн хэсэгт сулардаг."],
    ],
    [
      ["The Nouvelle Vague was launched by critics of…", "Шинэ давалгааг… -ийн шүүмжлэгчид эхлүүлсэн", ["the Cahiers du cinéma", "Le Canard enchaîné", "the Académie française"], 0],
      ["“le montage” is…", "“le montage” бол…", [["editing", "эвлүүлэг"], ["the mountain scenery", "уулын байгаль"], ["the poster", "зурагт хуудас"]], 0],
      ["“Le scénario s'essouffle” means the script…", "“Le scénario s'essouffle” гэдэг нь зохиол…", [["runs out of steam", "сулардаг"], ["is breathtaking", "амьсгал хураам"], ["is too short", "хэт богино"]], 0],
    ],
  ),
  FL(
    "fc2-chanson-francaise",
    ["La chanson française", "Францын дуу"],
    ["From Piaf and Brel to rap: songs as poetry and social commentary.", "Пиаф, Брелээс рэп хүртэл: яруу найраг ба нийгмийн тайлбар болох дуу."],
    16,
    [
      T(
        "La chanson à texte",
        "Үгэнд төвлөрсөн дуу",
        "In France, songs are judged above all by their lyrics: « la chanson à texte ».\n• Édith Piaf (1915–1963): « La Vie en rose », « Non, je ne regrette rien » — the voice of postwar Paris.\n• Georges Brassens (1921–1981): guitar, irony, anarchism, sophisticated language; he set poems by Villon and Hugo to music.\n• Jacques Brel (Belgian, 1929–1978): theatrical intensity: « Ne me quitte pas ».\n• Serge Gainsbourg: wordplay, provocation.\n• Barbara, Léo Ferré, Charles Aznavour, then Renaud (argot), Alain Souchon, and today Stromae (Belgian), Angèle, Christine and the Queens.\n• Le rap français is the second biggest rap market in the world (IAM, MC Solaar, NTM, then Orelsan, PNL, Aya Nakamura's urban pop). Its language mixes verlan, Arabic, Wolof and English: a C2 listening challenge.\nThe radio quota law (1994) requires French radio stations to play at least 35–40% French-language songs (with variations).",
        "Францад дууг юуны түрүүнд үгээр нь дүгнэдэг: « la chanson à texte ».\n• Эдит Пиаф (1915–1963): « La Vie en rose », « Non, je ne regrette rien » — дайны дараах Парисын дуу хоолой.\n• Жорж Брассенс (1921–1981): гитар, егөөдөл, анархизм, нарийн хэл; тэр Вийон, Югогийн шүлгийг аялгуунд оруулсан.\n• Жак Брель (бельги, 1929–1978): театрын эрч хүч: « Ne me quitte pas » (Намайг бүү орхи).\n• Серж Генсбур: үгийн тоглоом, өдөөн хатгалга.\n• Барбара, Лео Ферре, Шарль Азнавур, дараа нь Рено (хар яриа), Ален Сушон, өнөөдөр Стромаэ (бельги), Анжель, Christine and the Queens.\n• Францын рэп дэлхийн хоёр дахь том рэпийн зах зээл (IAM, MC Solaar, NTM, дараа нь Орельсан, PNL, Ая Накамурагийн хотын поп). Хэл нь верлан, араб, волоф, англи хэлийг хольдог: C2 сонсголын сорилт.\нРадиогийн квотын хууль (1994) Францын радио станцуудаас дор хаяж 35–40% франц хэлний дуу тоглуулахыг шаарддаг (хувилбартай).",
      ),
      N(
        "Song lyrics of these artists are protected by copyright, so we don't reproduce them here. Listen to them on a streaming service with the lyrics displayed, and note the idioms and slang you recognise.",
        "Эдгээр уран бүтээлчдийн дууны үг зохиогчийн эрхээр хамгаалагдсан тул энд хуулбарлахгүй. Дууны үгтэйгээр стриминг үйлчилгээнд сонсож, таньсан хэлц, хар ярианыхаа тэмдэглэл хөтлөөрэй.",
      ),
    ],
    [
      ["la chanson à texte", "ла шансон а тэкст", "lyric-focused song", "үгэнд төвлөрсөн дуу"],
      ["les paroles (f)", "лэ пароль", "lyrics", "дууны үг"],
      ["le refrain", "лө рөфрэн", "chorus", "дахилт"],
      ["le couplet", "лө куплэ", "verse", "бадаг"],
      ["l'auteur-compositeur-interprète", "лотөр-композитөр-энтэрпрэт", "singer-songwriter", "дуучин-зохиолч"],
      ["mettre en musique", "мэтр ан мюзик", "to set to music", "аялгуунд оруулах"],
    ],
    [
      ["Brassens a mis en musique des poèmes de Victor Hugo.", "брасэнс а ми ан мюзик дэ поэм дө виктор юго", "Brassens set poems by Victor Hugo to music.", "Брассенс Виктор Югогийн шүлгийг аялгуунд оруулсан."],
      ["En France, on juge une chanson d'abord sur ses paroles.", "ан франс, он жюж үн шансон дабор сюр сэ пароль", "In France, a song is judged first on its lyrics.", "Францад дууг юуны түрүүнд үгээр нь дүгнэдэг."],
      ["Le rap français mélange verlan, arabe et anglais.", "лө рап франсэ мэланж вэрлан, араб э англэ", "French rap mixes verlan, Arabic and English.", "Францын рэп верлан, араб, англи хэлийг хольдог."],
    ],
    [
      ["“La chanson à texte” puts the emphasis on…", "“La chanson à texte” … -д ач холбогдол өгдөг", [["the lyrics", "дууны үг"], ["the dance", "бүжиг"], ["the video", "видео"]], 0],
      ["Which singer was Belgian?", "Аль дуучин бельги байсан бэ?", ["Jacques Brel", "Édith Piaf", "Georges Brassens"], 0],
      ["The 1994 quota law requires French radios to…", "1994 оны квотын хууль Францын радиог… шаарддаг", [["play a minimum share of French-language songs", "франц хэлний дууны доод хувийг тоглуулахыг"], ["play only classical music", "зөвхөн сонгодог хөгжим тоглуулахыг"], ["ban rap", "рэпийг хориглохыг"]], 0],
    ],
  ),
  FL(
    "fc2-bande-dessinee",
    ["La bande dessinée", "Комикс (bande dessinée)"],
    ["The « ninth art »: from Tintin and Astérix to the graphic novel.", "« Ес дэх урлаг »: Тентен, Астериксээс график роман хүртэл."],
    14,
    [
      T(
        "Le neuvième art",
        "Ес дэх урлаг",
        "In France and Belgium, comics (la BD) are called « le neuvième art » and read by all ages. The Angoulême festival (every January) is the most important in Europe.\n• Classics: Les Aventures de Tintin (Hergé, Belgian, from 1929), Astérix (Goscinny and Uderzo, from 1959) — full of puns and Latin jokes, Lucky Luke, Gaston Lagaffe, Les Schtroumpfs (the Smurfs).\n• Adult and graphic novels (le roman graphique): Persepolis (Marjane Satrapi), L'Arabe du futur (Riad Sattouf), Blacksad, works by Moebius and Enki Bilal.\n• Vocabulary: la planche (page), la case / la vignette (panel), la bulle / le phylactère (speech balloon), l'onomatopée (« Boum ! », « Aïe ! »), le scénariste, le dessinateur, le coloriste, un album (a hardback volume).\nBD is an excellent tool for C2 learners: real spoken French, slang, humour and wordplay, supported by images. Mongolian manga-style comics are also growing in Ulaanbaatar.",
        "Франц, Бельгид комиксыг (la BD) « le neuvième art » (ес дэх урлаг) гэж нэрлэдэг бөгөөд бүх насныхан уншдаг. Ангулемийн наадам (жил бүрийн 1-р сард) Европт хамгийн чухал нь.\n• Сонгодог: «Тентений адал явдал» (Эржэ, бельги, 1929 оноос), «Астерикс» (Госинни, Удерзо, 1959 оноос) — үгийн тоглоом, латин хошигнолоор дүүрэн, Лаки Люк, Гастон Лагафф, «Смурфууд».\n• Насанд хүрэгчдийн болон график роман (le roman graphique): «Персеполис» (Маржан Сатрапи), «Ирээдүйн араб» (Рияд Саттуф), Blacksad, Мёбиус, Энки Билалын бүтээлүүд.\n• Үгсийн сан: la planche (хуудас), la case / la vignette (хүрээ), la bulle / le phylactère (ярианы бөмбөлөг), l'onomatopée (авиа дуурайх үг: « Boum ! », « Aïe ! »), le scénariste (зохиолч), le dessinateur (зураач), le coloriste (будагч), un album (хатуу хавтастай боть).\nBD бол C2 суралцагчдад маш сайн хэрэгсэл: жинхэнэ ярианы франц хэл, хар яриа, хошигнол, үгийн тоглоомыг зургаар дэмжсэн. Улаанбаатарт мангагийн хэв маягтай монгол комикс ч хөгжиж байна.",
      ),
    ],
    [
      ["la bande dessinée (BD)", "ла банд дэсинэ (бэ-дэ)", "comic, comics", "комикс"],
      ["la bulle", "ла бюль", "speech balloon", "ярианы бөмбөлөг"],
      ["la case", "ла каз", "panel", "хүрээ"],
      ["la planche", "ла планш", "comic page", "хуудас"],
      ["le dessinateur", "лө дэсинатөр", "artist (comics)", "зураач"],
      ["l'onomatopée (f)", "лономатопэ", "onomatopoeia", "авиа дуурайх үг"],
    ],
    [
      ["La BD est surnommée le neuvième art.", "ла бэ-дэ э сюрномэ лө нөвьем ар", "Comics are nicknamed the ninth art.", "Комиксыг ес дэх урлаг гэж нэрлэдэг."],
      ["Astérix est plein de jeux de mots.", "астэрикс э плэн дө жө дө мо", "Astérix is full of puns.", "Астерикс үгийн тоглоомоор дүүрэн."],
      ["Le festival d'Angoulême a lieu en janvier.", "лө фэстиваль дангулэм а льё ан жанвье", "The Angoulême festival takes place in January.", "Ангулемийн наадам 1-р сард болдог."],
    ],
    [
      ["Comics are called “le neuvième art”, which means…", "Комиксыг “le neuvième art” гэдэг нь…", [["the ninth art", "ес дэх урлаг"], ["the new art", "шинэ урлаг"], ["art for children", "хүүхдийн урлаг"]], 0],
      ["“la bulle” in a comic is…", "Комикс дахь “la bulle” бол…", [["the speech balloon", "ярианы бөмбөлөг"], ["the cover", "хавтас"], ["the hero", "баатар"]], 0],
      ["Who created Tintin?", "Тентенийг хэн бүтээсэн бэ?", ["Hergé", "Goscinny", "Satrapi"], 0],
    ],
  ),
  FL(
    "fc2-press-analysis",
    ["Analysing the French press", "Францын хэвлэлийг шинжлэх"],
    ["Newspapers, their political leanings and how to compare coverage.", "Сонинууд, тэдний улс төрийн чиг хандлага ба мэдээллийг харьцуулах арга."],
    16,
    [
      T(
        "Le paysage médiatique",
        "Хэвлэл мэдээллийн орчин",
        "Main national dailies (quotidiens nationaux) and their usual leanings:\n• Le Monde (centre-left, reference newspaper, evening edition), Le Figaro (right, the oldest, 1826), Libération (left), Les Échos (economy), La Croix (Catholic), L'Humanité (communist), L'Équipe (sport).\n• Weeklies (hebdomadaires): L'Obs, L'Express, Le Point, Marianne, Le Canard enchaîné (satire and investigation, no advertising).\n• Regional press is very strong: Ouest-France is the most-read French-language daily in the world.\n• Public broadcasting: France Télévisions, Radio France (France Inter, France Culture), France 24 and RFI (international, also in many languages), Arte (French-German).\nComparing coverage at C2: Quels faits sont mis en avant ? Quel vocabulaire est employé ? Qui est cité ? Quelle photo, quel titre ? Qu'est-ce qui est passé sous silence ?\nUseful: la ligne éditoriale, la une (front page), un éditorialiste, une enquête, le pluralisme, la désinformation, la vérification des faits (fact-checking: « Les Décodeurs » at Le Monde).",
        "Үндэсний гол өдөр тутмын сонинууд (quotidiens nationaux) ба тэдний ердийн чиг хандлага:\n• Le Monde (төвөөс зүүн, лавлагаа сонин, оройн хэвлэл), Le Figaro (баруун, хамгийн эртний, 1826), Libération (зүүн), Les Échos (эдийн засаг), La Croix (католик), L'Humanité (коммунист), L'Équipe (спорт).\n• Долоо хоног тутмын (hebdomadaires): L'Obs, L'Express, Le Point, Marianne, Le Canard enchaîné (элэглэл ба эрэн сурвалжлага, сурталчилгаагүй).\n• Бүс нутгийн хэвлэл маш хүчтэй: Ouest-France бол дэлхийн хамгийн их уншигдсан франц хэлний өдөр тутмын сонин.\n• Төрийн өргөн нэвтрүүлэг: France Télévisions, Radio France (France Inter, France Culture), France 24 ба RFI (олон улсын, олон хэлээр), Arte (франц-герман).\nC2 түвшинд мэдээллийг харьцуулах: Ямар баримтыг онцолсон бэ? Ямар үгсийн сан хэрэглэсэн бэ? Хэнийг иш татсан бэ? Ямар зураг, ямар гарчиг? Юуг дуугүй өнгөрөөсөн бэ?\нХэрэгтэй: la ligne éditoriale (редакцийн бодлого), la une (нүүр хуудас), un éditorialiste (редакцийн нийтлэлч), une enquête (эрэн сурвалжлага), le pluralisme (олон ургальч үзэл), la désinformation (ташаа мэдээлэл), la vérification des faits (баримт шалгах: Le Monde-ийн « Les Décodeurs »).",
      ),
    ],
    [
      ["le quotidien", "лө котидьен", "daily newspaper", "өдөр тутмын сонин"],
      ["l'hebdomadaire (m)", "лэбдомадэр", "weekly", "долоо хоног тутмын сэтгүүл"],
      ["la une", "ла үн", "front page", "нүүр хуудас"],
      ["la ligne éditoriale", "ла линь эдиторьяль", "editorial line", "редакцийн бодлого"],
      ["passer sous silence", "пасэ су силанс", "to pass over in silence", "дуугүй өнгөрөөх"],
      ["la désinformation", "ла дэзэнформасьон", "disinformation", "ташаа мэдээлэл"],
    ],
    [
      ["L'affaire fait la une de tous les quotidiens.", "лафэр фэ ла үн дө ту лэ котидьен", "The affair is on the front page of every daily.", "Энэ хэрэг бүх өдөр тутмын сонины нүүр хуудсанд гарчээ."],
      ["Chaque journal a sa propre ligne éditoriale.", "шак журналь а са пропр линь эдиторьяль", "Each newspaper has its own editorial line.", "Сонин бүр өөрийн редакцийн бодлоготой."],
      ["Cet article passe sous silence les chiffres du chômage.", "сэт артикль пас су силанс лэ шифр дү шомаж", "This article passes over the unemployment figures.", "Энэ нийтлэл ажилгүйдлийн тоог дуугүй өнгөрөөж байна."],
    ],
    [
      ["Which daily is generally considered right-wing?", "Аль өдөр тутмын сонинг ерөнхийдөө баруун чиглэлийнх гэж үздэг вэ?", ["Le Figaro", "Libération", "L'Humanité"], 0],
      ["“la une” is…", "“la une” бол…", [["the front page", "нүүр хуудас"], ["number one in sales", "борлуулалтаар нэгдүгээр"], ["a single article", "ганц нийтлэл"]], 0],
      ["What is special about Le Canard enchaîné?", "Le Canard enchaîné юугаараа онцлог вэ?", [["satire and investigation, no advertising", "элэглэл, эрэн сурвалжлага, сурталчилгаагүй"], ["it only covers sport", "зөвхөн спорт"], ["it is published in English", "англиар хэвлэгддэг"]], 0],
    ],
  ),
  FL(
    "fc2-moliere-and-theatre",
    ["Molière and the theatre", "Мольер ба театр"],
    ["Classical comedy and tragedy, and theatre vocabulary.", "Сонгодог инээдмийн ба эмгэнэлт жүжиг, театрын үгсийн сан."],
    16,
    [
      T(
        "Le théâtre classique",
        "Сонгодог театр",
        "French is often called « la langue de Molière ». Molière (1622–1673), actor and playwright, mocked hypocrisy, pretension and greed: Tartuffe (the religious hypocrite), L'Avare (the miser Harpagon), Le Bourgeois gentilhomme (Monsieur Jourdain, who discovers he has been speaking prose all his life without knowing it), Le Malade imaginaire, Les Précieuses ridicules. He died shortly after performing Le Malade imaginaire on stage.\nIn the 17th century, classical tragedy followed strict rules: la règle des trois unités (one action, one place, one day), la bienséance (no violence on stage), la vraisemblance (plausibility), in alexandrines. Authors: Corneille (Le Cid — heroism, duty vs love: « le dilemme cornélien ») and Racine (Phèdre — passion as fate).\nTheatre vocabulary: la pièce, l'acte, la scène, la réplique (line), la tirade (long speech), le monologue, l'aparté (aside), le dénouement (ending), le metteur en scène, la troupe, les coulisses (wings), monter une pièce. The Comédie-Française, founded in 1680, is « la maison de Molière ».",
        "Франц хэлийг ихэвчлэн « Мольерын хэл » гэдэг. Жүжигчин, жүжгийн зохиолч Мольер (1622–1673) хоёр нүүр, бардамнал, шуналыг шоолсон: «Тартюф» (шашны хоёр нүүртэн), «Харамч» (харамч Гарпагон), «Язгууртан болохыг хүссэн хөрөнгөтөн» (бүх насаараа мэдэлгүйгээр зохиол хэлбэрээр ярьж байснаа олж мэддэг Журден ноён), «Өвчтэй хэмээн бодогч», «Инээдтэй хатагтай нар». Тэр «Өвчтэй хэмээн бодогч»-ийг тайзнаа тоглосны дараахан нас барсан.\nXVII зуунд сонгодог эмгэнэлт жүжиг хатуу дүрэм баримталдаг байв: la règle des trois unités (гурван нэгдмэл байдлын дүрэм: нэг үйл явдал, нэг газар, нэг өдөр), la bienséance (тайзан дээр хүчирхийлэлгүй), la vraisemblance (үнэмшилтэй байдал), александрин шүлгээр. Зохиолчид: Корнель («Сид» — баатарлаг байдал, үүрэг ба хайр: « le dilemme cornélien » — Корнелийн хэцүү сонголт) ба Расин («Федра» — хувь заяа болсон хүсэл тачаал).\нТеатрын үгсийн сан: la pièce (жүжиг), l'acte (үзэгдэл), la scène (дэлгэц, тайз), la réplique (хариу үг), la tirade (урт яриа), le monologue, l'aparté (тусгаар хэлэх үг), le dénouement (төгсгөл), le metteur en scène (найруулагч), la troupe (жүжигчдийн хамтлаг), les coulisses (тайзны ар), monter une pièce (жүжиг тавих). 1680 онд байгуулагдсан Comédie-Française бол « Мольерын өргөө ».",
      ),
    ],
    [
      ["la pièce de théâtre", "ла пьес дө театр", "play", "жүжиг"],
      ["la réplique", "ла рэплик", "line, retort", "хариу үг"],
      ["la tirade", "ла тирад", "long speech", "урт яриа"],
      ["l'aparté (m)", "лапартэ", "aside", "тусгаар хэлэх үг"],
      ["le dénouement", "лө дэнуман", "ending, resolution", "төгсгөл"],
      ["les coulisses (f)", "лэ кулис", "wings, backstage", "тайзны ар"],
    ],
    [
      ["Monsieur Jourdain fait de la prose sans le savoir.", "мөсьё журдэн фэ дө ла проз сан лө савуар", "Monsieur Jourdain speaks prose without knowing it.", "Журден ноён мэдэлгүйгээр зохиол хэлбэрээр ярьдаг."],
      ["Le Cid illustre le dilemme cornélien entre l'amour et le devoir.", "лө сид илюстр лө дилэм корнэльен антр ламур э лө дөвуар", "Le Cid illustrates the Cornelian dilemma between love and duty.", "«Сид» хайр ба үүргийн хоорондох Корнелийн хэцүү сонголтыг харуулдаг."],
      ["La Comédie-Française est la maison de Molière.", "ла комэди-франсэз э ла мэзон дө мольер", "The Comédie-Française is the house of Molière.", "Comédie-Française бол Мольерын өргөө."],
    ],
    [
      ["“Un dilemme cornélien” is…", "“Un dilemme cornélien” бол…", [["a painful choice between love and duty", "хайр ба үүргийн хоорондох зовлонтой сонголт"], ["a comic misunderstanding", "инээдтэй үл ойлголцол"], ["a type of rhyme", "холбоцын төрөл"]], 0],
      ["The rule of the three unities requires…", "Гурван нэгдмэл байдлын дүрэм… шаарддаг", [["one action, one place, one day", "нэг үйл явдал, нэг газар, нэг өдөр"], ["three acts", "гурван үзэгдэл"], ["three actors", "гурван жүжигчин"]], 0],
      ["“l'aparté” is…", "“l'aparté” бол…", [["words spoken aside, heard only by the audience", "зөвхөн үзэгчдэд сонсогдох тусгаар үг"], ["an apartment", "орон сууц"], ["the final scene", "сүүлийн үзэгдэл"]], 0],
    ],
  ),
];

const m10 = [
  FL(
    "fc2-review-style-and-grammar",
    ["Review: style and literary grammar", "Давталт: хэв маяг ба уран зохиолын дүрэм"],
    ["Passé simple, literary subjunctive, figures of style and rhythm.", "Passé simple, уран зохиолын subjonctif, уран дүрслэл, хэмнэл."],
    16,
    [
      T(
        "L'essentiel",
        "Гол зүйл",
        "• Passé simple: il fut, il eut, il fit, il vint, il prit, il naquit, il mourut; ils parlèrent, ils finirent, ils vinrent. Narration in writing; the imparfait describes the background.\n• Imperfect / pluperfect subjunctive: qu'il fût, qu'il eût, qu'il vînt; s'il l'eût voulu, il l'eût fait = s'il l'avait voulu, il l'aurait fait. Recognise, rarely produce.\n• Figures: comparison vs metaphor; metonymy (boire un verre); litotes (je ne te hais point); euphemism; oxymoron (obscure clarté); chiasmus (manger pour vivre / vivre pour manger); anaphora; gradation; antithesis.\n• Rhythm: ternary vs binary; short sentence after a long one; nominal sentences; asyndeton.\n• Commentary: problématique → axes → quotation + analysis of effect; never paraphrase.",
        "• Passé simple: il fut, il eut, il fit, il vint, il prit, il naquit, il mourut; ils parlèrent, ils finirent, ils vinrent. Бичгийн өгүүлэмж; imparfait арын дэвсгэрийг дүрсэлнэ.\n• Imparfait / plus-que-parfait du subjonctif: qu'il fût, qu'il eût, qu'il vînt; s'il l'eût voulu, il l'eût fait = s'il l'avait voulu, il l'aurait fait. Тань, бараг бүү хэрэглэ.\n• Уран дүрслэл: харьцуулал ба зүйрлэл; метоними (boire un verre); литот (je ne te hais point); зөөлрүүлэл; оксюморон (obscure clarté); хиазм (manger pour vivre / vivre pour manger); анафора; өсөлт; антитез.\n• Хэмнэл: гурвалсан ба хоёрдмол; урт өгүүлбэрийн дараах богино өгүүлбэр; нэрэн өгүүлбэр; холбоосгүй бүтэц.\n• Тайлбар: problématique → тэнхлэг → ишлэл + нөлөөний шинжилгээ; хэзээ ч давтан бүү өгүүл.",
      ),
    ],
    [
      ["il prit", "иль при", "he took (prendre)", "тэр авав"],
      ["il mourut", "иль мурю", "he died (mourir)", "тэр нас барав"],
      ["qu'il fît", "киль фи", "that he did (faire, literary)", "тэр хийсэн гэж"],
      ["l'anaphore (f)", "ланафор", "anaphora", "анафора"],
      ["l'antithèse (f)", "лантитэз", "antithesis", "антитез"],
      ["l'euphémisme (m)", "лөфэмисм", "euphemism", "зөөлрүүлэл"],
    ],
    [
      ["Victor Hugo naquit en 1802 et mourut en 1885.", "виктор юго наки ан мийль юи сан дө э мурю ан мийль юи сан катрө-вэн-сэнк", "Victor Hugo was born in 1802 and died in 1885.", "Виктор Юго 1802 онд төрж, 1885 онд нас барсан."],
      ["Il eût fallu qu'il partît plus tôt.", "иль ү фалю киль парти плю то", "He should have left earlier.", "Тэр эртхэн явах ёстой байсан."],
      ["L'anaphore crée un effet d'insistance.", "ланафор крэ эн нэфэ дэнсистанс", "Anaphora creates an effect of insistence.", "Анафора онцлох нөлөө үүсгэдэг."],
    ],
    [
      ["Passé simple of “mourir”, 3rd person singular:", "“mourir”-ийн passé simple, 3-р бие ганц тоо:", ["il mourut", "il mourit", "il mort"], 0],
      ["“obscure clarté” is…", "“obscure clarté” бол…", ["an oxymoron", "a chiasmus", "a metonymy"], 0],
      ["“Il eût fallu qu'il partît” in modern French is…", "“Il eût fallu qu'il partît” орчин үеийн франц хэлээр…", ["Il aurait fallu qu'il parte.", "Il faut qu'il part.", "Il fallait partir lui."], 0],
    ],
  ),
  FL(
    "fc2-review-idioms-and-nuance",
    ["Review: idioms, registers and nuance", "Давталт: хэлц, хэлний түвшин, нарийн утга"],
    ["Idioms, slang, varieties of French and cultural allusions.", "Хэлц, хар яриа, франц хэлний хувилбар, соёлын сануулга."],
    16,
    [
      T(
        "Synthèse",
        "Нэгтгэл",
        "• Body idioms: avoir le bras long, coûter les yeux de la tête, casser les pieds, mettre les pieds dans le plat, avoir le cœur sur la main.\n• Animals: poser un lapin, un froid de canard, une faim de loup, revenons à nos moutons, avoir d'autres chats à fouetter.\n• Food: raconter des salades, tomber dans les pommes, avoir du pain sur la planche, les carottes sont cuites, c'est du gâteau.\n• Slang and verlan: le fric, le boulot, avoir la flemme; meuf, chelou, relou, ouf, keuf.\n• Varieties: Quebec (magasiner, le dépanneur, la fin de semaine), Belgium and Switzerland (septante, nonante; le dîner = lunch in Switzerland), Africa (le maquis, l'essencerie).\n• Allusions: son Waterloo, un Tartuffe, une madeleine de Proust, cultiver son jardin.\n• Norm vs usage: après que + indicative (norm); feminised titles (la ministre, l'autrice); double forms and epicene words in professional writing.",
        "• Биеийн хэлц: avoir le bras long, coûter les yeux de la tête, casser les pieds, mettre les pieds dans le plat, avoir le cœur sur la main.\n• Амьтан: poser un lapin, un froid de canard, une faim de loup, revenons à nos moutons, avoir d'autres chats à fouetter.\n• Хоол: raconter des salades, tomber dans les pommes, avoir du pain sur la planche, les carottes sont cuites, c'est du gâteau.\n• Хар яриа ба верлан: le fric, le boulot, avoir la flemme; meuf, chelou, relou, ouf, keuf.\n• Хувилбар: Квебек (magasiner, le dépanneur, la fin de semaine), Бельги, Швейцарь (septante, nonante; Швейцарьт le dîner = өдрийн хоол), Африк (le maquis, l'essencerie).\n• Сануулга: son Waterloo, un Tartuffe, une madeleine de Proust, cultiver son jardin.\n• Хэм хэмжээ ба хэрэглээ: après que + ердийн хэв (хэм хэмжээ); эмэгтэйлсэн цол (la ministre, l'autrice); мэргэжлийн бичигт давхар хэлбэр, хүйсгүй үг.",
      ),
    ],
    [
      ["avoir d'autres chats à fouetter", "авуар дотр ша а фуэтэ", "to have bigger fish to fry", "илүү чухал ажилтай байх"],
      ["le keuf", "лө көф", "cop (verlan of flic)", "цагдаа (верлан)"],
      ["la fin de semaine (Québec)", "ла фэн дө сөмэн", "weekend", "амралтын өдөр"],
      ["l'essencerie (Sénégal)", "лэсансри", "petrol station", "шатахуун түгээх станц"],
      ["un Tartuffe", "эн тартюф", "a hypocrite", "хоёр нүүртэн"],
      ["l'usage (m)", "люзаж", "usage", "хэрэглээ"],
    ],
    [
      ["Désolé, j'ai d'autres chats à fouetter.", "дэзолэ, жэ дотр ша а фуэтэ", "Sorry, I have bigger fish to fry.", "Уучлаарай, надад илүү чухал ажил байна."],
      ["Ce politicien est un vrai Tartuffe.", "сө политисьен э тэн врэ тартюф", "This politician is a real hypocrite.", "Энэ улс төрч жинхэнэ хоёр нүүртэн."],
      ["Ça coûte les yeux de la tête, ton truc !", "са кут лэ зьё дө ла тэт, тон трюк", "Your thing costs a fortune!", "Чиний тэр юм асар үнэтэй юм!"],
    ],
    [
      ["“keuf” is the verlan of…", "“keuf” бол… -ийн верлан", ["flic", "fou", "femme"], 0],
      ["“avoir du pain sur la planche” means…", "“avoir du pain sur la planche” гэдэг нь…", [["to have a lot of work ahead", "их ажил хүлээж байх"], ["to be a baker", "талхчин байх"], ["to be hungry", "өлсөх"]], 0],
      ["In Quebec, “la fin de semaine” is…", "Квебект “la fin de semaine” бол…", [["the weekend", "амралтын өдөр"], ["Friday afternoon only", "зөвхөн баасан гарагийн үдээс хойш"], ["the end of the month", "сарын эцэс"]], 0],
    ],
  ),
  FL(
    "fc2-listening-practice",
    ["Listening practice: a radio debate", "Сонсголын дадлага: радио мэтгэлцээн"],
    ["A fast debate on artificial intelligence and translation, with interruptions and irony.", "Хиймэл оюун ухаан ба орчуулгын тухай хурдан мэтгэлцээн, яриа таслах, егөөдлийн хамт."],
    16,
    [
      T(
        "Débat : l'IA va-t-elle tuer la traduction ?",
        "Мэтгэлцээн: Хиймэл оюун ухаан орчуулгыг устгах уу?",
        "Journaliste : Hélène Vasseur, vous êtes traductrice littéraire. L'IA, menace ou outil ?\nHélène Vasseur : Les deux, mon capitaine ! Pour un mode d'emploi, la machine fait très bien l'affaire, je ne vais pas jouer les Cassandre. Mais pour un roman…\nPaul Kessler : Pardon de vous interrompre, mais on disait la même chose des échecs, et regardez où on en est !\nHélène Vasseur : Sauf qu'un roman n'est pas une partie d'échecs. Il n'y a pas de « bon coup » unique. Traduire, c'est trancher entre mille possibilités, et assumer.\nPaul Kessler : Admettons. Mais les éditeurs, eux, regardent les coûts. Ils ne vont pas se priver d'un outil qui divise les délais par dix.\nHélène Vasseur : Alors on aura des livres corrects et sans âme. Bravo, quel progrès !\nJournaliste : On sent que le débat est loin d'être clos…",
        "Сэтгүүлч: Элен Вассёр, та уран зохиолын орчуулагч. Хиймэл оюун ухаан — аюул уу, хэрэгсэл үү?\нЭлен Вассёр: Хоёулаа, ахмад минь! Хэрэглэх зааврын хувьд машин маш сайн хийдэг, би Кассандра шиг гашуун зөгнөгч болох гэсэнгүй. Харин романы хувьд…\нПоль Кесслер: Яриаг тань тасалсанд уучлаарай, гэхдээ шатрын тухай ч яг ингэж ярьдаг байсан, одоо хаана байгааг хараарай!\нЭлен Вассёр: Гэвч роман шатрын тоглолт биш. Ганц « зөв нүүдэл » гэж байдаггүй. Орчуулах нь мянган боломжийн дундаас шийдэж, хариуцлага хүлээх явдал.\нПоль Кесслер: За яахав. Гэвч хэвлэлийн газрууд зардал хардаг. Хугацааг арав дахин богиносгодог хэрэгслээс тэд татгалзахгүй.\нЭлен Вассёр: Тэгвэл бид зөв боловч сүнсгүй номтой болно. Браво, ямар дэвшил вэ!\нСэтгүүлч: Мэтгэлцээн дуусахаас хол байгаа нь мэдрэгдэж байна…",
      ),
      N(
        "Listen for the irony: « Bravo, quel progrès ! » means the opposite. « Les deux, mon capitaine ! » is a playful set phrase; « jouer les Cassandre » is a cultural allusion (the Trojan prophetess nobody believed).",
        "Егөөдлийг сонсоорой: « Bravo, quel progrès ! » нь эсрэг утгатай. « Les deux, mon capitaine ! » бол тоглоомын тогтсон хэллэг; « jouer les Cassandre » бол соёлын сануулга (хэн ч итгэдэггүй байсан Тройн зөнч эмэгтэй).",
      ),
    ],
    [
      ["jouer les Cassandre", "жуэ лэ касандр", "to be a prophet of doom", "гашуун зөгнөгч болох"],
      ["faire l'affaire", "фэр лафэр", "to do the job", "хангалттай байх"],
      ["trancher", "траншэ", "to decide, settle", "шийдэх"],
      ["admettons", "адмэтон", "let's suppose, granted", "за яахав"],
      ["se priver de", "сө привэ дө", "to deprive oneself of", "… -аас татгалзах"],
      ["clos / close", "кло / клоз", "closed", "хаагдсан, дууссан"],
    ],
    [
      ["Pour un mode d'emploi, la machine fait très bien l'affaire.", "пур эн мод дамплуа, ла машин фэ трэ бьен лафэр", "For instructions, the machine does the job very well.", "Хэрэглэх зааврын хувьд машин маш сайн хийдэг."],
      ["Traduire, c'est trancher entre mille possibilités.", "традюир, сэ траншэ антр мийль посибилитэ", "Translating means deciding among a thousand possibilities.", "Орчуулах нь мянган боломжийн дундаас шийдэх явдал."],
      ["Le débat est loin d'être clos.", "лө дэба э луэн дэтр кло", "The debate is far from closed.", "Мэтгэлцээн дуусахаас хол байна."],
    ],
    [
      ["What is Hélène Vasseur's position?", "Элен Вассёрын байр суурь юу вэ?", [["AI is fine for technical texts but not for novels", "хиймэл оюун техникийн эхэд тохирно, романд биш"], ["AI should be banned", "хиймэл оюуныг хориглох ёстой"], ["AI translates novels perfectly", "хиймэл оюун романыг төгс орчуулдаг"]], 0],
      ["What comparison does Paul Kessler make?", "Поль Кесслер ямар харьцуулалт хийсэн бэ?", ["with chess", "with cooking", "with football"], 0],
      ["“Bravo, quel progrès !” is…", "“Bravo, quel progrès !” бол…", [["ironic", "егөөдөл"], ["sincere praise", "чин сэтгэлийн магтаал"], ["a question", "асуулт"]], 0],
      ["What argument does Kessler use about publishers?", "Кесслер хэвлэлийн газрын талаар ямар үндэслэл хэрэглэсэн бэ?", [["they look at costs and time savings", "тэд зардал, цаг хэмнэлтийг хардаг"], ["they love human translators", "хүн орчуулагчид хайртай"], ["they don't publish novels", "роман хэвлэдэггүй"]], 0],
    ],
  ),
  FL(
    "fc2-reading-practice",
    ["Reading practice: Victor Hugo on Paris", "Уншлагын дадлага: Виктор Юго Парисын тухай"],
    ["A descriptive passage from Notre-Dame de Paris (1831) and a stylistic analysis.", "«Парисын дарь эхийн сүм» (1831)-ийн дүрслэх хэсэг ба хэв маягийн шинжилгээ."],
    18,
    [
      T(
        "Notre-Dame de Paris",
        "Парисын дарь эхийн сүм",
        "In Notre-Dame de Paris (1831), Hugo describes the cathedral as a living being. A short passage (public domain):\n\n« Le temps est aveugle, l'homme est stupide. […] Chaque face, chaque pierre du vénérable monument est une page non seulement de l'histoire du pays, mais encore de l'histoire de la science et de l'art. »\n\nHugo wrote the novel partly to defend medieval architecture, then neglected and damaged; its huge success led to the restoration of the cathedral by Viollet-le-Duc in the 19th century. In April 2019 a fire destroyed the roof and the spire; the cathedral reopened in December 2024 after five years of restoration — and Hugo's novel became a bestseller again.\n\nAnalysis: the parallelism (Le temps est aveugle, l'homme est stupide) and the metaphor of the building as a book (chaque pierre … est une page) — an idea Hugo develops in the famous chapter « Ceci tuera cela » (printing will kill architecture).",
        "«Парисын дарь эхийн сүм» (1831)-д Юго сүмийг амьд биет мэт дүрсэлдэг. Богино хэсэг (нийтийн өмч):\n\n« Цаг хугацаа сохор, хүн тэнэг. […] Хүндэт хөшөөний нүүр бүр, чулуу бүр зөвхөн улсын түүхийн төдийгүй шинжлэх ухаан, урлагийн түүхийн нэг хуудас юм. »\n\нЮго тухайн үед хайхрагдаагүй, эвдэрсэн дундад зууны архитектурыг хамгаалах зорилгоор романаа хэсэгчлэн бичсэн; түүний асар их амжилт XIX зуунд Виоле-лё-Дюкийн сүмийг сэргээн засварлахад хүргэсэн. 2019 оны 4-р сард түймэр дээвэр, шонг устгасан; сүм таван жилийн сэргээн засварлалтын дараа 2024 оны 12-р сард дахин нээгдэж — Югогийн роман дахин бестселлер болсон.\n\нШинжилгээ: зэрэгцээ бүтэц (Le temps est aveugle, l'homme est stupide) ба барилгыг ном мэт зүйрлэсэн нь (chaque pierre … est une page) — Юго энэ санааг « Ceci tuera cela » (Энэ нь тэрийг алах болно — хэвлэх урлаг архитектурыг алах болно) алдарт бүлэгт хөгжүүлдэг.",
      ),
    ],
    [
      ["aveugle", "авөгль", "blind", "сохор"],
      ["vénérable", "вэнэрабль", "venerable", "хүндэт"],
      ["la flèche", "ла флэш", "spire", "шон, оргил"],
      ["la restauration", "ла рэсторасьон", "restoration", "сэргээн засварлалт"],
      ["le parallélisme", "лө паралэлисм", "parallelism", "зэрэгцээ бүтэц"],
      ["l'incendie (m)", "лэнсанди", "fire, blaze", "түймэр"],
    ],
    [
      ["Le temps est aveugle, l'homme est stupide.", "лө тан э тавөгль, лом э стюпид", "Time is blind, man is stupid.", "Цаг хугацаа сохор, хүн тэнэг."],
      ["Chaque pierre est une page de l'histoire du pays.", "шак пьер э түн паж дө листуар дү пэи", "Each stone is a page of the country's history.", "Чулуу бүр улсын түүхийн нэг хуудас."],
      ["La cathédrale a rouvert en décembre 2024.", "ла катэдраль а рувэр ан дэсамбр дө мийль вэн-катр", "The cathedral reopened in December 2024.", "Сүм 2024 оны 12-р сард дахин нээгдсэн."],
    ],
    [
      ["What does Hugo compare each stone of the cathedral to?", "Юго сүмийн чулуу бүрийг юутай зүйрлэсэн бэ?", [["a page of history", "түүхийн нэг хуудас"], ["a soldier", "цэрэг"], ["a star", "од"]], 0],
      ["What was one effect of Hugo's novel?", "Югогийн романы нэг үр дагавар юу байсан бэ?", [["it led to the cathedral's restoration in the 19th century", "XIX зуунд сүмийг сэргээн засварлахад хүргэсэн"], ["it caused the 2019 fire", "2019 оны түймрийг үүсгэсэн"], ["it was banned", "хориглогдсон"]], 0],
      ["“Le temps est aveugle, l'homme est stupide” is built on…", "“Le temps est aveugle, l'homme est stupide” нь… дээр тулгуурласан", ["parallelism", "chiasmus", "euphemism"], 0],
    ],
  ),
  FL(
    "c2-assessment",
    ["C2 assessment", "C2 шалгалт"],
    ["Fifteen questions on the whole level. Pass with 70%.", "Түвшний бүх агуулгаар арван таван асуулт. 70%-иар тэнцэнэ."],
    30,
    [
      T(
        "Before you start",
        "Эхлэхийн өмнө",
        "This final assessment covers cultural allusions, wordplay, slang and verlan; idioms and proverbs; the passé simple, literary subjunctives and figures of style; literary texts and commentary; advanced speaking and mediation; legal, economic, scientific and diplomatic French; norm, usage and varieties of French; French thought; and the media and arts. You can retake it as many times as you like. A score of 70% or more completes the French pathway from A1 to C2.",
        "Энэ эцсийн шалгалт соёлын сануулга, үгийн тоглоом, хар яриа ба верлан; хэлц ба зүйр үг; passé simple, уран зохиолын subjonctif, уран дүрслэл; уран зохиолын эх ба тайлбар; ахисан түвшний яриа ба зуучлал; хуулийн, эдийн засгийн, шинжлэх ухааны, дипломат франц хэл; хэм хэмжээ, хэрэглээ, франц хэлний хувилбарууд; Францын сэтгэлгээ; хэвлэл мэдээлэл ба урлагийг хамарна. Хэдэн ч удаа дахин өгч болно. 70% ба түүнээс дээш оноо нь A1-ээс C2 хүртэлх франц хэлний замналыг дуусгана.",
      ),
    ],
    [],
    [],
    [
      ["“C'est son Waterloo” means…", "“C'est son Waterloo” гэдэг нь…", [["it's his/her decisive defeat", "энэ бол түүний шийдвэрлэх ялагдал"], ["it's his/her victory", "энэ бол түүний ялалт"], ["he/she lives in Belgium", "тэр Бельгид амьдардаг"]], 0],
      ["“chelou” is the verlan of…", "“chelou” бол… -ийн верлан", ["louche", "cheval", "loup"], 0],
      ["“poser un lapin à quelqu'un” means…", "“poser un lapin à quelqu'un” гэдэг нь…", [["to stand someone up", "хүлээлгээд ирэхгүй байх"], ["to give someone a gift", "бэлэг өгөх"], ["to ask a question", "асуулт асуух"]], 0],
      ["“Chat échaudé craint l'eau froide” corresponds to…", "“Chat échaudé craint l'eau froide” нь… -тэй дүйнэ", ["once bitten, twice shy", "curiosity killed the cat", "no smoke without fire"], 0],
      ["Passé simple of “faire”, 3rd person singular:", "“faire”-ийн passé simple, 3-р бие ганц тоо:", ["il fit", "il fut", "il faisa"], 0],
      ["“qu'il vînt” corresponds in modern French to…", "“qu'il vînt” орчин үеийн франц хэлэнд… -тэй дүйнэ", ["qu'il vienne", "qu'il vint", "qu'il viendra"], 0],
      ["“Va, je ne te hais point” is…", "“Va, je ne te hais point” бол…", ["a litotes", "a hyperbole", "an oxymoron"], 0],
      ["“L'Élysée a réagi” is…", "“L'Élysée a réagi” бол…", ["a metonymy", "a chiasmus", "a gradation"], 0],
      ["Who wrote “Le Corbeau et le Renard”?", "« Хэрээ ба үнэг »-ийг хэн бичсэн бэ?", ["La Fontaine", "Baudelaire", "Flaubert"], 0],
      ["“le discours indirect libre” presents a character's thoughts…", "“le discours indirect libre” дүрийн бодлыг…", [["without an introducing verb like “il pensait que”", "« il pensait que » гэх мэт оруулах үйл үггүйгээр"], ["only in dialogue", "зөвхөн харилцан ярианд"], ["in the future tense", "ирээдүй цагт"]], 0],
      ["“résilier un contrat” means…", "“résilier un contrat” гэдэг нь…", [["to terminate a contract", "гэрээ цуцлах"], ["to read a contract", "гэрээ унших"], ["to sign again", "дахин гарын үсэг зурах"]], 0],
      ["“Des discussions franches et constructives” in diplomacy usually signals…", "Дипломат харилцаанд “Des discussions franches et constructives” ихэвчлэн… -ийг илтгэдэг", [["real disagreements", "бодит санал зөрөлдөөн"], ["full agreement", "бүрэн санал нийлэл"], ["a cancelled meeting", "цуцлагдсан уулзалт"]], 0],
      ["According to the norm, which is correct?", "Хэм хэмжээний дагуу аль нь зөв вэ?", ["après qu'il est parti", "après qu'il soit parti", "après qu'il parte"], 0],
      ["“Je pense, donc je suis” is by…", "“Je pense, donc je suis” бол… -ийнх", ["Descartes", "Pascal", "Sartre"], 0],
      ["In Switzerland, “nonante” means…", "Швейцарьт “nonante” гэдэг нь…", ["90", "19", "9"], 0],
    ],
  ),
];

export const frenchC2Part5: Module[] = [
  mod(9, "media-and-arts", ["Media and the arts", "Хэвлэл мэдээлэл ба урлаг"], ["Film criticism, chanson, comics, the press and the theatre.", "Киноны шүүмж, дуу, комикс, хэвлэл, театр."], m9),
  mod(10, "c2-review-and-assessment", ["C2 review and assessment", "C2 давталт ба шалгалт"], ["Review style and idioms, practise listening and reading, then take the final C2 assessment.", "Хэв маяг, хэлцээ давтаж, сонсгол, уншлагаа дадлагажуулаад C2-ын эцсийн шалгалт өгнө."], m10),
];
