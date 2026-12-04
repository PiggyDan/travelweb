import type { Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";
import { mod } from "./a2-common";

/* Dutch — A2, modules 2–5, for Mongolian speakers. DRAFT, unpublished until reviewed by a Dutch teacher. */

/* ───────────── Module 2: Plans and the future ───────────── */

const deToekomst = lesson(
  "de-toekomst-gaan-en-zullen",
  bi("The future: gaan and zullen", "Ирээдүй цаг: gaan ба zullen"),
  bi("Talk about tomorrow and next year.", "Маргааш, ирэх жилийн тухай ярих."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Three ways to talk about the future", "Ирээдүйн тухай ярих гурван арга"),
        bi(
          "1. The present tense + a time word. This is the most common way: Morgen werk ik thuis (Tomorrow I work at home).\n2. gaan + infinitive at the end, for plans: Ik ga volgend jaar Nederlands studeren. Wij gaan zaterdag verhuizen.\n3. zullen + infinitive, for promises and formal predictions: Ik zal je helpen (I will help you). Het zal morgen regenen.\n\nzullen: ik zal, jij zult (zal), hij/zij zal, wij zullen, jullie zullen, zij zullen.\nIn every case the conjugated verb stands in second place and the infinitive goes to the very end.",
          "1. Одоо цаг + цагийн үг. Хамгийн түгээмэл арга: Morgen werk ik thuis (Маргааш би гэрээсээ ажиллана).\n2. gaan + үйл үгийн үндсэн хэлбэр (төгсгөлд), төлөвлөгөөнд: Ik ga volgend jaar Nederlands studeren (Би ирэх жил голланд хэл сурна). Wij gaan zaterdag verhuizen (Бид бямба гарагт нүүнэ).\n3. zullen + үндсэн хэлбэр, амлалт эсвэл албан ёсны таамаглалд: Ik zal je helpen (Би чамд туслана). Het zal morgen regenen (Маргааш бороо орно).\n\nzullen: ik zal, jij zult (zal), hij/zij zal, wij zullen, jullie zullen, zij zullen.\nАль ч тохиолдолд хувирсан үйл үг хоёрдугаар байранд, үндсэн хэлбэр нь өгүүлбэрийн хамгийн төгсгөлд орно.",
        ),
      ),
      note(bi("In daily speech Dutch people rarely use zullen for plans; “Ik ga…” or just the present tense sounds more natural.", "Өдөр тутмын ярианд голландчууд төлөвлөгөөг zullen-ээр бараг хэлдэггүй; “Ik ga…” эсвэл зүгээр одоо цаг илүү байгалийн сонсогдоно.")),
    ],
    vocabulary: [
      w("morgen", "морхэн", "tomorrow", "маргааш"),
      w("overmorgen", "оовэрморхэн", "the day after tomorrow", "нөгөөдөр"),
      w("volgende week", "фолхэндэ вээк", "next week", "ирэх долоо хоног"),
      w("volgend jaar", "фолхэнт яар", "next year", "ирэх жил"),
      w("straks", "стракс", "later today, soon", "удахгүй, дараа нь"),
      w("binnenkort", "биннэнкорт", "soon", "ойрын үед"),
      w("verhuizen", "фэрхойзэн", "to move house", "нүүх"),
      w("beloven", "бэлоовэн", "to promise", "амлах"),
    ],
    examples: [
      ex("Morgen werk ik thuis.", "морхэн вэрк ик тойс", "Маргааш би гэрээсээ ажиллана."),
      ex("Ik ga volgend jaar in Utrecht studeren.", "ик ха фолхэнт яар ин ютрэхт студээрэн", "Би ирэх жил Утрехтэд суралцана."),
      ex("We gaan straks boodschappen doen.", "вэ хаан стракс боотсхаппэн дун", "Бид удахгүй хүнсний дэлгүүр орно."),
      ex("Ik zal je morgen bellen.", "ик зал е морхэн бэллэн", "Би чам руу маргааш залгана."),
    ],
    quiz: quiz([
      q("q1", bi("Ik ga volgend jaar Nederlands ___.", "Ik ga volgend jaar Nederlands ___."), [bi("studeer", "studeer"), bi("studeren", "studeren"), bi("gestudeerd", "gestudeerd")], 1, bi("After gaan the infinitive goes to the end.", "gaan-ы дараа үндсэн хэлбэр төгсгөлд орно.")),
      q("q2", bi("Which sentence is a promise?", "Аль нь амлалт вэ?"), [bi("Ik zal je helpen.", "Ik zal je helpen."), bi("Ik help je gisteren.", "Ik help je gisteren."), bi("Ik heb je geholpen.", "Ik heb je geholpen.")], 0),
      q("q3", bi("“Нөгөөдөр” in Dutch is…", "“Нөгөөдөр” голландаар…"), [bi("eergisteren", "eergisteren"), bi("morgen", "morgen"), bi("overmorgen", "overmorgen")], 2),
      q("q4", bi("Correct word order:", "Зөв үгийн дараалал:"), [bi("Morgen ik werk thuis.", "Morgen ik werk thuis."), bi("Morgen thuis ik werk.", "Morgen thuis ik werk."), bi("Morgen werk ik thuis.", "Morgen werk ik thuis.")], 2, bi("The verb stays in second place.", "Үйл үг хоёрдугаар байрандаа үлдэнэ.")),
    ]),
  },
);

const ikZouGraag = lesson(
  "ik-zou-graag",
  bi("Ik wil, ik zou graag…", "Ik wil, ik zou graag…: би …-маар байна"),
  bi("Say politely what you want.", "Хүслээ эелдгээр хэлэх."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("willen and graag", "willen ба graag"),
        bi(
          "willen (to want): ik wil, jij wilt, hij/zij wil, wij willen, jullie willen, zij willen.\nIk wil een kopje koffie is correct but can sound direct. Add graag (gladly) to be friendly: Ik wil graag een kopje koffie.\n\nThe most polite form is zou graag … willen (would like to): Ik zou graag een afspraak willen maken. In a shop or café you often hear: Ik wil graag… / Mag ik…?",
          "willen (хүсэх): ik wil, jij wilt, hij/zij wil, wij willen, jullie willen, zij willen.\nIk wil een kopje koffie зөв боловч шууд, бүдүүлэг сонсогдож магадгүй. graag (дуртайяа) нэмбэл найрсаг болно: Ik wil graag een kopje koffie (Нэг аяга кофе авъя).\n\nХамгийн эелдэг хэлбэр нь zou graag … willen (…-мээр байна): Ik zou graag een afspraak willen maken (Би цаг товлуулмаар байна). Дэлгүүр, кафед ихэвчлэн: Ik wil graag… / Mag ik…? гэж хэлдэг.",
        ),
      ),
      text(
        bi("Ik heb zin in…", "Ik heb zin in…: …хиймээр байна"),
        bi(
          "zin hebben in + noun = to feel like: Ik heb zin in pizza. With a verb: zin hebben om … te + infinitive: Ik heb zin om te zwemmen. Question: Heb je zin om mee te gaan? (Do you feel like coming along?)",
          "zin hebben in + нэр үг = …-мээр санагдах: Ik heb zin in pizza (Пицца идмээр байна). Үйл үгтэй бол: zin hebben om … te + үндсэн хэлбэр: Ik heb zin om te zwemmen (Сэлмээр байна). Асуулт: Heb je zin om mee te gaan? (Хамт явмаар байна уу?)",
        ),
      ),
    ],
    vocabulary: [
      w("willen", "виллэн", "to want", "хүсэх"),
      w("graag", "храах", "gladly, please", "дуртайяа"),
      w("ik zou graag … willen", "ик зоу храах … виллэн", "I would like to…", "би …-мээр байна"),
      w("zin hebben in", "зин хэббэн ин", "to feel like", "…-мээр санагдах"),
      w("een afspraak", "эн афспраак", "an appointment", "уулзалт, цаг товлол"),
      w("een kopje koffie", "эн копье коффи", "a cup of coffee", "нэг аяга кофе"),
      w("liever", "лийвэр", "rather", "илүү дуртай"),
    ],
    examples: [
      ex("Ik wil graag een kopje thee.", "ик вил храах эн копье тээ", "Би нэг аяга цай авъя."),
      ex("Ik zou graag een afspraak willen maken.", "ик зоу храах эн афспраак виллэн маакэн", "Би цаг товлуулмаар байна."),
      ex("Heb je zin om mee te gaan?", "хэп е зин ом мээ тэ хаан?", "Чи хамт явмаар байна уу?"),
      ex("Ik drink liever thee.", "ик дринк лийвэр тээ", "Би цай уух нь илүү дээр."),
    ],
    quiz: quiz([
      q("q1", bi("jij ___ (willen)", "jij ___ (willen)"), [bi("wil", "wil"), bi("willen", "willen"), bi("wilt", "wilt")], 2),
      q("q2", bi("The most polite request is…", "Хамгийн эелдэг хүсэлт нь…"), [bi("Ik zou graag een afspraak willen maken.", "Ik zou graag een afspraak willen maken."), bi("Ik wil een afspraak.", "Ik wil een afspraak."), bi("Afspraak!", "Afspraak!")], 0),
      q("q3", bi("Ik heb zin ___ pizza.", "Ik heb zin ___ pizza."), [bi("op", "op"), bi("in", "in"), bi("aan", "aan")], 1),
    ]),
  },
);

const plannenMaken = lesson(
  "plannen-maken",
  bi("Making plans", "Төлөвлөгөө гаргах"),
  bi("Holidays, weekends and trips.", "Амралт, амралтын өдөр, аялал."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("van plan zijn", "van plan zijn: …хийхээр төлөвлөх"),
        bi(
          "van plan zijn om … te + infinitive = to plan to: Ik ben van plan om in de zomer naar Mongolië te gaan.\nop vakantie gaan = to go on holiday: We gaan in juli op vakantie.\nWat ga je dit weekend doen? = What are you doing this weekend?\n\nThe Dutch love to plan: many people book their summer holiday months ahead, and friends often agree a date in their agenda (diary) weeks before.",
          "van plan zijn om … te + үндсэн хэлбэр = …хийхээр төлөвлөх: Ik ben van plan om in de zomer naar Mongolië te gaan (Би зун Монгол руу явахаар төлөвлөж байна).\nop vakantie gaan = амралтаар явах: We gaan in juli op vakantie.\nWat ga je dit weekend doen? = Чи энэ амралтын өдрүүдэд юу хийх вэ?\n\nГолландчууд төлөвлөх дуртай: олон хүн зуны амралтаа хэдэн сарын өмнө захиалдаг, найзууд ч хэдэн долоо хоногийн өмнө agenda (тэмдэглэлийн дэвтэр)-даа өдөр тохирдог.",
        ),
      ),
    ],
    vocabulary: [
      w("de vakantie", "дэ факанси", "holiday", "амралт"),
      w("op vakantie gaan", "оп факанси хаан", "to go on holiday", "амралтаар явах"),
      w("van plan zijn", "фан план зэйн", "to plan, intend", "төлөвлөх, санаатай байх"),
      w("het weekend", "хэт викэнт", "weekend", "амралтын өдрүүд"),
      w("de zomer", "дэ зоомэр", "summer", "зун"),
      w("boeken", "букэн", "to book", "захиалах"),
      w("de reis", "дэ рэйс", "trip, journey", "аялал"),
      w("de agenda", "дэ ахэнда", "diary, schedule", "тэмдэглэлийн дэвтэр, хуваарь"),
    ],
    examples: [
      ex("Wat ga je dit weekend doen?", "ват ха е дит викэнт дун?", "Чи энэ амралтын өдрүүдэд юу хийх вэ?"),
      ex("We gaan in juli op vakantie naar Frankrijk.", "вэ хаан ин юли оп факанси наар франкрэйк", "Бид долдугаар сард Франц руу амралтаар явна."),
      ex("Ik ben van plan om een fiets te kopen.", "ик бэн фан план ом эн фийтс тэ коопэн", "Би унадаг дугуй авахаар төлөвлөж байна."),
      ex("Heb je de reis al geboekt?", "хэп е дэ рэйс ал хэбукт?", "Чи аяллаа захиалчихсан уу?"),
    ],
    quiz: quiz([
      q("q1", bi("Ik ben van plan om naar Gent ___.", "Ik ben van plan om naar Gent ___."), [bi("te gaan", "te gaan"), bi("gaan", "gaan"), bi("ga", "ga")], 0),
      q("q2", bi("“op vakantie gaan” means…", "“op vakantie gaan” гэдэг нь…"), [bi("to work", "ажиллах"), bi("to stay home", "гэртээ байх"), bi("to go on holiday", "амралтаар явах")], 2),
      q("q3", bi("“Чи энэ амралтын өдрүүдэд юу хийх вэ?” is…", "“Чи энэ амралтын өдрүүдэд юу хийх вэ?” нь…"), [bi("Wat heb je dit weekend gedaan?", "Wat heb je dit weekend gedaan?"), bi("Wat ga je dit weekend doen?", "Wat ga je dit weekend doen?"), bi("Waar was je dit weekend?", "Waar was je dit weekend?")], 1),
    ]),
  },
);

