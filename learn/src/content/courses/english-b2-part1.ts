import type { Lesson, Module, Bi } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/* English — B2 (Upper intermediate), for Mongolian speakers. Modules 1–5. DRAFT, unpublished until reviewed by an English teacher. */

const mod = (number: number, slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number, title, summary, lessons });

/** Same text in both languages (English answer options, gap-fill prompts). */
const s = (t: string): Bi => bi(t, t);

/* ───────────── Module 1: Identity and personality ───────────── */

const personalityAdjectives = lesson(
  "b2-personality-adjectives",
  bi("Describing personality in depth", "Зан чанарыг нарийвчлан тодорхойлох"),
  bi("Go beyond “nice” and “kind”: describe character with precise, natural adjectives.", "“Nice”, “kind” гэхээс цаашилж, зан чанарыг үнэн зөв, байгалийн үгээр тодорхойлох."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Positive and negative shades", "Эерэг, сөрөг өнгө аяс"),
        bi(
          "At B2 you should be able to describe people precisely. Positive: easy-going (relaxed, not easily upset), generous (gives freely), reliable (you can depend on them), imaginative (full of new ideas), down-to-earth (practical and honest, not showing off). Negative: bossy (always giving orders), stubborn (refuses to change their mind), moody (changes mood quickly), arrogant (thinks they are better than others), insecure (not confident).\n\nMany adjectives are close in meaning but different in feeling. Confident is positive; arrogant is negative. Thrifty is positive; stingy is negative. Determined is positive; stubborn is negative. Choose carefully, because the word shows your opinion.",
          "B2 түвшинд хүнийг нарийн тодорхойлж чаддаг байх хэрэгтэй. Эерэг: easy-going (тайван, амархан бухимддаггүй), generous (өгөөмөр), reliable (найдвартай), imaginative (шинэ санаатай, төсөөлөл сайтай), down-to-earth (бодитой, шулуун, овоорохгүй). Сөрөг: bossy (тушаах дуртай), stubborn (зөрүү, бодлоо өөрчилдөггүй), moody (сэтгэл санаа нь хурдан хувирдаг), arrogant (бусдаас илүү гэж боддог, ихэмсэг), insecure (өөртөө итгэлгүй).\n\nЗарим үг утгаараа ойролцоо ч өнгө аяс нь өөр. Confident (өөртөө итгэлтэй) эерэг, arrogant (ихэмсэг) сөрөг. Thrifty (хэмнэлттэй) эерэг, stingy (харамч) сөрөг. Determined (шийдэмгий) эерэг, stubborn (зөрүү) сөрөг. Үг сонгохдоо болгоомжил, учир нь үг чинь таны үзэл бодлыг илтгэнэ.",
        ),
      ),
      text(
        bi("Intensifiers and softeners", "Хүчитгэх ба зөөллөх үгс"),
        bi(
          "Use extremely, remarkably or incredibly with strong feelings: She is remarkably generous. To criticise politely, soften: He can be a bit stubborn at times. She tends to be rather moody. Avoid saying “He is bad.” Say: He isn't the easiest person to work with.\n\nUseful structures: He comes across as arrogant, but he's actually shy. (comes across as = gives the impression of). She strikes me as a very reliable person. (strikes me as = my impression is).",
          "Хүчтэй мэдрэмжтэй хамт extremely, remarkably, incredibly хэрэглэнэ: She is remarkably generous. (Тэр гайхалтай өгөөмөр.) Эелдгээр шүүмжлэхдээ зөөллөнө: He can be a bit stubborn at times. (Тэр заримдаа жаахан зөрүү.) She tends to be rather moody. “He is bad.” гэхийн оронд: He isn't the easiest person to work with. (Түүнтэй ажиллахад амар хүн биш.)\n\nХэрэгтэй бүтэц: He comes across as arrogant, but he's actually shy. (comes across as = ... гэсэн сэтгэгдэл төрүүлэх. Тэр ихэмсэг мэт харагдах ч үнэндээ ичимхий.) She strikes me as a very reliable person. (strikes me as = надад ... мэт санагддаг.)",
        ),
      ),
      note(bi("Add -ness to make nouns: generosity, stubbornness, arrogance, insecurity. Careful: reliable → reliability.", "Нэр үг болгоход: generosity, stubbornness, arrogance, insecurity. Анхаар: reliable → reliability.")),
    ],
    vocabulary: [
      w("easy-going", "ийзи-гоуин", "relaxed and not easily upset", "тайван, зөөлөн зантай"),
      w("down-to-earth", "даун-ту-өрс", "practical, honest, not showing off", "бодитой, даруу"),
      w("stubborn", "стабэн", "refusing to change your mind", "зөрүү, ажилгүй"),
      w("moody", "мүүди", "with feelings that change quickly", "сэтгэл санаа нь хувирамтгай"),
      w("arrogant", "эрэгэнт", "thinking you are better than others", "ихэмсэг"),
      w("insecure", "инсикьюр", "lacking confidence", "өөртөө итгэлгүй"),
      w("thrifty", "срифти", "careful with money in a sensible way", "хэмнэлттэй"),
      w("stingy", "стинжи", "unwilling to spend money (negative)", "харамч"),
      w("come across as", "кам экрос эз", "to give a certain impression", "... мэт сэтгэгдэл төрүүлэх"),
    ],
    examples: [
      ex("My grandfather is stubborn, but he is also incredibly generous.", "май грэндфаазэр из стабэн, бат хи из олсоу инкрэдэбли жэнэрэс", "Өвөө маань зөрүү ч гэсэн гайхалтай өгөөмөр."),
      ex("She comes across as arrogant, but she's just insecure.", "ши камз экрос эз эрэгэнт, бат ши жаст инсикьюр", "Тэр ихэмсэг мэт харагддаг ч үнэндээ өөртөө итгэлгүй."),
      ex("He strikes me as a down-to-earth person.", "хи страйкс ми эз э даун-ту-өрс пөрсэн", "Тэр надад даруу, бодитой хүн мэт санагддаг."),
      ex("I'm thrifty, not stingy: I just don't waste money.", "айм срифти, нот стинжи: ай жаст доунт уэйст мани", "Би хэмнэлттэй болохоос харамч биш, зүгээр л мөнгөө үрдэггүй."),
    ],
    quiz: quiz([
      q("q1", bi("A person who gives freely is…", "Өгөөмөрөөр өгдөг хүн бол…"), [s("stingy"), s("generous"), s("moody")], 1),
      q("q2", bi("Which word is negative?", "Аль үг сөрөг утгатай вэ?"), [s("thrifty"), s("determined"), s("arrogant")], 2),
      q("q3", bi("He ___ as shy at first, but he is very sociable.", "He ___ as shy at first, but he is very sociable."), [s("comes across"), s("looks after"), s("takes after")], 0),
      q("q4", bi("Which is the most polite way to criticise?", "Хамгийн эелдэг шүүмжлэл аль нь вэ?"), [s("He is awful."), s("He is bad."), s("He isn't the easiest person to work with.")], 2),
    ]),
  },
);

const narrativePast = lesson(
  "b2-narrative-tenses",
  bi("Narrative tenses: telling a story", "Өгүүлэмжийн цагууд: түүх ярих"),
  bi("Combine past simple, past continuous and past perfect to tell clear, interesting stories.", "Past simple, past continuous, past perfect-ийг хослуулан тод, сонирхолтой түүх ярих."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Three tenses, three jobs", "Гурван цаг, гурван үүрэг"),
        bi(
          "Good stories use several past tenses together. Past simple gives the main events in order: I opened the door and saw a letter. Past continuous sets the scene or shows an action in progress: It was raining and people were hurrying home. Past perfect shows something that happened before the main story: I realised I had left my keys at work.\n\nCompare: When I arrived, the film started. (first I arrived, then it began) / When I arrived, the film had started. (it began before I arrived). One small tense changes the whole order of events.",
          "Сайн түүхэнд өнгөрсөн цагийн хэд хэдэн хэлбэрийг хамт хэрэглэнэ. Past simple гол үйл явдлыг дарааллаар нь өгнө: I opened the door and saw a letter. (Хаалга нээгээд захидал харсан.) Past continuous дэвсгэр дүрслэх буюу үргэлжилж байсан үйлийг заана: It was raining and people were hurrying home. (Бороо орж, хүмүүс гэр лүүгээ яарч байсан.) Past perfect гол түүхээс өмнө болсон зүйлийг заана: I realised I had left my keys at work. (Түлхүүрээ ажил дээрээ орхисноо ойлгосон.)\n\nХарьцуул: When I arrived, the film started. (эхлээд би ирсэн, дараа нь кино эхэлсэн) / When I arrived, the film had started. (кино би ирэхээс өмнө эхэлсэн байсан). Нэг цагийн ялгаа үйл явдлын дарааллыг бүрэн өөрчилнө.",
        ),
      ),
      text(
        bi("Linking the story", "Түүхийг холбох үгс"),
        bi(
          "Use time words to guide the listener: at first, then, after that, by then, meanwhile, eventually, in the end, suddenly. While goes with continuous: While I was waiting, I read a book. As soon as / after / by the time often go with past perfect: By the time we got there, everyone had left.\n\nFor a dramatic moment use past continuous + past simple: I was crossing the street when a car stopped suddenly. The long action is continuous, the short interruption is simple.",
          "Сонсогчийг дагуулахын тулд цагийн үг хэрэглэ: at first (эхэндээ), then, after that (үүний дараа), by then (тэр үед), meanwhile (энэ хооронд), eventually (эцэст нь), in the end, suddenly (гэнэт). While нь continuous-тай хамт: While I was waiting, I read a book. As soon as / after / by the time ихэвчлэн past perfect-тэй: By the time we got there, everyone had left. (Бид очиход хүн бүр явчихсан байсан.)\n\nХурцадмал агшинд past continuous + past simple: I was crossing the street when a car stopped suddenly. Урт үйл continuous, богино тасалдуулсан үйл simple байна.",
        ),
      ),
      note(bi("Stative verbs (know, want, believe) usually avoid the continuous form: I knew him, not I was knowing him.", "Төлөв заасан үйл үг (know, want, believe) ихэвчлэн continuous болдоггүй: I knew him, I was knowing him биш.")),
    ],
    vocabulary: [
      w("at first", "эт фөрст", "in the beginning", "эхэндээ"),
      w("meanwhile", "мийнуайл", "at the same time, elsewhere", "энэ хооронд"),
      w("eventually", "ивэнчуэли", "after a long time, finally", "эцэст нь, хэсэг хугацааны дараа"),
      w("by the time", "бай зэ тайм", "before or at that moment", "... гэхэд"),
      w("realise", "риэлайз", "to understand suddenly", "ухаарах"),
      w("notice", "ноутис", "to see or become aware of", "анзаарах"),
      w("suddenly", "садэнли", "very quickly and unexpectedly", "гэнэт"),
      w("in the end", "ин зи энд", "finally, after everything", "эцсийн дүндээ"),
    ],
    examples: [
      ex("When I got to the station, the train had already left.", "уэн ай гот ту зэ стэйшэн, зэ трэйн хэд олрэди лэфт", "Би буудал дээр очиход галт тэрэг аль хэдийн явчихсан байсан."),
      ex("We were walking home when it suddenly started to snow.", "уи вөр уокин хоум уэн ит садэнли стартид ту сноу", "Бид гэр лүүгээ алхаж байтал гэнэт цас орж эхэлсэн."),
      ex("She realised she had been wearing the wrong shoes all day.", "ши риэлайзд ши хэд бин уэйринг зэ рон шүүз ол дэй", "Тэр өдөржин буруу гутал өмссөнөө ухаарсан."),
      ex("By the time the ambulance came, he had recovered.", "бай зэ тайм зи эмбьюлэнс кэйм, хи хэд рикавэрд", "Түргэн тусламж ирэх үед тэр аль хэдийн сэрүүн болчихсон байсан."),
    ],
    quiz: quiz([
      q("q1", bi("When we arrived, the concert ___ (it began earlier).", "When we arrived, the concert ___ (it began earlier)."), [s("started"), s("had started"), s("was starting")], 1),
      q("q2", bi("I ___ dinner when the phone rang.", "I ___ dinner when the phone rang."), [s("was cooking"), s("had cooked"), s("cook")], 0),
      q("q3", bi("Which tense shows an earlier past event?", "Аль цаг өмнө болсон үйлийг заадаг вэ?"), [s("past simple"), s("past perfect"), s("past continuous")], 1),
      q("q4", bi("By the time he called, I ___ asleep.", "By the time he called, I ___ asleep."), [s("fell"), s("was falling"), s("had fallen")], 2, bi("Falling asleep happened before he called.", "Нойрмоглох нь түүнийг залгахаас өмнө болсон.")),
    ]),
  },
);

const pastPerfectContinuous = lesson(
  "b2-past-perfect-continuous",
  bi("Past perfect continuous", "Past perfect continuous"),
  bi("Explain the reason for a past situation by showing an activity that had been going on.", "Өнгөрсөн нөхцөлийн шалтгааныг урьд нь үргэлжилж байсан үйлээр тайлбарлах."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Form and meaning", "Бүтэц ба утга"),
        bi(
          "Form: had + been + verb-ing. It looks back from a point in the past at an activity that had continued up to it, often with a result we can still see then. When she opened the door, her hands were covered in flour. She had been baking all morning.\n\nWe often use it to explain a cause: His eyes were red because he had been crying. The ground was wet. It had been raining. Questions: How long had you been waiting? Negatives: I hadn't been sleeping well, so I felt exhausted.",
          "Бүтэц: had + been + үйл үг-ing. Өнгөрсөн нэг агшнаас эргэж харахад тэр хүртэл үргэлжилж байсан үйлийг заана, ихэнхдээ тэр үед харагдаж байсан үр дүнтэй. When she opened the door, her hands were covered in flour. She had been baking all morning. (Тэр хаалга нээхэд гар нь гурилтай байв. Өглөөжин боов хийж байсан.)\n\nШалтгаан тайлбарлахад их хэрэглэнэ: His eyes were red because he had been crying. (Нүд нь улайсан, учир нь уйлж байсан.) The ground was wet. It had been raining. Асуулт: How long had you been waiting? Үгүйсгэл: I hadn't been sleeping well, so I felt exhausted.",
        ),
      ),
      text(
        bi("Past perfect simple or continuous?", "Past perfect simple үү, continuous уу?"),
        bi(
          "Continuous focuses on the activity and its duration: I had been reading for two hours. Simple focuses on completion or result: I had read three chapters. Compare: She had been painting the room (maybe not finished) / She had painted the room (finished).\n\nWith for and since: They had been living there for ten years when the factory closed. Stative verbs (know, belong, like) stay simple: I had known him for years.",
          "Continuous нь үйл ба түүний үргэлжлэх хугацаанд анхаарна: I had been reading for two hours. (Хоёр цаг уншиж байсан.) Simple нь дууссан байдал, үр дүнд анхаарна: I had read three chapters. (Гурван бүлэг уншиж дууссан.) Харьцуул: She had been painting the room (магадгүй дуусаагүй) / She had painted the room (дууссан).\n\nFor, since-тэй: They had been living there for ten years when the factory closed. (Үйлдвэр хаагдахад тэд тэнд арван жил амьдарч байсан.) Төлөв заасан үйл (know, belong, like) simple хэвээр үлдэнэ: I had known him for years.",
        ),
      ),
    ],
    vocabulary: [
      w("exhausted", "игзостид", "extremely tired", "туйлын ядарсан"),
      w("flour", "флауэр", "powder used for making bread and cakes", "гурил"),
      w("cause", "коз", "the reason something happens", "шалтгаан"),
      w("result", "ризалт", "what happens because of something", "үр дүн"),
      w("duration", "дьюрэйшэн", "how long something lasts", "үргэлжлэх хугацаа"),
      w("go on", "гоу он", "to continue", "үргэлжлэх"),
      w("work out", "уөрк аут", "to exercise, or to solve something", "дасгал хийх; шийдэх"),
      w("tidy up", "тайди ап", "to make a place neat", "цэвэрлэж эмхлэх"),
    ],
    examples: [
      ex("He was out of breath because he had been running.", "хи воз аут оф брэс бикоз хи хэд бин рэнинг", "Тэр гүйсэн учраас амьсгаадаж байв."),
      ex("How long had you been waiting when the bus finally came?", "хау лонг хэд ю бин уэйтинг уэн зэ бас файнэли кэйм?", "Автобус эцэст нь ирэхэд та хэр удаан хүлээсэн байсан бэ?"),
      ex("We hadn't been getting along well before the holiday.", "уи хэднт бин гэтинг элонг уэл бифор зэ холидэй", "Амралтаас өмнө бид сайн нийцэхгүй байсан."),
      ex("I had been working there for five years when I resigned.", "ай хэд бин уөркинг зэр фор файв йиэз уэн ай ризайнд", "Би тэнд таван жил ажилласны дараа огцорсон."),
    ],
    quiz: quiz([
      q("q1", bi("Her eyes were red. She ___.", "Her eyes were red. She ___."), [s("had been crying"), s("was cried"), s("has cried")], 0),
      q("q2", bi("Which sentence stresses the result?", "Аль өгүүлбэр үр дүнг онцолж байна вэ?"), [s("I had been writing emails."), s("I had written ten emails."), s("I was writing emails.")], 1),
      q("q3", bi("They ___ for an hour when the bus arrived.", "They ___ for an hour when the bus arrived."), [s("were waiting"), s("had been waiting"), s("had waited since")], 1),
      q("q4", bi("Which verb normally stays simple?", "Аль үйл үг simple хэвээр үлддэг вэ?"), [s("run"), s("work"), s("know")], 2),
    ]),
  },
);

