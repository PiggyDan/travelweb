import type { Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";
import { mod } from "./a2-common";

/* English — A2, for Mongolian speakers, modules 2–5. DRAFT, unpublished until reviewed by an English teacher. */

/* ───────────────────────── Module 2: Plans and the future ───────────────────────── */

const theFuture = lesson(
  "the-future",
  bi("The future: will and going to", "Ирээдүй цаг: will ба going to"),
  bi("Plans you have made, and decisions, promises and guesses about the future.", "Шийдсэн төлөвлөгөө, мөн ирээдүйн тухай шийдвэр, амлалт, таамаг."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("going to: a plan you already have", "going to: аль хэдийн шийдсэн төлөвлөгөө"),
        bi(
          "Use am / is / are + going to + verb for something you decided before you speak: I'm going to visit my grandmother next week. We're going to buy a car. Also use it when you can see that something is coming: Look at those clouds! It's going to rain.\n\nNegative: I'm not going to… Question: Are you going to…?",
          "Ярихаасаа өмнө шийдчихсэн зүйлээ хэлэхдээ am / is / are + going to + үйл үг хэрэглэнэ: I'm going to visit my grandmother next week (Ирэх долоо хоногт эмээ дээрээ очно). We're going to buy a car (Бид машин авах гэж байгаа). Мөн нүдэнд харагдаж буй шинж тэмдгээс таамаглахад: Look at those clouds! It's going to rain. (Тэр үүлсийг хар! Бороо орох нь.)\n\nҮгүйсгэл: I'm not going to… Асуулт: Are you going to…?",
        ),
      ),
      text(
        bi("will: a decision now, a promise, a guess", "will: яг одоо гаргасан шийдвэр, амлалт, таамаг"),
        bi(
          "Use will + verb (short form 'll) when you decide at the moment of speaking: The phone's ringing. I'll answer it. Use it for promises and offers: I'll help you. I won't be late. And for general predictions, often with I think / probably: I think it will be cold tomorrow.\n\nwill is the same for every person: I will, she will, they will. Negative: will not = won't. Question: Will you…?",
          "Ярьж байх үедээ шийдсэн зүйлдээ will + үйл үг (товчилбол 'll) хэрэглэнэ: The phone's ringing. I'll answer it. (Утас дуугарч байна. Би авъя.) Амлалт, санал болгоход: I'll help you (Би чамд тусална). I won't be late (Би хоцрохгүй). Мөн ерөнхий таамаглалд, ихэвчлэн I think / probably-тэй: I think it will be cold tomorrow (Маргааш хүйтэн байх байх гэж бодож байна).\n\nwill бүх биед адилхан: I will, she will, they will. Үгүйсгэл: will not = won't. Асуулт: Will you…?",
        ),
      ),
      note(
        bi(
          "Mongolian uses one future form (-на, -нэ, -но). In English, ask yourself: did I decide before (going to) or right now (will)?",
          "Монгол хэлэнд ирээдүйг нэг хэлбэрээр (-на, -нэ, -но) хэлдэг. Англи хэлэнд “Би үүнийг өмнө нь шийдсэн үү (going to), эсвэл яг одоо шийдэж байна уу (will)?” гэж өөрөөсөө асуугаарай.",
        ),
      ),
    ],
    vocabulary: [
      w("tomorrow", "тумороу", "tomorrow", "маргааш"),
      w("the day after tomorrow", "зэ дэй афтэр тумороу", "the day after tomorrow", "нөгөөдөр"),
      w("next week", "нэкст уик", "next week", "ирэх долоо хоног"),
      w("next year", "нэкст йиэр", "next year", "ирэх жил"),
      w("soon", "сүүн", "soon", "удахгүй"),
      w("probably", "пробэбли", "probably", "магадгүй, байх"),
      w("won't", "воунт", "will not", "…хгүй (ирээдүйд)"),
      w("I'm going to…", "айм гоуинг ту", "I'm going to…", "Би …-х гэж байна (төлөвлөсөн)"),
    ],
    examples: [
      ex("I'm going to study in Korea next year.", "айм гоуинг ту стади ин кориа нэкст йиэр", "Би ирэх жил Солонгост сурна (шийдчихсэн)."),
      ex("It's cold. I'll close the window.", "итс коулд. айл клоуз зэ уиндоу", "Хүйтэн байна. Би цонхоо хаая."),
      ex("I think she'll pass the exam.", "ай синк шил пас зи игзэм", "Тэр шалгалтаа давна гэж бодож байна."),
      ex("Don't worry, I won't tell anyone.", "доунт вари, ай воунт тэл эниуан", "Санаа зоволтгүй, би хэнд ч хэлэхгүй."),
    ],
    quiz: quiz([
      q(
        "q1",
        bi("You bought plane tickets last month. You say: “I ___ fly to Seoul in May.”", "Та өнгөрсөн сард онгоцны тийз авчихсан. “I ___ fly to Seoul in May.”"),
        [bi("will", "will"), bi("am going to", "am going to"), bi("going", "going")],
        1,
        bi("The plan was made before, so “going to”.", "Төлөвлөгөө өмнө нь гарсан тул “going to”."),
      ),
      q(
        "q2",
        bi("Someone knocks on the door. You say: “___ open it.”", "Хаалга тогшиж байна. “___ open it.”"),
        [bi("I'll", "I'll"), bi("I'm going to", "I'm going to"), bi("I", "I")],
        0,
        bi("A decision made right now: will.", "Яг одоо гаргасан шийдвэр: will."),
      ),
      q("q3", bi("The negative of “will” is…", "“Will”-ийн үгүйсгэл нь…"), [bi("don't will", "don't will"), bi("willn't", "willn't"), bi("won't", "won't")], 2),
      q("q4", bi("Which sentence is correct?", "Аль өгүүлбэр зөв бэ?"), [bi("She will to call you.", "She will to call you."), bi("She wills call you.", "She wills call you."), bi("She is go to call you.", "She is go to call you."), bi("She will call you.", "She will call you.")], 3),
    ]),
  },
);

const wouldLike = lesson(
  "i-would-like",
  bi("I'd like…, Would you like…?", "I'd like… (Би … авмаар байна), Would you like…?"),
  bi("Say politely what you want, and make offers.", "Хүслээ эелдгээр хэлэх, санал болгох."),
  {
    minutes: 13,
    blocks: [
      text(
        bi("A polite “want”", "“Want”-ийн эелдэг хувилбар"),
        bi(
          "“I want…” can sound direct, even rude, to a waiter or a shop assistant. Say I'd like (= I would like) instead.\n\nI'd like + a noun: I'd like a coffee, please.\nI'd like + to + verb: I'd like to book a table.\n\nOffers and invitations: Would you like some tea? Would you like to come with us? Answers: Yes, please. / No, thank you. / I'd love to!",
          "Үйлчлэгч, худалдагчид “I want…” гэвэл хэт шууд, бүр бүдүүлэг сонсогдож болно. Оронд нь I'd like (= I would like) гэж хэлээрэй.\n\nI'd like + нэр үг: I'd like a coffee, please. (Нэг кофе авъя.)\nI'd like + to + үйл үг: I'd like to book a table. (Ширээ захиалмаар байна.)\n\nСанал, урилга: Would you like some tea? (Цай уух уу?) Would you like to come with us? (Бидэнтэй хамт явах уу?) Хариулт: Yes, please. / No, thank you. / I'd love to! (Дуртай!)",
        ),
      ),
      note(
        bi(
          "Don't mix them up: “Do you like tea?” asks about your taste in general. “Would you like a tea?” is an offer now.",
          "Бүү андуураарай: “Do you like tea?” — ер нь цайнд дуртай юу гэж асууж байна. “Would you like a tea?” — яг одоо цай санал болгож байна.",
        ),
      ),
    ],
    vocabulary: [
      w("I'd like…", "айд лайк", "I would like…", "Би …-маар байна / … авъя"),
      w("Would you like…?", "вүд ю лайк", "Would you like…?", "Та … уух / авах уу?"),
      w("Yes, please.", "ес, плийз", "Yes, please.", "Тийм ээ, баярлалаа."),
      w("No, thank you.", "ноу, сэнк ю", "No, thank you.", "Үгүй ээ, баярлалаа."),
      w("I'd love to.", "айд лав ту", "I'd love to.", "Дуртай шүү / Баяртай байна."),
      w("book", "бүк", "to book (reserve)", "захиалах"),
      w("a glass of water", "э глас оф воотэр", "a glass of water", "аяга ус"),
      w("instead", "инстэд", "instead", "оронд нь"),
    ],
    examples: [
      ex("I'd like a glass of water, please.", "айд лайк э глас оф воотэр, плийз", "Нэг аяга ус өгөөч."),
      ex("I'd like to book a room for two nights.", "айд лайк ту бүк э рүм фор тү найтс", "Хоёр хоногийн өрөө захиалмаар байна."),
      ex("Would you like some cake?", "вүд ю лайк сам кэйк?", "Бялуу идэх үү?"),
      ex("Would you like to come to my party? — I'd love to!", "вүд ю лайк ту кам ту май парти? — айд лав ту!", "Миний үдэшлэгт ирэх үү? — Ирнэ ээ, баяртай байна!"),
    ],
    quiz: quiz([
      q("q1", bi("In a café, the most polite is…", "Кафед хамгийн эелдэг нь…"), [bi("Give me a tea.", "Give me a tea."), bi("I want a tea.", "I want a tea."), bi("I'd like a tea, please.", "I'd like a tea, please.")], 2),
      q("q2", bi("I'd like ___ a taxi.", "I'd like ___ a taxi."), [bi("to call", "to call"), bi("call", "call"), bi("calling", "calling")], 0),
      q(
        "q3",
        bi("“Would you like a coffee?” A good answer is…", "“Would you like a coffee?” Тохирох хариулт…"),
        [bi("Yes, I like.", "Yes, I like."), bi("Yes, please.", "Yes, please."), bi("Yes, I would like.", "Yes, I would like.")],
        1,
      ),
    ]),
  },
);

const makingPlans = lesson(
  "making-plans",
  bi("Making plans: I'm meeting Sara on Friday", "Төлөвлөгөө: I'm meeting Sara on Friday"),
  bi("The present continuous for arrangements with a time and a place.", "Цаг, газар нь тохирсон уулзалт, ажлыг одоо үргэлжлэх цагаар хэлэх."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Present form, future meaning", "Одоо цагийн хэлбэр, ирээдүйн утга"),
        bi(
          "When something is already arranged (you have a ticket, a booking, or you agreed with another person), English often uses the present continuous: am / is / are + verb-ing, with a future time word.\n\nI'm meeting Sara on Friday. We're flying to Ulaanbaatar on the 5th. What are you doing this weekend?\n\nThe time word (on Friday, tonight, next week) shows that it is the future, not now.",
          "Аль хэдийн тохирчихсон зүйлийг (тасалбар авсан, захиалга хийсэн, эсвэл хэн нэгэнтэй тохирсон) англиар ихэвчлэн одоо үргэлжлэх цагаар хэлдэг: am / is / are + үйл үг-ing, ирээдүйн цагийн үгтэй хамт.\n\nI'm meeting Sara on Friday. (Баасан гарагт Саратай уулзана.) We're flying to Ulaanbaatar on the 5th. (Бид 5-нд Улаанбаатар руу нисэнэ.) What are you doing this weekend? (Энэ амралтаар юу хийх вэ?)\n\nЦагийн үг (on Friday, tonight, next week) нь энэ одоо биш, ирээдүй гэдгийг харуулна.",
        ),
      ),
      text(
        bi("Holiday words", "Амралт, аяллын үгс"),
        bi(
          "go on holiday, go on a trip, book a hotel, stay with friends, stay for a week. “For” says how long: for three days, for two weeks.",
          "go on holiday (амралтаар явах), go on a trip (аялалд явах), book a hotel (зочид буудал захиалах), stay with friends (найзындаа байх), stay for a week (долоо хоног байх). “For” хугацааг илэрхийлнэ: for three days (гурван өдөр), for two weeks (хоёр долоо хоног).",
        ),
      ),
    ],
    vocabulary: [
      w("holiday", "холидэй", "holiday (vacation)", "амралт"),
      w("trip", "трип", "trip", "аялал, явалт"),
      w("weekend", "уикэнд", "weekend", "амралтын өдөр"),
      w("this weekend", "зис уикэнд", "this weekend", "энэ амралтын өдөр"),
      w("tonight", "тунайт", "tonight", "өнөө орой"),
      w("stay", "стэй", "to stay", "байх, хонох"),
      w("visit", "визит", "to visit", "очих, зочлох"),
      w("free", "фрий", "free (not busy)", "чөлөөтэй"),
    ],
    examples: [
      ex("What are you doing this weekend?", "вот ар ю дуинг зис уикэнд?", "Энэ амралтаар юу хийх вэ?"),
      ex("I'm visiting my parents on Saturday.", "айм визитинг май пэрэнтс он сэтэрдэй", "Бямба гарагт аав ээж дээрээ очно."),
      ex("We're going on holiday next month.", "уир гоуинг он холидэй нэкст манс", "Бид ирэх сард амралтаар явна."),
      ex("She's staying in a hotel for three nights.", "шиз стэйинг ин э хоутэл фор сриий найтс", "Тэр зочид буудалд гурван хоног байна."),
    ],
    quiz: quiz([
      q("q1", bi("Which sentence is about the future?", "Аль өгүүлбэр ирээдүйн тухай вэ?"), [bi("I'm cooking now.", "I'm cooking now."), bi("I'm cooking for my friends tomorrow.", "I'm cooking for my friends tomorrow."), bi("I cook every day.", "I cook every day.")], 1),
      q("q2", bi("What ___ you doing tonight?", "What ___ you doing tonight?"), [bi("are", "are"), bi("do", "do"), bi("is", "is")], 0),
      q("q3", bi("“Хоёр долоо хоног байна” is “stay ___ two weeks”.", "“Хоёр долоо хоног байна” = “stay ___ two weeks”."), [bi("during", "during"), bi("since", "since"), bi("for", "for")], 2),
    ]),
  },
);