const kunnenMogen = lesson(
  "kunnen-mogen-moeten",
  bi("Kunnen, mogen, moeten", "Kunnen, mogen, moeten: чадах, болох, ёстой"),
  bi("Ability, permission and obligation.", "Чадвар, зөвшөөрөл, үүрэг."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("The modal verbs", "Модаль үйл үгс"),
        bi(
          "kunnen (can, be able to): ik kan, jij kunt/kan, hij kan, wij kunnen, jullie kunnen, zij kunnen\nmogen (may, be allowed to): ik mag, jij mag, hij mag, wij mogen, jullie mogen, zij mogen\nmoeten (must, have to): ik moet, jij moet, hij moet, wij moeten, jullie moeten, zij moeten\nwillen (want): ik wil, jij wilt, hij wil, wij willen…\n\nNote: ik, hij and zij have no -t: ik kan, hij mag, zij wil.",
          "kunnen (чадах): ik kan, jij kunt/kan, hij kan, wij kunnen, jullie kunnen, zij kunnen\nmogen (болох, зөвшөөрөгдөх): ik mag, jij mag, hij mag, wij mogen, jullie mogen, zij mogen\nmoeten (ёстой, заавал): ik moet, jij moet, hij moet, wij moeten, jullie moeten, zij moeten\nwillen (хүсэх): ik wil, jij wilt, hij wil, wij willen…\n\nАнхаар: ik, hij, zij-тэй үед -t залгагдахгүй: ik kan, hij mag, zij wil.",
        ),
      ),
      text(
        bi("Word order", "Үгийн дараалал"),
        bi(
          "The modal verb is in second place, the infinitive goes to the end: Ik kan goed zwemmen. Je mag hier niet parkeren. Ik moet morgen vroeg werken.\nQuestion: the modal comes first: Kun je mij helpen? Mag ik even binnenkomen?\n\nmogen is permission, kunnen is ability or possibility: Mag ik hier roken? – Nee, dat mag niet. Kun je zwemmen? – Ja, dat kan ik.",
          "Модаль үйл үг хоёрдугаар байранд, үндсэн хэлбэр төгсгөлд орно: Ik kan goed zwemmen (Би сайн сэлж чадна). Je mag hier niet parkeren (Энд машин тавьж болохгүй). Ik moet morgen vroeg werken (Маргааш эрт ажиллах ёстой).\nАсуулт: модаль үйл үг эхэнд: Kun je mij helpen? (Чи надад тусалж чадах уу?) Mag ik even binnenkomen? (Би түр орж болох уу?)\n\nmogen бол зөвшөөрөл, kunnen бол чадвар эсвэл боломж: Mag ik hier roken? – Nee, dat mag niet (Энд тамхи татаж болох уу? – Үгүй, болохгүй). Kun je zwemmen? – Ja, dat kan ik (Чи сэлж чадах уу? – Тийм, чадна).",
        ),
      ),
      note(bi("Kun je…? (with jij) loses the -t when jij/je comes after the verb, just like every Dutch verb: jij kunt → kun jij?", "jij/je үйл үгийн араас орвол -t унана, бүх голланд үйл үгтэй адил: jij kunt → kun jij?")),
    ],
    vocabulary: [
      w("kunnen", "кюннэн", "can, to be able to", "чадах"),
      w("mogen", "моохэн", "may, to be allowed", "болох, зөвшөөрөгдөх"),
      w("moeten", "мутэн", "must, to have to", "ёстой, заавал"),
      w("parkeren", "паркээрэн", "to park", "машин тавих"),
      w("roken", "роокэн", "to smoke", "тамхи татах"),
      w("vroeg", "фрух", "early", "эрт"),
      w("dat mag niet", "дат мах нийт", "that's not allowed", "тэгж болохгүй"),
      w("helpen", "хэлпэн", "to help", "туслах"),
    ],
    examples: [
      ex("Ik kan goed zwemmen.", "ик кан хут звэммэн", "Би сайн сэлж чадна."),
      ex("Je mag hier niet parkeren.", "е мах хийр нийт паркээрэн", "Энд машин тавьж болохгүй."),
      ex("Ik moet morgen vroeg werken.", "ик мут морхэн фрух вэркэн", "Би маргааш эрт ажиллах ёстой."),
      ex("Kun je mij helpen?", "кюн е мэй хэлпэн?", "Чи надад тусалж чадах уу?"),
      ex("Mag ik even binnenkomen?", "мах ик ээвэн биннэнкоомэн?", "Би түр орж болох уу?"),
    ],
    quiz: quiz([
      q("q1", bi("Ik ___ morgen vroeg werken. (have to)", "Ik ___ morgen vroeg werken. (ёстой)"), [bi("mag", "mag"), bi("moet", "moet"), bi("kan", "kan")], 1),
      q("q2", bi("Asking permission: “___ ik hier roken?”", "Зөвшөөрөл асуух: “___ ik hier roken?”"), [bi("Mag", "Mag"), bi("Moet", "Moet"), bi("Wil", "Wil")], 0),
      q("q3", bi("Correct word order:", "Зөв үгийн дараалал:"), [bi("Ik kan zwemmen goed.", "Ik kan zwemmen goed."), bi("Ik zwemmen kan goed.", "Ik zwemmen kan goed."), bi("Ik kan goed zwemmen.", "Ik kan goed zwemmen.")], 2),
      q("q4", bi("wij ___ (kunnen)", "wij ___ (kunnen)"), [bi("kan", "kan"), bi("kunt", "kunt"), bi("kunnen", "kunnen")], 2),
    ]),
  },
);

const afspreken = lesson(
  "gesprek-afspreken-met-een-vriend",
  bi("Conversation: meeting a friend", "Яриа: найзтайгаа уулзах"),
  bi("Invite, agree a time, accept or decline.", "Урих, цаг тохирох, зөвшөөрөх, татгалзах."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Lotte: Hé Tuya! Heb je zin om zaterdag naar de markt te gaan?\nTuya: Zaterdag kan ik helaas niet, ik moet werken. Kan het ook zondag?\nLotte: Zondag is de markt dicht. Zullen we zondag dan naar het museum gaan?\nTuya: Goed idee! Hoe laat spreken we af?\nLotte: Om twee uur bij het station?\nTuya: Dat komt goed uit. Tot zondag!\nLotte: Tot zondag!",
          "Lotte: Hé Tuya! Heb je zin om zaterdag naar de markt te gaan? (Бямба гарагт зах руу явмаар байна уу?)\nTuya: Zaterdag kan ik helaas niet, ik moet werken. Kan het ook zondag? (Харамсалтай нь бямба гарагт болохгүй, ажиллах ёстой. Ням гарагт болох уу?)\nLotte: Zondag is de markt dicht. Zullen we zondag dan naar het museum gaan? (Ням гарагт зах хаалттай. Тэгвэл ням гарагт музей явах уу?)\nTuya: Goed idee! Hoe laat spreken we af? (Сайн санаа! Хэдэн цагт уулзах вэ?)\nLotte: Om twee uur bij het station? (Хоёр цагт галт тэрэгний буудал дээр үү?)\nTuya: Dat komt goed uit. Tot zondag! (Яг тохирч байна. Ням гарагт уулзъя!)\nLotte: Tot zondag! (Ням гарагт уулзъя!)",
        ),
      ),
      note(bi("Zullen we…? = Shall we…? / Let's… It is the usual way to suggest something. afspreken is separable: we spreken af (we agree / meet), we hebben afgesproken.", "Zullen we…? = …-х уу? / …-цгаая. Санал тавих хамгийн түгээмэл арга. afspreken нь салдаг үйл үг: we spreken af (бид тохирно, уулзана), we hebben afgesproken (бид тохирсон).")),
    ],
    vocabulary: [
      w("Zullen we…?", "зюллэн вэ…?", "Shall we…?", "…-х уу? …-цгаая"),
      w("afspreken", "афспрээкэн", "to arrange to meet", "уулзахаар тохирох"),
      w("helaas", "хэлаас", "unfortunately", "харамсалтай нь"),
      w("Dat komt goed uit.", "дат комт хут ойт", "That suits me.", "Яг тохирч байна."),
      w("Hoe laat?", "ху лаат?", "What time?", "Хэдэн цагт?"),
      w("dicht", "дихт", "closed", "хаалттай"),
      w("Goed idee!", "хут идээ!", "Good idea!", "Сайн санаа!"),
      w("Tot zondag!", "тот зондах!", "See you Sunday!", "Ням гарагт уулзъя!"),
    ],
    examples: [
      ex("Heb je zin om zaterdag naar de markt te gaan?", "хэп е зин ом заатэрдах наар дэ маркт тэ хаан?", "Бямба гарагт зах руу явмаар байна уу?"),
      ex("Zaterdag kan ik helaas niet.", "заатэрдах кан ик хэлаас нийт", "Харамсалтай нь бямба гарагт би болохгүй."),
      ex("Zullen we naar het museum gaan?", "зюллэн вэ наар хэт мюзээюм хаан?", "Музей явах уу?"),
      ex("Hoe laat spreken we af?", "ху лаат спрээкэн вэ аф?", "Хэдэн цагт уулзах вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("Why can't Tuya go on Saturday?", "Туяа яагаад бямба гарагт явж чадахгүй вэ?"), [bi("She is ill", "Өвчтэй"), bi("She has to work", "Ажиллах ёстой"), bi("The market is closed", "Зах хаалттай")], 1),
      q("q2", bi("Where do they meet?", "Тэд хаана уулзах вэ?"), [bi("At the market", "Зах дээр"), bi("At the museum", "Музейд"), bi("At the station", "Буудал дээр")], 2),
      q("q3", bi("“Dat komt goed uit” means…", "“Dat komt goed uit” гэдэг нь…"), [bi("That suits me", "Яг тохирч байна"), bi("It's too late", "Хэтэрхий оройтсон"), bi("I'm going out", "Би гарч байна")], 0),
      q("q4", bi("To suggest something you say…", "Санал тавихдаа…"), [bi("Moeten we…?", "Moeten we…?"), bi("Zullen we…?", "Zullen we…?"), bi("Hebben we…?", "Hebben we…?")], 1),
    ]),
  },
);

/* ───────────── Module 3: Shopping and comparing ───────────── */

