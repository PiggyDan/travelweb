import type { Lesson, Module, Bi } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/* English — C1 (Advanced), for Mongolian speakers. Modules 1–5. DRAFT, unpublished until reviewed by an English teacher. */

const mod = (number: number, slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number, title, summary, lessons });

/* ───────────── Module 1: Language and communication ───────────── */

const ppFocus = lesson(
  "c1-present-perfect-focus",
  bi("Present perfect: result or activity?", "Present perfect: үр дүн үү, үйл явц уу?"),
  bi("Choose between the simple and continuous present perfect to control what the listener focuses on.", "Present perfect simple ба continuous-ийг сонгон сонсогчийн анхаарлыг хаашаа чиглүүлэхээ удирдах."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("Same time frame, different focus", "Ижил хугацаа, өөр анхаарал"),
        bi(
          "Both forms connect the past with the present, but they highlight different things. The present perfect simple (have written) focuses on the RESULT or on how much has been achieved: I've written three reports this week. The present perfect continuous (have been writing) focuses on the ACTIVITY itself, its duration, or its visible effects now: I've been writing reports all morning, so my eyes are tired.\n\nThe continuous form is natural when the activity may be unfinished or recently stopped (How long have you been waiting?), and when we explain a present situation by its cause (The pavement is wet. It's been raining). The simple form is needed when we count or name a completed result: I've read four chapters. I've finished the draft.",
          "Хоёр хэлбэр хоёулаа өнгөрсөн ба одоог холбоно, гэхдээ өөр зүйлийг онцолно. Present perfect simple (have written) нь ҮР ДҮН эсвэл хэр их зүйл хийснийг онцолно: I've written three reports this week. (Би энэ долоо хоногт гурван тайлан бичсэн.) Present perfect continuous (have been writing) нь ҮЙЛ ЯВЦ өөрийг нь, үргэлжилсэн хугацааг эсвэл одоо харагдаж буй үр нөлөөг онцолно: I've been writing reports all morning, so my eyes are tired. (Өглөөнөөс хойш тайлан бичсэн болохоор нүд ядарсан.)\n\nҮйлдэл дуусаагүй эсвэл дөнгөж зогссон үед continuous байгалийн: How long have you been waiting? (Та хэр удаан хүлээж байна?) Мөн одоогийн байдлыг шалтгаанаар нь тайлбарлахад: The pavement is wet. It's been raining. (Явган зам нойтон байна. Бороо орж байсан.) Тоолох, дууссан үр дүнг нэрлэх үед simple хэрэгтэй: I've read four chapters. I've finished the draft.",
        ),
      ),
      text(
        bi("Traps and stative verbs", "Занганууд ба төлөв заасан үйл үг"),
        bi(
          "Stative verbs (know, belong, own, understand, be) rarely take the continuous: I've known her for years, not I've been knowing her. But some verbs work with both forms with little difference in meaning: I've lived / I've been living here since 2019. With work, live, teach, the continuous suggests something temporary or in progress: I've been living with my sister (for now). \n\nAlso notice: with a number of times or a quantity, use the simple: She has been phoning me all day (activity) but She has phoned me twelve times (count). Advanced writers use this contrast on purpose to emphasise effort (been working) or achievement (have completed).",
          "Төлөв заасан үйл үг (know, belong, own, understand, be) continuous-д ховор орно: I've known her for years гэнэ, I've been knowing her гэхгүй. Харин зарим үйл үг хоёр хэлбэрт бараг ижил утгатай: I've lived / I've been living here since 2019. Work, live, teach-тэй continuous нь түр зуурын эсвэл үргэлжилж буй байдлыг илтгэнэ: I've been living with my sister. (Би одоохондоо эгчтэйгээ амьдарч байна.)\n\nМөн анхаар: тоо ширхэг, тоо хэмжээтэй бол simple хэрэглэнэ: She has been phoning me all day (үйл явц) харин She has phoned me twelve times (тоо). Ахисан түвшний бичигчид хүчин чармайлтыг (been working) эсвэл амжилтыг (have completed) онцлохдоо энэ ялгааг зориудаар ашигладаг.",
        ),
      ),
      note(bi("Quick test: if you can add a number or 'it' as an object (three emails / it), use the simple. If you are explaining how someone feels or looks now, the continuous is likely.", "Түргэн шалгалт: тоо эсвэл «үүнийг» гэсэн тусагдахуун нэмж болох бол (three emails / it) simple хэрэглэ. Хэн нэгний одоогийн төрх, мэдрэмжийг тайлбарлаж байвал continuous байх магадлалтай.")),
    ],
    vocabulary: [
      w("draft", "драфт", "an early version of a piece of writing", "ноорог"),
      w("pavement", "пэйвмэнт", "a path for walking beside a road (British)", "явган хүний зам"),
      w("achieve", "эчив", "to succeed in doing something through effort", "бүтээх, амжилтад хүрэх"),
      w("duration", "дюрэйшн", "the length of time something lasts", "үргэлжлэх хугацаа"),
      w("in progress", "ин проугрэс", "happening now and not yet finished", "үргэлжилж буй"),
      w("temporary", "тэмпрэри", "lasting only for a short time", "түр зуурын"),
      w("stative verb", "стэйтив вёб", "a verb describing a state, not an action", "төлөв заасан үйл үг"),
      w("emphasise", "эмфэсайз", "to give special importance to something", "онцлох"),
      w("recently", "рийсэнтли", "not long ago", "саяхан"),
    ],
    examples: [
      ex("I've been revising all week, but I've only finished two units.", "айв бийн ривайзинг ол вийк, бат айв оунли финишт ту юнитс", "Би долоо хоногийн турш давтсан ч ердөө хоёр бүлэг дуусгасан."),
      ex("Your eyes are red. Have you been crying?", "ё айз ар рэд. хэв ю бийн крайинг", "Нүд чинь улаан байна. Чи уйлсан юм уу?"),
      ex("The committee has approved the budget.", "зэ кэмити хэз эпрувд зэ бажит", "Хороо төсвийг батлав."),
      ex("She's been teaching here for a decade, and she has trained over two hundred staff.", "ших'з бийн тийчинг хиэр фор э дэкэйд, энд ши хэз трэйнд оувэр ту хандрэд стаф", "Тэр энд арав жил заасаар байгаа бөгөөд хоёр зуу гаруй ажилтныг сургасан."),
    ],
    quiz: quiz([
      q("q1", bi("Which sentence emphasises a completed result?", "Аль өгүүлбэр дууссан үр дүнг онцолж байна вэ?"), [bi("I've been painting the kitchen.", "I've been painting the kitchen."), bi("I've painted the kitchen.", "I've painted the kitchen."), bi("I've been painting all day.", "I've been painting all day."), bi("I've been knowing the painter.", "I've been knowing the painter.")], 1),
      q("q2", bi("“You look exhausted.” “Yes, I ___ since six.”", "“You look exhausted.” “Yes, I ___ since six.”"), [bi("work", "work"), bi("worked", "worked"), bi("have worked", "have worked"), bi("have been working", "have been working")], 3),
      q("q3", bi("Choose the correct sentence.", "Зөв өгүүлбэрийг сонго."), [bi("I've been owning this flat for years.", "I've been owning this flat for years."), bi("She has been sending me twelve messages.", "She has been sending me twelve messages."), bi("They have owned the firm since 2010.", "They have owned the firm since 2010."), bi("He has been being late again.", "He has been being late again.")], 2, bi("Own is stative, so the simple form is used.", "Own нь төлөв заасан үйл үг тул simple хэрэглэнэ.")),
      q("q4", bi("Why is the continuous natural in “The road is closed because they've been repairing it”?", "“The road is closed because they've been repairing it” өгүүлбэрт continuous яагаад зөв бэ?"), [bi("It explains a present situation by an activity.", "Одоогийн байдлыг үйл явцаар тайлбарлаж байна."), bi("It counts how many times.", "Хэдэн удаа болсныг тоолж байна."), bi("It refers to a finished year.", "Дууссан оныг заана."), bi("It is a stative verb.", "Төлөв заасан үйл үг учир.")], 0),
    ]),
  },
);

