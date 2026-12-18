import type { Module } from "../types";
import { FL, mod, N, T } from "./french-common";

/* French — Elementary A2, modules 9–10 (work, studies and free time; review and A2 assessment). For Mongolian speakers. To be checked by a French teacher. */

const m9 = [
  FL(
    "fa2-jobs-and-the-workplace",
    ["Jobs and the workplace", "Мэргэжил ба ажлын байр"],
    ["Say what you do, where you work and what your day involves.", "Юу хийдэг, хаана ажилладаг, өдөр чинь юунаас бүрддэгийг хэлэх."],
    14,
    [
      T(
        "Jobs",
        "Мэргэжил",
        "Remember: no article after être with a job: Je suis infirmière. But: C'est un bon médecin.\nJobs: un(e) ingénieur(e), un(e) informaticien(ne) (IT specialist), un(e) comptable (accountant), un(e) avocat(e) (lawyer), un(e) infirmier / infirmière (nurse), un(e) professeur(e), un(e) vendeur / vendeuse, un(e) serveur / serveuse, un(e) cuisinier / cuisinière, un(e) chauffeur, un(e) agriculteur / agricultrice (farmer), un(e) éleveur / éleveuse (herder).\n• Qu'est-ce que vous faites dans la vie ? — What do you do (for a living)?\n• Je travaille dans une banque / pour une entreprise française / à mon compte (self-employed).\n• Je suis au chômage. (unemployed) Je suis à la retraite. (retired) Je cherche du travail.",
        "Санаарай: être-ийн дараа мэргэжлийн өмнө тийн үг тавихгүй: Je suis infirmière. Гэхдээ: C'est un bon médecin.\нМэргэжил: un(e) ingénieur(e) (инженер), un(e) informaticien(ne) (мэдээллийн технологийн мэргэжилтэн), un(e) comptable (нягтлан), un(e) avocat(e) (хуульч), un(e) infirmier / infirmière (сувилагч), un(e) professeur(e) (багш), un(e) vendeur / vendeuse (худалдагч), un(e) serveur / serveuse (зөөгч), un(e) cuisinier / cuisinière (тогооч), un(e) chauffeur (жолооч), un(e) agriculteur / agricultrice (тариаланч), un(e) éleveur / éleveuse (малчин).\n• Qu'est-ce que vous faites dans la vie ? — Та ямар ажил хийдэг вэ?\n• Je travaille dans une banque / pour une entreprise française / à mon compte (хувиараа).\n• Je suis au chômage. (Би ажилгүй.) Je suis à la retraite. (Би тэтгэвэрт гарсан.) Je cherche du travail. (Ажил хайж байна.)",
      ),
      T(
        "At work",
        "Ажил дээр",
        "le bureau (office; desk), le / la collègue, le / la patron(ne) or le / la chef (boss), la réunion (meeting), le salaire (salary), les horaires (working hours), le contrat (CDI = permanent contract, CDD = fixed-term), les congés (leave), le stage (internship), le télétravail (working from home).",
        "le bureau (оффис; ширээ), le / la collègue (хамтран ажиллагч), le / la patron(ne) эсвэл le / la chef (дарга), la réunion (хурал), le salaire (цалин), les horaires (ажлын цаг), le contrat (CDI = байнгын гэрээ, CDD = хугацаатай гэрээ), les congés (чөлөө), le stage (дадлага), le télétravail (гэрээсээ ажиллах).",
      ),
    ],
    [
      ["l'ingénieur(e)", "лэнжэньөр", "engineer", "инженер"],
      ["l'infirmier / l'infirmière", "лэнфирмье / лэнфирмьер", "nurse", "сувилагч"],
      ["le / la collègue", "лө / ла колэг", "colleague", "хамтран ажиллагч"],
      ["la réunion", "ла рэюньон", "meeting", "хурал"],
      ["le salaire", "лө салэр", "salary", "цалин"],
      ["le télétravail", "лө тэлэтравай", "working from home", "зайнаас ажиллах"],
    ],
    [
      ["Je suis ingénieure dans une entreprise minière.", "жө сүи зэнжэньөр дан зүн нантрөприз миньер", "I'm an engineer (f) in a mining company.", "Би уул уурхайн компанид инженер."],
      ["J'ai une réunion avec mon chef à dix heures.", "жэ үн рэюньон авэк мон шэф а диз өр", "I have a meeting with my boss at ten.", "Арван цагт даргатайгаа хуралтай."],
      ["Le vendredi, je fais du télétravail.", "лө вандрөди, жө фэ дү тэлэтравай", "On Fridays I work from home.", "Баасан гараг бүр би гэрээсээ ажилладаг."],
    ],
    [
      ["“I am a nurse (f)” is…", "“Би сувилагч (эм)” бол…", ["Je suis infirmière.", "Je suis une infirmière de.", "J'ai infirmière."], 0],
      ["“Qu'est-ce que vous faites dans la vie ?” asks about…", "“Qu'est-ce que vous faites dans la vie ?” гэдэг нь… асууж байна", [["your job", "ажил мэргэжил"], ["your life story", "амьдралын түүх"], ["your plans today", "өнөөдрийн төлөвлөгөө"]], 0],
      ["“Je suis au chômage” means…", "“Je suis au chômage” гэдэг нь…", [["I'm unemployed", "би ажилгүй"], ["I'm on holiday", "би амарч байна"], ["I'm at the office", "би оффист байна"]], 0],
      ["A CDI is…", "CDI бол…", [["a permanent work contract", "байнгын хөдөлмөрийн гэрээ"], ["a type of diploma", "дипломын төрөл"], ["a train", "галт тэрэг"]], 0],
    ],
  ),
  FL(
    "fa2-school-and-university",
    ["School, university and exams", "Сургууль, их сургууль, шалгалт"],
    ["Subjects, the French school system and talking about your studies.", "Хичээлүүд, Францын боловсролын тогтолцоо, суралцсан зүйлээ ярих."],
    14,
    [
      T(
        "Studies",
        "Суралцах",
        "The French system: l'école maternelle (3–6), l'école primaire (6–11), le collège (11–15), le lycée (15–18), ending with le baccalauréat (le bac). Then l'université (la licence in 3 years, le master in 2 more, le doctorat) or a grande école (selective schools for engineering, business, administration).\nSubjects: les maths, la physique, la chimie, la biologie, l'histoire-géo, les langues, l'informatique, le droit (law), l'économie, la médecine.\n• Je fais des études de droit. / J'étudie l'informatique. / Je suis en deuxième année de master.\n• passer un examen = to take an exam; réussir un examen = to pass it; rater / échouer à = to fail.\n• Grades in France are out of 20: 10/20 is a pass, 16/20 is excellent.",
        "Францын тогтолцоо: l'école maternelle (3–6 нас, цэцэрлэг), l'école primaire (6–11, бага сургууль), le collège (11–15), le lycée (15–18), le baccalauréat (le bac) шалгалтаар төгсөнө. Дараа нь l'université (la licence 3 жил, le master дахин 2 жил, le doctorat) эсвэл grande école (инженер, бизнес, захиргааны сонгон шалгаруулалттай сургууль).\нХичээлүүд: les maths, la physique, la chimie, la biologie, l'histoire-géo (түүх-газарзүй), les langues (хэл), l'informatique (мэдээлэл зүй), le droit (эрх зүй), l'économie, la médecine (анагаах).\n• Je fais des études de droit. / J'étudie l'informatique. / Je suis en deuxième année de master. (Магистрын хоёрдугаар курст сурдаг.)\n• passer un examen = шалгалт өгөх; réussir un examen = шалгалтад тэнцэх; rater / échouer à = унах.\n• Францад дүнг 20-оос тавьдаг: 10/20 бол тэнцсэн, 16/20 бол маш сайн.",
      ),
      N(
        "False friend: passer un examen means to take an exam, not to pass it. To pass is réussir.",
        "Хуурамч найз: passer un examen бол шалгалт өгөх, тэнцэх биш. Тэнцэх бол réussir.",
      ),
    ],
    [
      ["le lycée", "лө лисэ", "upper secondary school", "ахлах сургууль"],
      ["le bac", "лө бак", "the baccalauréat exam", "бакалавр (төгсөлтийн шалгалт)"],
      ["passer un examen", "пасэ эн нэгзамэн", "to take an exam", "шалгалт өгөх"],
      ["réussir", "рэюсир", "to pass, to succeed", "тэнцэх, амжилт гаргах"],
      ["la note", "ла нот", "grade, mark", "дүн"],
      ["le droit", "лө друа", "law (subject)", "эрх зүй"],
    ],
    [
      ["Je passe mon examen de français la semaine prochaine.", "жө пас мон нэгзамэн дө франсэ ла сөмэн прошэн", "I'm taking my French exam next week.", "Ирэх долоо хоногт франц хэлний шалгалт өгнө."],
      ["Il a réussi son bac avec mention bien.", "иль а рэюси сон бак авэк мансьон бьен", "He passed his bac with distinction.", "Тэр бакалаврын шалгалтдаа сайн дүнтэй тэнцсэн."],
      ["J'ai eu quinze sur vingt en maths.", "жэ ү кэнз сүр вэн ан мат", "I got fifteen out of twenty in maths.", "Би математикт хорноос арван тав авсан."],
    ],
    [
      ["“passer un examen” means…", "“passer un examen” гэдэг нь…", [["to take an exam", "шалгалт өгөх"], ["to pass an exam", "шалгалтад тэнцэх"], ["to skip an exam", "шалгалт алгасах"]], 0],
      ["French students take the bac at the end of…", "Францын сурагчид bac-ыг… төгсгөлд өгдөг", ["le lycée", "le collège", "l'école maternelle"], 0],
      ["French grades are out of…", "Францад дүнг… -оос тавьдаг", ["20", "100", "5"], 0],
    ],
  ),
  FL(
    "fa2-hobbies-faire-and-jouer",
    ["Hobbies: faire du, jouer au, jouer du", "Хобби: faire du, jouer au, jouer du"],
    ["Sports, music and free-time activities with the right verb.", "Спорт, хөгжим, чөлөөт цагийн үйл ажиллагааг зөв үйл үгтэй."],
    14,
    [
      T(
        "Which verb?",
        "Аль үйл үг?",
        "• faire de + sport or activity: faire du vélo, du ski, du yoga, de la natation (swimming), de la danse, de l'équitation (horse riding), du sport.\n• jouer à + game or team sport: jouer au foot, au basket, au tennis, aux échecs (chess), aux cartes, aux jeux vidéo.\n• jouer de + instrument: jouer du piano, de la guitare, du violon, du morin khuur.\nOther hobbies: lire, cuisiner, dessiner, peindre, faire de la photo, faire de la randonnée (hiking), aller à la pêche (fishing), jardiner.\nNegative: de: Je ne fais pas de sport. Je ne joue pas du piano → Je ne joue pas de piano (both are heard).",
        "• faire de + спорт эсвэл үйл ажиллагаа: faire du vélo (дугуй унах), du ski, du yoga, de la natation (усанд сэлэх), de la danse, de l'équitation (морь унах), du sport.\n• jouer à + тоглоом эсвэл багийн спорт: jouer au foot, au basket, au tennis, aux échecs (шатар), aux cartes (хөзөр), aux jeux vidéo.\n• jouer de + хөгжмийн зэмсэг: jouer du piano, de la guitare, du violon, du morin khuur.\нБусад хобби: lire (унших), cuisiner (хоол хийх), dessiner (зурах), peindre (будах), faire de la photo (гэрэл зураг авах), faire de la randonnée (явган аялал), aller à la pêche (загасчлах), jardiner (цэцэрлэгжүүлэх).\нҮгүйсгэл: de: Je ne fais pas de sport. Je ne joue pas du piano → Je ne joue pas de piano (хоёулаа сонсогддог).",
      ),
    ],
    [
      ["faire du vélo", "фэр дү вэло", "to cycle", "дугуй унах"],
      ["faire de l'équitation", "фэр дө лэкитасьон", "to go horse riding", "морь унах"],
      ["jouer au foot", "жуэ о фут", "to play football", "хөл бөмбөг тоглох"],
      ["jouer aux échecs", "жуэ о зэшэк", "to play chess", "шатар тоглох"],
      ["jouer de la guitare", "жуэ дө ла гитар", "to play the guitar", "гитар тоглох"],
      ["la randonnée", "ла рандонэ", "hiking", "явган аялал"],
    ],
    [
      ["En Mongolie, je fais de l'équitation tous les étés.", "ан монголи, жө фэ дө лэкитасьон ту лэ зэтэ", "In Mongolia I go horse riding every summer.", "Монголд би зун бүр морь унадаг."],
      ["Mon frère joue du morin khuur.", "мон фрэр жу дү морин хуур", "My brother plays the morin khuur.", "Ах маань морин хуур тоглодог."],
      ["Tu joues aux échecs ? — Oui, mais je ne joue pas souvent.", "тү жу о зэшэк — уи, мэ жө нө жу па суван", "Do you play chess? — Yes, but I don't play often.", "Чи шатар тоглодог уу? — Тийм, гэхдээ байнга биш."],
    ],
    [
      ["“Je joue ___ tennis.”", "“Je joue ___ tennis.”", ["au", "du", "de la"], 0],
      ["“Elle joue ___ piano.”", "“Elle joue ___ piano.”", ["du", "au", "à la"], 0],
      ["“Nous faisons ___ natation.”", "“Nous faisons ___ natation.”", ["de la", "à la", "du"], 0],
      ["“I don't do sport” is…", "“Би спорт хийдэггүй” бол…", ["Je ne fais pas de sport.", "Je ne fais pas du sport.", "Je fais ne pas sport."], 0],
    ],
  ),
  FL(
    "fa2-giving-opinions",
    ["Giving your opinion", "Санал бодлоо илэрхийлэх"],
    ["Je trouve que, à mon avis, c'est génial / nul — and agreeing or not.", "Je trouve que, à mon avis, c'est génial / nul — санал нийлэх, эс нийлэх."],
    14,
    [
      T(
        "Saying what you think",
        "Бодсоноо хэлэх",
        "• Je pense que… / Je trouve que… / À mon avis, … (In my opinion)\n• Positive: C'est génial / super / chouette / passionnant / drôle / magnifique.\n• Negative: C'est nul (rubbish) / ennuyeux (boring) / bête (stupid) / trop long.\n• Neutral: C'est pas mal (not bad). Ça dépend.\n• Agree: Je suis d'accord (avec toi). Tu as raison (you're right). Moi aussi / Moi non plus (me neither).\n• Disagree: Je ne suis pas d'accord. Tu as tort (you're wrong) — careful, it can sound strong. Softer: Je ne sais pas… Pas vraiment.\nGive a reason: parce que…, car… Example: J'ai adoré ce film parce que les acteurs sont excellents.",
        "• Je pense que… / Je trouve que… / À mon avis, … (Миний бодлоор)\n• Эерэг: C'est génial / super / chouette / passionnant / drôle / magnifique. (Гайхалтай / гоё / сонирхолтой / хөгжилтэй / үзэсгэлэнтэй.)\n• Сөрөг: C'est nul (дэмий) / ennuyeux (уйтгартай) / bête (тэнэг) / trop long (хэт урт).\n• Саармаг: C'est pas mal (муугүй). Ça dépend (Шалтгаална).\n• Санал нийлэх: Je suis d'accord (avec toi). Tu as raison (чиний зөв). Moi aussi (Би ч бас) / Moi non plus (Би ч бас үгүй).\n• Эс нийлэх: Je ne suis pas d'accord. Tu as tort (чи буруу) — болгоомжтой, хатуу сонсогдож болно. Зөөлөн: Je ne sais pas… Pas vraiment (тийм ч биш).\нШалтгаан хэлэх: parce que…, car… Жишээ: J'ai adoré ce film parce que les acteurs sont excellents.",
      ),
    ],
    [
      ["à mon avis", "а мон нави", "in my opinion", "миний бодлоор"],
      ["génial(e)", "жэньяль", "great, brilliant", "гайхалтай"],
      ["nul / nulle", "нүль", "rubbish, useless", "дэмий, муу"],
      ["ennuyeux / ennuyeuse", "аннюийө / аннюийөз", "boring", "уйтгартай"],
      ["avoir raison / tort", "авуар рэзон / тор", "to be right / wrong", "зөв / буруу байх"],
      ["moi non plus", "муа нон плю", "me neither", "би ч бас үгүй"],
    ],
    [
      ["À mon avis, ce restaurant est trop cher.", "а мон нави, сө рэсторан э тро шэр", "In my opinion this restaurant is too expensive.", "Миний бодлоор энэ ресторан хэт үнэтэй."],
      ["Je trouve que le film est un peu long.", "жө трув кө лө фильм э тэн пө лон", "I find the film a bit long.", "Кино жаахан урт санагдсан."],
      ["Je n'aime pas le jazz. — Moi non plus.", "жө нэм па лө джаз — муа нон плю", "I don't like jazz. — Me neither.", "Би жазд дургүй. — Би ч бас."],
    ],
    [
      ["“C'est nul” means…", "“C'est nul” гэдэг нь…", [["it's rubbish", "дэмий юм"], ["it's zero", "тэг"], ["it's new", "шинэ"]], 0],
      ["“J'adore Paris.” — “Me too.”", "“J'adore Paris.” — “Би ч бас.”", ["Moi aussi.", "Moi non plus.", "Moi de même pas."], 0],
      ["“Tu as raison” means…", "“Tu as raison” гэдэг нь…", [["you're right", "чиний зөв"], ["you have a reason", "чамд шалтгаан бий"], ["you're wrong", "чи буруу"]], 0],
      ["“ennuyeux” means…", "“ennuyeux” гэдэг нь…", [["boring", "уйтгартай"], ["annoyed", "бухимдсан"], ["exciting", "сэтгэл хөдөлгөм"]], 0],
    ],
  ),
  FL(
    "fa2-conversation-job-interview",
    ["Conversation: a short job interview", "Яриа: товч ажлын ярилцлага"],
    ["Listen to Temuujin applying for a summer job in a hotel.", "Тэмүүжин зочид буудалд зуны ажилд орохоор ярилцлага өгч буйг сонс."],
    16,
    [
      T(
        "Un entretien",
        "Ярилцлага",
        "Directrice : Bonjour, asseyez-vous. Présentez-vous, s'il vous plaît.\nTemuujin : Bonjour, Madame. Je m'appelle Temuujin, j'ai vingt-deux ans et je suis mongol. Je suis étudiant en tourisme à Toulouse.\nDirectrice : Pourquoi voulez-vous travailler dans notre hôtel ?\nTemuujin : J'aime le contact avec les clients et je voudrais améliorer mon français. L'été dernier, j'ai travaillé dans un camp de yourtes près de Kharkhorin : j'ai accueilli des touristes français et allemands.\nDirectrice : Très bien. Quelles langues parlez-vous ?\nTemuujin : Le mongol, l'anglais, le russe et le français. Je parle aussi un peu allemand.\nDirectrice : Vous savez utiliser un logiciel de réservation ?\nTemuujin : Oui, j'en ai utilisé un au camp.\nDirectrice : Vous êtes disponible quand ?\nTemuujin : Du premier juillet au trente et un août.\nDirectrice : Parfait. Nous allons vous rappeler la semaine prochaine.\nTemuujin : Merci beaucoup, Madame. Au revoir.",
        "Захирал: Сайн байна уу, сууна уу. Өөрийгөө танилцуулна уу.\нТэмүүжин: Сайн байна уу, хатагтай. Намайг Тэмүүжин гэдэг, хорин хоёр настай, монгол хүн. Тулузад аялал жуулчлалын чиглэлээр суралцдаг.\нЗахирал: Яагаад манай буудалд ажиллахыг хүсэж байна вэ?\нТэмүүжин: Би үйлчлүүлэгчидтэй харилцах дуртай бөгөөд франц хэлээ сайжруулмаар байна. Өнгөрсөн зун Хархорины ойролцоох гэр буудалд ажиллаж, франц, герман жуулчдыг хүлээн авсан.\нЗахирал: Сайн байна. Ямар хэлээр ярьдаг вэ?\нТэмүүжин: Монгол, англи, орос, франц. Мөн бага зэрэг герман хэлээр ярьдаг.\нЗахирал: Захиалгын программ хэрэглэж чадах уу?\нТэмүүжин: Тийм, гэр буудалд нэгийг хэрэглэж байсан.\нЗахирал: Хэзээ боломжтой вэ?\нТэмүүжин: 7-р сарын 1-нээс 8-р сарын 31 хүртэл.\нЗахирал: Төгс. Ирэх долоо хоногт тан руу эргэж залгана.\нТэмүүжин: Их баярлалаа, хатагтай. Баяртай.",
      ),
    ],
    [
      ["l'entretien (m)", "лантрөтьен", "(job) interview", "ярилцлага"],
      ["améliorer", "амэльорэ", "to improve", "сайжруулах"],
      ["accueillir", "акөйир", "to welcome", "хүлээн авах"],
      ["le logiciel", "лө ложисьель", "software", "программ хангамж"],
      ["disponible", "диспонибль", "available", "боломжтой, завтай"],
      ["rappeler", "раплэ", "to call back", "эргэж залгах"],
    ],
    [
      ["Présentez-vous, s'il vous plaît.", "прэзантэ-ву, силь ву плэ", "Please introduce yourself.", "Өөрийгөө танилцуулна уу."],
      ["L'été dernier, j'ai travaillé dans un camp de yourtes.", "лэтэ дэрнье, жэ травайе дан зэн кан дө юрт", "Last summer I worked in a ger camp.", "Өнгөрсөн зун би гэр буудалд ажилласан."],
      ["Je suis disponible du premier juillet au trente et un août.", "жө сүи диспонибль дү прөмье жюийе о трант э эн ут", "I'm available from 1 July to 31 August.", "Би 7-р сарын 1-нээс 8-р сарын 31 хүртэл боломжтой."],
    ],
    [
      ["What does Temuujin study?", "Тэмүүжин юу сурдаг вэ?", [["tourism", "аялал жуулчлал"], ["medicine", "анагаах ухаан"], ["law", "эрх зүй"]], 0],
      ["What did he do last summer?", "Өнгөрсөн зун тэр юу хийсэн бэ?", [["he worked in a ger camp", "гэр буудалд ажилласан"], ["he studied in Toulouse", "Тулузад суралцсан"], ["he travelled in Germany", "Германаар аялсан"]], 0],
      ["“j'en ai utilisé un” — “en” refers to…", "“j'en ai utilisé un” — “en” нь… -ийг заана", [["booking software", "захиалгын программ"], ["languages", "хэлнүүд"], ["tourists", "жуулчид"]], 0],
      ["When is he available?", "Тэр хэзээ боломжтой вэ?", [["July and August", "7, 8-р сард"], ["only in July", "зөвхөн 7-р сард"], ["all year", "жилийн турш"]], 0],
    ],
  ),
];