const kleding = lesson(
  "kleding-en-maten",
  bi("Clothes, sizes and colours", "Хувцас, хэмжээ, өнгө"),
  bi("Ask for a size and colour; de/het and the adjective -e.", "Хэмжээ, өнгө асуух; de/het ба тэмдэг нэрийн -e."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Clothes", "Хувцас"),
        bi(
          "de broek (trousers), de jas (coat), de jurk (dress), de trui (sweater), de rok (skirt), het overhemd (shirt), het T-shirt, de schoenen (shoes).\nWelke maat heeft u? = What size are you? Ik heb maat 38 / maat M. Heeft u deze broek ook in het zwart?",
          "de broek (өмд), de jas (пальто, хүрэм), de jurk (даашинз), de trui (ноосон цамц), de rok (банзал), het overhemd (эрэгтэй цамц), het T-shirt (футболк), de schoenen (гутал).\nWelke maat heeft u? = Та ямар хэмжээтэй вэ? Ik heb maat 38 / maat M. Heeft u deze broek ook in het zwart? (Энэ өмд хар өнгөтэй байгаа юу?)",
        ),
      ),
      text(
        bi("The adjective: when to add -e", "Тэмдэг нэр: хэзээ -e нэмэх вэ"),
        bi(
          "Before a noun the adjective usually gets -e: de rode jas, een rode jas, de witte schoenen, het blauwe overhemd.\nOne exception: an het-word with een (or no article) has no -e: een blauw overhemd, een duur T-shirt.\nAfter the verb (not before a noun) there is never -e: De jas is rood.\n\nLearn every noun with de or het. About two thirds of nouns are de-words; all plurals are de: het overhemd → de overhemden.",
          "Нэр үгийн өмнө тэмдэг нэр ихэвчлэн -e авна: de rode jas (улаан пальто), een rode jas, de witte schoenen (цагаан гутал), het blauwe overhemd (цэнхэр цамц).\nНэг үл хамаарах зүйл: het-үг een-тэй (эсвэл артикльгүй) бол -e авахгүй: een blauw overhemd, een duur T-shirt.\nҮйл үгийн дараа (нэр үгийн өмнө биш) хэзээ ч -e авахгүй: De jas is rood (Пальто улаан).\n\nНэр үг бүрийг de эсвэл het-тэй нь цээжил. Нэр үгийн гуравны хоёр орчим нь de-үг; бүх олон тоо de: het overhemd → de overhemden.",
        ),
      ),
    ],
    vocabulary: [
      w("de broek", "дэ брук", "trousers", "өмд"),
      w("de jas", "дэ яс", "coat, jacket", "пальто, хүрэм"),
      w("de trui", "дэ трой", "sweater", "ноосон цамц"),
      w("het overhemd", "хэт оовэрхэмт", "shirt", "эрэгтэй цамц"),
      w("de schoenen", "дэ схунэн", "shoes", "гутал"),
      w("de maat", "дэ маат", "size", "хэмжээ"),
      w("rood", "роот", "red", "улаан"),
      w("zwart", "зварт", "black", "хар"),
      w("blauw", "блау", "blue", "цэнхэр"),
    ],
    examples: [
      ex("Welke maat heeft u?", "вэлкэ маат хээфт ю?", "Та ямар хэмжээтэй вэ?"),
      ex("Ik zoek een warme trui.", "ик зук эн вармэ трой", "Би дулаан ноосон цамц хайж байна."),
      ex("Heeft u deze broek ook in het zwart?", "хээфт ю дээзэ брук оок ин хэт зварт?", "Энэ өмд хар өнгөтэй байгаа юу?"),
      ex("Ik neem het blauwe overhemd.", "ик нээм хэт блауэ оовэрхэмт", "Би цэнхэр цамцыг авъя."),
    ],
    quiz: quiz([
      q("q1", bi("een ___ overhemd (blue)", "een ___ overhemd (цэнхэр)"), [bi("blauwe", "blauwe"), bi("blauw", "blauw"), bi("blauwen", "blauwen")], 1, bi("het-word + een: no -e.", "het-үг + een: -e авахгүй.")),
      q("q2", bi("de ___ jas (red)", "de ___ jas (улаан)"), [bi("rode", "rode"), bi("rood", "rood"), bi("roden", "roden")], 0),
      q("q3", bi("“Та ямар хэмжээтэй вэ?” is…", "“Та ямар хэмжээтэй вэ?” нь…"), [bi("Welke kleur heeft u?", "Welke kleur heeft u?"), bi("Hoeveel kost het?", "Hoeveel kost het?"), bi("Welke maat heeft u?", "Welke maat heeft u?")], 2),
      q("q4", bi("The plural of every noun takes…", "Бүх нэр үгийн олон тоо…"), [bi("het", "het"), bi("de", "de"), bi("een", "een")], 1),
    ]),
  },
);

const vergelijken = lesson(
  "groter-goedkoper-beter",
  bi("Bigger, cheaper, better", "Groter, goedkoper, beter: харьцуулах"),
  bi("Comparatives and superlatives.", "Харьцуулах, давуулах зэрэг."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("-er and -st", "-er ба -st"),
        bi(
          "Comparative: adjective + -er (+ dan = than): groot → groter, klein → kleiner, goedkoop → goedkoper. Deze jas is groter dan die jas.\nAfter -r add -der: duur → duurder, ver → verder.\nSuperlative: + -st: groot → grootst, klein → kleinst, duur → duurst. Before a noun: de grootste winkel. After the verb: het + -st: Deze is het goedkoopst.\n\nSpelling: a long vowel stays long: groot → groter (one o), a short vowel doubles the consonant: dik → dikker.",
          "Харьцуулах зэрэг: тэмдэг нэр + -er (+ dan = …-аас): groot → groter (илүү том), klein → kleiner (илүү жижиг), goedkoop → goedkoper (илүү хямд). Deze jas is groter dan die jas (Энэ пальто тэр пальтоноос том).\n-r-ээр төгссөн бол -der: duur → duurder (илүү үнэтэй), ver → verder (илүү хол).\nДавуулах зэрэг: + -st: groot → grootst, klein → kleinst, duur → duurst. Нэр үгийн өмнө: de grootste winkel (хамгийн том дэлгүүр). Үйл үгийн дараа: het + -st: Deze is het goedkoopst (Энэ нь хамгийн хямд).\n\nБичлэг: урт эгшиг урт хэвээр: groot → groter (нэг o), богино эгшгийн дараа гийгүүлэгч давхарлана: dik → dikker.",
        ),
      ),
      text(
        bi("Irregular and “as … as”", "Дүрмийн бус ба “адил”"),
        bi(
          "goed → beter → best, veel → meer → meest, weinig → minder → minst, graag → liever → liefst.\nEqual: even … als: Mijn jas is even duur als jouw jas (My coat is as expensive as yours). Not equal: niet zo … als: Deze trui is niet zo warm als die.",
          "goed (сайн) → beter → best, veel (их) → meer → meest, weinig (бага) → minder → minst, graag (дуртай) → liever → liefst.\nАдил: even … als: Mijn jas is even duur als jouw jas (Миний пальто чинийхтэй адил үнэтэй). Адилгүй: niet zo … als: Deze trui is niet zo warm als die (Энэ цамц тэрэн шиг дулаан биш).",
        ),
      ),
    ],
    vocabulary: [
      w("groter dan", "хроотэр дан", "bigger than", "…-аас том"),
      w("goedkoop", "хуткоп", "cheap", "хямд"),
      w("duur", "дүүр", "expensive", "үнэтэй"),
      w("beter", "бээтэр", "better", "илүү сайн"),
      w("best", "бэст", "best", "хамгийн сайн"),
      w("meer", "мээр", "more", "илүү их"),
      w("even … als", "ээвэн … алс", "as … as", "…-тай адил"),
      w("de winkel", "дэ винкэл", "shop", "дэлгүүр"),
    ],
    examples: [
      ex("Deze jas is duurder dan die jas.", "дээзэ яс ис дүүрдэр дан ди яс", "Энэ пальто тэр пальтоноос үнэтэй."),
      ex("De markt is goedkoper dan de supermarkt.", "дэ маркт ис хуткоопэр дан дэ сюпэрмаркт", "Зах супермаркетаас хямд."),
      ex("Dit is de beste bakker van de stad.", "дит ис дэ бэстэ баккэр фан дэ стат", "Энэ бол хотын хамгийн сайн талх нарийн боовны газар."),
      ex("Ik drink liever thee dan koffie.", "ик дринк лийвэр тээ дан коффи", "Би кофеноос илүү цай уух дуртай."),
    ],
    quiz: quiz([
      q("q1", bi("duur → comparative?", "duur → харьцуулах зэрэг?"), [bi("duurer", "duurer"), bi("duurder", "duurder"), bi("meer duur", "meer duur")], 1),
      q("q2", bi("goed → superlative?", "goed → давуулах зэрэг?"), [bi("best", "best"), bi("goedst", "goedst"), bi("beter", "beter")], 0),
      q("q3", bi("Deze jas is groter ___ die jas.", "Deze jas is groter ___ die jas."), [bi("als", "als"), bi("of", "of"), bi("dan", "dan")], 2),
      q("q4", bi("“Миний пальто чинийхтэй адил үнэтэй.”", "“Миний пальто чинийхтэй адил үнэтэй.”"), [bi("Mijn jas is duurder dan jouw jas.", "Mijn jas is duurder dan jouw jas."), bi("Mijn jas is het duurst.", "Mijn jas is het duurst."), bi("Mijn jas is even duur als jouw jas.", "Mijn jas is even duur als jouw jas.")], 2),
    ]),
  },
);

const inDeWinkel = lesson(
  "in-de-winkel",
  bi("At the shop", "Дэлгүүрт"),
  bi("Asking, trying on and returning.", "Асуух, өмсөж үзэх, буцаах."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Useful phrases", "Хэрэгтэй хэллэгүүд"),
        bi(
          "Kan ik u helpen? – Nee, dank u, ik kijk even rond.\nMag ik dit passen? (May I try this on?) – Ja, de paskamer is daar.\nHet past niet. Het is te klein / te groot. Heeft u een maat groter?\nKan ik dit ruilen? (exchange) Kan ik dit terugbrengen? (return) – Ja, met de bon, binnen 30 dagen.\n\nrondkijken and terugbrengen are separable verbs: the prefix goes to the end: Ik kijk even rond. Ik breng de jas terug.",
          "Kan ik u helpen? (Танд туслах уу?) – Nee, dank u, ik kijk even rond (Үгүй ээ, баярлалаа, зүгээр үзэж байна).\nMag ik dit passen? (Үүнийг өмсөж үзэж болох уу?) – Ja, de paskamer is daar (Тийм, өмсөж үзэх өрөө тэнд байна).\nHet past niet (Таарахгүй байна). Het is te klein / te groot (Хэтэрхий жижиг / том). Heeft u een maat groter? (Нэг размер том байгаа юу?)\nKan ik dit ruilen? (Үүнийг сольж болох уу?) Kan ik dit terugbrengen? (Буцааж болох уу?) – Ja, met de bon, binnen 30 dagen (Тийм, баримттай бол 30 хоногийн дотор).\n\nrondkijken, terugbrengen нь салдаг үйл үг: угтвар нь төгсгөлд очно: Ik kijk even rond. Ik breng de jas terug.",
        ),
      ),
    ],
    vocabulary: [
      w("rondkijken", "ронткэйкэн", "to look around", "эргэн тойрноо үзэх"),
      w("passen", "пассэн", "to try on; to fit", "өмсөж үзэх; таарах"),
      w("de paskamer", "дэ паскаамэр", "fitting room", "өмсөж үзэх өрөө"),
      w("te klein", "тэ клэйн", "too small", "хэтэрхий жижиг"),
      w("ruilen", "ройлэн", "to exchange", "солих"),
      w("terugbrengen", "тэрюхбрэнхэн", "to bring back, return", "буцааж авчрах"),
      w("de bon", "дэ бон", "receipt", "баримт"),
      w("de aanbieding", "дэ аанбийдинх", "special offer", "хямдралтай санал"),
    ],
    examples: [
      ex("Ik kijk even rond, dank u.", "ик кэйк ээвэн ронт, данк ю", "Би зүгээр үзэж байна, баярлалаа."),
      ex("Mag ik deze broek passen?", "мах ик дээзэ брук пассэн?", "Энэ өмдийг өмсөж үзэж болох уу?"),
      ex("De schoenen zijn te klein.", "дэ схунэн зэйн тэ клэйн", "Гутал хэтэрхий жижиг байна."),
      ex("Ik wil deze trui graag ruilen.", "ик вил дээзэ трой храах ройлэн", "Би энэ цамцыг солимоор байна."),
    ],
    quiz: quiz([
      q("q1", bi("“Mag ik dit passen?” means…", "“Mag ik dit passen?” гэдэг нь…"), [bi("May I pay?", "Төлж болох уу?"), bi("May I try this on?", "Үүнийг өмсөж үзэж болох уу?"), bi("May I pass?", "Гарч болох уу?")], 1),
      q("q2", bi("Ik ___ de jas morgen ___. (terugbrengen)", "Ik ___ de jas morgen ___. (terugbrengen)"), [bi("breng … terug", "breng … terug"), bi("terugbreng … –", "terugbreng … –"), bi("terug … breng", "terug … breng")], 0),
      q("q3", bi("To return something you usually need…", "Юм буцаахад ихэвчлэн юу хэрэгтэй вэ?"), [bi("de paskamer", "de paskamer"), bi("de maat", "de maat"), bi("de bon", "de bon")], 2),
    ]),
  },
);

