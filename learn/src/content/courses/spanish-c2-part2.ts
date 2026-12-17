import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * Spanish — Mastery C2, modules 3–4, for Mongolian speakers. To be checked by a Spanish teacher.
 * Quotations are only from public-domain authors; later authors are summarised, not quoted.
 */

/* ───────────── Module 3: The Golden Age ───────────── */

const m3 = [
  L(
    "sc2-lazarillo",
    ["Lazarillo de Tormes and the picaresque", "Ласарильо де Тормес ба пикареск"],
    ["A hungry boy, a blind master and the birth of a genre.", "Өлсгөлөн хүү, сохор эзэн ба шинэ төрөл үүссэн нь."],
    24,
    [
      T(
        "The first pícaro",
        "Анхны пикаро",
        "La vida de Lazarillo de Tormes (1554) is anonymous — probably because it mocks the Church and the nobility. Lázaro tells his own life in letters to an unnamed “Vuestra Merced”: he serves a blind beggar, a stingy priest and a proud but penniless squire, learning to survive by tricks. This first-person story of a poor anti-hero, the novela picaresca, influenced European fiction for centuries.\n\nThe opening:\n«Pues sepa Vuestra Merced, ante todas cosas, que a mí llaman Lázaro de Tormes, hijo de Tomé González y de Antona Pérez, naturales de Tejares, aldea de Salamanca.»\n\nNote: Vuestra Merced (“Your Grace”) is the origin of usted; sepa is a subjunctive used as a polite command.",
        "La vida de Lazarillo de Tormes (1554) зохиогч нь тодорхойгүй — сүм, язгууртныг шоолсон учраас байж магадгүй. Ласаро нэр нь үл мэдэгдэх «Vuestra Merced»-д захидлаар амьдралаа өгүүлдэг: тэр сохор гуйлгачин, харамч санваартан, бардам боловч ядуу бага язгууртанд зарагдаж, заль мэхээр амьд үлдэж сурдаг. Ядуу эсрэг баатрын нэгдүгээр биеэр өгүүлсэн энэ түүх — novela picaresca — олон зуун жил Европын уран зохиолд нөлөөлсөн.\n\nЭхлэл:\n«Pues sepa Vuestra Merced, ante todas cosas, que a mí llaman Lázaro de Tormes, hijo de Tomé González y de Antona Pérez, naturales de Tejares, aldea de Salamanca.»\n(Эрхэм таны мэдэх ёстой нэн түрүүний зүйл бол намайг Ласаро де Тормес гэдэг, Саламанкагийн Техарес тосгоны Томе Гонсалес, Антона Перес нарын хүү.)\n\nАнхаар: Vuestra Merced («Эрхэм та») нь usted-ийн гарал; sepa нь эелдэг тушаал болсон subjuntivo.",
      ),
    ],
    [
      ["el pícaro", "эль пикаро", "rogue, trickster", "заль мэхтэн"],
      ["la novela picaresca", "ла новэла пикарэска", "picaresque novel", "пикареск роман"],
      ["anónimo", "анонимо", "anonymous", "зохиогч нь тодорхойгүй"],
      ["el ciego", "эль сиэго", "blind man", "сохор хүн"],
      ["el hambre", "эль амбрэ", "hunger", "өлсгөлөн"],
      ["Vuestra Merced", "вуэстра мэрсэд", "Your Grace", "Эрхэм та"],
    ],
    [
      ["El Lazarillo se publicó de forma anónima en 1554.", "эль ласарильо сэ публико дэ форма анонима эн миль кинъентос синкуэнта и куатро", "«Ласарильо» 1554 онд нэргүй хэвлэгдсэн."],
      ["Lázaro aprende a sobrevivir con astucia.", "ласаро апрэндэ а собрэвивир кон астусиа", "Ласаро заль мэхээр амьд үлдэж сурдаг."],
      ["Usted viene de la expresión Vuestra Merced.", "устэд виэнэ дэ ла экспрэсион вуэстра мэрсэд", "Usted нь Vuestra Merced хэллэгээс гаралтай."],
    ],
    [
      ["The Lazarillo was published anonymously probably because…", "«Ласарильо» нэргүй хэвлэгдсэн нь… байж магадгүй", ["it criticised the Church and nobility", "the author was a child", "it was a translation", "it was too short"], 0],
      ["The picaresque novel is narrated…", "Пикареск роман… өгүүлэгддэг", ["in the first person by a poor anti-hero", "by a king", "in verse", "by God"], 0],
      ["Usted comes from…", "Usted… -аас гаралтай", ["Vuestra Merced", "vosotros", "Latin tu", "Arabic"], 0],
      ["Lázaro's first master is…", "Ласарогийн анхны эзэн…", ["a blind beggar", "a king", "a soldier", "a merchant"], 0],
    ],
  ),
  L(
    "sc2-garcilaso-y-el-soneto",
    ["Garcilaso and the sonnet", "Гарсиласо ба сонет"],
    ["The Italian hendecasyllable and carpe diem.", "Италийн арван нэгэн үет мөр ба carpe diem."],
    23,
    [
      T(
        "The form",
        "Хэлбэр",
        "Garcilaso de la Vega (c. 1500–1536), soldier and poet, brought the Italian forms of Petrarch into Spanish together with his friend Juan Boscán. The soneto has fourteen endecasílabos (eleven-syllable lines): two cuartetos (ABBA ABBA) and two tercetos (often CDC DCD or CDE CDE).\n\nCounting syllables in Spanish verse: count to the last stressed syllable and add one; vowels between words usually join (sinalefa): “En tan-to-que-de-ro-sa_y a-zu-ce-na” = 11.\n\nHis Soneto XXIII begins «En tanto que de rosa y azucena / se muestra la color en vuestro gesto» — a carpe diem poem: enjoy youth before time takes it away.",
        "Цэрэг, яруу найрагч Гарсиласо де ла Вега (ойр. 1500–1536) найз Хуан Босканы хамт Петраркийн италийн хэлбэрүүдийг испани хэлэнд нэвтрүүлсэн. Soneto арван дөрвөн endecasílabo (арван нэгэн үет мөр)-той: хоёр cuarteto (ABBA ABBA), хоёр terceto (ихэвчлэн CDC DCD эсвэл CDE CDE).\n\nИспани шүлгийн үе тоолох: сүүлчийн өргөлттэй үе хүртэл тоолоод нэгийг нэмнэ; үгсийн хоорондох эгшиг ихэвчлэн нийлнэ (sinalefa): «En tan-to-que-de-ro-sa_y a-zu-ce-na» = 11.\n\nТүүний XXIII сонет «En tanto que de rosa y azucena / se muestra la color en vuestro gesto» (Сарнай, сараана цэцгийн өнгө нүүрэнд чинь гэрэлтэж байх зуур) гэж эхэлдэг — carpe diem шүлэг: цаг хугацаа залуу насыг булаахаас өмнө жаргаж ав.",
      ),
    ],
    [
      ["el soneto", "эль сонэто", "sonnet", "сонет"],
      ["el endecasílabo", "эль эндэкасилабо", "eleven-syllable line", "арван нэгэн үет мөр"],
      ["el cuarteto", "эль куартэто", "quatrain (4 lines)", "дөрвөн мөрт бадаг"],
      ["el terceto", "эль тэрсэто", "tercet (3 lines)", "гурван мөрт бадаг"],
      ["la sinalefa", "ла синалэфа", "joining of vowels", "эгшиг нийлэх"],
      ["la azucena", "ла асусэна", "white lily", "цагаан сараана"],
    ],
    [
      ["Un soneto tiene catorce versos.", "ун сонэто тиэнэ каторсэ вэрсос", "Сонет арван дөрвөн мөртэй."],
      ["Garcilaso introdujo el endecasílabo italiano en español.", "гарсиласо интродухо эль эндэкасилабо италиано эн эспаньоль", "Гарсиласо италийн арван нэгэн үет мөрийг испани хэлэнд нэвтрүүлсэн."],
      ["El carpe diem invita a disfrutar del presente.", "эль карпэ диэм инвита а дисфрутар дэль прэсэнтэ", "Carpe diem одоо цагийг жаргахад уриалдаг."],
    ],
    [
      ["A sonnet has…", "Сонет… -той", ["14 lines", "12 lines", "8 lines", "20 lines"], 0],
      ["An endecasílabo has…", "Endecasílabo нь… -тай", ["11 syllables", "8 syllables", "14 syllables", "7 syllables"], 0],
      ["Garcilaso brought forms from…", "Гарсиласо хэлбэрүүдийг… -аас авчирсан", ["Italy", "France", "Arabia", "England"], 0],
      ["Carpe diem means…", "Carpe diem гэдэг нь…", ["enjoy the present moment", "fear death", "praise God", "love your country"], 0],
    ],
  ),
  L(
    "sc2-gongora-y-quevedo",
    ["Góngora and Quevedo", "Гонгора ба Кеведо"],
    ["Culteranismo, conceptismo and a famous rivalry.", "Culteranismo, conceptismo ба алдарт өрсөлдөөн."],
    23,
    [
      T(
        "Two Baroque styles",
        "Барокийн хоёр хэв маяг",
        "The Spanish Baroque (17th century) loved difficulty.\n• Luis de Góngora (1561–1627) led culteranismo: Latin-style word order (hipérbaton), rare learned words and dazzling metaphors, especially in the Soledades. Readers needed commentaries to understand him.\n• Francisco de Quevedo (1580–1645) represented conceptismo: dense wordplay and sharp ideas in fewer, simpler words. He wrote satire, moral poems and the picaresque novel El Buscón.\n\nThe two were bitter rivals and attacked each other in verse. Quevedo's satirical sonnet beginning «Érase un hombre a una nariz pegado» (There was once a man stuck to a nose) is traditionally read as an attack on Góngora.",
        "Испанийн барок (XVII зуун) хүндрэлд дуртай байв.\n• Луис де Гонгора (1561–1627) culteranismo-г тэргүүлсэн: латин маягийн үгийн дараалал (hipérbaton), ховор эрдэм үг, нүд гялбам зүйрлэл, ялангуяа Soledades-д. Уншигчид түүнийг ойлгохын тулд тайлбар хэрэгтэй байв.\n• Франсиско де Кеведо (1580–1645) conceptismo-г төлөөлсөн: цөөн, энгийн үгээр нягт үгийн тоглоом, хурц санаа. Тэрээр егөөдөл, ёс суртахууны шүлэг, El Buscón хэмээх пикареск роман бичсэн.\n\nХоёулаа ширүүн өрсөлдөгч байж, шүлгээр бие биеэ довтолдог байв. Кеведогийн «Érase un hombre a una nariz pegado» (Нэгэн цагт хамарт наалдсан хүн байжээ) гэж эхэлдэг егөөдлийн сонетыг уламжлал ёсоор Гонгорыг довтолсон гэж уншдаг.",
      ),
    ],
    [
      ["el Barroco", "эль барроко", "the Baroque", "барок"],
      ["el culteranismo", "эль культэранисмо", "culteranismo (ornate style)", "чимэглэлт хэв маяг"],
      ["el conceptismo", "эль консэптисмо", "conceptismo (witty style)", "санааны хэв маяг"],
      ["la sátira", "ла сатира", "satire", "егөөдөл"],
      ["el ingenio", "эль инхэнио", "wit", "овсгоо"],
      ["la rivalidad", "ла ривалидад", "rivalry", "өрсөлдөөн"],
    ],
    [
      ["Góngora usa el hipérbaton para imitar el latín.", "гонгора уса эль ипэрбатон пара имитар эль латин", "Гонгора латиныг дуурайхын тулд үгийн дарааллыг урвуулдаг."],
      ["Quevedo es famoso por su ingenio y su sátira.", "кэвэдо эс фамосо пор су инхэнио и су сатира", "Кеведо овсгоо, егөөдлөөрөө алдартай."],
      ["La rivalidad entre ambos poetas fue legendaria.", "ла ривалидад энтрэ амбос поэтас фуэ лэхэндария", "Хоёр яруу найрагчийн өрсөлдөөн домогт байсан."],
    ],
    [
      ["Culteranismo is associated with…", "Culteranismo… -тай холбоотой", ["Góngora", "Quevedo", "Cervantes", "Lorca"], 0],
      ["Conceptismo values…", "Conceptismo… -г эрхэмлэдэг", ["sharp ideas and wordplay in few words", "long rare words", "no metaphors", "free verse"], 0],
      ["“Érase un hombre a una nariz pegado” is…", "«Érase un hombre a una nariz pegado» бол…", ["a satirical sonnet by Quevedo", "a love poem by Garcilaso", "a line from the Quijote", "a folk song"], 0],
      ["El Buscón is…", "El Buscón бол…", ["a picaresque novel by Quevedo", "a play by Lope", "a poem by Góngora", "a dictionary"], 0],
    ],
  ),
  L(
    "sc2-sor-juana",
    ["Sor Juana Inés de la Cruz", "Сор Хуана Инес де ла Крус"],
    ["The nun of New Spain who defended women's right to learn.", "Эмэгтэйчүүдийн суралцах эрхийг хамгаалсан Шинэ Испанийн гэлэнмаа."],
    23,
    [
      T(
        "The Tenth Muse",
        "Аравдугаар муз",
        "Sor Juana Inés de la Cruz (1648 or 1651–1695) grew up in colonial Mexico (New Spain), taught herself Latin, and became a nun partly because the convent allowed her to study and write. She wrote poetry, plays and theology and was called “la Décima Musa”.\n\nIn the Respuesta a sor Filotea de la Cruz (1691) she defended the right of women to study. Her redondillas criticise men's double standards:\n\n«Hombres necios que acusáis\na la mujer sin razón,\nsin ver que sois la ocasión\nde lo mismo que culpáis.»\n\n(Foolish men who accuse women without reason, not seeing that you are the cause of the very thing you blame.)\n\nNote the vosotros forms (acusáis, sois, culpáis), normal in literary Spanish of the time, also in America.",
        "Сор Хуана Инес де ла Крус (1648 эсвэл 1651–1695) колонийн Мексикт (Шинэ Испани) өсч, латин хэлийг бие даан сурч, хийд түүнд суралцаж бичих боломж олгодог байсан нь нэг шалтгаан болж гэлэнмаа болсон. Тэрээр яруу найраг, жүжиг, шашны зохиол бичиж «la Décima Musa» (Аравдугаар муз) хэмээгдсэн.\n\nRespuesta a sor Filotea de la Cruz (1691)-д эмэгтэйчүүдийн суралцах эрхийг хамгаалсан. Түүний redondilla шүлгүүд эрчүүдийн давхар стандартыг шүүмжилдэг:\n\n«Hombres necios que acusáis\na la mujer sin razón,\nsin ver que sois la ocasión\nde lo mismo que culpáis.»\n\n(Эмэгтэйг шалтгаангүй буруутгадаг тэнэг эрчүүд ээ, буруутгаж буй зүйлийнхээ шалтгаан нь та нар өөрсдөө гэдгийг харахгүй байна.)\n\nVosotros хэлбэрийг анхаар (acusáis, sois, culpáis) — тухайн үеийн уран зохиолын испани хэлэнд, Америкт ч хэвийн байсан.",
      ),
    ],
    [
      ["la monja", "ла монха", "nun", "гэлэнмаа"],
      ["el convento", "эль конвэнто", "convent", "эмэгтэй хийд"],
      ["necio", "нэсио", "foolish", "тэнэг"],
      ["culpar", "кульпар", "to blame", "буруутгах"],
      ["la Nueva España", "ла нуэва эспанья", "New Spain (colonial Mexico)", "Шинэ Испани"],
      ["la redondilla", "ла рэдондилья", "four-line stanza (abba)", "дөрвөн мөрт бадаг (abba)"],
    ],
    [
      ["Sor Juana defendió el derecho de las mujeres a estudiar.", "сор хуана дэфэндио эль дэрэчо дэ лас мухэрэс а эстудиар", "Сор Хуана эмэгтэйчүүдийн суралцах эрхийг хамгаалсан."],
      ["Aprendió latín por su cuenta.", "апрэндио латин пор су куэнта", "Тэр латин хэлийг бие даан сурсан."],
      ["La llamaron la Décima Musa.", "ла льямарон ла дэсима муса", "Түүнийг Аравдугаар муз гэж нэрлэсэн."],
    ],
    [
      ["Sor Juana lived in…", "Сор Хуана… -д амьдарч байсан", ["colonial Mexico (New Spain)", "Seville", "Buenos Aires", "Madrid"], 0],
      ["In the Respuesta a sor Filotea she defended…", "Respuesta a sor Filotea-д тэр… -г хамгаалсан", ["women's right to study", "the Inquisition", "the king's wars", "Góngora's style"], 0],
      ["“Hombres necios que acusáis…” criticises…", "«Hombres necios que acusáis…» нь… -г шүүмжилдэг", ["men's double standards", "the Church", "Spanish kings", "poetry"], 0],
      ["Acusáis is a form of…", "Acusáis бол… хэлбэр", ["vosotros", "ustedes", "vos", "ellos"], 0],
    ],
  ),
  L(
    "sc2-teatro-barroco",
    ["Baroque theatre: Lope and Calderón", "Барокийн театр: Лопе ба Кальдерон"],
    ["Fuenteovejuna and La vida es sueño.", "«Фуэнтэовэхуна» ба «Амьдрал бол зүүд»."],
    24,
    [
      T(
        "Lope de Vega",
        "Лопе де Вега",
        "Lope de Vega (1562–1635) wrote hundreds of plays and created the comedia nueva: three acts, a mix of tragic and comic, verse of many kinds, and stories of honour and love. In Fuenteovejuna a village kills its tyrannical lord; under torture every villager answers the judge the same way:\n«—¿Quién mató al Comendador?\n—Fuenteovejuna, señor.»\nToday “Fuenteovejuna, todos a una” means collective responsibility.",
        "Лопе де Вега (1562–1635) хэдэн зуун жүжиг бичиж, comedia nueva-г бүтээсэн: гурван үзэгдэл, эмгэнэлт ба инээдмийн холимог, олон төрлийн шүлэг, нэр төр, хайрын түүх. Fuenteovejuna-д нэгэн тосгон дарангуйлагч ноёноо хөнөөдөг; эрүүдэн шүүхэд тосгоны хүн бүр шүүгчид адилхан хариулдаг:\n«—¿Quién mató al Comendador? (Командорыг хэн алсан бэ?)\n—Fuenteovejuna, señor.» (Фуэнтэовэхуна, ноёнтон.)\nӨнөөдөр «Fuenteovejuna, todos a una» гэдэг нь хамтын хариуцлагыг илэрхийлдэг.",
      ),
      T(
        "Calderón de la Barca",
        "Кальдерон де ла Барка",
        "In Pedro Calderón de la Barca's La vida es sueño (1635), Prince Segismundo is locked in a tower from birth, then brought to the palace, then made to believe it was all a dream. His monologue:\n«¿Qué es la vida? Un frenesí.\n¿Qué es la vida? Una ilusión,\nuna sombra, una ficción,\ny el mayor bien es pequeño;\nque toda la vida es sueño,\ny los sueños, sueños son.»\n\nIdeas of illusion and impermanence here can be compared with Buddhist ideas familiar in Mongolia.",
        "Педро Кальдерон де ла Баркагийн La vida es sueño (Амьдрал бол зүүд, 1635)-д хунтайж Сехисмундо төрсөн цагаасаа цамхагт хоригдож, дараа нь ордонд авчирч, дараа нь бүгдийг зүүд байсан гэж итгүүлдэг. Түүний монолог:\n«¿Qué es la vida? Un frenesí.\n¿Qué es la vida? Una ilusión,\nuna sombra, una ficción,\ny el mayor bien es pequeño;\nque toda la vida es sueño,\ny los sueños, sueños son.»\n(Амьдрал гэж юу вэ? Галзуурал. Амьдрал гэж юу вэ? Хуурмаг, сүүдэр, зохиомол, хамгийн том сайн нь ч өчүүхэн; учир нь бүх амьдрал зүүд, зүүд бол зүүд л юм.)\n\nЭнд гарч буй хуурмаг, мөнх бусын санааг Монголд танил буддын үзэлтэй харьцуулж болно.",
      ),
    ],
    [
      ["la comedia", "ла комэдиа", "play (Golden Age)", "жүжиг (Алтан зуун)"],
      ["el honor", "эль онор", "honour", "нэр төр"],
      ["el monólogo", "эль монолого", "monologue", "монолог"],
      ["el comendador", "эль комэндадор", "commander (of an order)", "командор"],
      ["la ilusión", "ла илусион", "illusion; hope", "хуурмаг; итгэл найдвар"],
      ["todos a una", "тодос а уна", "all together as one", "бүгд нэг дор"],
    ],
    [
      ["Fuenteovejuna, todos a una.", "фуэнтэовэхуна, тодос а уна", "Фуэнтэовэхуна, бүгд нэг дор."],
      ["Toda la vida es sueño, y los sueños, sueños son.", "тода ла вида эс суэньо, и лос суэньос, суэньос сон", "Бүх амьдрал зүүд, зүүд бол зүүд л юм."],
      ["Lope escribió cientos de comedias.", "лопэ эскрибио сиэнтос дэ комэдиас", "Лопе хэдэн зуун жүжиг бичсэн."],
    ],
    [
      ["“Fuenteovejuna, todos a una” expresses…", "«Fuenteovejuna, todos a una» нь… -г илэрхийлдэг", ["collective responsibility", "individual guilt", "love", "a journey"], 0],
      ["Segismundo is the hero of…", "Сехисмундо бол… -ын баатар", ["La vida es sueño", "Fuenteovejuna", "Don Quijote", "El Buscón"], 0],
      ["The comedia nueva has…", "Comedia nueva нь… -тай", ["three acts and mixed tragic and comic elements", "five acts in prose", "no verse", "only one character"], 0],
      ["In Spanish, ilusión can also mean…", "Испани хэлэнд ilusión нь мөн… гэсэн утгатай", ["hope, excitement", "a magician", "a mistake", "a dream only"], 0],
    ],
  ),
];