const m10 = [
  FL(
    "fa2-review-grammar",
    ["Review: present, past and future", "Давтлага: одоо, өнгөрсөн, ирээдүй"],
    ["Choose the right tense and the right helping verb.", "Зөв цаг, зөв туслах үйл үгийг сонгох."],
    16,
    [
      T(
        "Three times",
        "Гурван цаг",
        "• Present — habits and now: Je travaille à Paris. Je me lève à 7 h.\n• Passé composé — finished actions: Hier, j'ai travaillé jusqu'à 20 h. Je me suis levé tard. Elle est partie.\n  avoir for most verbs; être for the “house” verbs and all reflexive verbs (with agreement).\n• Near future — plans: Demain, je vais travailler à la maison. Je vais me lever tôt.\n\nPronouns before the verb: le, la, les (direct), lui, leur (à + person), y (place), en (quantity). In the passé composé they go before avoir / être: Je l'ai vu. Je lui ai parlé. J'y suis allé. J'en ai acheté.",
        "• Одоо цаг — зуршил ба одоо: Je travaille à Paris. Je me lève à 7 h.\n• Passé composé — дууссан үйлдэл: Hier, j'ai travaillé jusqu'à 20 h. Je me suis levé tard. Elle est partie.\n  ихэнх үйл үгэнд avoir; «байшингийн» үйл үг болон бүх өөртөө чиглэсэн үйл үгэнд être (зохицолтой).\n• Ойрын ирээдүй — төлөвлөгөө: Demain, je vais travailler à la maison. Je vais me lever tôt.\n\нҮйл үгийн өмнөх төлөөний үгс: le, la, les (шууд), lui, leur (à + хүн), y (газар), en (хэмжээ). Passé composé-д avoir / être-ийн өмнө орно: Je l'ai vu. Je lui ai parlé. J'y suis allé. J'en ai acheté.",
      ),
    ],
    [
      ["avant", "аван", "before", "өмнө"],
      ["après", "апрэ", "after", "дараа"],
      ["pendant", "пандан", "during, for", "турш, үеэр"],
      ["depuis", "дөпюи", "since, for", "…-аас хойш"],
      ["bientôt", "бьенто", "soon", "удахгүй"],
      ["maintenant", "мэнтөнан", "now", "одоо"],
    ],
    [
      ["J'habite à Lyon depuis deux ans.", "жабит а лион дөпюи дө зан", "I've been living in Lyon for two years.", "Би Лионд хоёр жил амьдарч байна."],
      ["Hier, je lui ai envoyé un message.", "ийер, жө люи э анвуайе эн мэсаж", "Yesterday I sent him/her a message.", "Өчигдөр би түүнд мессеж илгээсэн."],
      ["Ce soir, on va y aller ensemble.", "сө суар, он ва и алэ ансамбль", "Tonight we're going to go there together.", "Өнөө орой бид тийшээ хамт явна."],
    ],
    [
      ["“Hier, nous ___ allés au cinéma.”", "“Hier, nous ___ allés au cinéma.”", ["sommes", "avons", "allons"], 0],
      ["“Demain, je ___ me reposer.”", "“Demain, je ___ me reposer.”", ["vais", "suis", "ai"], 0],
      ["“Tu as vu Marie ?” — “Oui, je ___ ai vue.”", "“Tu as vu Marie ?” — “Oui, je ___ ai vue.”", ["l'", "lui", "y"], 0],
      ["“Elle ___ levée à 6 heures.”", "“Elle ___ levée à 6 heures.”", ["s'est", "a", "se va"], 0],
      ["“J'habite ici ___ trois ans.” (and still do)", "“J'habite ici ___ trois ans.” (одоо ч)", ["depuis", "il y a", "pendant"], 0],
    ],
  ),
  FL(
    "fa2-review-vocabulary",
    ["Review: the key words of A2", "Давтлага: A2-ын гол үгс"],
    ["Shopping, food, family, travel, health and work in one lesson.", "Дэлгүүр, хоол, гэр бүл, аялал, эрүүл мэнд, ажлыг нэг хичээлд."],
    14,
    [
      T(
        "Word families",
        "Үгийн бүлгүүд",
        "Group new words by theme and learn them with their article:\n• Shopping: la taille, la pointure, essayer, les soldes, le ticket, rembourser.\n• Food: le plat du jour, l'addition, salé, sucré, mélanger, faire cuire.\n• People: les cheveux, les yeux, gentil, drôle, s'entendre avec, se marier.\n• Travel: la voie, la correspondance, en retard, au bout de, en face de.\n• Health: avoir mal à, la fièvre, l'ordonnance, le médecin, les pompiers.\n• Work: le salaire, la réunion, le télétravail, passer / réussir un examen.\nTip: write each word on a card with a sentence about your own life: Je fais du 40. J'ai les yeux noirs.",
        "Шинэ үгсийг сэдвээр нь бүлэглэж, тийн үгтэй нь цээжил:\n• Дэлгүүр: la taille, la pointure, essayer, les soldes, le ticket, rembourser.\n• Хоол: le plat du jour, l'addition, salé, sucré, mélanger, faire cuire.\n• Хүмүүс: les cheveux, les yeux, gentil, drôle, s'entendre avec, se marier.\n• Аялал: la voie, la correspondance, en retard, au bout de, en face de.\n• Эрүүл мэнд: avoir mal à, la fièvre, l'ordonnance, le médecin, les pompiers.\n• Ажил: le salaire, la réunion, le télétravail, passer / réussir un examen.\нЗөвлөгөө: үг бүрийг өөрийн амьдралын тухай өгүүлбэртэй хамт карт дээр бич: Je fais du 40. J'ai les yeux noirs.",
      ),
    ],
    [
      ["la taille", "ла тай", "size", "хэмжээ"],
      ["l'addition (f)", "ладисьон", "the bill", "тооцоо"],
      ["la correspondance", "ла корэспонданс", "connection", "шилжилт"],
      ["l'ordonnance (f)", "лордонанс", "prescription", "жор"],
      ["s'entendre avec", "сантандр авэк", "to get on with", "…-тэй таарах"],
      ["réussir", "рэюсир", "to pass, succeed", "тэнцэх"],
    ],
    [
      ["Je fais du 38 et je fais du 40 en pointure.", "жө фэ дү трант-уит э жө фэ дү карант ан пуэнтүр", "I'm a size 38 and I take size 40 shoes.", "Би 38 хэмжээтэй хувцас, 40 размерын гутал өмсдөг."],
      ["J'ai raté ma correspondance à Lyon.", "жэ ратэ ма корэспонданс а лион", "I missed my connection in Lyon.", "Би Лионд шилжих галт тэрэгнээсээ хоцорсон."],
      ["Le médecin m'a fait une ordonnance.", "лө мэдсэн ма фэ үн нордонанс", "The doctor wrote me a prescription.", "Эмч надад жор бичиж өгсөн."],
    ],
    [
      ["Which word belongs to health?", "Аль үг эрүүл мэндэд хамаарах вэ?", ["l'ordonnance", "la pointure", "la correspondance"], 0],
      ["“la pointure” is…", "“la pointure” бол…", [["shoe size", "гутлын размер"], ["a painting", "зураг"], ["a bill", "тооцоо"]], 0],
      ["“rembourser” means…", "“rembourser” гэдэг нь…", [["to refund", "мөнгө буцаах"], ["to repeat", "давтах"], ["to book", "захиалах"]], 0],
      ["“le plat du jour” belongs to…", "“le plat du jour” нь… сэдэвт хамаарна", [["the restaurant", "ресторан"], ["the station", "буудал"], ["the doctor", "эмч"]], 0],
    ],
  ),
  FL(
    "fa2-listening-practice",
    ["Listening practice: three short dialogues", "Сонсгол: гурван богино яриа"],
    ["Listen to each dialogue before reading it, then answer.", "Харилцан яриа бүрийг уншихаасаа өмнө сонсоод хариул."],
    16,
    [
      T(
        "Dialogues",
        "Харилцан яриа",
        "Listen to the example sentences first, then read.\n\n1. — Allô, Sarah ? C'est Baaska. Je suis désolée, je vais être en retard : mon bus est tombé en panne. — Pas de problème, je t'attends au café. — Merci, j'arrive dans vingt minutes.\n\n2. — Bonjour, Monsieur, je voudrais échanger ce pantalon, il est trop petit. — Vous avez le ticket ? — Oui, le voici. — Vous voulez la taille au-dessus ? — Oui, s'il vous plaît, du 42.\n\n3. — Docteur, j'ai mal à la tête et j'ai de la fièvre depuis hier soir. — Vous toussez ? — Un peu. — C'est probablement la grippe. Reposez-vous trois jours et buvez beaucoup d'eau.",
        "Эхлээд жишээ өгүүлбэрүүдийг сонсоод дараа нь унш.\n\n1. — Байна уу, Сара юу? Бааска байна. Уучлаарай, би хоцрох нь: автобус маань эвдэрчихлээ. — Зүгээр, би чамайг кафед хүлээж байя. — Баярлалаа, хорин минутын дараа очно.\n\n2. — Сайн байна уу, ноён, энэ өмдөө солимоор байна, хэт жижиг байна. — Баримт байна уу? — Тийм, энэ байна. — Нэг хэмжээ томыг нь авах уу? — Тийм, 42-ыг.\n\n3. — Эмч ээ, өчигдөр оройноос толгой өвдөж, халуурч байна. — Ханиаж байна уу? — Бага зэрэг. — Томуу байх магадлалтай. Гурван өдөр амарч, их ус уугаарай.",
      ),
    ],
    [
      ["Allô ?", "ало", "Hello? (on the phone)", "Байна уу? (утсаар)"],
      ["tomber en panne", "томбэ ан пан", "to break down", "эвдрэх"],
      ["j'arrive", "жарив", "I'm coming", "очиж байна"],
      ["le voici", "лө вуаси", "here it is", "энэ байна"],
      ["probablement", "пробаблөман", "probably", "магадгүй"],
      ["Pas de problème", "па дө проблэм", "No problem", "Зүгээр, асуудалгүй"],
    ],
    [
      ["Je vais être en retard : mon bus est tombé en panne.", "жө вэ этр ан рөтар : мон бүс э томбэ ан пан", "I'm going to be late: my bus broke down.", "Би хоцрох нь: автобус эвдэрчихлээ."],
      ["Je voudrais échanger ce pantalon, il est trop petit.", "жө вудрэ эшанжэ сө панталон, иль э тро пөти", "I'd like to exchange these trousers, they're too small.", "Энэ өмдөө солимоор байна, хэт жижиг байна."],
      ["J'ai de la fièvre depuis hier soir.", "жэ дө ла фьевр дөпюи ийер суар", "I've had a fever since last night.", "Өчигдөр оройноос халуурч байна."],
    ],
    [
      ["Dialogue 1: why will Baaska be late?", "Яриа 1: Бааска яагаад хоцрох вэ?", [["her bus broke down", "автобус нь эвдэрсэн"], ["she woke up late", "оройтож сэрсэн"], ["she is ill", "өвчтэй"]], 0],
      ["Dialogue 2: what size does the customer want?", "Яриа 2: үйлчлүүлэгч ямар хэмжээ авахыг хүсэж байна вэ?", ["42", "40", "38"], 0],
      ["Dialogue 3: what does the doctor think it is?", "Яриа 3: эмч юу гэж бодож байна вэ?", [["the flu", "томуу"], ["a broken leg", "хөл хугарсан"], ["an allergy", "харшил"]], 0],
      ["Dialogue 3: for how long should the patient rest?", "Яриа 3: өвчтөн хэр удаан амрах ёстой вэ?", [["three days", "гурван өдөр"], ["one week", "нэг долоо хоног"], ["one day", "нэг өдөр"]], 0],
    ],
  ),
  FL(
    "fa2-reading-practice",
    ["Reading practice: a message from Lucie", "Уншлага: Люсигийн захидал"],
    ["Read a longer email using all the tenses of A2.", "A2-ын бүх цагийг хэрэглэсэн урт имэйл унш."],
    16,
    [
      T(
        "Le message de Lucie",
        "Люсигийн захидал",
        "Salut Saraa !\nMerci pour ton message et pour les photos du Naadam : elles sont magnifiques ! Moi, j'ai passé un été très calme. En juillet, je suis allée chez mes grands-parents en Bretagne. On a fait du vélo, j'ai mangé des crêpes tous les jours et je me suis baignée dans la mer, même si l'eau était froide ! En août, j'ai commencé mon nouveau travail à la mairie de Rennes. Mes collègues sont très sympas, mais il y a beaucoup de réunions…\nJ'ai une grande nouvelle : je vais venir en Mongolie l'été prochain ! Je vais prendre l'avion en juin avec mon copain Hugo. Nous voulons voir le désert de Gobi et faire du cheval. Tu peux nous conseiller une agence ? Et est-ce qu'on pourra se voir à Oulan-Bator ?\nJ'ai hâte de te revoir !\nGros bisous,\nLucie",
        "Сайн уу, Сараа!\нЗахидал, Наадмын зургуудад чинь баярлалаа: үнэхээр гоё байна! Миний зун их тайван өнгөрсөн. 7-р сард Бретань дахь өвөө эмээгийндээ очсон. Бид дугуй унаж, би өдөр бүр бин идэж, ус хүйтэн байсан ч далайд сэлсэн! 8-р сард Ренн хотын захиргаанд шинэ ажилдаа орсон. Хамт олон маань их найрсаг, гэхдээ хурал их…\нНадад том мэдээ байна: ирэх зун би Монголд очно! 6-р сард найз залуу Югогийнхоо хамт онгоцоор ниснэ. Бид Говь цөлийг үзэж, морь унамаар байна. Чи бидэнд агентлаг зөвлөж өгөх үү? Улаанбаатарт уулзаж болох уу?\нЧамтай дахин уулзахыг тэсэн ядан хүлээж байна!\нХалуун үнсэлт,\нЛюси",
      ),
    ],
    [
      ["se baigner", "сө бэнье", "to swim, bathe (sea)", "усанд орох"],
      ["la nouvelle", "ла нувэль", "news", "мэдээ"],
      ["conseiller", "консэйе", "to advise, recommend", "зөвлөх"],
      ["l'agence (f)", "лажанс", "agency", "агентлаг"],
      ["avoir hâte de", "авуар ат дө", "to look forward to", "тэсэн ядан хүлээх"],
      ["Gros bisous", "гро бизу", "Lots of love (informal)", "Халуун үнсэлт"],
    ],
    [
      ["Je suis allée chez mes grands-parents en Bretagne.", "жө сүи залэ шэ мэ гран-паран ан брөтань", "I went to my grandparents' in Brittany.", "Би Бретань дахь өвөө эмээгийндээ очсон."],
      ["Je vais venir en Mongolie l'été prochain.", "жө вэ вөнир ан монголи лэтэ прошэн", "I'm going to come to Mongolia next summer.", "Ирэх зун би Монголд очно."],
      ["J'ai hâte de te revoir !", "жэ ат дө тө рөвуар", "I can't wait to see you again!", "Чамтай дахин уулзахыг тэсэн ядан хүлээж байна!"],
    ],
    [
      ["Where did Lucie spend July?", "Люси 7-р сарыг хаана өнгөрөөсөн бэ?", [["at her grandparents' in Brittany", "Бретань дахь өвөө эмээгийндээ"], ["in Mongolia", "Монголд"], ["at the office", "оффист"]], 0],
      ["Where does Lucie work now?", "Люси одоо хаана ажилладаг вэ?", [["at Rennes town hall", "Ренн хотын захиргаанд"], ["in a travel agency", "аялал жуулчлалын агентлагт"], ["in a crêperie", "бингийн газарт"]], 0],
      ["What is her big news?", "Түүний том мэдээ юу вэ?", [["she's coming to Mongolia next summer", "ирэх зун Монголд ирнэ"], ["she's getting married", "гэрлэх гэж байна"], ["she has a new flat", "шинэ байртай болсон"]], 0],
      ["What does she ask Saraa?", "Тэр Сараагаас юу асууж байна вэ?", [["to recommend an agency", "агентлаг зөвлөхийг"], ["to send photos of Paris", "Парисын зураг илгээхийг"], ["to come to Brittany", "Бретаньд ирэхийг"]], 0],
    ],
  ),
  FL(
    "a2-assessment",
    ["A2 assessment", "A2 шалгалт"],
    ["Fifteen questions on the whole level. Pass with 70%.", "Түвшний бүх агуулгаар арван таван асуулт. 70%-иар тэнцэнэ."],
    30,
    [
      T(
        "Before you start",
        "Эхлэхийн өмнө",
        "This assessment covers the passé composé with avoir and être, the near future, reflexive verbs, comparisons, object pronouns (le, la, les, lui, leur, y, en), prepositions with places, and the vocabulary of shopping, food, family, travel, health and work. You can retake it as many times as you like. A score of 70% or more shows you are ready for B1.",
        "Энэ шалгалт avoir, être-тэй passé composé, ойрын ирээдүй, өөртөө чиглэсэн үйл үг, харьцуулалт, тусагдахууны төлөөний үг (le, la, les, lui, leur, y, en), газрын угтвар үг, мөн дэлгүүр, хоол, гэр бүл, аялал, эрүүл мэнд, ажлын үгсийн санг хамарна. Хэдэн ч удаа дахин өгч болно. 70% ба түүнээс дээш оноо нь та B1-д бэлэн гэдгийг харуулна.",
      ),
    ],
    [],
    [],
    [
      ["“Hier, ils ___ un bon film.” (voir)", "“Hier, ils ___ un bon film.” (voir)", ["ont vu", "sont vus", "vont voir"], 0],
      ["“Ma sœur ___ née en 2005.”", "“Ma sœur ___ née en 2005.”", ["est", "a", "va"], 0],
      ["“Ce soir, nous ___ dîner chez Paul.”", "“Ce soir, nous ___ dîner chez Paul.”", ["allons", "sommes", "avons"], 0],
      ["“Je ___ suis couchée à minuit.”", "“Je ___ suis couchée à minuit.”", ["me", "se", "m'ai"], 0],
      ["“Paris est ___ grand que Lyon.”", "“Paris est ___ grand que Lyon.”", ["plus", "le plus", "meilleur"], 0],
      ["“Ce gâteau est ___ que l'autre.” (better)", "“Ce gâteau est ___ que l'autre.” (илүү сайн)", ["meilleur", "mieux", "plus bon"], 0],
      ["“Tu prends la jupe ?” — “Oui, je ___ prends.”", "“Tu prends la jupe ?” — “Oui, je ___ prends.”", ["la", "lui", "en"], 0],
      ["“Tu téléphones à tes parents ?” — “Oui, je ___ téléphone.”", "“Tu téléphones à tes parents ?” — “Oui, je ___ téléphone.”", ["leur", "les", "lui"], 0],
      ["“Tu as des enfants ?” — “Oui, j'___ ai deux.”", "“Tu as des enfants ?” — “Oui, j'___ ai deux.”", ["en", "y", "les"], 0],
      ["“Il habite ___ Japon.”", "“Il habite ___ Japon.”", ["au", "en", "à"], 0],
      ["“I have a sore throat” is…", "“Миний хоолой өвдөж байна” бол…", ["J'ai mal à la gorge.", "J'ai mal au gorge.", "Je suis mal la gorge."], 0],
      ["“Il ne faut pas fumer” means…", "“Il ne faut pas fumer” гэдэг нь…", [["you must not smoke", "тамхи татаж болохгүй"], ["he doesn't smoke", "тэр тамхи татдаггүй"], ["smoking is necessary", "тамхи татах хэрэгтэй"]], 0],
      ["“Je joue ___ guitare.”", "“Je joue ___ guitare.”", ["de la", "à la", "la"], 0],
      ["“passer un examen” means…", "“passer un examen” гэдэг нь…", [["to take an exam", "шалгалт өгөх"], ["to pass an exam", "шалгалтад тэнцэх"], ["to fail an exam", "шалгалтад унах"]], 0],
      ["“J'y suis allé” — “y” means…", "“J'y suis allé” — “y” гэдэг нь…", [["there", "тийшээ"], ["some", "хэдэн"], ["him", "түүнийг"]], 0],
    ],
  ),
];

export const frenchA2Part5: Module[] = [
  mod(9, "work-studies-and-free-time", ["Work, studies and free time", "Ажил, сургууль, чөлөөт цаг"], ["Jobs, school, hobbies, opinions and an interview.", "Мэргэжил, сургууль, хобби, санал бодол, ярилцлага."], m9),
  mod(10, "a2-review-and-assessment", ["Review and A2 assessment", "Давтлага ба A2 шалгалт"], ["Grammar and vocabulary review, listening, reading and the A2 test.", "Дүрэм, үгсийн сангийн давтлага, сонсгол, уншлага, A2 шалгалт."], m10),
];