const betalen = lesson(
  "betalen-en-pinnen",
  bi("Paying", "Төлбөр төлөх"),
  bi("Cards, cash, change and receipts.", "Карт, бэлэн мөнгө, хариулт, баримт."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Pinnen or contant?", "Pinnen уу, contant уу?"),
        bi(
          "In the Netherlands almost everyone pays by debit card: pinnen (from PIN). Many shops and cafés are pinnen only (alleen pinnen). Contant = cash.\nAt the till (de kassa): Dat is dan twaalf euro vijftig. – Kan ik pinnen? – Ja hoor. U kunt de pas tegen het apparaat houden (contactless). – Wilt u de bon? – Nee, dank u.\nPrices: €12,50 = twaalf euro vijftig; €0,95 = vijfennegentig cent.\nIn Belgium people say met de kaart betalen; the national card system there is Bancontact.",
          "Нидерландад бараг бүх хүн дебит картаар төлдөг: pinnen (PIN-ээс гаралтай). Олон дэлгүүр, кафе зөвхөн картаар (alleen pinnen) авдаг. Contant = бэлэн мөнгө.\nКасс (de kassa) дээр: Dat is dan twaalf euro vijftig (Нийт арван хоёр евро тавин цент). – Kan ik pinnen? (Картаар төлж болох уу?) – Ja hoor (Болно). U kunt de pas tegen het apparaat houden (Картаа төхөөрөмжид ойртуулж болно). – Wilt u de bon? (Баримт авах уу?) – Nee, dank u.\nҮнэ: €12,50 = twaalf euro vijftig; €0,95 = vijfennegentig cent.\nБельгид met de kaart betalen гэж хэлдэг; тэндхийн үндэсний картын систем нь Bancontact.",
        ),
      ),
      note(bi("Prices use a comma, not a point: €3,99. Numbers 21–99 are said “one-and-twenty”: vijfennegentig = 5 + 90.", "Үнэд цэг биш таслал хэрэглэнэ: €3,99. 21–99 тоог “нэг ба хорь” гэж хэлнэ: vijfennegentig = 5 + 90.")),
    ],
    vocabulary: [
      w("pinnen", "пиннэн", "to pay by card", "картаар төлөх"),
      w("contant", "контант", "cash", "бэлнээр"),
      w("de kassa", "дэ касса", "till, checkout", "касс"),
      w("de pinpas", "дэ пинпас", "debit card", "дебит карт"),
      w("het wisselgeld", "хэт виссэлхэлт", "change", "хариулт мөнгө"),
      w("de bon", "дэ бон", "receipt", "баримт"),
      w("Hoeveel kost het?", "хувээл кост хэт?", "How much is it?", "Хэд вэ?"),
      w("alleen pinnen", "аллээн пиннэн", "card only", "зөвхөн картаар"),
    ],
    examples: [
      ex("Hoeveel kost deze jas?", "хувээл кост дээзэ яс?", "Энэ пальто хэд вэ?"),
      ex("Kan ik hier pinnen?", "кан ик хийр пиннэн?", "Энд картаар төлж болох уу?"),
      ex("Dat is dan twaalf euro vijftig.", "дат ис дан тваалф өйро фэйфтэх", "Нийт арван хоёр евро тавин цент."),
      ex("Ik betaal contant.", "ик бэтаал контант", "Би бэлнээр төлнө."),
    ],
    quiz: quiz([
      q("q1", bi("“pinnen” means…", "“pinnen” гэдэг нь…"), [bi("to pay cash", "бэлнээр төлөх"), bi("to pay by card", "картаар төлөх"), bi("to save money", "мөнгө хадгалах")], 1),
      q("q2", bi("€4,75 is said…", "€4,75-ыг хэрхэн хэлэх вэ?"), [bi("vier euro vijfenzeventig", "vier euro vijfenzeventig"), bi("vier euro zeventigvijf", "vier euro zeventigvijf"), bi("vier punt vijfenzeventig", "vier punt vijfenzeventig")], 0),
      q("q3", bi("“Wilt u de bon?” – the cashier is offering…", "“Wilt u de bon?” – кассчин юу санал болгож байна вэ?"), [bi("a bag", "уут"), bi("a discount", "хямдрал"), bi("the receipt", "баримт")], 2),
    ]),
  },
);

const cadeau = lesson(
  "gesprek-een-cadeau-kopen",
  bi("Conversation: buying a present", "Яриа: бэлэг авах"),
  bi("Put it all together, plus object pronouns.", "Бүгдийг хэрэглэх, мөн тусагдахуун төлөөний үг."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Verkoper: Goedemiddag, kan ik u helpen?\nBat: Ja, graag. Ik zoek een cadeau voor mijn vriendin. Ze is volgende week jarig.\nVerkoper: Wat vindt ze leuk?\nBat: Ze houdt van sjaals. Heeft u een warme sjaal?\nVerkoper: Deze rode sjaal is heel mooi. Of deze groene, die is iets goedkoper.\nBat: De rode is mooier. Hoeveel kost hij?\nVerkoper: Vijfendertig euro. Zal ik hem inpakken?\nBat: Ja, graag. Kan ik hem ruilen als hij haar niet bevalt?\nVerkoper: Natuurlijk, met de bon binnen dertig dagen.",
          "Verkoper: Goedemiddag, kan ik u helpen? (Өдрийн мэнд, танд туслах уу?)\nBat: Ja, graag. Ik zoek een cadeau voor mijn vriendin. Ze is volgende week jarig. (Тийм ээ. Найз охиндоо бэлэг хайж байна. Ирэх долоо хоногт түүний төрсөн өдөр.)\nVerkoper: Wat vindt ze leuk? (Тэр юунд дуртай вэ?)\nBat: Ze houdt van sjaals. Heeft u een warme sjaal? (Ороолтонд дуртай. Дулаан ороолт байна уу?)\nVerkoper: Deze rode sjaal is heel mooi. Of deze groene, die is iets goedkoper. (Энэ улаан ороолт их гоё. Эсвэл энэ ногоон, арай хямд.)\nBat: De rode is mooier. Hoeveel kost hij? (Улаан нь илүү гоё. Хэд вэ?)\nVerkoper: Vijfendertig euro. Zal ik hem inpakken? (Гучин таван евро. Боож өгөх үү?)\nBat: Ja, graag. Kan ik hem ruilen als hij haar niet bevalt? (Тийм ээ. Түүнд таалагдахгүй бол сольж болох уу?)\nVerkoper: Natuurlijk, met de bon binnen dertig dagen. (Мэдээж, баримттай бол гучин хоногийн дотор.)",
        ),
      ),
      text(
        bi("Object pronouns", "Тусагдахуун төлөөний үг"),
        bi(
          "me/mij (me), je/jou (you), hem (him, and de-words like de sjaal), haar (her), ons (us), jullie (you, plural), ze/hen/hun (them).\nZal ik hem inpakken? = Shall I wrap it (de sjaal)? Ik bel je morgen. Kun je mij helpen? Ik zie ze vaak.\nFor het-words use het: Het boek? Ik heb het gelezen.",
          "me/mij (намайг, надад), je/jou (чамайг), hem (түүнийг – эрэгтэй, мөн de sjaal гэх мэт de-үг), haar (түүнийг – эмэгтэй), ons (биднийг), jullie (та нарыг), ze/hen/hun (тэднийг).\nZal ik hem inpakken? = Үүнийг (ороолтыг) боож өгөх үү? Ik bel je morgen (Маргааш чам руу залгана). Kun je mij helpen? Ik zie ze vaak (Би тэднийг байнга хардаг).\nhet-үгийн хувьд het: Het boek? Ik heb het gelezen (Ном уу? Би уншсан).",
        ),
      ),
    ],
    vocabulary: [
      w("het cadeau", "хэт кадоо", "present, gift", "бэлэг"),
      w("jarig zijn", "яарих зэйн", "to have a birthday", "төрсөн өдөртэй байх"),
      w("houden van", "хаудэн фан", "to love, like", "дуртай байх"),
      w("de sjaal", "дэ шаал", "scarf", "ороолт"),
      w("inpakken", "инпаккэн", "to wrap", "боох"),
      w("hem", "хэм", "him, it (de-word)", "түүнийг"),
      w("haar", "хаар", "her", "түүнийг (эмэгтэй)"),
      w("natuurlijk", "натүүрлэк", "of course", "мэдээж"),
    ],
    examples: [
      ex("Ik zoek een cadeau voor mijn vriendin.", "ик зук эн кадоо фоор мэйн фрийндин", "Би найз охиндоо бэлэг хайж байна."),
      ex("Ze houdt van sjaals.", "зэ хаут фан шаалс", "Тэр ороолтонд дуртай."),
      ex("Zal ik hem inpakken?", "зал ик хэм инпаккэн?", "Үүнийг боож өгөх үү?"),
      ex("Ik bel je morgen.", "ик бэл е морхэн", "Би маргааш чам руу залгана."),
    ],
    quiz: quiz([
      q("q1", bi("Who is the present for?", "Бэлэг хэнд зориулсан бэ?"), [bi("Bat's mother", "Батын ээж"), bi("Bat's colleague", "Батын хамтран ажиллагч"), bi("Bat's girlfriend", "Батын найз охин")], 2),
      q("q2", bi("Which scarf is cheaper?", "Аль ороолт нь хямд вэ?"), [bi("The green one", "Ногоон"), bi("The red one", "Улаан"), bi("Same price", "Адилхан үнэтэй")], 0),
      q("q3", bi("“Zal ik hem inpakken?” – hem refers to…", "“Zal ik hem inpakken?” – hem нь юуг заана вэ?"), [bi("Bat", "Бат"), bi("the scarf (de sjaal)", "ороолт (de sjaal)"), bi("the shop", "дэлгүүр")], 1),
      q("q4", bi("Kun je ___ helpen? (me)", "Kun je ___ helpen? (намайг)"), [bi("ik", "ik"), bi("mijn", "mijn"), bi("mij", "mij")], 2),
    ]),
  },
);