const canAndMay = lesson(
  "can-and-may",
  bi("Can, could and may", "Can, could, may"),
  bi("Ability now and in the past, asking for permission and making requests.", "Одоо болон өмнөх чадвар, зөвшөөрөл ба хүсэлт."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Ability: can, can't, could", "Чадвар: can, can't, could"),
        bi(
          "can + verb = ability now: I can swim. She can speak three languages. Negative: can't (cannot). Question: Can you drive?\n\ncould = ability in the past: I could ride a horse when I was five. I couldn't sleep last night.\n\nAfter can and could, the verb has no “to” and no -s: She can sing (not “She can sings” or “She can to sing”).",
          "can + үйл үг = одоогийн чадвар: I can swim (Би сэлж чадна). She can speak three languages. Үгүйсгэл: can't (cannot). Асуулт: Can you drive? (Чи машин барьж чадах уу?)\n\ncould = өнгөрсөн чадвар: I could ride a horse when I was five (Тав настайдаа морь унаж чаддаг байсан). I couldn't sleep last night (Өчигдөр шөнө унтаж чадаагүй).\n\nCan, could-ийн дараа үйл үг “to”-гүй, -s-гүй: She can sing (“She can sings”, “She can to sing” биш).",
        ),
      ),
      text(
        bi("Permission and requests: can, could, may", "Зөвшөөрөл, хүсэлт: can, could, may"),
        bi(
          "Asking for permission: Can I open the window? (friendly) → Could I use your phone? (more polite) → May I come in? (very polite, formal).\n\nAsking someone to do something: Can you help me? Could you speak more slowly, please?\n\nAnswers: Yes, of course. / Sure. / Sorry, you can't.",
          "Зөвшөөрөл асуух: Can I open the window? (энгийн) → Could I use your phone? (илүү эелдэг) → May I come in? (маш эелдэг, албан ёсны).\n\nХүнээр юм хийлгэх хүсэлт: Can you help me? (Тусалж чадах уу?) Could you speak more slowly, please? (Арай удаан ярихгүй юу?)\n\nХариулт: Yes, of course. / Sure. (Тэгэлгүй яах вэ.) / Sorry, you can't. (Уучлаарай, болохгүй.)",
        ),
      ),
    ],
    vocabulary: [
      w("can", "кэн", "can", "чадах, болох"),
      w("can't", "кант", "cannot", "чадахгүй, болохгүй"),
      w("could", "күд", "could", "чадсан; …ж болох уу (эелдэг)"),
      w("couldn't", "күднт", "could not", "чадаагүй"),
      w("May I…?", "мэй ай", "May I…?", "…ж болох уу? (албан)"),
      w("of course", "оф корс", "of course", "мэдээж"),
      w("slowly", "слоули", "slowly", "удаан"),
      w("borrow", "бороу", "to borrow", "зээлж авах"),
    ],
    examples: [
      ex("I can't swim, but I can ride a horse.", "ай кант свим, бат ай кэн райд э хорс", "Би сэлж чаддаггүй, гэхдээ морь унаж чадна."),
      ex("When I was a child, I could run very fast.", "вэн ай воз э чайлд, ай күд ран вэри фаст", "Бага байхдаа би маш хурдан гүйж чаддаг байсан."),
      ex("Could you speak more slowly, please?", "күд ю спийк мор слоули, плийз?", "Арай удаан ярьж өгөхгүй юу?"),
      ex("May I borrow your pen? — Of course.", "мэй ай бороу ёр пэн? — оф корс", "Үзгийг чинь түр авч болох уу? — Мэдээж."),
    ],
    quiz: quiz([
      q("q1", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("He can plays chess.", "He can plays chess."), bi("He cans play chess.", "He cans play chess."), bi("He can play chess.", "He can play chess.")], 2),
      q("q2", bi("Ability in the past: “Last year I ___ speak English.”", "Өнгөрсөн чадвар: “Last year I ___ speak English.”"), [bi("couldn't", "couldn't"), bi("can't", "can't"), bi("mayn't", "mayn't")], 0),
      q("q3", bi("The most polite way to ask your teacher:", "Багшаасаа хамгийн эелдгээр асуух нь:"), [bi("I go out?", "I go out?"), bi("May I go out?", "May I go out?"), bi("Can go out?", "Can go out?")], 1),
      q("q4", bi("“Could you help me?” is…", "“Could you help me?” нь…"), [bi("about the past", "өнгөрсөн цагийн тухай"), bi("a rude order", "бүдүүлэг тушаал"), bi("a statement", "мэдэгдэл"), bi("a polite request", "эелдэг хүсэлт")], 3),
    ]),
  },
);

const meetingFriend = lesson(
  "conversation-meeting-a-friend",
  bi("Conversation: meeting a friend", "Яриа: найзтайгаа уулзах"),
  bi("Invite someone, agree a day and time, say yes or no.", "Урих, өдөр цагаа тохирох, зөвшөөрөх, татгалзах."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Saraa: Hi Tom! Are you free on Friday evening?\nTom: Sorry, I'm not. I'm working late on Friday.\nSaraa: Oh, that's a pity. How about Saturday?\nTom: Saturday is fine. What would you like to do?\nSaraa: There's a new film at the cinema. Would you like to see it?\nTom: Good idea! I'd love to. What time shall we meet?\nSaraa: The film starts at seven. Let's meet at half past six in front of the cinema.\nTom: Great. I'll book the tickets online.\nSaraa: Perfect. See you on Saturday!",
          "Saraa: Hi Tom! Are you free on Friday evening? (Баасан гарагийн орой завтай юу?)\nTom: Sorry, I'm not. I'm working late on Friday. (Уучлаарай, үгүй. Баасан гарагт оройтож ажиллана.)\nSaraa: Oh, that's a pity. How about Saturday? (Харамсалтай. Бямба гарагт яасан?)\nTom: Saturday is fine. What would you like to do? (Бямба болно. Юу хиймээр байна?)\nSaraa: There's a new film at the cinema. Would you like to see it? (Кино театрт шинэ кино гарсан. Үзэх үү?)\nTom: Good idea! I'd love to. What time shall we meet? (Санаа сайн байна! Тэгье. Хэдэн цагт уулзах уу?)\nSaraa: The film starts at seven. Let's meet at half past six in front of the cinema. (Кино долоон цагт эхэлнэ. Зургаан хагаст кино театрын урд уулзъя.)\nTom: Great. I'll book the tickets online. (За. Би тасалбараа онлайнаар захиалъя.)\nSaraa: Perfect. See you on Saturday! (Гоё. Бямба гарагт уулзъя!)",
        ),
      ),
      note(
        bi(
          "Look at the three futures: “I'm working late” (arrangement), “I'll book the tickets” (decision now), and “Let's meet…” (a suggestion).",
          "Гурван ирээдүйн хэлбэрийг анзаараарай: “I'm working late” (тохирсон ажил), “I'll book the tickets” (яг одоо шийдсэн), “Let's meet…” (санал).",
        ),
      ),
    ],
    vocabulary: [
      w("Are you free…?", "ар ю фрий", "Are you free…?", "Завтай юу?"),
      w("That's a pity.", "зэтс э пити", "That's a pity.", "Харамсалтай."),
      w("How about…?", "хау эбаут", "How about…?", "…яасан бэ? / …бол яах вэ?"),
      w("Good idea!", "гүд айдиа", "Good idea!", "Санаа сайн байна!"),
      w("What time shall we meet?", "вот тайм шэл уи мийт?", "What time shall we meet?", "Хэдэн цагт уулзах вэ?"),
      w("Let's…", "лэтс", "Let's…", "…-цгаая"),
      w("in front of", "ин франт оф", "in front of", "урд, өмнө"),
      w("See you on Saturday!", "сий ю он сэтэрдэй", "See you on Saturday!", "Бямба гарагт уулзъя!"),
    ],
    examples: [
      ex("Are you free on Friday evening?", "ар ю фрий он фрайдэй ийвнинг?", "Баасан гарагийн орой завтай юу?"),
      ex("Sorry, I'm working late.", "сори, айм вөркинг лэйт", "Уучлаарай, оройтож ажиллана."),
      ex("How about Saturday?", "хау эбаут сэтэрдэй?", "Бямба гарагт яасан?"),
      ex("Let's meet at half past six.", "лэтс мийт эт хаф паст сикс", "Зургаан хагаст уулзъя."),
    ],
    quiz: quiz([
      q("q1", bi("Why can't Tom meet on Friday?", "Том яагаад Баасан гарагт уулзаж чадахгүй вэ?"), [bi("He's ill.", "Өвчтэй."), bi("He's at the cinema.", "Кино театрт байна."), bi("He's working late.", "Оройтож ажиллана.")], 2),
      q("q2", bi("What time does the film start?", "Кино хэдэн цагт эхлэх вэ?"), [bi("At seven", "Долоон цагт"), bi("At half past six", "Зургаан хагаст"), bi("At six", "Зургаан цагт")], 0),
      q("q3", bi("Who will book the tickets?", "Тасалбарыг хэн захиалах вэ?"), [bi("Saraa", "Сараа"), bi("Tom", "Том"), bi("Nobody", "Хэн ч")], 1),
      q("q4", bi("A polite way to say no:", "Эелдгээр татгалзах нь:"), [bi("No.", "No."), bi("I don't want.", "I don't want."), bi("Sorry, I can't. I'm busy.", "Sorry, I can't. I'm busy."), bi("Never.", "Never.")], 2),
    ]),
  },
);

/* ───────────────────────── Module 3: Shopping and comparing ───────────────────────── */