const pastDistance = lesson(
  "c1-past-for-distance",
  bi("Past forms for politeness and distance", "Өнгөрсөн цаг: эелдэг байдал ба зай"),
  bi("Use past tenses to sound tentative, polite or hypothetical about the present.", "Одоогийн тухай эелдэг, эргэлзэнгүй, таамаглалтай ханддаг өнгөрсөн цагийн хэрэглээг сурах."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("Distance in time = distance from reality", "Цагийн зай = бодит байдлаас зай"),
        bi(
          "In advanced English a past tense does not always mean past time. It can create social or logical distance. Compare: I want to ask you something (direct) and I wanted to ask you something / I was wondering if I could ask you something (softer, more polite). The speaker uses a past form to step back and give the listener room to say no.\n\nTypical polite patterns: I was wondering whether you might…, I thought you might like to…, Would it be possible to…?, Did you want me to leave? The past continuous (I was hoping you could help) is even more tentative than the past simple (I hoped).",
          "Ахисан түвшний англи хэлэнд өнгөрсөн цаг үргэлж өнгөрсөн хугацааг заадаггүй. Энэ нь нийгмийн болон логик «зай» үүсгэнэ. Харьцуул: I want to ask you something (шууд) ба I wanted to ask you something / I was wondering if I could ask you something (илүү зөөлөн, эелдэг). Ярьж буй хүн нэг алхам ухарч, сонсогчид «үгүй» гэх боломж олгож байна.\n\nЭелдэг хэв маяг: I was wondering whether you might… (Та … болов уу гэж бодож байлаа), I thought you might like to… (Таньд таалагдах байх гэж бодсон), Would it be possible to…? (… боломжтой болов уу?), Did you want me to leave? (Намайг явахыг хүсч байна уу?) Past continuous (I was hoping you could help) нь past simple-ээс (I hoped) ч илүү эргэлзсэн өнгөтэй.",
        ),
      ),
      text(
        bi("Unreality: it's time, I'd rather, as if", "Бодит бус байдал: it's time, I'd rather, as if"),
        bi(
          "The same logic gives us past forms for present or future unreal situations. After wish and if only: I wish I knew the answer (but I don't). After it's (high) time: It's time we reviewed the policy. After would rather + a different subject: I'd rather you didn't mention it. After as if / as though: He talks as if he owned the place. In formal style, the subjunctive were is kept: If I were you… / as though it were obvious.\n\nBe careful: these past forms refer to NOW, not yesterday. For a real past meaning, use the past perfect: I wish I had known.",
          "Ижил логикоор одоо эсвэл ирээдүйн бодит бус нөхцөлд өнгөрсөн цаг хэрэглэнэ. Wish, if only-ийн дараа: I wish I knew the answer. (Хариуг мэддэг байсан бол — гэтэл мэдэхгүй.) It's (high) time-ын дараа: It's time we reviewed the policy. (Бодлогоо эргэн харах цаг болжээ.) Would rather + өөр эзэн: I'd rather you didn't mention it. (Та үүнийг дурдахгүй бол дээр.) As if / as though-ийн дараа: He talks as if he owned the place. (Тэр өөрийн эзэмшил мэт ярьдаг.) Албан хэллэгт subjunctive were хадгалагддаг: If I were you… / as though it were obvious.\n\nАнхаар: эдгээр өнгөрсөн хэлбэр ОДООГИЙН тухай, өчигдрийн тухай биш. Жинхэнэ өнгөрсөн утгад past perfect хэрэглэнэ: I wish I had known.",
        ),
      ),
      note(bi("In meetings, I was wondering… and Would you mind…? are not weak; they are the normal professional way to make requests and disagree politely.", "Хурал дээр I was wondering…, Would you mind…? нь сул байдал биш; хүсэлт тавих, эелдэгээр үл нийцэх мэргэжлийн хэвийн хэлбэр юм.")),
    ],
    vocabulary: [
      w("tentative", "тэнтэтив", "not certain or definite; cautious", "эргэлзсэн, болгоомжтой"),
      w("wonder", "вандэ", "to ask yourself a question about something", "гайхан бодох"),
      w("subjunctive", "сабжанктив", "a verb form used for unreal or formal wishes", "хүсэлт, таамаглалын хэлбэр"),
      w("policy", "полиси", "an official plan or set of rules", "бодлого"),
      w("mention", "мэншн", "to speak about something briefly", "дурдах"),
      w("step back", "стэп бэк", "to move away mentally to see things better", "ухарч харах"),
      w("hypothetical", "хайпотэтикл", "based on imagination, not fact", "таамаглалын"),
      w("room (space)", "рум", "opportunity or freedom to do something", "завсар, боломж"),
    ],
    examples: [
      ex("I was hoping you might be able to look over my application.", "ай воз хоупинг ю майт би эйбл ту лук оувэ май эпликэйшн", "Та миний өргөдлийг нэг харж өгч чадах болов уу гэж найдаж байсан юм."),
      ex("It's high time the board took this seriously.", "итс хай тайм зэ борд тук зис сиэриэсли", "Удирдах зөвлөл үүнийг ноцтой авч үзэх цаг аль хэдийн болсон."),
      ex("I'd rather you didn't share the report yet.", "айд рэзэ ю дидънт шэр зэ рипорт йэт", "Та тайланг одоохондоо бусадтай хуваалцахгүй бол дээр."),
      ex("She spoke as though the decision were already made.", "ши споук эз зоу зэ дисижн вёр олрэди мэйд", "Тэр шийдвэр аль хэдийн гарчихсан юм шиг ярьсан."),
      ex("I wish I had read the contract more carefully.", "ай виш ай хэд рэд зэ контракт мор кэафули", "Гэрээг арай анхааралтай уншсан бол сайн байжээ."),
    ],
    quiz: quiz([
      q("q1", bi("Which request is the most tentative?", "Аль хүсэлт хамгийн зөөлөн, эргэлзсэн өнгөтэй вэ?"), [bi("I want to borrow your notes.", "I want to borrow your notes."), bi("I wanted to borrow your notes.", "I wanted to borrow your notes."), bi("I was wondering if I could borrow your notes.", "I was wondering if I could borrow your notes."), bi("Lend me your notes.", "Lend me your notes.")], 2),
      q("q2", bi("It's about time you ___ a decision.", "It's about time you ___ a decision."), [bi("make", "make"), bi("made", "made"), bi("will make", "will make"), bi("have made", "have made")], 1),
      q("q3", bi("“I'd rather you ___ smoke here.” (present request)", "“I'd rather you ___ smoke here.” (одоогийн хүсэлт)"), [bi("don't", "don't"), bi("won't", "won't"), bi("didn't", "didn't"), bi("hadn't", "hadn't")], 2),
      q("q4", bi("Which sentence expresses regret about the real past?", "Аль өгүүлбэр бодит өнгөрсөнд харамсаж байна вэ?"), [bi("I wish I knew her number.", "I wish I knew her number."), bi("I wish I had called her.", "I wish I had called her."), bi("I wish I called her.", "I wish I called her."), bi("I wish I would call her.", "I wish I would call her.")], 1),
    ]),
  },
);