const identityVocab = lesson(
  "b2-identity-and-belonging",
  bi("Identity, culture and belonging", "Өвөрмөц төрх, соёл ба харьяалагдах мэдрэмж"),
  bi("Talk about who you are: background, values, traditions and how you see yourself.", "Өөрийгөө хэн бэ гэдгийг ярих: гарал үүсэл, үнэт зүйл, уламжлал."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Words for identity", "Өвөрмөц төрхийн үгс"),
        bi(
          "Your background is where you come from and how you were brought up. Your heritage is the traditions and history passed down in your family or nation. Your values are the beliefs that guide you, such as honesty or respect for elders. Belonging means feeling you are part of a group. A mix of influences shapes who you are: family, education, friends, the place you grew up.\n\nUseful verbs: grow up, be brought up, take after (be like a parent), pass down, hold on to (keep), fit in (be accepted by a group), stand out (be noticeable).",
          "Background нь хаанаас гаралтай, хэрхэн хүмүүжсэн тань. Heritage нь гэр бүл, үндэстэнд өвлөгдөн ирсэн уламжлал, түүх. Values нь таныг чиглүүлдэг итгэл үнэмшил, жишээлбэл үнэнч байдал, настай хүнийг хүндлэх. Belonging нь нэг бүлгийн гишүүн гэсэн мэдрэмж. Гэр бүл, боловсрол, найз нөхөд, өссөн газар зэрэг олон нөлөө таныг бүрдүүлдэг.\n\nХэрэгтэй үйл үг: grow up (өсөх), be brought up (хүмүүжих), take after (аав ээжтэйгээ адилхан болох), pass down (өвлүүлэх), hold on to (хадгалж үлдэх), fit in (бүлэгт зохицох), stand out (ялгарах).",
        ),
      ),
      text(
        bi("Talking about yourself", "Өөрийнхөө тухай ярих"),
        bi(
          "Phrases: I was brought up in the countryside, so I'm used to open space. I take after my mother: we're both quite outspoken. Moving abroad made me more aware of my own culture. I sometimes feel torn between two worlds. It took me a while to fit in.\n\nIn discussion, give opinions with balance: In my view, traditions matter, but they shouldn't stop people from changing. Some people believe language is the core of identity, while others argue that shared values count more.",
          "Хэллэг: I was brought up in the countryside, so I'm used to open space. (Би хөдөө хүмүүжсэн болохоор задгай орон зайд дассан.) I take after my mother: we're both quite outspoken. (Би ээжтэйгээ адилхан, хоёулаа нэлээд шулуун үгтэй.) Moving abroad made me more aware of my own culture. (Гадаадад нүүсэн нь миний соёлоо илүү мэдрэхэд тусалсан.) I sometimes feel torn between two worlds. (Заримдаа хоёр ертөнцийн дунд тасран байгаа юм шиг санагддаг.) It took me a while to fit in.\n\nХэлэлцүүлэгт үзэл бодлоо тэнцвэртэй илэрхийл: In my view, traditions matter, but they shouldn't stop people from changing. Зарим хүн хэл бол өвөрмөц төрхийн цөм гэж үздэг бол бусад нь нийтлэг үнэт зүйл илүү чухал гэж маргадаг.",
        ),
      ),
      note(bi("“Be used to + -ing/noun” means “be familiar with”; “used to + verb” is a past habit. Don't mix them.", "“Be used to + -ing/нэр үг” = дассан; “used to + үйл үг” = өнгөрсөн зуршил. Хольж болохгүй.")),
    ],
    vocabulary: [
      w("background", "бэкграунд", "your family, education and past", "гарал үүсэл, суурь"),
      w("heritage", "хэритидж", "traditions passed down from the past", "өв уламжлал"),
      w("values", "вэлюүз", "beliefs about what is important", "үнэт зүйлс"),
      w("belonging", "билонгин", "feeling accepted as part of a group", "харьяалагдах мэдрэмж"),
      w("take after", "тэйк афтэр", "to be similar to a parent or relative", "аав ээж, төрөл төрөгсөдтэйгээ адилхан болох"),
      w("fit in", "фит ин", "to be accepted by a group", "бүлэгт зохицох"),
      w("stand out", "стэнд аут", "to be easy to notice", "ялгарах"),
      w("outspoken", "аутспоукэн", "saying openly what you think", "шулуун үгтэй"),
      w("torn between", "тоорн битуийн", "unable to choose between two things", "хоёрын дунд тасарсан"),
    ],
    examples: [
      ex("I was brought up by my grandparents in a small town.", "ай воз брот ап бай май грэндпэрэнтс ин э смол таун", "Намайг өвөө эмээ маань жижиг хотод хүмүүжүүлсэн."),
      ex("My heritage is important to me, so I try to hold on to our traditions.", "май хэритидж из импортэнт ту ми, соу ай трай ту хоулд он ту ауэ трэдишэнз", "Өв уламжлал надад чухал тул би ёс заншлаа хадгалахыг хичээдэг."),
      ex("It took me months to fit in at my new school.", "ит тук ми мансс ту фит ин эт май нью скүүл", "Шинэ сургуульдаа зохицоход надад хэдэн сар зарцуулагдсан."),
      ex("She takes after her father: they're both outspoken.", "ши тэйкс афтэр хэр фаазэр: зэй а боус аутспоукэн", "Тэр аавтайгаа адилхан, хоёулаа шулуун үгтэй."),
    ],
    quiz: quiz([
      q("q1", bi("Traditions passed down in a family or nation are called…", "Гэр бүл, үндэстэнд өвлөгдөн ирсэн уламжлалыг … гэнэ."), [s("values"), s("heritage"), s("belonging")], 1),
      q("q2", bi("“I take after my mother” means…", "“I take after my mother” гэдэг нь…"), [s("I look after her"), s("I am similar to her"), s("I follow her")], 1),
      q("q3", bi("I'm used to ___ early. (habit now)", "I'm used to ___ early. (одоогийн дадал)"), [s("get up"), s("getting up"), s("got up")], 1),
      q("q4", bi("To be accepted by a group is to…", "Бүлэгт хүлээн зөвшөөрөгдөх нь…"), [s("fit in"), s("stand out"), s("pass down")], 0),
    ]),
  },
);

const convIdentity = lesson(
  "b2-conversation-who-are-you",
  bi("Conversation: Who do you think you are?", "Яриа: Чи өөрийгөө хэн гэж боддог вэ?"),
  bi("A dialogue between two friends about growing up abroad, using narrative tenses and personality language.", "Гадаадад өссөн хоёр найзын яриа: өгүүлэмжийн цаг, зан чанарын үгс."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Anu: You've been quiet all evening. What's on your mind?\nTom: I was just remembering my first week in Ulaanbaatar. I had been dreaming about moving there for years, but when I arrived, I felt like a stranger.\nAnu: Really? You come across as so confident.\nTom: I know, but I was incredibly insecure then. I had been studying Mongolian for a year, yet I couldn't follow a single conversation at the market!\nAnu: What happened in the end?\nTom: Well, while I was waiting for a bus one day, an old lady started chatting to me. By the time the bus came, she had invited me to dinner. That's when I started to feel I belonged.\nAnu: That's lovely. I think identity is less about where you were born and more about who accepts you.\nTom: I'd go along with that, up to a point. My roots still matter to me.",
          "Ану: Чи орой даруй чимээгүй байлаа. Юу бодож байна?\nТом: Улаанбаатарт ирсэн анхны долоо хоногоо санаж байлаа. Тийшээ нүүхийг олон жил мөрөөдөж байсан ч очоод өөрийгөө танихгүй хүн шиг мэдэрсэн.\nАну: Үнэхээр үү? Чи маш өөртөө итгэлтэй хүн шиг харагддаг юм.\nТом: Мэдэж байна, гэхдээ тэр үед би хэт өөртөө итгэлгүй байсан. Монгол хэл нэг жил сурсан ч захад нэг ч яриаг дагаж чадахгүй байсан!\nАну: Эцэст нь юу болсон бэ?\nТом: Нэг өдөр автобус хүлээж байтал нэг настай эмэгтэй над руу ярьж эхэлсэн. Автобус ирэх үед тэр намайг оройн хоолонд урьчихсан байсан. Тэр үеэс би энд харьяалагдаж байна гэж мэдэрч эхэлсэн.\nАну: Сайхан юм. Миний бодлоор өвөрмөц төрх хаана төрсөн гэхээс илүү хэн чамайг хүлээн авдагт оршдог.\nТом: Би тодорхой хэмжээнд санал нэг байна. Миний үндэс надад ямар ч гэсэн чухал.",
        ),
      ),
      text(
        bi("Language to notice", "Анхаарах хэллэгүүд"),
        bi(
          "Notice how the tenses work: had been dreaming and had been studying give background; while I was waiting sets the scene; she had invited me happened before the bus came. Also useful for discussion: I'd go along with that, up to a point (= I partly agree). What's on your mind? (= What are you thinking about?). That's when... (= that was the moment).",
          "Цагуудыг анхаар: had been dreaming, had been studying нь дэвсгэр мэдээлэл өгч байна; while I was waiting нь нөхцөл дүрслэв; she had invited me нь автобус ирэхээс өмнө болсон. Мөн хэлэлцүүлэгт хэрэгтэй: I'd go along with that, up to a point (= би хэсэгчлэн санал нэг). What's on your mind? (= юу бодож байна?). That's when... (= яг тэр үед).",
        ),
      ),
    ],
    vocabulary: [
      w("stranger", "стрэйнжэр", "a person you don't know", "танихгүй хүн"),
      w("follow", "фолоу", "to understand what is being said", "ойлгож дагах"),
      w("chat", "чэт", "to talk in a friendly, informal way", "чөлөөтэй хөөрөлдөх"),
      w("invite", "инвайт", "to ask someone to come", "урих"),
      w("roots", "рүүтс", "your family or cultural origins", "үндэс, гарал"),
      w("up to a point", "ап ту э пойнт", "partly, not completely", "тодорхой хэмжээнд"),
      w("go along with", "гоу элон уиз", "to agree with", "санал нийлэх"),
      w("on your mind", "он ё майнд", "something you are thinking about", "бодол дунд байгаа"),
    ],
    examples: [
      ex("I'd go along with that, up to a point.", "айд гоу элон уиз зэт, ап ту э пойнт", "Би тодорхой хэмжээнд санал нэг байна."),
      ex("By the time the bus came, she had invited me to dinner.", "бай зэ тайм зэ бас кэйм, ши хэд инвайтид ми ту динэр", "Автобус ирэхэд тэр намайг оройн хоолонд урьчихсан байсан."),
      ex("I couldn't follow a single conversation.", "ай күднт фолоу э сингл конвэсэйшэн", "Би нэг ч яриаг ойлгож дагаж чадаагүй."),
      ex("That's when I started to feel I belonged.", "зэтс уэн ай стартид ту фийл ай билонгд", "Яг тэр үеэс би харьяалагдаж байна гэж мэдэрч эхэлсэн."),
    ],
    quiz: quiz([
      q("q1", bi("Tom had been studying Mongolian for…", "Том монгол хэл … сурсан байсан."), [s("a month"), s("a year"), s("ten years")], 1),
      q("q2", bi("What did the old lady do before the bus came?", "Автобус ирэхээс өмнө настай эмэгтэй юу хийсэн бэ?"), [s("She invited Tom to dinner."), s("She sold him a ticket."), s("She taught him Mongolian.")], 0),
      q("q3", bi("“Up to a point” means…", "“Up to a point” гэдэг нь…"), [s("completely"), s("partly"), s("never")], 1),
      q("q4", bi("Anu thinks identity depends mostly on…", "Ану өвөрмөц төрх голчлон юунаас хамаарна гэж үздэг вэ?"), [s("who accepts you"), s("where you were born"), s("which language you speak")], 0),
    ]),
  },
);

/* ───────────── Module 2: Work and ambition ───────────── */

const careerVocab = lesson(
  "b2-careers-and-ambition",
  bi("Careers, ambition and the workplace", "Ажил мэргэжил, амбиц, ажлын байр"),
  bi("Discuss career paths, promotion, skills and work-life balance with precise vocabulary.", "Карьерын зам, албан тушаал дэвших, ур чадвар, ажил амьдралын тэнцвэрийг ярих."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("The career ladder", "Карьерын шатлал"),
        bi(
          "A career is the series of jobs you do in your working life. Ambitious people set goals and aim to climb the career ladder. You can get promoted (move to a higher position), get a raise (higher pay), or change careers. A job with prospects offers chances to progress. Some people prefer a stable job with security; others choose freelance work for freedom.\n\nSkills: transferable skills (useful in any job, such as communication), technical skills, and soft skills (teamwork, empathy). Employers want people who show initiative, meet deadlines and cope under pressure.",
          "Career нь ажилчин амьдралд хийсэн ажлуудын цуваа. Амбицтай хүмүүс зорилго тавьж, карьерын шатаар дээшлэхийг зорьдог. Та promoted (дэвших), get a raise (цалин нэмэгдэх) эсвэл change careers (мэргэжил солих) боломжтой. Prospects сайтай ажил дэвших боломж олгодог. Зарим хүн баталгаатай тогтвортой ажлыг, зарим нь эрх чөлөөний тулд freelance (чөлөөт) ажлыг сонгодог.\n\nУр чадвар: transferable skills (дурын ажилд хэрэгтэй, жишээ нь харилцаа), technical skills (мэргэжлийн), soft skills (багаар ажиллах, ойлгох чанар). Ажил олгогчид санаачлага гаргадаг, хугацаандаа гүйцэтгэдэг, дарамтад тэсвэртэй хүмүүсийг хүсдэг.",
        ),
      ),
      text(
        bi("Work-life balance", "Ажил ба амьдралын тэнцвэр"),
        bi(
          "Work-life balance means giving enough time to both work and personal life. Burnout is extreme tiredness caused by too much work. Common phrases: work overtime, meet a deadline, be snowed under (have too much work), take on responsibility, climb the ladder, hit the ceiling (reach the limit of promotion).\n\nOpinion language: Personally, I'd rather earn less and have more free time. For me, job satisfaction matters more than salary. It depends on what stage of life you're at.",
          "Work-life balance нь ажил ба хувийн амьдралдаа хангалттай цаг гаргах гэсэн утгатай. Burnout нь хэт их ажлаас үүссэн туйлын ядаргаа. Түгээмэл хэллэг: work overtime (илүү цагаар ажиллах), meet a deadline (хугацаанд амжих), be snowed under (ажилд дарагдах), take on responsibility (хариуцлага хүлээх), climb the ladder, hit the ceiling (дэвших хязгаартаа хүрэх).\n\nҮзэл бодол илэрхийлэх: Personally, I'd rather earn less and have more free time. (Хувьдаа би цалин бага авч, чөлөөт цаг их байсан нь дээр.) For me, job satisfaction matters more than salary. (Миний хувьд ажлаас сэтгэл хангалуун байх нь цалингаас илүү чухал.) It depends on what stage of life you're at.",
        ),
      ),
    ],
    vocabulary: [
      w("promotion", "промоушн", "a move to a higher position", "албан тушаал ахих"),
      w("raise", "рэйз", "an increase in salary", "цалин нэмэгдэх"),
      w("prospects", "проспэктс", "chances of future success", "ирээдүйн боломж"),
      w("freelance", "фрилансс", "working for yourself, for different clients", "чөлөөт ажилтан"),
      w("burnout", "бөрнаут", "exhaustion from too much work", "хэт ядралт"),
      w("deadline", "дэдлайн", "the time by which work must be finished", "эцсийн хугацаа"),
      w("initiative", "иништиэтив", "the ability to act without being told", "санаачлага"),
      w("be snowed under", "би сноуд андэр", "to have too much work to do", "ажилд дарагдах"),
      w("work-life balance", "уөрк-лайф бэлэнс", "a good division of time between work and life", "ажил амьдралын тэнцвэр"),
    ],
    examples: [
      ex("She got promoted after only two years with the company.", "ши гот промоутид афтэр оунли ту йиэз уиз зэ кампэни", "Тэр компанид ердөө хоёр жил ажиллаад албан тушаал ахисан."),
      ex("I'm snowed under at the moment, so I can't take on anything new.", "айм сноуд андэр эт зэ моумэнт, соу ай кант тэйк он энисин нью", "Би одоо ажилд дарагдсан тул шинэ зүйл авч чадахгүй."),
      ex("He's looking for a job with good prospects.", "хиз лүкинг фор э жоб уиз гүд проспэктс", "Тэр дэвших боломж сайтай ажил хайж байна."),
      ex("Showing initiative is what impressed my boss.", "шоуинг иништиэтив из уот импрэст май бос", "Санаачлага гаргасан нь дарга маань сэтгэл хөдөлгөсөн."),
    ],
    quiz: quiz([
      q("q1", bi("Extreme tiredness from too much work is…", "Хэт их ажлаас үүссэн туйлын ядаргааг … гэнэ."), [s("a raise"), s("burnout"), s("initiative")], 1),
      q("q2", bi("A freelancer…", "Freelancer бол…"), [s("works for one boss only"), s("works for different clients"), s("never works overtime")], 1),
      q("q3", bi("“I'm snowed under” means I…", "“I'm snowed under” гэдэг нь…"), [s("have too much work"), s("am on holiday"), s("lost my job")], 0),
      q("q4", bi("A higher salary is a…", "Цалин нэмэгдэхийг … гэнэ."), [s("deadline"), s("raise"), s("prospect")], 1),
    ]),
  },
);