/* ───────────── Module 4: Health and the body ───────────── */

const hetLichaam = lesson(
  "het-lichaam",
  bi("The body", "Хүний бие"),
  bi("Words for the body and face.", "Бие, нүүрний үгс."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Head to toe", "Толгойноос хөл хүртэл"),
        bi(
          "het hoofd (head), het gezicht (face), het oog – de ogen (eye – eyes), het oor – de oren (ear), de neus (nose), de mond (mouth), de tand (tooth), de keel (throat), de nek (neck), de schouder (shoulder), de arm, de hand, de vinger, de rug (back), de buik (stomach), het been – de benen (leg), de knie (knee), de voet (foot).\n\nNotice the het-words: het hoofd, het gezicht, het oog, het oor, het been. Plurals are always de: de ogen, de benen.",
          "het hoofd (толгой), het gezicht (нүүр), het oog – de ogen (нүд), het oor – de oren (чих), de neus (хамар), de mond (ам), de tand (шүд), de keel (хоолой), de nek (хүзүү), de schouder (мөр), de arm (гар, бугуйнаас дээш), de hand (гар, сарвуу), de vinger (хуруу), de rug (нуруу), de buik (гэдэс), het been – de benen (хөл), de knie (өвдөг), de voet (хөлийн тавхай).\n\nhet-үгсийг анхаар: het hoofd, het gezicht, het oog, het oor, het been. Олон тоо үргэлж de: de ogen, de benen.",
        ),
      ),
    ],
    vocabulary: [
      w("het hoofd", "хэт хоофт", "head", "толгой"),
      w("het oog", "хэт оох", "eye", "нүд"),
      w("de keel", "дэ кээл", "throat", "хоолой"),
      w("de rug", "дэ рюх", "back", "нуруу"),
      w("de buik", "дэ бойк", "stomach, belly", "гэдэс"),
      w("het been", "хэт бээн", "leg", "хөл"),
      w("de voet", "дэ фут", "foot", "хөлийн тавхай"),
      w("de tand", "дэ тант", "tooth", "шүд"),
      w("de schouder", "дэ схаудэр", "shoulder", "мөр"),
    ],
    examples: [
      ex("Ik heb blauwe ogen.", "ик хэп блауэ оохэн", "Би цэнхэр нүдтэй."),
      ex("Mijn rug is stijf.", "мэйн рюх ис стэйф", "Миний нуруу хөшиж байна."),
      ex("Was je handen!", "вас е хандэн!", "Гараа угаа!"),
    ],
    quiz: quiz([
      q("q1", bi("“Толгой” in Dutch is…", "“Толгой” голландаар…"), [bi("de buik", "de buik"), bi("het hoofd", "het hoofd"), bi("de rug", "de rug")], 1),
      q("q2", bi("The plural of het oog is…", "het oog-ийн олон тоо…"), [bi("de ogen", "de ogen"), bi("het ogen", "het ogen"), bi("de oogs", "de oogs")], 0),
      q("q3", bi("Which one is a het-word?", "Аль нь het-үг вэ?"), [bi("neus", "neus"), bi("hand", "hand"), bi("been", "been")], 2),
    ]),
  },
);

const watDoetPijn = lesson(
  "wat-doet-pijn",
  bi("What hurts?", "Хаана өвдөж байна?"),
  bi("Say how you feel; reflexive verbs with zich.", "Биеийн байдлаа хэлэх; zich-тэй өөрийн үйл үг."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Pain", "Өвдөлт"),
        bi(
          "Mijn hoofd doet pijn = My head hurts. Or with a compound: Ik heb hoofdpijn / buikpijn / keelpijn / kiespijn (toothache) / rugpijn.\nIk heb koorts (fever). Ik ben verkouden (I have a cold). Ik heb griep (flu). Ik ben misselijk (nauseous). Ik hoest (I cough).",
          "Mijn hoofd doet pijn = Миний толгой өвдөж байна. Эсвэл нийлмэл үгээр: Ik heb hoofdpijn (толгой өвдөх) / buikpijn (гэдэс) / keelpijn (хоолой) / kiespijn (шүд) / rugpijn (нуруу).\nIk heb koorts (халуунтай). Ik ben verkouden (ханиад хүрсэн). Ik heb griep (томуу). Ik ben misselijk (дотор муухайрч байна). Ik hoest (ханиалгаж байна).",
        ),
      ),
      text(
        bi("Reflexive verbs: zich voelen", "Өөрийн үйл үг: zich voelen"),
        bi(
          "Some verbs need a reflexive pronoun (myself, yourself…): zich voelen (to feel).\nik voel me, jij voelt je, u voelt zich/u, hij/zij voelt zich, wij voelen ons, jullie voelen je, zij voelen zich.\nIk voel me niet lekker = I don't feel well. Hoe voel je je? = How do you feel? Other reflexive verbs: zich vergissen (to be mistaken), zich zorgen maken (to worry), zich haasten (to hurry).",
          "Зарим үйл үг өөрийн төлөөний үг (өөрийгөө) шаарддаг: zich voelen (өөрийгөө мэдрэх, биеэ …-гэж мэдрэх).\nik voel me, jij voelt je, u voelt zich/u, hij/zij voelt zich, wij voelen ons, jullie voelen je, zij voelen zich.\nIk voel me niet lekker = Миний бие тааруу байна. Hoe voel je je? = Бие чинь ямар байна? Бусад өөрийн үйл үг: zich vergissen (андуурах), zich zorgen maken (санаа зовох), zich haasten (яарах).",
        ),
      ),
    ],
    vocabulary: [
      w("pijn doen", "пэйн дун", "to hurt", "өвдөх"),
      w("de hoofdpijn", "дэ хоофтпэйн", "headache", "толгойн өвчин"),
      w("de keelpijn", "дэ кээлпэйн", "sore throat", "хоолой өвдөх"),
      w("de koorts", "дэ коортс", "fever", "халуурах"),
      w("verkouden", "фэркаудэн", "having a cold", "ханиад хүрсэн"),
      w("misselijk", "миссэлэк", "nauseous", "дотор муухайрах"),
      w("zich voelen", "зих фулэн", "to feel", "өөрийгөө мэдрэх"),
      w("Ik voel me niet lekker.", "ик фул мэ нийт лэккэр", "I don't feel well.", "Миний бие тааруу байна."),
    ],
    examples: [
      ex("Mijn buik doet pijn.", "мэйн бойк дут пэйн", "Миний гэдэс өвдөж байна."),
      ex("Ik heb hoofdpijn en koorts.", "ик хэп хоофтпэйн эн коортс", "Миний толгой өвдөөд халуурч байна."),
      ex("Ik voel me niet lekker.", "ик фул мэ нийт лэккэр", "Миний бие тааруу байна."),
      ex("Hoe voelt hij zich vandaag?", "ху фулт хэй зих фандаах?", "Өнөөдөр түүний бие ямар байна?"),
    ],
    quiz: quiz([
      q("q1", bi("wij voelen ___", "wij voelen ___"), [bi("zich", "zich"), bi("ons", "ons"), bi("me", "me")], 1),
      q("q2", bi("“Хоолой өвдөж байна” is…", "“Хоолой өвдөж байна” нь…"), [bi("Ik heb keelpijn.", "Ik heb keelpijn."), bi("Ik heb kiespijn.", "Ik heb kiespijn."), bi("Ik heb rugpijn.", "Ik heb rugpijn.")], 0),
      q("q3", bi("Hij voelt ___ niet lekker.", "Hij voelt ___ niet lekker."), [bi("hem", "hem"), bi("je", "je"), bi("zich", "zich")], 2),
      q("q4", bi("“Ik ben verkouden” means…", "“Ik ben verkouden” гэдэг нь…"), [bi("I'm cold (temperature)", "Би даарч байна"), bi("I have a cold", "Би ханиад хүрсэн"), bi("I'm tired", "Би ядарсан")], 1),
    ]),
  },
);

const apotheek = lesson(
  "bij-de-apotheek",
  bi("At the pharmacy", "Эмийн санд"),
  bi("Ask for medicine; apotheek or drogist?", "Эм асуух; apotheek уу, drogist уу?"),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Apotheek and drogist", "Apotheek ба drogist"),
        bi(
          "In the Netherlands simple medicines without a prescription (paracetamol, cough syrup, plasters) are sold at the drogist (chemist's shop, e.g. Kruidvat, Etos). Medicines on prescription (op recept) you collect at the apotheek (pharmacy). In Belgium you go to the apotheek for almost all medicine.\n\nUseful: Heeft u iets tegen hoofdpijn? Is dit zonder recept? Hoe vaak moet ik dit innemen? – Drie keer per dag, na het eten. innemen (to take medicine) is separable: Ik neem twee tabletten in.",
          "Нидерландад жоргүй энгийн эм (парацетамол, ханиалгын сироп, наалт боолт)-ийг drogist (эм, ариун цэврийн барааны дэлгүүр, жишээ нь Kruidvat, Etos)-оос авдаг. Жортой эм (op recept)-ийг apotheek (эмийн сан)-аас авна. Бельгид бараг бүх эмийг apotheek-оос авдаг.\n\nХэрэгтэй: Heeft u iets tegen hoofdpijn? (Толгойн өвчинд юм байна уу?) Is dit zonder recept? (Энэ жоргүй юу?) Hoe vaak moet ik dit innemen? (Үүнийг хэр олон уух вэ?) – Drie keer per dag, na het eten (Өдөрт гурван удаа, хоолны дараа). innemen (эм уух) нь салдаг үйл үг: Ik neem twee tabletten in (Би хоёр шахмал ууна).",
        ),
      ),
    ],
    vocabulary: [
      w("de apotheek", "дэ апотээк", "pharmacy", "эмийн сан"),
      w("de drogist", "дэ дроохист", "chemist's shop", "эм, гоо сайхны дэлгүүр"),
      w("het recept", "хэт рэсэпт", "prescription", "жор"),
      w("het medicijn", "хэт мэдисэйн", "medicine", "эм"),
      w("de tablet", "дэ таблэт", "tablet, pill", "шахмал эм"),
      w("innemen", "инээмэн", "to take (medicine)", "(эм) уух"),
      w("iets tegen", "ийтс тээхэн", "something for (against)", "…-ийн эсрэг юм"),
      w("drie keer per dag", "дрий кээр пэр дах", "three times a day", "өдөрт гурван удаа"),
    ],
    examples: [
      ex("Heeft u iets tegen keelpijn?", "хээфт ю ийтс тээхэн кээлпэйн?", "Хоолойн өвчинд юм байна уу?"),
      ex("Ik kom een recept ophalen.", "ик ком эн рэсэпт опхаалэн", "Би жортой эмээ авахаар ирлээ."),
      ex("Hoe vaak moet ik dit innemen?", "ху фаак мут ик дит инээмэн?", "Үүнийг хэр олон уух ёстой вэ?"),
      ex("Neem twee tabletten in na het eten.", "нээм твээ таблэттэн ин на хэт ээтэн", "Хоолны дараа хоёр шахмал уу."),
    ],
    quiz: quiz([
      q("q1", bi("In the Netherlands, medicine on prescription comes from…", "Нидерландад жортой эмийг хаанаас авах вэ?"), [bi("de drogist", "de drogist"), bi("de supermarkt", "de supermarkt"), bi("de apotheek", "de apotheek")], 2),
      q("q2", bi("Heeft u iets ___ hoofdpijn?", "Heeft u iets ___ hoofdpijn?"), [bi("tegen", "tegen"), bi("voor de", "voor de"), bi("met", "met")], 0),
      q("q3", bi("Ik ___ de tabletten ’s avonds ___. (innemen)", "Ik ___ de tabletten ’s avonds ___. (innemen)"), [bi("inneem … –", "inneem … –"), bi("neem … in", "neem … in"), bi("in … neem", "in … neem")], 1),
    ]),
  },
);

