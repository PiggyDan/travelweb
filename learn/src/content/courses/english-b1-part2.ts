import type { Lesson, Module, Bi } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/* English — B1 (Intermediate), for Mongolian speakers. Modules 6–10. DRAFT, unpublished until reviewed by an English teacher. */

const mod = (number: number, slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number, title, summary, lessons });

/* ───────────── Module 6: Media and news ───────────── */

const newsVocab = lesson(
  "news-vocabulary",
  bi("The news: words you need", "Мэдээ: хэрэгтэй үгс"),
  bi("Talk about newspapers, websites, headlines and how people get their news.", "Сонин, вэбсайт, гарчиг, мэдээ авах арга замын тухай ярих."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Where do you get your news?", "Мэдээг хаанаас авдаг вэ?"),
        bi(
          "People get the news from newspapers, TV, radio, websites and social media. A news story has a headline (the title), an article (the text) and often a photo. A journalist writes it, and an editor checks it.\n\nUseful phrases: I follow the news every day. I read the headlines on my phone. I get most of my news online.",
          "Хүмүүс мэдээг сонин, телевиз, радио, вэбсайт, нийгмийн сүлжээнээс авдаг. Мэдээ нь headline (гарчиг), article (нийтлэл), ихэвчлэн зурагтай байдаг. Journalist (сэтгүүлч) бичиж, editor (редактор) шалгадаг.\n\nХэрэгтэй хэллэг: I follow the news every day. (Би өдөр бүр мэдээ дагадаг.) I read the headlines on my phone. (Би утсан дээрээ гарчгийг уншдаг.) I get most of my news online. (Би мэдээний ихэнхийг онлайнаар авдаг.)",
        ),
      ),
      text(
        bi("Reliable or fake?", "Найдвартай юу, хуурамч уу?"),
        bi(
          "Not everything online is true. A reliable source gives facts and checks them. Fake news is false information that looks like real news. We say a story is biased if it shows only one side. Before you share a story, check the source and the date.",
          "Интернэтийн бүх зүйл үнэн биш. Reliable source (найдвартай эх сурвалж) баримт өгч, шалгадаг. Fake news нь жинхэнэ мэдээ мэт харагддаг худал мэдээлэл. Нэг талыг л харуулсан мэдээг biased (нэг талыг барьсан) гэнэ. Түгээхээсээ өмнө эх сурвалж, огноог шалга.",
        ),
      ),
    ],
    vocabulary: [
      w("headline", "хэдлайн", "the title of a news story", "мэдээний гарчиг"),
      w("article", "артикл", "a piece of writing in a newspaper or website", "нийтлэл"),
      w("journalist", "жөрналист", "a person who writes news", "сэтгүүлч"),
      w("source", "сорс", "where information comes from", "эх сурвалж"),
      w("reliable", "рилайэбл", "that you can trust", "найдвартай"),
      w("fake news", "фэйк ньюз", "false information that looks like news", "хуурамч мэдээ"),
      w("biased", "байэст", "showing only one side", "нэг талыг барьсан"),
      w("broadcast", "бродкаст", "to send out on TV or radio", "нэвтрүүлэх"),
      w("subscribe", "сабскрайб", "to pay to receive a service regularly", "захиалгаар авах"),
    ],
    examples: [
      ex("I only read the headlines in the morning.", "ай оунли рийд зэ хэдлайнз ин зэ мониг", "Би өглөө зөвхөн гарчгийг л уншдаг."),
      ex("Is this website a reliable source?", "из зис уэбсайт э рилайэбл сорс?", "Энэ вэбсайт найдвартай эх сурвалж мөн үү?"),
      ex("The article was biased, so I didn't believe it.", "зи артикл воз байэст, соу ай диднт билийв ит", "Нийтлэл нэг талыг барьсан байсан тул би итгээгүй."),
      ex("My sister works as a journalist for a TV channel.", "май систэр уөркс эз э жөрналист фор э ти-ви чэнэл", "Миний эгч телевизийн сувагт сэтгүүлчээр ажилладаг."),
    ],
    quiz: quiz([
      q("q1", bi("The title of a news story is called the…", "Мэдээний гарчгийг … гэнэ."), [bi("source", "source"), bi("headline", "headline"), bi("broadcast", "broadcast")], 1),
      q("q2", bi("A story that shows only one side is…", "Нэг талыг л харуулсан мэдээ бол…"), [bi("reliable", "reliable"), bi("biased", "biased"), bi("subscribed", "subscribed")], 1),
      q("q3", bi("Which is a reliable habit?", "Аль нь зөв зуршил вэ?"), [bi("Share everything immediately", "Бүгдийг шууд түгээх"), bi("Check the source and the date", "Эх сурвалж, огноог шалгах"), bi("Believe the headline only", "Зөвхөн гарчигт итгэх")], 1),
    ]),
  },
);

const passivePast = lesson(
  "passive-past",
  bi("Passive voice in the past", "Өнгөрсөн цагийн идэвхгүй хэв"),
  bi("Say what was done, when the action matters more than who did it.", "Хэн хийснээс илүү юу хийгдсэн нь чухал үед өнгөрсөн цагийн идэвхгүй хэвийг хэрэглэх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("was / were + past participle", "was / were + үйл үгийн 3-р хэлбэр"),
        bi(
          "In the passive, the thing that receives the action becomes the subject. Active: Someone stole my bike. Passive: My bike was stolen. Past passive = was / were + past participle: The bridge was built in 1998. The letters were delivered yesterday.\n\nNegative and questions: The film wasn't shown here. When was the newspaper founded? Were the results announced?",
          "Идэвхгүй хэвд үйлдлийг хүлээн авсан зүйл өгүүлбэрийн эзэн болно. Идэвхтэй: Someone stole my bike. (Хэн нэгэн миний дугуйг хулгайлсан.) Идэвхгүй: My bike was stolen. (Миний дугуй хулгайлагдсан.) Өнгөрсөн цагийн идэвхгүй = was / were + 3-р хэлбэр: The bridge was built in 1998. (Гүүрийг 1998 онд барьсан.) The letters were delivered yesterday. (Захидлуудыг өчигдөр хүргэсэн.)\n\nҮгүйсгэл, асуулт: The film wasn't shown here. When was the newspaper founded? Were the results announced?",
        ),
      ),
      text(
        bi("Using “by”", "“by”-г хэрэглэх нь"),
        bi(
          "Add by + person only when it is important or surprising: The novel was written by a young Mongolian author. We leave it out when we don't know who did it, or it is obvious: My phone was stolen (we don't know who). News stories use the passive a lot: Two people were injured. The road was closed.",
          "Хэн хийсэн нь чухал эсвэл гэнэтийн үед л by + хүн нэмнэ: The novel was written by a young Mongolian author. (Роман залуу монгол зохиолчийн бичсэн.) Хэн болохыг мэдэхгүй эсвэл ойлгомжтой бол орхино: My phone was stolen. Мэдээнд идэвхгүй хэв их хэрэглэгддэг: Two people were injured. (Хоёр хүн шархадсан.) The road was closed. (Замыг хаасан.)",
        ),
      ),
      note(bi("Irregular participles: steal → stolen, write → written, take → taken, break → broken, build → built.", "Дүрмийн бус 3-р хэлбэр: steal → stolen, write → written, take → taken, break → broken, build → built.")),
    ],
    vocabulary: [
      w("steal (stole, stolen)", "стийл (стоул, стоулэн)", "to take something that is not yours", "хулгайлах"),
      w("injure", "инжэр", "to hurt someone physically", "гэмтээх, шархдуулах"),
      w("found (founded)", "фаунд (фаундид)", "to start an organisation", "үндэслэх"),
      w("announce", "энаунс", "to say something officially", "зарлах"),
      w("deliver", "диливэр", "to bring to a place", "хүргэх"),
      w("discover", "дискавэр", "to find for the first time", "нээх"),
      w("invent", "инвэнт", "to make something new", "зохион бүтээх"),
      w("damage", "дэмэж", "to harm or break", "эвдэх, гэмтээх"),
    ],
    examples: [
      ex("The telephone was invented in 1876.", "зэ тэлэфоун воз инвэнтид ин эйтийн сэвэнти сикс", "Утсыг 1876 онд зохион бүтээсэн."),
      ex("Several houses were damaged by the storm.", "сэвэрэл хаусиз вөр дэмэжд бай зэ сторм", "Шуурганд хэд хэдэн байшин эвдэрсэн."),
      ex("The winner wasn't announced until midnight.", "зэ уиниэр уозэнт энаунст антил мидлайт", "Ялагчийг шөнө дунд болтол зарлаагүй."),
      ex("When was this photo taken?", "уэн воз зис фоутоу тэйкэн?", "Энэ зургийг хэзээ авсан бэ?"),
    ],
    quiz: quiz([
      q("q1", bi("The museum ___ in 1924.", "The museum ___ in 1924."), [bi("opened", "opened"), bi("was opened", "was opened"), bi("is opened", "is opened")], 1),
      q("q2", bi("Three men ___ after the accident.", "Three men ___ after the accident."), [bi("were arrested", "were arrested"), bi("was arrested", "was arrested"), bi("arrested", "arrested")], 0),
      q("q3", bi("Choose the correct passive of “Someone broke the window.”", "“Someone broke the window.”-ийн зөв идэвхгүй хэлбэрийг сонго."), [bi("The window was broke.", "The window was broke."), bi("The window broken.", "The window broken."), bi("The window was broken.", "The window was broken.")], 2),
      q("q4", bi("We use “by + person” when…", "“by + хүн”-ийг … үед хэрэглэнэ."), [bi("we don't know who did it", "хэн хийснийг мэдэхгүй"), bi("who did it is important", "хэн хийсэн нь чухал"), bi("we always write it", "үргэлж бичих ёстой")], 1),
    ]),
  },
);

const reportedStatements = lesson(
  "reported-statements",
  bi("Reported speech: what people said", "Шууд бус яриа: хүмүүс юу гэж хэлсэн"),
  bi("Tell someone else what a person said, moving the verb one step back.", "Хүний хэлсэн зүйлийг бусдад дамжуулж, үйл үгийг нэг цаг ухраах."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Backshift: one step into the past", "Цагийг нэг шат ухраах"),
        bi(
          "When we report what somebody said, the verb usually moves one step back: present simple → past simple (“I like it” → She said she liked it); present continuous → past continuous (“I'm working” → He said he was working); present perfect → past perfect; will → would; can → could.\n\nPronouns and time words change too: “I'll call you tomorrow” → She said she would call me the next day.",
          "Хүний хэлснийг дамжуулахад үйл үг ихэвчлэн нэг шат ухарна: present simple → past simple (“I like it” → She said she liked it. Тэр надад таалагдсан гэж хэлсэн); present continuous → past continuous (“I'm working” → He said he was working); present perfect → past perfect; will → would; can → could.\n\nТөлөөний үг, цагийн үг ч өөрчлөгдөнө: “I'll call you tomorrow” → She said she would call me the next day. (Тэр маргааш над руу залгана гэж хэлсэн.)",
        ),
      ),
      text(
        bi("say and tell", "say ба tell"),
        bi(
          "say is not followed by a person: He said (that) he was tired. tell needs a person: He told me (that) he was tired. The word that is optional.\n\nIf the statement is still true, you can keep the present: She said she lives in Erdenet.",
          "say-ийн дараа хүн орохгүй: He said (that) he was tired. tell-ийн дараа хүн заавал орно: He told me (that) he was tired. that гэдэг үг заавал биш.\n\nХэлсэн зүйл одоо ч үнэн хэвээр бол одоо цагаар үлдээж болно: She said she lives in Erdenet.",
        ),
      ),
    ],
    vocabulary: [
      w("say (said)", "сэй (сэд)", "to speak words", "хэлэх"),
      w("tell (told)", "тэл (тоулд)", "to give information to someone", "хэлж өгөх"),
      w("explain", "икспэйн", "to make something clear", "тайлбарлах"),
      w("mention", "мэншэн", "to say something briefly", "дурдах"),
      w("admit", "эдмит", "to say that something is true, usually bad", "хүлээн зөвшөөрөх"),
      w("promise", "промис", "to say you will definitely do something", "амлах"),
      w("the next day", "зэ нэкст дэй", "the day after (in reported speech)", "маргааш нь"),
      w("the day before", "зэ дэй бифор", "the day earlier (in reported speech)", "өмнөх өдөр"),
    ],
    examples: [
      ex("She said she was waiting outside.", "ши сэд ши воз уэйтинг аутсайд", "Тэр гадаа хүлээж байна гэж хэлсэн."),
      ex("He told me he had lost his keys.", "хи тоулд ми хи хэд лост хиз кийз", "Тэр түлхүүрээ гээсэн гэж надад хэлсэн."),
      ex("They said they would come on Sunday.", "зэй сэд зэй вүд кам он сандэй", "Тэд Ням гарагт ирнэ гэж хэлсэн."),
      ex("My manager said I could leave early.", "май мэнижэр сэд ай күд лийв өрли", "Менежер маань эрт явж болно гэж хэлсэн."),
    ],
    quiz: quiz([
      q("q1", bi("“I'm tired.” → She said she ___ tired.", "“I'm tired.” → She said she ___ tired."), [bi("is", "is"), bi("was", "was"), bi("has been", "has been")], 1),
      q("q2", bi("He ___ me that he was late.", "He ___ me that he was late."), [bi("said", "said"), bi("told", "told"), bi("says", "says")], 1, bi("tell needs a person after it: told me.", "tell-ийн дараа хүн орно: told me.")),
      q("q3", bi("“We will help you.” → They said they ___ help me.", "“We will help you.” → They said they ___ help me."), [bi("would", "would"), bi("will", "will"), bi("did", "did")], 0),
      q("q4", bi("“I have finished.” → He said he ___ finished.", "“I have finished.” → He said he ___ finished."), [bi("has", "has"), bi("finished", "finished"), bi("had", "had")], 2),
    ]),
  },
);

