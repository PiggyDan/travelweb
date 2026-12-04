import { bi, ex, lesson, note, q, quiz, text, w } from "./build";
import { a2Course, mod } from "./a2-common";
import { dutchA2Part2 } from "./dutch-a2-part2";
import { dutchA2Part3 } from "./dutch-a2-part3";

/* Dutch — A2, for Mongolian speakers. DRAFT, unpublished until reviewed by a Dutch teacher. */

const timeWords = lesson(
  "gisteren-en-vorige-week",
  bi("Gisteren, vorige week, geleden", "Gisteren, vorige week, geleden: өнгөрсөн цагийн үгс"),
  bi("The time words that go with the past.", "Өнгөрсөн цагтай хамт хэрэглэдэг үгс."),
  {
    minutes: 12,
    free: true,
    blocks: [
      text(
        bi("When?", "Хэзээ?"),
        bi(
          "gisteren = yesterday, eergisteren = the day before yesterday, gisteravond = last night, vorige week / vorige maand / vorig jaar = last week / month / year. Time + geleden = ago: twee dagen geleden (two days ago). As in German, a time word at the start pushes the verb to second place: Gisteren was ik thuis.",
          "gisteren = өчигдөр, eergisteren = уржигдар, gisteravond = өчигдөр орой, vorige week / vorige maand / vorig jaar = өнгөрсөн долоо хоног / сар / жил. Хугацаа + geleden = “… өмнө”: twee dagen geleden (хоёр өдрийн өмнө). Герман хэлтэй адил цагийн үг эхэнд орвол үйл үг хоёрдугаар байрандаа үлдэнэ: Gisteren was ik thuis.",
        ),
      ),
    ],
    vocabulary: [
      w("gisteren", "хистэрэн", "yesterday", "өчигдөр"),
      w("eergisteren", "ээрхистэрэн", "the day before yesterday", "уржигдар"),
      w("gisteravond", "хистэраавонт", "last night", "өчигдөр орой"),
      w("vorige week", "форэхэ вээк", "last week", "өнгөрсөн долоо хоног"),
      w("vorig jaar", "форэх яар", "last year", "өнгөрсөн жил"),
      w("twee dagen geleden", "твээ даахэн хэлээдэн", "two days ago", "хоёр өдрийн өмнө"),
    ],
    examples: [
      ex("Gisteren was ik thuis.", "хистэрэн вас ик тойс", "Өчигдөр би гэртээ байсан."),
      ex("Vorige week was ik in Amsterdam.", "форэхэ вээк вас ик ин амстэрдам", "Өнгөрсөн долоо хоногт би Амстердамд байсан."),
      ex("Twee dagen geleden was het koud.", "твээ даахэн хэлээдэн вас хэт каут", "Хоёр өдрийн өмнө хүйтэн байсан."),
    ],
    quiz: quiz([
      q("q1", bi("“Өчигдөр” in Dutch is…", "“Өчигдөр” голландаар…"), [bi("gisteren", "gisteren"), bi("morgen", "morgen"), bi("vandaag", "vandaag")], 0),
      q("q2", bi("“Хоёр өдрийн өмнө” is…", "“Хоёр өдрийн өмнө” нь…"), [bi("over twee dagen", "over twee dagen"), bi("twee dagen geleden", "twee dagen geleden"), bi("vorige twee dagen", "vorige twee dagen")], 1),
      q("q3", bi("Gisteren ___ ik thuis.", "Gisteren ___ ik thuis."), [bi("ben", "ben"), bi("is", "is"), bi("was", "was")], 2),
    ]),
  },
);