const huisarts = lesson(
  "bij-de-huisarts",
  bi("At the doctor", "Эмчид"),
  bi("Symptoms, advice and the imperative.", "Шинж тэмдэг, зөвлөгөө, захирах хэлбэр."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("The huisarts", "Өрхийн эмч (huisarts)"),
        bi(
          "In the Netherlands you always go to your own huisarts (family doctor, GP) first; the doctor sends you to the hospital or a specialist if needed. You call the doktersassistent in the morning to make an appointment. At night and at weekends you call the huisartsenpost.\n\nAt the doctor: Wat zijn uw klachten? (What are your symptoms?) Sinds wanneer? (Since when?) – Sinds drie dagen / Al een week.",
          "Нидерландад үргэлж эхлээд өөрийн huisarts (өрхийн эмч)-д ханддаг; шаардлагатай бол эмч таныг эмнэлэг эсвэл нарийн мэргэжлийн эмч рүү илгээнэ. Цаг авахын тулд өглөө doktersassistent (эмчийн туслах) руу залгана. Шөнө болон амралтын өдөр huisartsenpost (жижүүр эмч) руу залгана.\n\nЭмч дээр: Wat zijn uw klachten? (Танд юу санаа зовоож байна? / Ямар шинж тэмдэгтэй вэ?) Sinds wanneer? (Хэзээнээс хойш?) – Sinds drie dagen / Al een week (Гурван өдрийн өмнөөс / Аль хэдийн долоо хоног).",
        ),
      ),
      text(
        bi("The imperative", "Захирах хэлбэр"),
        bi(
          "The imperative is just the stem of the verb (the ik-form): Ga zitten! (Sit down!) Doe uw mond open. Adem diep in. Drink veel water. Blijf thuis. Neem rust.\nTo be extra polite, add u after the verb with -t: Gaat u zitten. Komt u binnen.\nSeparable verbs: the prefix goes to the end: Doe je jas uit. Adem in.",
          "Захирах хэлбэр нь зүгээр үйл үгийн язгуур (ik-хэлбэр): Ga zitten! (Суу!) Doe uw mond open (Амаа ангай). Adem diep in (Гүнзгий амьсгаа ав). Drink veel water (Их ус уу). Blijf thuis (Гэртээ бай). Neem rust (Амар).\nИлүү эелдэг болгохын тулд үйл үгийн араас u нэмээд -t залгана: Gaat u zitten (Та сууна уу). Komt u binnen (Та орно уу).\nСалдаг үйл үг: угтвар төгсгөлд очно: Doe je jas uit (Хүрмээ тайл). Adem in (Амьсгаа ав).",
        ),
      ),
    ],
    vocabulary: [
      w("de huisarts", "дэ хойсарц", "family doctor, GP", "өрхийн эмч"),
      w("een afspraak maken", "эн афспраак маакэн", "to make an appointment", "цаг товлох"),
      w("de klachten", "дэ клахтэн", "symptoms, complaints", "зовиур, шинж тэмдэг"),
      w("sinds", "синтс", "since", "…-аас хойш"),
      w("Ga zitten.", "ха зиттэн", "Sit down.", "Суу."),
      w("diep inademen", "дийп инаадэмэн", "to breathe in deeply", "гүнзгий амьсгаа авах"),
      w("rust nemen", "рюст нээмэн", "to rest", "амрах"),
      w("het ziekenhuis", "хэт зийкэнхойс", "hospital", "эмнэлэг"),
    ],
    examples: [
      ex("Ik wil graag een afspraak maken bij de huisarts.", "ик вил храах эн афспраак маакэн бэй дэ хойсарц", "Би өрхийн эмчид цаг авмаар байна."),
      ex("Ik heb al drie dagen koorts.", "ик хэп ал дрий даахэн коортс", "Би аль хэдийн гурав хоног халуурч байна."),
      ex("Gaat u maar zitten.", "хаат ю маар зиттэн", "Та сууна уу."),
      ex("Drink veel water en blijf thuis.", "дринк фээл ваатэр эн блэйф тойс", "Их ус уугаад гэртээ бай."),
    ],
    quiz: quiz([
      q("q1", bi("In the Netherlands you first go to…", "Нидерландад эхлээд хэнд ханддаг вэ?"), [bi("the hospital", "эмнэлэг"), bi("the huisarts", "өрхийн эмч"), bi("the pharmacy", "эмийн сан")], 1),
      q("q2", bi("Imperative of “drinken”:", "“drinken”-ий захирах хэлбэр:"), [bi("Drinken veel water.", "Drinken veel water."), bi("Drinkt veel water.", "Drinkt veel water."), bi("Drink veel water.", "Drink veel water.")], 2),
      q("q3", bi("Polite: “___ u zitten.”", "Эелдэг: “___ u zitten.”"), [bi("Gaat", "Gaat"), bi("Ga", "Ga"), bi("Gaan", "Gaan")], 0),
      q("q4", bi("“Sinds wanneer?” means…", "“Sinds wanneer?” гэдэг нь…"), [bi("Where?", "Хаана?"), bi("How much?", "Хэд?"), bi("Since when?", "Хэзээнээс хойш?")], 2),
    ]),
  },
);

const noodgeval = lesson(
  "gesprek-een-noodgeval",
  bi("Conversation: an emergency", "Яриа: яаралтай тусламж"),
  bi("Call 112 and ask for help.", "112 руу залгаж тусламж хүсэх."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("In an emergency", "Яаралтай үед"),
        bi(
          "112 is the emergency number in the Netherlands, Belgium and the whole EU: for ambulance, police and fire brigade (de ambulance, de politie, de brandweer). Only call 112 when there is danger to life or a crime is happening now.\nShout: Help! Bel 112! Bel een ambulance! Brand! (Fire!)",
          "112 бол Нидерланд, Бельги болон бүх ЕХ-ны яаралтай тусламжийн дугаар: түргэн тусламж, цагдаа, гал команд (de ambulance, de politie, de brandweer). Амь насанд аюул байгаа эсвэл яг одоо гэмт хэрэг болж байгаа үед л 112 руу залга.\nХашгирах: Help! (Туслаарай!) Bel 112! (112 руу залга!) Bel een ambulance! (Түргэн дууд!) Brand! (Гал!)",
        ),
      ),
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Centralist: 112, wat is uw noodgeval? Politie, brandweer of ambulance?\nSaraa: Ambulance, alstublieft! Er is een ongeluk gebeurd. Een fietser is gevallen.\nCentralist: Waar bent u precies?\nSaraa: Op de Kerkstraat in Leiden, bij de bakker.\nCentralist: Is de man bij bewustzijn?\nSaraa: Ja, maar hij bloedt aan zijn hoofd en hij kan niet opstaan.\nCentralist: De ambulance komt eraan. Blijf bij hem en beweeg hem niet.\nSaraa: Oké, dank u wel.",
          "Centralist: 112, wat is uw noodgeval? Politie, brandweer of ambulance? (112, ямар яаралтай тохиолдол вэ? Цагдаа, гал команд уу, түргэн тусламж уу?)\nSaraa: Ambulance, alstublieft! Er is een ongeluk gebeurd. Een fietser is gevallen. (Түргэн тусламж! Осол гарлаа. Нэг дугуйчин унасан.)\nCentralist: Waar bent u precies? (Та яг хаана байна?)\nSaraa: Op de Kerkstraat in Leiden, bij de bakker. (Лейден хотын Керкстраат гудамжинд, талхны дэлгүүрийн дэргэд.)\nCentralist: Is de man bij bewustzijn? (Эрэгтэй ухаантай юу?)\nSaraa: Ja, maar hij bloedt aan zijn hoofd en hij kan niet opstaan. (Тийм, гэхдээ толгой нь цус гарч байна, босож чадахгүй байна.)\nCentralist: De ambulance komt eraan. Blijf bij hem en beweeg hem niet. (Түргэн тусламж ирж явна. Түүний дэргэд байж, түүнийг бүү хөдөлгө.)\nSaraa: Oké, dank u wel. (За, баярлалаа.)",
        ),
      ),
    ],
    vocabulary: [
      w("het noodgeval", "хэт ноотхэфал", "emergency", "яаралтай тохиолдол"),
      w("de politie", "дэ полийтси", "police", "цагдаа"),
      w("de brandweer", "дэ брантвээр", "fire brigade", "гал команд"),
      w("het ongeluk", "хэт онхэлюк", "accident", "осол"),
      w("gevallen", "хэфаллэн", "fallen", "унасан"),
      w("bloeden", "блудэн", "to bleed", "цус гарах"),
      w("bij bewustzijn", "бэй бэвюстсэйн", "conscious", "ухаантай"),
      w("Help!", "хэлп!", "Help!", "Туслаарай!"),
    ],
    examples: [
      ex("Er is een ongeluk gebeurd.", "эр ис эн онхэлюк хэбөөрт", "Осол гарлаа."),
      ex("Bel een ambulance!", "бэл эн амбюланс!", "Түргэн тусламж дууд!"),
      ex("Waar bent u precies?", "ваар бэнт ю прэсийс?", "Та яг хаана байна?"),
      ex("De ambulance komt eraan.", "дэ амбюланс комт эраан", "Түргэн тусламж ирж явна."),
    ],
    quiz: quiz([
      q("q1", bi("What happened?", "Юу болсон бэ?"), [bi("A fire", "Гал гарсан"), bi("A cyclist fell", "Дугуйчин унасан"), bi("A theft", "Хулгай")], 1),
      q("q2", bi("Where is Saraa?", "Сараа хаана байна вэ?"), [bi("In the Kerkstraat, Leiden", "Лейден, Керкстраат"), bi("At the hospital", "Эмнэлэгт"), bi("At home", "Гэртээ")], 0),
      q("q3", bi("What must Saraa do?", "Сараа юу хийх ёстой вэ?"), [bi("Take him to hospital", "Түүнийг эмнэлэгт хүргэх"), bi("Help him stand up", "Түүнийг босгох"), bi("Stay with him and not move him", "Дэргэд нь байж, хөдөлгөхгүй байх")], 2),
      q("q4", bi("“de brandweer” is…", "“de brandweer” нь…"), [bi("the fire brigade", "гал команд"), bi("the police", "цагдаа"), bi("the doctor", "эмч")], 0),
    ]),
  },
);

/* ───────────── Module 5: Travel and transport ───────────── */

