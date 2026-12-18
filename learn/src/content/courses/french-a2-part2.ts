import type { Module } from "../types";
import { FL, mod, T } from "./french-common";

/* French — Elementary A2, modules 3–4 (daily routine and reflexive verbs; shopping). For Mongolian speakers. To be checked by a French teacher. */

const m3 = [
  FL(
    "fa2-reflexive-verbs",
    ["Reflexive verbs: se lever, s'habiller", "Өөртөө чиглэсэн үйл үг: se lever, s'habiller"],
    ["Me, te, se, nous, vous, se — actions you do to yourself.", "Me, te, se, nous, vous, se — өөртөө хийдэг үйлдэл."],
    15,
    [
      T(
        "The reflexive pronoun",
        "Өөрийн төлөөний үг",
        "A reflexive verb has an extra pronoun that refers back to the subject, like Mongolian -аа/-ээ (өөрийгөө, биеэ угаах):\nse laver (to wash oneself): je me lave, tu te laves, il/elle se lave, nous nous lavons, vous vous lavez, ils/elles se lavent.\nBefore a vowel: me → m', te → t', se → s': je m'habille, il s'appelle.\n\nDaily-routine verbs: se réveiller (wake up), se lever (get up: je me lève), se doucher, se brosser les dents (brush one's teeth), s'habiller (get dressed), se maquiller, se raser, se dépêcher (hurry), se reposer (rest), se coucher (go to bed), s'endormir (fall asleep).\nNegation: Je ne me lève pas tôt le dimanche.",
        "Өөртөө чиглэсэн үйл үг нь эзэн бие рүүгээ буцаж заадаг нэмэлт төлөөний үгтэй, монгол хэлний -аа/-ээ (өөрийгөө, биеэ угаах) шиг:\nse laver (биеэ угаах): je me lave, tu te laves, il/elle se lave, nous nous lavons, vous vous lavez, ils/elles se lavent.\нЭгшгийн өмнө: me → m', te → t', se → s': je m'habille, il s'appelle.\n\нӨдөр тутмын үйл үгс: se réveiller (сэрэх), se lever (босох: je me lève), se doucher (шүршүүрт орох), se brosser les dents (шүдээ угаах), s'habiller (хувцаслах), se maquiller (будах), se raser (сахлаа хусах), se dépêcher (яарах), se reposer (амрах), se coucher (унтахаар хэвтэх), s'endormir (унтаж орох).\нҮгүйсгэл: Je ne me lève pas tôt le dimanche. (Ням гарагт би эрт босдоггүй.)",
      ),
    ],
    [
      ["se réveiller", "сө рэвэйе", "to wake up", "сэрэх"],
      ["s'habiller", "сабийе", "to get dressed", "хувцаслах"],
      ["se dépêcher", "сө дэпэшэ", "to hurry", "яарах"],
      ["se reposer", "сө рөпозэ", "to rest", "амрах"],
      ["se brosser les dents", "сө бросэ лэ дан", "to brush one's teeth", "шүдээ угаах"],
      ["tôt / tard", "то / тар", "early / late", "эрт / орой"],
    ],
    [
      ["Je me réveille à six heures, mais je me lève à sept heures.", "жө мө рэвэй а сиз өр, мэ жө мө лэв а сэт өр", "I wake up at six, but I get up at seven.", "Би зургаан цагт сэрдэг ч долоон цагт босдог."],
      ["Dépêche-toi, on va être en retard !", "дэпэш-туа, он ва этр ан рөтар", "Hurry up, we're going to be late!", "Яараарай, бид хоцрох нь!"],
      ["Le dimanche, nous nous reposons.", "лө диманш, ну ну рөпозон", "On Sundays we rest.", "Ням гарагт бид амардаг."],
    ],
    [
      ["“Tu ___ lèves à quelle heure ?”", "“Tu ___ lèves à quelle heure ?”", ["te", "se", "me"], 0],
      ["“Ils ___ couchent tard.”", "“Ils ___ couchent tard.”", ["se", "leur", "les"], 0],
      ["“s'habiller” means…", "“s'habiller” гэдэг нь…", [["to get dressed", "хувцаслах"], ["to live", "амьдрах"], ["to wash", "угаах"]], 0],
      ["“I don't get up early” is…", "“Би эрт босдоггүй” бол…", ["Je ne me lève pas tôt.", "Je me ne lève pas tôt.", "Je ne lève me pas tôt."], 0],
    ],
  ),
  FL(
    "fa2-reflexive-past-and-future",
    ["Reflexive verbs in the past and future", "Өөртөө чиглэсэн үйл үг өнгөрсөн ба ирээдүйд"],
    ["Je me suis levée, je vais me coucher, lève-toi !", "Je me suis levée, je vais me coucher, lève-toi !"],
    15,
    [
      T(
        "Past, future, imperative",
        "Өнгөрсөн, ирээдүй, захирах",
        "• Passé composé: all reflexive verbs take être, and the participle agrees: je me suis levé (m) / levée (f), elle s'est habillée, nous nous sommes dépêchés. Negative: Je ne me suis pas réveillé.\n• Near future: the pronoun matches the person and stays before the infinitive: je vais me coucher, tu vas te reposer, nous allons nous promener.\n• Imperative: the pronoun goes after, with a hyphen, and te becomes toi: Lève-toi ! Dépêchez-vous ! Asseyez-vous (sit down). Negative: Ne te lève pas !",
        "• Passé composé: бүх өөртөө чиглэсэн үйл үг être авч, нэр үйл зохицно: je me suis levé (эр) / levée (эм), elle s'est habillée, nous nous sommes dépêchés. Үгүйсгэл: Je ne me suis pas réveillé. (Би сэрээгүй.)\n• Ойрын ирээдүй: төлөөний үг биетэйгээ таарч, тодорхойгүй хэлбэрийн өмнө байна: je vais me coucher, tu vas te reposer, nous allons nous promener.\n• Захирах хэлбэр: төлөөний үг зураасаар ард нь залгагдаж, te нь toi болно: Lève-toi ! (Бос!) Dépêchez-vous ! (Яараарай!) Asseyez-vous (Сууна уу). Үгүйсгэл: Ne te lève pas ! (Бүү бос!)",
      ),
    ],
    [
      ["se promener", "сө промнэ", "to go for a walk", "зугаалах, алхах"],
      ["s'asseoir", "сасуар", "to sit down", "суух"],
      ["s'amuser", "самүзэ", "to have fun", "зугаацах"],
      ["s'ennuyer", "санюие", "to be bored", "уйдах"],
      ["s'inquiéter", "сэнкьетэ", "to worry", "санаа зовох"],
      ["en retard", "ан рөтар", "late", "хоцорсон"],
    ],
    [
      ["Ce matin, je me suis levée à cinq heures.", "сө матэн, жө мө сүи лөвэ а сэнк өр", "This morning I (f) got up at five.", "Өнөө өглөө би таван цагт боссон."],
      ["On s'est bien amusés à la fête.", "он сэ бьен намүзэ а ла фэт", "We had a lot of fun at the party.", "Бид үдэшлэг дээр сайхан зугаацсан."],
      ["Ne t'inquiète pas, tout va bien.", "нө тэнкьет па, ту ва бьен", "Don't worry, everything's fine.", "Санаа бүү зов, бүх зүйл зүгээр."],
    ],
    [
      ["Reflexive verbs in the passé composé take…", "Өөртөө чиглэсэн үйл үг passé composé-д… авна", ["être", "avoir", "aller"], 0],
      ["Anna: “Je me suis ___ tard.” (lever)", "Анна: “Je me suis ___ tard.” (lever)", ["levée", "levé", "lever"], 0],
      ["“Sit down!” (vous) is…", "“Суугаарай!” (vous) бол…", ["Asseyez-vous !", "Vous asseyez !", "Asseyez-toi !"], 0],
      ["“Tomorrow I'm going to rest” is…", "“Маргааш би амарна” бол…", ["Demain, je vais me reposer.", "Demain, je me vais reposer.", "Demain, je vais se reposer."], 0],
    ],
  ),
  FL(
    "fa2-how-often",
    ["How often? Frequency and habits", "Хэр олон удаа? Давтамж ба зуршил"],
    ["Toujours, souvent, parfois, rarement, jamais, d'habitude.", "Toujours, souvent, parfois, rarement, jamais, d'habitude."],
    13,
    [
      T(
        "Frequency words",
        "Давтамжийн үгс",
        "From always to never: toujours (always) — presque toujours — souvent (often) — de temps en temps (from time to time) — parfois / quelquefois (sometimes) — rarement (rarely) — ne… jamais (never).\nThese adverbs usually come right after the verb: Je bois souvent du thé. Il est toujours en retard. In the passé composé, short adverbs go between the two parts: J'ai souvent pensé à toi.\nAlso: d'habitude (usually), tous les jours (every day), une fois par semaine (once a week), deux fois par mois (twice a month), le lundi (on Mondays).",
        "Үргэлжээс хэзээ ч хүртэл: toujours (үргэлж) — presque toujours (бараг үргэлж) — souvent (байнга) — de temps en temps (хааяа) — parfois / quelquefois (заримдаа) — rarement (ховор) — ne… jamais (хэзээ ч).\нЭдгээр дайвар үг ихэвчлэн үйл үгийн яг ард байрлана: Je bois souvent du thé. Il est toujours en retard. Passé composé-д богино дайвар үг хоёр хэсгийн дунд орно: J'ai souvent pensé à toi. (Би чамайг байнга санасан.)\нМөн: d'habitude (ихэвчлэн), tous les jours (өдөр бүр), une fois par semaine (долоо хоногт нэг удаа), deux fois par mois (сард хоёр удаа), le lundi (Даваа гараг бүр).",
      ),
    ],
    [
      ["toujours", "тужур", "always", "үргэлж"],
      ["souvent", "суван", "often", "байнга"],
      ["parfois", "парфуа", "sometimes", "заримдаа"],
      ["rarement", "рарөман", "rarely", "ховор"],
      ["d'habitude", "дабитүд", "usually", "ихэвчлэн"],
      ["une fois par semaine", "үн фуа пар сөмэн", "once a week", "долоо хоногт нэг удаа"],
    ],
    [
      ["D'habitude, je prends le métro, mais parfois je marche.", "дабитүд, жө пран лө мэтро, мэ парфуа жө марш", "Usually I take the metro, but sometimes I walk.", "Ихэвчлэн би метрогоор явдаг ч заримдаа алхдаг."],
      ["Je fais du sport trois fois par semaine.", "жө фэ дү спор труа фуа пар сөмэн", "I do sport three times a week.", "Би долоо хоногт гурван удаа спорт хийдэг."],
      ["Il ne cuisine jamais.", "иль нө кюизин жамэ", "He never cooks.", "Тэр хэзээ ч хоол хийдэггүй."],
    ],
    [
      ["Put in order from most to least often:", "Хамгийн олноос цөөн рүү эрэмбэл:", ["toujours, souvent, parfois, jamais", "jamais, parfois, souvent, toujours", "souvent, toujours, jamais, parfois"], 0],
      ["“twice a month” is…", "“сард хоёр удаа” бол…", ["deux fois par mois", "deux mois par fois", "le deux du mois"], 0],
      ["“He is always late” is…", "“Тэр үргэлж хоцордог” бол…", ["Il est toujours en retard.", "Il toujours est en retard.", "Toujours il en retard est."], 0],
    ],
  ),
  FL(
    "fa2-home-and-housework",
    ["My home and the housework", "Миний гэр ба гэрийн ажил"],
    ["Rooms, furniture and who does the chores.", "Өрөө, тавилга, гэрийн ажлыг хэн хийх вэ."],
    14,
    [
      T(
        "The flat",
        "Байр",
        "French flats are described by the number of main rooms: un deux-pièces (a living room + one bedroom), un trois-pièces…\nRooms: l'entrée (hall), le salon / le séjour (living room), la cuisine (kitchen), la chambre (bedroom), la salle de bains (bathroom), les toilettes / les WC (toilet, often a separate small room), le balcon.\nFurniture: le canapé (sofa), le lit (bed), l'armoire (wardrobe), le bureau (desk), le frigo (fridge), la machine à laver (washing machine).",
        "Францын байрыг гол өрөөний тоогоор нь тодорхойлдог: un deux-pièces (зочны өрөө + нэг унтлагын өрөө), un trois-pièces…\нӨрөөнүүд: l'entrée (үүдний хонгил), le salon / le séjour (зочны өрөө), la cuisine (гал тогоо), la chambre (унтлагын өрөө), la salle de bains (угаалгын өрөө), les toilettes / les WC (жорлон, ихэвчлэн тусдаа жижиг өрөө), le balcon (тагт).\нТавилга: le canapé (буйдан), le lit (ор), l'armoire (хувцасны шүүгээ), le bureau (ширээ), le frigo (хөргөгч), la machine à laver (угаалгын машин).",
      ),
      T(
        "Chores",
        "Гэрийн ажил",
        "faire le ménage (clean the house), faire la vaisselle (do the dishes), faire la cuisine (cook), faire les courses (do the shopping), faire la lessive (do the washing), passer l'aspirateur (vacuum), ranger sa chambre (tidy one's room), sortir la poubelle (take out the rubbish).\nChez nous, c'est mon père qui fait la cuisine et moi, je fais la vaisselle.",
        "faire le ménage (гэр цэвэрлэх), faire la vaisselle (аяга таваг угаах), faire la cuisine (хоол хийх), faire les courses (дэлгүүр хэсэх), faire la lessive (хувцас угаах), passer l'aspirateur (тоос сорох), ranger sa chambre (өрөөгөө цэгцлэх), sortir la poubelle (хог гаргах).\nChez nous, c'est mon père qui fait la cuisine et moi, je fais la vaisselle. (Манайд аав хоол хийдэг, би аяга таваг угаадаг.)",
      ),
    ],
    [
      ["la cuisine", "ла кюизин", "kitchen; cooking", "гал тогоо; хоол хийх"],
      ["la chambre", "ла шамбр", "bedroom", "унтлагын өрөө"],
      ["le canapé", "лө канапэ", "sofa", "буйдан"],
      ["faire la vaisselle", "фэр ла вэсэль", "to do the dishes", "аяга таваг угаах"],
      ["faire les courses", "фэр лэ курс", "to do the shopping", "дэлгүүр хэсэх"],
      ["ranger", "ранжэ", "to tidy", "цэгцлэх"],
    ],
    [
      ["J'habite dans un deux-pièces avec un petit balcon.", "жабит дан зэн дө-пьес авэк эн пөти балкон", "I live in a one-bedroom flat with a small balcony.", "Би жижиг тагттай нэг унтлагын өрөөтэй байранд амьдардаг."],
      ["Qui fait la vaisselle ce soir ?", "ки фэ ла вэсэль сө суар", "Who's doing the dishes tonight?", "Өнөө орой хэн аяга таваг угаах вэ?"],
      ["Le samedi, nous faisons le ménage ensemble.", "лө самди, ну фөзон лө мэнаж ансамбль", "On Saturdays we clean the house together.", "Бямба гараг бүр бид хамтдаа гэрээ цэвэрлэдэг."],
    ],
    [
      ["“un trois-pièces” is a flat with…", "“un trois-pièces” бол… байр", [["three main rooms", "гурван гол өрөөтэй"], ["three floors", "гурван давхартай"], ["three bathrooms", "гурван угаалгын өрөөтэй"]], 0],
      ["“faire les courses” means…", "“faire les courses” гэдэг нь…", [["to do the shopping", "дэлгүүр хэсэх"], ["to run a race", "уралдаанд гүйх"], ["to take lessons", "хичээлд суух"]], 0],
      ["“passer l'aspirateur” means…", "“passer l'aspirateur” гэдэг нь…", [["to vacuum", "тоос сорох"], ["to pass an exam", "шалгалт өгөх"], ["to open the window", "цонх нээх"]], 0],
    ],
  ),
  FL(
    "fa2-reading-a-students-day",
    ["Reading: a student's day in Paris", "Уншлага: Парис дахь оюутны өдөр"],
    ["Read Ganbold's email about his new life, and answer.", "Ганболдын шинэ амьдралын тухай имэйлийг уншаад хариул."],
    16,
    [
      T(
        "Un e-mail de Ganbold",
        "Ганболдын имэйл",
        "Chère Maman,\nTout va bien à Paris ! J'habite dans un studio près de la Sorbonne. Je me lève tous les jours à sept heures, je me douche vite et je prends un café avec une tartine. Les cours commencent à neuf heures. À midi, je mange au resto U avec mes camarades : c'est bon et pas cher (3,30 €). L'après-midi, je vais souvent à la bibliothèque. Le soir, je fais les courses et je cuisine. Parfois, je fais des buuz pour mes amis français : ils adorent ! Le week-end, je me promène le long de la Seine. Hier, je me suis couché tard parce que j'ai regardé un match de foot avec mon colocataire. Il fait froid ici aussi, mais moins qu'à Oulan-Bator !\nJe t'embrasse,\nGanbold",
        "Хайрт ээждээ,\нПарист бүх зүйл сайн байна! Би Сорбонны ойролцоо нэг өрөө байранд амьдарч байна. Өдөр бүр долоон цагт босоод, хурдан шүршүүрт ороод, тостой талх, кофе уудаг. Хичээл есөн цагт эхэлдэг. Үд дунд ангийнхантайгаа оюутны хоолны газарт хооллодог: амттай, хямд (3,30 €). Үдээс хойш би номын санд байнга очдог. Орой нь дэлгүүр хэсээд хоол хийдэг. Заримдаа франц найзууддаа бууз хийж өгдөг: тэд их дуртай! Амралтын өдрүүдэд Сена мөрний эргээр зугаалдаг. Өчигдөр өрөөний хамтрагчтайгаа хөл бөмбөгийн тоглолт үзээд оройтож унтсан. Энд ч бас хүйтэн, гэхдээ Улаанбаатараас бага!\нЧамайг үнсье,\нГанболд",
      ),
    ],
    [
      ["le studio", "лө стүдьо", "studio flat", "нэг өрөө байр"],
      ["la tartine", "ла тартин", "slice of bread with butter or jam", "тос, чанамалтай талх"],
      ["la bibliothèque", "ла библиотэк", "library", "номын сан"],
      ["le colocataire", "лө колокатэр", "flatmate", "хамт түрээслэгч"],
      ["le camarade", "лө камарад", "classmate", "ангийн найз"],
      ["Je t'embrasse", "жө танбрас", "Love (end of a letter)", "Чамайг үнсье (захидлын төгсгөл)"],
    ],
    [
      ["Je mange au resto U avec mes camarades.", "жө манж о рэсто ү авэк мэ камарад", "I eat in the university restaurant with my classmates.", "Би ангийнхантайгаа оюутны хоолны газарт хооллодог."],
      ["Hier, je me suis couché tard.", "ийер, жө мө сүи кушэ тар", "Yesterday I went to bed late.", "Өчигдөр би оройтож унтсан."],
      ["Il fait froid, mais moins qu'à Oulan-Bator.", "иль фэ фруа, мэ муэн ка улан-батор", "It's cold, but less than in Ulaanbaatar.", "Хүйтэн, гэхдээ Улаанбаатараас бага."],
    ],
    [
      ["Where does Ganbold eat at lunchtime?", "Ганболд үдээр хаана хооллодог вэ?", [["in the university restaurant", "оюутны хоолны газарт"], ["at home", "гэртээ"], ["in a café near the Seine", "Сенагийн ойролцоох кафед"]], 0],
      ["What does he sometimes cook for his French friends?", "Тэр франц найзууддаа заримдаа юу хийж өгдөг вэ?", [["buuz", "бууз"], ["crêpes", "бин"], ["pizza", "пицца"]], 0],
      ["Why did he go to bed late yesterday?", "Өчигдөр тэр яагаад оройтож унтсан бэ?", [["he watched a football match", "хөл бөмбөг үзсэн"], ["he studied in the library", "номын санд хичээл хийсэн"], ["he wrote to his mother", "ээждээ захидал бичсэн"]], 0],
      ["“je me suis couché” is in the…", "“je me suis couché” бол… цагт", ["passé composé", "futur proche", "présent"], 0],
    ],
  ),
];