const clothesSizes = lesson(
  "clothes-and-sizes",
  bi("Clothes and sizes: too big, not big enough", "Хувцас ба хэмжээ: too big, not big enough"),
  bi("Clothes, sizes and colours, and how to say something doesn't fit.", "Хувцас, хэмжээ, өнгө, таарахгүй байгааг хэлэх."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Asking in a clothes shop", "Хувцасны дэлгүүрт асуух"),
        bi(
          "What size are you? — I'm a medium. / I'm a size 40.\nHave you got this in blue? Have you got it in a bigger size?\nSizes: S (small), M (medium), L (large), XL (extra large).\n\nSome clothes are always plural in English: trousers, jeans, shorts, glasses. Say “These jeans are nice” and “a pair of jeans”.",
          "What size are you? (Та ямар хэмжээ өмсдөг вэ?) — I'm a medium. / I'm a size 40.\nHave you got this in blue? (Энэ цэнхэр өнгөтэй байна уу?) Have you got it in a bigger size? (Арай том хэмжээ байна уу?)\nХэмжээ: S (small — жижиг), M (medium — дунд), L (large — том), XL (extra large — их том).\n\nЗарим хувцас англиар үргэлж олон тоотой: trousers (өмд), jeans (жинсэн өмд), shorts, glasses (нүдний шил). “These jeans are nice”, “a pair of jeans” (нэг жинсэн өмд) гэж хэлнэ.",
        ),
      ),
      text(
        bi("too and enough", "too ба enough"),
        bi(
          "too + adjective = more than you want: This jacket is too big. These shoes are too expensive.\nadjective + enough = as much as you need: It's big enough. It isn't warm enough.\n\nNote the order: “too small” but “big enough” (enough comes after the adjective).",
          "too + тэмдэг нэр = хэтэрхий, хэт: This jacket is too big (Энэ хүрэм хэтэрхий том). These shoes are too expensive (Энэ гутал хэт үнэтэй).\nтэмдэг нэр + enough = хангалттай: It's big enough (Хангалттай том). It isn't warm enough (Хангалттай дулаан биш).\n\nДарааллыг анзаар: “too small” гэхдээ “big enough” (enough нь тэмдэг нэрийн ард ордог).",
        ),
      ),
    ],
    vocabulary: [
      w("shirt", "шөрт", "shirt", "цамц"),
      w("trousers", "траузэрз", "trousers", "өмд"),
      w("dress", "дрэс", "dress", "даашинз"),
      w("jacket", "жэкит", "jacket", "хүрэм"),
      w("shoes", "шүүз", "shoes", "гутал"),
      w("size", "сайз", "size", "хэмжээ, размер"),
      w("too", "түү", "too (+ adjective)", "хэтэрхий"),
      w("enough", "инаф", "enough", "хангалттай"),
      w("fit", "фит", "to fit", "таарах (хэмжээ)"),
    ],
    examples: [
      ex("Have you got this shirt in a smaller size?", "хэв ю гот зис шөрт ин э смоолэр сайз?", "Энэ цамцны жижиг хэмжээ байна уу?"),
      ex("These trousers are too long.", "зийз траузэрз ар түү лонг", "Энэ өмд хэтэрхий урт байна."),
      ex("This coat isn't warm enough for winter.", "зис коут изнт воорм инаф фор винтэр", "Энэ пальто өвөлд хангалттай дулаан биш."),
      ex("The dress fits perfectly.", "зэ дрэс фитс пөрфиктли", "Даашинз яг таарч байна."),
    ],
    quiz: quiz([
      q("q1", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("It's enough big.", "It's enough big."), bi("It's big enough.", "It's big enough."), bi("It's too enough.", "It's too enough.")], 1),
      q("q2", bi("The shoes are size 38. Your feet are size 40. The shoes are…", "Гутал 38, таны хөл 40. Гутал…"), [bi("too small", "too small"), bi("too big", "too big"), bi("big enough", "big enough")], 0),
      q("q3", bi("Which is right?", "Аль нь зөв бэ?"), [bi("This jeans is nice.", "This jeans is nice."), bi("This jean is nice.", "This jean is nice."), bi("These jeans are nice.", "These jeans are nice.")], 2),
    ]),
  },
);

const comparing = lesson(
  "comparing",
  bi("Bigger, cheaper, the best", "Bigger, cheaper, the best: харьцуулах"),
  bi("Comparatives and superlatives.", "Харьцуулах ба давуулах зэрэг."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Comparatives: -er and more", "Харьцуулах зэрэг: -er ба more"),
        bi(
          "Short adjectives add -er + than: cheap → cheaper than, big → bigger than (double the letter), easy → easier than (y → ier).\nLong adjectives use more + than: expensive → more expensive than, comfortable → more comfortable.\n\nThis bag is cheaper than that one. Darkhan is smaller than Ulaanbaatar.\n\nIn Mongolian you say “Дарханаас жижиг” — the “-аас” becomes “than”, and the adjective changes to -er.",
          "Богино тэмдэг нэр -er + than авна: cheap → cheaper than (…-аас хямд), big → bigger than (үсгээ давхарлана), easy → easier than (y → ier).\nУрт тэмдэг нэр more + than: expensive → more expensive than (…-аас үнэтэй), comfortable → more comfortable.\n\nThis bag is cheaper than that one. (Энэ цүнх тэрнээс хямд.) Darkhan is smaller than Ulaanbaatar. (Дархан Улаанбаатараас жижиг.)\n\nМонголоор “Улаанбаатараас жижиг” гэдэг — “-аас” нь “than” болж, тэмдэг нэр -er авна.",
        ),
      ),
      text(
        bi("Superlatives: the -est and the most", "Давуулах зэрэг: the -est ба the most"),
        bi(
          "the + -est: the cheapest, the biggest, the easiest. the most + long adjective: the most expensive, the most beautiful.\nIrregular: good → better → the best; bad → worse → the worst; far → further → the furthest.\n\nKhuiten Peak is the highest mountain in Mongolia. This is the best restaurant in town.",
          "the + -est: the cheapest (хамгийн хямд), the biggest, the easiest. the most + урт тэмдэг нэр: the most expensive (хамгийн үнэтэй), the most beautiful.\nДүрмийн бус: good → better → the best (сайн → илүү сайн → хамгийн сайн); bad → worse → the worst; far → further → the furthest.\n\nKhuiten Peak is the highest mountain in Mongolia. (Хүйтэн оргил Монголын хамгийн өндөр уул.) This is the best restaurant in town. (Энэ хотын хамгийн сайн ресторан.)",
        ),
      ),
      note(bi("Don't say “more cheaper” or “more better”. Use one or the other.", "“More cheaper”, “more better” гэж хэлэхгүй. -er эсвэл more — аль нэгийг нь л хэрэглэнэ.")),
    ],
    vocabulary: [
      w("cheap", "чийп", "cheap", "хямд"),
      w("expensive", "икспэнсив", "expensive", "үнэтэй"),
      w("than", "зэн", "than", "…-аас/-ээс (харьцуулахад)"),
      w("better", "бэтэр", "better", "илүү сайн"),
      w("the best", "зэ бэст", "the best", "хамгийн сайн"),
      w("worse", "вөрс", "worse", "илүү муу"),
      w("comfortable", "камфтэбл", "comfortable", "эвтэйхэн, тухтай"),
      w("quality", "квалити", "quality", "чанар"),
    ],
    examples: [
      ex("This phone is cheaper than that one.", "зис фоун из чийпэр зэн зэт уан", "Энэ утас тэрнээс хямд."),
      ex("Leather boots are more expensive than these.", "лэзэр бүүтс ар мор икспэнсив зэн зийз", "Арьсан гутал эднээс үнэтэй."),
      ex("Winter in Mongolia is colder than in Korea.", "винтэр ин монголиа из коулдэр зэн ин кориа", "Монголын өвөл Солонгосынхоос хүйтэн."),
      ex("This is the best cashmere shop in the city.", "зис из зэ бэст кэшмиэр шоп ин зэ сити", "Энэ бол хотын хамгийн сайн ноолуурын дэлгүүр."),
    ],
    quiz: quiz([
      q("q1", bi("The comparative of “big” is…", "“Big”-ийн харьцуулах зэрэг…"), [bi("biger", "biger"), bi("more big", "more big"), bi("bigger", "bigger")], 2),
      q("q2", bi("This hotel is ___ than the other one.", "This hotel is ___ than the other one."), [bi("more comfortable", "more comfortable"), bi("comfortabler", "comfortabler"), bi("most comfortable", "most comfortable")], 0),
      q("q3", bi("The superlative of “good” is…", "“Good”-ийн давуулах зэрэг…"), [bi("the goodest", "the goodest"), bi("the best", "the best"), bi("the better", "the better")], 1),
      q("q4", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("He is taller that me.", "He is taller that me."), bi("He is more tall than me.", "He is more tall than me."), bi("He is tallest than me.", "He is tallest than me."), bi("He is taller than me.", "He is taller than me.")], 3),
    ]),
  },
);

const atTheShop = lesson(
  "at-the-shop",
  bi("At the shop: Can I try them on?", "Дэлгүүрт: Can I try them on?"),
  bi("Asking for things, trying on, returning, and the words it, them, him, her.", "Асуух, өмсөж үзэх, буцаах, мөн it, them, him, her гэх үгс."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Useful shop phrases", "Дэлгүүрт хэрэгтэй хэллэг"),
        bi(
          "Can I help you? — No, thanks, I'm just looking.\nCan I try it on? Where are the changing rooms?\nDo you have any black ones? — Sorry, we haven't got any. / Yes, we've got some here.\nI'd like to return this. It doesn't work. Can I have a refund?\n\nUse some in positive sentences and any in questions and negatives: We've got some. Have you got any? We haven't got any.",
          "Can I help you? (Танд туслах уу?) — No, thanks, I'm just looking. (Үгүй ээ, зүгээр л харж байна.)\nCan I try it on? (Өмсөж үзэж болох уу?) Where are the changing rooms? (Хувцас солих өрөө хаана байна?)\nDo you have any black ones? (Хар өнгөтэй байна уу?) — Sorry, we haven't got any. / Yes, we've got some here.\nI'd like to return this. It doesn't work. (Үүнийг буцаамаар байна. Ажиллахгүй байна.) Can I have a refund? (Мөнгөө буцааж авч болох уу?)\n\nБатлах өгүүлбэрт some, асуулт ба үгүйсгэлд any: We've got some. Have you got any? We haven't got any.",
        ),
      ),
      text(
        bi("Object pronouns", "Тусагдахуун төлөөний үг"),
        bi(
          "After a verb or a preposition, English uses a different form of the pronoun:\nI → me, you → you, he → him, she → her, it → it, we → us, they → them.\n\nI like this jacket. Can I try it on? These shoes are nice. I'll take them. Call me later. I bought a present for her.\n\nMongolian changes the ending (намайг, надад, түүнийг); English changes the whole word.",
          "Үйл үг эсвэл угтвар үгийн дараа төлөөний үг өөр хэлбэртэй болно:\nI → me (намайг, надад), you → you, he → him (түүнийг — эр), she → her (түүнийг — эм), it → it, we → us (биднийг), they → them (тэднийг).\n\nI like this jacket. Can I try it on? (Энэ хүрэм таалагдаж байна. Өмсөж үзэж болох уу?) These shoes are nice. I'll take them. (Энэ гутал гоё юм. Авъя.) Call me later. (Дараа над руу залгаарай.) I bought a present for her. (Би түүнд бэлэг авсан.)\n\nМонголоор нөхцөл нь өөрчлөгддөг (намайг, надад), англиар үг нь бүхэлдээ өөрчлөгдөнө.",
        ),
      ),
    ],
    vocabulary: [
      w("try on", "трай он", "to try on", "өмсөж үзэх"),
      w("changing room", "чэйнжинг рүм", "changing room", "хувцас солих өрөө"),
      w("I'm just looking.", "айм жаст лүкинг", "I'm just looking.", "Зүгээр л харж байна."),
      w("return", "ритөрн", "to return (an item)", "буцаах"),
      w("refund", "рийфанд", "refund", "буцаан олголт"),
      w("I'll take it.", "айл тэйк ит", "I'll take it.", "Үүнийг авъя."),
      w("them", "зэм", "them", "тэднийг, тэдгээрийг"),
      w("her", "хөр", "her", "түүнийг, түүнд (эмэгтэй)"),
    ],
    examples: [
      ex("Can I try these jeans on?", "кэн ай трай зийз жийнз он?", "Энэ жинсийг өмсөж үзэж болох уу?"),
      ex("I like it. I'll take it.", "ай лайк ит. айл тэйк ит", "Таалагдаж байна. Үүнийг авъя."),
      ex("Have you got any gloves? — Yes, we've got some here.", "хэв ю гот эни главз? — ес, уив гот сам хиэр", "Бээлий байна уу? — Тийм, энд байна."),
      ex("I'd like to return this. It's broken.", "айд лайк ту ритөрн зис. итс броукэн", "Үүнийг буцаамаар байна. Эвдэрсэн байна."),
    ],
    quiz: quiz([
      q("q1", bi("These shoes are nice. Can I try ___ on?", "These shoes are nice. Can I try ___ on?"), [bi("they", "they"), bi("it", "it"), bi("them", "them")], 2),
      q("q2", bi("Have you got ___ blue shirts?", "Have you got ___ blue shirts?"), [bi("any", "any"), bi("some", "some"), bi("a", "a")], 0),
      q("q3", bi("Please call ___ tomorrow. (I)", "Please call ___ tomorrow. (I)"), [bi("I", "I"), bi("me", "me"), bi("my", "my")], 1),
      q("q4", bi("The shop assistant asks “Can I help you?” You don't need help. You say…", "Худалдагч “Can I help you?” гэв. Танд тусламж хэрэггүй. Та…"), [bi("I'm just looking, thanks.", "I'm just looking, thanks."), bi("No, I can't.", "No, I can't."), bi("Yes, I'll take it.", "Yes, I'll take it.")], 0),
    ]),
  },
);

