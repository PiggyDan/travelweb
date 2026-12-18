import type { Module } from "../types";
import { FL, mod, N, T } from "./french-common";

/* French — Intermediate B1, modules 9–10 (society and media; review and B1 assessment). For Mongolian speakers. To be checked by a French teacher. */

const m9 = [
  FL(
    "fb1-the-environment",
    ["The environment", "Байгаль орчин"],
    ["Climate, pollution, recycling and what we can do.", "Уур амьсгал, бохирдол, дахин боловсруулалт, бидний хийж чадах зүйл."],
    14,
    [
      T(
        "Talking about the planet",
        "Дэлхийн тухай ярих",
        "Problems: le réchauffement climatique (global warming), la pollution de l'air, la sécheresse (drought), la désertification, la fonte des glaciers, la déforestation, les déchets (waste).\nSolutions: trier ses déchets (sort your rubbish), recycler, économiser l'eau et l'énergie, prendre les transports en commun, consommer local, éviter le plastique.\nIn France, rubbish is sorted into colour-coded bins (la poubelle jaune for recycling, verre in separate containers). In Mongolia, overgrazing (le surpâturage) and the dzud (hiver extrême) are major environmental issues.",
        "Асуудлууд: le réchauffement climatique (дэлхийн дулаарал), la pollution de l'air (агаарын бохирдол), la sécheresse (ган), la désertification (цөлжилт), la fonte des glaciers (мөсөн гол хайлах), la déforestation (ой мод устгал), les déchets (хог хаягдал).\нШийдэл: trier ses déchets (хогоо ангилах), recycler (дахин боловсруулах), économiser l'eau et l'énergie (ус, эрчим хүч хэмнэх), prendre les transports en commun (нийтийн тээвэр хэрэглэх), consommer local (нутгийн бүтээгдэхүүн хэрэглэх), éviter le plastique (хуванцраас зайлсхийх).\нФранцад хогийг өнгөөр ялгасан саванд ангилдаг (la poubelle jaune — дахин боловсруулах, шилийг тусдаа саванд). Монголд бэлчээрийн доройтол (le surpâturage) ба зуд (hiver extrême) нь байгаль орчны томоохон асуудал.",
      ),
    ],
    [
      ["le réchauffement climatique", "лө рэшофман климатик", "global warming", "дэлхийн дулаарал"],
      ["la sécheresse", "ла сэшрэс", "drought", "ган"],
      ["les déchets (m)", "лэ дэшэ", "waste, rubbish", "хог хаягдал"],
      ["trier", "трие", "to sort", "ангилах"],
      ["recycler", "рөсиклэ", "to recycle", "дахин боловсруулах"],
      ["le surpâturage", "лө сюрпатюраж", "overgrazing", "бэлчээрийн доройтол"],
    ],
    [
      ["En France, on trie ses déchets dans des poubelles de couleur.", "ан франс, он три сэ дэшэ дан дэ пубэль дө кулөр", "In France people sort their rubbish into coloured bins.", "Францад хогоо өнгөт саванд ангилдаг."],
      ["La désertification menace une grande partie de la Mongolie.", "ла дэзэртификасьон мөнас үн гранд парти дө ла монголи", "Desertification threatens a large part of Mongolia.", "Цөлжилт Монголын томоохон хэсэгт заналхийлж байна."],
      ["Il faudrait prendre plus souvent les transports en commun.", "иль фодрэ прандр плю суван лэ транспор ан комэн", "We should take public transport more often.", "Нийтийн тээврээр илүү олон удаа явах хэрэгтэй."],
    ],
    [
      ["“la sécheresse” is…", "“la sécheresse” бол…", [["drought", "ган"], ["security", "аюулгүй байдал"], ["dryer", "хатаагч"]], 0],
      ["“trier ses déchets” means…", "“trier ses déchets” гэдэг нь…", [["to sort your rubbish", "хогоо ангилах"], ["to try your best", "чадах бүхнээ хийх"], ["to throw everything away", "бүгдийг хаях"]], 0],
      ["A major environmental issue in Mongolia mentioned here:", "Энд дурдсан Монголын байгаль орчны томоохон асуудал:", ["overgrazing", "rising sea levels", "tropical storms"], 0],
    ],
  ),
  FL(
    "fb1-news-and-media",
    ["News and media", "Мэдээ ба хэвлэл мэдээлэл"],
    ["The French press, radio and TV, and how to talk about the news.", "Францын хэвлэл, радио, телевиз, мэдээний тухай хэрхэн ярих."],
    14,
    [
      T(
        "Les médias en France",
        "Францын хэвлэл мэдээлэл",
        "Daily newspapers (les quotidiens): Le Monde (centre-left, reference), Le Figaro (right), Libération (left), Les Échos (economy), L'Équipe (sport), and regional papers like Ouest-France, the most read. Weeklies (les hebdomadaires): Le Point, L'Obs, Le Canard enchaîné (satire).\nRadio: France Inter, France Info (news 24/7), France Culture, RFI (Radio France Internationale, for the whole world — great for learners, with « Journal en français facile »).\nTV: TF1, France 2, Arte (Franco-German culture channel), TV5Monde (international, with learning resources).\nVocabulary: la une (front page), le titre (headline), l'article, le journaliste, l'envoyé spécial, le direct (live), les faits divers (local news stories), s'informer.",
        "Өдөр тутмын сонин (les quotidiens): Le Monde (төвөөс зүүн, лавлах сонин), Le Figaro (баруун), Libération (зүүн), Les Échos (эдийн засаг), L'Équipe (спорт), мөн хамгийн их уншигдагч Ouest-France зэрэг бүсийн сонинууд. Долоо хоног тутмынх (les hebdomadaires): Le Point, L'Obs, Le Canard enchaîné (егөөдлийн).\нРадио: France Inter, France Info (24/7 мэдээ), France Culture, RFI (Франц олон улсын радио, дэлхий даяар — суралцагчдад маш тохиромжтой, «Journal en français facile» буюу «хялбар франц хэлний мэдээ»-тэй).\нТелевиз: TF1, France 2, Arte (Франц-Германы соёлын суваг), TV5Monde (олон улсын, сургалтын материалтай).\нҮгс: la une (нүүр хуудас), le titre (гарчиг), l'article (нийтлэл), le journaliste, l'envoyé spécial (тусгай сурвалжлагч), le direct (шууд), les faits divers (орон нутгийн үйл явдал), s'informer (мэдээлэл авах).",
      ),
    ],
    [
      ["le quotidien", "лө котидьен", "daily newspaper", "өдөр тутмын сонин"],
      ["la une", "ла юн", "front page", "нүүр хуудас"],
      ["le titre", "лө титр", "headline", "гарчиг"],
      ["en direct", "ан дирэкт", "live", "шууд"],
      ["les faits divers", "лэ фэ дивэр", "local news stories", "өдөр тутмын үйл явдал"],
      ["s'informer", "сэнформэ", "to keep informed", "мэдээлэл авах"],
    ],
    [
      ["Je m'informe en écoutant RFI le matin.", "жө мэнформ ан нэкутан эрэфи лө матэн", "I keep informed by listening to RFI in the morning.", "Би өглөө RFI сонсож мэдээлэл авдаг."],
      ["Cette nouvelle a fait la une de tous les journaux.", "сэт нувэль а фэ ла юн дө ту лэ журно", "This news made the front page of all the papers.", "Энэ мэдээ бүх сонины нүүрэнд гарсан."],
      ["Le match est retransmis en direct sur France 2.", "лө матч э рөтрансми ан дирэкт сюр франс дө", "The match is broadcast live on France 2.", "Тоглолтыг France 2 шууд дамжуулж байна."],
    ],
    [
      ["Which radio station is aimed at an international audience?", "Аль радио олон улсын сонсогчдод зориулагдсан бэ?", ["RFI", "France Bleu", "Radio Nova"], 0],
      ["“faire la une” means…", "“faire la une” гэдэг нь…", [["to make the front page", "нүүр хуудсанд гарах"], ["to be number one in sport", "спортод нэгдүгээр байр"], ["to unite", "нэгдэх"]], 0],
      ["“Le Canard enchaîné” is a…", "“Le Canard enchaîné” бол…", [["satirical weekly", "егөөдлийн долоо хоног тутмын сонин"], ["sports daily", "спортын өдөр тутмын сонин"], ["TV channel", "телевизийн суваг"]], 0],
    ],
  ),
  FL(
    "fb1-technology-and-daily-life",
    ["Technology and daily life", "Технологи ба өдөр тутмын амьдрал"],
    ["Phones, apps, online shopping and artificial intelligence.", "Утас, аппликейшн, онлайн худалдаа, хиймэл оюун."],
    14,
    [
      T(
        "Le numérique",
        "Дижитал",
        "Vocabulary: le numérique (digital), un ordinateur portable (laptop), une application / une appli, télécharger (to download), se connecter, le mot de passe (password), le réseau, le wifi, la batterie est à plat (flat battery), recharger, l'intelligence artificielle (l'IA).\nOfficial French tries to avoid anglicisms: courriel instead of e-mail (very common in Quebec), mot-dièse for hashtag, but most French people say e-mail, hashtag, streaming.\nDescribe the effects: Ça nous facilite la vie. On est devenus dépendants. Ça permet de… Ça pose des problèmes de vie privée (privacy).",
        "Үгс: le numérique (дижитал), un ordinateur portable (зөөврийн компьютер), une application / une appli (апп), télécharger (татах), se connecter (холбогдох), le mot de passe (нууц үг), le réseau (сүлжээ), le wifi, la batterie est à plat (батерей дууссан), recharger (цэнэглэх), l'intelligence artificielle (l'IA — хиймэл оюун).\нАлбан ёсны франц хэл англи үгээс зайлсхийхийг оролддог: e-mail-ийн оронд courriel (Квебект маш түгээмэл), hashtag-ийн оронд mot-dièse, гэхдээ ихэнх франц хүн e-mail, hashtag, streaming гэдэг.\нҮр нөлөөг тайлбарлах: Ça nous facilite la vie. (Амьдралыг маань хөнгөвчилдөг.) On est devenus dépendants. (Бид хамааралтай болсон.) Ça permet de… (… -ийг боломжтой болгодог.) Ça pose des problèmes de vie privée. (Хувийн нууцын асуудал үүсгэдэг.)",
      ),
    ],
    [
      ["télécharger", "тэлэшаржэ", "to download", "татах"],
      ["le mot de passe", "лө мо дө пас", "password", "нууц үг"],
      ["la batterie est à plat", "ла батри э та пла", "the battery is flat", "батерей дууссан"],
      ["l'intelligence artificielle", "лэнтэлижанс артифисьель", "artificial intelligence", "хиймэл оюун"],
      ["la vie privée", "ла ви привэ", "privacy, private life", "хувийн амьдрал"],
      ["faciliter", "фасилитэ", "to make easier", "хөнгөвчлөх"],
    ],
    [
      ["J'ai oublié mon mot de passe.", "жэ ублие мон мо дө пас", "I've forgotten my password.", "Би нууц үгээ мартчихлаа."],
      ["Ma batterie est à plat, je peux recharger mon téléphone ?", "ма батри э та пла, жө пө рөшаржэ мон тэлэфон", "My battery is flat, can I charge my phone?", "Батерей маань дууссан, утсаа цэнэглэж болох уу?"],
      ["L'IA facilite la vie, mais elle pose des problèmes de vie privée.", "лиа фасилит ла ви, мэ эль поз дэ проблэм дө ви привэ", "AI makes life easier, but it raises privacy issues.", "Хиймэл оюун амьдралыг хөнгөвчилдөг ч хувийн нууцын асуудал үүсгэдэг."],
    ],
    [
      ["“télécharger” means…", "“télécharger” гэдэг нь…", [["to download", "татах"], ["to charge a phone", "утас цэнэглэх"], ["to phone", "утасдах"]], 0],
      ["The official French word for e-mail is…", "e-mail-ийн албан ёсны франц үг…", ["courriel", "mot-dièse", "numérique"], 0],
      ["“la vie privée” is…", "“la vie privée” бол…", [["privacy / private life", "хувийн амьдрал"], ["private school", "хувийн сургууль"], ["a deprived life", "гачигдалтай амьдрал"]], 0],
    ],
  ),
  FL(
    "fb1-health-and-lifestyle",
    ["Health and lifestyle", "Эрүүл мэнд ба амьдралын хэв маяг"],
    ["Sleep, food, stress and the French healthcare system.", "Нойр, хоол, стресс ба Францын эрүүл мэндийн тогтолцоо."],
    14,
    [
      T(
        "Living well",
        "Сайхан амьдрах",
        "Lifestyle: mener une vie saine (to lead a healthy life), manger équilibré (a balanced diet), faire de l'exercice, dormir suffisamment, gérer son stress, être en forme, prendre du poids / perdre du poids, arrêter de fumer.\nThe French system: la Sécurité sociale (la Sécu) reimburses much of the cost of care; most people also have a mutuelle (complementary insurance). You choose a médecin traitant (regular GP). The carte Vitale is the green health insurance card.\nGiving advice: Il est conseillé de… Il est déconseillé de… (it is not advisable to). Évitez de… Pensez à…",
        "Амьдралын хэв маяг: mener une vie saine (эрүүл амьдрах), manger équilibré (тэнцвэртэй хооллох), faire de l'exercice (дасгал хийх), dormir suffisamment (хангалттай унтах), gérer son stress (стрессээ зохицуулах), être en forme (бие галбиртай байх), prendre du poids / perdre du poids (жин нэмэх / хасах), arrêter de fumer (тамхинаас гарах).\нФранцын тогтолцоо: la Sécurité sociale (la Sécu) эмчилгээний зардлын ихэнхийг нөхөн төлдөг; ихэнх хүн мөн mutuelle (нэмэлт даатгал)-тай. Та médecin traitant (байнгын өрхийн эмч) сонгоно. Carte Vitale нь ногоон өнгийн эрүүл мэндийн даатгалын карт.\нЗөвлөгөө өгөх: Il est conseillé de… (… -ийг зөвлөж байна) Il est déconseillé de… (… -ийг зөвлөдөггүй). Évitez de… (… -аас зайлсхий) Pensez à… (… -ийг мартуузай).",
      ),
    ],
    [
      ["une vie saine", "үн ви сэн", "a healthy life", "эрүүл амьдрал"],
      ["équilibré(e)", "экилибрэ", "balanced", "тэнцвэртэй"],
      ["gérer", "жэрэ", "to manage", "зохицуулах"],
      ["la mutuelle", "ла мютюэль", "complementary health insurance", "нэмэлт эрүүл мэндийн даатгал"],
      ["le médecin traitant", "лө мэдсэн трэтан", "regular GP", "өрхийн эмч"],
      ["déconseillé(e)", "дэконсэйе", "not advisable", "зөвлөдөггүй"],
    ],
    [
      ["Pour être en forme, il faut dormir suffisamment.", "пур этр ан форм, иль фо дормир сюфизаман", "To be in good shape, you need enough sleep.", "Бие галбиртай байхын тулд хангалттай унтах хэрэгтэй."],
      ["Il est déconseillé de boire du café le soir.", "иль э дэконсэйе дө буар дү кафэ лө суар", "It's not advisable to drink coffee in the evening.", "Орой кофе уухыг зөвлөдөггүй."],
      ["N'oubliez pas votre carte Vitale chez le médecin.", "нублие па вотр карт виталь шэ лө мэдсэн", "Don't forget your carte Vitale at the doctor's.", "Эмчид очихдоо карт Виталаа бүү мартаарай."],
    ],
    [
      ["The carte Vitale is…", "Carte Vitale бол…", [["the health insurance card", "эрүүл мэндийн даатгалын карт"], ["an ID card", "иргэний үнэмлэх"], ["a gym membership", "фитнесийн карт"]], 0],
      ["“manger équilibré” means…", "“manger équilibré” гэдэг нь…", [["to eat a balanced diet", "тэнцвэртэй хооллох"], ["to eat standing up", "зогсоогоороо идэх"], ["to eat a lot", "их идэх"]], 0],
      ["“Il est déconseillé de…” means…", "“Il est déconseillé de…” гэдэг нь…", [["it is not advisable to…", "… -ийг зөвлөдөггүй"], ["it is advised to…", "… -ийг зөвлөж байна"], ["it is forbidden by law", "хуулиар хориотой"]], 0],
    ],
  ),
  FL(
    "fb1-reading-a-newspaper-article",
    ["Reading: a newspaper article", "Уншлага: сонины нийтлэл"],
    ["A short article about cashmere, herders and the climate.", "Ноолуур, малчид, уур амьсгалын тухай богино нийтлэл."],
    16,
    [
      T(
        "Le cachemire mongol face au climat",
        "Монгол ноолуур уур амьсгалын өмнө",
        "OULAN-BATOR — La Mongolie produit près d'un tiers du cachemire mondial. Mais derrière les pulls vendus à Paris ou à Milan se cache un problème : depuis trente ans, le nombre de chèvres a fortement augmenté, si bien que les pâturages s'appauvrissent. Selon des chercheurs, une grande partie des prairies du pays serait aujourd'hui dégradée.\nÀ cela s'ajoute le réchauffement climatique : les températures moyennes ont augmenté plus vite qu'ailleurs dans le monde, et les dzuds, ces hivers extrêmes où le bétail meurt de froid et de faim, sont devenus plus fréquents.\nCertaines coopératives d'éleveurs ont pourtant trouvé des solutions : elles limitent la taille des troupeaux et vendent un cachemire « durable », plus cher mais certifié. « Si les marques européennes payaient un prix juste, nous pourrions protéger la steppe », explique Batbayar, éleveur dans la province de Bayankhongor.",
        "УЛААНБААТАР — Монгол улс дэлхийн ноолуурын бараг гуравны нэгийг үйлдвэрлэдэг. Гэвч Парис, Миланд зарагддаг цамцны цаана нэг асуудал нуугдаж байна: сүүлийн гучин жилд ямааны тоо эрс нэмэгдсэн тул бэлчээр доройтож байна. Судлаачдын үзэж буйгаар өнөөдөр тус улсын бэлчээрийн дийлэнх хэсэг доройтсон бололтой.\нҮүн дээр дэлхийн дулаарал нэмэгдэнэ: дундаж температур дэлхийн бусад газраас хурдан өссөн бөгөөд мал хүйтэн, өлсгөлөнгөөр үхдэг хатуу ширүүн өвөл буюу зуд илүү олон давтагдах болсон.\нГэсэн ч зарим малчдын хоршоо шийдэл олжээ: тэд сүргийн хэмжээг хязгаарлаж, илүү үнэтэй боловч баталгаажсан «тогтвортой» ноолуур зардаг. «Европын брэндүүд шударга үнэ төлдөг байсан бол бид талаа хамгаалж чадах байсан» гэж Баянхонгор аймгийн малчин Батбаяр тайлбарлав.",
      ),
    ],
    [
      ["le cachemire", "лө кашмир", "cashmere", "ноолуур"],
      ["la chèvre", "ла шэвр", "goat", "ямаа"],
      ["le pâturage", "лө патюраж", "pasture", "бэлчээр"],
      ["le bétail", "лө бэтай", "livestock", "мал"],
      ["le troupeau", "лө трупо", "herd", "сүрэг"],
      ["durable", "дюрабль", "sustainable", "тогтвортой"],
    ],
    [
      ["Le nombre de chèvres a fortement augmenté.", "лө номбр дө шэвр а фортөман огманте", "The number of goats has risen sharply.", "Ямааны тоо эрс нэмэгдсэн."],
      ["Les dzuds sont devenus plus fréquents.", "лэ зуд сон дөвөнү плю фрэкан", "Dzuds have become more frequent.", "Зуд илүү олон давтагдах болсон."],
      ["Nous pourrions protéger la steppe.", "ну пурьон протэжэ ла стэп", "We could protect the steppe.", "Бид талаа хамгаалж чадах байсан."],
    ],
    [
      ["How much of the world's cashmere does Mongolia produce?", "Монгол дэлхийн ноолуурын хэдийг үйлдвэрлэдэг вэ?", [["nearly a third", "бараг гуравны нэг"], ["half", "тал"], ["a tenth", "аравны нэг"]], 0],
      ["Why are pastures getting poorer?", "Бэлчээр яагаад доройтож байна вэ?", [["the number of goats has increased", "ямааны тоо нэмэгдсэн"], ["there are fewer herders", "малчид цөөрсөн"], ["it rains too much", "хэт их бороо ордог"]], 0],
      ["“une grande partie… serait dégradée” — the conditional shows…", "“une grande partie… serait dégradée” — нөхцөлт хэв… -ийг харуулна", [["the information comes from a source and isn't confirmed by the journalist", "мэдээлэл эх сурвалжаас ирсэн, сэтгүүлч батлаагүй"], ["it will happen in the future", "ирээдүйд болно"], ["it is a polite request", "эелдэг хүсэлт"]], 0],
      ["What solution have some cooperatives found?", "Зарим хоршоо ямар шийдэл олсон бэ?", [["smaller herds and certified sustainable cashmere", "жижиг сүрэг, баталгаажсан тогтвортой ноолуур"], ["moving to the city", "хот руу нүүх"], ["selling only to China", "зөвхөн Хятадад зарах"]], 0],
    ],
  ),
];