const reportedQuestions = lesson(
  "reported-questions-and-orders",
  bi("Reported questions, requests and orders", "Шууд бус асуулт, хүсэлт, тушаал"),
  bi("Report questions without question word order, and use ask / tell + to.", "Асуултыг асуултын дарааллаар биш дамжуулах; ask / tell + to хэрэглэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Reported questions", "Шууд бус асуулт"),
        bi(
          "In a reported question the word order is like a statement: no do / does / did and no question mark. “Where do you live?” → She asked me where I lived. For yes/no questions use if or whether: “Are you ready?” → He asked if I was ready.\n\nWrong: She asked where did I live. Right: She asked where I lived.",
          "Шууд бус асуултад үгийн дараалал өгүүлбэр шиг байна: do / does / did байхгүй, асуултын тэмдэггүй. “Where do you live?” → She asked me where I lived. (Тэр надаас хаана амьдардгийг асуусан.) Тийм/үгүй асуултад if эсвэл whether хэрэглэнэ: “Are you ready?” → He asked if I was ready. (Тэр намайг бэлэн үү гэж асуусан.)\n\nБуруу: She asked where did I live. Зөв: She asked where I lived.",
        ),
      ),
      text(
        bi("Requests and orders: ask / tell + person + to", "Хүсэлт, тушаал: ask / tell + хүн + to"),
        bi(
          "“Please close the door.” → She asked me to close the door. “Don't be late!” → He told us not to be late. “Sit down.” → The teacher told him to sit down.\n\nask = polite request; tell = order or instruction. The negative is not to + verb.",
          "“Please close the door.” → She asked me to close the door. (Тэр намайг хаалгыг хаа гэж хүссэн.) “Don't be late!” → He told us not to be late. (Тэр биднийг хоцрохгүй байхыг тушаасан.) “Sit down.” → The teacher told him to sit down.\n\nask = эелдэг хүсэлт; tell = тушаал, зааварчилгаа. Үгүйсгэл нь not to + үйл үг.",
        ),
      ),
    ],
    vocabulary: [
      w("ask", "аск", "to put a question or make a request", "асуух, хүсэх"),
      w("wonder", "уандэр", "to want to know", "сонирхох, гайхан бодох"),
      w("whether", "уэзэр", "if (in reported questions)", "эсэхийг"),
      w("order", "ордэр", "to tell someone to do something", "тушаах"),
      w("warn", "уорн", "to tell someone about danger", "сануулах"),
      w("advise", "эдвайз", "to say what someone should do", "зөвлөх"),
      w("remind", "римайнд", "to help someone remember", "сануулах, эргэн дурсах"),
      w("interview", "интэрвью", "a formal conversation with questions", "ярилцлага"),
    ],
    examples: [
      ex("The officer asked me where I was going.", "зи офисэр аскт ми уэр ай воз гоуинг", "Офицер намайг хаашаа явж байгааг асуусан."),
      ex("She asked if I had a ticket.", "ши аскт иф ай хэд э тикит", "Тэр надад билет байгаа эсэхийг асуусан."),
      ex("The doctor told me not to eat late at night.", "зэ доктэр тоулд ми нот ту ийт лэйт эт найт", "Эмч шөнө орой хоол идэхгүй байхыг надад хэлсэн."),
      ex("He asked me to help him with the bags.", "хи аскт ми ту хэлп хим уиз зэ бэгз", "Тэр надаас цүнхээ зөөлцөхийг хүссэн."),
    ],
    quiz: quiz([
      q("q1", bi("“What time does it start?” → He asked me ___.", "“What time does it start?” → He asked me ___."), [bi("what time did it start", "what time did it start"), bi("what time it started", "what time it started"), bi("what time does it start", "what time does it start")], 1),
      q("q2", bi("“Do you like tea?” → She asked me ___ I liked tea.", "“Do you like tea?” → She asked me ___ I liked tea."), [bi("that", "that"), bi("what", "what"), bi("if", "if")], 2),
      q("q3", bi("“Don't touch it!” → He told me ___ it.", "“Don't touch it!” → He told me ___ it."), [bi("not to touch", "not to touch"), bi("don't touch", "don't touch"), bi("to not touching", "to not touching")], 0),
      q("q4", bi("Which sentence is correct?", "Аль өгүүлбэр зөв бэ?"), [bi("She asked where did I work.", "She asked where did I work."), bi("She asked me where I worked.", "She asked me where I worked."), bi("She asked me where do I work.", "She asked me where do I work.")], 1),
    ]),
  },
);

const readingNews = lesson(
  "reading-a-news-story",
  bi("Reading: A news story", "Унших: Нэг мэдээ"),
  bi("Read a short news report and notice the passive, reported speech and past tenses.", "Богино мэдээ уншиж, идэвхгүй хэв, шууд бус яриа, өнгөрсөн цагийг ажиглах."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Flood warning in the valley", "Хөндийд үерийн сэрэмжлүүлэг"),
        bi(
          "Heavy rain fell in the north of the country on Tuesday night. The river rose quickly, and a small bridge was destroyed. About forty families were moved to a school in the nearby town.\n\nA local official said that the rescue teams had worked all night. “Nobody was injured,” he told reporters, “but we are asking people not to cross the river.” He added that the weather would improve by Thursday.\n\nWhile the families were waiting at the school, volunteers brought blankets and hot tea. One woman said she had never seen the river so high.",
          "Мягмар гарагийн шөнө тус улсын хойд хэсэгт аадар бороо орсон. Гол хурдан үерлэж, жижиг гүүр нурсан. Дөчин орчим айлыг ойролцоох хотын сургууль руу нүүлгэсэн.\n\nОрон нутгийн албан тушаалтан аврах багууд шөнөжин ажилласан гэж хэлэв. “Хэн ч гэмтээгүй,” гэж тэрээр сэтгүүлчдэд хэлээд, “гэхдээ хүмүүсийг голыг гаталж болохгүй гэж хүсч байна” гэв. Тэрээр Пүрэв гаригт цаг агаар сайжирна гэж нэмж хэлэв.\n\nАйлууд сургууль дээр хүлээж байхад сайн дурынхан хөнжил, халуун цай авчирсан. Нэг эмэгтэй гол ийм өндөр болж байгааг урьд нь хэзээ ч хараагүй гэж хэлсэн.",
        ),
      ),
      note(bi("Notice: “was destroyed”, “were moved” (passive); “said that the rescue teams had worked” (reported speech); “While the families were waiting” (past continuous).", "Анхаар: “was destroyed”, “were moved” (идэвхгүй хэв); “said that the rescue teams had worked” (шууд бус яриа); “While the families were waiting” (past continuous).")),
    ],
    vocabulary: [
      w("flood", "флад", "too much water covering land", "үер"),
      w("rescue", "рэскью", "saving people from danger", "аврах ажиллагаа"),
      w("official", "офишэл", "a person with a position in an organisation", "албан тушаалтан"),
      w("destroy", "дистрой", "to damage completely", "сүйтгэх, нураах"),
      w("nearby", "ниэрбай", "close", "ойролцоох"),
      w("volunteer", "волантиэр", "a person who helps without payment", "сайн дурын хүн"),
      w("improve", "импрүв", "to get better", "сайжрах"),
      w("blanket", "бланкит", "a warm cover", "хөнжил"),
    ],
    examples: [
      ex("A small bridge was destroyed by the flood.", "э смол бридж воз дистройд бай зэ флад", "Жижиг гүүрийг үер нураасан."),
      ex("The official said nobody had been injured.", "зи офишэл сэд ноубади хэд бийн инжэрд", "Албан тушаалтан хэн ч гэмтээгүй гэж хэлсэн."),
      ex("People were asked not to cross the river.", "пийпл вөр аскт нот ту крос зэ ривэр", "Хүмүүсээс голыг гаталж болохгүй гэж хүссэн."),
      ex("The weather will improve by Thursday.", "зэ уэзэр уил импрүв бай сөрсдэй", "Пүрэв гаригт цаг агаар сайжирна."),
    ],
    quiz: quiz([
      q("q1", bi("What happened to the small bridge?", "Жижиг гүүрэнд юу болсон бэ?"), [bi("It was destroyed.", "Нурсан."), bi("It was repaired.", "Засварласан."), bi("It was closed for a day.", "Нэг өдөр хаасан.")], 0),
      q("q2", bi("Where were the families taken?", "Айлуудыг хаашаа нүүлгэсэн бэ?"), [bi("To a hotel", "Зочид буудал руу"), bi("To a school", "Сургууль руу"), bi("To a hospital", "Эмнэлэг рүү")], 1),
      q("q3", bi("What did the official say about injuries?", "Албан тушаалтан гэмтлийн талаар юу хэлсэн бэ?"), [bi("Many people were hurt.", "Олон хүн гэмтсэн."), bi("Two people were hurt.", "Хоёр хүн гэмтсэн."), bi("Nobody was hurt.", "Хэн ч гэмтээгүй.")], 2),
      q("q4", bi("“He told reporters…” is an example of…", "“He told reporters…” нь … жишээ."), [bi("reported speech", "шууд бус яриа"), bi("the first conditional", "нэгдүгээр нөхцөл"), bi("used to", "used to")], 0),
    ]),
  },
);

/* ───────────── Module 7: Technology ───────────── */

const techVocab = lesson(
  "technology-vocabulary",
  bi("Technology in everyday life", "Өдөр тутмын технологи"),
  bi("Talk about devices, apps, the internet and common problems.", "Төхөөрөмж, апп, интернэт, түгээмэл асуудлын тухай ярих."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Devices and what we do with them", "Төхөөрөмж ба тэдгээрээр хийх зүйл"),
        bi(
          "We use devices such as smartphones, laptops, tablets and smartwatches. We download apps, send messages, stream films, back up our photos and log in to accounts with a password.\n\nWe use these verbs with prepositions: log in / log out, turn on / turn off, plug in, charge your phone, connect to Wi-Fi, scroll through a feed.",
          "Бид ухаалаг утас, зөөврийн компьютер, таблет, ухаалаг цаг зэрэг төхөөрөмж хэрэглэнэ. Апп татаж авч (download), мессеж илгээж, кино онлайнаар үзэж (stream), зургаа нөөцөлж (back up), нууц үгээр акаунтдаа нэвтэрнэ (log in).\n\nПредлогтой үйл үг: log in / log out (нэвтрэх / гарах), turn on / turn off (асаах / унтраах), plug in (залгах), charge your phone (утсаа цэнэглэх), connect to Wi-Fi (Wi-Fi-д холбогдох), scroll through a feed (мэдээний урсгалыг гүйлгэх).",
        ),
      ),
      text(
        bi("When technology goes wrong", "Технологи эвдрэх үед"),
        bi(
          "Common problems: The battery is flat (dead). The screen froze. The app keeps crashing. I can't get a signal. My laptop is running slowly. A typical solution is: Have you tried turning it off and on again? Always keep a backup and update your software.",
          "Түгээмэл асуудал: The battery is flat (dead). (Батарей дууссан.) The screen froze. (Дэлгэц гацсан.) The app keeps crashing. (Апп байнга гацаж хаагдаад байна.) I can't get a signal. (Сүлжээ барихгүй байна.) My laptop is running slowly. (Компьютер удаан ажиллаж байна.) Ердийн шийдэл: Have you tried turning it off and on again? (Унтрааж дахин асааж үзсэн үү?) Нөөц хуулбараа үргэлж хадгалж, программаа шинэчил.",
        ),
      ),
    ],
    vocabulary: [
      w("download", "даунлоуд", "to copy a file or app to your device", "татаж авах"),
      w("log in", "лог ин", "to enter an account with a password", "нэвтрэх"),
      w("battery", "бэтэри", "the part that stores power", "батарей"),
      w("screen", "скрийн", "the display of a device", "дэлгэц"),
      w("crash", "крэш", "to stop working suddenly", "гацаж хаагдах"),
      w("update", "апдэйт", "to install the newest version", "шинэчлэх"),
      w("back up", "бэк ап", "to make a safe copy of files", "нөөцлөх"),
      w("signal", "сигнэл", "radio connection for phone or internet", "сүлжээ, дохио"),
      w("password", "пасуөрд", "a secret word to enter an account", "нууц үг"),
    ],
    examples: [
      ex("My phone died, so I couldn't call you.", "май фоун дайд, соу ай күднт кол ю", "Утас маань цэнэггүй болсон тул би чамд залгаж чадсангүй."),
      ex("The app keeps crashing after the update.", "зи эп кийпс крэшинг афтэр зи апдэйт", "Шинэчилсний дараа апп байнга гацаад байна."),
      ex("Don't forget to back up your photos.", "доунт фэргэт ту бэк ап ёр фоутоус", "Зургаа нөөцлөхөө март."),
      ex("I can't log in because I forgot my password.", "ай кант лог ин бикоз ай фэргот май пасуөрд", "Нууц үгээ мартсан болохоор би нэвтэрч чадахгүй байна."),
    ],
    quiz: quiz([
      q("q1", bi("“The battery is flat” means…", "“The battery is flat” гэдэг нь…"), [bi("it has no power left", "цэнэг үлдээгүй"), bi("it is brand new", "шинэхэн"), bi("it is too hot", "хэт халсан")], 0),
      q("q2", bi("To make a safe copy of your files you…", "Файлынхаа нөөц хуулбарыг хийхийн тулд…"), [bi("log out", "log out"), bi("back up", "back up"), bi("plug in", "plug in")], 1),
      q("q3", bi("The app stops working suddenly. It…", "Апп гэнэт ажиллахаа больсон. Энэ нь…"), [bi("downloads", "downloads"), bi("charges", "charges"), bi("crashes", "crashes")], 2),
    ]),
  },
);