const paying = lesson(
  "paying",
  bi("Paying: How much? How many?", "Төлбөр: How much? How many?"),
  bi("Prices, cards and cash, change and receipts; much and many.", "Үнэ, карт, бэлэн мөнгө, хариулт, баримт; much ба many."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("At the till", "Касс дээр"),
        bi(
          "How much is this? — It's 25,000 tugriks. How much are these? — They're 10 dollars each.\nCan I pay by card? Do you take cards? — Sorry, cash only.\nHere's your change. Would you like a receipt? Do you need a bag?\nIs there a discount? / Is it on sale?",
          "How much is this? (Энэ ямар үнэтэй вэ?) — It's 25,000 tugriks. How much are these? (Эд ямар үнэтэй вэ?) — They're 10 dollars each (Тус бүр нь 10 доллар).\nCan I pay by card? (Картаар төлж болох уу?) Do you take cards? — Sorry, cash only. (Уучлаарай, зөвхөн бэлнээр.)\nHere's your change. (Хариулт тань.) Would you like a receipt? (Баримт авах уу?) Do you need a bag? (Уут хэрэгтэй юу?)\nIs there a discount? (Хямдрал байгаа юу?) / Is it on sale? (Хямдарсан уу?)",
        ),
      ),
      text(
        bi("Countable and uncountable: many and much", "Тоолох ба тоолж болохгүй нэр: many ба much"),
        bi(
          "Countable nouns have a plural: one coin, two coins; a bag, three bags. Use many: How many bags do you need?\nUncountable nouns have no plural: money, milk, rice, water, information. Use much: How much money have you got?\n\nIn positive sentences, “a lot of” is more natural for both: I've got a lot of coins. She spent a lot of money.\n\nThe question about price is always “How much…?”: How much is it?",
          "Тоолж болох нэр олон тоотой: one coin, two coins (зоос); a bag, three bags. many хэрэглэнэ: How many bags do you need? (Хэдэн уут хэрэгтэй вэ?)\nТоолж болохгүй нэр олон тоогүй: money (мөнгө), milk, rice, water, information. much хэрэглэнэ: How much money have you got? (Хэдэн төгрөг байна?)\n\nБатлах өгүүлбэрт аль алинд нь “a lot of” илүү байгалийн: I've got a lot of coins. She spent a lot of money.\n\nҮнэ асуухдаа үргэлж “How much…?”: How much is it?",
        ),
      ),
      note(bi("“Money” is uncountable in English: say “much money”, “the money is”, never “moneys”.", "Англиар “money” тоологддоггүй: “much money”, “the money is” гэнэ, “moneys” гэж хэзээ ч хэлэхгүй.")),
    ],
    vocabulary: [
      w("How much is it?", "хау мач из ит?", "How much is it?", "Ямар үнэтэй вэ?"),
      w("pay by card", "пэй бай кард", "pay by card", "картаар төлөх"),
      w("cash", "кэш", "cash", "бэлэн мөнгө"),
      w("change", "чэйнж", "change (money back)", "хариулт мөнгө"),
      w("receipt", "рисийт", "receipt", "баримт"),
      w("discount", "дискаунт", "discount", "хямдрал"),
      w("each", "ийч", "each", "тус бүр"),
      w("a lot of", "э лот оф", "a lot of", "их, олон"),
    ],
    examples: [
      ex("How much are these apples? — They're 3,000 tugriks a kilo.", "хау мач ар зийз эплз? — зэйр сриий таузэнд түгрикс э кийлоу", "Энэ алим ямар үнэтэй вэ? — Кило нь 3,000 төгрөг."),
      ex("Can I pay by card?", "кэн ай пэй бай кард?", "Картаар төлж болох уу?"),
      ex("How many tickets do you need?", "хау мэни тикитс ду ю нийд?", "Хэдэн тасалбар хэрэгтэй вэ?"),
      ex("I haven't got much cash.", "ай хэвнт гот мач кэш", "Надад бэлэн мөнгө их байхгүй."),
    ],
    quiz: quiz([
      q("q1", bi("How ___ money do you need?", "How ___ money do you need?"), [bi("many", "many"), bi("much", "much"), bi("lot", "lot")], 1),
      q("q2", bi("How ___ bags have you got?", "How ___ bags have you got?"), [bi("many", "many"), bi("much", "much"), bi("any", "any")], 0),
      q("q3", bi("The money the shop gives back to you is the…", "Дэлгүүрээс буцааж өгч буй мөнгө бол…"), [bi("receipt", "receipt"), bi("discount", "discount"), bi("change", "change")], 2),
      q("q4", bi("Which noun is uncountable?", "Аль нь тоолж болохгүй нэр вэ?"), [bi("coin", "coin"), bi("bag", "bag"), bi("ticket", "ticket"), bi("rice", "rice")], 3),
    ]),
  },
);

const buyingPresent = lesson(
  "conversation-buying-a-present",
  bi("Conversation: buying a present", "Яриа: бэлэг авах"),
  bi("Choose, compare and pay for a present.", "Бэлэг сонгож, харьцуулж, төлөх."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Assistant: Hello. Can I help you?\nNomin: Yes, please. I'm looking for a present for my mother.\nAssistant: How about a scarf? These cashmere scarves are very popular.\nNomin: They're lovely. Have you got this one in red?\nAssistant: Yes, here you are. The red one is a little bigger.\nNomin: Is it more expensive?\nAssistant: No, they're the same price: 120,000 tugriks.\nNomin: Hmm, that's too expensive for me. Have you got anything cheaper?\nAssistant: This wool scarf is 60,000. It's cheaper, but it's warm and soft.\nNomin: I like it. I'll take it. Can I pay by card?\nAssistant: Of course. Would you like a gift bag?\nNomin: Yes, please. Thank you!",
          "Assistant: Hello. Can I help you? (Сайн байна уу. Танд туслах уу?)\nNomin: Yes, please. I'm looking for a present for my mother. (Тийм ээ. Ээждээ бэлэг хайж байна.)\nAssistant: How about a scarf? These cashmere scarves are very popular. (Ороолт яасан? Энэ ноолууран ороолтууд их эрэлттэй.)\nNomin: They're lovely. Have you got this one in red? (Ямар гоё юм бэ. Үүний улаан нь байна уу?)\nAssistant: Yes, here you are. The red one is a little bigger. (Байна, энэ байна. Улаан нь арай том.)\nNomin: Is it more expensive? (Илүү үнэтэй юу?)\nAssistant: No, they're the same price: 120,000 tugriks. (Үгүй, ижил үнэтэй: 120,000 төгрөг.)\nNomin: Hmm, that's too expensive for me. Have you got anything cheaper? (Надад хэтэрхий үнэтэй юм. Арай хямд юм байна уу?)\nAssistant: This wool scarf is 60,000. It's cheaper, but it's warm and soft. (Энэ ноосон ороолт 60,000. Хямд, гэхдээ дулаан, зөөлөн.)\nNomin: I like it. I'll take it. Can I pay by card? (Таалагдлаа. Үүнийг авъя. Картаар төлж болох уу?)\nAssistant: Of course. Would you like a gift bag? (Мэдээж. Бэлгийн уут авах уу?)\nNomin: Yes, please. Thank you! (Тийм ээ. Баярлалаа!)",
        ),
      ),
      note(bi("scarf → scarves: some nouns ending in -f change to -ves in the plural (leaf → leaves, wife → wives).", "scarf → scarves: -f-ээр төгссөн зарим нэр олон тоонд -ves болно (leaf → leaves, wife → wives).")),
    ],
    vocabulary: [
      w("present", "прэзэнт", "present (gift)", "бэлэг"),
      w("I'm looking for…", "айм лүкинг фор", "I'm looking for…", "Би … хайж байна"),
      w("scarf", "скарф", "scarf", "ороолт, ноосон алчуур"),
      w("popular", "попьюлэр", "popular", "алдартай, эрэлттэй"),
      w("Here you are.", "хиэр ю ар", "Here you are.", "Наадах чинь / Энэ байна."),
      w("the same price", "зэ сэйм прайс", "the same price", "ижил үнэ"),
      w("soft", "софт", "soft", "зөөлөн"),
      w("wool", "вүл", "wool", "ноос"),
    ],
    examples: [
      ex("I'm looking for a present for my mother.", "айм лүкинг фор э прэзэнт фор май мазэр", "Би ээждээ бэлэг хайж байна."),
      ex("Have you got anything cheaper?", "хэв ю гот энисинг чийпэр?", "Арай хямд юм байна уу?"),
      ex("That's too expensive for me.", "зэтс түү икспэнсив фор ми", "Надад хэтэрхий үнэтэй юм."),
      ex("I like it. I'll take it.", "ай лайк ит. айл тэйк ит", "Таалагдлаа. Үүнийг авъя."),
    ],
    quiz: quiz([
      q("q1", bi("Who is the present for?", "Бэлэг хэнд зориулагдсан бэ?"), [bi("Nomin's sister", "Номины эгч"), bi("Nomin's mother", "Номины ээж"), bi("Nomin", "Номин өөрөө")], 1),
      q("q2", bi("Why doesn't Nomin buy the cashmere scarf?", "Номин яагаад ноолууран ороолт авсангүй вэ?"), [bi("It's too expensive.", "Хэтэрхий үнэтэй."), bi("It's too small.", "Хэтэрхий жижиг."), bi("She doesn't like red.", "Улаан өнгөнд дургүй.")], 0),
      q("q3", bi("How much is the wool scarf?", "Ноосон ороолт ямар үнэтэй вэ?"), [bi("120,000 tugriks", "120,000 төгрөг"), bi("12,000 tugriks", "12,000 төгрөг"), bi("60,000 tugriks", "60,000 төгрөг")], 2),
      q("q4", bi("How does Nomin pay?", "Номин яаж төлөх вэ?"), [bi("In cash", "Бэлнээр"), bi("By card", "Картаар"), bi("She doesn't pay", "Төлөхгүй")], 1),
    ]),
  },
);

/* ───────────────────────── Module 4: Health and the body ───────────────────────── */