const wasHad = lesson(
  "was-en-had",
  bi("Was and had", "Was ба had"),
  bi("The past of zijn (to be) and hebben (to have).", "zijn (байх), hebben (байх, эзэмших)-ий өнгөрсөн цаг."),
  {
    minutes: 12,
    blocks: [
      text(
        bi("Simple past of two key verbs", "Хоёр гол үйл үгийн энгийн өнгөрсөн цаг"),
        bi(
          "zijn: ik was, jij was, hij/zij was, wij waren, jullie waren, zij waren\nhebben: ik had, jij had, hij/zij had, wij hadden, jullie hadden, zij hadden",
          "zijn: ik was, jij was, hij/zij was, wij waren, jullie waren, zij waren\nhebben: ik had, jij had, hij/zij had, wij hadden, jullie hadden, zij hadden",
        ),
      ),
    ],
    vocabulary: [
      w("ik was", "ик вас", "I was", "би … байсан"),
      w("wij waren", "вэй ваарэн", "we were", "бид … байсан"),
      w("ik had", "ик хат", "I had", "надад … байсан"),
      w("moe", "му", "tired", "ядарсан"),
      w("ziek", "зийк", "ill", "өвчтэй"),
      w("geen tijd", "хээн тэйт", "no time", "цаг байхгүй"),
    ],
    examples: [
      ex("Ik was gisteren moe.", "ик вас хистэрэн му", "Би өчигдөр ядарсан байсан."),
      ex("Wij hadden geen tijd.", "вэй хаддэн хээн тэйт", "Бидэнд цаг байгаагүй."),
      ex("Was je ziek?", "вас е зийк?", "Чи өвчтэй байсан уу?"),
    ],
    quiz: quiz([
      q("q1", bi("wij ___ (zijn)", "wij ___ (zijn)"), [bi("waren", "waren"), bi("was", "was"), bi("zijn", "zijn")], 0),
      q("q2", bi("ik ___ (hebben)", "ik ___ (hebben)"), [bi("hadden", "hadden"), bi("had", "had"), bi("heb", "heb")], 1),
      q("q3", bi("“Чи өвчтэй байсан уу?” is…", "“Чи өвчтэй байсан уу?” нь…"), [bi("Ben je ziek?", "Ben je ziek?"), bi("Had je ziek?", "Had je ziek?"), bi("Was je ziek?", "Was je ziek?")], 2),
    ]),
  },
);

const perfectumHebben = lesson(
  "perfectum-met-hebben",
  bi("The perfect with hebben", "hebben-тэй perfectum"),
  bi("Ik heb gewerkt: the everyday spoken past.", "Ik heb gewerkt: ярианы өнгөрсөн цаг."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("hebben + participle at the end", "hebben + participle өгүүлбэрийн төгсгөлд"),
        bi(
          "Like German, Dutch mostly uses hebben + the past participle at the end: Ik heb gevoetbald (I played football).\n\nRegular verbs: ge- + stem + -t or -d. Use -t if the stem ends in t, k, f, s, ch, p (“'t kofschip”), otherwise -d: werken → gewerkt, maken → gemaakt, spelen → gespeeld, wonen → gewoond.\nCommon irregular: eten → gegeten, drinken → gedronken, zien → gezien, lezen → gelezen, doen → gedaan.",
          "Герман хэлтэй адил голланд хэлэнд ихэвчлэн hebben + participle (төгсгөлд) хэрэглэнэ: Ik heb gevoetbald (Би хөл бөмбөг тоглосон).\n\nДүрмийн үйл үг: ge- + язгуур + -t эсвэл -d. Язгуур t, k, f, s, ch, p-ээр төгссөн бол -t (“'t kofschip” гэж цээжилдэг), бусад үед -d: werken → gewerkt, maken → gemaakt, spelen → gespeeld, wonen → gewoond.\nТүгээмэл дүрмийн бус: eten → gegeten, drinken → gedronken, zien → gezien, lezen → gelezen, doen → gedaan.",
        ),
      ),
    ],
    vocabulary: [
      w("gewerkt", "хэвэркт", "worked", "ажилласан"),
      w("gemaakt", "хэмаакт", "made", "хийсэн"),
      w("gespeeld", "хэспээлт", "played", "тоглосон"),
      w("gegeten", "хэхээтэн", "eaten", "идсэн"),
      w("gezien", "хэзийн", "seen", "харсан, үзсэн"),
      w("gedaan", "хэдаан", "done", "хийсэн"),
    ],
    examples: [
      ex("Ik heb een boek gelezen.", "ик хэп эн бук хэлээзэн", "Би ном уншсан."),
      ex("Wat heb je gisteren gedaan?", "ват хэп е хистэрэн хэдаан?", "Чи өчигдөр юу хийсэн бэ?"),
      ex("We hebben stamppot gegeten.", "вэ хэббэн стампот хэхээтэн", "Бид стамппот идсэн."),
    ],
    quiz: quiz([
      q("q1", bi("Participle of “werken”?", "“Werken”-ий participle?"), [bi("gewerkt", "gewerkt"), bi("gewerkd", "gewerkd"), bi("gewerken", "gewerken")], 0, bi("k is in “'t kofschip”: -t.", "k нь “'t kofschip”-д байгаа тул -t.")),
      q("q2", bi("Participle of “wonen”?", "“Wonen”-ий participle?"), [bi("gewoont", "gewoont"), bi("gewoond", "gewoond"), bi("gewonen", "gewonen")], 1),
      q("q3", bi("Participle of “doen”?", "“Doen”-ий participle?"), [bi("gedoet", "gedoet"), bi("gedoen", "gedoen"), bi("gedaan", "gedaan")], 2),
    ]),
  },
);

