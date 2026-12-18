import type { Module } from "../types";
import { FL, mod, N, T } from "./french-common";

/* French — Intermediate B1, modules 7–8 (pronouns; conjunctions and complex sentences). For Mongolian speakers. To be checked by a French teacher. */

const m7 = [
  FL(
    "fb1-the-relative-dont",
    ["The relative pronoun dont", "Харьцангуй төлөөний үг dont"],
    ["Replace de + noun: the book I need, the friend I told you about.", "de + нэр үгийг орлох: надад хэрэгтэй ном, чамд ярьсан найз."],
    16,
    [
      T(
        "When to use dont",
        "dont-ыг хэзээ хэрэглэх вэ",
        "dont replaces a complement introduced by de:\n• avoir besoin de: C'est le livre dont j'ai besoin. (I need the book.)\n• parler de: Voilà l'ami dont je t'ai parlé.\n• être fier de: un projet dont je suis fier.\n• Possession (whose): La femme dont le fils est médecin… (The woman whose son is a doctor…)\nCommon verbs with de: avoir besoin de, avoir envie de, avoir peur de, parler de, se souvenir de, s'occuper de (to take care of), être content / fier de, rêver de.",
        "dont нь de-ээр орж ирдэг гишүүнийг орлоно:\n• avoir besoin de: C'est le livre dont j'ai besoin. (Энэ бол надад хэрэгтэй ном.)\n• parler de: Voilà l'ami dont je t'ai parlé. (Энэ бол чамд ярьсан найз маань.)\n• être fier de: un projet dont je suis fier. (Миний бахархдаг төсөл.)\n• Харьяалал (хэний): La femme dont le fils est médecin… (Хүү нь эмч болох эмэгтэй…)\nde-тэй түгээмэл үйл үг: avoir besoin de (хэрэгтэй), avoir envie de (хүсэх), avoir peur de (айх), parler de (ярих), se souvenir de (санах), s'occuper de (хариуцах, асрах), être content / fier de (баяртай / бахархах), rêver de (мөрөөдөх).",
      ),
    ],
    [
      ["avoir besoin de", "авуар бөзуэн дө", "to need", "хэрэгтэй байх"],
      ["se souvenir de", "сө сувөнир дө", "to remember", "санах"],
      ["s'occuper de", "сокюпэ дө", "to take care of", "хариуцах, асрах"],
      ["être fier de", "этр фьер дө", "to be proud of", "бахархах"],
      ["rêver de", "рэвэ дө", "to dream of", "мөрөөдөх"],
      ["avoir peur de", "авуар пөр дө", "to be afraid of", "айх"],
    ],
    [
      ["C'est exactement ce dont j'avais besoin.", "сэ тэгзактөман сө дон жавэ бөзуэн", "It's exactly what I needed.", "Яг л надад хэрэгтэй байсан зүйл."],
      ["Le voyage dont je rêve, c'est la Patagonie.", "лө вуаяж дон жө рэв, сэ ла патагони", "The trip I dream of is Patagonia.", "Миний мөрөөддөг аялал бол Патагони."],
      ["J'ai un ami dont la mère est française.", "жэ эн нами дон ла мэр э франсэз", "I have a friend whose mother is French.", "Ээж нь франц хүн найз надад бий."],
    ],
    [
      ["“C'est le film ___ tout le monde parle.”", "“C'est le film ___ tout le monde parle.”", ["dont", "que", "où"], 0],
      ["“L'homme ___ la voiture est rouge…” (whose)", "“L'homme ___ la voiture est rouge…” (хэний)", ["dont", "qui", "que"], 0],
      ["“Le restaurant ___ j'aime est fermé.”", "“Le restaurant ___ j'aime est fermé.”", ["que", "dont", "où"], 0],
      ["dont replaces a complement introduced by…", "dont нь… -ээр орж ирдэг гишүүнийг орлоно", ["de", "à", "pour"], 0],
    ],
  ),
  FL(
    "fb1-double-object-pronouns",
    ["Two pronouns together", "Хоёр төлөөний үг хамт"],
    ["Je te le donne, je le lui ai dit, je vous en prie: the order of pronouns.", "Je te le donne, je le lui ai dit, je vous en prie: төлөөний үгсийн дараалал."],
    16,
    [
      T(
        "The order",
        "Дараалал",
        "Before the verb, pronouns follow this order:\nme / te / se / nous / vous → le / la / les → lui / leur → y → en\n• Il me le donne. (He gives it to me.) Je te la prête. (I lend it to you.)\n• Je le lui ai dit. (I told him/her.) Nous les leur envoyons.\n• Il y en a. (There are some.) Je vous en prie. (You're welcome / Please.)\nIn the positive imperative, the order changes and moi / toi replace me / te: Donne-le-moi ! Envoie-la-leur ! But: Ne me le donne pas !",
        "Үйл үгийн өмнө төлөөний үгс энэ дарааллаар орно:\nme / te / se / nous / vous → le / la / les → lui / leur → y → en\n• Il me le donne. (Тэр үүнийг надад өгч байна.) Je te la prête. (Би үүнийг чамд зээлүүлж байна.)\n• Je le lui ai dit. (Би үүнийг түүнд хэлсэн.) Nous les leur envoyons. (Бид тэднийг тэдэнд илгээж байна.)\n• Il y en a. (Тэнд байгаа.) Je vous en prie. (Зүгээр ээ / Гуйя.)\нЭерэг захирах хэлбэрт дараалал өөрчлөгдөж, me / te-ийн оронд moi / toi орно: Donne-le-moi ! (Үүнийг надад өг!) Envoie-la-leur ! Гэхдээ: Ne me le donne pas !",
      ),
      N(
        "Le / la / les before lui / leur, but after me / te / nous / vous: Je te le dis — Je le lui dis.",
        "le / la / les нь lui / leur-ийн өмнө, харин me / te / nous / vous-ийн дараа орно: Je te le dis — Je le lui dis.",
      ),
    ],
    [
      ["prêter", "прэтэ", "to lend", "зээлүүлэх"],
      ["rendre", "рандр", "to give back", "буцааж өгөх"],
      ["montrer", "монтрэ", "to show", "үзүүлэх"],
      ["expliquer", "эксплике", "to explain", "тайлбарлах"],
      ["Je vous en prie.", "жө ву зан при", "You're welcome. / Please do.", "Зүгээр ээ. / Гуйя."],
      ["Il y en a.", "иль и ан на", "There is / are some.", "Байгаа."],
    ],
    [
      ["Tu me prêtes ton vélo ? — Oui, je te le prête.", "тү мө прэт тон вэло — уи, жө тө лө прэт", "Will you lend me your bike? — Yes, I'll lend it to you.", "Дугуйгаа надад зээлүүлэх үү? — Тийм, зээлүүлье."],
      ["Tu as dit la vérité à ta mère ? — Oui, je la lui ai dite.", "тү а ди ла вэритэ а та мэр — уи, жө ла люи э дит", "Did you tell your mother the truth? — Yes, I told her.", "Ээждээ үнэнийг хэлсэн үү? — Тийм, хэлсэн."],
      ["Ces photos sont belles, montre-les-moi !", "сэ фото сон бэль, монтр-лэ-муа", "These photos are lovely, show them to me!", "Эдгээр зураг гоё юм, надад үзүүлээч!"],
    ],
    [
      ["“Il donne le livre à Marie.” → “Il ___ donne.”", "“Il donne le livre à Marie.” → “Il ___ donne.”", ["le lui", "lui le", "la lui"], 0],
      ["“Tu me montres la photo ?” → “Oui, je ___ montre.”", "“Tu me montres la photo ?” → “Oui, je ___ montre.”", ["te la", "la te", "te le"], 0],
      ["Positive imperative: “Give it to me!”", "Эерэг захирах: “Үүнийг надад өг!”", ["Donne-le-moi !", "Me le donne !", "Donne-moi-le !"], 0],
    ],
  ),
  FL(
    "fb1-stressed-pronouns",
    ["Stressed pronouns: moi, toi, lui, elle…", "Онцлох төлөөний үг: moi, toi, lui, elle…"],
    ["After prepositions, for emphasis and in short answers.", "Угтвар үгийн дараа, онцлохдоо, богино хариултад."],
    12,
    [
      T(
        "moi, toi, lui, elle, nous, vous, eux, elles",
        "moi, toi, lui, elle, nous, vous, eux, elles",
        "Use stressed pronouns:\n• after a preposition: avec moi, chez eux, pour elle, sans toi, à côté de lui.\n• for emphasis: Moi, je préfère le thé. Lui, il ne dit jamais rien.\n• in short answers: Qui veut du café ? — Moi ! Moi aussi / Moi non plus.\n• after c'est: C'est lui qui a gagné. C'est nous.\n• in comparisons: Elle est plus grande que moi.\n• with -même: moi-même (myself), eux-mêmes.\n• after penser à / s'intéresser à for people: Je pense à toi.",
        "Онцлох төлөөний үгийг хэрэглэнэ:\n• угтвар үгийн дараа: avec moi (надтай), chez eux (тэднийд), pour elle, sans toi (чамгүйгээр), à côté de lui.\n• онцлохдоо: Moi, je préfère le thé. (Би бол цай илүүд үздэг.) Lui, il ne dit jamais rien.\n• богино хариултад: Qui veut du café ? — Moi ! Moi aussi / Moi non plus.\n• c'est-ийн дараа: C'est lui qui a gagné. (Тэр л хожсон.) C'est nous.\n• харьцуулалтад: Elle est plus grande que moi.\n• -même-тэй: moi-même (өөрөө), eux-mêmes.\n• хүний тухай penser à / s'intéresser à-ийн дараа: Je pense à toi. (Би чамайг санаж байна.)",
      ),
    ],
    [
      ["chez eux", "шэ зө", "at their place", "тэднийд"],
      ["sans toi", "сан туа", "without you", "чамгүйгээр"],
      ["moi-même", "муа-мэм", "myself", "би өөрөө"],
      ["à côté de", "а котэ дө", "next to", "… -ын хажууд"],
      ["penser à", "пансэ а", "to think of", "… -ийн тухай бодох"],
      ["C'est lui.", "сэ люи", "It's him.", "Тэр байна."],
    ],
    [
      ["Je ne peux pas vivre sans toi.", "жө нө пө па вивр сан туа", "I can't live without you.", "Би чамгүйгээр амьдарч чадахгүй."],
      ["Moi, je trouve ce film génial. Et toi ?", "муа, жө трув сө фильм жэньяль. э туа", "I think this film is great. And you?", "Би энэ киног гайхалтай гэж бодож байна. Чи?"],
      ["C'est elle qui a préparé le buuz.", "сэ эль ки а прэпарэ лө бууз", "She's the one who made the buuz.", "Буузыг тэр л хийсэн."],
    ],
    [
      ["“Tu viens avec ___ ?” (us)", "“Tu viens avec ___ ?” (бид)", ["nous", "on", "notre"], 0],
      ["“Ce cadeau est pour ___.” (her)", "“Ce cadeau est pour ___.” (түүнд, эм)", ["elle", "la", "lui"], 0],
      ["“Ils sont rentrés chez ___.” (them)", "“Ils sont rentrés chez ___.” (тэд)", ["eux", "leur", "ils"], 0],
    ],
  ),
  FL(
    "fb1-demonstrative-and-possessive-pronouns",
    ["Celui-ci, le mien: demonstrative and possessive pronouns", "Celui-ci, le mien: заах болон харьяалах төлөөний үг"],
    ["Avoid repeating nouns: this one, that one, mine, yours.", "Нэр үгийг давтахгүй байх: энэ нь, тэр нь, минийх, чинийх."],
    14,
    [
      T(
        "Demonstratives",
        "Заах төлөөний үг",
        "celui (m), celle (f), ceux (m pl), celles (f pl) — never alone, always followed by:\n• -ci / -là: Quel pull préfères-tu ? Celui-ci ou celui-là ?\n• de: Ma voiture et celle de mon frère.\n• qui / que / dont: Celui qui parle est mon professeur. Celles que j'ai achetées.",
        "celui (эр), celle (эм), ceux (эр, олон), celles (эм, олон) — хэзээ ч ганцаараа биш, үргэлж ард нь:\n• -ci / -là: Quel pull préfères-tu ? Celui-ci ou celui-là ? (Аль цамцыг илүүд үзэж байна? Энэ үү, тэр үү?)\n• de: Ma voiture et celle de mon frère. (Миний машин болон ахын минь машин.)\n• qui / que / dont: Celui qui parle est mon professeur. (Ярьж байгаа хүн бол миний багш.) Celles que j'ai achetées.",
      ),
      T(
        "Possessives",
        "Харьяалах төлөөний үг",
        "The pronoun agrees with the thing owned, not the owner:\nle mien / la mienne / les miens / les miennes (mine)\nle tien… (yours), le sien… (his / hers), le nôtre / la nôtre / les nôtres (ours), le vôtre… (yours), le leur / la leur / les leurs (theirs).\n• C'est ton stylo ? — Non, c'est le sien. (his or hers!)\n• À la vôtre ! / À la tienne ! — Cheers! (to your health)",
        "Төлөөний үг нь эзэнтэйгээ биш, эзэмшсэн зүйлтэйгээ зохицно:\nle mien / la mienne / les miens / les miennes (минийх)\nle tien… (чинийх), le sien… (түүнийх, эр ч эм ч), le nôtre / la nôtre / les nôtres (бидний), le vôtre… (таны), le leur / la leur / les leurs (тэдний).\n• C'est ton stylo ? — Non, c'est le sien. (Чиний үзэг үү? — Үгүй, түүнийх.)\n• À la vôtre ! / À la tienne ! — Эрүүл мэндийн төлөө!",
      ),
    ],
    [
      ["celui-ci", "сөлюи-си", "this one (m)", "энэ нь (эр)"],
      ["celle-là", "сэль-ла", "that one (f)", "тэр нь (эм)"],
      ["le mien / la mienne", "лө мьен / ла мьен", "mine", "минийх"],
      ["le sien / la sienne", "лө сьен / ла сьен", "his, hers", "түүнийх"],
      ["le nôtre", "лө нотр", "ours", "бидний"],
      ["À la vôtre !", "а ла вотр", "Cheers! (to your health)", "Эрүүл мэндийн төлөө!"],
    ],
    [
      ["Ton téléphone est plus récent que le mien.", "тон тэлэфон э плю рэсан кө лө мьен", "Your phone is newer than mine.", "Чиний утас минийхээс шинэ."],
      ["Je préfère celle-ci, elle est moins chère.", "жө прэфэр сэль-си, эль э муэн шэр", "I prefer this one, it's cheaper.", "Би энийг илүүд үзнэ, хямд юм."],
      ["Ce ne sont pas mes clés, ce sont celles de Bat.", "сө нө сон па мэ клэ, сө сон сэль дө бат", "These aren't my keys, they're Bat's.", "Эдгээр миний түлхүүр биш, Батынх."],
    ],
    [
      ["“Ma maison est petite, ___ de Paul est grande.”", "“Ma maison est petite, ___ de Paul est grande.”", ["celle", "celui", "ceux"], 0],
      ["“C'est ta valise ?” — “Oui, c'est ___.”", "“C'est ta valise ?” — “Oui, c'est ___.”", ["la mienne", "le mien", "la mien"], 0],
      ["“le sien” can mean…", "“le sien” нь… гэсэн утгатай байж болно", [["his or hers", "түүнийх (эр эсвэл эм)"], ["only his", "зөвхөн эрэгтэйнх"], ["only hers", "зөвхөн эмэгтэйнх"]], 0],
    ],
  ),
  FL(
    "fb1-reading-pronoun-puzzle",
    ["Reading: the lost suitcase", "Уншлага: алдагдсан чемодан"],
    ["A short story full of pronouns: who has what?", "Төлөөний үгээр дүүрэн богино түүх: хэнд юу байна вэ?"],
    14,
    [
      T(
        "La valise perdue",
        "Алдагдсан чемодан",
        "À l'aéroport de Roissy, deux valises bleues tournent sur le tapis. Ganaa prend celle qui arrive la première et part vers la sortie. Dans le taxi, elle l'ouvre : des costumes, des cravates… Ce n'est pas la sienne !\nElle téléphone à la compagnie. L'employée lui dit : « Un monsieur nous a appelés. Il a votre valise et vous avez la sienne. Il en a besoin ce soir pour une conférence. »\nUne heure plus tard, à l'hôtel, un homme frappe à la porte. « Bonjour, je crois que vous avez quelque chose qui est à moi… » Ganaa sourit : « Et vous, vous avez quelque chose dont j'ai besoin : mes vêtements ! » Ils échangent les valises et, pour s'excuser, il l'invite à dîner. Elle accepte. C'est lui qui paie.",
        "Руасси нисэх буудалд хоёр цэнхэр чемодан туузан дээр эргэлдэж байна. Ганаа эхэлж ирсэнийг нь аваад гарц руу явна. Таксинд онгойлгоход: костюм, зангиа… Түүнийх биш!\нТэр компани руу залгана. Ажилтан түүнд хэлэв: «Нэг ноён бидэнтэй холбогдсон. Таны чемодан түүнд, түүнийх танд байна. Өнөө орой хуралд хэрэгтэй гэнэ.»\нНэг цагийн дараа зочид буудалд нэг эр хаалга тогшино. «Сайн байна уу, надад хамаарах зүйл танд байгаа бололтой…» Ганаа инээмсэглэв: «Харин танд надад хэрэгтэй зүйл байна: миний хувцас!» Тэд чемоданаа солилцож, уучлалт гуйхын тулд тэр түүнийг оройн хоолонд урьжээ. Тэр зөвшөөрөв. Тэр л төлбөрөө төлнө.",
      ),
    ],
    [
      ["le tapis (à bagages)", "лө тапи (а багаж)", "baggage carousel", "ачааны тууз"],
      ["la sortie", "ла сорти", "exit", "гарц"],
      ["le costume", "лө костюм", "suit", "костюм"],
      ["frapper à la porte", "фрапэ а ла порт", "to knock on the door", "хаалга тогших"],
      ["échanger", "эшанжэ", "to exchange, swap", "солилцох"],
      ["s'excuser", "сэкскюзэ", "to apologise", "уучлалт гуйх"],
    ],
    [
      ["Ce n'est pas la sienne !", "сө нэ па ла сьен", "It isn't hers!", "Түүнийх биш!"],
      ["Vous avez quelque chose dont j'ai besoin.", "ву за кэлькө шоз дон жэ бөзуэн", "You have something I need.", "Танд надад хэрэгтэй зүйл байна."],
      ["C'est lui qui paie.", "сэ люи ки пэ", "He's the one paying.", "Тэр л төлнө."],
    ],
    [
      ["In “Ganaa prend celle qui arrive la première”, celle = …", "“Ganaa prend celle qui arrive la première”-д celle = …", [["the suitcase", "чемодан"], ["the employee", "ажилтан"], ["the exit", "гарц"]], 0],
      ["Why does the man need his suitcase tonight?", "Эрд чемодан нь яагаад өнөө орой хэрэгтэй вэ?", [["for a conference", "хурлын тулд"], ["for a flight", "нислэгийн тулд"], ["for a wedding", "хуримын тулд"]], 0],
      ["“Il en a besoin” — en replaces…", "“Il en a besoin” — en нь… -ийг орлоно", [["the suitcase (de la valise)", "чемоданыг (de la valise)"], ["the conference", "хурлыг"], ["the airport", "нисэх буудлыг"]], 0],
      ["How does the story end?", "Түүх хэрхэн төгсдөг вэ?", [["he invites her to dinner and pays", "тэр түүнийг оройн хоолонд урьж, төлдөг"], ["she loses her clothes", "тэр хувцсаа алддаг"], ["they argue", "тэд маргалддаг"]], 0],
    ],
  ),
];