const onderweg = lesson(
  "onderweg-in-de-stad",
  bi("Getting around", "Хотод зорчих"),
  bi("Train, tram, bus and bike; separable verbs.", "Галт тэрэг, трамвай, автобус, дугуй; салдаг үйл үг."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Public transport (het ov)", "Нийтийн тээвэр (het ov)"),
        bi(
          "de trein (train), de tram, de bus, de metro, de veerpont (ferry), de fiets (bike). Public transport is het openbaar vervoer, usually just het ov.\nIn the Netherlands you check in and check out with an OV-chipkaart or simply your bank card (contactless). Don't forget to check out, or you pay too much! In Belgium the trains are run by NMBS, buses and trams in Flanders by De Lijn.",
          "de trein (галт тэрэг), de tram (трамвай), de bus (автобус), de metro (метро), de veerpont (гатлага онгоц), de fiets (унадаг дугуй). Нийтийн тээврийг het openbaar vervoer, ихэвчлэн товчоор het ov гэдэг.\nНидерландад OV-chipkaart эсвэл зүгээр банкны картаараа (хүрэлцэхгүй төлбөр) орохдоо болон гарахдаа уншуулна. Гарахдаа уншуулахаа бүү март, эс тэгвэл илүү төлнө! Бельгид галт тэргийг NMBS, Фламандад автобус, трамвайг De Lijn ажиллуулдаг.",
        ),
      ),
      text(
        bi("Separable verbs", "Салдаг үйл үг"),
        bi(
          "Many travel verbs have a prefix that separates: instappen (get on), uitstappen (get off), overstappen (change), inchecken, uitchecken, aankomen (arrive), vertrekken is NOT separable.\nIn a main clause the prefix goes to the end: Ik stap in Utrecht over. De trein komt om vijf uur aan.\nWith a modal verb or in the infinitive they stay together: Je moet in Utrecht overstappen.\nPerfect: ge- goes in the middle: Ik ben overgestapt. Ik heb ingecheckt.",
          "Аялалтай холбоотой олон үйл үг салдаг угтвартай: instappen (суух), uitstappen (буух), overstappen (шилжиж суух), inchecken (уншуулж орох), uitchecken (уншуулж гарах), aankomen (ирэх). vertrekken (хөдлөх) салдаггүй.\nҮндсэн өгүүлбэрт угтвар нь төгсгөлд очно: Ik stap in Utrecht over (Би Утрехтэд шилжиж сууна). De trein komt om vijf uur aan (Галт тэрэг таван цагт ирнэ).\nМодаль үйл үгтэй эсвэл үндсэн хэлбэрт нийлмэл хэвээр: Je moet in Utrecht overstappen (Чи Утрехтэд шилжиж суух ёстой).\nPerfectum: ge- дунд нь орно: Ik ben overgestapt. Ik heb ingecheckt.",
        ),
      ),
    ],
    vocabulary: [
      w("de trein", "дэ трэйн", "train", "галт тэрэг"),
      w("het ov", "хэт оовээ", "public transport", "нийтийн тээвэр"),
      w("instappen", "инстаппэн", "to get on", "суух"),
      w("uitstappen", "ойтстаппэн", "to get off", "буух"),
      w("overstappen", "оовэрстаппэн", "to change (trains)", "шилжиж суух"),
      w("inchecken", "инчэккэн", "to check in", "уншуулж орох"),
      w("aankomen", "аанкоомэн", "to arrive", "ирэх"),
      w("de halte", "дэ халтэ", "stop (bus/tram)", "буудал (автобус, трамвай)"),
    ],
    examples: [
      ex("Ik ga met de trein naar mijn werk.", "ик ха мэт дэ трэйн наар мэйн вэрк", "Би ажилдаа галт тэргээр явдаг."),
      ex("U moet in Utrecht overstappen.", "ю мут ин ютрэхт оовэрстаппэн", "Та Утрехтэд шилжиж суух ёстой."),
      ex("Ik stap bij de volgende halte uit.", "ик стап бэй дэ фолхэндэ халтэ ойт", "Би дараагийн буудал дээр бууна."),
      ex("Vergeet niet uit te checken!", "фэрхээт нийт ойт тэ чэккэн!", "Уншуулж гарахаа бүү март!"),
    ],
    quiz: quiz([
      q("q1", bi("Ik ___ in Amersfoort ___. (overstappen)", "Ik ___ in Amersfoort ___. (overstappen)"), [bi("overstap … –", "overstap … –"), bi("stap … over", "stap … over"), bi("over … stap", "over … stap")], 1),
      q("q2", bi("Which verb is NOT separable?", "Аль үйл үг салдаггүй вэ?"), [bi("vertrekken", "vertrekken"), bi("aankomen", "aankomen"), bi("instappen", "instappen")], 0),
      q("q3", bi("Perfect of “inchecken”:", "“inchecken”-ий perfectum:"), [bi("Ik heb geincheckt.", "Ik heb geincheckt."), bi("Ik heb incheckt.", "Ik heb incheckt."), bi("Ik heb ingecheckt.", "Ik heb ingecheckt.")], 2),
      q("q4", bi("“het ov” is…", "“het ov” нь…"), [bi("public transport", "нийтийн тээвэр"), bi("the oven", "зуух"), bi("the station", "буудал")], 0),
    ]),
  },
);

const kaartje = lesson(
  "een-kaartje-kopen",
  bi("Buying a ticket", "Тасалбар авах"),
  bi("Times, platforms and prices.", "Цаг, тавцан, үнэ."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("At the ticket machine or desk", "Тасалбарын машин эсвэл касс дээр"),
        bi(
          "een enkeltje (a single), een retourtje (a return), eerste / tweede klas (first / second class).\nEen retourtje Amsterdam, tweede klas, alstublieft.\nVan welk spoor vertrekt de trein naar Den Haag? – Van spoor 5. (spoor = platform)\nHoe laat vertrekt de volgende trein? – Om tien over half drie (14:40).\nDe trein heeft vertraging (is delayed). De trein is uitgevallen (cancelled).",
          "een enkeltje (нэг талын тасалбар), een retourtje (хоёр талын тасалбар), eerste / tweede klas (нэгдүгээр / хоёрдугаар зэрэг).\nEen retourtje Amsterdam, tweede klas, alstublieft (Амстердам хүртэл хоёр талын, хоёрдугаар зэргийн тасалбар өгнө үү).\nVan welk spoor vertrekt de trein naar Den Haag? (Гааг руу явах галт тэрэг аль тавцангаас хөдлөх вэ?) – Van spoor 5 (5-р тавцангаас). (spoor = тавцан, зам)\nHoe laat vertrekt de volgende trein? (Дараагийн галт тэрэг хэдэн цагт хөдлөх вэ?) – Om tien over half drie (14:40).\nDe trein heeft vertraging (Галт тэрэг хоцорч байна). De trein is uitgevallen (Галт тэрэг цуцлагдсан).",
        ),
      ),
      note(bi("Dutch time: half drie = 2:30 (half to three!), tien over half drie = 2:40, kwart voor drie = 2:45.", "Голланд цаг: half drie = 2:30 (гурав хүрэхэд хагас!), tien over half drie = 2:40, kwart voor drie = 2:45.")),
    ],
    vocabulary: [
      w("een enkeltje", "эн энкэлтье", "a single ticket", "нэг талын тасалбар"),
      w("een retourtje", "эн рэтуртье", "a return ticket", "хоёр талын тасалбар"),
      w("het spoor", "хэт споор", "platform, track", "тавцан, зам"),
      w("vertrekken", "фэртрэккэн", "to depart", "хөдлөх"),
      w("de vertraging", "дэ фэртраахинх", "delay", "хоцрол"),
      w("de dienstregeling", "дэ дийнстрээхэлинх", "timetable", "цагийн хуваарь"),
      w("de kaartjesautomaat", "дэ каартьесаутомаат", "ticket machine", "тасалбарын машин"),
      w("tweede klas", "твээдэ клас", "second class", "хоёрдугаар зэрэг"),
    ],
    examples: [
      ex("Een retourtje Rotterdam, alstublieft.", "эн рэтуртье роттэрдам, алстюблийфт", "Роттердам хүртэл хоёр талын тасалбар өгнө үү."),
      ex("Van welk spoor vertrekt de trein naar Gent?", "фан вэлк споор фэртрэкт дэ трэйн наар хэнт?", "Гент рүү явах галт тэрэг аль тавцангаас хөдлөх вэ?"),
      ex("De trein heeft tien minuten vertraging.", "дэ трэйн хээфт тийн минүүтэн фэртраахинх", "Галт тэрэг арван минут хоцорч байна."),
      ex("Hoeveel kost een enkeltje naar Utrecht?", "хувээл кост эн энкэлтье наар ютрэхт?", "Утрехт хүртэл нэг талын тасалбар хэд вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("A ticket there and back is…", "Очоод буцах тасалбар нь…"), [bi("een enkeltje", "een enkeltje"), bi("een spoor", "een spoor"), bi("een retourtje", "een retourtje")], 2),
      q("q2", bi("“half vier” is…", "“half vier” нь…"), [bi("4:30", "4:30"), bi("3:30", "3:30"), bi("4:15", "4:15")], 1),
      q("q3", bi("“De trein heeft vertraging” means…", "“De trein heeft vertraging” гэдэг нь…"), [bi("The train is delayed", "Галт тэрэг хоцорч байна"), bi("The train is full", "Галт тэрэг дүүрэн"), bi("The train is early", "Галт тэрэг эрт ирсэн")], 0),
    ]),
  },
);

const deWeg = lesson(
  "de-weg-vragen",
  bi("Asking the way", "Зам асуух"),
  bi("Left, right, straight on.", "Зүүн, баруун, чигээрээ."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Directions", "Чиглэл"),
        bi(
          "Pardon, hoe kom ik bij het station? / Weet u waar het museum is?\nGa rechtdoor (straight on). Ga linksaf / rechtsaf (turn left / right). Neem de tweede straat links. Steek de brug over (cross the bridge). Bij het stoplicht (at the traffic light) / bij het kruispunt (at the crossroads).\nHet is naast de kerk (next to), tegenover de bank (opposite), achter het station (behind), op de hoek (on the corner).\nIs het ver? – Nee, het is vijf minuten lopen.",
          "Pardon, hoe kom ik bij het station? (Уучлаарай, буудал руу яаж очих вэ?) / Weet u waar het museum is? (Музей хаана байдгийг мэдэх үү?)\nGa rechtdoor (чигээрээ яв). Ga linksaf / rechtsaf (зүүн / баруун тийш эргэ). Neem de tweede straat links (зүүн гарын хоёр дахь гудамжаар яв). Steek de brug over (гүүрээр гар). Bij het stoplicht (гэрлэн дохионы дэргэд) / bij het kruispunt (уулзварт).\nHet is naast de kerk (сүмийн хажууд), tegenover de bank (банкны эсрэг талд), achter het station (буудлын ард), op de hoek (булан дээр).\nIs het ver? (Хол уу?) – Nee, het is vijf minuten lopen (Үгүй, алхаад таван минут).",
        ),
      ),
      note(bi("Directions use the imperative (Ga…, Neem…, Steek … over). Watch out for cyclists: never walk on the red bike path (het fietspad)!", "Чиглэл заахдаа захирах хэлбэр хэрэглэнэ (Ga…, Neem…, Steek … over). Дугуйчдаас болгоомжил: улаан дугуйн замаар (het fietspad) хэзээ ч бүү алх!")),
    ],
    vocabulary: [
      w("rechtdoor", "рэхтдоор", "straight on", "чигээрээ"),
      w("linksaf", "линксаф", "(turn) left", "зүүн тийш"),
      w("rechtsaf", "рэхтсаф", "(turn) right", "баруун тийш"),
      w("het stoplicht", "хэт стоплихт", "traffic light", "гэрлэн дохио"),
      w("het kruispunt", "хэт кройспюнт", "crossroads", "уулзвар"),
      w("oversteken", "оовэрстээкэн", "to cross", "гарах (зам, гүүр)"),
      w("tegenover", "тээхэноовэр", "opposite", "эсрэг талд"),
      w("naast", "нааст", "next to", "хажууд"),
      w("de hoek", "дэ хук", "corner", "булан"),
    ],
    examples: [
      ex("Pardon, hoe kom ik bij het station?", "пардон, ху ком ик бэй хэт стасьон?", "Уучлаарай, буудал руу яаж очих вэ?"),
      ex("Ga rechtdoor en neem dan de eerste straat rechts.", "ха рэхтдоор эн нээм дан дэ ээрстэ страат рэхтс", "Чигээрээ яваад баруун гарын эхний гудамжаар эргэ."),
      ex("De apotheek is tegenover de kerk.", "дэ апотээк ис тээхэноовэр дэ кэрк", "Эмийн сан сүмийн эсрэг талд байна."),
      ex("Het is tien minuten lopen.", "хэт ис тийн минүүтэн лоопэн", "Алхаад арван минут."),
    ],
    quiz: quiz([
      q("q1", bi("“Чигээрээ яв” is…", "“Чигээрээ яв” нь…"), [bi("Ga linksaf.", "Ga linksaf."), bi("Ga terug.", "Ga terug."), bi("Ga rechtdoor.", "Ga rechtdoor.")], 2),
      q("q2", bi("“tegenover de bank” means…", "“tegenover de bank” гэдэг нь…"), [bi("opposite the bank", "банкны эсрэг талд"), bi("behind the bank", "банкны ард"), bi("in the bank", "банкинд")], 0),
      q("q3", bi("___ de straat ___ bij het stoplicht. (oversteken)", "___ de straat ___ bij het stoplicht. (oversteken)"), [bi("Oversteek … –", "Oversteek … –"), bi("Steek … over", "Steek … over"), bi("Over … steek", "Over … steek")], 1),
    ]),
  },
);