const hedging = lesson(
  "c1-hedging-softening",
  bi("Hedging and softening", "Hedging: зөөлрүүлэх, болгоомжлох хэллэг"),
  bi("Make claims precise and cautious with modal verbs, adverbs, and fixed phrases.", "Модал үйл үг, дайвар үг, тогтсон хэллэгээр мэдэгдлээ нарийвчилсан бөгөөд болгоомжтой болгох."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("Why we hedge", "Яагаад hedging хэрэглэдэг вэ"),
        bi(
          "Hedging means weakening a claim so that it is accurate, polite or safe to defend. In academic and professional English, absolute statements (This proves…, People always…) are risky, so writers qualify them. The main tools are:\n• modal verbs: may, might, could, would seem to\n• verbs: seem, appear, tend to, suggest, indicate\n• adverbs: arguably, presumably, broadly, somewhat, relatively, virtually\n• phrases: to some extent, in many cases, as far as I can tell, it could be argued that\n• quantifiers: a number of, a degree of, most, a fair amount of.\n\nCompare: Social media destroys attention. → Social media may well reduce attention to some extent.",
          "Hedging гэдэг нь мэдэгдлийг сулруулан үнэн зөв, эелдэг эсвэл хамгаалахад аюулгүй болгох явдал. Эрдэм шинжилгээний болон мэргэжлийн англи хэлэнд туйлын мэдэгдэл (This proves…, People always…) эрсдэлтэй тул бичигчид тэдгээрийг нөхцөлддөг. Үндсэн хэрэгслүүд:\n• модал үйл үг: may, might, could, would seem to\n• үйл үг: seem, appear, tend to, suggest, indicate\n• дайвар үг: arguably (маргаж болохоор), presumably (таамаглахад), broadly, somewhat (бага зэрэг), relatively, virtually\n• хэллэг: to some extent (тодорхой хэмжээнд), in many cases, as far as I can tell (миний мэдэхээр), it could be argued that (…гэж маргаж болно)\n• тоо хэмжээ: a number of, a degree of, most, a fair amount of.\n\nХарьцуул: Social media destroys attention. → Social media may well reduce attention to some extent. (Нийгмийн сүлжээ анхаарлыг бууруулж магадгүй, тодорхой хэмжээнд.)",
        ),
      ),
      text(
        bi("Softening in speech: disagreeing and criticising", "Ярианд зөөлрүүлэх: санал нийлэхгүй байх, шүүмжлэх"),
        bi(
          "In conversation we soften with: I'm not sure that's entirely true, I tend to think…, It seems to me that…, I'd say…, sort of / a bit / kind of, to be honest, if you don't mind my saying so. To criticise, use negative + positive: The presentation wasn't as clear as it might have been (not: It was unclear). To disagree, begin with partial agreement: That's a fair point, but I wonder whether…\n\nDo not hedge everything: too many hedges sound evasive. A good rule is one hedge per claim, placed where the uncertainty really lies.",
          "Ярианд бид зөөлрүүлэхдээ: I'm not sure that's entirely true (Энэ бүрэн үнэн гэдэгт эргэлзэж байна), I tend to think… (Би … гэж бодох хандлагатай), It seems to me that…, I'd say…, sort of / a bit / kind of (нэг иймэрхүү), to be honest, if you don't mind my saying so (хэлэхэд битгий буруу санаарай) гэх мэтийг хэрэглэнэ. Шүүмжлэхдээ сөрөг + эерэг хэлбэр ашигла: The presentation wasn't as clear as it might have been (Илтгэл арай тодорхой байж болох байсан), unclear гэж шууд хэлэхгүй. Үл нийцэхдээ хэсэгчлэн зөвшөөрч эхэл: That's a fair point, but I wonder whether… (Үнэн мөн, гэхдээ …болов уу гэж бодож байна.)\n\nБүгдийг hedge хийж болохгүй: хэт олон болбол мултарсан юм шиг сонсогдоно. Нэг мэдэгдэлд нэг hedge, үнэхээр эргэлзээтэй газраа тавих нь зөв дүрэм.",
        ),
      ),
      note(bi("Watch the stack: It would seem that it may possibly be somewhat true is over-hedged. Choose one or two signals.", "Давхарлахаас болгоомжил: It would seem that it may possibly be somewhat true нь хэт hedge. Нэг, хоёр дохио сонго.")),
    ],
    vocabulary: [
      w("arguably", "агьюабли", "it can be argued that", "маргаж болохоор"),
      w("presumably", "призюмэбли", "probably, based on what you know", "таамаглахад"),
      w("tend to", "тэнд ту", "to be likely to do or be something", "...хандлагатай"),
      w("to some extent", "ту сам икстэнт", "partly, not completely", "тодорхой хэмжээнд"),
      w("qualify (a claim)", "куолифай", "to limit a statement to make it more accurate", "мэдэгдлийг нөхцөлдөх"),
      w("evasive", "ивэйсив", "avoiding a direct answer", "мултарсан, шууд хариулдаггүй"),
      w("broadly", "бродли", "in general, without details", "ерөнхийдөө"),
      w("fair point", "фэр пойнт", "a reasonable argument", "үндэслэлтэй санал"),
      w("indicate", "индикэйт", "to show or suggest something", "заах, илтгэх"),
    ],
    examples: [
      ex("The results seem to suggest a link, although more research is needed.", "зэ ризалтс сийм ту сэджэст э линк, олзоу мор рисёч из нийдид", "Үр дүн холбоо байгааг илтгэх шиг байгаа ч илүү судалгаа хэрэгтэй."),
      ex("That's arguably the weakest part of the plan.", "затс агьюабли зэ уийкэст парт ов зэ плэн", "Энэ бол төлөвлөгөөний хамгийн сул хэсэг гэж маргаж болно."),
      ex("I tend to think the proposal is somewhat optimistic.", "ай тэнд ту синк зэ прэпоузл из самуот оптимистик", "Санал бага зэрэг хэт өөдрөг гэж би боддог."),
      ex("As far as I can tell, the delay was nobody's fault.", "эз фар эз ай кэн тэл, зэ дилэй воз ноубэдиз фолт", "Миний мэдэхээр хоцролтод хэн ч буруугүй."),
    ],
    quiz: quiz([
      q("q1", bi("Which is the most carefully hedged?", "Аль нь хамгийн болгоомжтой hedge хийсэн бэ?"), [bi("The policy has failed.", "The policy has failed."), bi("The policy will fail.", "The policy will fail."), bi("The policy seems to have been only partly successful.", "The policy seems to have been only partly successful."), bi("The policy is a disaster.", "The policy is a disaster.")], 2),
      q("q2", bi("A polite way to criticise: “Your report ___.”", "Эелдэг шүүмжлэл: “Your report ___.”"), [bi("is awful", "is awful"), bi("wasn't as detailed as it might have been", "wasn't as detailed as it might have been"), bi("is completely wrong", "is completely wrong"), bi("must be rewritten", "must be rewritten")], 1),
      q("q3", bi("“Arguably” means…", "“Arguably” гэдэг нь…"), [bi("certainly", "албаар"), bi("never", "хэзээ ч үгүй"), bi("it can be argued that", "…гэж маргаж болно"), bi("by accident", "санамсаргүй")], 2),
      q("q4", bi("What is wrong with “It would seem that it may possibly be somewhat true”?", "“It would seem that it may possibly be somewhat true” өгүүлбэрт юу буруу вэ?"), [bi("Too many hedges.", "Хэт олон hedge."), bi("No modal verb.", "Модал үйл үг байхгүй."), bi("It is too direct.", "Хэт шууд."), bi("It is in the past tense.", "Өнгөрсөн цагт байна.")], 0),
    ]),
  },
);