const definingRelative = lesson(
  "defining-relative-clauses",
  bi("Relative clauses: who, which, that, where", "Тодотгол өгүүлбэр: who, which, that, where"),
  bi("Say exactly which person or thing you mean.", "Ямар хүн, ямар зүйлийг хэлж байгаагаа тодорхой болгох."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Which one do you mean?", "Алийг нь хэлж байна вэ?"),
        bi(
          "A defining relative clause gives the information we need to know which person or thing. who = people: The man who lives next door is a doctor. which = things: The laptop which I bought is fast. that = people or things (common in speech): The app that I use is free. where = places: This is the café where we met.\n\nWe do not use commas with defining clauses.",
          "Defining relative clause нь аль хүн, аль зүйлийг хэлж буйг тодруулдаг. who = хүн: The man who lives next door is a doctor. (Хажуу айлын хүн эмч.) which = эд зүйл: The laptop which I bought is fast. (Миний авсан зөөврийн компьютер хурдан.) that = хүн эсвэл эд зүйл (ярианд түгээмэл): The app that I use is free. where = газар: This is the café where we met. (Энэ бол бидний уулзсан кафе.)\n\nЭнэ төрлийн өгүүлбэрт таслал хэрэглэхгүй.",
        ),
      ),
      text(
        bi("Leaving out the pronoun", "Төлөөний үгийг орхих"),
        bi(
          "When who / which / that is the object of the clause, you can leave it out: The laptop (which) I bought is fast. The woman (who) I met was kind. You cannot leave it out when it is the subject: The man who lives next door… (not “The man lives next door…”).\n\nIn Mongolian we put the description before the noun (миний авсан компьютер); in English it comes after: the laptop I bought.",
          "who / which / that нь тодотгол өгүүлбэрийн додоо (object) байвал орхиж болно: The laptop (which) I bought is fast. The woman (who) I met was kind. Эзэн (subject) байвал орхиж болохгүй: The man who lives next door… (“The man lives next door…” биш).\n\nМонгол хэлэнд тодотгол нэр үгийн өмнө ордог (миний авсан компьютер); англи хэлэнд дараа нь ордог: the laptop I bought.",
        ),
      ),
    ],
    vocabulary: [
      w("who", "ху", "relative pronoun for people", "хүнийг заасан холбоос үг"),
      w("which", "уич", "relative pronoun for things", "эд зүйлийг заасан холбоос үг"),
      w("that", "зэт", "relative pronoun for people or things", "хүн, зүйлийг заасан холбоос үг"),
      w("where", "уэр", "relative word for places", "газрыг заасан холбоос үг"),
      w("neighbour", "нэйбэр", "a person who lives near you", "хөрш"),
      w("designer", "дизайнэр", "a person who plans how things look", "дизайнер"),
      w("device", "дивайс", "a machine or tool", "төхөөрөмж"),
      w("engineer", "энжиниэр", "a person who designs or builds machines", "инженер"),
    ],
    examples: [
      ex("The woman who fixed my laptop was very helpful.", "зэ уумэн ху фикст май лэптоп воз вэри хэлпфул", "Миний компьютерийг зассан эмэгтэй их тусч байсан."),
      ex("This is the phone that I told you about.", "зис из зэ фоун зэт ай тоулд ю эбаут", "Энэ бол миний чамд ярьсан утас."),
      ex("That's the shop where I bought my headphones.", "зэтс зэ шоп уэр ай боут май хэдфоунз", "Тэр бол миний чихэвчээ авсан дэлгүүр."),
      ex("The app (that) she recommended is great.", "зи эп (зэт) ши рэкомэндид из грэйт", "Түүний санал болгосон апп маш сайн."),
    ],
    quiz: quiz([
      q("q1", bi("The engineer ___ designed the bridge is famous.", "The engineer ___ designed the bridge is famous."), [bi("which", "which"), bi("where", "where"), bi("who", "who")], 2),
      q("q2", bi("This is the hotel ___ we stayed last year.", "This is the hotel ___ we stayed last year."), [bi("where", "where"), bi("who", "who"), bi("what", "what")], 0),
      q("q3", bi("In which sentence can you leave out the pronoun?", "Аль өгүүлбэрт төлөөний үгийг орхиж болох вэ?"), [bi("The girl who called me is my cousin.", "The girl who called me is my cousin."), bi("The film that I watched was boring.", "The film that I watched was boring."), bi("The man who lives here is a pilot.", "The man who lives here is a pilot.")], 1, bi("“I” is the subject of the clause, so “that” is the object and can be left out.", "Тодотголд “I” нь эзэн тул “that” нь додоо болж орхиж болно.")),
      q("q4", bi("The tablet ___ I use at school is old.", "The tablet ___ I use at school is old."), [bi("who", "who"), bi("which", "which"), bi("whose", "whose")], 1),
    ]),
  },
);

const nonDefining = lesson(
  "non-defining-relative-clauses",
  bi("Extra information: commas and whose", "Нэмэлт мэдээлэл: таслал ба whose"),
  bi("Add extra details with commas, and use whose for possession.", "Таслалтай нэмэлт мэдээлэл өгөх, whose-аар хамаарлыг илэрхийлэх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Non-defining clauses", "Non-defining өгүүлбэр"),
        bi(
          "A non-defining relative clause adds extra information that is not needed to identify the noun. It is separated by commas: My brother, who works in IT, lives in Seoul. Steppeum, which is a language-learning site, has courses in eight languages.\n\nIn these clauses we cannot use that, and we cannot leave out who / which.",
          "Non-defining өгүүлбэр нь нэр үгийг тодруулахад шаардлагагүй нэмэлт мэдээлэл өгнө. Таслалаар тусгаарлана: My brother, who works in IT, lives in Seoul. (Миний ах, IT-д ажилладаг, Сөүлд амьдардаг.) Steppeum, which is a language-learning site, has courses in eight languages.\n\nЭнд that хэрэглэж болохгүй, who / which-ийг орхиж болохгүй.",
        ),
      ),
      text(
        bi("whose = belonging to", "whose = эзэмшил"),
        bi(
          "whose shows that something belongs to a person: She is the teacher whose class I enjoy most. I know a man whose phone was stolen on the train. whose is followed by a noun, and it is the same word for people and things: a company whose products are cheap.",
          "whose нь хэн нэгэнд юу нэг хамаарахыг заана: She is the teacher whose class I enjoy most. (Тэр бол миний хичээлд хамгийн их дуртай багш.) I know a man whose phone was stolen on the train. whose-ийн дараа нэр үг орно: a company whose products are cheap.",
        ),
      ),
      note(bi("Commas make the difference: “My sister who lives in Japan” suggests I have more than one sister; “My sister, who lives in Japan” means I have one.", "Таслал утгыг өөрчилнө: “My sister who lives in Japan” = олон эгчийн нэг; “My sister, who lives in Japan” = нэг л эгчтэй.")),
    ],
    vocabulary: [
      w("whose", "хүз", "belonging to which person", "хэний, … нь"),
      w("founder", "фаундэр", "a person who starts a company", "үүсгэн байгуулагч"),
      w("capital", "кэпитэл", "the main city of a country", "нийслэл"),
      w("population", "попьюлэйшэн", "the number of people living in a place", "хүн ам"),
      w("website", "уэбсайт", "a place on the internet", "вэбсайт"),
      w("invention", "инвэншэн", "something newly made", "зохион бүтээлт"),
      w("popular", "попьюлэр", "liked by many people", "алдартай"),
      w("colleague", "колиг", "a person you work with", "хамтран ажиллагч"),
    ],
    examples: [
      ex("Ulaanbaatar, which is the capital, is very cold in winter.", "уланбатар, уич из зэ кэпитэл, из вэри коулд ин уинтэр", "Нийслэл Улаанбаатар өвөл маш хүйтэн."),
      ex("My colleague, who speaks Korean, will help us.", "май колиг, ху спийкс кориэн, уил хэлп ас", "Солонгос хэлтэй хамтран ажиллагч маань биднд тусална."),
      ex("I met a girl whose father is an engineer.", "ай мэт э гөрл хүз фазэр из эн энжиниэр", "Би аав нь инженер охинтой танилцсан."),
      ex("The company, whose founder is Mongolian, is growing fast.", "зэ кампани, хүз фаундэр из монгоулиэн, из гроуинг фаст", "Үүсгэн байгуулагч нь монгол хүн болох тэр компани хурдан өсөж байна."),
    ],
    quiz: quiz([
      q("q1", bi("My uncle, ___ lives in Germany, is a chef.", "My uncle, ___ lives in Germany, is a chef."), [bi("that", "that"), bi("who", "who"), bi("whose", "whose")], 1),
      q("q2", bi("She's the singer ___ song won the prize.", "She's the singer ___ song won the prize."), [bi("whose", "whose"), bi("who", "who"), bi("which", "which")], 0),
      q("q3", bi("In a non-defining clause you…", "Non-defining өгүүлбэрт…"), [bi("use commas", "таслал хэрэглэнэ"), bi("must use that", "заавал that хэрэглэнэ"), bi("never use who", "who хэрэглэдэггүй")], 0),
    ]),
  },
);

const deduction = lesson(
  "modals-of-deduction",
  bi("Might, must, can't: guessing", "Might, must, can't: таамаглал"),
  bi("Say how sure you are about something, using modal verbs.", "Модал үйл үгээр ямар итгэлтэй байгаагаа илэрхийлэх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("How sure are you?", "Хэр итгэлтэй байна вэ?"),
        bi(
          "We use modal verbs to make guesses about the present. must = almost sure it is true: She's not answering. She must be asleep. might / may / could = possible, not sure: He might be at work. They could be stuck in traffic. can't = almost sure it is NOT true: That can't be Bat's car; he doesn't have one.\n\nWe do not use mustn't for this meaning. Use can't.",
          "Одоогийн байдлын талаар таамаглахдаа модал үйл үг хэрэглэнэ. must = бараг мэдэж байна, үнэн: She's not answering. She must be asleep. (Тэр хариулахгүй байна. Унтаж байгаа байх.) might / may / could = боломжтой, мэдэхгүй: He might be at work. (Тэр ажил дээрээ байж магадгүй.) They could be stuck in traffic. can't = бараг үнэн биш гэж мэдэж байна: That can't be Bat's car; he doesn't have one. (Энэ Батын машин байж болохгүй, түүнд машин байхгүй.)\n\nЭнэ утгаар mustn't хэрэглэхгүй. can't хэрэглэ.",
        ),
      ),
      text(
        bi("Guesses about the past", "Өнгөрсөнийг таамаглах"),
        bi(
          "For the past use modal + have + past participle: He must have forgotten. She might have missed the bus. They can't have left already. A good structure for reasons: The lights are off, so they must have gone to bed.",
          "Өнгөрсөнд модал + have + 3-р хэлбэр: He must have forgotten. (Тэр мартсан байх.) She might have missed the bus. (Тэр автобусаа алдсан байж магадгүй.) They can't have left already. (Тэд аль хэдийн явчихсан байж болохгүй.) Шалтгаан таамаглах хэлбэр: The lights are off, so they must have gone to bed.",
        ),
      ),
    ],
    vocabulary: [
      w("must be", "маст би", "I'm almost sure it is", "байгаа байх"),
      w("might be", "майт би", "perhaps it is", "байж магадгүй"),
      w("can't be", "кант би", "I'm almost sure it isn't", "байж болохгүй"),
      w("probably", "пробэбли", "most likely", "магадгүй, байх аа"),
      w("definitely", "дэфинитли", "without doubt", "гарцаагүй"),
      w("perhaps", "пэрхэпс", "maybe", "магадгүй"),
      w("obviously", "обвиэсли", "clearly", "ойлгомжтой"),
      w("stuck", "стак", "unable to move", "гацсан"),
    ],
    examples: [
      ex("You've been working all day. You must be tired.", "юв бийн уөркинг ол дэй. ю маст би тайэрд", "Чи өдөржин ажиллалаа. Ядарсан байх даа."),
      ex("I'm not sure where she is. She might be in the library.", "айм нот шуэ уэр ши из. ши майт би ин зэ лайбрэри", "Тэр хаана байгааг мэдэхгүй. Номын санд байж магадгүй."),
      ex("That can't be true!", "зэт кант би тру!", "Энэ үнэн байж болохгүй!"),
      ex("He didn't reply. He must have lost his phone.", "хи диднт риплай. хи маст хэв лост хиз фоун", "Тэр хариулсангүй. Утсаа гээсэн байх."),
    ],
    quiz: quiz([
      q("q1", bi("He's wearing a big coat. It ___ be cold outside.", "He's wearing a big coat. It ___ be cold outside."), [bi("can't", "can't"), bi("mustn't", "mustn't"), bi("must", "must")], 2),
      q("q2", bi("“I'm not sure, but maybe she is at home.” →", "“I'm not sure, but maybe she is at home.” →"), [bi("She must be at home.", "She must be at home."), bi("She might be at home.", "She might be at home."), bi("She can't be at home.", "She can't be at home.")], 1),
      q("q3", bi("He is 12. He ___ be a doctor.", "He is 12. He ___ be a doctor."), [bi("can't", "can't"), bi("must", "must"), bi("might to", "might to")], 0),
      q("q4", bi("She isn't here. She ___ the bus. (I think it's possible.)", "She isn't here. She ___ the bus. (I think it's possible.)"), [bi("must miss", "must miss"), bi("might have missed", "might have missed"), bi("can't missed", "can't missed")], 1),
    ]),
  },
);

const techConversation = lesson(
  "conversation-tech-support",
  bi("Conversation: Calling tech support", "Харилцан яриа: Техникийн тусламж руу залгах"),
  bi("Describe a problem, follow instructions and check what you have done.", "Асуудлаа тайлбарлах, заавар дагах, юу хийснээ шалгах."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Agent: Hello, Tech Help. How can I help you?\nSaruul: Hi. My laptop, which I bought last month, keeps freezing.\nAgent: I'm sorry to hear that. When did the problem start?\nSaruul: It started after an update. I was working on a report when the screen froze.\nAgent: That must be annoying. Have you tried restarting it?\nSaruul: Yes, I've restarted it three times, but it hasn't helped.\nAgent: OK. The problem might be caused by the new update. Could you open Settings and tell me which version you have?\nSaruul: Just a moment... It says version 12.\nAgent: I see. I'll send you a link to the file that fixes it. Please back up your documents first.\nSaruul: Thank you. I'll do that right now.",
          "Оператор: Сайн байна уу, Tech Help байна. Танд юугаар туслах вэ?\nСарюул: Сайн байна уу. Миний өнгөрсөн сард авсан зөөврийн компьютер байнга гацаад байна.\nОператор: Харамсалтай байна. Асуудал хэзээ эхэлсэн бэ?\nСарюул: Шинэчлэлтийн дараа эхэлсэн. Би тайлан дээр ажиллаж байтал дэлгэц гацсан.\nОператор: Бухимдмаар юм. Дахин асааж үзсэн үү?\nСарюул: Тийм ээ, гурван удаа дахин асаасан ч тус болсонгүй.\nОператор: За. Шинэ шинэчлэлтээс болсон байж магадгүй. Settings нээгээд ямар хувилбартай гэдгийг хэлж өгч чадах уу?\nСарюул: Түр хүлээгээрэй... 12-р хувилбар гэж байна.\nОператор: Ойлголоо. Үүнийг засдаг файлын холбоосыг илгээе. Эхлээд баримт бичгүүдээ нөөцлөөрэй.\nСарюул: Баярлалаа. Яг одоо хийнэ.",
        ),
      ),
      note(bi("Useful: It keeps + -ing (it happens again and again). I've tried… but it hasn't helped. Could you tell me…? (polite request)", "Хэрэгтэй: It keeps + -ing (дахин дахин болоод байна). I've tried… but it hasn't helped. Could you tell me…? (эелдэг хүсэлт)")),
    ],
    vocabulary: [
      w("freeze (froze)", "фриз (фроуз)", "to stop responding", "гацах"),
      w("restart", "рисстарт", "to turn off and on again", "дахин асаах"),
      w("settings", "сэтингз", "options to control a device", "тохиргоо"),
      w("version", "вөршэн", "a particular form of software", "хувилбар"),
      w("fix", "фикс", "to repair", "засах"),
      w("annoying", "эноиинг", "making you a little angry", "бухимдуулам"),
      w("link", "линк", "a web address you can click", "холбоос"),
      w("help desk", "хэлп дэск", "a service that helps with problems", "тусламжийн төв"),
    ],
    examples: [
      ex("My laptop keeps freezing.", "май лэптоп кийпс фризинг", "Миний компьютер байнга гацаад байна."),
      ex("I've restarted it, but it hasn't helped.", "айв рисстартид ит, бат ит хэзнт хэлпт", "Дахин асаасан ч тус болсонгүй."),
      ex("Could you tell me which version you have?", "күд ю тэл ми уич вөршэн ю хэв?", "Танд ямар хувилбар байгааг хэлж өгөх үү?"),
      ex("The problem might be caused by the update.", "зэ проблэм майт би козд бай зи апдэйт", "Шинэчлэлтээс болсон байж магадгүй."),
    ],
    quiz: quiz([
      q("q1", bi("When did Saruul's problem start?", "Сарюулын асуудал хэзээ эхэлсэн бэ?"), [bi("Before she bought the laptop", "Компьютер авахаас өмнө"), bi("After an update", "Шинэчлэлтийн дараа"), bi("Last year", "Өнгөрсөн жил")], 1),
      q("q2", bi("How many times did she restart the laptop?", "Тэр компьютерээ хэд дахин асаасан бэ?"), [bi("Once", "Нэг удаа"), bi("Twice", "Хоёр удаа"), bi("Three times", "Гурван удаа")], 2),
      q("q3", bi("What does the agent advise her to do first?", "Оператор түүнд эхлээд юу хийхийг зөвлөсөн бэ?"), [bi("Back up her documents", "Баримт бичгээ нөөцлөх"), bi("Buy a new laptop", "Шинэ компьютер авах"), bi("Delete the update", "Шинэчлэлтийг устгах")], 0),
    ]),
  },
);