const theBody = lesson(
  "the-body",
  bi("The body", "Хүний бие"),
  bi("Words for the body and the face, and irregular plurals like feet and teeth.", "Бие, нүүрний үгс, мөн feet, teeth гэх мэт дүрмийн бус олон тоо."),
  {
    minutes: 13,
    blocks: [
      text(
        bi("From head to foot", "Толгойноос хөл хүртэл"),
        bi(
          "head, face, eye, ear, nose, mouth, tooth, neck, shoulder, arm, hand, finger, back, stomach, leg, knee, foot.\n\nEnglish uses “my”, “your”, “his” with body parts: I hurt my hand (not “I hurt hand”). Mongolian often leaves this out, so remember to add it.",
          "head (толгой), face (нүүр), eye (нүд), ear (чих), nose (хамар), mouth (ам), tooth (шүд), neck (хүзүү), shoulder (мөр), arm (гар — бугуйнаас дээш), hand (гар — сарвуу), finger (хуруу), back (нуруу), stomach (гэдэс, ходоод), leg (хөл — шилбэ, гуя), knee (өвдөг), foot (хөл — тавхай).\n\nАнгли хэлэнд биеийн хэсгийн өмнө “my”, “your”, “his” заавал хэрэглэнэ: I hurt my hand (“I hurt hand” биш). Монголоор ихэвчлэн хэлдэггүй тул мартахгүй байгаарай.",
        ),
      ),
      text(
        bi("Irregular plurals", "Дүрмийн бус олон тоо"),
        bi(
          "one foot → two feet, one tooth → two teeth. Also: one person → two people, one child → two children, one man → two men, one woman → two women.",
          "one foot → two feet (хөл), one tooth → two teeth (шүд). Мөн: one person → two people (хүн), one child → two children (хүүхэд), one man → two men, one woman → two women.",
        ),
      ),
      note(bi("Mongolian “гар” is two words in English: hand (the part with fingers) and arm. “Хөл” is foot and leg.", "Монгол “гар” англиар хоёр үг: hand (сарвуу, хуруутай хэсэг) ба arm (бүхэл гар). “Хөл” нь foot (тавхай) ба leg (бүхэл хөл).")),
    ],
    vocabulary: [
      w("head", "хэд", "head", "толгой"),
      w("eye", "ай", "eye", "нүд"),
      w("ear", "иэр", "ear", "чих"),
      w("tooth / teeth", "түүс / тийс", "tooth / teeth", "шүд"),
      w("arm", "арм", "arm", "гар (бүхэлд нь)"),
      w("hand", "хэнд", "hand", "гар (сарвуу)"),
      w("back", "бэк", "back", "нуруу"),
      w("stomach", "стамэк", "stomach", "гэдэс, ходоод"),
      w("leg", "лэг", "leg", "хөл (бүхэлд нь)"),
      w("foot / feet", "фүт / фийт", "foot / feet", "хөл (тавхай)"),
    ],
    examples: [
      ex("She has long hair and brown eyes.", "ши хэз лонг хэйр энд браун айз", "Тэр урт үстэй, бор нүдтэй."),
      ex("Wash your hands before dinner.", "вош ёр хэндз бифор динэр", "Оройн хоолны өмнө гараа угаа."),
      ex("I brush my teeth twice a day.", "ай браш май тийс твайс э дэй", "Би өдөрт хоёр удаа шүдээ угаадаг."),
      ex("My feet are cold.", "май фийт ар коулд", "Хөл минь даарч байна."),
    ],
    quiz: quiz([
      q("q1", bi("The plural of “tooth” is…", "“Tooth”-ийн олон тоо…"), [bi("tooths", "tooths"), bi("teeth", "teeth"), bi("teeths", "teeths")], 1),
      q("q2", bi("You hold a pen in your…", "Үзгийг … барина."), [bi("hand", "hand"), bi("arm", "arm"), bi("foot", "foot")], 0),
      q("q3", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("I broke leg.", "I broke leg."), bi("I broke the my leg.", "I broke the my leg."), bi("I broke my leg.", "I broke my leg.")], 2),
    ]),
  },
);

const whatHurts = lesson(
  "what-hurts",
  bi("What hurts? Saying how you feel", "Хаана өвдөж байна? Биеийн байдлаа хэлэх"),
  bi("My head hurts, I've got a headache, I feel sick.", "Толгой өвдөж байна, ханиад хүрсэн, дотор муухайрч байна."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Three ways to say it", "Хэлэх гурван арга"),
        bi(
          "1) body part + hurts: My back hurts. My feet hurt.\n2) I've got / I have + a + illness: I've got a headache, a toothache, a stomachache, a cold, a cough, a sore throat, a temperature (= a fever).\n3) I feel + adjective: I feel sick (I want to vomit). I feel tired. I feel dizzy. I don't feel well.\n\nQuestions: What's the matter? What's wrong? How do you feel?",
          "1) биеийн хэсэг + hurts: My back hurts (Нуруу өвдөж байна). My feet hurt (Хөл өвдөж байна).\n2) I've got / I have + a + өвчин: I've got a headache (толгой өвдөж байна), a toothache (шүд), a stomachache (гэдэс), a cold (ханиад), a cough (ханиалга), a sore throat (хоолой өвдөх), a temperature (= a fever, халуурах).\n3) I feel + тэмдэг нэр: I feel sick (Дотор муухайрч байна). I feel tired (Ядарч байна). I feel dizzy (Толгой эргэж байна). I don't feel well (Бие муу байна).\n\nАсуулт: What's the matter? What's wrong? (Юу болов?) How do you feel? (Бие чинь ямар байна?)",
        ),
      ),
      note(
        bi(
          "Don't forget “a”: I've got a cold, a headache. Mongolian says “Би ханиад хүрсэн” with no article.",
          "“a”-г бүү мартаарай: I've got a cold, a headache. Монголоор “Би ханиад хүрсэн” гэж ямар ч өгүүлэгчгүй хэлдэг.",
        ),
      ),
    ],
    vocabulary: [
      w("hurt", "хөрт", "to hurt", "өвдөх"),
      w("headache", "хэдэйк", "headache", "толгойн өвчин"),
      w("a cold", "э коулд", "a cold", "ханиад"),
      w("a cough", "э коф", "a cough", "ханиалга"),
      w("a sore throat", "э сор сроут", "a sore throat", "хоолой өвдөх"),
      w("a temperature", "э тэмпрэчэр", "a temperature (fever)", "халуурах"),
      w("I feel sick.", "ай фийл сик", "I feel sick.", "Дотор муухайрч байна."),
      w("What's the matter?", "вотс зэ мэтэр?", "What's the matter?", "Юу болов? Яасан бэ?"),
    ],
    examples: [
      ex("What's the matter? — I've got a terrible headache.", "вотс зэ мэтэр? — айв гот э тэрэбл хэдэйк", "Юу болов? — Толгой аймаар өвдөж байна."),
      ex("My stomach hurts.", "май стамэк хөртс", "Гэдэс өвдөж байна."),
      ex("I've got a cold and a sore throat.", "айв гот э коулд энд э сор сроут", "Би ханиад хүрээд хоолой өвдөж байна."),
      ex("I don't feel well today.", "ай доунт фийл вэл тудэй", "Өнөөдөр бие муу байна."),
    ],
    quiz: quiz([
      q("q1", bi("“Шүд өвдөж байна” is…", "“Шүд өвдөж байна” нь…"), [bi("I've got toothache tooth.", "I've got toothache tooth."), bi("My tooth hurt.", "My tooth hurt."), bi("I've got a toothache.", "I've got a toothache.")], 2),
      q("q2", bi("A friend looks ill. You ask…", "Найз чинь өвчтэй харагдаж байна. Та…"), [bi("What's the matter?", "What's the matter?"), bi("What do you do?", "What do you do?"), bi("How old are you?", "How old are you?")], 0),
      q("q3", bi("“I feel sick” means…", "“I feel sick” гэдэг нь…"), [bi("Би ядарсан", "Би ядарсан"), bi("Дотор муухайрч байна", "Дотор муухайрч байна"), bi("Хөл өвдөж байна", "Хөл өвдөж байна")], 1),
    ]),
  },
);

const pharmacy = lesson(
  "at-the-pharmacy",
  bi("At the pharmacy", "Эмийн санд"),
  bi("Ask for something for a cold or a headache, and understand the instructions.", "Ханиад, толгой өвдөлтөд эм асууж, хэрэглэх зааврыг ойлгох."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Asking for medicine", "Эм асуух"),
        bi(
          "Can I have something for a headache, please? Have you got anything for a cough?\nThe pharmacist may ask: How long have you had it? Are you allergic to anything? Do you have a prescription?\n\nInstructions: Take two tablets three times a day. Take them after meals. Don't take more than eight in 24 hours.",
          "Can I have something for a headache, please? (Толгой өвдөлтөд ямар нэг эм өгөөч.) Have you got anything for a cough? (Ханиалганд юм байна уу?)\nЭм зүйч асууж магадгүй: How long have you had it? (Хэр удаж байна вэ?) Are you allergic to anything? (Ямар нэг зүйлд харшилтай юу?) Do you have a prescription? (Жор байна уу?)\n\nЗаавар: Take two tablets three times a day. (Өдөрт гурван удаа хоёр шахмал ууна.) Take them after meals. (Хоолны дараа ууна.) Don't take more than eight in 24 hours. (24 цагт наймаас илүүг бүү уу.)",
        ),
      ),
      text(
        bi("once, twice, three times", "нэг удаа, хоёр удаа, гурван удаа"),
        bi(
          "once a day = өдөрт нэг удаа, twice a day = өдөрт хоёр удаа, three times a day, every four hours (дөрвөн цаг тутам), before / after meals.",
          "once a day = өдөрт нэг удаа, twice a day = өдөрт хоёр удаа, three times a day = өдөрт гурван удаа, every four hours = дөрвөн цаг тутам, before / after meals = хоолны өмнө / дараа.",
        ),
      ),
      note(bi("In English you “take” medicine, not “drink” it (even syrup is usually “take”).", "Англиар эмийг “drink” биш “take” гэнэ (сироп байсан ч ихэвчлэн “take”).")),
    ],
    vocabulary: [
      w("pharmacy", "фармэси", "pharmacy (chemist's)", "эмийн сан"),
      w("medicine", "мэдсин", "medicine", "эм"),
      w("tablet", "тэблит", "tablet (pill)", "шахмал эм"),
      w("cough syrup", "коф сирэп", "cough syrup", "ханиалгын сироп"),
      w("prescription", "прискрипшн", "prescription", "эмийн жор"),
      w("allergic to", "элөржик ту", "allergic to", "…-д харшилтай"),
      w("twice a day", "твайс э дэй", "twice a day", "өдөрт хоёр удаа"),
      w("after meals", "афтэр мийлз", "after meals", "хоолны дараа"),
    ],
    examples: [
      ex("Can I have something for a sore throat, please?", "кэн ай хэв самсинг фор э сор сроут, плийз?", "Хоолой өвдөхөд ямар нэг эм өгөөч."),
      ex("Take one tablet twice a day after meals.", "тэйк уан тэблит твайс э дэй афтэр мийлз", "Хоолны дараа өдөрт хоёр удаа нэг шахмал уу."),
      ex("Are you allergic to anything?", "ар ю элөржик ту энисинг?", "Ямар нэг зүйлд харшилтай юу?"),
      ex("You need a prescription for this medicine.", "ю нийд э прискрипшн фор зис мэдсин", "Энэ эмэнд жор хэрэгтэй."),
    ],
    quiz: quiz([
      q("q1", bi("“Өдөрт гурван удаа” is…", "“Өдөрт гурван удаа” нь…"), [bi("three times a day", "three times a day"), bi("three days a time", "three days a time"), bi("third a day", "third a day")], 0),
      q("q2", bi("Which verb goes with medicine?", "Эмтэй ямар үйл үг хэрэглэх вэ?"), [bi("drink medicine", "drink medicine"), bi("eat medicine", "eat medicine"), bi("take medicine", "take medicine")], 2),
      q("q3", bi("A paper from a doctor for medicine is a…", "Эмчийн бичсэн эмийн цаас бол…"), [bi("receipt", "receipt"), bi("prescription", "prescription"), bi("ticket", "ticket")], 1),
    ]),
  },
);