const m10 = [
  FL(
    "fb1-review-tenses",
    ["Review: the tenses of B1", "Давтлага: B1-ийн цагууд"],
    ["Imparfait, passé composé, plus-que-parfait, futur, conditional — in one story.", "Imparfait, passé composé, plus-que-parfait, futur, нөхцөлт хэв — нэг түүхэнд."],
    16,
    [
      T(
        "A map of the tenses",
        "Цагуудын зураглал",
        "• Imparfait — background, habits: Il faisait nuit. Je lisais.\n• Passé composé — events: Quelqu'un a frappé.\n• Plus-que-parfait — earlier past: J'avais oublié de fermer la porte.\n• Futur proche / futur simple — plans and predictions: Je vais appeler la police. Tout ira bien.\n• Conditional — politeness, hypotheses, unconfirmed news: Si c'était un voleur, je crierais. Le voleur serait un voisin.\n• Si clauses: si + présent → futur; si + imparfait → conditionnel.\n• Quand + futur when the action is future: Quand il arrivera, je lui dirai.",
        "• Imparfait — дэвсгэр, зуршил: Il faisait nuit. Je lisais. (Шөнө болсон байлаа. Би ном уншиж байлаа.)\n• Passé composé — үйл явдал: Quelqu'un a frappé. (Хэн нэгэн тогшсон.)\n• Plus-que-parfait — илүү өмнөх өнгөрсөн: J'avais oublié de fermer la porte. (Хаалгаа хаахаа мартсан байсан.)\n• Futur proche / futur simple — төлөвлөгөө, таамаг: Je vais appeler la police. Tout ira bien. (Бүх зүйл зүгээр болно.)\n• Нөхцөлт хэв — эелдэг байдал, таамаглал, батлагдаагүй мэдээ: Si c'était un voleur, je crierais. (Хулгайч байсан бол хашгирах байсан.) Le voleur serait un voisin. (Хулгайч нь хөрш бололтой.)\n• Si өгүүлбэр: si + одоо → ирээдүй; si + imparfait → нөхцөлт.\n• Ирээдүйн үйлдэлд quand + ирээдүй: Quand il arrivera, je lui dirai.",
      ),
    ],
    [
      ["le voleur", "лө волөр", "thief", "хулгайч"],
      ["frapper", "фрапэ", "to knock, hit", "тогших, цохих"],
      ["crier", "крие", "to shout", "хашгирах"],
      ["le voisin / la voisine", "лө вуазэн / ла вуазин", "neighbour", "хөрш"],
      ["Tout ira bien.", "ту ира бьен", "Everything will be fine.", "Бүх зүйл зүгээр болно."],
      ["la nuit tombait", "ла нюи томбэ", "night was falling", "харанхуй болж байлаа"],
    ],
    [
      ["La nuit tombait quand quelqu'un a frappé à la porte.", "ла нюи томбэ кан кэлькэн а фрапэ а ла порт", "Night was falling when someone knocked at the door.", "Харанхуй болж байхад хэн нэгэн хаалга тогшсон."],
      ["J'avais oublié de fermer la fenêtre.", "жавэ ублие дө фэрмэ ла фөнэтр", "I had forgotten to close the window.", "Цонхоо хаахаа мартсан байсан."],
      ["Si tu m'appelais plus souvent, je serais moins inquiète.", "си тү мапэлэ плю суван, жө сөрэ муэн зэнкьет", "If you called me more often, I'd be less worried.", "Над руу илүү олон залгадаг бол би бага санаа зовох байсан."],
    ],
    [
      ["“Quand j'étais enfant, je ___ beaucoup.” (lire)", "“Quand j'étais enfant, je ___ beaucoup.” (lire)", ["lisais", "ai lu", "lirai"], 0],
      ["“Quand il ___, nous mangerons.” (arriver)", "“Quand il ___, nous mangerons.” (arriver)", ["arrivera", "arrive", "arriverait"], 0],
      ["“Si j'avais de l'argent, j'___ une maison.” (acheter)", "“Si j'avais de l'argent, j'___ une maison.” (acheter)", ["achèterais", "achèterai", "achetais"], 0],
      ["“Le train ___ déjà parti quand je suis arrivé.”", "“Le train ___ déjà parti quand je suis arrivé.”", ["était", "a été", "serait"], 0],
    ],
  ),
  FL(
    "fb1-review-pronouns-and-connectors",
    ["Review: pronouns and connectors", "Давтлага: төлөөний үг ба холбоос"],
    ["Relative pronouns, object pronouns and logical links in context.", "Харьцангуй, тусагдахууны төлөөний үг, логик холбоосыг агуулгад нь."],
    14,
    [
      T(
        "Checklist",
        "Шалгах жагсаалт",
        "Relatives: qui (subject), que (object), où (place / time), dont (de + …).\nObject pronouns: le / la / les (direct), lui / leur (à + person), y (à + thing / place), en (de + … / quantity). Order: me te se nous vous → le la les → lui leur → y → en.\nStressed: moi, toi, lui, elle, nous, vous, eux, elles.\nDemonstratives and possessives: celui / celle (-ci, -là, de, qui), le mien, la tienne, les leurs.\nConnectors: cause (parce que, comme, car, puisque, grâce à, à cause de), consequence (donc, si bien que, tellement… que), opposition (mais, pourtant, alors que, même si, malgré), time (avant de, après avoir, pendant que), purpose (pour, afin de), manner (en + -ant).",
        "Харьцангуй: qui (өгүүлэгдэхүүн), que (тусагдахуун), où (газар / цаг), dont (de + …).\нТусагдахууны төлөөний үг: le / la / les (шууд), lui / leur (à + хүн), y (à + зүйл / газар), en (de + … / хэмжээ). Дараалал: me te se nous vous → le la les → lui leur → y → en.\нОнцлох: moi, toi, lui, elle, nous, vous, eux, elles.\нЗаах ба харьяалах: celui / celle (-ci, -là, de, qui), le mien, la tienne, les leurs.\нХолбоос: шалтгаан (parce que, comme, car, puisque, grâce à, à cause de), үр дагавар (donc, si bien que, tellement… que), эсрэгцүүлэл (mais, pourtant, alors que, même si, malgré), цаг (avant de, après avoir, pendant que), зорилго (pour, afin de), арга (en + -ant).",
      ),
    ],
    [
      ["remplacer", "рамплясэ", "to replace", "орлуулах"],
      ["relier", "рөлие", "to link", "холбох"],
      ["la phrase", "ла фраз", "sentence", "өгүүлбэр"],
      ["le complément", "лө комплеман", "complement, object", "гишүүн, нэмэлт"],
      ["éviter", "эвитэ", "to avoid", "зайлсхийх"],
      ["la répétition", "ла рэпэтисьон", "repetition", "давталт"],
    ],
    [
      ["C'est la ville dont je t'ai parlé et où j'ai fait mes études.", "сэ ла виль дон жө тэ парлэ э у жэ фэ мэ зэтюд", "It's the city I told you about and where I studied.", "Энэ бол чамд ярьсан, миний суралцсан хот."],
      ["Tu as parlé du projet à ton chef ? — Oui, je lui en ai parlé.", "тү а парлэ дү прожэ а тон шэф — уи, жө люи ан нэ парлэ", "Did you talk to your boss about the project? — Yes, I talked to him about it.", "Төслийн талаар даргадаа ярьсан уу? — Тийм, түүнд ярьсан."],
      ["Malgré la pluie, on est sortis, car on avait promis.", "мальгрэ ла плюи, он нэ сорти, кар он навэ проми", "Despite the rain we went out, because we had promised.", "Бороог үл харгалзан бид гарсан, учир нь амласан байсан."],
    ],
    [
      ["“Tu as parlé du problème à tes parents ?” — “Oui, je ___ ai parlé.”", "“Tu as parlé du problème à tes parents ?” — “Oui, je ___ ai parlé.”", ["leur en", "en leur", "les en"], 0],
      ["“Voici le collègue ___ je travaille.” (with whom)", "“Voici le collègue ___ je travaille.” (хамт)", ["avec qui", "dont", "que"], 0],
      ["“___ il faisait beau, nous avons mangé dehors.”", "“___ il faisait beau, nous avons mangé dehors.”", ["Comme", "Car", "Malgré"], 0],
      ["“Ce n'est pas mon livre, c'est ___ de Sarah.”", "“Ce n'est pas mon livre, c'est ___ de Sarah.”", ["celui", "celle", "le sien"], 0],
    ],
  ),
  FL(
    "fb1-longer-conversation",
    ["A longer conversation: moving to France", "Урт яриа: Франц руу нүүх"],
    ["Listen to a phone call between a Mongolian student and her future landlady.", "Монгол оюутан ирээдүйн байрны эзэнтэйгээ утсаар ярьж буйг сонс."],
    18,
    [
      T(
        "Au téléphone avec Madame Roux",
        "Хатагтай Рутай утсаар",
        "Mme Roux : Allô ?\nOyunaa : Bonjour, Madame. Je m'appelle Oyunaa, je vous appelle au sujet du studio que vous louez près de l'université. Est-ce qu'il est toujours disponible ?\nMme Roux : Oui, tout à fait. Vous êtes étudiante ?\nOyunaa : Oui, je commence un master de géologie en septembre. Je suis mongole et j'arriverai à Strasbourg le 28 août.\nMme Roux : Très bien. Le studio fait vingt mètres carrés, il est meublé et il y a une petite cuisine. Le loyer est de 480 euros, charges comprises.\nOyunaa : Est-ce que le chauffage est compris aussi ? Je suis habituée au froid, mais quand même !\nMme Roux : (rire) Oui, le chauffage est collectif, il est compris. Il faudra un dépôt de garantie d'un mois et un garant.\nOyunaa : Mon université m'a dit que je pourrais utiliser Visale, la garantie de l'État. C'est possible ?\nMme Roux : Bien sûr, ça me convient. Si vous voulez, je vous envoie des photos et le contrat par courriel.\nOyunaa : Ce serait parfait. Je vous remercie beaucoup, Madame.\nMme Roux : Je vous en prie. Et bienvenue à Strasbourg !",
        "Хатагтай Ру: Байна уу?\нОюунаа: Сайн байна уу, хатагтай. Намайг Оюунаа гэдэг, их сургуулийн ойролцоо түрээслүүлж буй таны студи байрны талаар залгаж байна. Одоо ч сул байгаа юу?\нХатагтай Ру: Тийм ээ. Та оюутан уу?\нОюунаа: Тийм, есдүгээр сараас геологийн магистрт суралцаж эхэлнэ. Би монгол хүн, Страсбургт наймдугаар сарын 28-нд ирнэ.\нХатагтай Ру: Сайн байна. Студи хорин метр квадрат, тавилгатай, жижиг гал тогоотой. Түрээс нь бүх төлбөрөө оруулаад 480 евро.\нОюунаа: Халаалт ч мөн орсон уу? Би хүйтэнд дассан ч гэсэн!\нХатагтай Ру: (инээв) Тийм, халаалт нийтийнх, орсон. Нэг сарын барьцаа болон батлан даагч хэрэгтэй.\нОюунаа: Их сургууль маань надад төрийн баталгаа болох Visale-г ашиглаж болно гэж хэлсэн. Болох уу?\нХатагтай Ру: Мэдээж, надад тохирно. Хүсвэл зураг, гэрээг имэйлээр илгээе.\нОюунаа: Төгс байх болно. Танд маш их баярлалаа, хатагтай.\нХатагтай Ру: Зүгээр ээ. Страсбургт тавтай морил!",
      ),
      N(
        "Visale is a free state guarantee that helps students without a French guarantor rent accommodation.",
        "Visale бол франц батлан даагчгүй оюутнуудад байр түрээслэхэд тусалдаг төрийн үнэгүй баталгаа.",
      ),
    ],
    [
      ["le studio", "лө студьо", "studio flat", "нэг өрөө байр"],
      ["meublé(e)", "мөблэ", "furnished", "тавилгатай"],
      ["charges comprises", "шарж компри", "bills included", "төлбөр орсон"],
      ["le dépôt de garantie", "лө дэпо дө гаранти", "security deposit", "барьцаа"],
      ["le garant", "лө гаран", "guarantor", "батлан даагч"],
      ["Ça me convient.", "са мө конвьен", "That suits me.", "Надад тохирно."],
    ],
    [
      ["Est-ce que le studio est toujours disponible ?", "эс кө лө студьо э тужур диспонибль", "Is the studio still available?", "Студи одоо ч сул байна уу?"],
      ["Le loyer est de 480 euros, charges comprises.", "лө луайе э дө катр сан катрө-вэн өро, шарж компри", "The rent is 480 euros, bills included.", "Түрээс нь бүх төлбөрөө оруулаад 480 евро."],
      ["Je vous envoie le contrat par courriel.", "жө ву занвуа лө контра пар куриэль", "I'll send you the contract by email.", "Гэрээг танд имэйлээр илгээе."],
    ],
    [
      ["What will Oyunaa study?", "Оюунаа юу сурах вэ?", [["geology", "геологи"], ["medicine", "анагаах ухаан"], ["French literature", "франц уран зохиол"]], 0],
      ["What is included in the 480 euros?", "480 еврод юу орсон бэ?", [["the bills, including heating", "халаалт зэрэг бүх төлбөр"], ["only the internet", "зөвхөн интернэт"], ["nothing", "юу ч биш"]], 0],
      ["What does the landlady ask for?", "Байрны эзэн юу шаардаж байна вэ?", [["a one-month deposit and a guarantor", "нэг сарын барьцаа, батлан даагч"], ["three months' rent in cash", "гурван сарын түрээс бэлнээр"], ["a French bank account only", "зөвхөн Францын дансны"]], 0],
      ["When will Oyunaa arrive?", "Оюунаа хэзээ ирэх вэ?", [["28 August", "8-р сарын 28"], ["1 September", "9-р сарын 1"], ["28 September", "9-р сарын 28"]], 0],
    ],
  ),
  FL(
    "fb1-reading-comprehension",
    ["Reading comprehension: a blog post", "Уншиж ойлгох: блогийн нийтлэл"],
    ["A French teacher's blog about learning languages as an adult.", "Насанд хүрсэн хойноо хэл сурах тухай франц багшийн блог."],
    16,
    [
      T(
        "Apprendre une langue à 40 ans",
        "40 настайдаа хэл сурах",
        "On me demande souvent s'il est trop tard pour apprendre une langue étrangère. Ma réponse est toujours la même : non ! Bien sûr, un enfant imite plus facilement les sons, mais un adulte a d'autres atouts : il sait pourquoi il apprend, il est organisé, et il comprend la grammaire plus vite.\nL'année dernière, j'ai eu une élève de 52 ans, Tsetseg, qui ne parlait pas un mot de français. Elle venait de s'installer à Bordeaux avec son mari. Au début, elle avait peur de parler. Je lui ai conseillé de faire trois choses : écouter la radio en français tous les jours, même sans tout comprendre ; apprendre dix mots par jour avec des phrases ; et surtout, parler avec ses voisins, même en faisant des erreurs.\nSix mois plus tard, elle discutait avec la boulangère et elle avait trouvé un emploi dans une association. Son secret ? « Je n'avais pas honte de mes fautes. Si on attend d'être parfait pour parler, on ne parle jamais. »",
        "Гадаад хэл сурахад хэтэрхий оройтсон эсэхийг надаас байнга асуудаг. Миний хариулт үргэлж нэг: үгүй! Мэдээж хүүхэд авиаг илүү амархан дууриадаг, харин насанд хүрэгч өөр давуу талтай: яагаад сурч байгаагаа мэддэг, зохион байгуулалттай, дүрмийг илүү хурдан ойлгодог.\нӨнгөрсөн жил надад франц хэлээр нэг ч үг мэддэггүй 52 настай Цэцэг гэдэг сурагч байсан. Тэр нөхрийнхөө хамт Бордод дөнгөж нүүж ирсэн байлаа. Эхэндээ тэр ярихаас айдаг байв. Би түүнд гурван зүйл хийхийг зөвлөсөн: бүгдийг нь ойлгохгүй ч өдөр бүр франц радио сонсох; өдөрт арван үгийг өгүүлбэртэй нь цээжлэх; хамгийн гол нь алдаа гаргасан ч хөршүүдтэйгээ ярих.\нЗургаан сарын дараа тэр талх худалдагчтай чөлөөтэй ярьж, нэгэн холбоонд ажилд орсон байлаа. Түүний нууц юу вэ? «Би алдаанаасаа ичдэггүй байсан. Төгс болохыг хүлээгээд байвал хэзээ ч ярихгүй.»",
      ),
    ],
    [
      ["imiter", "имитэ", "to imitate", "дууриах"],
      ["s'installer", "сэнсталэ", "to settle, move in", "суурьших"],
      ["avoir honte de", "авуар онт дө", "to be ashamed of", "… -аас ичих"],
      ["la faute", "ла фот", "mistake", "алдаа"],
      ["l'association (f)", "лассосьясьон", "non-profit organisation", "холбоо, ТББ"],
      ["discuter", "дискютэ", "to chat, discuss", "ярилцах"],
    ],
    [
      ["Elle venait de s'installer à Bordeaux.", "эль вөнэ дө сэнсталэ а бордо", "She had just moved to Bordeaux.", "Тэр Бордод дөнгөж нүүж ирсэн байлаа."],
      ["Je n'avais pas honte de mes fautes.", "жө навэ па онт дө мэ фот", "I wasn't ashamed of my mistakes.", "Би алдаанаасаа ичдэггүй байсан."],
      ["Si on attend d'être parfait pour parler, on ne parle jamais.", "си он натан дэтр парфэ пур парлэ, он нө парль жамэ", "If you wait to be perfect to speak, you never speak.", "Төгс болохыг хүлээгээд байвал хэзээ ч ярихгүй."],
    ],
    [
      ["According to the author, what is an adult's advantage?", "Зохиогчийн үзэж буйгаар насанд хүрэгчийн давуу тал юу вэ?", [["they know why they learn and understand grammar faster", "яагаад сурч байгаагаа мэддэг, дүрмийг хурдан ойлгодог"], ["they imitate sounds more easily", "авиаг илүү амархан дууриадаг"], ["they have more free time", "илүү чөлөөт цагтай"]], 0],
      ["What was NOT among the teacher's three pieces of advice?", "Багшийн гурван зөвлөгөөнд аль нь ороогүй вэ?", [["take an expensive course in Paris", "Парист үнэтэй курст суух"], ["listen to the radio daily", "өдөр бүр радио сонсох"], ["talk with the neighbours", "хөршүүдтэйгээ ярих"]], 0],
      ["“Elle venait de s'installer” means she…", "“Elle venait de s'installer” гэдэг нь тэр…", [["had just moved in", "дөнгөж нүүж ирсэн"], ["was coming to install something", "ямар нэг юм суулгахаар ирж байсан"], ["wanted to settle", "суурьшихыг хүсэж байсан"]], 0],
      ["What was Tsetseg's secret?", "Цэцэгийн нууц юу байсан бэ?", [["she wasn't ashamed of her mistakes", "алдаанаасаа ичдэггүй байсан"], ["she studied ten hours a day", "өдөрт арван цаг хичээллэсэн"], ["her husband spoke French", "нөхөр нь франц хэлтэй"]], 0],
    ],
  ),
  FL(
    "b1-assessment",
    ["B1 assessment", "B1 шалгалт"],
    ["Fifteen questions on the whole level. Pass with 70%.", "Түвшний бүх агуулгаар арван таван асуулт. 70%-иар тэнцэнэ."],
    30,
    [
      T(
        "Before you start",
        "Эхлэхийн өмнө",
        "This assessment covers the imparfait and passé composé, the plus-que-parfait, the futur simple, the conditional and si clauses, the relative pronouns qui, que, où, dont, double and stressed pronouns, demonstrative and possessive pronouns, connectors of cause, consequence, opposition, time and purpose, the gérondif, and the vocabulary of work, travel, media, the environment and health. You can retake it as many times as you like. A score of 70% or more shows you are ready for B2.",
        "Энэ шалгалт imparfait ба passé composé, plus-que-parfait, futur simple, нөхцөлт хэв ба si өгүүлбэр, qui, que, où, dont харьцангуй төлөөний үг, хос ба онцлох төлөөний үг, заах ба харьяалах төлөөний үг, шалтгаан, үр дагавар, эсрэгцүүлэл, цаг, зорилгын холбоос, gérondif, мөн ажил, аялал, хэвлэл мэдээлэл, байгаль орчин, эрүүл мэндийн үгсийг хамарна. Хэдэн ч удаа дахин өгч болно. 70% ба түүнээс дээш оноо нь та B2-т бэлэн гэдгийг харуулна.",
      ),
    ],
    [],
    [],
    [
      ["“Quand j'étais petit, je ___ au foot tous les samedis.”", "“Quand j'étais petit, je ___ au foot tous les samedis.”", ["jouais", "ai joué", "jouerai"], 0],
      ["“Je dormais quand tu ___.”", "“Je dormais quand tu ___.”", ["as appelé", "appelais", "appelleras"], 0],
      ["“Quand je suis arrivé, ils ___ déjà mangé.”", "“Quand je suis arrivé, ils ___ déjà mangé.”", ["avaient", "ont", "auraient"], 0],
      ["Futur of “venir”, nous…", "“venir”-ийн ирээдүй, nous…", ["viendrons", "venirons", "viendrions"], 0],
      ["“S'il fait beau demain, nous ___ à la montagne.”", "“S'il fait beau demain, nous ___ à la montagne.”", ["irons", "irions", "allions"], 0],
      ["“Si j'étais toi, je ___ ce travail.”", "“Si j'étais toi, je ___ ce travail.”", ["accepterais", "accepterai", "acceptais"], 0],
      ["“C'est le livre ___ j'ai besoin.”", "“C'est le livre ___ j'ai besoin.”", ["dont", "que", "où"], 0],
      ["“La ville ___ je suis né est petite.”", "“La ville ___ je suis né est petite.”", ["où", "que", "dont"], 0],
      ["“Tu me prêtes ta voiture ?” — “Oui, je ___ prête.”", "“Tu me prêtes ta voiture ?” — “Oui, je ___ prête.”", ["te la", "la te", "te le"], 0],
      ["“Mon vélo est vieux, ___ de Bat est neuf.”", "“Mon vélo est vieux, ___ de Bat est neuf.”", ["celui", "celle", "le sien"], 0],
      ["“___ la pluie, le match a eu lieu.”", "“___ la pluie, le match a eu lieu.”", ["Malgré", "Même si", "Comme"], 0],
      ["“Il écoute de la musique ___ ses devoirs.” (while doing)", "“Il écoute de la musique ___ ses devoirs.” (хийнгээ)", ["en faisant", "pour faire", "après faire"], 0],
      ["In the news, “Le suspect serait en fuite” means…", "Мэдээнд “Le suspect serait en fuite” гэдэг нь…", [["the suspect is reportedly on the run", "сэжигтэн оргосон бололтой"], ["the suspect would run", "сэжигтэн зугтах байсан"], ["the suspect was caught", "сэжигтэн баригдсан"]], 0],
      ["“J'ai beau essayer, je n'y arrive pas” means…", "“J'ai beau essayer, je n'y arrive pas” гэдэг нь…", [["however hard I try, I can't do it", "хичнээн оролдсон ч чадахгүй байна"], ["I try beautifully", "би гоё оролддог"], ["I arrived after trying", "оролдсоны дараа ирсэн"]], 0],
      ["The most polite request:", "Хамгийн эелдэг хүсэлт:", ["Pourriez-vous fermer la porte ?", "Fermez la porte !", "Tu fermes la porte ?"], 0],
    ],
  ),
];

export const frenchB1Part5: Module[] = [
  mod(9, "society-and-media", ["Society and media", "Нийгэм ба хэвлэл мэдээлэл"], ["Environment, news, technology, health and a newspaper article.", "Байгаль орчин, мэдээ, технологи, эрүүл мэнд, сонины нийтлэл."], m9),
  mod(10, "b1-review-and-assessment", ["Review and B1 assessment", "Давтлага ба B1 шалгалт"], ["Tenses, pronouns, a long conversation, reading and the B1 test.", "Цагууд, төлөөний үг, урт яриа, уншлага, B1 шалгалт."], m10),
];