/* ───────────── Module 8: Education and learning ───────────── */

const eduVocab = lesson(
  "education-vocabulary",
  bi("School, university and studying", "Сургууль, их сургууль, суралцах"),
  bi("Talk about education systems, subjects, exams and study habits.", "Боловсролын тогтолцоо, хичээл, шалгалт, суралцах зуршлын тухай ярих."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Stages of education", "Боловсролын түвшин"),
        bi(
          "Children go to primary school, then secondary school. After that, some students go to university to get a degree (a bachelor's, then maybe a master's). Others do vocational training to learn a practical job.\n\nSay: I'm studying engineering. I graduated in 2022. She's doing a master's in economics. Use take / sit an exam, pass / fail an exam, and revise for a test (British) or study for a test.",
          "Хүүхдүүд бага сургуульд, дараа нь дунд сургуульд сурна. Үүний дараа зарим нь их сургуульд орж degree (бакалавр, дараа нь магадгүй магистр) авна. Бусад нь vocational training (мэргэжлийн сургалт)-д хамрагдаж практик мэргэжил эзэмшинэ.\n\nХэлэх хэлбэр: I'm studying engineering. (Би инженерчлэл судалж байна.) I graduated in 2022. (Би 2022 онд төгссөн.) She's doing a master's in economics. (Тэр эдийн засгийн магистр хийж байна.) take / sit an exam (шалгалт өгөх), pass / fail an exam (шалгалтанд тэнцэх / унах), revise for a test / study for a test (шалгалтад бэлдэх).",
        ),
      ),
      text(
        bi("Study habits", "Суралцах зуршил"),
        bi(
          "Good students make a timetable, take notes in class, hand in homework on time and ask questions. Some people learn best by reading, others by listening or by practising. Deadlines and exams can cause stress, so take breaks.",
          "Сайн суралцагчид хуваарь гаргаж, хичээл дээр тэмдэглэл хөтөлж, гэрийн даалгавраа цагт нь өгч, асуулт асуудаг. Зарим хүн уншиж, зарим нь сонсож, бусад нь дадлага хийж илүү сайн сурдаг. Эцсийн хугацаа, шалгалт стресс үүсгэдэг тул амрах хэрэгтэй.",
        ),
      ),
    ],
    vocabulary: [
      w("degree", "дигри", "a university qualification", "эрдмийн зэрэг"),
      w("graduate", "грэджуэйт", "to finish university", "төгсөх"),
      w("subject", "сабжэкт", "an area of study", "хичээл, мэргэжлийн чиглэл"),
      w("exam", "игзэм", "a formal test", "шалгалт"),
      w("fail", "фэйл", "to not pass", "унах, тэнцэхгүй"),
      w("deadline", "дэдлайн", "the last time to finish something", "эцсийн хугацаа"),
      w("timetable", "тайм тэйбл", "a plan of lessons or activities", "хуваарь"),
      w("scholarship", "сколаршип", "money given to pay for study", "тэтгэлэг"),
      w("hand in", "хэнд ин", "to give work to a teacher", "өгөх, хүлээлгэн өгөх"),
    ],
    examples: [
      ex("She graduated from the National University last year.", "ши грэджуэйтид фром зэ нэшэнэл юнивөрсити ласт йиэр", "Тэр Үндэсний их сургуулийг өнгөрсөн жил төгссөн."),
      ex("I have to hand in my essay by Friday.", "ай хэв ту хэнд ин май эсэй бай фрайдэй", "Би эссээгээ Баасан гарагийн дотор өгөх ёстой."),
      ex("He got a scholarship to study in Korea.", "хи гот э сколаршип ту стади ин кориа", "Тэр Солонгост суралцах тэтгэлэг авсан."),
      ex("I'm revising for my English exam.", "айм ривайзинг фор май инглиш игзэм", "Би англи хэлний шалгалтдаа бэлдэж байна."),
    ],
    quiz: quiz([
      q("q1", bi("A university qualification is a…", "Их сургуулийн зэрэг бол…"), [bi("timetable", "timetable"), bi("degree", "degree"), bi("deadline", "deadline")], 1),
      q("q2", bi("“Hand in your homework” means…", "“Hand in your homework” гэдэг нь…"), [bi("give it to the teacher", "багшид өгөх"), bi("do it again", "дахин хийх"), bi("throw it away", "хаях")], 0),
      q("q3", bi("He didn't pass the test. He…", "Тэр шалгалтанд тэнцээгүй. Тэр…"), [bi("graduated", "graduated"), bi("failed", "failed"), bi("revised", "revised")], 1),
    ]),
  },
);

const studyPhrasals = lesson(
  "study-and-work-phrasal-verbs",
  bi("Phrasal verbs for study and work", "Суралцах, ажиллахад хэрэгтэй phrasal verb"),
  bi("Learn common phrasal verbs, and where to put the object.", "Түгээмэл phrasal verb, тэдгээрийн додоо хаана орохыг сурах."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("What is a phrasal verb?", "Phrasal verb гэж юу вэ?"),
        bi(
          "A phrasal verb is a verb + a small word (up, out, off, on, in, down). The meaning is often different from the verb alone: look up = search for information; give up = stop trying; find out = discover; carry on = continue; work out = solve or exercise; put off = delay; pick up = learn easily or collect.\n\nExamples: I looked up the word in a dictionary. Don't give up! I found out the results yesterday.",
          "Phrasal verb = үйл үг + жижиг үг (up, out, off, on, in, down). Утга нь ихэвчлэн үйл үгийн анхны утгаас өөр: look up = мэдээлэл хайх; give up = бууж өгөх; find out = олж мэдэх; carry on = үргэлжлүүлэх; work out = бодож гаргах, дасгал хийх; put off = хойшлуулах; pick up = амархан сурах, очиж авах.\n\nЖишээ: I looked up the word in a dictionary. (Би үгийг толиос хайсан.) Don't give up! (Бүү бууж өг!) I found out the results yesterday. (Би үр дүнг өчигдөр мэдсэн.)",
        ),
      ),
      text(
        bi("Where does the object go?", "Додоо хаана орох вэ?"),
        bi(
          "Most phrasal verbs are separable: you can say look up the word or look the word up. But when the object is a pronoun (it, them, him), it must go in the middle: look it up (not “look up it”). Some are inseparable: look after a child, get on with a colleague, run out of time.",
          "Ихэнх phrasal verb салдаг: look up the word, look the word up хоёулаа зөв. Гэхдээ додоо нь төлөөний үг (it, them, him) бол дунд нь орно: look it up (“look up it” биш). Зарим нь салдаггүй: look after a child (хүүхэд харах), get on with a colleague (хамтран ажиллагчтайгаа сайн таарах), run out of time (цаг дуусах).",
        ),
      ),
      note(bi("Learn phrasal verbs in whole sentences, not as single words.", "Phrasal verb-ийг ганц үгээр биш, бүтэн өгүүлбэрээр цээжил.")),
    ],
    vocabulary: [
      w("look up", "лүк ап", "to search for information", "хайх (толь, интернэт)"),
      w("give up", "гив ап", "to stop trying", "бууж өгөх"),
      w("find out", "файнд аут", "to discover a fact", "олж мэдэх"),
      w("carry on", "кэри он", "to continue", "үргэлжлүүлэх"),
      w("work out", "уөрк аут", "to solve; to do exercise", "бодож гаргах; дасгал хийх"),
      w("put off", "пүт оф", "to delay", "хойшлуулах"),
      w("pick up", "пик ап", "to learn without effort; to collect", "амархан сурах; очиж авах"),
      w("fill in", "фил ин", "to complete a form", "бөглөх"),
      w("run out of", "ран аут оф", "to have none left", "дуусах"),
    ],
    examples: [
      ex("I didn't know the word, so I looked it up.", "ай диднт ноу зэ уөрд, соу ай лүкт ит ап", "Үгийг мэдээгүй учир би хайж үзсэн."),
      ex("Please fill in this form.", "плийз фил ин зис форм", "Энэ маягтыг бөглөнө үү."),
      ex("We've run out of time.", "уив ран аут оф тайм", "Бидний цаг дууслаа."),
      ex("She picked up Japanese in two years.", "ши пикт ап жэпэниз ин ту йиэрз", "Тэр хоёр жилд япон хэл сурчихсан."),
    ],
    quiz: quiz([
      q("q1", bi("“Don't ___ ! You're nearly there.”", "“Don't ___ ! You're nearly there.”"), [bi("put off", "put off"), bi("give up", "give up"), bi("fill in", "fill in")], 1),
      q("q2", bi("Which sentence is correct?", "Аль өгүүлбэр зөв бэ?"), [bi("I looked up it.", "I looked up it."), bi("I looked it up.", "I looked it up."), bi("I looked it for up.", "I looked it for up.")], 1),
      q("q3", bi("To find the meaning of a word you ___ it ___.", "Үгийн утгыг олохын тулд ___ it ___ хийнэ."), [bi("look … up", "look … up"), bi("carry … on", "carry … on"), bi("run … out", "run … out")], 0),
      q("q4", bi("“We ran out of milk” means…", "“We ran out of milk” гэдэг нь…"), [bi("we bought more milk", "бид сүү нэмж авсан"), bi("there was no milk left", "сүү үлдээгүй"), bi("we spilled the milk", "бид сүүгээ асгасан")], 1),
    ]),
  },
);

const tooEnough = lesson(
  "too-enough-so-such",
  bi("Too, enough, so and such", "Too, enough, so, such"),
  bi("Describe degree: too much, not enough, so tired, such a good lesson.", "Зэргийг илэрхийлэх: хэт их, хангалтгүй, маш, ийм сайн."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("too and enough", "too ба enough"),
        bi(
          "too = more than is good, with a negative result: It's too cold to swim. (too + adjective). too much / too many + noun: too much homework, too many students.\n\nenough = as much as we need. adjective + enough: The room is big enough. enough + noun: We have enough chairs. Negative: not enough time. Add to + verb for the result: He isn't old enough to drive.",
          "too = сайн хэмжээнээс хэтэрсэн, сөрөг үр дүнтэй: It's too cold to swim. (Усанд орох хэт хүйтэн.) too + тэмдэг нэр. too much / too many + нэр үг: too much homework, too many students.\n\nenough = хэрэгтэй хэмжээгээр. тэмдэг нэр + enough: The room is big enough. (Өрөө хангалттай том.) enough + нэр үг: We have enough chairs. Үгүйсгэл: not enough time. Үр дүнг to + үйл үгээр хэлнэ: He isn't old enough to drive. (Тэр машин барих насанд хүрээгүй.)",
        ),
      ),
      text(
        bi("so and such", "so ба such"),
        bi(
          "so + adjective / adverb: The exam was so difficult. She speaks so quickly. such + (a/an) + adjective + noun: It was such a difficult exam. They are such kind people.\n\nWith that for a result: It was so hot that we stayed inside. It was such a good film that I watched it twice.",
          "so + тэмдэг нэр / дайвар үг: The exam was so difficult. (Шалгалт маш хэцүү байсан.) She speaks so quickly. such + (a/an) + тэмдэг нэр + нэр үг: It was such a difficult exam. They are such kind people. (Тэд ийм сайхан сэтгэлтэй хүмүүс.)\n\nҮр дүнг that-аар холбоно: It was so hot that we stayed inside. (Маш халуун байсан тул бид дотроо байсан.) It was such a good film that I watched it twice.",
        ),
      ),
    ],
    vocabulary: [
      w("too", "ту", "more than necessary", "хэт"),
      w("enough", "инаф", "as much as needed", "хангалттай"),
      w("so", "соу", "to a great degree", "маш"),
      w("such", "сач", "of this kind, to this degree", "ийм, тийм"),
      w("lazy", "лэйзи", "not wanting to work", "залхуу"),
      w("crowded", "краудид", "full of people", "хүн дүүрэн"),
      w("tiring", "тайэринг", "making you tired", "ядраам"),
      w("afford", "эфорд", "to have enough money for", "төлж чадах"),
    ],
    examples: [
      ex("The bag is too heavy for me to carry.", "зэ бэг из ту хэви фор ми ту кэри", "Цүнх надад зөөхөд хэт хүнд байна."),
      ex("I don't have enough money to buy it.", "ай доунт хэв инаф мани ту бай ит", "Үүнийг авах мөнгө надад хүрэхгүй."),
      ex("The lesson was so interesting that time flew.", "зэ лэсэн воз соу интрэстинг зэт тайм флү", "Хичээл маш сонирхолтой байсан тул цаг хугацаа мэдэгдсэнгүй өнгөрсөн."),
      ex("It was such a long day!", "ит воз сач э лонг дэй!", "Ямар урт өдөр байв аа!"),
    ],
    quiz: quiz([
      q("q1", bi("The coffee is ___ hot to drink.", "The coffee is ___ hot to drink."), [bi("enough", "enough"), bi("so", "so"), bi("too", "too")], 2),
      q("q2", bi("She is ___ a talented singer.", "She is ___ a talented singer."), [bi("such", "such"), bi("so", "so"), bi("too", "too")], 0),
      q("q3", bi("We don't have ___ chairs for everyone.", "We don't have ___ chairs for everyone."), [bi("enough", "enough"), bi("too", "too"), bi("so", "so")], 0),
      q("q4", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("He is enough old to drive.", "He is enough old to drive."), bi("He is old enough to drive.", "He is old enough to drive."), bi("He is too old enough to drive.", "He is too old enough to drive.")], 1),
    ]),
  },
);