const commVocab = lesson(
  "c1-communication-collocations",
  bi("Communication: collocations and nuance", "Харилцаа: collocation ба утгын нарийн ялгаа"),
  bi("Describe how messages are conveyed, understood and misunderstood, with natural word partnerships.", "Мэдээлэл хэрхэн дамжиж, ойлгогдож, буруу ойлгогддогийг байгалийн үгийн хослолоор тодорхойлох."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("Getting a message across", "Санаагаа ойлгуулах"),
        bi(
          "Advanced speakers choose precise verbs. You convey a message or articulate a view; you get a point across when you make someone understand it. A speaker can be articulate (expresses ideas clearly) or inarticulate. A message can be clear-cut, ambiguous, or open to interpretation. If someone misunderstands, we say they misconstrue or misinterpret a remark; things get lost in translation.\n\nUseful collocations: strike the right tone, set the tone, read between the lines, a mixed message, body language, non-verbal cues, a breakdown in communication, build rapport, reach a consensus, speak candidly.",
          "Ахисан түвшний ярьдаг хүн нарийн үйл үг сонгодог. Та мессеж convey (дамжуулах) эсвэл үзэл бодлоо articulate (тодорхой илэрхийлэх) хийнэ; get a point across нь хэн нэгэнд ойлгуулах гэсэн үг. Хүн articulate (санаагаа тод хэлдэг) эсвэл inarticulate (санаагаа тод хэлж чаддаггүй) байж болно. Мессеж clear-cut (тодорхой), ambiguous (хоёр утгатай) эсвэл open to interpretation (янз бүрээр тайлбарлагдахуйц) байна. Хэн нэгэн буруу ойлговол misconstrue эсвэл misinterpret гэнэ; зарим зүйл lost in translation (орчуулгад алдагддаг).\n\nХэрэгтэй collocation: strike the right tone (зөв өнгө аяс олох), set the tone, read between the lines (мөр завсар унших), a mixed message (зөрчилтэй мессеж), body language, non-verbal cues (үгээр бус дохио), a breakdown in communication (харилцаа тасрах), build rapport (ойлголцол бий болгох), reach a consensus, speak candidly (илэн далангүй ярих).",
        ),
      ),
      text(
        bi("Idioms and register", "Хэвшмэл хэллэг ба хэв маяг"),
        bi(
          "Idioms add colour, but use them in appropriate registers. Informal: get the wrong end of the stick (misunderstand), beat around the bush (avoid the main point), talk at cross purposes (each person means something different), hit the nail on the head (be exactly right). More formal equivalents: misapprehend, be evasive, operate under different assumptions, be precisely correct.\n\nTone also depends on verbs of speaking. Compare murmur, mutter, whisper, declare, assert, insist, concede, hint, imply. To imply is to suggest indirectly; to infer is what the listener concludes. Many learners confuse them: The speaker implies; the listener infers.",
          "Хэвшмэл хэллэг яриаг баяжуулдаг ч тохирох хэв маягт хэрэглэх хэрэгтэй. Албан бус: get the wrong end of the stick (буруу ойлгох), beat around the bush (гол зүйлээс тойрох), talk at cross purposes (бие биенийхээ утгыг зөрүүлэн ярих), hit the nail on the head (яг таг оновчтой хэлэх). Илүү албан хэлбэр: misapprehend, be evasive, operate under different assumptions, be precisely correct.\n\nЯриа заасан үйл үгээс ч өнгө аяс хамаарна. Харьцуул: murmur (шивнэх), mutter (бувтнах), whisper, declare (тунхаглах), assert (баттай мэдэгдэх), insist, concede (зөвшөөрөх), hint (сэжүүрлэх), imply. Imply нь шууд бусаар санаа өгөх; infer нь сонсогчийн гаргасан дүгнэлт. Олон суралцагч андуурдаг: The speaker implies; the listener infers.",
        ),
      ),
      note(bi("Imply and infer are opposites in direction: the speaker implies, the listener infers.", "Imply ба infer нь эсрэг чиглэлтэй: ярьж буй хүн imply, сонсогч infer хийнэ.")),
    ],
    vocabulary: [
      w("convey", "кэнвэй", "to communicate an idea or feeling", "дамжуулах"),
      w("articulate", "артикюлэйт", "to express clearly in words", "тод илэрхийлэх"),
      w("ambiguous", "эмбигьюэс", "having more than one possible meaning", "хоёр утгатай"),
      w("misconstrue", "мискэнструу", "to understand wrongly", "буруу ойлгох"),
      w("rapport", "рэпор", "a close and harmonious relationship", "ойлголцол"),
      w("candidly", "кэндидли", "in an honest, open way", "илэн далангүй"),
      w("imply", "имплай", "to suggest without saying directly", "шууд бусаар санааг өгөх"),
      w("infer", "инфёр", "to reach a conclusion from evidence", "дүгнэх"),
      w("at cross purposes", "эт кросс пёпэсиз", "misunderstanding because aims differ", "бие биенийхээ утгыг зөрүүлэн"),
    ],
    examples: [
      ex("She struck exactly the right tone in her apology.", "ши струк игзэктли зэ райт тоун ин хёр эполэжи", "Тэр уучлалт гуйхдаа яг тохирох өнгө аяс олсон."),
      ex("We were talking at cross purposes for ten minutes.", "уи вёр толкинг эт кросс пёпэсиз фор тэн минитс", "Бид арван минут бие биенийхээ утгыг зөрүүлэн ярьсан."),
      ex("He didn't say it outright, but he implied that I was lying.", "хи диднт сэй ит аутрайт, бат хи имплайд зэт ай воз лайинг", "Тэр шууд хэлээгүй ч намайг худлаа ярьж байна гэсэн санаа өгсөн."),
      ex("From her silence, I inferred that she disagreed.", "фром хёр сайлэнс, ай инфёрд зэт ши дисэгрийд", "Түүний чимээгүй байдлаас би санал нийлэхгүй байна гэж дүгнэсэн."),
    ],
    quiz: quiz([
      q("q1", bi("The listener ___ meaning from what is said.", "Сонсогч хэлснээс утгыг ___."), [bi("implies", "implies"), bi("infers", "infers"), bi("conveys", "conveys"), bi("asserts", "asserts")], 1),
      q("q2", bi("“He's beating around the bush” means he…", "“He's beating around the bush” гэдэг нь тэр…"), [bi("is angry", "ууртай"), bi("is speaking loudly", "чанга ярьж байна"), bi("is avoiding the main point", "гол зүйлээс тойрч байна"), bi("is lying", "худлаа ярьж байна")], 2),
      q("q3", bi("Which collocation is correct?", "Аль collocation зөв бэ?"), [bi("do a good rapport", "do a good rapport"), bi("build rapport", "build rapport"), bi("make a rapport up", "make a rapport up"), bi("carry rapport", "carry rapport")], 1),
      q("q4", bi("A message with two possible readings is…", "Хоёр янзаар ойлгогдох мессеж бол…"), [bi("clear-cut", "clear-cut"), bi("candid", "candid"), bi("articulate", "articulate"), bi("ambiguous", "ambiguous")], 3),
    ]),
  },
);