const futureContinuousPerfect = lesson(
  "b2-future-continuous-perfect",
  bi("Future continuous and future perfect", "Future continuous ба future perfect"),
  bi("Talk about what will be in progress, or already finished, at a point in the future.", "Ирээдүйн тодорхой агшинд юу үргэлжилж байх, юу дууссан байхыг ярих."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Future continuous: will be + -ing", "Future continuous: will be + -ing"),
        bi(
          "Use it for an action that will be in progress at a certain time in the future: This time next week I'll be lying on a beach. Don't call at eight; I'll be having dinner. It is also used to ask politely about someone's plans without pressure: Will you be using the car tonight? (= I'd like to borrow it).\n\nIt can also describe things that will happen as a matter of course: I'll be seeing her tomorrow, so I'll pass on the message.",
          "Ирээдүйн тодорхой цагт үргэлжилж байх үйлийг заана: This time next week I'll be lying on a beach. (Ирэх долоо хоногт яг энэ үед би далайн эрэг дээр хэвтэж байх болно.) Don't call at eight; I'll be having dinner. Мөн хэн нэгний төлөвлөгөөг дарамтгүйгээр эелдгээр асуухад хэрэглэнэ: Will you be using the car tonight? (= би зээлж авмаар байна).\n\nМөн ердийн дарааллаар болох зүйлийг ч заана: I'll be seeing her tomorrow, so I'll pass on the message. (Маргааш түүнтэй уулзах тул захиасыг дамжуулъя.)",
        ),
      ),
      text(
        bi("Future perfect: will have + past participle", "Future perfect: will have + 3-р хэлбэр"),
        bi(
          "Use it for an action that will be finished before a certain time in the future: By 2030 I will have finished my degree. By the time you arrive, we will have eaten. Often with by + time, by the time, before. Negative: I won't have finished by Friday.\n\nFuture perfect continuous stresses duration: By June I will have been working here for ten years. Compare: In June I'll be working here (in progress) / By June I'll have worked here ten years (a total).",
          "Ирээдүйн тодорхой цагаас өмнө дуусчихсан байх үйлийг заана: By 2030 I will have finished my degree. (2030 он гэхэд би зэрэг хамгаалчихсан байна.) By the time you arrive, we will have eaten. Ихэвчлэн by + цаг, by the time, before-тэй. Үгүйсгэл: I won't have finished by Friday.\n\nFuture perfect continuous нь үргэлжилсэн хугацааг онцолно: By June I will have been working here for ten years. Харьцуул: In June I'll be working here (үргэлжилж байна) / By June I'll have worked here ten years (нийт хугацаа).",
        ),
      ),
      note(bi("After time words (when, by the time, as soon as) we use a present tense, not will: By the time you get there, I'll have left.", "when, by the time, as soon as-ийн дараа will биш, одоо цаг хэрэглэнэ: By the time you get there, I'll have left.")),
    ],
    vocabulary: [
      w("by the time", "бай зэ тайм", "no later than that moment", "тэр үед гэхэд"),
      w("this time next year", "зис тайм нэкст йиэ", "at the same time one year from now", "ирэх жил яг энэ үед"),
      w("graduate", "грэджуэйт", "to finish a university course", "төгсөх"),
      w("degree", "дигрий", "a university qualification", "эрдмийн зэрэг"),
      w("achieve", "эчийв", "to succeed in doing something", "амжилтанд хүрэх"),
      w("pass on", "пас он", "to give a message to someone else", "дамжуулах"),
      w("complete", "кэмплийт", "to finish", "дуусгах"),
      w("by then", "бай зэн", "at that time or before", "тэр үед гэхэд"),
    ],
    examples: [
      ex("This time next year I'll be working in a new city.", "зис тайм нэкст йиэ айл би уөркинг ин э нью сити", "Ирэх жил яг энэ үед би шинэ хотод ажиллаж байх болно."),
      ex("By the end of the year, she'll have saved enough for a car.", "бай зи энд оф зэ йиэ, шил хэв сэйвд инаф фор э кар", "Жилийн эцэс гэхэд тэр машинд хүрэлцэхүйц мөнгө хуримтлуулчихсан байна."),
      ex("Will you be using the printer this afternoon?", "уил ю би юүзинг зэ принтэр зис афтэрнүүн?", "Та үдээс хойш принтерийг ашиглах уу?"),
      ex("By 2035 I'll have been teaching for twenty years.", "бай твэнти-тёти файв айл хэв бин тийчинг фор твэнти йиэз", "2035 он гэхэд би хорин жил багшилсан байх болно."),
    ],
    quiz: quiz([
      q("q1", bi("Don't phone at nine. I ___ in a meeting.", "Don't phone at nine. I ___ in a meeting."), [s("will be sitting"), s("will have sat"), s("sit")], 0),
      q("q2", bi("By next June, they ___ the building.", "By next June, they ___ the building."), [s("will be completing"), s("will have completed"), s("complete")], 1),
      q("q3", bi("By the time you ___, I'll have gone.", "By the time you ___, I'll have gone."), [s("will arrive"), s("will have arrived"), s("arrive")], 2, bi("After by the time we use a present tense.", "by the time-ийн дараа одоо цаг хэрэглэнэ.")),
      q("q4", bi("“Will you be using the car?” is…", "“Will you be using the car?” бол…"), [s("a polite way to ask about plans"), s("a threat"), s("a past question")], 0),
    ]),
  },
);

const otherFutureForms = lesson(
  "b2-future-forms-compared",
  bi("Future forms compared", "Ирээдүй цагийн хэлбэрүүдийг харьцуулах"),
  bi("Choose between will, going to, present continuous, present simple and be about to.", "Will, going to, present continuous, present simple, be about to-г зөв сонгох."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Which form, and why?", "Аль хэлбэр, яагаад?"),
        bi(
          "Will: spontaneous decisions, predictions and promises: I'll help you. I think prices will rise. Going to: plans and intentions already made, and predictions from evidence: I'm going to start a business. Look at those clouds; it's going to rain.\n\nPresent continuous: fixed arrangements, often with a time and a person: I'm meeting the director at ten. Present simple: timetables and schedules: The conference starts on Monday. Be about to: something happening very soon: Hurry up! The interview is about to begin.",
          "Will: тухайн үеийн шийдвэр, таамаг, амлалт: I'll help you. I think prices will rise. Going to: өмнө нь шийдсэн төлөвлөгөө, нотолгоонд суурилсан таамаг: I'm going to start a business. Look at those clouds; it's going to rain. (Тэр үүлийг хар, бороо орох нь.)\n\nPresent continuous: хийхээр тохирсон, цаг хугацаатай үйл: I'm meeting the director at ten. Present simple: хуваарь, цагийн хүснэгт: The conference starts on Monday. Be about to: маш удахгүй болох зүйл: Hurry up! The interview is about to begin. (Хурдлаарай! Ярилцлага эхлэх гэж байна.)",
        ),
      ),
      text(
        bi("More ways to talk about the future", "Ирээдүйн тухай ярих бусад арга"),
        bi(
          "Be due to: scheduled: The report is due to be published next month. Be bound to / be sure to: certain: She's bound to get the job. Be likely to / unlikely to: probability: He's unlikely to resign. Be on the point of: just about to (more formal). Hope to / plan to / intend to: intentions: I intend to apply for a manager role.\n\nCompare: I'll call you (decision now) / I'm going to call you (already decided) / I'm calling you at six (arranged). In many cases several forms are possible; the difference is often attitude, not grammar.",
          "Be due to: хуваарьт: The report is due to be published next month. (Тайлан ирэх сард нийтлэгдэх ёстой.) Be bound to / be sure to: гарцаагүй: She's bound to get the job. (Тэр тэр ажлыг заавал авна.) Be likely to / unlikely to: магадлал: He's unlikely to resign. Be on the point of: яг хийх гэж буй (албан ёсны). Hope to / plan to / intend to: зорилго: I intend to apply for a manager role.\n\nХарьцуул: I'll call you (одоо шийдсэн) / I'm going to call you (өмнө шийдсэн) / I'm calling you at six (тохирсон). Олон тохиолдолд хэд хэдэн хэлбэр боломжтой; ялгаа нь ихэвчлэн дүрэм бус хандлагад байдаг.",
        ),
      ),
    ],
    vocabulary: [
      w("be due to", "би дью ту", "scheduled or expected to happen", "болох ёстой, хуваарьтай"),
      w("be bound to", "би баунд ту", "certain to happen", "гарцаагүй болох"),
      w("be about to", "би эбаут ту", "going to happen very soon", "яг болох гэж буй"),
      w("intend to", "интэнд ту", "to plan to do", "зорих"),
      w("arrangement", "эрэйнжмэнт", "a plan made with other people", "тохиролцоо"),
      w("timetable", "таймтэйбл", "a list of times for events", "цагийн хуваарь"),
      w("prediction", "придикшэн", "a statement about the future", "таамаглал"),
      w("apply for", "эплай фор", "to ask formally for a job", "ажилд өргөдөл гаргах"),
    ],
    examples: [
      ex("I'm seeing the doctor at four, so I can't stay late.", "айм сиинг зэ доктэр эт фор, соу ай кант стэй лэйт", "Би дөрөвт эмчтэй уулзах тул оройжин үлдэж чадахгүй."),
      ex("The new manager is bound to make changes.", "зэ нью мэнижэр из баунд ту мэйк чэйнжиз", "Шинэ менежер өөрчлөлт хийх нь гарцаагүй."),
      ex("The meeting is about to start. Please sit down.", "зэ митинг из эбаут ту старт. плийз сит даун", "Хурал эхлэх гэж байна. Суугаарай."),
      ex("The flight leaves at 6:40 tomorrow morning.", "зэ флайт лийвз эт сикс форти тумороу морнинг", "Нислэг маргааш өглөө 6:40-д явна."),
    ],
    quiz: quiz([
      q("q1", bi("Look at the sky! It ___ rain.", "Look at the sky! It ___ rain."), [s("will"), s("is going to"), s("is about")], 1),
      q("q2", bi("Which form suits a timetable?", "Цагийн хуваарьт аль хэлбэр тохирох вэ?"), [s("will"), s("present simple"), s("going to")], 1),
      q("q3", bi("“The film is about to start” means it starts…", "“The film is about to start” гэдэг нь кино…"), [s("next year"), s("very soon"), s("never"), ], 1),
      q("q4", bi("The phone's ringing. — I ___ get it.", "The phone's ringing. — I ___ get it."), [s("am going to"), s("'ll"), s("am getting")], 1, bi("A decision made at the moment of speaking uses will.", "Ярьж буй агшинд гаргасан шийдвэр will-ийг шаарддаг.")),
    ]),
  },
);

const jobInterview = lesson(
  "b2-job-interviews",
  bi("Job interviews and CVs", "Ажлын ярилцлага, анкет"),
  bi("Present yourself with confidence: answer common questions and use future forms in your replies.", "Өөрийгөө итгэлтэй танилцуулах: түгээмэл асуултад хариулж, ирээдүйн хэлбэрийг хэрэглэх."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Typical questions and strong answers", "Түгээмэл асуулт ба сайн хариулт"),
        bi(
          "Common questions: Tell me about yourself. What are your strengths and weaknesses? Why do you want this job? Where do you see yourself in five years? Give an example of a time you solved a problem.\n\nStrong answers are specific. Instead of “I'm a hard worker”, say: In my last job I led a team of four and we delivered the project two weeks early. For weaknesses, be honest but show progress: I used to find public speaking difficult, but I've been taking a course to improve.",
          "Түгээмэл асуулт: Tell me about yourself. (Өөрийнхөө тухай хэлээч.) What are your strengths and weaknesses? (Давуу, сул тал чинь юу вэ?) Why do you want this job? Where do you see yourself in five years? (Таван жилийн дараа өөрийгөө хаана харах вэ?) Give an example of a time you solved a problem.\n\nСайн хариулт тодорхой байдаг. “I'm a hard worker” гэхийн оронд: In my last job I led a team of four and we delivered the project two weeks early. (Өмнөх ажилдаа дөрвөн хүнтэй багийг удирдаж, төслөө хоёр долоо хоногийн өмнө хүргэсэн.) Сул талаа үнэнээр хэлж, ахиц харуул: I used to find public speaking difficult, but I've been taking a course to improve.",
        ),
      ),
      text(
        bi("Future talk and the CV", "Ирээдүйн яриа ба анкет"),
        bi(
          "Use future forms for ambition: In five years I hope to be managing a team. By then I'll have gained experience in several departments. I'm planning to take a project management qualification.\n\nA CV lists your work experience, education, skills and references. Use action verbs: managed, organised, developed, increased, negotiated. Ask your own questions at the end: What are the opportunities for development? What would my first three months look like?",
          "Амбицаа ирээдүйн хэлбэрээр илэрхийл: In five years I hope to be managing a team. (Таван жилийн дараа багийг удирдаж байхаар найдаж байна.) By then I'll have gained experience in several departments. (Тэр үед хэд хэдэн хэлтэст туршлага хуримтлуулсан байна.) I'm planning to take a project management qualification.\n\nCV нь ажлын туршлага, боловсрол, ур чадвар, лавлагаа бичигчдийг жагсаана. Үйлийн үг хэрэглэ: managed, organised, developed, increased, negotiated. Төгсгөлд өөрөө асуулт асуу: What are the opportunities for development? (Хөгжих ямар боломж байдаг вэ?) What would my first three months look like?",
        ),
      ),
      note(bi("Avoid memorised, empty phrases like “I'm a perfectionist”. Interviewers prefer real examples.", "“I'm a perfectionist” гэх мэт цээжилсэн хоосон хэллэгээс зайл. Ярилцлага авагчид бодит жишээг илүүд үздэг.")),
    ],
    vocabulary: [
      w("strengths", "стрэнгс", "your best qualities", "давуу тал"),
      w("weakness", "уикнис", "a quality you are not good at", "сул тал"),
      w("reference", "рэфрэнс", "a person who recommends you", "лавлагаа, тодорхойлолт"),
      w("qualification", "куолификэйшэн", "an exam or course you passed", "мэргэшил, диплом"),
      w("candidate", "кэндидэйт", "a person applying for a job", "нэр дэвшигч"),
      w("shortlist", "шортлист", "a small list of the best candidates", "богино жагсаалт"),
      w("negotiate", "нигоушиэйт", "to discuss to reach an agreement", "хэлэлцээр хийх"),
      w("deliver", "диливэр", "to produce what you promised", "гүйцэтгэж хүргэх"),
      w("résumé / CV", "резюмэй / си-ви", "a document listing your experience", "анкет, намтар"),
    ],
    examples: [
      ex("In five years I hope to be leading my own team.", "ин файв йиэз ай хоуп ту би лийдинг май оун тийм", "Таван жилийн дараа би өөрийн багийг удирдаж байхаар найдаж байна."),
      ex("By then I'll have completed my master's degree.", "бай зэн айл хэв кэмплийтид май маастэрз дигрий", "Тэр үед би магистрын зэрэг хамгаалчихсан байна."),
      ex("I negotiated a contract that saved the company ten percent.", "ай нигоушиэйтид э контрэкт зэт сэйвд зэ кампэни тэн пэсэнт", "Би компанид арван хувь хэмнэсэн гэрээг хэлэлцэж хийсэн."),
      ex("Could you tell me what the next steps in the process are?", "күд ю тэл ми уот зэ нэкст стэпс ин зэ просэс а?", "Үйл явцын дараагийн алхмууд юу вэ гэдгийг хэлж өгөхгүй юу?"),
    ],
    quiz: quiz([
      q("q1", bi("A strong answer is…", "Сайн хариулт бол…"), [s("vague and short"), s("specific, with an example"), s("memorised and general")], 1),
      q("q2", bi("Someone who recommends you for a job is a…", "Таныг ажилд санал болгодог хүн бол…"), [s("candidate"), s("reference"), s("qualification")], 1),
      q("q3", bi("In five years I ___ managing a team. (hope)", "In five years I ___ managing a team. (hope)"), [s("hope to be"), s("hope being"), s("hope to have")], 0),
      q("q4", bi("Which is an action verb for a CV?", "CV-д тохирох үйлийн үг аль нь вэ?"), [s("organised"), s("lazy"), s("quietly")], 0),
    ]),
  },
);