const m4 = [
  FL(
    "fa2-clothes-and-sizes",
    ["Clothes, sizes and colours", "Хувцас, хэмжээ, өнгө"],
    ["Ask for your size, try things on and describe what you wear.", "Хэмжээгээ асууж, өмсөж үзэж, өмссөн хувцсаа тодорхойлох."],
    14,
    [
      T(
        "In a clothes shop",
        "Хувцасны дэлгүүрт",
        "Clothes: un pantalon (trousers — singular in French!), un jean, une chemise (shirt), un t-shirt, un pull (sweater), une veste (jacket), un manteau (coat), une robe (dress), une jupe (skirt), des chaussures (shoes), des bottes (boots), une écharpe (scarf), un bonnet (woolly hat).\n• Je cherche un manteau chaud. — I'm looking for a warm coat.\n• Vous faites quelle taille ? — What size are you? — Je fais du 40. / Je fais du M. For shoes: Vous faites quelle pointure ? — Je fais du 39.\n• Je peux l'essayer ? — Can I try it on? Les cabines sont où ? (fitting rooms)\n• C'est trop grand / trop petit / trop serré (too tight). Vous l'avez en noir ? / dans la taille au-dessus (one size up)?",
        "Хувцас: un pantalon (өмд — франц хэлэнд ганц тоо!), un jean (жинсэн өмд), une chemise (цамц), un t-shirt, un pull (ноосон цамц), une veste (хүрэм), un manteau (пальто), une robe (даашинз), une jupe (юбка), des chaussures (гутал), des bottes (түрийтэй гутал), une écharpe (ороолт), un bonnet (ноосон малгай).\n• Je cherche un manteau chaud. — Би дулаан пальто хайж байна.\n• Vous faites quelle taille ? — Та ямар хэмжээ өмсдөг вэ? — Je fais du 40. / Je fais du M. Гутлын хувьд: Vous faites quelle pointure ? — Je fais du 39.\n• Je peux l'essayer ? — Өмсөж үзэж болох уу? Les cabines sont où ? (хувцас солих өрөө)\n• C'est trop grand / trop petit / trop serré (хэт бариу). Vous l'avez en noir ? (Хараар байгаа юу?) / dans la taille au-dessus (нэг хэмжээ том)?",
      ),
    ],
    [
      ["un pantalon", "эн панталон", "(a pair of) trousers", "өмд"],
      ["une veste", "үн вэст", "a jacket", "хүрэм"],
      ["un manteau", "эн манто", "a coat", "пальто"],
      ["la taille", "ла тай", "size (clothes)", "хэмжээ"],
      ["la pointure", "ла пуэнтүр", "shoe size", "гутлын размер"],
      ["essayer", "эсэйе", "to try (on)", "өмсөж үзэх, оролдох"],
    ],
    [
      ["Je cherche une écharpe pour l'hiver.", "жө шэрш үн эшарп пур ливэр", "I'm looking for a scarf for the winter.", "Би өвлийн ороолт хайж байна."],
      ["Je peux essayer ce pantalon ? — Bien sûr, les cabines sont au fond.", "жө пө эсэйе сө панталон — бьен сүр, лэ кабин сон то фон", "Can I try these trousers on? — Of course, the fitting rooms are at the back.", "Энэ өмдийг өмсөж үзэж болох уу? — Мэдээж, хувцас солих өрөө хойно байна."],
      ["C'est un peu serré. Vous avez la taille au-dessus ?", "сэ тэн пө сэрэ. ву завэ ла тай о-дөсү", "It's a bit tight. Do you have the next size up?", "Жаахан бариу байна. Нэг хэмжээ том нь байна уу?"],
    ],
    [
      ["“Vous faites quelle pointure ?” asks about…", "“Vous faites quelle pointure ?” гэдэг нь… асууж байна", [["your shoe size", "гутлын размер"], ["your age", "нас"], ["your favourite colour", "дуртай өнгө"]], 0],
      ["“un pantalon” is…", "“un pantalon” бол…", [["trousers", "өмд"], ["a shirt", "цамц"], ["a coat", "пальто"]], 0],
      ["“C'est trop serré” means…", "“C'est trop serré” гэдэг нь…", [["it's too tight", "хэт бариу байна"], ["it's too expensive", "хэт үнэтэй"], ["it's too long", "хэт урт"]], 0],
      ["“Je peux l'essayer ?” means…", "“Je peux l'essayer ?” гэдэг нь…", [["Can I try it on?", "Өмсөж үзэж болох уу?"], ["Can I pay?", "Төлж болох уу?"], ["Can I return it?", "Буцааж болох уу?"]], 0],
    ],
  ),
  FL(
    "fa2-comparatives-and-superlatives",
    ["Comparing: plus… que, le meilleur", "Харьцуулах: plus… que, le meilleur"],
    ["Bigger, cheaper, the best, the most beautiful.", "Илүү том, хямд, хамгийн сайн, хамгийн үзэсгэлэнтэй."],
    15,
    [
      T(
        "Comparatives",
        "Харьцуулах зэрэг",
        "• plus + adjective + que (more … than): Paris est plus grand que Lyon.\n• moins + adjective + que (less … than): Ce manteau est moins cher que l'autre.\n• aussi + adjective + que (as … as): Il est aussi grand que son père.\nThe adjective still agrees: Cette robe est plus chère.\nIrregular: bon → meilleur (better): Ce café est meilleur. bien → mieux (better, adverb): Elle chante mieux que moi.\nWith nouns and verbs: plus de / moins de / autant de + noun (more / less / as much): Il y a plus de touristes en été. Je travaille plus que toi.",
        "• plus + тэмдэг нэр + que (…-ээс илүү): Paris est plus grand que Lyon. (Парис Лионоос том.)\n• moins + тэмдэг нэр + que (…-ээс бага): Ce manteau est moins cher que l'autre. (Энэ пальто нөгөөгөөсөө хямд.)\n• aussi + тэмдэг нэр + que (…-тэй адил): Il est aussi grand que son père.\нТэмдэг нэр зохицсон хэвээр: Cette robe est plus chère.\нДүрмийн бус: bon → meilleur (илүү сайн): Ce café est meilleur. bien → mieux (илүү сайн, дайвар үг): Elle chante mieux que moi.\нНэр үг, үйл үгтэй: plus de / moins de / autant de + нэр үг (илүү / бага / адил хэмжээний): Il y a plus de touristes en été. Je travaille plus que toi.",
      ),
      T(
        "Superlatives",
        "Давуулах зэрэг",
        "le / la / les + plus / moins + adjective (+ de): C'est la ville la plus visitée du monde. C'est le pull le moins cher du magasin.\nIrregular: le meilleur / la meilleure (the best): C'est le meilleur restaurant de Paris. Le mieux, c'est de réserver (the best thing is to book).",
        "le / la / les + plus / moins + тэмдэг нэр (+ de): C'est la ville la plus visitée du monde. (Энэ бол дэлхийд хамгийн их зочилдог хот.) C'est le pull le moins cher du magasin. (Дэлгүүрийн хамгийн хямд ноосон цамц.)\нДүрмийн бус: le meilleur / la meilleure (хамгийн сайн): C'est le meilleur restaurant de Paris. Le mieux, c'est de réserver (хамгийн зөв нь захиалах).",
      ),
    ],
    [
      ["plus… que", "плю… кө", "more… than", "…-ээс илүү"],
      ["moins… que", "муэн… кө", "less… than", "…-ээс бага"],
      ["aussi… que", "оси… кө", "as… as", "…-тэй адил"],
      ["meilleur(e)", "мэйөр", "better; (le) best", "илүү сайн; хамгийн сайн"],
      ["mieux", "мьө", "better (adverb)", "илүү сайн"],
      ["cher / chère", "шэр", "expensive", "үнэтэй"],
    ],
    [
      ["La Mongolie est plus grande que la France.", "ла монголи э плю гранд кө ла франс", "Mongolia is bigger than France.", "Монгол Францаас том."],
      ["Ces chaussures sont moins chères que les autres.", "сэ шосүр сон муэн шэр кө лэ зотр", "These shoes are cheaper than the others.", "Энэ гутал бусдаасаа хямд."],
      ["C'est la meilleure boulangerie du quartier.", "сэ ла мэйөр буланжри дү картье", "It's the best bakery in the neighbourhood.", "Энэ бол хорооллын хамгийн сайн талхны газар."],
    ],
    [
      ["“Lyon est ___ grand que Paris.” (smaller)", "“Lyon est ___ grand que Paris.” (жижиг)", ["moins", "plus", "aussi"], 0],
      ["“better” for “bon” is…", "“bon”-ийн харьцуулах зэрэг…", ["meilleur", "plus bon", "mieux"], 0],
      ["“She dances better than me” is…", "“Тэр надаас сайн бүжиглэдэг” бол…", ["Elle danse mieux que moi.", "Elle danse meilleur que moi.", "Elle danse plus bon que moi."], 0],
      ["“the most beautiful city” is…", "“хамгийн үзэсгэлэнтэй хот” бол…", ["la plus belle ville", "la ville plus belle que", "la belle ville la plus"], 0],
    ],
  ),
  FL(
    "fa2-this-that-and-object-pronouns",
    ["This one, that one: ce, cette — and le, la, les", "Энэ, тэр: ce, cette — ба le, la, les"],
    ["Demonstratives and direct object pronouns: Je la prends !", "Заах үг ба шууд тусагдахууны төлөөний үг: Je la prends !"],
    15,
    [
      T(
        "Ce, cet, cette, ces",
        "Ce, cet, cette, ces",
        "This / that: ce (m): ce pull; cet (m before a vowel or h): cet anorak, cet hôtel; cette (f): cette robe; ces (pl): ces chaussures.\nTo point out which one: ce pull-ci (this one here), ce pull-là (that one there). Celui-ci / celle-là (this one / that one, pronouns): Je préfère celle-là.",
        "Энэ / тэр: ce (эр): ce pull; cet (эгшиг эсвэл h-ийн өмнөх эр): cet anorak, cet hôtel; cette (эм): cette robe; ces (олон): ces chaussures.\нАлийг нь заахад: ce pull-ci (энэ, ойрын), ce pull-là (тэр, холын). Celui-ci / celle-là (энэ нь / тэр нь, төлөөний үг): Je préfère celle-là. (Би тэр нэгийг илүүд үзэж байна.)",
      ),
      T(
        "Le, la, les: it, them",
        "Le, la, les: үүнийг, тэднийг",
        "To avoid repeating a noun, French uses object pronouns placed before the verb (Mongolian also puts the object before the verb):\n• le (him, it m), la (her, it f), l' (before a vowel), les (them).\n• Tu prends la robe ? — Oui, je la prends. (Yes, I'll take it.)\n• Tu connais Marc ? — Oui, je le connais bien.\n• Ces chaussures ? Je les adore !\nNegative: Je ne la prends pas. With aller + infinitive the pronoun goes before the infinitive: Je vais l'acheter.\nMe, te, nous, vous work the same way: Tu m'aimes ? Je vous remercie.",
        "Нэр үгийг давтахгүйн тулд франц хэл үйл үгийн өмнө байрлах тусагдахууны төлөөний үг хэрэглэдэг (монгол хэлэнд ч тусагдахуун үйл үгийн өмнө байдаг):\n• le (түүнийг, эр), la (түүнийг, эм), l' (эгшгийн өмнө), les (тэднийг).\n• Tu prends la robe ? — Oui, je la prends. (Тийм, үүнийг авъя.)\n• Tu connais Marc ? — Oui, je le connais bien. (Тийм, түүнийг сайн мэднэ.)\n• Ces chaussures ? Je les adore ! (Тэр гутал уу? Би тэдэнд их дуртай!)\нҮгүйсгэл: Je ne la prends pas. aller + тодорхойгүй хэлбэртэй үед төлөөний үг тодорхойгүй хэлбэрийн өмнө: Je vais l'acheter. (Би үүнийг авна.)\nMe, te, nous, vous ч ижил: Tu m'aimes ? (Чи надад хайртай юу?) Je vous remercie. (Танд баярлалаа.)",
      ),
    ],
    [
      ["ce / cette", "сө / сэт", "this, that (m / f)", "энэ, тэр (эр / эм)"],
      ["ces", "сэ", "these, those", "эдгээр, тэдгээр"],
      ["celui-ci / celle-là", "сөлюи-си / сэль-ла", "this one / that one", "энэ нь / тэр нь"],
      ["préférer", "прэфэрэ", "to prefer", "илүүд үзэх"],
      ["connaître", "конэтр", "to know (a person, a place)", "таних, мэдэх"],
      ["adorer", "адорэ", "to love, adore", "их дуртай байх"],
    ],
    [
      ["Cette veste est jolie. Je la prends !", "сэт вэст э жоли. жө ла пран", "This jacket is pretty. I'll take it!", "Энэ хүрэм гоё юм. Үүнийг авъя!"],
      ["Tu aimes ces chaussures ? — Non, je préfère celles-là.", "тү эм сэ шосүр — нон, жө прэфэр сэль-ла", "Do you like these shoes? — No, I prefer those.", "Энэ гутал таалагдаж байна уу? — Үгүй, би тэр гутлыг илүүд үзэж байна."],
      ["Le cadeau ? Je vais l'acheter demain.", "лө кадо? жө вэ лаштэ дөмэн", "The present? I'm going to buy it tomorrow.", "Бэлэг үү? Би маргааш авна."],
    ],
    [
      ["“___ hôtel est cher.”", "“___ hôtel est cher.”", ["Cet", "Ce", "Cette"], 0],
      ["“Tu prends le pull ?” — “Oui, je ___ prends.”", "“Tu prends le pull ?” — “Oui, je ___ prends.”", ["le", "la", "les"], 0],
      ["“I don't know them” is…", "“Би тэднийг танихгүй” бол…", ["Je ne les connais pas.", "Je ne connais pas les.", "Je les ne connais pas."], 0],
      ["“I'm going to buy it (f)” is…", "“Би үүнийг (эм) авна” бол…", ["Je vais l'acheter.", "Je la vais acheter.", "Je vais acheter la."], 0],
    ],
  ),
  FL(
    "fa2-paying-sales-returns",
    ["Paying, sales and returns", "Төлбөр, хямдрал, буцаалт"],
    ["Card or cash, receipts, les soldes and getting your money back.", "Карт эсвэл бэлэн мөнгө, баримт, хямдрал, мөнгөө буцааж авах."],
    13,
    [
      T(
        "At the till",
        "Касс дээр",
        "• Vous payez comment ? — Par carte / en espèces (in cash). Contactless: sans contact.\n• Vous avez la monnaie ? — Do you have change? Je n'ai pas de monnaie, j'ai un billet de 50.\n• Vous voulez le ticket ? — Do you want the receipt? Keep it: you need it to return something.\n• Les soldes: the big national sales, twice a year (winter in January, summer in late June or July). Une promotion = a special offer; -30 % = trente pour cent de réduction.\n• Je voudrais échanger ce pull / me faire rembourser. — I'd like to exchange this sweater / get a refund. Il y a un défaut. — There's a defect.",
        "• Vous payez comment ? — Яаж төлөх вэ? — Par carte / en espèces (бэлнээр). Хүрэлцэхгүй төлбөр: sans contact.\n• Vous avez la monnaie ? — Задгай мөнгө байна уу? Je n'ai pas de monnaie, j'ai un billet de 50. (Задгай байхгүй, 50-ын дэвсгэрт байна.)\n• Vous voulez le ticket ? — Баримт авах уу? Хадгалаарай: юм буцаахад хэрэгтэй.\n• Les soldes: жилд хоёр удаа болдог үндэсний их хямдрал (өвөл 1-р сард, зун 6-р сарын сүүл эсвэл 7-р сард). Une promotion = онцгой санал; -30 % = гучин хувийн хөнгөлөлт.\n• Je voudrais échanger ce pull / me faire rembourser. — Энэ ноосон цамцаа солих / мөнгөө буцааж авмаар байна. Il y a un défaut. — Гэмтэлтэй байна.",
      ),
    ],
    [
      ["en espèces", "ан нэспэс", "in cash", "бэлнээр"],
      ["la monnaie", "ла монэ", "change (coins)", "задгай мөнгө"],
      ["le ticket de caisse", "лө тикэ дө кэс", "receipt", "төлбөрийн баримт"],
      ["les soldes (m pl)", "лэ сольд", "the sales", "хямдрал"],
      ["échanger", "эшанжэ", "to exchange", "солих"],
      ["rembourser", "рамбурсэ", "to refund", "мөнгө буцаах"],
    ],
    [
      ["Je peux payer sans contact ?", "жө пө пэйе сан контакт", "Can I pay contactless?", "Хүрэлцэхгүйгээр төлж болох уу?"],
      ["Pendant les soldes, ce manteau est à moitié prix.", "пандан лэ сольд, сө манто э та муатье при", "During the sales this coat is half price.", "Хямдралын үеэр энэ пальто хагас үнэтэй."],
      ["Bonjour, je voudrais me faire rembourser, voici le ticket.", "бонжур, жө вудрэ мө фэр рамбурсэ, вуаси лө тикэ", "Hello, I'd like a refund, here's the receipt.", "Сайн байна уу, мөнгөө буцааж авмаар байна, энэ баримт."],
    ],
    [
      ["“en espèces” means…", "“en espèces” гэдэг нь…", [["in cash", "бэлнээр"], ["by card", "картаар"], ["for free", "үнэгүй"]], 0],
      ["“les soldes” are…", "“les soldes” бол…", [["the big seasonal sales", "улирлын их хямдрал"], ["soldiers", "цэргүүд"], ["salaries", "цалин"]], 0],
      ["To return something you usually need…", "Юм буцаахад ихэвчлэн… хэрэгтэй", [["the receipt", "баримт"], ["your passport", "паспорт"], ["a friend", "найз"]], 0],
      ["“se faire rembourser” means…", "“se faire rembourser” гэдэг нь…", [["to get a refund", "мөнгөө буцааж авах"], ["to pay twice", "хоёр удаа төлөх"], ["to get a discount card", "хөнгөлөлтийн карт авах"]], 0],
    ],
  ),
  FL(
    "fa2-conversation-buying-a-present",
    ["Conversation: buying a present", "Яриа: бэлэг авах"],
    ["Listen to Oyuna buying a present for a French friend.", "Оюуна франц найздаа бэлэг авч буйг сонс."],
    15,
    [
      T(
        "Dans une boutique",
        "Дэлгүүрт",
        "Vendeuse : Bonjour, Madame. Je peux vous aider ?\nOyuna : Bonjour. Je cherche un cadeau pour une amie. Elle fête ses trente ans samedi.\nVendeuse : Qu'est-ce qu'elle aime ?\nOyuna : Elle adore la mode et les couleurs vives.\nVendeuse : Regardez ces foulards en soie. Celui-ci est rouge et orange, celui-là est bleu.\nOyuna : Le rouge est plus joli. Il coûte combien ?\nVendeuse : Quarante-cinq euros. Mais aujourd'hui, il y a moins vingt pour cent.\nOyuna : Parfait, je le prends ! Vous pouvez faire un paquet cadeau ?\nVendeuse : Bien sûr. Et si votre amie n'aime pas la couleur, elle peut l'échanger pendant trente jours avec le ticket.\nOyuna : Merci beaucoup !",
        "Худалдагч: Сайн байна уу, хатагтай. Танд тусалж болох уу?\нОюуна: Сайн байна уу. Найздаа бэлэг хайж байна. Тэр Бямба гарагт гучин насныхаа ойг тэмдэглэнэ.\нХудалдагч: Тэр юунд дуртай вэ?\нОюуна: Тэр загвар, тод өнгөнд их дуртай.\нХудалдагч: Эдгээр торгон алчуурыг үзээрэй. Энэ нь улаан, улбар шар, тэр нь цэнхэр.\нОюуна: Улаан нь илүү гоё юм. Хэд вэ?\нХудалдагч: Дөчин таван евро. Гэхдээ өнөөдөр хорин хувийн хямдралтай.\нОюуна: Төгс, үүнийг авъя! Бэлгийн боодол хийж өгч болох уу?\нХудалдагч: Мэдээж. Хэрэв найз тань өнгөнд нь дургүй бол баримттайгаар гучин хоногийн дотор сольж болно.\нОюуна: Их баярлалаа!",
      ),
    ],
    [
      ["le cadeau", "лө кадо", "present, gift", "бэлэг"],
      ["le foulard", "лө фулар", "(silk) scarf", "торгон алчуур"],
      ["la soie", "ла суа", "silk", "торго"],
      ["vif / vive", "виф / вив", "bright (colour)", "тод"],
      ["le paquet cadeau", "лө пакэ кадо", "gift wrapping", "бэлгийн боодол"],
      ["fêter", "фэтэ", "to celebrate", "тэмдэглэх"],
    ],
    [
      ["Je cherche un cadeau pour une amie.", "жө шэрш эн кадо пур үн нами", "I'm looking for a present for a friend.", "Би найздаа бэлэг хайж байна."],
      ["Le rouge est plus joli. Je le prends !", "лө руж э плю жоли. жө лө пран", "The red one is prettier. I'll take it!", "Улаан нь илүү гоё. Үүнийг авъя!"],
      ["Vous pouvez faire un paquet cadeau ?", "ву пувэ фэр эн пакэ кадо", "Can you gift-wrap it?", "Бэлгийн боодол хийж өгч болох уу?"],
    ],
    [
      ["Why is Oyuna buying a present?", "Оюуна яагаад бэлэг авч байна вэ?", [["her friend is turning thirty", "найз нь гучин нас хүрч байгаа"], ["it's Christmas", "Зул сар"], ["her friend is getting married", "найз нь гэрлэж байгаа"]], 0],
      ["How much does the scarf cost today, with the discount?", "Хямдралтайгаар өнөөдөр алчуур хэд вэ?", ["36 €", "45 €", "25 €"], 0],
      ["What does “Je le prends” refer to?", "“Je le prends” нь юуг заасан бэ?", [["the red scarf", "улаан алчуурыг"], ["the blue scarf", "цэнхэр алчуурыг"], ["the receipt", "баримтыг"]], 0],
      ["How long can the friend exchange it?", "Найз нь хэр удаан сольж болох вэ?", [["thirty days, with the receipt", "баримттайгаар гучин хоног"], ["one week", "нэг долоо хоног"], ["never", "хэзээ ч болохгүй"]], 0],
    ],
  ),
];

export const frenchA2Part2: Module[] = [
  mod(3, "daily-routine-and-reflexive-verbs", ["Daily routine and reflexive verbs", "Өдрийн хэвшил ба өөртөө чиглэсэн үйл үг"], ["Se lever, s'habiller, how often, home and housework.", "Se lever, s'habiller, давтамж, гэр, гэрийн ажил."], m3),
  mod(4, "shopping-and-comparing", ["Shopping and comparing", "Дэлгүүр хэсэх, харьцуулах"], ["Clothes, comparisons, this one or that one, paying and returns.", "Хувцас, харьцуулалт, энэ үү тэр үү, төлбөр, буцаалт."], m4),
];