const doctor = lesson(
  "at-the-doctor",
  bi("At the doctor: should, must, have to", "Эмчид: should, must, have to"),
  bi("Describe symptoms and understand advice and rules.", "Шинж тэмдгээ хэлж, зөвлөгөө, дүрмийг ойлгох."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("should: advice", "should: зөвлөгөө"),
        bi(
          "should + verb = it's a good idea: You should drink a lot of water. You should stay in bed. shouldn't = it's a bad idea: You shouldn't go to work today.\n\nAsk for advice: What should I do? Should I take antibiotics?",
          "should + үйл үг = …-вал зүгээр, …-х хэрэгтэй (зөвлөгөө): You should drink a lot of water (Ус их уувал зүгээр). You should stay in bed (Хэвтэж амрах хэрэгтэй). shouldn't = …-хгүй байсан нь дээр: You shouldn't go to work today (Өнөөдөр ажилдаа явахгүй байсан нь дээр).\n\nЗөвлөгөө асуух: What should I do? (Би яах ёстой вэ?) Should I take antibiotics? (Антибиотик уух хэрэгтэй юу?)",
        ),
      ),
      text(
        bi("must and have to: it's necessary", "must ба have to: заавал"),
        bi(
          "must + verb = it's very important / a rule: You must take all the tablets. have to + verb is similar and very common, especially for rules from outside: I have to see a doctor. She has to stay in hospital.\n\nBut the negatives are very different:\nmustn't = don't do it, it's not allowed: You mustn't drink alcohol with this medicine.\ndon't have to = it isn't necessary (you can if you want): You don't have to come back next week.\n\nPast: had to (I had to go to hospital). “must” has no past form.",
          "must + үйл үг = заавал, маш чухал / дүрэм: You must take all the tablets (Бүх эмээ заавал уух ёстой). have to + үйл үг ойролцоо утгатай, маш түгээмэл, ялангуяа гаднаас тогтоосон шаардлагад: I have to see a doctor (Эмчид үзүүлэх хэрэгтэй). She has to stay in hospital (Тэр эмнэлэгт хэвтэх ёстой).\n\nГэхдээ үгүйсгэл нь тэс өөр:\nmustn't = болохгүй, хориотой: You mustn't drink alcohol with this medicine (Энэ эмтэй хамт архи уух хориотой).\ndon't have to = шаардлагагүй (хүсвэл болно): You don't have to come back next week (Ирэх долоо хоногт дахин ирэх шаардлагагүй).\n\nӨнгөрсөн: had to (I had to go to hospital — эмнэлэг явах шаардлагатай болсон). “must” өнгөрсөн хэлбэргүй.",
        ),
      ),
      note(
        bi("mustn't = “болохгүй”; don't have to = “шаардлагагүй”. Mixing them up changes the meaning completely.", "mustn't = “болохгүй”; don't have to = “шаардлагагүй”. Андуурвал утга нь бүрэн өөрчлөгдөнө."),
      ),
    ],
    vocabulary: [
      w("should", "шүд", "should", "…-вал зүгээр, …-х хэрэгтэй"),
      w("must", "маст", "must", "заавал …-х ёстой"),
      w("mustn't", "маснт", "must not", "…-ж болохгүй"),
      w("have to", "хэв ту", "have to", "…-х хэрэгтэй, ёстой"),
      w("don't have to", "доунт хэв ту", "don't have to", "…-х шаардлагагүй"),
      w("appointment", "эпойнтмэнт", "appointment", "цаг (эмчийн), уулзалт"),
      w("symptom", "симптэм", "symptom", "шинж тэмдэг"),
      w("rest", "рэст", "to rest", "амрах"),
      w("hospital", "хоспитл", "hospital", "эмнэлэг"),
    ],
    examples: [
      ex("I'd like to make an appointment with the doctor.", "айд лайк ту мэйк эн эпойнтмэнт уиз зэ доктэр", "Эмчид цаг авмаар байна."),
      ex("You should rest and drink a lot of water.", "ю шүд рэст энд дринк э лот оф воотэр", "Амарч, их ус уувал зүгээр."),
      ex("You mustn't eat anything before the test.", "ю маснт ийт энисинг бифор зэ тэст", "Шинжилгээний өмнө юм идэж болохгүй."),
      ex("You don't have to stay in hospital. You can go home.", "ю доунт хэв ту стэй ин хоспитл. ю кэн гоу хоум", "Эмнэлэгт хэвтэх шаардлагагүй. Гэртээ харьж болно."),
      ex("Last year I had to have an operation.", "ласт йиэр ай хэд ту хэв эн опэрэйшн", "Өнгөрсөн жил би хагалгаа хийлгэх шаардлагатай болсон."),
    ],
    quiz: quiz([
      q("q1", bi("You've got a cold. Advice: “You ___ go to bed early.”", "Ханиад хүрсэн. Зөвлөгөө: “You ___ go to bed early.”"), [bi("should", "should"), bi("mustn't", "mustn't"), bi("don't have to", "don't have to")], 0),
      q("q2", bi("It's not allowed: “You ___ smoke in the hospital.”", "Хориотой: “You ___ smoke in the hospital.”"), [bi("don't have to", "don't have to"), bi("mustn't", "mustn't"), bi("should", "should")], 1),
      q("q3", bi("“You don't have to come tomorrow” means…", "“You don't have to come tomorrow” гэдэг нь…"), [bi("Маргааш ирж болохгүй", "Маргааш ирж болохгүй"), bi("Маргааш заавал ир", "Маргааш заавал ир"), bi("Маргааш ирэх шаардлагагүй", "Маргааш ирэх шаардлагагүй")], 2),
      q("q4", bi("Past of “I have to work”:", "“I have to work”-ийн өнгөрсөн цаг:"), [bi("I musted work.", "I musted work."), bi("I have to worked.", "I have to worked."), bi("I must worked.", "I must worked."), bi("I had to work.", "I had to work.")], 3),
    ]),
  },
);

const emergency = lesson(
  "conversation-an-emergency",
  bi("Conversation: an emergency", "Яриа: яаралтай тусламж"),
  bi("Ask for help, call an ambulance and explain what happened.", "Тусламж хүсэх, түргэн тусламж дуудах, юу болсныг тайлбарлах."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Words for an emergency", "Яаралтай үед хэрэгтэй үгс"),
        bi(
          "Help! Call an ambulance! Call the police! Is anyone hurt? Are you OK? Don't move.\nIn Mongolia: 101 fire, 102 police, 103 ambulance. In the UK: 999, in the USA and Canada: 911, in most of Europe: 112.",
          "Help! (Туслаарай!) Call an ambulance! (Түргэн тусламж дуудаарай!) Call the police! (Цагдаа дуудаарай!) Is anyone hurt? (Хүн гэмтсэн үү?) Are you OK? (Зүгээр үү?) Don't move. (Битгий хөдлөөрэй.)\nМонголд: 101 гал түймэр, 102 цагдаа, 103 түргэн тусламж. Их Британид: 999, АНУ, Канадад: 911, Европын ихэнх оронд: 112.",
        ),
      ),
      text(
        bi("Dialogue: a phone call", "Харилцан яриа: утасны дуудлага"),
        bi(
          "Operator: Emergency. Which service do you need?\nBold: Ambulance, please! A man fell off his bike.\nOperator: Where are you?\nBold: I'm on Peace Avenue, next to the State Department Store.\nOperator: Is he conscious? Can he talk?\nBold: Yes, he can talk, but his leg is bleeding and he can't stand up.\nOperator: OK. The ambulance is coming. It will be there in about ten minutes. Don't move him. Stay with him.\nBold: OK. Should I give him some water?\nOperator: No, you shouldn't give him anything. Just keep him warm.\nBold: All right. Thank you.",
          "Operator: Emergency. Which service do you need? (Яаралтай тусламж. Ямар алба хэрэгтэй вэ?)\nBold: Ambulance, please! A man fell off his bike. (Түргэн тусламж! Нэг хүн дугуйнаасаа унасан.)\nOperator: Where are you? (Та хаана байна?)\nBold: I'm on Peace Avenue, next to the State Department Store. (Энхтайвны өргөн чөлөөнд, Их дэлгүүрийн хажууд байна.)\nOperator: Is he conscious? Can he talk? (Ухаантай юу? Ярьж чадаж байна уу?)\nBold: Yes, he can talk, but his leg is bleeding and he can't stand up. (Ярьж чадаж байна, гэхдээ хөл нь цус гарч байгаа, босож чадахгүй байна.)\nOperator: OK. The ambulance is coming. It will be there in about ten minutes. Don't move him. Stay with him. (Түргэн тусламж явж байна. Арав орчим минутад очно. Түүнийг бүү хөдөлгө. Хажууд нь байгаарай.)\nBold: OK. Should I give him some water? (Ус өгөх үү?)\nOperator: No, you shouldn't give him anything. Just keep him warm. (Үгүй, юу ч өгөхгүй байсан нь дээр. Зүгээр дулаан байлгаарай.)\nBold: All right. Thank you. (За. Баярлалаа.)",
        ),
      ),
    ],
    vocabulary: [
      w("Help!", "хэлп", "Help!", "Туслаарай!"),
      w("ambulance", "эмбьюлэнс", "ambulance", "түргэн тусламж"),
      w("police", "пэлийс", "police", "цагдаа"),
      w("fire", "файэр", "fire", "гал түймэр"),
      w("emergency", "имөржэнси", "emergency", "яаралтай байдал"),
      w("bleeding", "блийдинг", "bleeding", "цус гарч байна"),
      w("fell (fall)", "фэл", "fell (fall)", "унасан"),
      w("conscious", "коншэс", "conscious", "ухаантай"),
    ],
    examples: [
      ex("Help! Call an ambulance!", "хэлп! коол эн эмбьюлэнс!", "Туслаарай! Түргэн тусламж дуудаарай!"),
      ex("A man fell off his bike.", "э мэн фэл оф хиз байк", "Нэг хүн дугуйнаасаа унасан."),
      ex("I'm next to the State Department Store.", "айм нэкст ту зэ стэйт дипартмэнт стор", "Би Их дэлгүүрийн хажууд байна."),
      ex("Don't move him. Stay with him.", "доунт мүүв хим. стэй уиз хим", "Түүнийг бүү хөдөлгө. Хажууд нь байгаарай."),
    ],
    quiz: quiz([
      q("q1", bi("What happened to the man?", "Тэр хүнд юу тохиолдсон бэ?"), [bi("He fell off his bike.", "Дугуйнаасаа унасан."), bi("He had a headache.", "Толгой нь өвдсөн."), bi("He lost his phone.", "Утсаа гээсэн.")], 0),
      q("q2", bi("When will the ambulance arrive?", "Түргэн тусламж хэзээ ирэх вэ?"), [bi("In an hour", "Нэг цагийн дараа"), bi("In about ten minutes", "Арав орчим минутад"), bi("Tomorrow", "Маргааш")], 1),
      q("q3", bi("Should Bold give him water?", "Болд түүнд ус өгөх үү?"), [bi("Yes, a lot.", "Тийм, их."), bi("Yes, a little.", "Тийм, бага зэрэг."), bi("No.", "Үгүй.")], 2),
      q("q4", bi("The ambulance number in Mongolia is…", "Монголд түргэн тусламжийн дугаар…"), [bi("101", "101"), bi("102", "102"), bi("911", "911"), bi("103", "103")], 3),
    ]),
  },
);

/* ───────────────────────── Module 5: Travel and transport ───────────────────────── */