const perfectumZijn = lesson(
  "perfectum-met-zijn",
  bi("The perfect with zijn", "zijn-тэй perfectum"),
  bi("Movement and change: ik ben gegaan.", "Хөдөлгөөн, өөрчлөлт: ik ben gegaan."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("When to use zijn", "zijn-ийг хэзээ хэрэглэх вэ"),
        bi(
          "Verbs of movement to a place, and of change, take zijn: gaan → ik ben gegaan, komen → ik ben gekomen, vliegen → ik ben gevlogen, blijven → ik ben gebleven, worden → ik ben geworden.\n\nfietsen (to cycle) takes zijn when there is a destination: Ik ben naar huis gefietst. Without one, hebben: Ik heb gefietst.",
          "Хаа нэг газар руу хөдлөх, өөрчлөгдөх утгатай үйл үг zijn-тэй: gaan → ik ben gegaan, komen → ik ben gekomen, vliegen → ik ben gevlogen, blijven → ik ben gebleven, worden → ik ben geworden.\n\nfietsen (дугуй унах) очих газартай бол zijn: Ik ben naar huis gefietst. Очих газаргүй бол hebben: Ik heb gefietst.",
        ),
      ),
    ],
    vocabulary: [
      w("gegaan", "хэхаан", "gone", "явсан"),
      w("gekomen", "хэкоомэн", "come", "ирсэн"),
      w("gevlogen", "хэфлоохэн", "flown", "ниссэн"),
      w("gebleven", "хэблээвэн", "stayed", "үлдсэн"),
      w("gefietst", "хэфийтст", "cycled", "дугуй унасан"),
      w("naar huis", "наар хойс", "home (to)", "гэр лүүгээ"),
    ],
    examples: [
      ex("Ik ben naar Utrecht gegaan.", "ик бэн наар ютрэхт хэхаан", "Би Утрехт явсан."),
      ex("We zijn naar Ulaanbaatar gevlogen.", "вэ зэйн наар улаанбаатар хэфлоохэн", "Бид Улаанбаатар руу ниссэн."),
      ex("Hij is thuis gebleven.", "хэй ис тойс хэблээвэн", "Тэр гэртээ үлдсэн."),
      ex("Ik ben naar huis gefietst.", "ик бэн наар хойс хэфийтст", "Би гэр лүүгээ дугуйгаар явсан."),
    ],
    quiz: quiz([
      q("q1", bi("Ik ___ naar Utrecht gegaan.", "Ik ___ naar Utrecht gegaan."), [bi("ben", "ben"), bi("heb", "heb"), bi("was", "was")], 0),
      q("q2", bi("Which verb takes hebben?", "Аль үйл үг hebben-тэй вэ?"), [bi("komen", "komen"), bi("eten", "eten"), bi("blijven", "blijven")], 1),
      q("q3", bi("“Ik heb gefietst” (no destination) vs “Ik ben naar huis gefietst”: why zijn?", "Яагаад “ben naar huis gefietst” вэ?"), [bi("It's polite", "Эелдэг"), bi("It's a question", "Асуулт"), bi("There is a destination", "Очих газартай")], 2),
    ]),
  },
);