const wishLesson = lesson(
  "wish-and-regrets",
  bi("I wish… : wishes and regrets", "I wish… : хүсэл, харамсал"),
  bi("Talk about things you would like to be different, and past regrets.", "Өөр байгаасай гэж хүсэх зүйл, өнгөрсөн харамсалаа ярих."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Wishes about now", "Одоогийн тухай хүсэл"),
        bi(
          "To say you want a present situation to be different, use wish + past simple: I wish I had more free time. (I don't have it.) I wish I lived near the sea. I wish I could speak Chinese. After wish, we often use were for all persons: I wish it were warmer.\n\nThis is the same idea as the second conditional: the situation is not real.",
          "Одоогийн нөхцөл байдал өөр байгаасай гэж хүсэхэд wish + past simple хэрэглэнэ: I wish I had more free time. (Чөлөөт цаг их байсан ч болоосой. — үнэндээ байхгүй.) I wish I lived near the sea. (Далайн ойролцоо амьдарсан бол.) I wish I could speak Chinese. (Хятадаар ярьж чаддаг болоосой.) wish-ийн дараа бүх хүнд were хэрэглэдэг: I wish it were warmer. (Арай дулаан байсан ч болоосой.)\n\nЭнэ нь хоёрдугаар нөхцөлтэй адил санаа: нөхцөл байдал бодит биш.",
        ),
      ),
      text(
        bi("Regrets about the past", "Өнгөрсөнд харамсах"),
        bi(
          "For the past, use wish + past perfect: I wish I had studied harder. (I didn't.) She wishes she hadn't said that. We can also say If only I had listened!, which is stronger.\n\nTo complain about something annoying: I wish you wouldn't talk so loudly. (wish + would)",
          "Өнгөрсөнд wish + past perfect хэрэглэнэ: I wish I had studied harder. (Илүү сайн сурсан бол. — үнэндээ сураагүй.) She wishes she hadn't said that. (Тэр тэгж хэлээгүй бол гэж харамсаж байна.) If only I had listened! гэвэл илүү хүчтэй.\n\nУурлуулж буй зүйлд гомдоллохдоо: I wish you wouldn't talk so loudly. (Чи ингэж чанга ярихгүй бол.) (wish + would)",
        ),
      ),
    ],
    vocabulary: [
      w("wish", "уиш", "to want something that isn't true", "хүсэх, … бол гэж боддог"),
      w("regret", "ригрэт", "to feel sorry about the past", "харамсах"),
      w("if only", "иф оунли", "a stronger way to say I wish", "Ямар сайхан байсан бол"),
      w("free time", "фри тайм", "time when you don't work", "чөлөөт цаг"),
      w("mistake", "мистэйк", "something done wrongly", "алдаа"),
      w("chance", "чанс", "an opportunity", "боломж"),
      w("waste", "уэйст", "to use badly", "дэмий үрэх"),
      w("fluent", "флуэнт", "speaking easily and well", "чөлөөтэй ярьдаг"),
    ],
    examples: [
      ex("I wish I were taller.", "ай уиш ай вөр толлэр", "Арай өндөр байсан ч болоосой."),
      ex("I wish I had learned English earlier.", "ай уиш ай хэд лөрнд инглиш өрлиэр", "Англи хэлийг эртхэн сурсан бол."),
      ex("She wishes she could travel more.", "ши уишиз ши күд трэвэл мор", "Тэр илүү их аялж чаддаг болоосой гэж боддог."),
      ex("If only I hadn't wasted so much time!", "иф оунли ай хэднт уэйстид соу мач тайм!", "Ийм их цаг дэмий үрээгүй бол!"),
    ],
    quiz: quiz([
      q("q1", bi("I don't have a car. I wish I ___ a car.", "I don't have a car. I wish I ___ a car."), [bi("have", "have"), bi("had", "had"), bi("will have", "will have")], 1),
      q("q2", bi("He failed the exam. He wishes he ___ harder.", "He failed the exam. He wishes he ___ harder."), [bi("studied", "studied"), bi("has studied", "has studied"), bi("had studied", "had studied")], 2),
      q("q3", bi("“I wish I were rich” talks about…", "“I wish I were rich” нь … тухай."), [bi("a real future plan", "бодит төлөвлөгөө"), bi("an unreal present situation", "бодит бус одоогийн нөхцөл"), bi("a past habit", "өнгөрсөн зуршил")], 1),
    ]),
  },
);

const readingAbroad = lesson(
  "reading-studying-abroad",
  bi("Reading: Studying abroad", "Унших: Гадаадад суралцах нь"),
  bi("Read a student's story about studying abroad and answer questions.", "Оюутны гадаадад суралцсан түүхийг уншиж, асуултад хариулах."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("My year in Seoul", "Сөүл дэх миний нэг жил"),
        bi(
          "When I was a child, I used to watch Korean dramas with my mother. I never imagined that one day I would live in Seoul. Last year I was given a scholarship to study there for a year, and it was the best decision I have ever made.\n\nAt first it was difficult. I could hardly understand my teachers, and I was too shy to speak. I wished I had practised more before I left. But I didn't give up. I made friends who helped me, and I picked up new words every day by listening to the people around me.\n\nWhat surprised me most was how hard Korean students work. Many of them study until midnight. I think they must be very tired! However, I learned that a country's education system is only one part of its culture. If you ever get the chance to study abroad, take it.",
          "Хүүхэд байхдаа би ээжтэйгээ хамт Солонгос драма үздэг байсан. Нэг өдөр Сөүлд амьдрана гэж огт төсөөлж байгаагүй. Өнгөрсөн жил би тэнд нэг жил сурах тэтгэлэг авсан бөгөөд энэ нь миний амьдралдаа гаргасан хамгийн сайн шийдвэр байлаа.\n\nЭхэндээ хэцүү байсан. Багш нарынхаа ярианыг бараг ойлгохгүй, ярихаас хэтэрхий ичдэг байсан. Явахаасаа өмнө илүү их дадлага хийсэн бол гэж харамсаж байлаа. Гэхдээ би бууж өгөөгүй. Надад тусалсан найзтай болж, эргэн тойрныхоо хүмүүсийг сонсоод өдөр бүр шинэ үг сурч байсан.\n\nХамгийн их гайхшруулсан зүйл бол Солонгос оюутнууд хичнээн шаргуу сурдаг явдал. Тэдний олон нь шөнө дунд хүртэл хичээллэдэг. Тэд маш их ядардаг байх даа! Гэсэн ч нэг улсын боловсролын тогтолцоо бол түүний соёлын нэг хэсэг л гэдгийг ойлгосон. Хэрэв гадаадад суралцах боломж гарвал бүү алд.",
        ),
      ),
      note(bi("Find: used to, passive (was given), wish + past perfect, too + adjective, a phrasal verb (give up, picked up), must (deduction).", "Ол: used to, идэвхгүй хэв (was given), wish + past perfect, too + тэмдэг нэр, phrasal verb (give up, picked up), must (таамаглал).")),
    ],
    vocabulary: [
      w("drama", "драма", "a TV series about people's lives", "драма цуврал"),
      w("imagine", "имэжин", "to picture in your mind", "төсөөлөх"),
      w("decision", "дисижэн", "a choice you make", "шийдвэр"),
      w("hardly", "хардли", "almost not", "бараг … үгүй"),
      w("shy", "шай", "nervous with other people", "ичимхий"),
      w("surprise", "сэрпрайз", "to cause a feeling of shock", "гайхшруулах"),
      w("education system", "эдьюкэйшэн систэм", "how a country organises schools", "боловсролын тогтолцоо"),
      w("take the chance", "тэйк зэ чанс", "to use an opportunity", "боломжийг ашиглах"),
    ],
    examples: [
      ex("I could hardly understand my teachers.", "ай күд хардли андэрстэнд май тийчэрз", "Би багш нараа бараг ойлгохгүй байсан."),
      ex("She was given a scholarship to study abroad.", "ши воз гивэн э сколаршип ту стади эброд", "Түүнд гадаадад суралцах тэтгэлэг олгосон."),
      ex("I wish I had practised more.", "ай уиш ай хэд прэктист мор", "Илүү их дадлага хийсэн бол."),
      ex("If you get the chance, take it.", "иф ю гэт зэ чанс, тэйк ит", "Боломж гарвал бүү алд."),
    ],
    quiz: quiz([
      q("q1", bi("Why did the writer go to Seoul?", "Зохиолч яагаад Сөүл рүү явсан бэ?"), [bi("To work", "Ажиллахаар"), bi("To study with a scholarship", "Тэтгэлэгтэй суралцахаар"), bi("To visit family", "Гэр бүлээ уулзахаар")], 1),
      q("q2", bi("What was difficult at first?", "Эхэндээ юу хэцүү байсан бэ?"), [bi("Understanding teachers and speaking", "Багшийг ойлгох, ярих"), bi("Finding a flat", "Байр олох"), bi("Making food", "Хоол хийх")], 0),
      q("q3", bi("What surprised the writer most?", "Зохиолчийг юу хамгийн их гайхшруулсан бэ?"), [bi("The weather", "Цаг агаар"), bi("The food", "Хоол"), bi("How hard students work", "Оюутнууд хичнээн шаргуу сурдаг нь")], 2),
      q("q4", bi("“I wished I had practised more” expresses…", "“I wished I had practised more” нь…"), [bi("a regret about the past", "өнгөрсөнд харамссан"), bi("a future plan", "ирээдүйн төлөвлөгөө"), bi("a habit", "зуршил")], 0),
    ]),
  },
);

/* ───────────── Module 9: Culture and society ───────────── */

const customs = lesson(
  "customs-and-traditions",
  bi("Customs and traditions", "Заншил ба уламжлал"),
  bi("Describe festivals, traditions and how they are celebrated, using the passive.", "Баяр, уламжлал, тэдгээрийг хэрхэн тэмдэглэдгийг идэвхгүй хэвээр тайлбарлах."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Describing a custom", "Заншлыг тайлбарлах"),
        bi(
          "To describe a tradition, we often use the present passive and general words: In Mongolia, Tsagaan Sar is celebrated in winter. Special dumplings called buuz are eaten, and gifts are given to relatives. In Britain, Christmas dinner is usually eaten on 25 December.\n\nUseful words: custom / tradition (something people have done for a long time), celebrate, festival, ceremony, costume, ancestors, generation.",
          "Заншлыг тайлбарлахдаа одоогийн идэвхгүй хэв, ерөнхий үг хэрэглэнэ: In Mongolia, Tsagaan Sar is celebrated in winter. (Монголд Цагаан сарыг өвөл тэмдэглэдэг.) Бууз хэмээх тусгай идээ идэж, төрөл садандаа бэлэг өгдөг. In Britain, Christmas dinner is usually eaten on 25 December.\n\nХэрэгтэй үгс: custom / tradition (удаан хугацаанд уламжлагдсан зүйл), celebrate (тэмдэглэх), festival (наадам, наян), ceremony (ёслол), costume (хувцас), ancestors (өвөг дээдэс), generation (үе).",
        ),
      ),
      text(
        bi("Comparing cultures politely", "Соёлуудыг эелдгээр харьцуулах"),
        bi(
          "When you talk about other cultures, avoid saying “better” or “worse”. Say: In my country we… but in Japan people… It's different from what I'm used to. Be + used to + noun / -ing means familiar: I'm used to the cold winters. get used to = become familiar: I'm getting used to the food.",
          "Бусад соёлын тухай ярихдаа “илүү сайн” “муу” гэхээс зайлсхий. Ингэж хэл: In my country we… but in Japan people… (Манайд бид…, харин Японд хүмүүс…) It's different from what I'm used to. (Миний дассанаас өөр юм.) be used to + нэр үг / -ing = дассан: I'm used to the cold winters. (Би хүйтэн өвөлд дассан.) get used to = дасах: I'm getting used to the food. (Би хоолонд дасч байна.)",
        ),
      ),
      note(bi("Don't confuse: I used to live (past habit) and I'm used to living (I am familiar with it).", "Андуурах хэрэггүй: I used to live (өнгөрсөн зуршил) ба I'm used to living (дассан).")),
    ],
    vocabulary: [
      w("custom", "кастэм", "a way of behaving in a society", "ёс заншил"),
      w("tradition", "традишэн", "a belief or habit passed down", "уламжлал"),
      w("celebrate", "сэлибрэйт", "to do something special for an event", "тэмдэглэх"),
      w("festival", "фэстивэл", "a special public celebration", "наадам, баяр"),
      w("ceremony", "сэримони", "a formal event", "ёслол"),
      w("ancestors", "энсэстэрз", "family members from long ago", "өвөг дээдэс"),
      w("generation", "жэнэрэйшэн", "people of about the same age", "үе"),
      w("get used to", "гэт юст ту", "to become familiar with", "дасах"),
      w("costume", "костьюм", "traditional or special clothes", "үндэсний хувцас"),
    ],
    examples: [
      ex("Naadam is celebrated every July in Mongolia.", "наадам из сэлибрэйтид эвэри жулай ин монгоулиа", "Монголд Наадмыг жил бүрийн долдугаар сард тэмдэглэдэг."),
      ex("Traditional costumes are worn on special days.", "трэдишэнэл костьюмз ар уорн он спэшэл дэйз", "Үндэсний хувцсыг онцгой өдрүүдэд өмсдөг."),
      ex("I'm not used to eating so late.", "айм нот юст ту ийтинг соу лэйт", "Би ийм оройтож хооллож дасаагүй."),
      ex("It takes time to get used to a new culture.", "ит тэйкс тайм ту гэт юст ту э нью калчэр", "Шинэ соёлд дасахад цаг хугацаа хэрэгтэй."),
    ],
    quiz: quiz([
      q("q1", bi("Tsagaan Sar ___ in winter.", "Tsagaan Sar ___ in winter."), [bi("celebrates", "celebrates"), bi("is celebrated", "is celebrated"), bi("celebrated", "celebrated")], 1),
      q("q2", bi("“I'm used to the cold” means…", "“I'm used to the cold” гэдэг нь…"), [bi("I'm familiar with it", "Би дассан"), bi("I used it before", "Би өмнө нь ашигласан"), bi("I don't like it", "Надад таалагдахгүй")], 0),
      q("q3", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("I'm getting used to live here.", "I'm getting used to live here."), bi("I'm getting used to living here.", "I'm getting used to living here."), bi("I'm getting use to living here.", "I'm getting use to living here.")], 1),
    ]),
  },
);