const gettingAround = lesson(
  "getting-around",
  bi("Getting around: by bus, on foot", "Хотод зорчих: by bus, on foot"),
  bi("Transport words, “by” and “on foot”, and in / on / at for places.", "Тээврийн үгс, “by” ба “on foot”, газрын in / on / at."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("How do you get to work?", "Ажилдаа юугаар явдаг вэ?"),
        bi(
          "by + transport (no “the”): by bus, by car, by taxi, by train, by plane, by bike. But: on foot (walking). You can also say: I take the bus. I walk to work. I drive.\n\nget on / get off a bus, a train, a plane. get in / get out of a car or a taxi.",
          "by + тээвэр (“the”-гүй): by bus (автобусаар), by car, by taxi, by train (галт тэргээр), by plane, by bike (дугуйгаар). Гэхдээ: on foot (явганаар). Мөн: I take the bus (Би автобусаар явдаг). I walk to work (Ажилдаа алхаж явдаг). I drive (Машин бариад явдаг).\n\nАвтобус, галт тэрэг, онгоцонд get on (суух) / get off (буух). Машин, таксинд get in (суух) / get out of (буух).",
        ),
      ),
      text(
        bi("in, on, at for places", "Газрын in, on, at"),
        bi(
          "at = a point or a place where something happens: at the bus stop, at the station, at work, at home.\nin = inside a closed space, a city or a country: in a taxi, in the car, in Ulaanbaatar, in Mongolia.\non = on a surface or on public transport: on the bus, on the train, on the plane, on the second floor.",
          "at = цэг, тодорхой газар: at the bus stop (автобусны буудал дээр), at the station, at work (ажил дээр), at home (гэртээ).\nin = битүү орон зай, хот, улсын дотор: in a taxi, in the car, in Ulaanbaatar, in Mongolia.\non = гадаргуу дээр, нийтийн тээвэрт: on the bus (автобусанд), on the train, on the plane, on the second floor (хоёр давхарт).",
        ),
      ),
    ],
    vocabulary: [
      w("bus stop", "бас стоп", "bus stop", "автобусны буудал"),
      w("station", "стэйшн", "station", "буудал (галт тэрэг, метро)"),
      w("by bus", "бай бас", "by bus", "автобусаар"),
      w("on foot", "он фүт", "on foot", "явганаар"),
      w("get on", "гэт он", "get on", "суух (автобус, галт тэрэг)"),
      w("get off", "гэт оф", "get off", "буух"),
      w("traffic jam", "трэфик жэм", "traffic jam", "түгжрэл"),
      w("take", "тэйк", "take (a bus, a taxi)", "…-аар явах"),
    ],
    examples: [
      ex("I usually go to work by bus.", "ай южуэли гоу ту вөрк бай бас", "Би ихэвчлэн ажилдаа автобусаар явдаг."),
      ex("It's ten minutes on foot.", "итс тэн минитс он фүт", "Явганаар арван минут."),
      ex("Get off at the next stop.", "гэт оф эт зэ нэкст стоп", "Дараагийн буудал дээр буугаарай."),
      ex("I'm on the bus. There's a big traffic jam.", "айм он зэ бас. зэрз э биг трэфик жэм", "Би автобусанд явж байна. Их түгжрэл байна."),
    ],
    quiz: quiz([
      q("q1", bi("I go to school ___ foot.", "I go to school ___ foot."), [bi("by", "by"), bi("on", "on"), bi("with", "with")], 1),
      q("q2", bi("She's waiting ___ the bus stop.", "She's waiting ___ the bus stop."), [bi("at", "at"), bi("on", "on"), bi("in", "in")], 0),
      q("q3", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("I came by the taxi.", "I came by the taxi."), bi("I came with taxi.", "I came with taxi."), bi("I came by taxi.", "I came by taxi.")], 2),
    ]),
  },
);

const buyingTicket = lesson(
  "buying-a-ticket",
  bi("Buying a ticket: at, on, in for time", "Тасалбар авах: цагийн at, on, in"),
  bi("Times, platforms and prices, and the prepositions of time.", "Цаг, тавцан, үнэ болон цагийн угтвар үгс."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("At the ticket office", "Тасалбарын кассанд"),
        bi(
          "A single / one-way ticket to Darkhan, please. A return ticket = there and back.\nWhat time does the train leave? — It leaves at 8:20 from platform 2.\nWhat time does it arrive? How long does it take? — About four hours.\nIs it a direct train, or do I have to change?",
          "A single / one-way ticket to Darkhan, please. (Дархан руу нэг талын тасалбар өгөөч.) A return ticket = очих, буцах тасалбар.\nWhat time does the train leave? (Галт тэрэг хэдэн цагт хөдлөх вэ?) — It leaves at 8:20 from platform 2. (2-р тавцангаас 8:20-д хөдөлнө.)\nWhat time does it arrive? (Хэдэн цагт хүрэх вэ?) How long does it take? (Хэр удаан явах вэ?) — About four hours. (Дөрөв орчим цаг.)\nIs it a direct train, or do I have to change? (Шууд явах уу, эсвэл дамжиж суух уу?)",
        ),
      ),
      text(
        bi("at, on, in for time", "Цагийн at, on, in"),
        bi(
          "at + clock time and a few fixed phrases: at 7 o'clock, at half past nine, at night, at the weekend.\non + days and dates: on Monday, on Friday morning, on 15 July, on my birthday.\nin + longer periods: in the morning, in the evening, in July, in winter, in 2025.\n\nNo preposition before this, next, last, every, tomorrow: next Monday, this evening, every day.",
          "at + цаг, мөн зарим тогтсон хэллэг: at 7 o'clock (7 цагт), at half past nine (9 хагаст), at night (шөнө), at the weekend (амралтын өдөр).\non + гараг, огноо: on Monday (Даваа гарагт), on Friday morning, on 15 July (7-р сарын 15-нд), on my birthday.\nin + урт хугацаа: in the morning (өглөө), in the evening (орой), in July (7-р сард), in winter (өвөл), in 2025.\n\nthis, next, last, every, tomorrow-ийн өмнө угтвар үг хэрэглэхгүй: next Monday, this evening, every day.",
        ),
      ),
    ],
    vocabulary: [
      w("ticket", "тикит", "ticket", "тасалбар, тийз"),
      w("single / one-way", "сингл / уан уэй", "single (one-way)", "нэг талын"),
      w("return", "ритөрн", "return (ticket)", "очих буцах"),
      w("platform", "плэтформ", "platform", "тавцан"),
      w("leave", "лийв", "to leave (depart)", "хөдлөх, явах"),
      w("arrive", "эрайв", "to arrive", "ирэх, хүрэх"),
      w("change", "чэйнж", "change (trains)", "дамжиж суух"),
      w("timetable", "таймтэйбл", "timetable", "цагийн хуваарь"),
    ],
    examples: [
      ex("A return ticket to Darkhan, please.", "э ритөрн тикит ту дархан, плийз", "Дархан руу очих буцах тасалбар өгөөч."),
      ex("The train leaves at ten past eight.", "зэ трэйн лийвз эт тэн паст эйт", "Галт тэрэг найман цаг арван минутад хөдөлнө."),
      ex("We're travelling on Saturday morning.", "уир трэвлинг он сэтэрдэй морнинг", "Бид Бямба гарагийн өглөө аялна."),
      ex("Naadam is in July.", "наадам из ин жулай", "Наадам 7-р сард болдог."),
    ],
    quiz: quiz([
      q("q1", bi("The bus leaves ___ 6:30.", "The bus leaves ___ 6:30."), [bi("in", "in"), bi("on", "on"), bi("at", "at")], 2),
      q("q2", bi("I'm leaving ___ Tuesday.", "I'm leaving ___ Tuesday."), [bi("on", "on"), bi("in", "in"), bi("at", "at")], 0),
      q("q3", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("in next week", "in next week"), bi("next week", "next week"), bi("on next week", "on next week")], 1),
      q("q4", bi("A ticket to go there and come back is…", "Очоод буцах тасалбар…"), [bi("a single ticket", "a single ticket"), bi("a direct ticket", "a direct ticket"), bi("a platform ticket", "a platform ticket"), bi("a return ticket", "a return ticket")], 3),
    ]),
  },
);

const askingWay = lesson(
  "asking-the-way",
  bi("Asking the way", "Зам асуух"),
  bi("Directions with imperatives, and next to, opposite, between.", "Тушаах хэлбэрээр зам заах, мөн next to, opposite, between."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Asking", "Асуух"),
        bi(
          "Excuse me, how do I get to the National Museum? Excuse me, where is the nearest bank? Is it far from here? Is there a pharmacy near here?",
          "Excuse me, how do I get to the National Museum? (Уучлаарай, Үндэсний музей рүү яаж очих вэ?) Excuse me, where is the nearest bank? (Хамгийн ойрын банк хаана байна?) Is it far from here? (Эндээс хол уу?) Is there a pharmacy near here? (Ойрхон эмийн сан байна уу?)",
        ),
      ),
      text(
        bi("Giving directions: imperatives", "Зам заах: тушаах хэлбэр"),
        bi(
          "Directions use the base verb with no subject (the imperative): Go straight on. Turn left. Turn right at the traffic lights. Take the second street on the left. Cross the road. Go past the school. Negative: Don't turn here.\n\nWhere is it? It's next to the bank. It's opposite the park. It's between the café and the post office. It's on the corner. It's behind / in front of the hotel.",
          "Зам заахдаа өгүүлэгдэхүүнгүй, үйл үгийн үндсэн хэлбэрийг хэрэглэнэ (тушаах хэлбэр): Go straight on (Чигээрээ яв). Turn left (Зүүн тийш эргэ). Turn right at the traffic lights (Гэрлэн дохион дээр баруун тийш эргэ). Take the second street on the left (Зүүн гар талын хоёр дахь гудамжаар ор). Cross the road (Зам гар). Go past the school (Сургуулийн хажуугаар өнгөр). Үгүйсгэл: Don't turn here (Энд бүү эргэ).\n\nХаана байна? It's next to the bank (банкны хажууд). It's opposite the park (цэцэрлэгт хүрээлэнгийн эсрэг талд). It's between the café and the post office (кафе, шуудангийн хооронд). It's on the corner (булан дээр). It's behind / in front of the hotel (зочид буудлын ард / урд).",
        ),
      ),
      note(bi("English imperatives are not rude. Add “please” or start with “Just…” to sound even friendlier.", "Англи тушаах хэлбэр бүдүүлэг сонсогддоггүй. “please” нэмэх эсвэл “Just…” гэж эхэлбэл бүр найрсаг болно.")),
    ],
    vocabulary: [
      w("turn left", "төрн лэфт", "turn left", "зүүн тийш эргэх"),
      w("turn right", "төрн райт", "turn right", "баруун тийш эргэх"),
      w("go straight on", "гоу стрэйт он", "go straight on", "чигээрээ явах"),
      w("traffic lights", "трэфик лайтс", "traffic lights", "гэрлэн дохио"),
      w("cross", "крос", "to cross", "гарах (зам)"),
      w("next to", "нэкст ту", "next to", "хажууд"),
      w("opposite", "опэзит", "opposite", "эсрэг талд"),
      w("between", "битвийн", "between", "хооронд"),
      w("corner", "корнэр", "corner", "булан"),
    ],
    examples: [
      ex("Excuse me, how do I get to Sukhbaatar Square?", "икскьюз ми, хау ду ай гэт ту сүхбаатар сквэр?", "Уучлаарай, Сүхбаатарын талбай руу яаж очих вэ?"),
      ex("Go straight on and turn left at the traffic lights.", "гоу стрэйт он энд төрн лэфт эт зэ трэфик лайтс", "Чигээрээ яваад гэрлэн дохион дээр зүүн тийш эргээрэй."),
      ex("The bank is opposite the post office.", "зэ бэнк из опэзит зэ поуст офис", "Банк шуудангийн эсрэг талд байгаа."),
      ex("It's between the hotel and the museum.", "итс битвийн зэ хоутэл энд зэ мьюзиэм", "Зочид буудал, музейн хооронд байгаа."),
    ],
    quiz: quiz([
      q("q1", bi("Which is a direction (imperative)?", "Аль нь зам заасан тушаах хэлбэр вэ?"), [bi("You turning left.", "You turning left."), bi("Turn left.", "Turn left."), bi("To turn left.", "To turn left.")], 1),
      q("q2", bi("“Эсрэг талд” is…", "“Эсрэг талд” нь…"), [bi("opposite", "opposite"), bi("behind", "behind"), bi("between", "between")], 0),
      q("q3", bi("The café is ___ the bank and the shop.", "The café is ___ the bank and the shop."), [bi("next", "next"), bi("opposite", "opposite"), bi("between", "between")], 2),
    ]),
  },
);