const convInterview = lesson(
  "b2-conversation-the-interview",
  bi("Conversation: The interview", "Яриа: Ажлын ярилцлага"),
  bi("A model interview showing future forms, confident answers and good questions.", "Ирээдүйн хэлбэр, итгэлтэй хариулт, сайн асуулт бүхий жишиг ярилцлага."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Interviewer: Where do you see yourself in five years, Bolor?\nBolor: Ideally, I'll be managing a small team here. By then I'll have gained enough experience in marketing and, I hope, completed a part-time MBA.\nInterviewer: That's ambitious. Are you planning to stay in the city?\nBolor: Yes, I'm not likely to move. My family is here, and I'm about to buy a flat.\nInterviewer: Good. Can you give an example of a time you met a tight deadline?\nBolor: Certainly. Last spring we were launching a campaign when our designer fell ill. I took on the extra work, and we delivered everything on time. I'd been working late for a week, but the client was delighted.\nInterviewer: Impressive. Do you have any questions for us?\nBolor: Yes. What would my first three months look like? And will I be working with the sales team directly?\nInterviewer: We'll be contacting candidates by Friday. Thank you for coming.",
          "Ярилцагч: Болор, таван жилийн дараа өөрийгөө хаана харж байна вэ?\nБолор: Хамгийн тохиромжтой нь энд жижиг багийг удирдаж байх. Тэр үед би маркетингийн хангалттай туршлага хуримтлуулж, магадгүй хагас цагийн MBA төгссөн байх болно гэж найдаж байна.\nЯрилцагч: Амбицтай юм байна. Хотод үлдэхээр төлөвлөж байна уу?\nБолор: Тийм, нүүх магадлал бага. Гэр бүл маань энд, би одоо байр худалдаж авах гэж байна.\nЯрилцагч: Сайн байна. Хатуу хугацааг хэрхэн хангасан тухай жишээ хэлж өгөхгүй юу?\nБолор: Мэдээж. Өнгөрсөн хавар бид кампанит ажил эхлүүлж байтал дизайнер маань өвдсөн. Би нэмэлт ажлыг хариуцаж, бүгдийг хугацаанд нь хүргэсэн. Долоо хоногийн турш оройтож ажиллаж байсан ч үйлчлүүлэгч маш сэтгэл хангалуун байсан.\nЯрилцагч: Гайхалтай. Танд асуух зүйл байна уу?\nБолор: Тийм. Миний эхний гурван сар ямар байх вэ? Мөн би борлуулалтын багтай шууд ажиллах уу?\nЯрилцагч: Бид таравхан гаригт нэр дэвшигчидтэй холбогдоно. Ирсэнд баярлалаа.",
        ),
      ),
      text(
        bi("What to notice", "Анхаарах зүйл"),
        bi(
          "Bolor uses a range of future forms: I'll be managing (future continuous), I'll have gained (future perfect), I'm not likely to move, I'm about to buy, We'll be contacting (a polite, planned action). She also combines narrative tenses (were launching, fell ill, had been working) to tell a short story that proves her skill.",
          "Болор ирээдүйн олон хэлбэр хэрэглэжээ: I'll be managing (future continuous), I'll have gained (future perfect), I'm not likely to move, I'm about to buy, We'll be contacting (эелдэг, төлөвлөсөн үйл). Мөн өөрийн ур чадварыг батлах богино түүхийг өгүүлэмжийн цагуудаар (were launching, fell ill, had been working) ярьжээ.",
        ),
      ),
    ],
    vocabulary: [
      w("ideally", "айдиэли", "in a perfect situation", "хамгийн тохиромжтой нь"),
      w("part-time", "парт-тайм", "for only part of the working week", "хагас цагийн"),
      w("tight deadline", "тайт дэдлайн", "very little time to finish", "хатуу хугацаа"),
      w("launch", "лонч", "to start something new publicly", "эхлүүлэх, нээх"),
      w("delighted", "дилайтид", "very pleased", "маш баярласан"),
      w("take on", "тэйк он", "to accept work or responsibility", "хариуцах, авах"),
      w("impressive", "импрэсив", "causing admiration", "гайхалтай, сэтгэл татам"),
      w("campaign", "кэмпэйн", "a planned set of activities with an aim", "кампанит ажил"),
    ],
    examples: [
      ex("I'll be managing a small team by then.", "айл би мэнижинг э смол тийм бай зэн", "Тэр үед би жижиг багийг удирдаж байх болно."),
      ex("We'll be contacting all candidates by Friday.", "уил би контэктинг ол кэндидэйтс бай фрайдэй", "Бид бүх нэр дэвшигчидтэй таравхан гаригт холбогдоно."),
      ex("I took on the extra work and we delivered on time.", "ай тук он зи экстрэ уөрк энд уи диливэрд он тайм", "Би нэмэлт ажлыг хариуцаж, бид хугацаанд нь хүргэсэн."),
      ex("What would my first three months look like?", "уот вүд май фөрст срии мансс лүк лайк?", "Миний эхний гурван сар ямар байх вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("Bolor hopes to have completed a…", "Болор … төгссөн байхаар найдаж байна."), [s("part-time MBA"), s("medical degree"), s("language course")], 0),
      q("q2", bi("What went wrong last spring?", "Өнгөрсөн хавар юу буруудсан бэ?"), [s("The designer fell ill."), s("The office closed."), s("The client left.")], 0),
      q("q3", bi("Is Bolor planning to move cities?", "Болор хот нүүхээр төлөвлөж байна уу?"), [s("Yes, soon"), s("No, she isn't likely to"), s("She doesn't say")], 1),
      q("q4", bi("“We'll be contacting candidates” is…", "“We'll be contacting candidates” бол…"), [s("future continuous"), s("past perfect"), s("present simple")], 0),
    ]),
  },
);

/* ───────────── Module 3: Science and discovery ───────────── */

const scienceVocab = lesson(
  "b2-science-vocabulary",
  bi("Science, research and inventions", "Шинжлэх ухаан, судалгаа, шинэ бүтээл"),
  bi("Describe experiments, discoveries and the impact of technology.", "Туршилт, нээлт, технологийн нөлөөг тодорхойлох."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("How science works", "Шинжлэх ухаан хэрхэн ажилладаг вэ"),
        bi(
          "Scientists form a hypothesis (an idea to test), carry out an experiment, collect data and draw a conclusion. A theory is a well-tested explanation. A breakthrough is an important discovery that makes progress possible. Research is often funded by governments or companies, and results are published in journals after peer review (checked by other experts).\n\nUseful verbs: discover (find something that existed), invent (create something new), develop, prove, disprove, observe, measure, analyse, replicate (repeat an experiment to see if the result is the same).",
          "Эрдэмтэд hypothesis (шалгах таамаг) дэвшүүлж, experiment (туршилт) хийж, data (мэдээлэл) цуглуулан, conclusion (дүгнэлт) гаргадаг. Theory нь сайн шалгагдсан тайлбар. Breakthrough нь дэвшил авчирсан чухал нээлт. Судалгааг ихэвчлэн засгийн газар, компани санхүүжүүлж, үр дүнг peer review (бусад мэргэжилтэн шалгасны) дараа сэтгүүлд нийтэлдэг.\n\nХэрэгтэй үйл үг: discover (байсан зүйлийг нээх), invent (шинээр зохион бүтээх), develop (хөгжүүлэх), prove (батлах), disprove (няцаах), observe (ажиглах), measure (хэмжих), analyse (шинжлэх), replicate (үр дүн адил эсэхийг шалгахаар туршилтыг давтах).",
        ),
      ),
      text(
        bi("Talking about impact", "Нөлөөллийн тухай"),
        bi(
          "Technology has transformed daily life. Positive: it saves time, improves healthcare and connects people. Negative: it can threaten privacy and cause addiction. Phrases for balanced opinions: On the one hand, ... On the other hand, ... There's no doubt that... It could be argued that... The benefits outweigh the risks.\n\nNoun forms: invent → invention → inventor; discover → discovery → discoverer; research → researcher; innovate → innovation.",
          "Технологи өдөр тутмын амьдралыг өөрчилсөн. Эерэг: цаг хэмнэнэ, эрүүл мэндийг сайжруулна, хүмүүсийг холбоно. Сөрөг: хувийн нууцыг аюулд оруулж, донтолт үүсгэж болно. Тэнцвэртэй үзэл бодлын хэллэг: On the one hand, ... On the other hand, ... (Нэг талаас... нөгөө талаас...) There's no doubt that... (Эргэлзээгүй...) It could be argued that... (... гэж маргаж болно) The benefits outweigh the risks. (Ашиг нь эрсдэлээсээ илүү.)\n\nНэр үгийн хэлбэр: invent → invention → inventor; discover → discovery; research → researcher; innovate → innovation.",
        ),
      ),
    ],
    vocabulary: [
      w("hypothesis", "хайпотэсис", "an idea to be tested", "таамаглал"),
      w("experiment", "икспэримэнт", "a test to find out something", "туршилт"),
      w("breakthrough", "брэйкруу", "an important new discovery", "ололт, дэвшил"),
      w("data", "дэйтэ", "facts and numbers collected", "мэдээлэл, өгөгдөл"),
      w("prove", "пруув", "to show something is true", "батлах"),
      w("replicate", "рэпликэйт", "to repeat an experiment", "туршилтыг давтах"),
      w("innovation", "иновэйшэн", "a new idea or method", "шинэчлэл"),
      w("outweigh", "аутуэй", "to be greater than", "давамгайлах, илүү байх"),
      w("peer review", "пиэ ривьюү", "checking of research by other experts", "мэргэжлийн хяналт, хянан шалгалт"),
    ],
    examples: [
      ex("The team's breakthrough could lead to a new cancer treatment.", "зэ тиймз брэйкруу күд лийд ту э нью кэнсэр трийтмэнт", "Багийн нээлт хорт хавдрын шинэ эмчилгээнд хүргэж магадгүй."),
      ex("Other scientists must be able to replicate the results.", "азэр сайэнтистс маст би эйбл ту рэпликэйт зэ ризалтс", "Бусад эрдэмтэд үр дүнг давтаж чаддаг байх ёстой."),
      ex("It could be argued that the benefits outweigh the risks.", "ит күд би агьюүд зэт зэ бэнэфитс аутуэй зэ рисикс", "Ашиг нь эрсдэлээсээ илүү гэж маргаж болно."),
      ex("Her research disproved the old theory.", "хэр рисөрч дисприувд зи оулд сиэри", "Түүний судалгаа хуучин онолыг няцаасан."),
    ],
    quiz: quiz([
      q("q1", bi("An idea that scientists test is a…", "Эрдэмтдийн шалгадаг санааг … гэнэ."), [s("conclusion"), s("hypothesis"), s("journal")], 1),
      q("q2", bi("To repeat an experiment is to…", "Туршилтыг давтахыг … гэнэ."), [s("replicate"), s("invent"), s("measure")], 0),
      q("q3", bi("The noun from “invent” is…", "“invent”-ийн нэр үг нь…"), [s("inventive"), s("invention"), s("inventing")], 1),
      q("q4", bi("“Outweigh” means…", "“Outweigh” гэдэг нь…"), [s("be less important"), s("be heavier or more important than"), s("measure weight")], 1),
    ]),
  },
);

const thirdConditional = lesson(
  "b2-third-conditional",
  bi("Third conditional: imagining a different past", "Third conditional: өөр байж болох өнгөрсөн"),
  bi("Talk about unreal past situations and their imagined results.", "Бодит бус өнгөрсөн нөхцөл ба тэдгээрийн төсөөлсөн үр дүнг ярих."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Form and use", "Бүтэц ба хэрэглээ"),
        bi(
          "Form: if + past perfect, would have + past participle. If Fleming hadn't left his dish uncovered, he wouldn't have discovered penicillin. It talks about something that did not happen and its imagined result. The real situation is the opposite: he left it uncovered, and he discovered penicillin.\n\nThe clauses can switch places: She wouldn't have found the answer if she hadn't repeated the test. We can use could have or might have for other meanings: If we had had more funding, we could have finished sooner (= it would have been possible). If you'd asked, he might have helped (= perhaps).",
          "Бүтэц: if + past perfect, would have + 3-р хэлбэр. If Fleming hadn't left his dish uncovered, he wouldn't have discovered penicillin. (Флеминг аягаа нээлттэй орхиогүй бол пенициллиныг нээхгүй байсан.) Энэ нь болоогүй зүйл ба түүний төсөөлөгдсөн үр дүнг ярьж байна. Бодит байдал эсрэгээрээ: тэр нээлттэй орхисон, тиймээс нээсэн.\n\nӨгүүлбэрийн хэсгүүдийн дарааллыг сольж болно: She wouldn't have found the answer if she hadn't repeated the test. Өөр утгаар could have, might have хэрэглэнэ: If we had had more funding, we could have finished sooner (= боломжтой байсан). If you'd asked, he might have helped (= магадгүй).",
        ),
      ),
      text(
        bi("Common mistakes", "Түгээмэл алдаа"),
        bi(
          "Do not use would have in the if-clause: If I would have known, ... is wrong. Say: If I had known, I would have told you. In speech we contract: If I'd known, I'd have told you. Questions: What would you have done if you'd been there?\n\nThird conditional often expresses regret or relief: If I'd studied harder, I'd have passed (regret). If we hadn't left early, we'd have missed the train (relief). Can you replace if? Yes: Had I known, I would have told you (formal, inversion).",
          "If хэсэгт would have хэрэглэж болохгүй: If I would have known, ... буруу. Зөв: If I had known, I would have told you. Ярианд товчилно: If I'd known, I'd have told you. Асуулт: What would you have done if you'd been there?\n\nThird conditional ихэвчлэн харамсал эсвэл хөнгөрөлт илэрхийлнэ: If I'd studied harder, I'd have passed. (Харамсал.) If we hadn't left early, we'd have missed the train. (Хөнгөрөлт.) If-ийг солих боломжтой: Had I known, I would have told you (албан ёсны, урвуу дараалал).",
        ),
      ),
    ],
    vocabulary: [
      w("regret", "ригрэт", "a feeling of sadness about the past", "харамсал"),
      w("relief", "рилийф", "a feeling of calm when something bad doesn't happen", "хөнгөрөх мэдрэмж"),
      w("funding", "фандинг", "money for a project", "санхүүжилт"),
      w("accidentally", "эксидэнтэли", "by mistake, not on purpose", "санамсаргүйгээр"),
      w("treatment", "трийтмэнт", "medical care for an illness", "эмчилгээ"),
      w("discovery", "дискавэри", "finding something new", "нээлт"),
      w("miss", "мис", "to fail to catch or attend", "алдах, хоцрох"),
      w("overlook", "оуверлук", "to fail to notice", "анзааралгүй өнгөрөөх"),
    ],
    examples: [
      ex("If he hadn't left the window open, the mould wouldn't have grown.", "иф хи хэднт лэфт зэ уиндоу оупэн, зэ моулд вүднт хэв гроун", "Тэр цонхоо онгойлгож орхиогүй бол хөгц ургахгүй байсан."),
      ex("If I'd known about the test, I would have prepared.", "иф айд ноун эбаут зэ тэст, ай вүд хэв припэрд", "Шалгалтын тухай мэдсэн бол би бэлдэх байсан."),
      ex("What would you have done if you'd lost your job?", "уот вүд ю хэв дан иф юд лост ё жоб?", "Ажлаа алдсан бол та юу хийх байсан бэ?"),
      ex("Had we had more time, we could have repeated the experiment.", "хэд уи хэд мор тайм, уи күд хэв рипитид зи икспэримэнт", "Илүү цаг байсан бол бид туршилтыг давтаж чадах байсан."),
    ],
    quiz: quiz([
      q("q1", bi("If she ___ harder, she would have passed.", "If she ___ harder, she would have passed."), [s("studied"), s("had studied"), s("would have studied")], 1),
      q("q2", bi("If I had known, I ___ you.", "If I had known, I ___ you."), [s("would tell"), s("would have told"), s("had told")], 1),
      q("q3", bi("Which is wrong?", "Аль нь буруу вэ?"), [s("If I'd known, I'd have called."), s("If I would have known, I'd have called."), s("Had I known, I'd have called.")], 1),
      q("q4", bi("Third conditional often expresses…", "Third conditional ихэвчлэн … илэрхийлнэ."), [s("regret or relief"), s("future plans"), s("daily habits")], 0),
    ]),
  },
);