const obligation = lesson(
  "obligation-and-permission",
  bi("Must, have to, should, allowed to", "Must, have to, should, allowed to"),
  bi("Talk about rules, obligations, advice and permission.", "Дүрэм, үүрэг, зөвлөгөө, зөвшөөрлийн тухай ярих."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Rules and duties", "Дүрэм ба үүрэг"),
        bi(
          "must = a strong obligation, often personal: I must call my mother tonight. have to = an obligation from rules or circumstances: Drivers have to wear seat belts. In the past: had to. Questions: Do you have to work on Sundays?\n\nmustn't = it is forbidden: You mustn't use your phone in the exam. don't have to = it is not necessary: You don't have to come early. These two are very different!",
          "must = хүчтэй үүрэг, ихэвчлэн хувийн: I must call my mother tonight. (Би өнөө орой ээж рүүгээ залгах ёстой.) have to = дүрэм, нөхцөл байдлаас үүссэн үүрэг: Drivers have to wear seat belts. (Жолооч нар бүсээ зүүх ёстой.) Өнгөрсөнд: had to. Асуулт: Do you have to work on Sundays?\n\nmustn't = хориотой: You mustn't use your phone in the exam. (Шалгалтад утсаа хэрэглэж болохгүй.) don't have to = заавал биш: You don't have to come early. (Эрт ирэх шаардлагагүй.) Энэ хоёр маш өөр утгатай!",
        ),
      ),
      text(
        bi("Advice and permission", "Зөвлөгөө ба зөвшөөрөл"),
        bi(
          "should / shouldn't = advice: You should try the local food. You shouldn't leave valuables in the car. be allowed to = permission: Students are allowed to use dictionaries. We weren't allowed to take photos. can / can't also show permission in speech: You can park here.",
          "should / shouldn't = зөвлөгөө: You should try the local food. (Орон нутгийн хоолыг амсаж үзэх хэрэгтэй.) You shouldn't leave valuables in the car. be allowed to = зөвшөөрөгдсөн: Students are allowed to use dictionaries. (Оюутнууд толь хэрэглэж болно.) We weren't allowed to take photos. (Бид зураг авахыг зөвшөөрөөгүй.) Ярианд can / can't ч зөвшөөрлийг заадаг: You can park here.",
        ),
      ),
    ],
    vocabulary: [
      w("must", "маст", "a strong obligation", "заавал … ёстой"),
      w("have to", "хэв ту", "to be obliged by rules", "… хэрэгтэй, … ёстой"),
      w("mustn't", "масэнт", "it is forbidden", "… болохгүй"),
      w("don't have to", "доунт хэв ту", "it isn't necessary", "заавал биш"),
      w("allowed", "эльоуд", "permitted", "зөвшөөрөгдсөн"),
      w("forbidden", "фэрбидэн", "not permitted", "хориотой"),
      w("rule", "рүл", "an official instruction", "дүрэм"),
      w("seat belt", "сийт бэлт", "a belt in a car for safety", "суудлын бүс"),
    ],
    examples: [
      ex("You mustn't smoke in the hospital.", "ю масэнт смоук ин зэ хоспитэл", "Эмнэлэгт тамхи татаж болохгүй."),
      ex("You don't have to pay; it's free.", "ю доунт хэв ту пэй; итс фри", "Төлөх шаардлагагүй, үнэгүй."),
      ex("We had to wait for an hour.", "уи хэд ту уэйт фор эн ауэр", "Бид нэг цаг хүлээх хэрэгтэй болсон."),
      ex("Are we allowed to bring food in here?", "ар уи эльоуд ту бринг фүд ин хиэр?", "Энд хоол авчирч болох уу?"),
    ],
    quiz: quiz([
      q("q1", bi("You ___ drive without a licence. It's illegal.", "You ___ drive without a licence. It's illegal."), [bi("don't have to", "don't have to"), bi("mustn't", "mustn't"), bi("should", "should")], 1),
      q("q2", bi("Tomorrow is a holiday. We ___ go to school.", "Tomorrow is a holiday. We ___ go to school."), [bi("must", "must"), bi("mustn't", "mustn't"), bi("don't have to", "don't have to")], 2),
      q("q3", bi("Advice: “You ___ see a doctor.”", "Зөвлөгөө: “You ___ see a doctor.”"), [bi("should", "should"), bi("are allowed", "are allowed"), bi("have", "have")], 0),
      q("q4", bi("Past of “have to” is…", "“have to”-ийн өнгөрсөн нь…"), [bi("must", "must"), bi("had to", "had to"), bi("was have to", "was have to")], 1),
    ]),
  },
);

const contrasts = lesson(
  "linking-ideas-contrast",
  bi("Although, however, despite: linking ideas", "Although, however, despite: санааг холбох"),
  bi("Join contrasting ideas and give reasons and results.", "Эсрэг санааг холбох, шалтгаан, үр дүнг илэрхийлэх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Contrast", "Эсрэгцүүлэл"),
        bi(
          "although / even though + clause: Although it was raining, we went for a walk. despite / in spite of + noun or -ing: Despite the rain, we went for a walk. Despite being tired, she kept working. however starts a new sentence and is followed by a comma: The hotel was cheap. However, it was very noisy. but joins two ideas in one sentence: The hotel was cheap but noisy.\n\nDo not use but together with although in one sentence.",
          "although / even though + өгүүлбэр: Although it was raining, we went for a walk. (Бороо орж байсан ч бид зугаалсан.) despite / in spite of + нэр үг эсвэл -ing: Despite the rain, we went for a walk. Despite being tired, she kept working. however нь шинэ өгүүлбэр эхлүүлж, дараа нь таслал тавина: The hotel was cheap. However, it was very noisy. (Зочид буудал хямдхан байсан. Гэвч их шуугиантай байсан.) but нэг өгүүлбэрт хоёр санааг холбоно: The hotel was cheap but noisy.\n\nНэг өгүүлбэрт although-тай хамт but хэрэглэж болохгүй.",
        ),
      ),
      text(
        bi("Reason and result", "Шалтгаан ба үр дүн"),
        bi(
          "because / since / as + clause = reason: We stayed in because it was cold. because of + noun: We stayed in because of the cold. so = result: It was cold, so we stayed in. therefore is more formal: Prices rose; therefore, fewer people travelled.",
          "because / since / as + өгүүлбэр = шалтгаан: We stayed in because it was cold. because of + нэр үг: We stayed in because of the cold. so = үр дүн: It was cold, so we stayed in. (Хүйтэн байсан тул бид гэртээ байсан.) therefore бол арай албан ёсны: Prices rose; therefore, fewer people travelled.",
        ),
      ),
    ],
    vocabulary: [
      w("although", "олзоу", "even if (contrast)", "…ч гэсэн"),
      w("even though", "ивэн зоу", "although (stronger)", "…гэх ч"),
      w("despite", "диспайт", "without being affected by", "…хэдий ч"),
      w("however", "хауэвэр", "but, in contrast", "гэвч, гэсэн ч"),
      w("therefore", "зэрфор", "as a result", "тиймээс"),
      w("because of", "бикоз оф", "for this reason (+ noun)", "…ээс болж"),
      w("whereas", "уэрэз", "but on the other hand", "харин"),
      w("in spite of", "ин спайт оф", "despite", "…хэдий ч"),
    ],
    examples: [
      ex("Although he was ill, he went to work.", "олзоу хи воз ил, хи вэнт ту уөрк", "Өвчтэй байсан ч тэр ажилдаа явсан."),
      ex("Despite the traffic, we arrived on time.", "диспайт зэ трэфик, уи эрайвд он тайм", "Түгжрэлтэй байсан ч бид цагтаа ирсэн."),
      ex("The food was excellent. However, the service was slow.", "зэ фүд воз эксэлэнт. хауэвэр, зэ сөрвис воз слоу", "Хоол маш сайн байсан. Гэвч үйлчилгээ удаан байсан."),
      ex("We cancelled the trip because of the storm.", "уи кэнсэлд зэ трип бикоз оф зэ сторм", "Бид шуурганаас болж аяллаа цуцалсан."),
    ],
    quiz: quiz([
      q("q1", bi("___ the rain, the match continued.", "___ the rain, the match continued."), [bi("Although", "Although"), bi("Despite", "Despite"), bi("However", "However")], 1),
      q("q2", bi("___ she studied hard, she failed.", "___ she studied hard, she failed."), [bi("Because of", "Because of"), bi("Despite", "Despite"), bi("Although", "Although")], 2),
      q("q3", bi("It was late, ___ we took a taxi.", "It was late, ___ we took a taxi."), [bi("however", "however"), bi("so", "so"), bi("although", "although")], 1),
      q("q4", bi("Which sentence is correct?", "Аль өгүүлбэр зөв бэ?"), [bi("Although it was cold, but we went out.", "Although it was cold, but we went out."), bi("Despite it was cold, we went out.", "Despite it was cold, we went out."), bi("Although it was cold, we went out.", "Although it was cold, we went out.")], 2),
    ]),
  },
);

const opinions = lesson(
  "giving-opinions-and-tags",
  bi("Giving opinions and question tags", "Үзэл бодол илэрхийлэх ба question tag"),
  bi("Give your opinion, agree and disagree politely, and check information with tags.", "Үзэл бодлоо хэлэх, эелдэгээр зөвшөөрөх, эсэргүүцэх, tag-аар лавлах."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Opinions: agree and disagree", "Үзэл бодол: зөвшөөрөх, эсэргүүцэх"),
        bi(
          "To give an opinion: In my opinion… / I think… / As far as I'm concerned… / It seems to me that… To agree: I totally agree. That's true. I see what you mean. To disagree politely: I'm not sure about that. I see your point, but… I'd say the opposite. I'm afraid I disagree.\n\nBe polite: it's better to say I'm not sure I agree than You're wrong.",
          "Үзэл бодол хэлэх: In my opinion… (Миний бодлоор…) / I think… / As far as I'm concerned… (Миний хувьд…) / It seems to me that… To agree (зөвшөөрөх): I totally agree. (Би бүрэн санал нэг байна.) That's true. I see what you mean. (Чиний санааг ойлголоо.) Эелдгээр эсэргүүцэх: I'm not sure about that. (Үүнд эргэлзэж байна.) I see your point, but… (Таны санааг ойлгож байна, гэхдээ…) I'm afraid I disagree. (Харамсалтай нь би санал нийлэхгүй байна.)\n\nЭелдэг бай: You're wrong-оос I'm not sure I agree гэвэл дээр.",
        ),
      ),
      text(
        bi("Question tags", "Question tag"),
        bi(
          "A question tag is a short question at the end of a sentence, to check or to ask for agreement. A positive sentence has a negative tag; a negative sentence has a positive tag: It's cold, isn't it? You don't like fish, do you? She can swim, can't she? They left, didn't they? Use rising intonation if you really ask; falling if you expect agreement.\n\nSpecial: I am → aren't I? Let's → shall we?",
          "Question tag бол өгүүлбэрийн төгсгөлд баталгаажуулах, санал нийлэх эсэхийг асуух богино асуулт. Батлах өгүүлбэрт үгүйсгэл tag, үгүйсгэх өгүүлбэрт батлах tag орно: It's cold, isn't it? (Хүйтэн байна, тийм биз?) You don't like fish, do you? (Чи загасанд дургүй биз дээ?) She can swim, can't she? They left, didn't they? Үнэхээр асууж байвал өргөх, санал нийлэхийг хүлээж байвал буулгах аялгуу хэрэглэнэ.\n\nОнцгой: I am → aren't I? Let's → shall we?",
        ),
      ),
    ],
    vocabulary: [
      w("in my opinion", "ин май эпиниэн", "what I think", "миний бодлоор"),
      w("agree", "эгрий", "to have the same opinion", "санал нийлэх"),
      w("disagree", "дисэгрий", "to have a different opinion", "санал нийлэхгүй байх"),
      w("point", "поинт", "an idea in an argument", "санаа, үндэслэл"),
      w("argument", "аргьюмэнт", "reasons for or against", "үндэслэл, маргаан"),
      w("persuade", "пэрсуэйд", "to make someone believe or do", "ятгах"),
      w("tag", "тэг", "a short question at the end", "төгсгөлийн богино асуулт"),
      w("topic", "топик", "a subject to talk about", "сэдэв"),
    ],
    examples: [
      ex("In my opinion, learning languages is the best investment.", "ин май эпиниэн, лөрнинг лэнгуэжиз из зэ бэст инвэстмэнт", "Миний бодлоор хэл сурах бол хамгийн сайн хөрөнгө оруулалт."),
      ex("I see your point, but I'm not sure I agree.", "ай сий ёр поинт, бат айм нот шуэ ай эгрий", "Таны санааг ойлгож байна, гэхдээ санал нийлэх эсэхдээ эргэлзэж байна."),
      ex("It's a lovely day, isn't it?", "итс э лавли дэй, изнт ит?", "Сайхан өдөр байна, тийм биз?"),
      ex("You haven't been there, have you?", "ю хэвнт бийн зэр, хэв ю?", "Чи тэнд очиж үзээгүй биз дээ?"),
    ],
    quiz: quiz([
      q("q1", bi("She's from Mongolia, ___ ?", "She's from Mongolia, ___ ?"), [bi("is she", "is she"), bi("isn't she", "isn't she"), bi("doesn't she", "doesn't she")], 1),
      q("q2", bi("They don't live here, ___ ?", "They don't live here, ___ ?"), [bi("do they", "do they"), bi("don't they", "don't they"), bi("are they", "are they")], 0),
      q("q3", bi("Which is the most polite way to disagree?", "Эсрэг үзлээ илэрхийлэх хамгийн эелдэг арга аль нь вэ?"), [bi("That's nonsense.", "That's nonsense."), bi("You're wrong.", "You're wrong."), bi("I see your point, but I'm not sure.", "I see your point, but I'm not sure.")], 2),
      q("q4", bi("Let's start, ___ ?", "Let's start, ___ ?"), [bi("will we", "will we"), bi("shall we", "shall we"), bi("don't we", "don't we")], 1),
    ]),
  },
);