const hotel = lesson(
  "at-the-hotel",
  bi("At the hotel", "Зочид буудалд"),
  bi("Check in, ask politely with Could you…?, report a problem and check out.", "Бүртгүүлэх, Could you…? гэж эелдгээр хүсэх, асуудлаа хэлэх, гарах."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Checking in and out", "Бүртгүүлэх ба гарах"),
        bi(
          "Hello, I have a reservation. My name is Bat-Erdene. — Can I see your passport, please?\nIs breakfast included? What time is breakfast? What's the Wi-Fi password? What time is check-out? — At 12 o'clock.\nAt the end: I'd like to check out, please. Can I pay by card?",
          "Hello, I have a reservation. My name is Bat-Erdene. (Сайн байна уу, би захиалгатай. Намайг Бат-Эрдэнэ гэдэг.) — Can I see your passport, please? (Паспортоо үзүүлнэ үү.)\nIs breakfast included? (Өглөөний цай багтсан уу?) What time is breakfast? What's the Wi-Fi password? (Wi-Fi-ийн нууц үг юу вэ?) What time is check-out? (Хэдэн цагт өрөөгөө өгөх вэ?) — At 12 o'clock.\nТөгсгөлд: I'd like to check out, please. (Би гарах гэсэн юм.) Can I pay by card?",
        ),
      ),
      text(
        bi("Problems and polite requests", "Асуудал ба эелдэг хүсэлт"),
        bi(
          "The shower doesn't work. The room is too noisy. There are no towels. The heating is off.\nAsk politely with Could you…? / Could I…?: Could you send someone to fix it? Could I have another towel? Could you call a taxi for me, please? Could I change rooms?",
          "The shower doesn't work. (Шүршүүр ажиллахгүй байна.) The room is too noisy. (Өрөө хэтэрхий чимээтэй байна.) There are no towels. (Алчуур алга.) The heating is off. (Халаалт ажиллахгүй байна.)\nCould you…? / Could I…? гэж эелдгээр хүс: Could you send someone to fix it? (Засах хүн явуулж болох уу?) Could I have another towel? (Дахиад нэг алчуур авч болох уу?) Could you call a taxi for me, please? (Надад такси дуудаж өгөхгүй юу?) Could I change rooms? (Өрөөгөө сольж болох уу?)",
        ),
      ),
    ],
    vocabulary: [
      w("reservation", "рэзэрвэйшн", "reservation (booking)", "захиалга"),
      w("check in", "чэк ин", "check in", "бүртгүүлэх, буудалд орох"),
      w("check out", "чэк аут", "check out", "буудлаас гарах"),
      w("included", "инклүүдид", "included", "багтсан"),
      w("key", "кий", "key", "түлхүүр"),
      w("towel", "тауэл", "towel", "алчуур"),
      w("noisy", "нойзи", "noisy", "чимээ шуугиантай"),
      w("doesn't work", "дазнт вөрк", "doesn't work", "ажиллахгүй байна"),
    ],
    examples: [
      ex("Hello, I have a reservation for two nights.", "хэлоу, ай хэв э рэзэрвэйшн фор тү найтс", "Сайн байна уу, би хоёр хоногийн захиалгатай."),
      ex("Is breakfast included?", "из брэкфэст инклүүдид?", "Өглөөний цай багтсан уу?"),
      ex("The air conditioning in my room doesn't work.", "зи эйр кэндишэнинг ин май рүм дазнт вөрк", "Миний өрөөний агааржуулагч ажиллахгүй байна."),
      ex("Could you call a taxi for me, please?", "күд ю коол э тэкси фор ми, плийз?", "Надад такси дуудаж өгөхгүй юу?"),
    ],
    quiz: quiz([
      q("q1", bi("You arrive at the hotel. You say…", "Та буудалд ирлээ. Та…"), [bi("I have a reservation.", "I have a reservation."), bi("I'd like to check out.", "I'd like to check out."), bi("Where is the platform?", "Where is the platform?")], 0),
      q("q2", bi("The most polite request is…", "Хамгийн эелдэг хүсэлт…"), [bi("Give me a towel.", "Give me a towel."), bi("I want towel.", "I want towel."), bi("Could I have a towel, please?", "Could I have a towel, please?")], 2),
      q("q3", bi("“The TV doesn't work” means…", "“The TV doesn't work” гэдэг нь…"), [bi("ТВ ажилладаггүй хүн", "ТВ ажилладаггүй хүн"), bi("ТВ эвдэрсэн, ажиллахгүй байна", "ТВ эвдэрсэн, ажиллахгүй байна"), bi("ТВ байхгүй", "ТВ байхгүй")], 1),
    ]),
  },
);

const weekendTrip = lesson(
  "conversation-a-weekend-trip",
  bi("Conversation: a weekend trip", "Яриа: амралтын өдрийн аялал"),
  bi("Plan a trip to Kharkhorin: transport, times and a place to stay.", "Хархорин руу аялал төлөвлөх: унаа, цаг, байх газар."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Emma: Ganaa, I've got three free days next week. Where should I go?\nGanaa: You should go to Kharkhorin. It's the old capital, and Erdene Zuu Monastery is beautiful.\nEmma: How far is it from Ulaanbaatar?\nGanaa: About 360 kilometres. It takes six or seven hours by bus.\nEmma: That's quite long! Is there a train?\nGanaa: No, there isn't. You can take a bus or hire a car with a driver. The bus is cheaper.\nEmma: OK, I'll take the bus. Where does it leave from?\nGanaa: From the Dragon bus station, in the west of the city. The bus leaves at eight in the morning.\nEmma: Great. And where can I stay?\nGanaa: There are some small hotels and ger camps. I'm going to call my cousin. She works at a ger camp near the monastery.\nEmma: Thank you so much! I'm going to book my ticket tomorrow.",
          "Emma: Ganaa, I've got three free days next week. Where should I go? (Ганаа, ирэх долоо хоногт гурван өдөр чөлөөтэй. Хаашаа явбал дээр вэ?)\nGanaa: You should go to Kharkhorin. It's the old capital, and Erdene Zuu Monastery is beautiful. (Хархорин явбал зүгээр. Хуучин нийслэл, Эрдэнэ Зуу хийд үнэхээр гоё.)\nEmma: How far is it from Ulaanbaatar? (Улаанбаатараас хэр хол вэ?)\nGanaa: About 360 kilometres. It takes six or seven hours by bus. (360 орчим километр. Автобусаар зургаа, долоон цаг явна.)\nEmma: That's quite long! Is there a train? (Нэлээд удаан юм! Галт тэрэг байдаг уу?)\nGanaa: No, there isn't. You can take a bus or hire a car with a driver. The bus is cheaper. (Үгүй. Автобусаар эсвэл жолоочтой машин хөлсөлж явж болно. Автобус хямд.)\nEmma: OK, I'll take the bus. Where does it leave from? (За, автобусаар явъя. Хаанаас хөдөлдөг вэ?)\nGanaa: From the Dragon bus station, in the west of the city. The bus leaves at eight in the morning. (Хотын баруун хэсэгт байдаг Драгон автобусны буудлаас. Өглөө найман цагт хөдөлнө.)\nEmma: Great. And where can I stay? (Гоё. Тэгээд хаана байж болох вэ?)\nGanaa: There are some small hotels and ger camps. I'm going to call my cousin. She works at a ger camp near the monastery. (Жижиг зочид буудал, жуулчны баазууд бий. Би үеэл дүү рүүгээ залгая. Тэр хийдийн ойролцоох жуулчны баазад ажилладаг.)\nEmma: Thank you so much! I'm going to book my ticket tomorrow. (Маш их баярлалаа! Маргааш тасалбараа захиална.)",
        ),
      ),
      note(
        bi(
          "Notice “I'll take the bus” (Emma decides right now) and “I'm going to book my ticket tomorrow” (now it's her plan).",
          "“I'll take the bus” (Эмма яг одоо шийдэж байна), “I'm going to book my ticket tomorrow” (одоо энэ нь түүний төлөвлөгөө болсон) гэдгийг анзаараарай.",
        ),
      ),
    ],
    vocabulary: [
      w("capital", "кэпитл", "capital (city)", "нийслэл"),
      w("monastery", "монэстэри", "monastery", "хийд"),
      w("How far is it?", "хау фар из ит?", "How far is it?", "Хэр хол вэ?"),
      w("It takes…", "ит тэйкс", "It takes… (time)", "… цаг/хугацаа зарцуулна"),
      w("hire a car", "хайэр э кар", "hire (rent) a car", "машин хөлслөх"),
      w("ger camp", "гэр кэмп", "ger camp", "жуулчны бааз"),
      w("cousin", "казн", "cousin", "үеэл"),
      w("quite", "квайт", "quite", "нэлээд"),
    ],
    examples: [
      ex("How far is it from Ulaanbaatar?", "хау фар из ит фром улаанбаатар?", "Улаанбаатараас хэр хол вэ?"),
      ex("It takes six hours by bus.", "ит тэйкс сикс ауэрз бай бас", "Автобусаар зургаан цаг явна."),
      ex("The bus leaves at eight in the morning.", "зэ бас лийвз эт эйт ин зэ морнинг", "Автобус өглөө найман цагт хөдөлнө."),
      ex("I'm going to book my ticket tomorrow.", "айм гоуинг ту бүк май тикит тумороу", "Би маргааш тасалбараа захиална."),
    ],
    quiz: quiz([
      q("q1", bi("How will Emma travel to Kharkhorin?", "Эмма Хархорин руу юугаар явах вэ?"), [bi("By train", "Галт тэргээр"), bi("By plane", "Онгоцоор"), bi("By bus", "Автобусаар")], 2),
      q("q2", bi("How long does the trip take?", "Аялал хэр удаан явах вэ?"), [bi("Six or seven hours", "Зургаа, долоон цаг"), bi("Three days", "Гурван өдөр"), bi("Two hours", "Хоёр цаг")], 0),
      q("q3", bi("Who works at a ger camp?", "Жуулчны баазад хэн ажилладаг вэ?"), [bi("Ganaa", "Ганаа"), bi("Ganaa's cousin", "Ганаагийн үеэл"), bi("Emma", "Эмма")], 1),
      q("q4", bi("“I'm going to book my ticket tomorrow” is…", "“I'm going to book my ticket tomorrow” нь…"), [bi("a past action", "өнгөрсөн үйл"), bi("a promise to Ganaa", "Ганаад өгсөн амлалт"), bi("happening now", "яг одоо болж буй"), bi("a plan", "төлөвлөгөө")], 3),
    ]),
  },
);

export const englishA2Part2: Module[] = [
  mod(2, "plans-and-the-future", bi("Plans and the future", "Төлөвлөгөө ба ирээдүй"), bi("will and going to, I'd like, plans and arrangements, can / could / may.", "will ба going to, I'd like, төлөвлөгөө, тохиролцоо, can / could / may."), [
    theFuture,
    wouldLike,
    makingPlans,
    canAndMay,
    meetingFriend,
  ]),
  mod(3, "shopping-and-comparing", bi("Shopping and comparing", "Дэлгүүр хэсэх, харьцуулах"), bi("Clothes and sizes, too / enough, comparatives and superlatives, some / any, much / many, paying.", "Хувцас, хэмжээ, too / enough, харьцуулах ба давуулах зэрэг, some / any, much / many, төлбөр."), [
    clothesSizes,
    comparing,
    atTheShop,
    paying,
    buyingPresent,
  ]),
  mod(4, "health-and-the-body", bi("Health and the body", "Эрүүл мэнд ба бие"), bi("The body, saying what hurts, the pharmacy, should / must / have to, emergencies.", "Бие, өвдөж буй газар, эмийн сан, should / must / have to, яаралтай тусламж."), [
    theBody,
    whatHurts,
    pharmacy,
    doctor,
    emergency,
  ]),
  mod(5, "travel-and-transport", bi("Travel and transport", "Аялал ба тээвэр"), bi("Transport, tickets and times, prepositions, directions and hotels.", "Тээвэр, тасалбар, цаг, угтвар үг, зам заах, зочид буудал."), [
    gettingAround,
    buyingTicket,
    askingWay,
    hotel,
    weekendTrip,
  ]),
];