const mixedConditional = lesson(
  "b2-mixed-conditionals",
  bi("Mixed conditionals", "Холимог conditional"),
  bi("Link a past cause to a present result, or a present state to a past result.", "Өнгөрсөн шалтгааныг одоогийн үр дүнтэй, эсвэл одоогийн байдлыг өнгөрсөн үр дүнтэй холбох."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Past condition, present result", "Өнгөрсөн нөхцөл, одоогийн үр дүн"),
        bi(
          "Form: if + past perfect, would + infinitive. It imagines a different past that would change the present. If I had studied medicine, I would be a doctor now. (I didn't study medicine, so I'm not a doctor.) If they hadn't invented the internet, we wouldn't be communicating like this.\n\nTime words usually show the mix: now, today, these days, still.",
          "Бүтэц: if + past perfect, would + үйл үгийн үндсэн хэлбэр. Өнгөрсөн нөхцөл өөр байсан бол одоо хэрхэн өөр байхыг төсөөлнө. If I had studied medicine, I would be a doctor now. (Эмч сурсан бол одоо эмч байх байсан. Үнэндээ сураагүй тул эмч биш.) If they hadn't invented the internet, we wouldn't be communicating like this.\n\nЦагийн үг хольцыг ихэвчлэн заадаг: now, today, these days, still.",
        ),
      ),
      text(
        bi("Present condition, past result", "Одоогийн нөхцөл, өнгөрсөн үр дүн"),
        bi(
          "Form: if + past simple, would have + past participle. It uses a general or permanent present situation to explain a past result. If I were more organised, I would have finished the project on time. (I am not organised, so I didn't finish.) If she weren't so shy, she would have asked the question.\n\nCompare: If I had more money (now), I would have bought it (then). A mixed conditional is natural when we reflect on how a person's character or situation shaped events. Remember: were is used for all persons in formal if I were.",
          "Бүтэц: if + past simple, would have + 3-р хэлбэр. Ерөнхий эсвэл тогтмол одоогийн байдлыг ашиглан өнгөрсөн үр дүнг тайлбарлана. If I were more organised, I would have finished the project on time. (Би илүү зохион байгуулалттай бол төслөө цагт нь дуусгах байсан. Үнэндээ тийм биш тул дуусгаагүй.) If she weren't so shy, she would have asked the question.\n\nХарьцуул: If I had more money (одоо), I would have bought it (тэр үед). Хүний зан чанар, нөхцөл үйл явдлыг хэрхэн бүрдүүлснийг эргэцүүлэхэд mixed conditional зохино. Анхаар: албан ёсны if I were хэлбэр бүх хүнд were болно.",
        ),
      ),
    ],
    vocabulary: [
      w("organised", "огэнайзд", "good at planning and keeping things in order", "зохион байгуулалттай"),
      w("shy", "шай", "nervous with other people", "ичимхий"),
      w("permanent", "пөрмэнэнт", "lasting for a long time", "байнгын"),
      w("reflect on", "рифлэкт он", "to think carefully about the past", "эргэцүүлэх"),
      w("shape", "шэйп", "to influence how something develops", "бүрдүүлэх, хэлбэржүүлэх"),
      w("medicine", "мэдсин", "the study or practice of treating illness", "анагаах ухаан"),
      w("career path", "кэриэ пас", "the route of jobs a person follows", "карьерын зам"),
      w("on time", "он тайм", "not late", "цагтаа"),
    ],
    examples: [
      ex("If I had taken that job, I would be living abroad now.", "иф ай хэд тэйкэн зэт жоб, ай вүд би ливинг эброд нау", "Тэр ажлыг авсан бол би одоо гадаадад амьдарч байх байсан."),
      ex("If she weren't so careful, she wouldn't have spotted the error.", "иф ши уөрнт соу кэфэл, ши вүднт хэв спотид зи эрэр", "Тэр тийм болгоомжтой биш байсан бол алдааг олж харахгүй байсан."),
      ex("If we hadn't moved here, I wouldn't know you.", "иф уи хэднт мүүвд хиэ, ай вүднт ноу ю", "Бид энд нүүгээгүй бол би чамайг мэдэхгүй байх байсан."),
      ex("If he were more patient, he would have waited.", "иф хи уөр мор пэйшэнт, хи вүд хэв уэйтид", "Тэр илүү тэвчээртэй бол хүлээх байсан."),
    ],
    quiz: quiz([
      q("q1", bi("If I had saved money, I ___ rich now.", "If I had saved money, I ___ rich now."), [s("would have been"), s("would be"), s("will be")], 1),
      q("q2", bi("If I ___ more confident, I would have applied.", "If I ___ more confident, I would have applied."), [s("were"), s("had been"), s("would be")], 0),
      q("q3", bi("Which pattern is “past condition, present result”?", "Аль загвар “өнгөрсөн нөхцөл, одоогийн үр дүн” вэ?"), [s("if + past simple, would have + pp"), s("if + past perfect, would + infinitive"), s("if + present, will")], 1),
      q("q4", bi("If he hadn't missed the flight, he ___ here now.", "If he hadn't missed the flight, he ___ here now."), [s("would be"), s("would have been"), s("is")], 0),
    ]),
  },
);

const technologyDebate = lesson(
  "b2-technology-debate",
  bi("Discussing technology and ethics", "Технологи ба ёс зүйн хэлэлцүүлэг"),
  bi("Argue a point, agree and disagree politely, and use conditionals in discussion.", "Санал дэвшүүлэх, эелдгээр зөвшөөрөх, үгүйсгэх, нөхцөлт өгүүлбэрийг хэлэлцүүлэгт хэрэглэх."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Language of discussion", "Хэлэлцүүлгийн хэл"),
        bi(
          "Giving an opinion: In my opinion... / As I see it... / I'm convinced that... Agreeing: I couldn't agree more. / That's a fair point. Partly agreeing: I see what you mean, but... / That's true up to a point. Disagreeing politely: I'm afraid I don't see it that way. / I take your point, however...\n\nConcessions: Although AI saves time, it also raises ethical questions. While some argue it will create jobs, others fear it will replace them. Despite the risks, the benefits are significant.",
          "Санал хэлэх: In my opinion... / As I see it... / I'm convinced that... (Би итгэлтэй байна...) Санал нийлэх: I couldn't agree more. (Бүрэн санал нэг.) That's a fair point. Хэсэгчлэн: I see what you mean, but... / That's true up to a point. Эелдгээр эсэргүүцэх: I'm afraid I don't see it that way. / I take your point, however...\n\nТэнцвэртэй хэллэг: Although AI saves time, it also raises ethical questions. (ХИ цаг хэмнэдэг ч ёс зүйн асуулт дэвшүүлдэг.) While some argue it will create jobs, others fear it will replace them. Despite the risks, the benefits are significant.",
        ),
      ),
      text(
        bi("Using conditionals to argue", "Нөхцөлт өгүүлбэрээр маргах"),
        bi(
          "Conditionals make arguments vivid. Past lessons: If governments had regulated social media earlier, we wouldn't be facing this problem today (mixed). If antibiotics hadn't been discovered, millions more would have died (third). Future warnings: Unless we act, the damage will become irreversible.\n\nUseful topic words: privacy, surveillance, artificial intelligence, algorithm, regulation, bias, automation, cloning, genetic engineering, cybersecurity.",
          "Нөхцөлт өгүүлбэр аргументыг тод болгодог. Өнгөрсөнд: If governments had regulated social media earlier, we wouldn't be facing this problem today (mixed). If antibiotics hadn't been discovered, millions more would have died (third). Ирээдүйн сануулга: Unless we act, the damage will become irreversible. (Бид арга хэмжээ аваагүй бол хохирол эргэлт буцалтгүй болно.)\n\nХэрэгтэй сэдвийн үгс: privacy (хувийн нууц), surveillance (хяналт), artificial intelligence (хиймэл оюун), algorithm (алгоритм), regulation (зохицуулалт), bias (өрөөсгөл), automation (автоматжуулалт), genetic engineering (генийн инженерчлэл), cybersecurity.",
        ),
      ),
    ],
    vocabulary: [
      w("ethical", "этикэл", "relating to moral right and wrong", "ёс зүйн"),
      w("regulation", "рэгьюлэйшэн", "an official rule or control", "зохицуулалт, дүрэм"),
      w("surveillance", "сөрвэйлэнс", "close watching of people", "хяналт, ажиглалт"),
      w("algorithm", "элгэридэм", "a set of steps a computer follows", "алгоритм"),
      w("artificial", "артифишэл", "made by people, not natural", "хиймэл"),
      w("irreversible", "ирвөрсибл", "impossible to change back", "эргэлт буцалтгүй"),
      w("convinced", "кэнвинст", "completely sure", "итгэлтэй"),
      w("concession", "кэнсэшэн", "something you admit in an argument", "буулт, хүлээн зөвшөөрөлт"),
    ],
    examples: [
      ex("I couldn't agree more; privacy matters.", "ай күднт эгрий мор; прайвэси мэтэрз", "Би бүрэн санал нэг; хувийн нууц чухал."),
      ex("Although the technology is useful, it raises ethical questions.", "олзоу зэ тэкнолэжи из юүсфэл, ит рэйзиз этикэл куэсчэнз", "Технологи хэрэгтэй ч ёс зүйн асуулт дэвшүүлдэг."),
      ex("If antibiotics hadn't been discovered, many more people would have died.", "иф энтибайотикс хэднт бин дискаварэд, мэни мор пийпл вүд хэв дайд", "Антибиотик нээгдээгүй бол илүү олон хүн нас барах байсан."),
      ex("I'm afraid I don't see it that way.", "айм эфрэйд ай доунт сий ит зэт уэй", "Харамсалтай нь би тэгж харахгүй байна."),
    ],
    quiz: quiz([
      q("q1", bi("Which phrase shows strong agreement?", "Аль хэллэг хүчтэй санал нийлэхийг заана вэ?"), [s("I'm afraid not."), s("I couldn't agree more."), s("That's true up to a point.")], 1),
      q("q2", bi("___ the benefits, there are risks.", "___ the benefits, there are risks."), [s("Despite"), s("Although"), s("However")], 0, bi("Despite is followed by a noun or -ing; although by a clause.", "Despite-ийн дараа нэр үг; although-ийн дараа өгүүлбэр орно.")),
      q("q3", bi("“Irreversible” means…", "“Irreversible” гэдэг нь…"), [s("easy to repeat"), s("cannot be changed back"), s("very old")], 1),
      q("q4", bi("A polite way to disagree is…", "Эелдгээр эсэргүүцэх нь…"), [s("That's nonsense."), s("I'm afraid I don't see it that way."), s("You're wrong.")], 1),
    ]),
  },
);

const readingFleming = lesson(
  "b2-reading-accidental-discoveries",
  bi("Reading: Accidental discoveries", "Унших: Санамсаргүй нээлтүүд"),
  bi("A short reading about discoveries made by chance, full of third and mixed conditionals.", "Санамсаргүй нээсэн зүйлсийн тухай богино унших хэсэг; third, mixed conditional элбэг."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Text", "Эх"),
        bi(
          "Some of the world's greatest discoveries happened by accident. In 1928, Alexander Fleming returned from holiday and noticed that mould had been growing on one of his dishes. It had killed the bacteria around it. If he had tidied his laboratory before leaving, he would have thrown the dish away, and penicillin might never have been discovered. Today it is hard to imagine medicine without antibiotics.\n\nAnother example is the microwave oven. Percy Spencer was working on radar equipment when he realised that a chocolate bar in his pocket had melted. If he hadn't been curious, he wouldn't have investigated, and we wouldn't be heating our meals in seconds now.\n\nThese stories show that chance matters, but it is not enough. Many people had seen mould before Fleming. What made him special was the ability to recognise something unusual and ask why. As Louis Pasteur said, “Chance favours the prepared mind.”",
          "Дэлхийн хамгийн агуу нээлтүүдийн зарим нь санамсаргүй гарсан. 1928 онд Александр Флеминг амралтаасаа буцаж ирээд аягуудын нэг дээр хөгц ургасан байхыг анзаарсан. Хөгц эргэн тойрны нянг устгасан байв. Хэрэв тэр явахаасаа өмнө лабораториа цэвэрлэсэн бол аягыг хаях байсан бөгөөд пенициллин хэзээ ч нээгдэхгүй байж магадгүй байсан. Өнөөдөр антибиотикгүй анагаах ухааныг төсөөлөхөд хэцүү.\n\nӨөр жишээ нь богино долгионы зуух. Перси Спенсер радарын тоног төхөөрөмж дээр ажиллаж байтал халаасан дахь шоколад хайлсныг ойлгосон. Хэрэв тэр сониуч биш байсан бол судлахгүй байсан бөгөөд бид одоо хоолоо секундэд халаахгүй байх байсан.\n\nЭдгээр түүх тохиолдол чухал ч хангалтгүй гэдгийг харуулдаг. Флемингээс өмнө олон хүн хөгц харсан. Түүнийг онцгой болгосон зүйл бол ер бусын зүйлийг таньж “яагаад?” гэж асуух чадвар. Луи Пастерийн хэлснээр: “Тохиолдол бэлтгэлтэй оюунд тусалдаг.”",
        ),
      ),
      text(
        bi("Language to notice", "Анхаарах хэллэг"),
        bi(
          "Notice might never have been discovered (modal perfect passive), had been growing (past perfect continuous) and the two conditionals: If he had tidied..., he would have thrown... (third) and we wouldn't be heating our meals now (mixed). Also useful: by accident / by chance, favour, investigate, curious.",
          "Анхаар: might never have been discovered (modal perfect идэвхгүй), had been growing (past perfect continuous), мөн хоёр conditional: If he had tidied..., he would have thrown... (third) болон we wouldn't be heating our meals now (mixed). Мөн хэрэгтэй: by accident / by chance (санамсаргүй), favour (дэмжих), investigate (судлах), curious (сониуч).",
        ),
      ),
    ],
    vocabulary: [
      w("by accident", "бай эксидэнт", "not planned", "санамсаргүй"),
      w("mould", "моулд", "a soft fungus that grows on food", "хөгц"),
      w("bacteria", "бэктиэриэ", "tiny living things, some cause disease", "бактери, нян"),
      w("curious", "кьюэриэс", "eager to know or learn", "сониуч"),
      w("investigate", "инвэстигэйт", "to examine carefully", "судлах, шалгах"),
      w("recognise", "рэкэгнайз", "to know again, to identify", "таних"),
      w("favour", "фэйвэр", "to help or support", "дэмжих"),
      w("equipment", "иквипмэнт", "tools and machines for a job", "тоног төхөөрөмж"),
    ],
    examples: [
      ex("If he had tidied his laboratory, he would have thrown the dish away.", "иф хи хэд тайдид хиз лэборэтри, хи вүд хэв роун зэ диш эуэй", "Тэр лабораториа цэвэрлэсэн бол аягыг хаях байсан."),
      ex("Penicillin might never have been discovered.", "пэнисилин майт нэвэр хэв бин дискаварэд", "Пенициллин хэзээ ч нээгдэхгүй байж магадгүй байсан."),
      ex("If he hadn't been curious, he wouldn't have investigated.", "иф хи хэднт бин кьюэриэс, хи вүднт хэв инвэстигэйтид", "Тэр сониуч биш байсан бол судлахгүй байсан."),
      ex("Chance favours the prepared mind.", "чанс фэйвэз зэ придпэрд майнд", "Тохиолдол бэлтгэлтэй оюунд тусалдаг."),
    ],
    quiz: quiz([
      q("q1", bi("What did Fleming notice on his dish?", "Флеминг аяган дээр юуг анзаарсан бэ?"), [s("Mould that killed bacteria"), s("A chocolate bar"), s("Radar signals")], 0),
      q("q2", bi("Percy Spencer discovered the microwave when…", "Перси Спенсер богино долгионы зуухыг … нээсэн."), [s("chocolate melted in his pocket"), s("he was cooking dinner"), s("he left on holiday")], 0),
      q("q3", bi("According to the text, chance is…", "Эхэд тохиолдол бол…"), [s("enough on its own"), s("important but not enough"), s("not important")], 1),
      q("q4", bi("“Chance favours the prepared mind” means…", "“Chance favours the prepared mind” гэдэг нь…"), [s("luck helps people who are ready"), s("luck is always bad"), s("minds cannot be prepared")], 0),
    ]),
  },
);

/* ───────────── Module 4: Cities and housing ───────────── */