const cultureConversation = lesson(
  "conversation-culture-shock",
  bi("Conversation: Culture shock", "Харилцан яриа: Соёлын цочрол"),
  bi("Talk about the differences you notice in a new country.", "Шинэ улсад анзаарсан ялгааг ярих."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Tom: So, Bayar, how are you finding life in London?\nBayar: I love it, although it's quite different from Mongolia. I'm still getting used to the weather.\nTom: It rains a lot, doesn't it? What else surprised you?\nBayar: People queue for everything! Back home we don't have to queue as much.\nTom: That's true. We take queuing very seriously. Anything else?\nBayar: Yes. People say “sorry” all the time, even when it isn't their fault. At first I thought they were angry.\nTom: Ha! It's just politeness. And what do you miss most?\nBayar: Honestly, I miss my mother's food. But I've made some good friends, so I don't feel lonely. I wish my family could visit, though.\nTom: Maybe they will one day. You should show them Trafalgar Square!",
          "Том: Баяр аа, Лондонд амьдрал яаж байна?\nБаяр: Надад их таалагдаж байна, гэхдээ Монголоос нэлээд өөр. Цаг агаарт нь одоо ч дасаж байна.\nТом: Бороо их ордог, тийм биз? Өөр юу чамайг гайхшруулсан бэ?\nБаяр: Хүмүүс бүх зүйлд дараалалд зогсдог! Манайд ингэтлээ дараалдаггүй юм.\nТом: Үнэн. Бид дараалалд маш нухацтай ханддаг. Өөр юу?\nБаяр: Тийм. Хүмүүс буруугүй байсан ч “sorry” гэж байнга хэлдэг. Эхэндээ би тэднийг уурлаж байна гэж бодсон.\nТом: Ха! Энэ зүгээр л эелдэг байдал. Чи юуг хамгийн их санадаг вэ?\nБаяр: Үнэнийг хэлэхэд, ээжийнхээ хоолыг. Гэхдээ сайн найзуудтай болсон учир ганцаардахгүй байна. Гэр бүл минь ирж үзээсэй гэж хүсдэг юм.\nТом: Нэг өдөр ирэх байх. Тэдэнд Трафальгарын талбайг үзүүл!",
        ),
      ),
      note(bi("Notice: although (contrast), question tag (doesn't it?), don't have to (not necessary), I wish + past, getting used to.", "Анхаар: although (эсрэгцүүлэл), question tag (doesn't it?), don't have to (заавал биш), I wish + past, getting used to.")),
    ],
    vocabulary: [
      w("queue", "кьюу", "to wait in a line", "дараалалд зогсох"),
      w("lonely", "лоунли", "sad because you are alone", "ганцаардсан"),
      w("miss", "мис", "to feel sad about not having someone or something", "санах"),
      w("politeness", "политнэс", "good manners", "эелдэг байдал"),
      w("fault", "фолт", "responsibility for a mistake", "буруу"),
      w("seriously", "сириэсли", "in an important way", "нухацтай"),
      w("honestly", "онэстли", "to tell the truth", "үнэнийг хэлэхэд"),
      w("culture shock", "калчэр шок", "confusion in a very different culture", "соёлын цочрол"),
    ],
    examples: [
      ex("I'm still getting used to the weather.", "айм стил гэтинг юст ту зэ уэзэр", "Би цаг агаарт одоо ч дасаж байна."),
      ex("Although it's different, I love it here.", "олзоу итс дифрэнт, ай лав хиэр", "Өөр байсан ч надад энд таалагдаж байна."),
      ex("People queue for everything, don't they?", "пийпл кьюу фор эвриспин, доунт зэй?", "Хүмүүс бүх зүйлд дараалалд зогсдог, тийм биз?"),
      ex("I wish my family could visit.", "ай уиш май фэмили күд визит", "Гэр бүл маань ирж үзээсэй."),
    ],
    quiz: quiz([
      q("q1", bi("What is Bayar still getting used to?", "Баяр юунд одоо ч дасаж байна вэ?"), [bi("The food", "Хоол"), bi("The weather", "Цаг агаар"), bi("The language", "Хэл")], 1),
      q("q2", bi("Why did Bayar think people were angry?", "Баяр яагаад хүмүүсийг уурласан гэж бодсон бэ?"), [bi("They said “sorry” all the time", "Байнга “sorry” гэж хэлдэг байсан"), bi("They never smiled", "Хэзээ ч инээмсэглэдэггүй"), bi("They queued", "Дараалалд зогсдог")], 0),
      q("q3", bi("What does Bayar miss most?", "Баяр юуг хамгийн их санадаг вэ?"), [bi("His friends", "Найзуудаа"), bi("His mother's food", "Ээжийнхээ хоолыг"), bi("His job", "Ажлаа")], 1),
    ]),
  },
);

/* ───────────── Module 10: Review, practice and assessment ───────────── */

const reviewTenses = lesson(
  "review-tenses-and-conditionals",
  bi("Review: tenses and conditionals", "Давтлага: цагууд ба нөхцөл"),
  bi("Check how past, present perfect, used to and conditionals fit together.", "Өнгөрсөн цаг, present perfect, used to, нөхцөл хэрхэн уялдахыг шалгах."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Choosing the right tense", "Зөв цагийг сонгох"),
        bi(
          "past simple: finished action at a known time (I visited Seoul in 2023). past continuous: action in progress in the past (I was walking when it rained). used to: past habit or state, not true now (I used to be shy). present perfect: experience or result connected to now (I've visited Seoul twice; I've lost my keys). present perfect continuous: an action that began in the past and is still going, or just stopped (I've been learning English for two years).\n\nSignal words: yesterday, in 2020, ago → past simple. ever, never, already, yet, just, for, since → present perfect.",
          "past simple: тодорхой цагт дууссан үйл (I visited Seoul in 2023). past continuous: өнгөрсөнд үргэлжилж байсан үйл (I was walking when it rained). used to: өнгөрсөн зуршил, одоо үгүй (I used to be shy). present perfect: туршлага эсвэл одоотой холбоотой үр дүн (I've visited Seoul twice; I've lost my keys. Түлхүүрээ гээчихсэн). present perfect continuous: өнгөрсөнд эхэлж одоо ч үргэлжилж буй эсвэл дөнгөж зогссон үйл (I've been learning English for two years. Би хоёр жилийн турш англи хэл сурч байна).\n\nСигнал үгс: yesterday, in 2020, ago → past simple. ever, never, already, yet, just, for, since → present perfect.",
        ),
      ),
      text(
        bi("Conditionals at a glance", "Нөхцөл өгүүлбэрийн товч дүгнэлт"),
        bi(
          "First conditional (real future): If it rains, we will stay home. Second conditional (unreal present / unlikely): If I had a car, I would drive to work. Wish + past: I wish I had a car. The if-clause never takes will / would: not “If it will rain”.\n\nUse unless = if not: Unless you hurry, you'll miss the bus.",
          "Нэгдүгээр нөхцөл (бодит ирээдүй): If it rains, we will stay home. (Бороо орвол бид гэртээ үлдэнэ.) Хоёрдугаар нөхцөл (бодит бус одоо / магадлал багатай): If I had a car, I would drive to work. (Машинтай бол ажилдаа машинаар явах байсан.) Wish + past: I wish I had a car. if-ийн хэсэгт will / would орохгүй: “If it will rain” биш.\n\nunless = if not: Unless you hurry, you'll miss the bus. (Хурдлахгүй бол автобусаа алдана.)",
        ),
      ),
    ],
    vocabulary: [
      w("already", "олрэди", "before now (earlier than expected)", "аль хэдийн"),
      w("yet", "йэт", "until now (questions, negatives)", "хараахан"),
      w("just", "жаст", "a very short time ago", "дөнгөж сая"),
      w("since", "синс", "from a point in the past until now", "…аас хойш"),
      w("for", "фор", "during a period of time", "…хугацаанд"),
      w("unless", "анлэс", "if not", "…үгүй бол"),
      w("result", "ризалт", "what happens because of something", "үр дүн"),
      w("habit", "хэбит", "something you do regularly", "зуршил"),
    ],
    examples: [
      ex("I've lived here since 2019.", "айв ливд хиэр синс туэнти найнтийн", "Би энд 2019 оноос хойш амьдарч байна."),
      ex("She hasn't called yet.", "ши хэзнт колд йэт", "Тэр хараахан залгаагүй байна."),
      ex("If I won the lottery, I would travel the world.", "иф ай уан зэ лотэри, ай вүд трэвэл зэ уөрлд", "Сугалаа хожсон бол дэлхийг тойрч аялах байсан."),
      ex("Unless we leave now, we'll be late.", "анлэс уи лийв нау, уил би лэйт", "Одоо гарахгүй бол бид хоцрох болно."),
    ],
    quiz: quiz([
      q("q1", bi("I ___ English for three years.", "I ___ English for three years."), [bi("learn", "learn"), bi("have been learning", "have been learning"), bi("am learning", "am learning")], 1),
      q("q2", bi("If I ___ you, I would take that job.", "If I ___ you, I would take that job."), [bi("am", "am"), bi("will be", "will be"), bi("were", "were")], 2),
      q("q3", bi("She ___ in Paris in 2018.", "She ___ in Paris in 2018."), [bi("lived", "lived"), bi("has lived", "has lived"), bi("has been living", "has been living")], 0),
      q("q4", bi("___ you study, you won't pass.", "___ you study, you won't pass."), [bi("Unless", "Unless"), bi("If", "If"), bi("Although", "Although")], 0),
    ]),
  },
);

const reviewStructures = lesson(
  "review-passive-reported-relative",
  bi("Review: passive, reported speech, relative clauses", "Давтлага: идэвхгүй хэв, шууд бус яриа, тодотгол"),
  bi("Practise the three structures that make written English sound natural.", "Бичгийн англи хэлийг байгалийн болгодог гурван бүтцийг дадлагажуулах."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Three structures, one idea each", "Гурван бүтэц, тус бүр нэг санаа"),
        bi(
          "Passive = focus on the action: The museum was built in 1950. English is spoken in many countries. Reported speech = say what someone said, one step back: “I'm tired” → She said she was tired. Relative clauses = say which person or thing: The woman who called is my aunt. The book (that) I read was great.\n\nWe can combine them: The bridge, which was built in 1998, was closed after the flood, an official said.",
          "Идэвхгүй хэв = үйлдэлд анхаарал төвлөрүүлнэ: The museum was built in 1950. English is spoken in many countries. Шууд бус яриа = хүний хэлснийг нэг шат ухраан дамжуулна: “I'm tired” → She said she was tired. Тодотгол = аль хүн, аль зүйл гэдгийг тодруулна: The woman who called is my aunt. (Залгасан эмэгтэй бол миний нагац эгч.) The book (that) I read was great.\n\nТэднийг хослуулж болно: The bridge, which was built in 1998, was closed after the flood, an official said.",
        ),
      ),
      text(
        bi("Typical mistakes", "Түгээмэл алдаа"),
        bi(
          "• “The window broke by the boy” → The window was broken by the boy.\n• “She asked where was I” → She asked where I was.\n• “The man who he lives here” → The man who lives here. (do not repeat the subject)\n• “He said me” → He told me / He said to me.",
          "• “The window broke by the boy” → The window was broken by the boy.\n• “She asked where was I” → She asked where I was.\n• “The man who he lives here” → The man who lives here. (эзнийг давтахгүй)\n• “He said me” → He told me / He said to me.",
        ),
      ),
    ],
    vocabulary: [
      w("passive", "пэсив", "a form where the action is the focus", "идэвхгүй хэв"),
      w("reported speech", "рипортид спийч", "telling what someone said", "шууд бус яриа"),
      w("relative clause", "рэлэтив клоз", "a clause that describes a noun", "тодотгол өгүүлбэр"),
      w("subject", "сабжэкт", "the person or thing doing the action", "эзэн"),
      w("object", "обжэкт", "the person or thing receiving the action", "додоо"),
      w("tense", "тэнс", "the form of a verb showing time", "цаг"),
      w("sentence", "сэнтэнс", "a group of words with a full meaning", "өгүүлбэр"),
      w("mistake", "мистэйк", "an error", "алдаа"),
    ],
    examples: [
      ex("The letter was sent last week.", "зэ лэтэр воз сэнт ласт уийк", "Захидлыг өнгөрсөн долоо хоногт илгээсэн."),
      ex("He said he had already eaten.", "хи сэд хи хэд олрэди ийтэн", "Тэр аль хэдийн хоолоо идсэн гэж хэлсэн."),
      ex("The teacher who taught me English has retired.", "зэ тийчэр ху тот ми инглиш хэз ритайэрд", "Надад англи хэл заасан багш тэтгэвэрт гарсан."),
      ex("She asked me whether I had finished.", "ши аскт ми уэзэр ай хэд финишт", "Тэр надаас дууссан эсэхийг асуусан."),
    ],
    quiz: quiz([
      q("q1", bi("Choose the correct sentence.", "Зөв өгүүлбэрийг сонго."), [bi("The car was repair yesterday.", "The car was repair yesterday."), bi("The car was repaired yesterday.", "The car was repaired yesterday."), bi("The car repaired yesterday.", "The car repaired yesterday.")], 1),
      q("q2", bi("“I can swim.” → He said he ___ swim.", "“I can swim.” → He said he ___ swim."), [bi("can", "can"), bi("could", "could"), bi("would", "would")], 1),
      q("q3", bi("The girl ___ sits next to me is Dulmaa.", "The girl ___ sits next to me is Dulmaa."), [bi("who", "who"), bi("whose", "whose"), bi("where", "where")], 0),
      q("q4", bi("She asked me ___.", "She asked me ___."), [bi("where did I live", "where did I live"), bi("where I lived", "where I lived"), bi("where do I live", "where do I live")], 1),
    ]),
  },
);