const weekend = lesson(
  "gesprek-mijn-weekend",
  bi("Conversation: my weekend", "Яриа: миний амралтын өдөр"),
  bi("Ask and tell what you did at the weekend.", "Амралтын өдрөөр юу хийснээ асууж, ярих."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Sanne: Hoi Bat! Hoe was je weekend?\nBat: Leuk, dank je! Ik ben met vrienden naar Haarlem gefietst.\nSanne: Gezellig! Wat hebben jullie gedaan?\nBat: We hebben de stad bekeken en op een terras gezeten. En jij?\nSanne: Ik ben thuis gebleven. Ik heb gelezen en 's avonds een film gekeken.\nBat: Ook fijn!",
          "Sanne: Hoi Bat! Hoe was je weekend? (Амралтын өдөр чинь ямар байв?)\nBat: Leuk, dank je! Ik ben met vrienden naar Haarlem gefietst. (Найзуудтайгаа Харлем рүү дугуйгаар явсан.)\nSanne: Gezellig! Wat hebben jullie gedaan? (Гоё! Та нар юу хийсэн бэ?)\nBat: We hebben de stad bekeken en op een terras gezeten. En jij? (Хотыг үзэж, кафены гадна сууцгаасан. Чи?)\nSanne: Ik ben thuis gebleven. Ik heb gelezen en 's avonds een film gekeken. (Гэртээ байсан. Ном уншаад, орой кино үзсэн.)\nBat: Ook fijn! (Бас сайхан!)",
        ),
      ),
      note(bi("gezellig is a very Dutch word: cosy, pleasant, good company.", "gezellig нь голландын онцлог үг: тухтай, дотно, сайхан.")),
    ],
    vocabulary: [
      w("Hoe was je weekend?", "ху вас е викэнт?", "How was your weekend?", "Амралтын өдөр чинь ямар байв?"),
      w("leuk", "лөөк", "nice, fun", "гоё, хөгжилтэй"),
      w("gezellig", "хэзэллэх", "cosy, pleasant", "тухтай, дотно"),
      w("bekeken", "бэкээкэн", "looked at, visited", "үзсэн"),
      w("op een terras", "оп эн тэррас", "at an outdoor café", "кафены гадна"),
      w("'s avonds", "саавонтс", "in the evening", "орой"),
    ],
    examples: [
      ex("Hoe was je weekend?", "ху вас е викэнт?", "Амралтын өдөр чинь ямар байв?"),
      ex("Ik ben met vrienden naar Haarlem gefietst.", "ик бэн мэт фрийндэн наар хаарлэм хэфийтст", "Би найзуудтайгаа Харлем руу дугуйгаар явсан."),
      ex("Ik ben thuis gebleven.", "ик бэн тойс хэблээвэн", "Би гэртээ байсан."),
    ],
    quiz: quiz([
      q("q1", bi("How did Bat go to Haarlem?", "Бат Харлем руу юугаар явсан бэ?"), [bi("By bike", "Дугуйгаар"), bi("By train", "Галт тэргээр"), bi("On foot", "Явганаар")], 0),
      q("q2", bi("What did Sanne do in the evening?", "Санне орой юу хийсэн бэ?"), [bi("Sat at a café", "Кафед суусан"), bi("Watched a film", "Кино үзсэн"), bi("Cycled", "Дугуй унасан")], 1),
      q("q3", bi("“gezellig” means…", "“gezellig” гэдэг нь…"), [bi("expensive", "үнэтэй"), bi("boring", "уйтгартай"), bi("cosy, pleasant", "тухтай, дотно")], 2),
    ]),
  },
);

export const dutchA2 = a2Course({
  slug: "dutch-elementary-a2",
  category: "dutch",
  subject: "nl",
  language: bi("Dutch", "Голланд"),
  subtitle: bi("The perfect tense, plans and everyday life in the Netherlands and Belgium.", "Perfectum цаг, төлөвлөгөө, Нидерланд, Бельгийн өдөр тутмын амьдрал."),
  image: "/images/dutch/tulips-monet.jpg",
  imageAlt: bi("Tulip fields painted by Monet", "Монегийн зурсан алтанзул цэцгийн талбай"),
  firstModule: mod(1, "het-verleden", bi("The past", "Өнгөрсөн цаг"), bi("Time words, was / had, the perfect with hebben and zijn.", "Цагийн үгс, was/had, hebben ба zijn-тэй perfectum."), [timeWords, wasHad, perfectumHebben, perfectumZijn, weekend]),
  rest: [...dutchA2Part2, ...dutchA2Part3],
});