const urbanVocab = lesson(
  "b2-urban-life-vocabulary",
  bi("Urban life: advantages and problems", "Хотын амьдрал: давуу тал ба асуудал"),
  bi("Describe city life, services and urban problems in detail.", "Хотын амьдрал, үйлчилгээ, хотын асуудлыг нарийвчлан тодорхойлох."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Good and bad sides of the city", "Хотын сайн, муу тал"),
        bi(
          "Cities offer job opportunities, cultural events, public transport and good healthcare. But they also bring overcrowding, traffic congestion, air pollution, noise, a high cost of living and a lack of green spaces. Many cities suffer from urban sprawl (spreading outwards without plan) and homelessness.\n\nThe suburbs are residential areas outside the centre. The inner city is the older central area, which sometimes needs regeneration (improving a run-down area). A commuter travels daily to work. A rush hour is the busiest travel time.",
          "Хот нь ажлын боломж, соёлын арга хэмжээ, нийтийн тээвэр, сайн эрүүл мэндийн үйлчилгээг санал болгодог. Гэвч overcrowding (хэт төвлөрөл), traffic congestion (түгжрэл), air pollution (агаарын бохирдол), чимээ шуугиан, өндөр амьжиргааны зардал, ногоон байгууламжийн хомсдол ч дагалддаг. Олон хот urban sprawl (төлөвлөгөөгүй тэлэлт) болон орон гэргүй байдлаас болж зовдог.\n\nSuburbs нь төвөөс гадна байрлах оршин суугааны хороолол. Inner city нь хуучин төв хэсэг, заримдаа regeneration (доройтсон хэсгийг сайжруулах) шаарддаг. Commuter нь өдөр бүр ажилдаа явдаг хүн. Rush hour нь хамгийн ачаалалтай цаг.",
        ),
      ),
      text(
        bi("Describing and comparing", "Дүрслэх ба харьцуулах"),
        bi(
          "Useful collocations: heavy traffic, public transport, a bustling city, a lively atmosphere, a densely populated area, a sense of community, quality of life, cost of living. Verbs: commute, relocate, regenerate, urbanise.\n\nCompare with structures like: Life in the city is much faster than in the countryside. The more crowded a city becomes, the harder it is to live comfortably. Ulaanbaatar is one of the most rapidly growing capitals in the region.",
          "Хэрэгтэй хослол: heavy traffic (ачаалалтай замын хөдөлгөөн), public transport, a bustling city (хөл хөдөлгөөн ихтэй хот), a lively atmosphere, a densely populated area (өтгөн суурьшсан), a sense of community (нийгэмлэгийн мэдрэмж), quality of life (амьдралын чанар), cost of living. Үйл үг: commute (ажилдаа явах), relocate (нүүх), regenerate, urbanise.\n\nХарьцуулах бүтэц: Life in the city is much faster than in the countryside. The more crowded a city becomes, the harder it is to live comfortably. (Хот хэдий чинээ нягтарна, төдий чинээ тухтай амьдрахад хэцүү.) Ulaanbaatar is one of the most rapidly growing capitals in the region.",
        ),
      ),
    ],
    vocabulary: [
      w("congestion", "кэнжэсчэн", "too much traffic or crowding", "түгжрэл"),
      w("overcrowded", "оувэркраудид", "with too many people", "хэт нягтарсан"),
      w("suburb", "сабөрб", "a residential area outside the centre", "хотын захын хороолол"),
      w("commuter", "комьютэр", "a person who travels daily to work", "ажилдаа өдөр бүр зорчигч"),
      w("sprawl", "спроль", "uncontrolled spread of a city", "хотын төлөвлөгөөгүй тэлэлт"),
      w("regeneration", "риженэрэйшэн", "improvement of a run-down area", "сэргээн хөгжүүлэлт"),
      w("bustling", "баслин", "full of busy activity", "хөл хөдөлгөөн ихтэй"),
      w("quality of life", "куолити оф лайф", "how good everyday living is", "амьдралын чанар"),
      w("relocate", "риолокэйт", "to move to a new place", "нүүх, шилжин суурьших"),
    ],
    examples: [
      ex("Traffic congestion is the biggest problem in the city centre.", "трэфик кэнжэсчэн из зэ бигист проблэм ин зэ сити сэнтэр", "Хотын төвд түгжрэл хамгийн том асуудал."),
      ex("The more crowded the city gets, the higher the rents become.", "зэ мор краудид зэ сити гэтс, зэ хайэр зэ рэнтс бикам", "Хот хэдий чинээ нягтарна, түрээс төдий чинээ өснө."),
      ex("Many commuters spend two hours travelling every day.", "мэни комьютэз спэнд ту ауэз трэвэлинг эври дэй", "Олон ажилчин өдөр бүр хоёр цаг зорчдог."),
      ex("The old docks were regenerated into a lively neighbourhood.", "зи оулд докс вөр риженэрэйтид интү э лайвли нэйбэхуд", "Хуучин боомтыг цэнгэлдэг хороолол болгон сэргээсэн."),
    ],
    quiz: quiz([
      q("q1", bi("Someone who travels daily to work is a…", "Өдөр бүр ажилдаа зорчигчийг … гэнэ."), [s("commuter"), s("suburb"), s("resident only")], 0),
      q("q2", bi("Uncontrolled spread of a city is…", "Хотын хяналтгүй тэлэлт бол…"), [s("regeneration"), s("urban sprawl"), s("quality of life")], 1),
      q("q3", bi("The ___ the city, the higher the prices.", "The ___ the city, the higher the prices."), [s("bigger"), s("biggest"), s("more big")], 0),
      q("q4", bi("A “bustling” area is…", "“Bustling” газар бол…"), [s("empty and quiet"), s("full of busy activity"), s("very old")], 1),
    ]),
  },
);

const wishIfOnly = lesson(
  "b2-wish-if-only",
  bi("Wish and if only", "Wish ба if only"),
  bi("Express regret and unreal wishes about the present, the past and other people's behaviour.", "Одоо, өнгөрсөн ба бусдын үйлийн талаарх харамсал, бодит бус хүслийг илэрхийлэх."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Three patterns", "Гурван загвар"),
        bi(
          "1) Wish + past simple = regret about the present: I wish I lived in the centre. (I don't.) If only I had a bigger flat. For be, use were: I wish I were taller.\n2) Wish + past perfect = regret about the past: I wish I had bought that house. If only we hadn't moved here.\n3) Wish + would = complaint or wanting change in someone's behaviour or a situation: I wish my neighbours would be quieter. I wish it would stop raining. We do not use wish + would about ourselves: I wish I would... is wrong.",
          "1) Wish + past simple = одоогийн харамсал: I wish I lived in the centre. (Би төвд амьдарсан болоосой. Үнэндээ тэгээгүй.) If only I had a bigger flat. Be үйлд were хэрэглэнэ: I wish I were taller.\n2) Wish + past perfect = өнгөрсөнд харамсах: I wish I had bought that house. (Тэр байшинг авсан болоосой.) If only we hadn't moved here.\n3) Wish + would = гомдол, бусдын үйл эсвэл нөхцөл өөрчлөгдөхийг хүсэх: I wish my neighbours would be quieter. I wish it would stop raining. Өөрийнхөө тухай wish + would хэрэглэхгүй: I wish I would... буруу.",
        ),
      ),
      text(
        bi("If only and strength", "If only ба хүч"),
        bi(
          "If only is stronger and more emotional than wish: If only I had listened! It can stand alone: If only! Wish can also mean a polite hope: I wish you all the best. (Here no tense change.) And wish + object + noun: I wish you a happy birthday.\n\nCommon housing wishes: I wish the rent were cheaper. If only there were a park nearby. I wish the landlord would fix the heating.",
          "If only нь wish-ээс илүү хүчтэй, сэтгэл хөдлөлтэй: If only I had listened! (Сонссон болоосой!) Дангаараа ч хэрэглэж болно: If only! Wish нь эелдэг хүсэл ч илэрхийлнэ: I wish you all the best. (Энд цагийн өөрчлөлт байхгүй.) Мөн wish + хүн + нэр үг: I wish you a happy birthday.\n\nОрон сууцны түгээмэл хүсэл: I wish the rent were cheaper. If only there were a park nearby. I wish the landlord would fix the heating. (Байр эзэмшигч халаалтыг засчихсан болоосой.)",
        ),
      ),
    ],
    vocabulary: [
      w("rent", "рэнт", "money paid regularly to live in a place", "түрээс"),
      w("landlord", "лэндлорд", "the owner of a rented property", "байр эзэмшигч"),
      w("heating", "хийтин", "the system that warms a building", "халаалт"),
      w("neighbour", "нэйбэр", "a person living near you", "хөрш"),
      w("regret", "ригрэт", "sadness about something done or not done", "харамсах"),
      w("nearby", "ниэбай", "close to where you are", "ойролцоох"),
      w("flat / apartment", "флэт / эпартмэнт", "a home in a larger building", "орон сууц"),
      w("complain", "кэмплэйн", "to say you are unhappy about something", "гомдоллох"),
    ],
    examples: [
      ex("I wish I lived closer to my work.", "ай уиш ай ливд клоусэр ту май уөрк", "Ажилдаа ойр амьдарсан болоосой."),
      ex("If only we had bought the flat last year!", "иф оунли уи хэд бот зэ флэт ласт йиэ!", "Өнгөрсөн жил тэр байрыг авсан болоосой!"),
      ex("I wish the neighbours would turn the music down.", "ай уиш зэ нэйбэз вүд төрн зэ мьюзик даун", "Хөршүүд хөгжмөө намсгачихсан болоосой."),
      ex("I wish it weren't so noisy here.", "ай уиш ит уөрнт соу нойзи хиэ", "Энд ийм шуугиантай биш байсан болоосой."),
    ],
    quiz: quiz([
      q("q1", bi("I wish I ___ a garden. (I don't have one)", "I wish I ___ a garden. (I don't have one)"), [s("had"), s("have"), s("would have")], 0),
      q("q2", bi("I wish I ___ that job last year.", "I wish I ___ that job last year."), [s("took"), s("had taken"), s("would take")], 1),
      q("q3", bi("Which is wrong?", "Аль нь буруу вэ?"), [s("I wish it would stop."), s("I wish I would be taller."), s("I wish she were here.")], 1),
      q("q4", bi("I wish the landlord ___ the heating. (complaint)", "I wish the landlord ___ the heating. (complaint)"), [s("would fix"), s("fixed"), s("had fixed")], 0),
    ]),
  },
);

const preferenceStructures = lesson(
  "b2-would-rather-its-time",
  bi("Would rather, it's time and had better", "Would rather, it's time, had better"),
  bi("Express preferences, urgency and advice with unreal past forms.", "Давуу сонголт, яаралтай байдал, зөвлөгөөг илэрхийлэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Would rather", "Would rather"),
        bi(
          "With the same subject: would rather + infinitive without to: I'd rather live in the suburbs. Negative: I'd rather not move. Comparing: I'd rather rent than buy.\n\nWith a different subject: would rather + past simple (for present or future): I'd rather you didn't smoke here. I'd rather she lived nearer. For the past: would rather + past perfect: I'd rather you had told me earlier.",
          "Нэг эзэнтэй: would rather + to-гүй үйл үг: I'd rather live in the suburbs. (Би захын хороололд амьдрахыг илүүд үзнэ.) Үгүйсгэл: I'd rather not move. Харьцуулах: I'd rather rent than buy.\n\nӨөр эзэнтэй: would rather + past simple (одоо, ирээдүй): I'd rather you didn't smoke here. (Та энд тамхи татахгүй байвал дээр.) I'd rather she lived nearer. Өнгөрсөнд: would rather + past perfect: I'd rather you had told me earlier.",
        ),
      ),
      text(
        bi("It's time and had better", "It's time ба had better"),
        bi(
          "It's time + past simple (about now): It's time the council did something about the traffic. (They haven't.) It's high time / about time adds strong urgency or criticism: It's about time you found a flat. With a to-infinitive and no change of subject: It's time to go.\n\nHad better + infinitive without to gives strong advice or warning: You'd better book the viewing today. We'd better not be late. The meaning is present or future, not past.",
          "It's time + past simple (одоо): It's time the council did something about the traffic. (Зөвлөл түгжрэлтэй холбоотой юм хийх цаг болсон.) It's high time / about time нь яаралтай байдал, шүүмжлэл нэмнэ: It's about time you found a flat. Эзэн солигдохгүй бол to-үйл үг: It's time to go.\n\nHad better + to-гүй үйл үг хүчтэй зөвлөгөө, сануулга өгнө: You'd better book the viewing today. (Та үзлэгийг өнөөдөр захиалсан нь дээр.) We'd better not be late. Утга нь одоо, ирээдүй, өнгөрсөн биш.",
        ),
      ),
      note(bi("The past form after would rather / it's time is unreal: it shows the situation is not as we want, not that it is in the past.", "Would rather / it's time-ийн дараах өнгөрсөн хэлбэр бодит бус: байдал хүссэнээр биш гэсэн утга, өнгөрсөн цаг биш.")),
    ],
    vocabulary: [
      w("council", "кауэнсл", "the local government of a city", "хотын зөвлөл"),
      w("viewing", "вьюуин", "a visit to see a property for sale or rent", "орон сууц үзэх"),
      w("deposit", "дипозит", "money paid in advance as security", "барьцаа мөнгө"),
      w("lease", "лийс", "a contract for renting a property", "түрээсийн гэрээ"),
      w("urgent", "өрдженэт", "needing action very soon", "яаралтай"),
      w("about time", "эбаут тайм", "past the right time (criticism)", "цаг болсон"),
      w("rather than", "ратэр зэн", "instead of", "харин ч биш"),
      w("book", "бук", "to reserve", "захиалах"),
    ],
    examples: [
      ex("I'd rather you didn't park in front of my gate.", "айд ратэр ю диднт парк ин франт оф май гэйт", "Та миний хаалганы өмнө машин байрлуулахгүй байвал дээр."),
      ex("It's high time the council repaired this road.", "итс хай тайм зэ кауэнсл рипэйрд зис роуд", "Зөвлөл энэ замыг засах цаг болсон."),
      ex("You'd better read the lease before you sign it.", "юд бэтэр рийд зэ лийс бифор ю сайн ит", "Гэрээнд гарын үсэг зурахаасаа өмнө уншсан нь дээр."),
      ex("I'd rather rent than take out a huge mortgage.", "айд ратэр рэнт зэн тэйк аут э хьюж моргидж", "Би асар их ипотек авахаар түрээсэлсэн нь дээр."),
    ],
    quiz: quiz([
      q("q1", bi("I'd rather you ___ here. (present)", "I'd rather you ___ here. (present)"), [s("don't smoke"), s("didn't smoke"), s("won't smoke")], 1),
      q("q2", bi("It's time we ___ home.", "It's time we ___ home."), [s("go"), s("went"), s("had gone")], 1),
      q("q3", bi("You ___ hurry, or you'll miss the viewing.", "You ___ hurry, or you'll miss the viewing."), [s("had better"), s("would rather"), s("had rather to")], 0),
      q("q4", bi("I'd rather ___ than buy.", "I'd rather ___ than buy."), [s("to rent"), s("rent"), s("renting")], 1),
    ]),
  },
);

const housingProblems = lesson(
  "b2-housing-problems",
  bi("Housing problems and complaints", "Орон сууцны асуудал ба гомдол"),
  bi("Describe faults, make complaints and request action politely.", "Согог дүрслэх, гомдол гаргах, арга хэмжээ эелдгээр шаардах."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Faults and repairs", "Согог ба засвар"),
        bi(
          "Common problems: a leaking roof, damp walls, mould, a broken boiler, faulty wiring, a blocked drain, noisy neighbours, no hot water. Verbs: leak, drip, flood, crack, peel, repair, fix, replace, redecorate. A property can be run-down, spacious, cramped, well-maintained, or in need of renovation.\n\nHousing issues in society: soaring rents, a shortage of affordable housing, overpriced flats, evictions, and long waiting lists for social housing.",
          "Түгээмэл асуудал: a leaking roof (гоожсон дээвэр), damp walls (чийгтэй хана), mould (хөгц), a broken boiler (эвдэрсэн бойлер), faulty wiring (буруу цахилгаан утас), a blocked drain (бөглөрсөн шугам), noisy neighbours, no hot water. Үйл үг: leak (гоожих), drip (дусах), flood (үерлэх), crack (хагарах), peel (хуулрах), repair, fix, replace, redecorate (засварлах). Орон сууц нь run-down (муудсан), spacious (өргөн), cramped (давчуу), well-maintained (сайн арчилсан), renovation шаардлагатай байж болно.\n\nНийгмийн асуудал: soaring rents (хурдан өсөх түрээс), хямд орон сууцны хомсдол, overpriced flats, evictions (албадан нүүлгэх), нийгмийн орон сууцны урт дараалал.",
        ),
      ),
      text(
        bi("Making a complaint", "Гомдол гаргах"),
        bi(
          "Be polite but firm. I'm writing to complain about the heating, which has not worked for two weeks. I would appreciate it if you could send someone to repair it as soon as possible. I'd be grateful if the matter could be dealt with by Friday. If the problem isn't resolved, I will have no choice but to contact the housing authority.\n\nOn the phone: I'm afraid there's a serious problem with... / I've already reported this twice. / When can I expect someone to come?",
          "Эелдэг боловч шийдэмгий бай. I'm writing to complain about the heating, which has not worked for two weeks. (Халаалтын талаар гомдол гаргаж байна, хоёр долоо хоногийн турш ажиллахгүй байна.) I would appreciate it if you could send someone to repair it as soon as possible. I'd be grateful if the matter could be dealt with by Friday. If the problem isn't resolved, I will have no choice but to contact the housing authority. (Шийдэгдэхгүй бол орон сууцны байгууллагад хандахаас өөр аргагүй.)\n\nУтсаар: I'm afraid there's a serious problem with... / I've already reported this twice. / When can I expect someone to come? (Хэзээ хүн ирэх вэ?)",
        ),
      ),
    ],
    vocabulary: [
      w("leak", "лийк", "to let liquid escape through a hole", "гоожих"),
      w("damp", "дэмп", "slightly wet", "чийгтэй"),
      w("faulty", "фолти", "not working correctly", "гэмтэлтэй"),
      w("cramped", "крэмпт", "uncomfortably small", "давчуу"),
      w("renovation", "рэновэйшэн", "repair and improvement of a building", "шинэчлэн засварлалт"),
      w("eviction", "ивикшэн", "forcing someone to leave a home", "албадан нүүлгэлт"),
      w("affordable", "эфордэбл", "not too expensive", "хямд, төлж чадахуйц"),
      w("soaring", "соринг", "rising very quickly", "огцом өсөж буй"),
      w("resolve", "ризолв", "to solve a problem", "шийдвэрлэх"),
    ],
    examples: [
      ex("The roof has been leaking since the last storm.", "зэ рүүф хэз бин лийкинг синс зэ ласт сторм", "Дээвэр сүүлийн шуурганаас хойш гоожиж байна."),
      ex("I'd be grateful if the problem could be resolved by Monday.", "айд би грэйтфэл иф зэ проблэм күд би ризолвд бай мандэй", "Асуудлыг даваа гаригт багтаан шийдвэрлэж өгвөл талархах болно."),
      ex("Affordable housing is hard to find in big cities.", "эфордэбл хаузин из хард ту файнд ин биг ситиз", "Том хотод хямд орон сууц олоход хэцүү."),
      ex("The flat was cramped and in need of renovation.", "зэ флэт воз крэмпт энд ин нийд оф рэновэйшэн", "Байр давчуу бөгөөд засвар шаардлагатай байв."),
    ],
    quiz: quiz([
      q("q1", bi("“Cramped” means…", "“Cramped” гэдэг нь…"), [s("too small and uncomfortable"), s("very expensive"), s("well decorated")], 0),
      q("q2", bi("A polite complaint uses…", "Эелдэг гомдолд…"), [s("I'd be grateful if..."), s("Fix it now!"), s("This is stupid.")], 0),
      q("q3", bi("Rents that are rising very fast are…", "Хурдан өсөж буй түрээсийг … гэнэ."), [s("soaring"), s("affordable"), s("faulty")], 0),
      q("q4", bi("Forcing someone to leave their home is an…", "Хүнийг гэрээс нь албадан гаргахыг … гэнэ."), [s("renovation"), s("eviction"), s("deposit")], 1),
    ]),
  },
);