const writingOpinion = lesson(
  "writing-an-opinion-essay",
  bi("Writing: An opinion paragraph", "Бичих: Үзэл бодлын эссэ"),
  bi("Plan and write a short, clear opinion text with reasons and examples.", "Шалтгаан, жишээтэй, товч, тодорхой үзэл бодлын текст төлөвлөж бичих."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("A simple structure", "Энгийн бүтэц"),
        bi(
          "1. Introduction: say the topic and your opinion. (In my opinion, students should learn a second language.)\n2. Reason 1 + example: First of all, … For example, …\n3. Reason 2 + example: Another reason is that… For instance, …\n4. Other view: Some people argue that… However, …\n5. Conclusion: To sum up, / In conclusion, I believe that…\n\nUse linking words (although, however, because of, so, therefore) and keep paragraphs short.",
          "1. Оршил: сэдэв ба өөрийн үзэл бодлыг хэл. (In my opinion, students should learn a second language. — Миний бодлоор оюутнууд хоёр дахь хэлийг сурах ёстой.)\n2. Шалтгаан 1 + жишээ: First of all, … For example, …\n3. Шалтгаан 2 + жишээ: Another reason is that… For instance, …\n4. Нөгөө тал: Some people argue that… (Зарим хүн … гэж маргадаг.) However, …\n5. Дүгнэлт: To sum up, / In conclusion, I believe that…\n\nХолбоос үг (although, however, because of, so, therefore) хэрэглэж, догол мөрийг богино байлга.",
        ),
      ),
      text(
        bi("Model paragraph", "Загвар догол мөр"),
        bi(
          "In my opinion, children should learn English at primary school. First of all, young children learn languages quickly. For example, my cousin, who started at seven, now speaks fluently. Another reason is that English is used in many jobs, so it gives students more opportunities. Some people argue that children are too busy. However, a short lesson every day is not too much. In conclusion, I believe that early English lessons help children for the rest of their lives.",
          "In my opinion, children should learn English at primary school. First of all, young children learn languages quickly. For example, my cousin, who started at seven, now speaks fluently. Another reason is that English is used in many jobs, so it gives students more opportunities. Some people argue that children are too busy. However, a short lesson every day is not too much. In conclusion, I believe that early English lessons help children for the rest of their lives.\n\n(Орчуулга: Миний бодлоор хүүхдүүд бага сургуулиасаа англи хэл сурах ёстой. Нэгдүгээрт, багачууд хэлийг хурдан сурдаг. Жишээ нь, долоон настайгаасаа эхэлсэн миний үеэл одоо чөлөөтэй ярьдаг. Хоёрдугаарт, англи хэл олон ажилд хэрэглэгддэг тул суралцагчдад илүү боломж олгодог. Зарим хүн хүүхдүүд хэт завгүй гэж маргадаг. Гэвч өдөр бүр богино хичээл тийм ч их биш. Дүгнэж хэлбэл, эрт эхэлсэн англи хэлний хичээл хүүхдэд бүх насаар нь тус болно гэж би үздэг.)",
        ),
      ),
    ],
    vocabulary: [
      w("in conclusion", "ин кэнклужэн", "finally, to finish", "дүгнэж хэлбэл"),
      w("first of all", "фөрст оф ол", "to begin with", "нэгдүгээрт"),
      w("for example", "фор игзампл", "to give an example", "жишээ нь"),
      w("another reason", "эназэр рийзэн", "a second point", "өөр нэг шалтгаан"),
      w("some people argue", "сам пийпл аргью", "introducing the other side", "зарим хүн маргадаг"),
      w("opportunity", "опэтьюнити", "a chance to do something", "боломж"),
      w("topic sentence", "топик сэнтэнс", "the main idea of a paragraph", "гол санаа бүхий өгүүлбэр"),
      w("paragraph", "пэрэграф", "a group of sentences on one idea", "догол мөр"),
    ],
    examples: [
      ex("In my opinion, public transport should be free.", "ин май эпиниэн, паблик трэнспорт шүд би фри", "Миний бодлоор нийтийн тээвэр үнэгүй байх ёстой."),
      ex("First of all, it would reduce traffic.", "фөрст оф ол, ит вүд ридьюс трэфик", "Нэгдүгээрт, энэ нь түгжрэлийг бууруулна."),
      ex("Some people argue that it is too expensive.", "сам пийпл аргью зэт ит из ту икспэнсив", "Зарим хүн энэ нь хэтэрхий үнэтэй гэж маргадаг."),
      ex("To sum up, the benefits are greater than the costs.", "ту сам ап, зэ бэнэфитс ар грэйтэр зэн зэ костс", "Дүгнэж хэлбэл, ашиг нь зардлаасаа их."),
    ],
    quiz: quiz([
      q("q1", bi("Which phrase starts the conclusion?", "Аль хэллэг дүгнэлтийг эхлүүлдэг вэ?"), [bi("For example,", "For example,"), bi("In conclusion,", "In conclusion,"), bi("Another reason is", "Another reason is")], 1),
      q("q2", bi("“For instance” is used to…", "“For instance” нь …-д хэрэглэгдэнэ."), [bi("give an example", "жишээ өгөх"), bi("end the essay", "эссэг төгсгөх"), bi("disagree", "эсэргүүцэх")], 0),
      q("q3", bi("A good opinion paragraph has…", "Сайн эссэд…"), [bi("only your opinion", "зөвхөн таны үзэл бодол"), bi("reasons and examples", "шалтгаан, жишээ"), bi("only questions", "зөвхөн асуулт")], 1),
    ]),
  },
);

const practiceConversation = lesson(
  "conversation-planning-a-weekend",
  bi("Conversation: Planning a weekend", "Харилцан яриа: Амралтын өдрийг төлөвлөх"),
  bi("Use modals, conditionals and reported speech in a natural conversation.", "Модал, нөхцөл, шууд бус ярианы бүтцийг ярианд байгалийн байдлаар хэрэглэх."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Anu: Have you decided what to do this weekend?\nOyuna: Not yet. Hanna said there might be a concert in the park, but I'm not sure.\nAnu: I checked the website. The concert has been cancelled because of the weather forecast.\nOyuna: What a pity! If it didn't rain so often, we could do more outdoors.\nAnu: We could go to the new museum, which opened last month. I've heard it's excellent.\nOyuna: Good idea. Do we have to book tickets in advance?\nAnu: Probably. Unless we book online, we might have to queue for an hour.\nOyuna: Then let's book now, shall we? My brother told me the café there is very good, too.\nAnu: Perfect. I'll send you the link.",
          "Анү: Энэ амралтын өдөр юу хийхээ шийдсэн үү?\nОюуна: Хараахан үгүй. Ханна цэцэрлэгт хүрээлэнд концерт болж магадгүй гэж хэлсэн ч би итгэлгүй байна.\nАнү: Би вэбсайтыг шалгасан. Цаг агаарын урьдчилсан мэдээнээс болж концертыг цуцалсан байна.\nОюуна: Хөөрхий дээ! Бороо ингэтлээ олонтоо ормооргүй юм бол гадаа илүү их зүйл хийж чадах байсан.\nАнү: Өнгөрсөн сард нээгдсэн шинэ музей рүү явж болох юм. Маш сайн гэж сонссон.\nОюуна: Сайн санаа. Билетээ урьдчилан захиалах ёстой юу?\nАнү: Магадгүй. Онлайнаар захиалахгүй бол нэг цаг дараалах хэрэг гарч магадгүй.\nОюуна: Тэгвэл одоо захиалъя, за юу? Ах маань тэндхийн кафе ч маш сайн гэж хэлсэн.\nАнү: Төгс. Холбоосыг чинь илгээнэ.",
        ),
      ),
      note(bi("Find: reported speech (said there might be…), passive (has been cancelled), second conditional, relative clause (which opened…), unless, shall we?", "Ол: шууд бус яриа (said there might be…), идэвхгүй хэв (has been cancelled), хоёрдугаар нөхцөл, тодотгол (which opened…), unless, shall we?")),
    ],
    vocabulary: [
      w("decide", "дисайд", "to make a choice", "шийдэх"),
      w("cancel", "кэнсэл", "to say that an event will not happen", "цуцлах"),
      w("forecast", "форкаст", "a prediction, especially for weather", "урьдчилсан мэдээ"),
      w("outdoors", "аутдорз", "outside, not in a building", "гадаа"),
      w("in advance", "ин эдванс", "before the time", "урьдчилан"),
      w("book", "бүк", "to reserve", "захиалах"),
      w("pity", "пити", "a sad situation", "харамсалтай зүйл"),
      w("excellent", "эксэлэнт", "very good", "маш сайн"),
    ],
    examples: [
      ex("The concert has been cancelled.", "зэ консэрт хэз бийн кэнсэлд", "Концертыг цуцалсан."),
      ex("If it didn't rain so much, we could go out more.", "иф ит диднт рэйн соу мач, уи күд гоу аут мор", "Бороо ингэтлээ ормооргүй бол бид илүү гадуур явж чадах байсан."),
      ex("Do we have to book in advance?", "ду уи хэв ту бүк ин эдванс?", "Бид урьдчилан захиалах ёстой юу?"),
      ex("Let's book now, shall we?", "лэтс бүк нау, шэл уи?", "Одоо захиалъя, за юу?"),
    ],
    quiz: quiz([
      q("q1", bi("Why was the concert cancelled?", "Концертыг яагаад цуцалсан бэ?"), [bi("Because of the weather forecast", "Цаг агаарын мэдээнээс болж"), bi("Because of tickets", "Билетээс болж"), bi("Because of a strike", "Ажил хаялтаас болж")], 0),
      q("q2", bi("What do they decide to visit?", "Тэд юу үзэхээр шийдсэн бэ?"), [bi("A park", "Цэцэрлэгт хүрээлэн"), bi("A new museum", "Шинэ музей"), bi("A cinema", "Кино театр")], 1),
      q("q3", bi("“Unless we book online, we might have to queue.” means…", "“Unless we book online, we might have to queue.” гэдэг нь…"), [bi("If we don't book online, we might queue", "Онлайнаар захиалахгүй бол дараалах хэрэгтэй болж магадгүй"), bi("We always queue", "Бид үргэлж дараалдаг"), bi("We will book in person", "Бид биечлэн захиална")], 0),
    ]),
  },
);

const assessmentQuestions = quiz(
  [
    q("q1", bi("I ___ TV when the lights went out.", "I ___ TV when the lights went out."), [bi("watched", "watched"), bi("was watching", "was watching"), bi("have watched", "have watched")], 1),
    q("q2", bi("She ___ in Darkhan, but now she lives in Ulaanbaatar.", "She ___ in Darkhan, but now she lives in Ulaanbaatar."), [bi("is used to live", "is used to live"), bi("used to live", "used to live"), bi("uses to live", "uses to live")], 1),
    q("q3", bi("How long ___ English?", "How long ___ English?"), [bi("do you learn", "do you learn"), bi("did you learn", "did you learn"), bi("have you been learning", "have you been learning")], 2),
    q("q4", bi("If it ___ tomorrow, we'll cancel the picnic.", "If it ___ tomorrow, we'll cancel the picnic."), [bi("rains", "rains"), bi("will rain", "will rain"), bi("rained", "rained")], 0),
    q("q5", bi("If I ___ more money, I would buy a flat.", "If I ___ more money, I would buy a flat."), [bi("have", "have"), bi("had", "had"), bi("would have", "would have")], 1),
    q("q6", bi("This bridge ___ in 1998.", "This bridge ___ in 1998."), [bi("built", "built"), bi("was built", "was built"), bi("is building", "is building")], 1),
    q("q7", bi("“I'm busy.” → She said she ___ busy.", "“I'm busy.” → She said she ___ busy."), [bi("was", "was"), bi("is", "is"), bi("has been", "has been")], 0),
    q("q8", bi("The man ___ lives next door is a pilot.", "The man ___ lives next door is a pilot."), [bi("which", "which"), bi("who", "who"), bi("whose", "whose")], 1),
    q("q9", bi("He's not answering. He ___ be asleep.", "He's not answering. He ___ be asleep."), [bi("must", "must"), bi("mustn't", "mustn't"), bi("can't to", "can't to")], 0),
    q("q10", bi("___ it was cold, we went swimming.", "___ it was cold, we went swimming."), [bi("Despite", "Despite"), bi("Because", "Because"), bi("Although", "Although")], 2),
  ],
  70,
);

const b1Assessment = lesson(
  "b1-assessment",
  bi("B1 Assessment", "B1 түвшний шалгалт"),
  bi("Ten questions on the main grammar and vocabulary of the B1 course.", "B1 курсийн гол дүрэм, үгийн сангийн арван асуулт."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Before you start", "Эхлэхийн өмнө"),
        bi(
          "This assessment checks the main points of B1: past tenses, present perfect, conditionals, the passive, reported speech, relative clauses, modals of deduction and linking words. Read each question carefully. You need 70% to pass. If you don't pass, review the lessons and try again.",
          "Энэ шалгалт B1 түвшний гол зүйлсийг шалгана: өнгөрсөн цагууд, present perfect, нөхцөл, идэвхгүй хэв, шууд бус яриа, тодотгол, таамаглалын модал, холбоос үгс. Асуулт бүрийг анхааралтай унш. Тэнцэхэд 70% хэрэгтэй. Тэнцэхгүй бол хичээлүүдээ давтаад дахин оролд.",
        ),
      ),
    ],
    vocabulary: [
      w("assessment", "эсэсмэнт", "a test of what you know", "шалгалт, үнэлгээ"),
      w("review", "ривью", "to look at again to remember", "давтах"),
      w("progress", "проугрэс", "improvement over time", "ахиц"),
      w("pass", "пас", "to succeed in a test", "тэнцэх"),
      w("score", "скор", "the number of points you get", "оноо"),
      w("confident", "конфидэнт", "sure of yourself", "итгэлтэй"),
      w("advanced", "эдванст", "at a higher level", "ахисан"),
      w("achieve", "эчийв", "to succeed in doing", "биелүүлэх, хүрэх"),
    ],
    examples: [
      ex("I have made a lot of progress this year.", "айв мэйд э лот оф проугрэс зис йиэр", "Би энэ жил маш их ахиц гаргасан."),
      ex("She passed the test with a high score.", "ши паст зэ тэст уиз э хай скор", "Тэр шалгалтыг өндөр оноотой давсан."),
      ex("Review the lessons before you try again.", "ривью зэ лэсэнз бифор ю трай эгэн", "Дахин оролдохоосоо өмнө хичээлүүдээ давт."),
    ],
    quiz: assessmentQuestions,
  },
);

export const englishB1Part2: Module[] = [
  mod(6, "media-and-news", bi("Media and news", "Хэвлэл мэдээлэл"), bi("News vocabulary, the past passive, reported statements, reported questions and a news reading.", "Мэдээний үгс, өнгөрсөн цагийн идэвхгүй хэв, шууд бус яриа, шууд бус асуулт, мэдээ унших."), [newsVocab, passivePast, reportedStatements, reportedQuestions, readingNews]),
  mod(7, "technology", bi("Technology", "Технологи"), bi("Technology vocabulary, relative clauses, whose, modals of deduction and a tech support call.", "Технологийн үгс, тодотгол өгүүлбэр, whose, таамаглалын модал, техникийн тусламжийн яриа."), [techVocab, definingRelative, nonDefining, deduction, techConversation]),
  mod(8, "education-and-learning", bi("Education and learning", "Боловсрол ба суралцахуй"), bi("Education vocabulary, phrasal verbs, too / enough / so / such, wishes and regrets, and studying abroad.", "Боловсролын үгс, phrasal verb, too / enough / so / such, хүсэл ба харамсал, гадаадад суралцах нь."), [eduVocab, studyPhrasals, tooEnough, wishLesson, readingAbroad]),
  mod(9, "culture-and-society", bi("Culture and society", "Соёл ба нийгэм"), bi("Customs, rules and permission, linking ideas, giving opinions with question tags, and culture shock.", "Заншил, дүрэм ба зөвшөөрөл, санааг холбох, үзэл бодол ба question tag, соёлын цочрол."), [customs, obligation, contrasts, opinions, cultureConversation]),
  mod(10, "review-and-assessment", bi("Review, practice and assessment", "Давтлага, дадлага ба шалгалт", ), bi("Review tenses, conditionals and structures; write an opinion paragraph; take the B1 assessment.", "Цаг, нөхцөл, бүтцийг давтах; үзэл бодлын эссэ бичих; B1 шалгалт өгөх."), [reviewTenses, reviewStructures, writingOpinion, practiceConversation, b1Assessment]),
];