const commReading = lesson(
  "c1-reading-lost-in-translation",
  bi("Reading: What gets lost in translation", "Унших: Орчуулгад юу алдагддаг вэ"),
  bi("Read an essay about cross-cultural communication and practise spotting hedging, tense choice and implication.", "Соёл хоорондын харилцааны тухай эссэ уншиж, hedging, цагийн сонголт, далд утгыг ялгаж сурах."),
  {
    minutes: 30,
    blocks: [
      text(
        bi("The text", "Эх бичвэр"),
        bi(
          "When I first started working for an international firm, I assumed that fluent English would be enough. I have since learned that it rarely is. A colleague once told me, \"That's quite interesting\", after I had presented a proposal I had spent weeks preparing. I took it as praise. It was only later that I realised, from the awkward silence that followed and from the fact that nothing changed, that she had been politely implying the opposite.\n\nThis kind of misunderstanding is not unusual. Researchers have long suggested that cultures differ in how directly meaning is expressed. In some, a speaker is expected to say exactly what is meant; in others, much of the message lies in what is left unsaid, in tone, in timing, or in who is present. Neither approach is superior, although each tends to regard the other as either blunt or evasive.\n\nWhat, then, can a learner do? First, it helps to listen for hedges: expressions such as \"I wonder whether\", \"it might be worth\" and \"with respect\" often signal disagreement rather than doubt. Second, one should resist the temptation to translate idioms literally, since they seldom survive the journey. Finally, and perhaps most importantly, it is wise to ask a clarifying question instead of guessing. I have been doing precisely that for several years now, and I have found that people appreciate it more than I had expected.",
          "Би олон улсын компанид анх ажиллаж эхлэхдээ чөлөөтэй англи хэл хангалттай гэж үзсэн. Үүнийг хэзээ ч бүрэн хангалттай биш гэдгийг хойно нь ойлгосон. Нэгэн хамт олон миний олон долоо хоног бэлдсэн саналыг танилцуулсны дараа \"That's quite interesting\" гэж хэлсэн. Би үүнийг магтаал гэж ойлгосон. Дараа нь үүссэн эвгүй чимээгүй байдал, юу ч өөрчлөгдөөгүйгээс л тэр эелдэгээр эсрэгээр нь санааг өгч байсныг ойлгосон.\n\nИймэрхүү буруу ойлголт ховор биш. Судлаачид соёл бүр утгыг хэр шууд илэрхийлдгээрээ ялгаатай гэж эртнээс үздэг. Зарим соёлд хүн хэлэх санаагаа шууд хэлэх ёстой; бусдад мессежийн ихэнх нь хэлээгүй зүйл, өнгө аяс, цаг хугацаа, хэн байгаагаас хамаардаг. Аль нь ч давуу биш, гэхдээ тус бүр нөгөөгөө бүдүүлэг эсвэл мултарсан гэж үздэг.\n\nТэгвэл суралцагч юу хийж чадах вэ? Нэгдүгээрт hedge-ийг сонсох нь тустай: \"I wonder whether\", \"it might be worth\", \"with respect\" зэрэг хэллэг нь эргэлзээ биш харин санал нийлэхгүй байгааг илтгэдэг. Хоёрдугаарт хэвшмэл хэллэгийг шууд орчуулах уруу таталтаас татгалз, учир нь тэд хөдөлгөөнд төдийлөн өнгөрдөггүй. Эцэст нь, бүр чухал нь таамаглахын оронд тодруулах асуулт асуух нь ухаалаг. Би хэдэн жилийн турш яг ингэж ирсэн бөгөөд хүмүүс үүнийг миний бодсоноос илүү үнэлдэг юм байна.",
        ),
      ),
      text(
        bi("What to notice", "Юуг анзаарах вэ"),
        bi(
          "Language points in the text: (1) I assumed… I took it as praise: past simple for a single past event; (2) I have since learned / I have been doing precisely that: present perfect simple (result) and continuous (ongoing activity, 'for several years'); (3) quite interesting is a hedge that can mean 'not very'; in British English quite often weakens the adjective; (4) she had been politely implying: past perfect continuous for background action; (5) tends to regard, it helps to, it is wise to: impersonal, hedged style typical of essays.\n\nTry it: find three expressions of hedging, one example of distance (politeness) and one use of the present perfect continuous.",
          "Эх бичвэр дэх хэлзүйн цэгүүд: (1) I assumed… I took it as praise: нэг удаагийн өнгөрсөн үйл явдалд past simple; (2) I have since learned / I have been doing precisely that: present perfect simple (үр дүн) ба continuous (үргэлжилж буй үйл, «хэдэн жилийн турш»); (3) quite interesting нь «тийм ч сонин биш» гэсэн утгатай hedge байж болно; Британи англиар quite нь тэмдэг нэрийг ихэвчлэн сулруулдаг; (4) she had been politely implying: дэвсгэр үйлдэлд past perfect continuous; (5) tends to regard, it helps to, it is wise to: эссэнд түгээмэл хүн тодорхойгүй, болгоомжтой хэв маяг.\n\nОролд: гурван hedge, нэг эелдэг зай (distance)-ийн жишээ, present perfect continuous-ийн нэг хэрэглээг ол.",
        ),
      ),
      note(bi("In British English, 'quite good' is often lukewarm; in some other varieties it can mean 'very good'. Always check context and tone.", "Британи англиар 'quite good' нь ихэвчлэн дунд зэрэг; зарим бусад хувилбарт 'very good' гэсэн утгатай байж болно. Нөхцөл, өнгө аясыг үргэлж шалга.")),
    ],
    vocabulary: [
      w("fluent", "флуэнт", "able to speak a language easily and well", "чөлөөтэй ярьдаг"),
      w("awkward", "оквэд", "uncomfortable and embarrassing", "эвгүй"),
      w("blunt", "блант", "very direct, sometimes rude", "шууд, бүдүүлэг"),
      w("superior", "сюпиэриэ", "better than another", "илүү дээгүүр"),
      w("signal", "сигнэл", "to show or indicate", "илтгэх"),
      w("resist the temptation", "ризист зэ тэмптэйшн", "to stop yourself doing something attractive", "уруу таталтаас татгалзах"),
      w("literally", "литэрэли", "word for word, exactly as written", "шууд утгаар"),
      w("clarifying question", "клэрифайинг квэсчн", "a question to make something clear", "тодруулах асуулт"),
      w("lukewarm", "лүүкуорм", "not enthusiastic", "хүйтэн дулаан"),
    ],
    examples: [
      ex("I took her silence as agreement, but I had misread it.", "ай тук хёр сайлэнс эз эгримэнт, бат ай хэд мисрэд ит", "Би түүний чимээгүй байдлыг зөвшөөрөл гэж үзсэн ч буруу уншсан байлаа."),
      ex("It might be worth checking the figures again.", "ит майт би вёс чэкинг зэ фигэз эгэйн", "Тоонуудыг дахин шалгах нь зүйтэй байж магадгүй."),
      ex("Few idioms survive a literal translation.", "фью идиэмз сёвайв э литэрэл транслэйшн", "Цөөн хэвшмэл хэллэг шууд орчуулгыг даадаг."),
      ex("I've been asking clarifying questions for years, and it has paid off.", "айв бийн аскинг клэрифайинг квэсчнз фор йиэз, энд ит хэз пэйд оф", "Би олон жил тодруулах асуулт асууж ирсэн бөгөөд үр дүнгээ өгсөн."),
    ],
    quiz: quiz([
      q("q1", bi("What did the narrator misunderstand?", "Өгүүлэгч юуг буруу ойлгосон бэ?"), [bi("A request for more time", "Илүү хугацаа хүссэн хүсэлт"), bi("A polite refusal that sounded like praise", "Магтаал мэт сонсогдсон эелдэг татгалзал"), bi("A technical term", "Техникийн нэр томьёо"), bi("A job offer", "Ажлын санал")], 1),
      q("q2", bi("According to the text, what do hedges like “I wonder whether” often signal?", "Эх бичвэрийн дагуу “I wonder whether” зэрэг hedge юуг илтгэдэг вэ?"), [bi("Real doubt", "Бодит эргэлзээ"), bi("Disagreement", "Санал нийлэхгүй байх"), bi("Excitement", "Урам зориг"), bi("Boredom", "Уйтгар")], 1),
      q("q3", bi("“Had been politely implying” is which tense?", "“Had been politely implying” аль цаг вэ?"), [bi("Past perfect continuous", "Past perfect continuous"), bi("Present perfect", "Present perfect"), bi("Past simple", "Past simple"), bi("Present continuous", "Present continuous")], 0),
      q("q4", bi("The writer's final advice is to…", "Зохиогчийн сүүлчийн зөвлөгөө бол…"), [bi("avoid foreign colleagues", "гадаад хамт олноос зайлсхий"), bi("translate idioms literally", "хэвшмэл хэллэгийг шууд орчуул"), bi("speak more loudly", "илүү чанга ярь"), bi("ask a clarifying question", "тодруулах асуулт асуу")], 3),
    ]),
  },
);

const module1 = mod(
  1,
  "language-and-communication",
  bi("Language and communication", "Хэл ба харилцаа"),
  bi("How we communicate: tense nuance, politeness and distance, hedging, and the vocabulary of meaning and misunderstanding.", "Бид хэрхэн харилцдаг вэ: цагийн нарийн утга, эелдэг байдал ба зай, hedging, утга ба буруу ойлголтын үгсийн сан."),
  [ppFocus, pastDistance, hedging, commVocab, commReading],
);

export const englishC1Part1: Module[] = [module1];