const convCity = lesson(
  "b2-conversation-moving-house",
  bi("Conversation: Moving house", "Яриа: Нүүх тухай"),
  bi("Two flatmates discuss their flat and their dream city life, using wishes and preferences.", "Хоёр байр хуваалцагчийн яриа: хүсэл, давуу сонголтыг ашигласан."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Sara: I wish we lived somewhere quieter. The neighbours upstairs played music until two last night!\nBat: I know. It's high time we talked to the landlord. I'd rather he dealt with it than have us argue with them.\nSara: And the heating still doesn't work properly. If only we had checked it before we signed the lease.\nBat: True, but if we hadn't taken this flat, we wouldn't be living so close to the metro. I'd rather put up with some noise than commute for an hour.\nSara: Fair point. Still, I wish the rent weren't so high. We'd better start looking at the suburbs.\nBat: Honestly, I'd rather we stayed in the centre. It's time we found a bigger place, though. Why don't we book a few viewings this weekend?\nSara: Good idea. If we find something affordable, we could move by next month.",
          "Сара: Бид илүү нам гүм газар амьдарсан болоосой. Дээд давхрын хөршүүд өчигдөр орой хоёр цаг хүртэл хөгжим тавьсан!\nБат: Мэдэж байна. Байр эзэмшигчтэй ярих цаг болсон. Тэднээс хэрэлдэхээс илүү эзэн нь шийдвэл дээр.\nСара: Мөн халаалт одоо ч зөв ажиллахгүй байна. Гэрээнд гарын үсэг зурахаасаа өмнө шалгасан болоосой.\nБат: Үнэн, гэхдээ бид энэ байрыг аваагүй бол метронд ийм ойр амьдрахгүй байх байсан. Нэг цаг зорчихоос илүү бага зэрэг чимээг тэвчсэн нь дээр.\nСара: Зөв санаа. Гэхдээ түрээс ийм өндөр биш болоосой. Захын хороолол руу хайж эхэлсэн нь дээр.\nБат: Үнэнээ хэлэхэд бид төвдөө үлдсэн нь дээр. Гэхдээ арай том байр олох цаг болсон. Энэ амралтын өдөр хэд хэдэн байр үзэхээр захиалчихъя?\nСара: Сайн санаа. Хямд юм олбол ирэх сар гэхэд нүүж чадна.",
        ),
      ),
      text(
        bi("Language to notice", "Анхаарах хэллэг"),
        bi(
          "Notice: I wish we lived (present regret); If only we had checked (past regret); It's high time we talked; I'd rather he dealt with it; We'd better start; if we hadn't taken this flat, we wouldn't be living (mixed conditional). Also: put up with (tolerate), a fair point (a reasonable argument).",
          "Анхаар: I wish we lived (одоогийн харамсал); If only we had checked (өнгөрсөнд харамсах); It's high time we talked; I'd rather he dealt with it; We'd better start; if we hadn't taken this flat, we wouldn't be living (mixed conditional). Мөн: put up with (тэвчих), a fair point (оновчтой санал).",
        ),
      ),
    ],
    vocabulary: [
      w("flatmate", "флэтмэйт", "a person who shares a flat", "байр хуваалцагч"),
      w("upstairs", "апстэз", "on a higher floor", "дээд давхарт"),
      w("put up with", "пут ап уиз", "to tolerate", "тэвчих"),
      w("fair point", "фэр пойнт", "a reasonable argument", "оновчтой санал"),
      w("metro", "мэтроу", "an underground train system", "метро"),
      w("argue", "аргью", "to disagree angrily", "маргах, хэрэлдэх"),
      w("deal with", "дийл уиз", "to handle a problem", "шийдвэрлэх"),
      w("honestly", "онэстли", "truthfully", "үнэнээ хэлэхэд"),
    ],
    examples: [
      ex("It's high time we talked to the landlord.", "итс хай тайм уи токт ту зэ лэндлорд", "Байр эзэмшигчтэй ярих цаг болсон."),
      ex("I'd rather put up with noise than commute for an hour.", "айд ратэр пут ап уиз нойз зэн комьют фор эн ауэ", "Нэг цаг зорчихоос чимээ тэвчсэн нь дээр."),
      ex("If only we had checked the heating before signing.", "иф оунли уи хэд чэкт зэ хийтин бифор сайнин", "Гарын үсэг зурахаасаа өмнө халаалтыг шалгасан болоосой."),
      ex("Why don't we book a few viewings this weekend?", "уай доунт уи бук э фью вьюуингз зис уикэнд?", "Энэ амралтын өдөр хэд хэдэн байр үзэхээр захиалчихвал яасан юм?"),
    ],
    quiz: quiz([
      q("q1", bi("What is the problem with the neighbours?", "Хөршүүдтэй холбоотой ямар асуудал байна вэ?"), [s("They play loud music late."), s("They never pay rent."), s("They are moving out.")], 0),
      q("q2", bi("Why does Bat prefer the centre?", "Бат яагаад төвийг илүүд үздэг вэ?"), [s("It is close to the metro."), s("It is cheaper."), s("It is greener.")], 0),
      q("q3", bi("“Put up with” means…", "“Put up with” гэдэг нь…"), [s("tolerate"), s("build"), s("complain")], 0),
      q("q4", bi("What will they do this weekend?", "Тэд энэ амралтын өдөр юу хийх вэ?"), [s("Visit flats"), s("Move out"), s("Meet the landlord")], 0),
    ]),
  },
);

/* ───────────── Module 5: Money and consumerism ───────────── */

const moneyVocab = lesson(
  "b2-money-and-finance",
  bi("Money, saving and spending", "Мөнгө, хуримтлал, зарлага"),
  bi("Talk about personal finance, debt and spending habits with natural vocabulary.", "Хувийн санхүү, өр, зарцуулалтын зуршлыг байгалийн үгээр ярих."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Earning, saving, borrowing", "Олох, хуримтлуулах, зээлэх"),
        bi(
          "You earn a salary or wage and pay tax. Your income is what you receive; your expenses are what you spend. A budget is a plan for your money. You can save up for something, invest in shares, or put money in a savings account that pays interest. If you borrow, you take out a loan or a mortgage (for a home) and must pay it back with interest. Debt is money you owe. If you can't pay, you may be in the red (overdrawn) or go bankrupt.\n\nIdioms: make ends meet (have just enough money), splash out (spend a lot on something nice), live beyond your means, a rainy-day fund, cost an arm and a leg, break the bank, tighten your belt.",
          "Та salary / wage (цалин) авч, татвар төлнө. Income нь орлого, expenses нь зарлага. Budget нь мөнгөний төлөвлөгөө. Та save up (хуримтлуулах), хувьцаанд invest хийх, хүүтэй хадгаламжид мөнгө тавьж болно. Зээлвэл loan (зээл), mortgage (орон сууцны ипотек) авч, хүүтэй нь буцааж төлнө. Debt нь өр. Төлж чадахгүй бол in the red (дансны хоосон) байж эсвэл bankrupt (дампуурах) болно.\n\nҮг хэллэг: make ends meet (бага багаар хүрэлцүүлэх), splash out (сайхан зүйлд их мөнгө үрэх), live beyond your means (боломжоосоо давж зарцуулах), a rainy-day fund (нөөц мөнгө), cost an arm and a leg (маш үнэтэй), break the bank, tighten your belt (хэмнэх).",
        ),
      ),
      text(
        bi("Attitudes to money", "Мөнгөнд хандах хандлага"),
        bi(
          "People are described as frugal or thrifty (careful), generous, extravagant (spend too freely), or tight-fisted (unwilling to spend). A bargain is something cheap for its quality; a rip-off is something overpriced. Value for money means quality worth the price.\n\nOpinion language: Money can't buy happiness, but it certainly helps. I'd rather save than spend. There's no point buying things you can't afford.",
          "Хүмүүсийг frugal / thrifty (хэмнэлттэй), generous (өгөөмөр), extravagant (үрэлгэн), tight-fisted (харамч) гэж тодорхойлно. Bargain нь чанартаа тохирсон хямд зүйл; rip-off нь хэт өндөр үнэтэй зүйл. Value for money нь үнэдээ тохирсон чанар.\n\nҮзэл бодол: Money can't buy happiness, but it certainly helps. (Мөнгө аз жаргал худалдаж авч чадахгүй ч тусалдаг нь лавтай.) I'd rather save than spend. There's no point buying things you can't afford.",
        ),
      ),
    ],
    vocabulary: [
      w("income", "инкам", "money received regularly", "орлого"),
      w("expenses", "икспэнсиз", "money spent on necessary things", "зардал"),
      w("mortgage", "моргидж", "a loan to buy a home", "ипотекийн зээл"),
      w("interest", "интрэст", "extra money paid on a loan or earned on savings", "хүү"),
      w("make ends meet", "мэйк эндз мийт", "to have just enough money to live", "бага багаар хүрэлцүүлэх"),
      w("splash out", "сплэш аут", "to spend a lot of money on a treat", "их мөнгө үрэх"),
      w("extravagant", "икстрэвэгэнт", "spending too freely", "үрэлгэн"),
      w("bargain", "баргэн", "something cheap for its quality", "хямдралтай сайн зүйл"),
      w("rip-off", "рип-оф", "something unfairly expensive", "хэтэрхий үнэтэй, залилангийн үнэ"),
    ],
    examples: [
      ex("After rent and bills, we can barely make ends meet.", "афтэр рэнт энд билз, уи кэн бээли мэйк эндз мийт", "Түрээс, төлбөрийн дараа бид бараг л хүрэлцүүлж байна."),
      ex("I decided to splash out on a really good laptop.", "ай дисайдид ту сплэш аут он э риэли гүд лэптоп", "Би үнэхээр сайн зөөврийн компьютерт их мөнгө гаргахаар шийдсэн."),
      ex("That restaurant was a rip-off; the portions were tiny.", "зэт рэстрон воз э рип-оф; зэ поршэнз вөр тайни", "Тэр ресторан хэтэрхий үнэтэй байсан; порц нь жижигхэн."),
      ex("You pay interest on a loan, but you earn it on savings.", "ю пэй интрэст он э лоун, бат ю өрн ит он сэйвингз", "Зээл дээр хүү төлж, хадгаламж дээр хүү авна."),
    ],
    quiz: quiz([
      q("q1", bi("Money you owe is…", "Төлөх ёстой мөнгө бол…"), [s("income"), s("debt"), s("interest rate"), ], 1),
      q("q2", bi("“Tighten your belt” means…", "“Tighten your belt” гэдэг нь…"), [s("spend less"), s("lose weight"), s("get a loan")], 0),
      q("q3", bi("A person who spends too freely is…", "Хэтэрхий чөлөөтэй мөнгө үрдэг хүн бол…"), [s("frugal"), s("extravagant"), s("tight-fisted")], 1),
      q("q4", bi("A mortgage is a loan to buy…", "Mortgage нь … худалдаж авах зээл."), [s("a car"), s("a home"), s("shares")], 1),
    ]),
  },
);

const shouldHave = lesson(
  "b2-should-have-ought-to-have",
  bi("Should have, ought to have and needn't have", "Should have, ought to have, needn't have"),
  bi("Criticise, regret or comment on past actions, including unnecessary ones.", "Өнгөрсөн үйлийг шүүмжлэх, харамсах, шаардлагагүй байсан үйлийг тайлбарлах."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Should have and ought to have", "Should have, ought to have"),
        bi(
          "Form: should have / ought to have + past participle. It shows that something was a good idea, but it did not happen (criticism or regret): I should have saved more money. (I didn't.) You ought to have checked the price first. Negative: shouldn't have = it was a mistake, but it happened: I shouldn't have bought that jacket.\n\nQuestions: Should I have asked for a discount? Where shouldn't they have spent so much?",
          "Бүтэц: should have / ought to have + 3-р хэлбэр. Сайн санаа байсан ч хийгээгүй (шүүмжлэл эсвэл харамсал) гэсэн утга: I should have saved more money. (Илүү мөнгө хуримтлуулах ёстой байсан, гэхдээ тэгээгүй.) You ought to have checked the price first. Үгүйсгэл: shouldn't have = алдаа байсан ч болсон: I shouldn't have bought that jacket. (Тэр хүрмийг авах ёсгүй байсан.)\n\nАсуулт: Should I have asked for a discount?",
        ),
      ),
      text(
        bi("Needn't have and didn't need to", "Needn't have ба didn't need to"),
        bi(
          "Needn't have + past participle: you did it, but it wasn't necessary. I needn't have brought cash; they accepted cards. (I brought it and it was a waste.) Didn't need to + infinitive: it wasn't necessary, and we don't say whether you did it: I didn't need to pay a deposit. (Maybe I did, maybe not.)\n\nCompare: You should have called (but you didn't) / You needn't have called (you did, no need) / You didn't need to call (no obligation).",
          "Needn't have + 3-р хэлбэр: хийсэн ч шаардлагагүй байсан. I needn't have brought cash; they accepted cards. (Бэлэн мөнгө авчирсан ч хэрэггүй байсан.) Didn't need to + үйл үг: шаардлагагүй байсан, хийсэн эсэхийг хэлэхгүй: I didn't need to pay a deposit. (Магадгүй төлсөн, магадгүй үгүй.)\n\nХарьцуул: You should have called (залгах ёстой байсан ч залгаагүй) / You needn't have called (залгасан ч хэрэггүй байсан) / You didn't need to call (үүрэг байгаагүй).",
        ),
      ),
    ],
    vocabulary: [
      w("discount", "дискаунт", "a reduction in price", "хөнгөлөлт"),
      w("refund", "рифанд", "money returned after a purchase", "мөнгө буцаалт"),
      w("receipt", "рисийт", "paper showing you paid", "баримт, чек"),
      w("unnecessary", "аннэсэсэри", "not needed", "шаардлагагүй"),
      w("waste", "уэйст", "to use something badly or uselessly", "үр дүнгүй үрэх"),
      w("deposit", "дипозит", "money paid in advance", "урьдчилгаа"),
      w("cash", "кэш", "money in notes and coins", "бэлэн мөнгө"),
      w("impulse", "импалс", "a sudden strong wish to do something", "тэсвэргүй хүсэл"),
    ],
    examples: [
      ex("I should have kept the receipt; now I can't get a refund.", "ай шүд хэв кэпт зэ рисийт; нау ай кант гэт э рифанд", "Баримтаа хадгалах ёстой байсан; одоо мөнгөө буцааж авч чадахгүй."),
      ex("You shouldn't have spent so much on a present.", "ю шүднт хэв спэнт соу мач он э прэзэнт", "Бэлэгт ийм их мөнгө үрэх ёсгүй байсан."),
      ex("We needn't have rushed; the shop was open late.", "уи нийднт хэв рашт; зэ шоп воз оупэн лэйт", "Яарах хэрэггүй байсан; дэлгүүр оройтож хүртэл нээлттэй байв."),
      ex("She ought to have compared prices before buying.", "ши от ту хэв кэмпэрд прайсиз бифор байинг", "Тэр худалдан авахаасаа өмнө үнэ харьцуулах ёстой байсан."),
    ],
    quiz: quiz([
      q("q1", bi("I wasted time and money. I ___ that.", "I wasted time and money. I ___ that."), [s("shouldn't have bought"), s("needn't buy"), s("can't have bought")], 0),
      q("q2", bi("I brought an umbrella, but it didn't rain. I ___ it.", "I brought an umbrella, but it didn't rain. I ___ it."), [s("needn't have brought"), s("should have brought"), s("mustn't bring")], 0),
      q("q3", bi("“You should have asked” means you…", "“You should have asked” гэдэг нь та…"), [s("asked"), s("didn't ask, but it was a good idea"), s("didn't need to ask")], 1),
      q("q4", bi("Which one doesn't say whether the action happened?", "Аль нь үйл болсон эсэхийг хэлдэггүй вэ?"), [s("needn't have paid"), s("didn't need to pay"), s("should have paid")], 1),
    ]),
  },
);