const hotel = lesson(
  "in-het-hotel",
  bi("At the hotel", "Зочид буудалд"),
  bi("Check in, problems and check out.", "Бүртгүүлэх, асуудал, гарах."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("At the reception", "Хүлээн авах хэсэгт"),
        bi(
          "Goedenavond, ik heb een kamer gereserveerd op naam van Bold. (I have booked a room in the name of…)\neen eenpersoonskamer / tweepersoonskamer (single / double room), voor twee nachten.\nIs het ontbijt inbegrepen? (Is breakfast included?) Hoe laat is het ontbijt? Wat is het wifi-wachtwoord?\nProblems: De douche doet het niet (The shower doesn't work). Het is te koud in de kamer. Kunt u iemand sturen?\nHoe laat moet ik uitchecken? – Om elf uur.",
          "Goedenavond, ik heb een kamer gereserveerd op naam van Bold. (Оройн мэнд, би Болд гэдэг нэр дээр өрөө захиалсан.)\neen eenpersoonskamer / tweepersoonskamer (нэг / хоёр хүний өрөө), voor twee nachten (хоёр шөнө).\nIs het ontbijt inbegrepen? (Өглөөний цай багтсан уу?) Hoe laat is het ontbijt? (Өглөөний цай хэдэн цагт вэ?) Wat is het wifi-wachtwoord? (Wi-Fi-ийн нууц үг юу вэ?)\nАсуудал: De douche doet het niet (Шүршүүр ажиллахгүй байна). Het is te koud in de kamer (Өрөөнд хэтэрхий хүйтэн байна). Kunt u iemand sturen? (Хүн явуулж болох уу?)\nHoe laat moet ik uitchecken? (Хэдэн цагт гарах ёстой вэ?) – Om elf uur (Арван нэгэн цагт).",
        ),
      ),
      note(bi("“Het doet het niet” is a very common way to say something is broken: De lift doet het niet.", "“Het doet het niet” нь ямар нэг юм эвдэрсэн гэдгийг хэлэх түгээмэл арга: De lift doet het niet (Лифт ажиллахгүй байна).")),
    ],
    vocabulary: [
      w("de kamer", "дэ каамэр", "room", "өрөө"),
      w("reserveren", "рэзэрвээрэн", "to book, reserve", "захиалах"),
      w("op naam van", "оп наам фан", "in the name of", "…-ын нэр дээр"),
      w("het ontbijt", "хэт онтбэйт", "breakfast", "өглөөний цай"),
      w("inbegrepen", "инбэхрээпэн", "included", "багтсан"),
      w("de sleutel", "дэ слөөтэл", "key", "түлхүүр"),
      w("Het doet het niet.", "хэт дут хэт нийт", "It doesn't work.", "Ажиллахгүй байна."),
      w("uitchecken", "ойтчэккэн", "to check out", "буудлаас гарах"),
    ],
    examples: [
      ex("Ik heb een kamer gereserveerd op naam van Bold.", "ик хэп эн каамэр хэрэзэрвээрт оп наам фан болт", "Би Болд гэдэг нэр дээр өрөө захиалсан."),
      ex("Is het ontbijt inbegrepen?", "ис хэт онтбэйт инбэхрээпэн?", "Өглөөний цай багтсан уу?"),
      ex("De verwarming doet het niet.", "дэ фэрварминх дут хэт нийт", "Халаагуур ажиллахгүй байна."),
      ex("Hoe laat moet ik uitchecken?", "ху лаат мут ик ойтчэккэн?", "Хэдэн цагт гарах ёстой вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("“Is het ontbijt inbegrepen?” asks if…", "“Is het ontbijt inbegrepen?” юуг асууж байна вэ?"), [bi("breakfast is included", "өглөөний цай багтсан эсэх"), bi("breakfast is good", "өглөөний цай сайн эсэх"), bi("breakfast is late", "өглөөний цай оройтсон эсэх")], 0),
      q("q2", bi("A room for two people is…", "Хоёр хүний өрөө нь…"), [bi("een eenpersoonskamer", "een eenpersoonskamer"), bi("een tweepersoonskamer", "een tweepersoonskamer"), bi("een slaapkamer", "een slaapkamer")], 1),
      q("q3", bi("“De douche doet het niet” means…", "“De douche doet het niet” гэдэг нь…"), [bi("The shower is free", "Шүршүүр сул байна"), bi("I don't shower", "Би шүршүүрт ордоггүй"), bi("The shower doesn't work", "Шүршүүр ажиллахгүй байна")], 2),
    ]),
  },
);

const weekendjeWeg = lesson(
  "gesprek-een-weekendje-weg",
  bi("Conversation: a weekend trip", "Яриа: амралтын өдрийн аялал"),
  bi("Plan and talk about a trip to Bruges.", "Брюгге рүү хийх аяллаа төлөвлөж ярих."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Daan: Wat ga je dit weekend doen, Enkhjin?\nEnkhjin: Ik ga een weekendje weg naar Brugge, in België!\nDaan: Leuk! Hoe ga je erheen?\nEnkhjin: Met de trein. Ik vertrek zaterdag om acht uur en ik stap in Antwerpen over.\nDaan: En waar slaap je?\nEnkhjin: Ik heb een klein hotel in het centrum geboekt. Het ontbijt is inbegrepen.\nDaan: Je moet een boottocht maken over de grachten. En vergeet de Belgische wafels niet!\nEnkhjin: Goed idee. Ik zal je een foto sturen!",
          "Daan: Wat ga je dit weekend doen, Enkhjin? (Энхжин, энэ амралтын өдрүүдэд юу хийх вэ?)\nEnkhjin: Ik ga een weekendje weg naar Brugge, in België! (Бельгийн Брюгге рүү амралтын өдрөөр аялна!)\nDaan: Leuk! Hoe ga je erheen? (Гоё! Тийшээ юугаар явах вэ?)\nEnkhjin: Met de trein. Ik vertrek zaterdag om acht uur en ik stap in Antwerpen over. (Галт тэргээр. Бямба гарагт найман цагт хөдөлж, Антверпенд шилжиж сууна.)\nDaan: En waar slaap je? (Хаана хонох вэ?)\nEnkhjin: Ik heb een klein hotel in het centrum geboekt. Het ontbijt is inbegrepen. (Төвд жижиг зочид буудал захиалсан. Өглөөний цай багтсан.)\nDaan: Je moet een boottocht maken over de grachten. En vergeet de Belgische wafels niet! (Сувгаар завиар аялах хэрэгтэй. Бельгийн вафлийг бүү март!)\nEnkhjin: Goed idee. Ik zal je een foto sturen! (Сайн санаа. Би чамд зураг явуулна!)",
        ),
      ),
      note(bi("een weekendje weg = a short weekend away; the -je (diminutive) makes it sound small and pleasant.", "een weekendje weg = амралтын өдрөөр богино аялал; -je (жижигрүүлэх дагавар) нь жижиг, тааламжтай өнгө аяс өгнө.")),
    ],
    vocabulary: [
      w("een weekendje weg", "эн викэнтье вэх", "a weekend away", "амралтын өдрийн аялал"),
      w("erheen", "эрхээн", "(to) there", "тийшээ"),
      w("het centrum", "хэт сэнтрюм", "town centre", "хотын төв"),
      w("de boottocht", "дэ боттохт", "boat trip", "завиар аялал"),
      w("de gracht", "дэ храхт", "canal", "суваг"),
      w("de wafel", "дэ ваафэл", "waffle", "вафли"),
      w("sturen", "стүүрэн", "to send", "илгээх"),
      w("vergeten", "фэрхээтэн", "to forget", "мартах"),
    ],
    examples: [
      ex("Hoe ga je erheen?", "ху ха е эрхээн?", "Тийшээ юугаар явах вэ?"),
      ex("Ik stap in Antwerpen over.", "ик стап ин антвэрпэн оовэр", "Би Антверпенд шилжиж сууна."),
      ex("Vergeet de wafels niet!", "фэрхээт дэ ваафэлс нийт!", "Вафлиа бүү март!"),
      ex("Ik zal je een foto sturen.", "ик зал е эн фоото стүүрэн", "Би чамд зураг явуулна."),
    ],
    quiz: quiz([
      q("q1", bi("Where is Enkhjin going?", "Энхжин хаашаа явах вэ?"), [bi("Amsterdam", "Амстердам"), bi("Antwerp", "Антверпен"), bi("Bruges", "Брюгге")], 2),
      q("q2", bi("Where does she change trains?", "Тэр хаана шилжиж суух вэ?"), [bi("Antwerp", "Антверпен"), bi("Brussels", "Брюссель"), bi("Ghent", "Гент")], 0),
      q("q3", bi("What does Daan recommend?", "Даан юу зөвлөж байна вэ?"), [bi("A bike tour", "Дугуйн аялал"), bi("A boat trip on the canals", "Сувгаар завиар аялах"), bi("A museum", "Музей")], 1),
      q("q4", bi("“Ik zal je een foto sturen” is…", "“Ik zal je een foto sturen” бол…"), [bi("a promise", "амлалт"), bi("a question", "асуулт"), bi("the past", "өнгөрсөн цаг")], 0),
    ]),
  },
);

export const dutchA2Part2: Module[] = [
  mod(2, "plans-and-the-future", bi("Plans and the future", "Төлөвлөгөө ба ирээдүй"), bi("Gaan + infinitive, zullen, zou graag, and the modal verbs.", "gaan + үндсэн хэлбэр, zullen, zou graag, модаль үйл үгс."), [deToekomst, ikZouGraag, plannenMaken, kunnenMogen, afspreken]),
  mod(3, "shopping-and-comparing", bi("Shopping and comparing", "Дэлгүүр хэсэх, харьцуулах"), bi("Clothes, sizes, the adjective -e, comparisons and paying.", "Хувцас, хэмжээ, тэмдэг нэрийн -e, харьцуулалт, төлбөр."), [kleding, vergelijken, inDeWinkel, betalen, cadeau]),
  mod(4, "health-and-the-body", bi("Health and the body", "Эрүүл мэнд ба бие"), bi("The body, saying what hurts, the pharmacy, the doctor and emergencies.", "Бие, өвдөж буй газар, эмийн сан, эмч, яаралтай тусламж."), [hetLichaam, watDoetPijn, apotheek, huisarts, noodgeval]),
  mod(5, "travel-and-transport", bi("Travel and transport", "Аялал ба тээвэр"), bi("Public transport, tickets, directions and hotels; separable verbs.", "Нийтийн тээвэр, тасалбар, чиглэл, зочид буудал; салдаг үйл үг."), [onderweg, kaartje, deWeg, hotel, weekendjeWeg]),
];