/* ───────────── Module 4: Modern literature ───────────── */

const m4 = [
  L(
    "sc2-becquer",
    ["Bécquer and Romanticism", "Беккер ба романтизм"],
    ["“Poesía… eres tú.”", "«Poesía… eres tú.»"],
    22,
    [
      T(
        "The Rimas",
        "Rimas",
        "Gustavo Adolfo Bécquer (1836–1870), from Seville, wrote short, musical poems published after his death as Rimas (1871), and prose legends (Leyendas). His simple, intimate style marks the start of modern Spanish poetry. Rima XXI:\n\n«¿Qué es poesía?, dices mientras clavas\nen mi pupila tu pupila azul.\n¿Qué es poesía? ¿Y tú me lo preguntas?\nPoesía… eres tú.»\n\nRomanticism in Spain also gave José Zorrilla's play Don Juan Tenorio (1844), still performed around 1 November, and the journalist Mariano José de Larra.",
        "Севильягийн Густаво Адольфо Беккер (1836–1870) богино, аялгуулаг шүлэг бичсэн нь түүнийг нас барсны дараа Rimas (1871) нэрээр хэвлэгдсэн, мөн зохиолоор бичсэн домгууд (Leyendas) бий. Түүний энгийн, дотно хэв маяг испанийн орчин үеийн яруу найргийн эхлэлийг тавьдаг. XXI Rima:\n\n«¿Qué es poesía?, dices mientras clavas\nen mi pupila tu pupila azul.\n¿Qué es poesía? ¿Y tú me lo preguntas?\nPoesía… eres tú.»\n(Яруу найраг гэж юу вэ? гэж чи цэнхэр нүдээ миний нүдэнд ширтэн асууна. Яруу найраг гэж юу вэ? Чи надаас асууж байна уу? Яруу найраг… бол чи.)\n\nИспанийн романтизм мөн Хосе Сорильягийн 11-р сарын 1-ний орчим одоо ч тоглогддог Don Juan Tenorio (1844) жүжиг, сэтгүүлч Мариано Хосе де Ларраг төрүүлсэн.",
      ),
    ],
    [
      ["la rima", "ла рима", "rhyme; short poem", "холбоц; богино шүлэг"],
      ["la pupila", "ла пупила", "pupil (of the eye)", "хүүхэн хараа"],
      ["clavar", "клявар", "to fix, nail", "ширтэх, хадах"],
      ["el Romanticismo", "эль романтисисмо", "Romanticism", "романтизм"],
      ["la leyenda", "ла лэенда", "legend", "домог"],
      ["íntimo", "интимо", "intimate", "дотно"],
    ],
    [
      ["Las Rimas se publicaron después de la muerte de Bécquer.", "лас римас сэ публикарон дэспуэс дэ ла муэртэ дэ бэкэр", "Rimas Беккерийг нас барсны дараа хэвлэгдсэн."],
      ["Poesía… eres tú.", "поэсиа… эрэс ту", "Яруу найраг… бол чи."],
      ["El estilo de Bécquer es sencillo e íntimo.", "эль эстило дэ бэкэр эс сэнсильо э интимо", "Беккерийн хэв маяг энгийн, дотно."],
    ],
    [
      ["Bécquer's Rimas were published…", "Беккерийн Rimas…", ["after his death, in 1871", "in 1605", "in 1928", "in his childhood"], 0],
      ["Rima XXI answers “What is poetry?” with…", "XXI Rima «Яруу найраг гэж юу вэ?»-д… гэж хариулдаг", ["“you”", "“the sea”", "“death”", "“Spain”"], 0],
      ["Don Juan Tenorio is by…", "Don Juan Tenorio-г… бичсэн", ["José Zorrilla", "Bécquer", "Larra", "Lorca"], 0],
      ["“Dices mientras clavas en mi pupila tu pupila azul” describes…", "«Dices mientras clavas en mi pupila tu pupila azul» нь… -г дүрсэлнэ", ["someone looking into his eyes", "a nail", "a blue sky", "a school"], 0],
    ],
  ),
  L(
    "sc2-ruben-dario",
    ["Rubén Darío and Modernismo", "Рубен Дарио ба модернизм"],
    ["The poet from Nicaragua who renewed the language.", "Хэлийг шинэчилсэн Никарагуагийн яруу найрагч."],
    22,
    [
      T(
        "Modernismo",
        "Модернизм",
        "Rubén Darío (1867–1916), from Nicaragua, led Modernismo, the first literary movement born in Latin America that changed literature in Spain too. His book Azul… (1888) and later Prosas profanas and Cantos de vida y esperanza brought French Symbolist music, swans, princesses and new rhythms into Spanish verse.\n\nFrom “Canción de otoño en primavera”:\n«Juventud, divino tesoro,\n¡ya te vas para no volver!\nCuando quiero llorar, no lloro…\ny a veces lloro sin querer.»\n\nNote: Spanish Modernismo (≈1885–1915) is not the same as English “Modernism”; it is closer to Symbolism and Parnassianism.",
        "Никарагуагийн Рубен Дарио (1867–1916) Латин Америкт үүсч, Испанийн уран зохиолыг ч өөрчилсөн анхны урсгал Modernismo-г тэргүүлсэн. Түүний Azul… (1888), дараа нь Prosas profanas, Cantos de vida y esperanza номууд испани шүлэгт францын симболизмын аялгуу, хун, гүнж, шинэ хэмнэлийг авчирсан.\n\n«Хаврын намрын дуу»-наас:\n«Juventud, divino tesoro,\n¡ya te vas para no volver!\nCuando quiero llorar, no lloro…\ny a veces lloro sin querer.»\n(Залуу нас, тэнгэрлэг эрдэнэ, буцаж ирэхгүйгээр одож байна! Уйлмаар байхад уйлдаггүй… заримдаа хүсээгүй байхдаа уйлдаг.)\n\nАнхаар: испанийн Modernismo (≈1885–1915) англи «Modernism»-тэй адил биш; симболизм, парнасизмд ойр.",
      ),
    ],
    [
      ["el modernismo", "эль модэрнисмо", "Modernismo (movement)", "модернизм (урсгал)"],
      ["el tesoro", "эль тэсоро", "treasure", "эрдэнэ"],
      ["la juventud", "ла хувэнтуд", "youth", "залуу нас"],
      ["el cisne", "эль сиснэ", "swan", "хун"],
      ["el ritmo", "эль ритмо", "rhythm", "хэмнэл"],
      ["renovar", "рэновар", "to renew", "шинэчлэх"],
    ],
    [
      ["Juventud, divino tesoro, ya te vas para no volver.", "хувэнтуд, дивино тэсоро, я тэ вас пара но вольвэр", "Залуу нас, тэнгэрлэг эрдэнэ, буцаж ирэхгүйгээр одож байна."],
      ["Darío renovó el ritmo de la poesía en español.", "дарио рэново эль ритмо дэ ла поэсиа эн эспаньоль", "Дарио испани яруу найргийн хэмнэлийг шинэчилсэн."],
      ["El cisne es un símbolo del modernismo.", "эль сиснэ эс ун симболо дэль модэрнисмо", "Хун бол модернизмын бэлгэ тэмдэг."],
    ],
    [
      ["Rubén Darío was from…", "Рубен Дарио… -аас гаралтай", ["Nicaragua", "Spain", "Argentina", "Cuba"], 0],
      ["Azul… was published in…", "Azul…… онд хэвлэгдсэн", ["1888", "1605", "1967", "1936"], 0],
      ["Hispanic Modernismo is closest to…", "Испани хэлний модернизм… -д хамгийн ойр", ["French Symbolism", "English Modernism", "Realism", "Surrealism"], 0],
      ["A typical Modernista symbol is…", "Модернизмын түгээмэл бэлгэ тэмдэг…", ["the swan", "the tractor", "the factory", "the computer"], 0],
    ],
  ),
  L(
    "sc2-generacion-del-98",
    ["1898: Unamuno and Valle-Inclán", "1898: Унамуно ба Валье-Инклан"],
    ["Losing an empire, inventing the nivola and the esperpento.", "Эзэнт гүрнээ алдах, nivola ба esperpento-г бүтээх."],
    23,
    [
      T(
        "After the Disaster",
        "Гамшгийн дараа",
        "In 1898 Spain lost Cuba, Puerto Rico and the Philippines in the war with the United States — “el Desastre”. A group of writers, later called the Generación del 98, asked what Spain was and looked for its essence in the landscape of Castile.\n• Miguel de Unamuno (1864–1936), philosopher and novelist, wrote about faith, doubt and death (Del sentimiento trágico de la vida). In his novel Niebla (1914), which he called a nivola, the hero Augusto visits Unamuno himself to argue against his fate — a century before “meta” fiction was fashionable.\n• Ramón del Valle-Inclán (1866–1936) invented the esperpento in Luces de bohemia (1920/1924): reality deformed as in a concave mirror, because “Spain is a grotesque deformation of European civilisation”.",
        "1898 онд Испани АНУ-тай хийсэн дайнд Куба, Пуэрто-Рико, Филиппиныг алдсан — «el Desastre» (Гамшиг). Хожим Generación del 98 гэж нэрлэгдсэн зохиолчид Испани гэж юу вэ гэж асууж, түүний мөн чанарыг Кастилийн байгальд хайсан.\n• Философич, зохиолч Мигель де Унамуно (1864–1936) итгэл, эргэлзээ, үхлийн тухай бичсэн (Del sentimiento trágico de la vida). Nivola гэж нэрлэсэн Niebla (Манан, 1914) романд баатар Аугусто хувь заяаныхаа эсрэг маргахаар Унамуног өөрийг нь зорин очдог — «мета» уран зохиол моодонд орохоос зуун жилийн өмнө.\n• Рамон дель Валье-Инклан (1866–1936) Luces de bohemia (1920/1924)-д esperpento-г бүтээсэн: бодит байдлыг хотгор толинд мэт гажуудуулсан, учир нь «Испани бол Европын соёл иргэншлийн гротеск гажуудал».",
      ),
    ],
    [
      ["el Desastre del 98", "эль дэсастрэ дэль новэнта и очо", "the Disaster of 1898", "1898 оны гамшиг"],
      ["la nivola", "ла нивола", "Unamuno's “nivola”", "Унамуногийн «нивола»"],
      ["el esperpento", "эль эспэрпэнто", "grotesque distortion (Valle-Inclán)", "гротеск гажуудал"],
      ["la niebla", "ла ниэбла", "fog", "манан"],
      ["deformar", "дэформар", "to distort", "гажуудуулах"],
      ["la esencia", "ла эсэнсиа", "essence", "мөн чанар"],
    ],
    [
      ["En 1898 España perdió sus últimas colonias en América y Asia.", "эн миль очосиэнтос новэнта и очо эспанья пэрдио сус ультимас колониас эн амэрика и асиа", "1898 онд Испани Америк, Ази дахь сүүлчийн колониудаа алдсан."],
      ["En Niebla, el personaje discute con su autor.", "эн ниэбла, эль пэрсонахэ дискутэ кон су аутор", "«Манан»-д дүр зохиогчтойгоо маргадаг."],
      ["El esperpento deforma la realidad como un espejo cóncavo.", "эль эспэрпэнто дэформа ла рэалидад комо ун эспэхо конкаво", "Esperpento бодит байдлыг хотгор толь шиг гажуудуулдаг."],
    ],
    [
      ["In 1898 Spain lost…", "1898 онд Испани… алдсан", ["Cuba, Puerto Rico and the Philippines", "Mexico", "Andalusia", "Argentina"], 0],
      ["In Niebla, Augusto…", "«Манан»-д Аугусто…", ["argues with the author Unamuno", "becomes king", "travels to the Moon", "never speaks"], 0],
      ["The esperpento was created by…", "Esperpento-г… бүтээсэн", ["Valle-Inclán", "Unamuno", "Machado", "Bécquer"], 0],
      ["“Espejo cóncavo” means…", "«Espejo cóncavo» гэдэг нь…", ["concave mirror", "broken mirror", "flat mirror", "window"], 0],
    ],
  ),
  L(
    "sc2-poesia-latinoamericana",
    ["Latin American poetry and the Nobel", "Латин Америкийн яруу найраг ба Нобель"],
    ["Mistral, Neruda, Paz and Borges — summarised, not quoted.", "Мистраль, Неруда, Пас, Борхес — иш татахгүйгээр."],
    22,
    [
      T(
        "Four names",
        "Дөрвөн нэр",
        "• Gabriela Mistral (Chile, 1889–1957) — a teacher and poet who wrote about children, motherhood and loss; in 1945 she became the first Latin American to win the Nobel Prize in Literature.\n• Pablo Neruda (Chile, 1904–1973) — from the love poems of Veinte poemas de amor y una canción desesperada (1924) to the epic Canto general (1950) about the history of the Americas; Nobel 1971.\n• Octavio Paz (Mexico, 1914–1998) — poet and essayist; El laberinto de la soledad (1950) examines Mexican identity; Nobel 1990.\n• Jorge Luis Borges (Argentina, 1899–1986) — short stories of labyrinths, mirrors, infinite libraries and time, collected in Ficciones (1944) and El Aleph (1949). He never received the Nobel, a famous omission.\n\nWriting about literature at C2: El poemario explora…, La crítica ha señalado…, Su obra oscila entre… y…",
        "• Габриэла Мистраль (Чили, 1889–1957) — хүүхэд, эх хүн, алдагдлын тухай бичсэн багш, яруу найрагч; 1945 онд Латин Америкаас Уран зохиолын Нобелийн шагнал хүртсэн анхны хүн болсон.\n• Пабло Неруда (Чили, 1904–1973) — Veinte poemas de amor y una canción desesperada (Хорин хайрын шүлэг, нэгэн цөхрөлийн дуу, 1924)-ын хайрын шүлгээс Америк тивийн түүхийн тухай Canto general (1950) туульс хүртэл; Нобель 1971.\n• Октавио Пас (Мексик, 1914–1998) — яруу найрагч, эссэч; El laberinto de la soledad (Ганцаардлын төөрдөг байшин, 1950) Мексикийн өвөрмөц байдлыг судалдаг; Нобель 1990.\n• Хорхе Луис Борхес (Аргентин, 1899–1986) — төөрдөг байшин, толь, хязгааргүй номын сан, цаг хугацааны тухай өгүүллэгүүд, Ficciones (1944), El Aleph (1949)-д цуглуулсан. Нобелийн шагнал хэзээ ч аваагүй нь алдартай орхигдол.\n\nC2 түвшинд уран зохиолын тухай бичих: El poemario explora…, La crítica ha señalado…, Su obra oscila entre… y…",
      ),
    ],
    [
      ["el poemario", "эль поэмарио", "collection of poems", "шүлгийн түүвэр"],
      ["el ensayo", "эль энсайо", "essay", "эссэ"],
      ["el laberinto", "эль лабэринто", "labyrinth", "төөрдөг байшин"],
      ["la omisión", "ла омисион", "omission", "орхигдол"],
      ["oscilar", "осилар", "to oscillate", "хэлбэлзэх"],
      ["el cuento", "эль куэнто", "short story", "өгүүллэг"],
    ],
    [
      ["Gabriela Mistral fue la primera latinoamericana en ganar el Nobel de Literatura.", "габриэла мистраль фуэ ла примэра латиноамэрикана эн ганар эль нобэль дэ литэратура", "Габриэла Мистраль Уран зохиолын Нобель хүртсэн анхны Латин Америк хүн."],
      ["Los cuentos de Borges están llenos de laberintos y espejos.", "лос куэнтос дэ борхэс эстан льенос дэ лабэринтос и эспэхос", "Борхесийн өгүүллэгүүд төөрдөг байшин, толиор дүүрэн."],
      ["Su obra oscila entre la poesía amorosa y la política.", "су обра осила энтрэ ла поэсиа амороса и ла политика", "Түүний бүтээл хайрын яруу найраг, улс төрийн хооронд хэлбэлздэг."],
    ],
    [
      ["The first Latin American Nobel laureate in Literature was…", "Латин Америкаас Уран зохиолын Нобель хүртсэн анхны хүн…", ["Gabriela Mistral", "Pablo Neruda", "Octavio Paz", "Borges"], 0],
      ["El laberinto de la soledad is by…", "El laberinto de la soledad-г… бичсэн", ["Octavio Paz", "Borges", "Neruda", "Rulfo"], 0],
      ["Borges is known for…", "Борхес… -ээрээ алдартай", ["short stories about labyrinths and infinity", "long realist novels", "theatre", "love songs"], 0],
      ["Un poemario is…", "Un poemario бол…", ["a collection of poems", "a poet", "a single verse", "a dictionary"], 0],
    ],
  ),
  L(
    "sc2-literatura-actual",
    ["Literature today", "Өнөөгийн уран зохиол"],
    ["Bolaño, Poniatowska and the new voices — and the Premio Cervantes.", "Боланьо, Пониатовска ба шинэ дуу хоолой — Сервантесийн шагнал."],
    22,
    [
      T(
        "After the Boom",
        "«Бум»-ын дараа",
        "• Roberto Bolaño (Chile, 1953–2003) — Los detectives salvajes (1998) and 2666 (published after his death in 2004) are huge, fragmented novels about poets, violence and Latin America.\n• Elena Poniatowska (Mexico, born 1932) — journalism and testimony: La noche de Tlatelolco (1971) collects voices of the 1968 student massacre. She received the Premio Cervantes in 2013.\n• A new generation, many of them women, writes horror, the fantastic and stories of violence and the body — for example the Argentines Mariana Enriquez and Samanta Schweblin, whose work has been translated widely.\n• In Spain, the memory of the Civil War and the economic crisis are major themes.\n\nThe Premio Miguel de Cervantes, awarded since 1976, is the most prestigious prize for a lifetime of work in Spanish. It is given in Alcalá de Henares, Cervantes's birthplace.",
        "• Роберто Боланьо (Чили, 1953–2003) — Los detectives salvajes (Зэрлэг мөрдөгчид, 1998), 2666 (нас барсны дараа 2004 онд хэвлэгдсэн) нь яруу найрагчид, хүчирхийлэл, Латин Америкийн тухай асар том, хэсэгчилсэн роман.\n• Елена Пониатовска (Мексик, 1932 онд төрсөн) — сэтгүүл зүй, гэрчлэл: La noche de Tlatelolco (Тлателолкогийн шөнө, 1971) 1968 оны оюутны аллагын дуу хоолойг цуглуулсан. 2013 онд Сервантесийн шагнал хүртсэн.\n• Шинэ үе, олонх нь эмэгтэйчүүд, аймшиг, уран зөгнөл, хүчирхийлэл, биеийн тухай бичдэг — жишээ нь бүтээл нь өргөн орчуулагдсан аргентин Мариана Энрикес, Саманта Швеблин.\n• Испанид Иргэний дайны дурсамж, эдийн засгийн хямрал гол сэдэв.\n\n1976 оноос олгож буй Premio Miguel de Cervantes бол испани хэл дээрх насан туршийн бүтээлд олгодог хамгийн нэр хүндтэй шагнал. Сервантесийн төрсөн нутаг Алкала де Энарест гардуулдаг.",
      ),
      N("A C2 reading habit: one contemporary novel a month, in the original, chosen from a different country each time.", "C2 унших дадал: сард нэг орчин үеийн романыг эх хэлээр нь, удаа бүр өөр орноос сонгон унш."),
    ],
    [
      ["el testimonio", "эль тэстимонио", "testimony", "гэрчлэл"],
      ["fragmentado", "фрагмэнтадо", "fragmented", "хэсэгчилсэн"],
      ["póstumo", "постумо", "posthumous", "нас барсны дараах"],
      ["lo fantástico", "ло фантастико", "the fantastic", "уран зөгнөл"],
      ["la trayectoria", "ла траэктория", "career, body of work", "уран бүтээлийн зам"],
      ["galardonar", "галярдонар", "to award", "шагнах"],
    ],
    [
      ["2666 se publicó de forma póstuma en 2004.", "дос миль сэйсиэнтос сэсэнта и сэйс сэ публико дэ форма постума эн дос миль куатро", "«2666» нас барсны дараа 2004 онд хэвлэгдсэн."],
      ["El Premio Cervantes reconoce toda una trayectoria.", "эль прэмио сэрвантэс рэконосэ тода уна траэктория", "Сервантесийн шагнал бүх уран бүтээлийн замыг үнэлдэг."],
      ["La noche de Tlatelolco es un libro de testimonios.", "ла ночэ дэ тлатэлолко эс ун либро дэ тэстимониос", "«Тлателолкогийн шөнө» бол гэрчлэлийн ном."],
    ],
    [
      ["Los detectives salvajes was written by…", "Los detectives salvajes-г… бичсэн", ["Roberto Bolaño", "Gabriel García Márquez", "Elena Poniatowska", "Octavio Paz"], 0],
      ["The Premio Cervantes is awarded for…", "Сервантесийн шагналыг… олгодог", ["a lifetime of work in Spanish", "one best-selling book", "translation only", "films"], 0],
      ["La noche de Tlatelolco is about…", "La noche de Tlatelolco нь… -ын тухай", ["the 1968 student massacre in Mexico", "the conquest", "a love story", "a football match"], 0],
      ["Póstumo means…", "Póstumo гэдэг нь…", ["after the author's death", "by post", "before the author's birth", "anonymous"], 0],
    ],
  ),
];

export const spanishC2Part2: Module[] = [
  mod(3, "siglo-de-oro", bi("The Golden Age", "Алтан зуун"), bi("Lazarillo, Garcilaso and the sonnet, Góngora and Quevedo, Sor Juana, Lope and Calderón.", "Ласарильо, Гарсиласо ба сонет, Гонгора ба Кеведо, Сор Хуана, Лопе ба Кальдерон."), m3),
  mod(4, "literatura-moderna", bi("Modern literature", "Орчин үеийн уран зохиол"), bi("Bécquer, Rubén Darío, the Generation of '98, Latin American poetry and literature today.", "Беккер, Рубен Дарио, 98 оны үеийнхэн, Латин Америкийн яруу найраг, өнөөгийн уран зохиол."), m4),
];