const mightMustCant = lesson(
  "b2-might-must-cant-have",
  bi("Deduction about the past: must have, might have, can't have", "Өнгөрсөн тухай дүгнэлт: must have, might have, can't have"),
  bi("Say how sure you are about what happened in the past.", "Өнгөрсөнд юу болсон тухай хэр итгэлтэй байгаагаа илэрхийлэх."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Degrees of certainty", "Итгэлийн түвшин"),
        bi(
          "Modal + have + past participle expresses deduction about the past. Almost certain it happened: must have: The shop must have raised its prices; everything is more expensive. Almost certain it did NOT happen: can't have / couldn't have: He can't have paid that much; he has no money. Possible: may have / might have / could have: She might have forgotten her wallet.\n\nNegative possibility: may not have / might not have: They might not have received my order. Note: for negatives of certainty we use can't have, never mustn't have.",
          "Modal + have + 3-р хэлбэр нь өнгөрсөн тухай дүгнэлт илэрхийлнэ. Бараг лавтай болсон: must have: The shop must have raised its prices; everything is more expensive. (Дэлгүүр үнээ нэмсэн байх; бүх зүйл үнэтэй болсон.) Бараг лавтай болоогүй: can't have / couldn't have: He can't have paid that much; he has no money. Боломжтой: may have / might have / could have: She might have forgotten her wallet.\n\nБолоогүй байж магадгүй: may not have / might not have: They might not have received my order. Анхаар: лавтай биш гэхдээ can't have хэрэглэнэ, mustn't have хэзээ ч биш.",
        ),
      ),
      text(
        bi("Continuous and passive", "Continuous ба passive"),
        bi(
          "Continuous: She must have been shopping all day (an activity). They can't have been working; the lights were off. Passive: The goods might have been stolen. The price must have been reduced.\n\nShopping examples: The card machine can't have been working. He must have got a bargain; he looks delighted. The advert might have influenced her decision. Past modals are about conclusions from evidence, not actual facts.",
          "Continuous: She must have been shopping all day (үйл явц). They can't have been working; the lights were off. Passive: The goods might have been stolen. The price must have been reduced.\n\nХудалдааны жишээ: The card machine can't have been working. (Картын төхөөрөмж ажиллаж байсан байж таарахгүй.) He must have got a bargain; he looks delighted. The advert might have influenced her decision. Өнгөрсөн modal нь баримт биш, нотолгооноос гарсан дүгнэлт юм.",
        ),
      ),
    ],
    vocabulary: [
      w("deduce", "дидьюс", "to reach a conclusion from evidence", "дүгнэх"),
      w("evidence", "эвидэнс", "facts that show something is true", "нотолгоо"),
      w("influence", "инфлуэнс", "to affect someone's decisions", "нөлөөлөх"),
      w("wallet", "уолит", "a small case for money and cards", "түрийвч"),
      w("order", "ордэр", "a request to buy something", "захиалга"),
      w("advert", "эдвөрт", "a public announcement promoting a product", "сурталчилгаа"),
      w("conclusion", "кэнклужэн", "a decision reached after thinking", "дүгнэлт"),
      w("certain", "сөртэн", "completely sure", "итгэлтэй"),
    ],
    examples: [
      ex("He must have spent a fortune; he's got so many bags.", "хи маст хэв спэнт э форчэн; хиз гот соу мэни бэгз", "Тэр асар их мөнгө үрсэн байх; олон уут барьсан байна."),
      ex("She can't have lost her card; I saw it this morning.", "ши кант хэв лост хэр кард; ай со ит зис морнинг", "Тэр картаа гээсэн байж таарахгүй; би өнөө өглөө харсан."),
      ex("The delivery might have been delayed by the weather.", "зэ диливрэи майт хэв бин дилэйд бай зэ уэзэр", "Хүргэлт цаг агаараас болж хоцорсон байж магадгүй."),
      ex("They must have been queuing for hours.", "зэй маст хэв бин кьюуин фор ауэз", "Тэд хэдэн цаг дараалалд зогссон байх."),
    ],
    quiz: quiz([
      q("q1", bi("The shop is empty. It ___ closed early. (almost sure)", "The shop is empty. It ___ closed early. (almost sure)"), [s("might close"), s("must have closed"), s("can't have closed")], 1),
      q("q2", bi("He ___ the price; he has no money. (almost sure not)", "He ___ the price; he has no money. (almost sure not)"), [s("must have paid"), s("can't have paid"), s("should have paid")], 1),
      q("q3", bi("Which means “perhaps”?", "Аль нь “магадгүй” гэсэн утгатай вэ?"), [s("must have"), s("might have"), s("can't have")], 1),
      q("q4", bi("The negative of “must have” (certainty) is…", "“must have”-ийн үгүйсгэл (итгэлтэй) нь…"), [s("mustn't have"), s("can't have"), s("needn't have")], 1),
    ]),
  },
);

const advertising = lesson(
  "b2-advertising-and-consumerism",
  bi("Advertising and consumer society", "Сурталчилгаа ба хэрэглээний нийгэм"),
  bi("Discuss how advertising works, consumer rights and the impact of consumerism.", "Сурталчилгаа хэрхэн ажилладаг, хэрэглэгчийн эрх, хэрэглээний нөлөөг ярих."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("How advertising persuades", "Сурталчилгаа хэрхэн итгүүлдэг вэ"),
        bi(
          "Advertisers use a slogan (a short memorable phrase), celebrity endorsement (famous people recommending a product), emotional appeal and special offers. Brand loyalty means buying the same brand again and again. Targeted ads use your online data to show what you may want. Some ads are misleading (give a false impression) and may break advertising rules.\n\nPhrases: be influenced by, fall for (be tricked by), see through (not be deceived by), persuade someone to buy, buy on impulse, get carried away.",
          "Сурталчлагчид slogan (товч дурсамжтай хэллэг), celebrity endorsement (алдартнаар сурталчлуулах), сэтгэл хөдлөлд нөлөөлөх, тусгай санал ашигладаг. Brand loyalty нь нэг брэндийг дахин дахин худалдаж авах. Targeted ads нь таны онлайн өгөгдлөөр хүссэн зүйлийг тань харуулдаг. Зарим сурталчилгаа misleading (хуурамч сэтгэгдэл төрүүлдэг) бөгөөд дүрэм зөрчиж болно.\n\nХэллэг: be influenced by (нөлөөлөгдөх), fall for (мэхлүүлэх), see through (мэхэнд орохгүй), persuade someone to buy, buy on impulse (тэсвэргүй худалдан авах), get carried away (хөтлөгдөх).",
        ),
      ),
      text(
        bi("Consumerism: for and against", "Хэрэглээний үзэл: талцсан үзэл"),
        bi(
          "Consumerism is the belief that buying more goods makes people happy. Supporters say it creates jobs and drives growth. Critics say it leads to waste, debt and environmental damage: we throw away things that could have been repaired. A throwaway society buys cheap goods and replaces them quickly.\n\nUsing modal perfects in opinion: People shouldn't have been allowed to advertise to children. Companies could have made longer-lasting products. Consumers should have been better informed. Consumer rights include the right to a refund, repair or replacement of faulty goods.",
          "Consumerism нь илүү их бараа худалдан авах нь хүнийг аз жаргалтай болгоно гэсэн үзэл. Дэмжигчид ажлын байр бий болгож, өсөлтийг хөтөлдөг гэдэг. Шүүмжлэгчид хог хаягдал, өр, байгаль орчны хохирол авчирдаг гэж үздэг: засаж болох зүйлийг хаяж байна. Throwaway society нь хямд бараа авч хурдан сольдог нийгэм.\n\nМодал perfect-ийг үзэл бодолд хэрэглэх: People shouldn't have been allowed to advertise to children. Companies could have made longer-lasting products. Consumers should have been better informed. Хэрэглэгчийн эрх: faulty бараа дээр мөнгө буцаалт, засвар, солилт авах эрх.",
        ),
      ),
    ],
    vocabulary: [
      w("slogan", "слоугэн", "a short memorable advertising phrase", "уриа үг"),
      w("endorsement", "эндорсмэнт", "public support for a product by a famous person", "алдартны сурталчилгаа"),
      w("brand loyalty", "брэнд лойэлти", "regularly buying the same brand", "брэндэд үнэнч байх"),
      w("misleading", "мислийдин", "giving a false impression", "төөрөгдүүлсэн"),
      w("fall for", "фол фор", "to be tricked by", "мэхэнд орох"),
      w("see through", "сий сруу", "to realise something is false", "мэхийг нь тайлах"),
      w("impulse buy", "импалс бай", "an unplanned purchase", "тэсвэргүй худалдан авалт"),
      w("throwaway", "срооуэуэй", "made to be used briefly and discarded", "нэг удаагийн, хаядаг"),
      w("consumer rights", "кэнсьюмэр райтс", "legal protections for buyers", "хэрэглэгчийн эрх"),
    ],
    examples: [
      ex("I fell for the advert and bought something I didn't need.", "ай фэл фор зи эдвөрт энд бот самсин ай диднт нийд", "Би сурталчилгаанд хөврөөд хэрэггүй зүйл авсан."),
      ex("Companies could have made products that last longer.", "кампэнийз күд хэв мэйд продактс зэт ласт лонгэр", "Компаниуд илүү удаан даадаг бүтээгдэхүүн хийж чадах байсан."),
      ex("The slogan was so catchy that everybody remembered it.", "зэ слоугэн воз соу кэчи зэт эвриботи римэмбэрд ит", "Уриа маш хялбар цээжлэгддэг учир бүгд санаж байсан."),
      ex("You have the right to a refund if the goods are faulty.", "ю хэв зэ райт ту э рифанд иф зэ гүдз а фолти", "Бараа гэмтэлтэй бол мөнгөө буцаан авах эрхтэй."),
    ],
    quiz: quiz([
      q("q1", bi("A short, memorable advertising phrase is a…", "Товч, санагдаж үлдэх сурталчилгааны хэллэг бол…"), [s("slogan"), s("receipt"), s("refund")], 0),
      q("q2", bi("“See through” an advert means…", "Сурталчилгааг “see through” гэдэг нь…"), [s("be tricked by it"), s("realise it is false"), s("ignore it")], 1),
      q("q3", bi("Consumers should ___ better informed.", "Consumers should ___ better informed."), [s("have been"), s("be had"), s("had been")], 0),
      q("q4", bi("A throwaway society…", "Throwaway нийгэм…"), [s("repairs everything"), s("replaces cheap goods quickly"), s("saves money")], 1),
    ]),
  },
);

const convShopping = lesson(
  "b2-conversation-at-the-shop",
  bi("Conversation: A shopping mistake", "Яриа: Худалдан авалтын алдаа"),
  bi("A dialogue about a regrettable purchase, a return and what could have been done differently.", "Харамсмаар худалдан авалт, буцаалт, өөрөөр хийж болох байсан зүйлийн тухай яриа."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Dolgor: Did you see Naraa's new phone? It must have cost a fortune.\nNaraa: Don't remind me. I shouldn't have bought it. The advert made it look amazing, but it's nearly the same as my old one.\nDolgor: You ought to have waited for the reviews. Still, you needn't have worried about the price; most shops offer a refund within fourteen days.\nNaraa: That's true, but I can't find the receipt. I must have thrown it away with the box.\nDolgor: You can't have thrown it very far! Check the recycling bin. If you hadn't acted on impulse, you wouldn't be in this mess now.\nNaraa: I know. I wish I'd compared prices first. The shop assistant might have given me a discount if I had asked.\nDolgor: Next time, sleep on it for a day before you pay.\nNaraa: Good advice. I'll be careful from now on.",
          "Долгор: Нараагийн шинэ утсыг харсан уу? Асар үнэтэй байсан байх.\nНараа: Битгий сануул. Би авах ёсгүй байсан. Сурталчилгаа гайхалтай харагдуулсан ч миний хуучин утастай бараг адилхан.\nДолгор: Сэтгэгдлийг нь хүлээх ёстой байсан. Гэхдээ үнийн талаар санаа зовох хэрэггүй байсан; ихэнх дэлгүүр арван дөрвөн хоногийн дотор мөнгө буцаадаг.\nНараа: Үнэн, гэхдээ баримтаа олохгүй байна. Хайрцагны хамт хаясан байх.\nДолгор: Яваад хол хаясан байж таарахгүй! Дахин боловсруулах сав шалга. Хэрэв тэсвэргүй авсан биш байсан бол одоо ийм хэрэгт орохгүй байсан.\nНараа: Мэдэж байна. Эхлээд үнийг харьцуулсан болоосой. Хэрэв асуусан бол худалдагч хөнгөлөлт үзүүлж магадгүй байсан.\nДолгор: Дараа нь төлөхөөсөө өмнө нэг өдөр бодож үз.\nНараа: Сайн зөвлөгөө. Одооноос болгоомжтой байна.",
        ),
      ),
      text(
        bi("Language to notice", "Анхаарах хэллэг"),
        bi(
          "Modal perfects: must have cost, shouldn't have bought, ought to have waited, needn't have worried, must have thrown, can't have thrown, might have given. Also: wish + past perfect (I wish I'd compared), a mixed conditional (If you hadn't acted on impulse, you wouldn't be in this mess now), and the idiom sleep on it (wait overnight before deciding).",
          "Modal perfect: must have cost, shouldn't have bought, ought to have waited, needn't have worried, must have thrown, can't have thrown, might have given. Мөн: wish + past perfect (I wish I'd compared), mixed conditional (If you hadn't acted on impulse, you wouldn't be in this mess now), sleep on it (шийдэхээсээ өмнө нэг шөнө бодох) хэллэг.",
        ),
      ),
    ],
    vocabulary: [
      w("fortune", "форчэн", "a very large amount of money", "асар их мөнгө"),
      w("review", "ривьюу", "an opinion about a product", "сэтгэгдэл, үнэлгээ"),
      w("act on impulse", "экт он импалс", "to do something without thinking", "тэсвэргүй үйлдэх"),
      w("in a mess", "ин э мэс", "in a difficult situation", "хүндрэлд орсон"),
      w("shop assistant", "шоп эсистэнт", "a person who serves in a shop", "худалдагч"),
      w("recycling bin", "рисайклин бин", "a container for items to be reused", "дахин боловсруулах сав"),
      w("sleep on it", "слийп он ит", "to wait overnight before deciding", "нэг шөнө бодох"),
      w("from now on", "фром нау он", "starting now and continuing", "одооноос эхлэн"),
    ],
    examples: [
      ex("I shouldn't have bought it; it's almost the same as my old one.", "ай шүднт хэв бот ит; итс олмоуст зэ сэйм эз май оулд уан", "Би үүнийг авах ёсгүй байсан; хуучин утастайгаа бараг адилхан."),
      ex("You can't have thrown it very far.", "ю кант хэв сроун ит вэри фар", "Чи үүнийг хол хаясан байж таарахгүй."),
      ex("Next time, sleep on it before you pay.", "нэкст тайм, слийп он ит бифор ю пэй", "Дараа нь төлөхөөсөө өмнө нэг шөнө бодоорой."),
      ex("The assistant might have offered a discount if I had asked.", "зи эсистэнт майт хэв офэрд э дискаунт иф ай хэд аскт", "Асуусан бол худалдагч хөнгөлөлт санал болгож магадгүй байсан."),
    ],
    quiz: quiz([
      q("q1", bi("Why is Naraa unhappy with the phone?", "Нараа яагаад утсандаа дургүй байна вэ?"), [s("It's nearly the same as her old one."), s("It was broken."), s("It was too small.")], 0),
      q("q2", bi("What can't Naraa find?", "Нараа юуг олж чадахгүй байна вэ?"), [s("The receipt"), s("The phone case"), s("The shop")], 0),
      q("q3", bi("“Sleep on it” means…", "“Sleep on it” гэдэг нь…"), [s("go to bed early"), s("wait overnight before deciding"), s("buy it quickly")], 1),
      q("q4", bi("What does Dolgor say about the receipt?", "Долгор баримтын талаар юу гэсэн бэ?"), [s("She can't have thrown it far."), s("It's useless."), s("Shops never need it.")], 0),
    ]),
  },
);

export const englishB2Part1: Module[] = [
  mod(
    1,
    "identity-and-personality",
    bi("Identity and personality", "Өвөрмөц төрх ба зан чанар"),
    bi("Describe character and identity, and tell stories with narrative tenses including the past perfect continuous.", "Зан чанар, өвөрмөц төрхийг тодорхойлж, өгүүлэмжийн цагуудаар (past perfect continuous орно) түүх ярих."),
    [personalityAdjectives, narrativePast, pastPerfectContinuous, identityVocab, convIdentity],
  ),
  mod(
    2,
    "work-and-ambition",
    bi("Work and ambition", "Ажил ба амбиц"),
    bi("Talk about careers and interviews, using future continuous, future perfect and other future forms.", "Карьер, ярилцлагын тухай future continuous, future perfect болон бусад ирээдүй хэлбэрээр ярих."),
    [careerVocab, futureContinuousPerfect, otherFutureForms, jobInterview, convInterview],
  ),
  mod(
    3,
    "science-and-discovery",
    bi("Science and discovery", "Шинжлэх ухаан ба нээлт"),
    bi("Talk about science and inventions, using third and mixed conditionals.", "Шинжлэх ухаан, шинэ бүтээлийг third ба mixed conditional ашиглан ярих."),
    [scienceVocab, thirdConditional, mixedConditional, technologyDebate, readingFleming],
  ),
  mod(
    4,
    "cities-and-housing",
    bi("Cities and housing", "Хот ба орон сууц"),
    bi("Discuss urban life and housing problems; express wishes, preferences and urgency.", "Хотын амьдрал, орон сууцны асуудлыг ярьж, хүсэл, давуу сонголт, яаралтай байдлыг илэрхийлэх."),
    [urbanVocab, wishIfOnly, preferenceStructures, housingProblems, convCity],
  ),
  mod(
    5,
    "money-and-consumerism",
    bi("Money and consumerism", "Мөнгө ба хэрэглээний нийгэм"),
    bi("Talk about money, shopping and advertising, using modal perfects to judge and deduce about the past.", "Мөнгө, худалдаа, сурталчилгааг ярьж, өнгөрсөнд modal perfect-ээр дүгнэх."),
    [moneyVocab, shouldHave, mightMustCant, advertising, convShopping],
  ),
];