const m8 = [
  FL(
    "fb1-cause-and-consequence",
    ["Cause and consequence", "Шалтгаан ба үр дагавар"],
    ["Comme, car, puisque, en raison de; donc, si bien que, tellement… que.", "Comme, car, puisque, en raison de; donc, si bien que, tellement… que."],
    14,
    [
      T(
        "Cause",
        "Шалтгаан",
        "• parce que — answers pourquoi ?: Je reste parce que je suis malade.\n• comme — at the start of the sentence: Comme il pleuvait, nous sommes restés.\n• car — written, never at the start: Je n'irai pas, car je suis fatigué.\n• puisque — the reason is obvious or known.\n• en raison de / à cause de / grâce à + noun: Le vol est annulé en raison de la grève (strike).\n• faute de (for lack of): Faute de temps, je n'ai pas fini.",
        "• parce que — pourquoi ?-д хариулна: Je reste parce que je suis malade. (Өвчтэй учраас үлдэнэ.)\n• comme — өгүүлбэрийн эхэнд: Comme il pleuvait, nous sommes restés. (Бороо орж байсан тул бид үлдсэн.)\n• car — бичгийн, хэзээ ч эхэнд биш: Je n'irai pas, car je suis fatigué.\n• puisque — шалтгаан нь илэрхий эсвэл мэдэгдэж байгаа.\n• en raison de / à cause de / grâce à + нэр үг: Le vol est annulé en raison de la grève. (Ажил хаялтын улмаас нислэг цуцлагдсан.)\n• faute de (… дутагдсанаас): Faute de temps, je n'ai pas fini. (Цаг дутсанаас дуусгаж чадаагүй.)",
      ),
      T(
        "Consequence",
        "Үр дагавар",
        "• donc, alors, c'est pourquoi, par conséquent.\n• si bien que (so that, with the result that): Il a neigé toute la nuit, si bien que les écoles sont fermées.\n• tellement / si + adjective + que: Il était tellement fatigué qu'il s'est endormi dans le bus.\n• tellement de / tant de + noun + que: Il y avait tant de monde qu'on n'a pas pu entrer.",
        "• donc, alors, c'est pourquoi, par conséquent.\n• si bien que (тэгснээр): Il a neigé toute la nuit, si bien que les écoles sont fermées. (Шөнөжин цас орсон тул сургуулиуд хаалттай.)\n• tellement / si + тэмдэг нэр + que: Il était tellement fatigué qu'il s'est endormi dans le bus. (Тэр маш их ядарсан тул автобусанд унтчихсан.)\n• tellement de / tant de + нэр үг + que: Il y avait tant de monde qu'on n'a pas pu entrer. (Хүн маш их байсан тул орж чадаагүй.)",
      ),
    ],
    [
      ["comme", "ком", "as, since (cause)", "… тул"],
      ["car", "кар", "for, because (written)", "учир нь"],
      ["la grève", "ла грэв", "strike", "ажил хаялт"],
      ["faute de", "фот дө", "for lack of", "… дутагдсанаас"],
      ["si bien que", "си бьен кө", "so that, as a result", "тэгснээр"],
      ["tellement… que", "тэльман… кө", "so… that", "маш … тул"],
    ],
    [
      ["Comme je ne parlais pas français, j'ai pris des cours.", "ком жө нө парлэ па франсэ, жэ при дэ кур", "As I didn't speak French, I took lessons.", "Франц хэл мэдэхгүй байсан тул хичээлд суусан."],
      ["Les trains sont supprimés en raison de la grève.", "лэ трэн сон сюпримэ ан рэзон дө ла грэв", "Trains are cancelled due to the strike.", "Ажил хаялтын улмаас галт тэрэгнүүд цуцлагдсан."],
      ["Le film était tellement long que je me suis endormi.", "лө фильм этэ тэльман лон кө жө мө сүи зандорми", "The film was so long that I fell asleep.", "Кино маш урт байсан тул би унтчихсан."],
    ],
    [
      ["Which connector cannot start a sentence?", "Аль холбоос өгүүлбэр эхлүүлж болохгүй вэ?", ["car", "comme", "puisque"], 0],
      ["“___ temps, je n'ai pas pu venir.” (for lack of)", "“___ temps, je n'ai pas pu venir.” (… дутагдсанаас)", ["Faute de", "Grâce au", "Comme"], 0],
      ["“Il y avait ___ bruit que je n'ai pas dormi.”", "“Il y avait ___ bruit que je n'ai pas dormi.”", ["tellement de", "tellement", "si"], 0],
    ],
  ),
  FL(
    "fb1-opposition-and-concession",
    ["Opposition and concession", "Эсрэгцүүлэл ба буулт"],
    ["Mais, alors que, même si, malgré, pourtant: saying “although”.", "Mais, alors que, même si, malgré, pourtant: «хэдий ч» гэж хэлэх."],
    14,
    [
      T(
        "Contrasting ideas",
        "Санааг эсрэгцүүлэх",
        "• alors que / tandis que (whereas): Mon frère adore la ville, alors que moi, je préfère la campagne.\n• même si + indicative (even if / even though): Même s'il pleut, on sortira.\n• malgré + noun (despite): Malgré la pluie, on est sortis. Malgré tout (all the same).\n• pourtant / cependant / quand même (still, anyway): Il est riche, et pourtant il n'est pas heureux. C'était difficile, mais j'ai quand même réussi.\n• avoir beau + infinitive (no matter how much): J'ai beau chercher, je ne trouve pas mes clés.\n(bien que + subjunctive comes at B2.)",
        "• alors que / tandis que (харин, гэтэл): Mon frère adore la ville, alors que moi, je préfère la campagne. (Ах маань хотод дуртай, харин би хөдөөг илүүд үздэг.)\n• même si + ердийн хэв (… ч гэсэн): Même s'il pleut, on sortira. (Бороо орсон ч бид гарна.)\n• malgré + нэр үг (… -ийг үл харгалзан): Malgré la pluie, on est sortis. Malgré tout (юутай ч).\n• pourtant / cependant / quand même (гэсэн ч, ямар ч байсан): Il est riche, et pourtant il n'est pas heureux. C'était difficile, mais j'ai quand même réussi. (Хэцүү байсан ч ямар ч байсан амжилттай болсон.)\n• avoir beau + үйлийн эх (хичнээн … ч): J'ai beau chercher, je ne trouve pas mes clés. (Хичнээн хайсан ч түлхүүрээ олохгүй байна.)\n(bien que + subjonctif-ийг B2-т үзнэ.)",
      ),
    ],
    [
      ["alors que", "алор кө", "whereas", "харин, гэтэл"],
      ["même si", "мэм си", "even if", "… ч гэсэн"],
      ["malgré", "мальгрэ", "despite", "… -ийг үл харгалзан"],
      ["quand même", "кан мэм", "all the same, anyway", "ямар ч байсан"],
      ["avoir beau", "авуар бо", "no matter how much", "хичнээн … ч"],
      ["tandis que", "тандис кө", "while, whereas", "харин"],
    ],
    [
      ["Malgré le froid, les enfants jouent dehors.", "мальгрэ лө фруа, лэ занфан жу дөор", "Despite the cold, the children play outside.", "Хүйтнийг үл харгалзан хүүхдүүд гадаа тоглож байна."],
      ["Même si c'est cher, je veux voir ce concert.", "мэм си сэ шэр, жө вө вуар сө консэр", "Even if it's expensive, I want to see this concert.", "Үнэтэй ч гэсэн би энэ тоглолтыг үзмээр байна."],
      ["J'ai beau lui expliquer, il ne comprend pas.", "жэ бо люи эксплике, иль нө компран па", "No matter how much I explain, he doesn't understand.", "Хичнээн тайлбарласан ч тэр ойлгохгүй байна."],
    ],
    [
      ["“___ la neige, l'avion a décollé.”", "“___ la neige, l'avion a décollé.”", ["Malgré", "Même si", "Alors que"], 0],
      ["“Même si” is followed by…", "“Même si”-ийн дараа… ирнэ", [["the indicative", "ердийн хэв"], ["the subjunctive", "subjonctif"], ["a noun", "нэр үг"]], 0],
      ["“J'ai beau courir, je suis toujours en retard” means…", "“J'ai beau courir, je suis toujours en retard” гэдэг нь…", [["however fast I run, I'm always late", "хичнээн гүйсэн ч үргэлж хоцордог"], ["I run beautifully", "би гоё гүйдэг"], ["I like running late", "би хоцрох дуртай"]], 0],
    ],
  ),
  FL(
    "fb1-time-clauses",
    ["Time: before, after, while", "Цаг: өмнө, дараа, … -ж байхад"],
    ["Avant de + infinitive, après avoir + participle, pendant que, depuis que.", "Avant de + үйлийн эх, après avoir + үйлт нэр, pendant que, depuis que."],
    14,
    [
      T(
        "Ordering actions",
        "Үйлдлийг дараалуулах",
        "When the subject is the same, French uses an infinitive:\n• avant de + infinitive: Avant de partir, ferme la fenêtre.\n• après avoir / être + past participle (past infinitive): Après avoir mangé, nous sommes sortis. Après être arrivée, elle a appelé sa mère.\nWith two different subjects:\n• pendant que (while): Je cuisine pendant que tu fais les courses.\n• depuis que (ever since): Depuis qu'il habite à Paris, il parle mieux.\n• jusqu'à ce que (until) and avant que (before) need the subjunctive — B2.\n• au moment où (just when): Au moment où je sortais, il a commencé à pleuvoir.",
        "Өгүүлэгдэхүүн нэг бол франц хэлэнд үйлийн эх хэрэглэнэ:\n• avant de + үйлийн эх: Avant de partir, ferme la fenêtre. (Явахаасаа өмнө цонхоо хаа.)\n• après avoir / être + өнгөрсөн үйлт нэр (өнгөрсөн үйлийн эх): Après avoir mangé, nous sommes sortis. (Хоол идсэнийхээ дараа гарсан.) Après être arrivée, elle a appelé sa mère.\нӨгүүлэгдэхүүн хоёр өөр бол:\n• pendant que (… -ж байхад): Je cuisine pendant que tu fais les courses. (Чамайг дэлгүүр хэсэж байхад би хоол хийнэ.)\n• depuis que (… -аас хойш): Depuis qu'il habite à Paris, il parle mieux.\n• jusqu'à ce que (… хүртэл), avant que (… -аас өмнө) subjonctif шаарддаг — B2.\n• au moment où (яг … үед): Au moment où je sortais, il a commencé à pleuvoir.",
      ),
    ],
    [
      ["avant de", "аван дө", "before (+ infinitive)", "… -аасаа өмнө"],
      ["après avoir", "апрэ завуар", "after having", "… -сныхаа дараа"],
      ["pendant que", "пандан кө", "while", "… -ж байхад"],
      ["depuis que", "дөпюи кө", "ever since", "… -аас хойш"],
      ["au moment où", "о моман у", "just when", "яг … үед"],
      ["à peine", "а пэн", "hardly, barely", "дөнгөж"],
    ],
    [
      ["Avant de signer, lisez bien le contrat.", "аван дө синье, лизэ бьен лө контра", "Before signing, read the contract carefully.", "Гарын үсэг зурахаасаа өмнө гэрээг сайн уншаарай."],
      ["Après avoir fini mes devoirs, j'ai regardé un film.", "апрэ завуар фини мэ дөвуар, жэ рөгардэ эн фильм", "After finishing my homework, I watched a film.", "Гэрийн даалгавраа дуусгасныхаа дараа кино үзсэн."],
      ["Depuis qu'elle fait du sport, elle dort mieux.", "дөпюи кэль фэ дү спор, эль дор мьө", "Since she's been doing sport, she sleeps better.", "Спортоор хичээллэх болсноос хойш тэр илүү сайн унтдаг."],
    ],
    [
      ["“___ partir, éteins la lumière.”", "“___ partir, éteins la lumière.”", ["Avant de", "Avant que", "Après"], 0],
      ["“Après ___ dîné, ils sont sortis.”", "“Après ___ dîné, ils sont sortis.”", ["avoir", "être", "ayant"], 0],
      ["“Je lis ___ tu dors.”", "“Je lis ___ tu dors.”", ["pendant que", "pendant", "depuis"], 0],
    ],
  ),
  FL(
    "fb1-purpose-and-the-gerondif",
    ["Purpose and the gérondif", "Зорилго ба gérondif"],
    ["Pour, afin de; and en + -ant: doing two things at once.", "Pour, afin de; мөн en + -ant: хоёр зүйлийг зэрэг хийх."],
    14,
    [
      T(
        "Purpose",
        "Зорилго",
        "• pour / afin de (formal) + infinitive (same subject): J'économise pour acheter une voiture. Afin de réduire les coûts…\n• pour que / afin que + subjunctive (different subjects) — B2: Je parle lentement pour que tu comprennes.\n• de peur de (for fear of): Il est parti tôt de peur de rater le train.",
        "• pour / afin de (албан) + үйлийн эх (өгүүлэгдэхүүн нэг): J'économise pour acheter une voiture. (Машин авахын тулд мөнгө хуримтлуулж байна.) Afin de réduire les coûts… (Зардлыг бууруулахын тулд…)\n• pour que / afin que + subjonctif (өгүүлэгдэхүүн өөр) — B2: Je parle lentement pour que tu comprennes.\n• de peur de (… -аас айж): Il est parti tôt de peur de rater le train. (Галт тэрэгнээс хоцрохоос айгаад эрт явсан.)",
      ),
      T(
        "The gérondif: en + -ant",
        "Gérondif: en + -ant",
        "Take the nous form, remove -ons, add -ant, and put en before it: nous chantons → en chantant. Irregular: en étant, en ayant, en sachant.\nUses:\n• simultaneity: Il travaille en écoutant de la musique. (while)\n• manner / means: C'est en forgeant qu'on devient forgeron. (Practice makes perfect — lit. it's by forging that one becomes a blacksmith.) J'ai appris le français en regardant des séries.\n• condition: En partant maintenant, tu arriveras à l'heure.",
        "nous хэлбэрээс -ons хасаад -ant нэмж, өмнө нь en тавина: nous chantons → en chantant. Дүрмийн бус: en étant, en ayant, en sachant.\нХэрэглээ:\n• зэрэг явагдах: Il travaille en écoutant de la musique. (Хөгжим сонсонгоо ажилладаг.)\n• арга хэрэгсэл: C'est en forgeant qu'on devient forgeron. (Дадлага төгс болгоно — шууд утга: дархалж байж дархан болно.) J'ai appris le français en regardant des séries. (Цуврал үзэж франц хэл сурсан.)\n• нөхцөл: En partant maintenant, tu arriveras à l'heure. (Одоо явбал цагтаа хүрнэ.)",
      ),
    ],
    [
      ["afin de", "афэн дө", "in order to", "… -ын тулд"],
      ["économiser", "экономизэ", "to save (money)", "хэмнэх, хуримтлуулах"],
      ["de peur de", "дө пөр дө", "for fear of", "… -аас айж"],
      ["en chantant", "ан шантан", "(while) singing", "дуулангаа"],
      ["le forgeron", "лө форжөрон", "blacksmith", "дархан"],
      ["réduire", "рэдюир", "to reduce", "бууруулах"],
    ],
    [
      ["J'ai appris le français en regardant des séries.", "жэ апри лө франсэ ан рөгардан дэ сэри", "I learned French by watching series.", "Би цуврал үзэж франц хэл сурсан."],
      ["Ne téléphone pas en conduisant !", "нө тэлэфон па ан кондюизан", "Don't phone while driving!", "Машин жолоодонгоо утсаар бүү ярь!"],
      ["Il économise afin de voyager en Europe.", "иль экономиз афэн дө вуаяжэ ан нөроп", "He saves in order to travel in Europe.", "Тэр Европоор аялахын тулд мөнгө хуримтлуулж байна."],
    ],
    [
      ["Gérondif of “faire”:", "“faire”-ийн gérondif:", ["en faisant", "en fairant", "en fait"], 0],
      ["“Il mange ___ la télé.” (while watching)", "“Il mange ___ la télé.” (үзэнгээ)", ["en regardant", "pour regarder", "regardé"], 0],
      ["“C'est en forgeant qu'on devient forgeron” means…", "“C'est en forgeant qu'on devient forgeron” гэдэг нь…", [["practice makes perfect", "дадлага төгс болгоно"], ["blacksmiths are strong", "дархчууд хүчтэй"], ["work is tiring", "ажил ядаргаатай"]], 0],
    ],
  ),
  FL(
    "fb1-writing-a-linked-paragraph",
    ["Writing: a linked paragraph", "Бичих: холбоостой догол мөр"],
    ["Turn short sentences into one fluent paragraph with connectors.", "Богино өгүүлбэрүүдийг холбоосоор нэг урсгалтай догол мөр болгох."],
    16,
    [
      T(
        "From choppy to fluent",
        "Тасалданги байдлаас урсгалтай руу",
        "Before: J'habite à Oulan-Bator. C'est une grande ville. L'air est pollué en hiver. Je fais du vélo. Je veux protéger l'environnement. C'est dangereux. Il y a beaucoup de voitures.\n\nAfter: J'habite à Oulan-Bator, une grande ville où l'air est très pollué en hiver. Comme je veux protéger l'environnement, je me déplace à vélo, même si c'est parfois dangereux à cause du nombre de voitures. Malgré tout, je pense que si plus de gens faisaient comme moi, la ville serait plus agréable.\n\nWhat changed: a relative pronoun (où), cause (comme, à cause de), concession (même si, malgré tout), a hypothesis (si + imparfait → conditional).",
        "Өмнө: J'habite à Oulan-Bator. C'est une grande ville. L'air est pollué en hiver. Je fais du vélo. Je veux protéger l'environnement. C'est dangereux. Il y a beaucoup de voitures.\n\нДараа: J'habite à Oulan-Bator, une grande ville où l'air est très pollué en hiver. Comme je veux protéger l'environnement, je me déplace à vélo, même si c'est parfois dangereux à cause du nombre de voitures. Malgré tout, je pense que si plus de gens faisaient comme moi, la ville serait plus agréable. (Би өвөл агаар нь маш бохирддог том хот болох Улаанбаатарт амьдардаг. Байгаль орчноо хамгаалахыг хүсдэг тул машин олноос болж заримдаа аюултай ч дугуйгаар явдаг. Юутай ч, илүү олон хүн над шиг хийвэл хот илүү таатай болох байсан гэж бодож байна.)\n\нЮу өөрчлөгдсөн бэ: харьцангуй төлөөний үг (où), шалтгаан (comme, à cause de), буулт (même si, malgré tout), таамаглал (si + imparfait → нөхцөлт хэв).",
      ),
    ],
    [
      ["se déplacer", "сө дэпласэ", "to get around", "зорчих"],
      ["protéger", "протэжэ", "to protect", "хамгаалах"],
      ["l'environnement (m)", "ланвиронман", "the environment", "байгаль орчин"],
      ["pollué(e)", "полюэ", "polluted", "бохирдсон"],
      ["agréable", "агрэабль", "pleasant", "таатай"],
      ["le nombre", "лө номбр", "number", "тоо"],
    ],
    [
      ["Comme je veux protéger l'environnement, je me déplace à vélo.", "ком жө вө протэжэ ланвиронман, жө мө дэплас а вэло", "As I want to protect the environment, I get around by bike.", "Байгаль орчноо хамгаалахыг хүсдэг тул дугуйгаар зорчдог."],
      ["C'est une ville où l'air est pollué en hiver.", "сэ тюн виль у лэр э полюэ ан нивэр", "It's a city where the air is polluted in winter.", "Энэ бол өвөл агаар нь бохирддог хот."],
      ["Si plus de gens faisaient comme moi, la ville serait plus agréable.", "си плюс дө жан фөзэ ком муа, ла виль сөрэ плю загрэабль", "If more people did as I do, the city would be more pleasant.", "Илүү олон хүн над шиг хийвэл хот илүү таатай болох байсан."],
    ],
    [
      ["Which word links a place with a relative clause?", "Аль үг газрыг харьцангуй өгүүлбэртэй холбодог вэ?", ["où", "comme", "malgré"], 0],
      ["“même si c'est dangereux” expresses…", "“même si c'est dangereux” нь… илэрхийлнэ", [["concession", "буулт"], ["cause", "шалтгаан"], ["purpose", "зорилго"]], 0],
      ["“Si plus de gens faisaient…, la ville serait…” is…", "“Si plus de gens faisaient…, la ville serait…” бол…", [["a hypothesis", "таамаглал"], ["a past fact", "өнгөрсөн баримт"], ["an order", "тушаал"]], 0],
    ],
  ),
];

export const frenchB1Part4: Module[] = [
  mod(7, "pronouns", ["Pronouns", "Төлөөний үгс"], ["Dont, double pronouns, stressed, demonstrative and possessive pronouns.", "Dont, хос төлөөний үг, онцлох, заах, харьяалах төлөөний үг."], m7),
  mod(8, "conjunctions-and-complex-sentences", ["Conjunctions and complex sentences", "Холбоос ба нийлмэл өгүүлбэр"], ["Cause, consequence, opposition, time, purpose and the gérondif.", "Шалтгаан, үр дагавар, эсрэгцүүлэл, цаг, зорилго, gérondif."], m8),
];
