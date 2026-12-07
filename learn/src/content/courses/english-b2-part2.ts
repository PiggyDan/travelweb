import type { Lesson, Module, Bi } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/* English — B2 (Upper intermediate), for Mongolian speakers. Modules 6–10. DRAFT, unpublished until reviewed by an English teacher. */

const mod = (number: number, slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number, title, summary, lessons });

/* ───────────── Module 6: Crime and justice ───────────── */

const crimeVocab = lesson(
  "b2x-crime-vocabulary",
  bi("Crime, law and the courts", "Гэмт хэрэг, хууль, шүүх"),
  bi("Learn the words for crimes, criminals, the police and the stages of a trial.", "Гэмт хэрэг, гэмт этгээд, цагдаа, шүүх хуралдааны үе шатуудын үгсийг сурах."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Crimes and criminals", "Гэмт хэрэг ба гэмт этгээд"),
        bi(
          "Each crime has its own word for the person who commits it: theft → thief, burglary → burglar, murder → murderer, fraud → fraudster, vandalism → vandal, shoplifting → shoplifter. The general verbs are commit a crime and break the law. A serious crime is a felony in the USA; in British English we simply say a serious offence.\n\nWhen a crime is reported, the police investigate it, look for evidence (fingerprints, CCTV footage, witness statements) and may arrest a suspect. A suspect is not guilty until a court decides so.",
          "Гэмт хэрэг бүр өөрийн гэсэн «үйлдэгч»-ийн үгтэй: theft → thief (хулгайч), burglary → burglar (орон байранд нэвтэрч хулгай хийгч), murder → murderer (алуурчин), fraud → fraudster (залилан хийгч), vandalism → vandal (эд хөрөнгө эвдэгч), shoplifting → shoplifter (дэлгүүрийн хулгайч). Ерөнхий хэллэг нь commit a crime (гэмт хэрэг үйлдэх), break the law (хууль зөрчих). Ноцтой гэмт хэргийг АНУ-д felony гэдэг; Британи англиар serious offence гэж хэлнэ.\n\nГэмт хэрэг мэдүүлэгдэхэд цагдаа investigate (мөрдөн шалгах), evidence (нотлох баримт: хурууны хээ, камерын бичлэг, гэрчийн мэдүүлэг) цуглуулж, suspect (сэжигтэн)-ийг arrest (баривчлах) боломжтой. Шүүх шийдэх хүртэл сэжигтэн гэм буруугүй гэж үздэг.",
        ),
      ),
      text(
        bi("From arrest to verdict", "Баривчлахаас шийдвэр хүртэл"),
        bi(
          "A suspect may be charged with a crime (formally accused). If there is enough evidence, the case goes to court. There, the prosecution (the lawyers who accuse) and the defence (the lawyers who protect the accused) present their arguments. Witnesses give evidence. The jury (ordinary citizens) or a judge decides the verdict: guilty or not guilty. If guilty, the judge passes a sentence: a fine, community service, a suspended sentence, or prison.\n\nCollocations to learn: stand trial, plead guilty / not guilty, be released on bail, be sentenced to five years, appeal against a verdict, be acquitted of a crime.",
          "Сэжигтэнд гэмт хэрэг charge (яллах) хийж болно. Нотлох баримт хангалттай бол хэрэг шүүхэд очно. Тэнд prosecution (яллах тал) ба defence (өмгөөлөх тал) аргументаа танилцуулна. Witness (гэрч) мэдүүлэг өгнө. Jury (тангарагтны шүүгч нар — энгийн иргэд) эсвэл шүүгч verdict (шийдвэр) гаргана: guilty (гэм буруутай) эсвэл not guilty. Гэм буруутай бол шүүгч sentence (ял) оноодог: торгууль, олон нийтийн ажил, хойшлуулсан ял эсвэл хорих ял.\n\nСурах хэллэг: stand trial (шүүгдэх), plead guilty / not guilty (гэмээ хүлээх / үгүйсгэх), be released on bail (батлан даалтад суллагдах), be sentenced to five years (таван жилийн ялаар шийтгэгдэх), appeal against a verdict (шийдвэрийг эсэргүүцэн давж заалдах), be acquitted of a crime (цагаатгагдах).",
        ),
      ),
      note(bi("Do not confuse: a lawyer works for a client; a judge decides; a witness saw something; a victim suffered the crime.", "Андуурч болохгүй: lawyer (өмгөөлөгч) үйлчлүүлэгчийнхээ төлөө ажилладаг; judge (шүүгч) шийддэг; witness (гэрч) үзсэн хүн; victim (хохирогч) гэмт хэрэгт өртсөн хүн.")),
    ],
    vocabulary: [
      w("burglary", "бёргларий", "breaking into a building to steal", "орон байранд нэвтэрч хулгайлах"),
      w("fraud", "фрод", "tricking people to get money illegally", "залилан"),
      w("evidence", "эвидэнс", "facts or objects that prove something", "нотлох баримт"),
      w("suspect", "саспэкт", "a person thought to have committed a crime", "сэжигтэн"),
      w("verdict", "вёдикт", "the court's decision: guilty or not guilty", "шүүхийн шийдвэр"),
      w("sentence", "сэнтэнс", "the punishment given by a judge", "ял, шийтгэл"),
      w("bail", "бэйл", "money paid so a suspect can wait for trial outside prison", "батлан даалт"),
      w("acquit", "экуит", "to decide officially that someone is not guilty", "цагаатгах"),
      w("witness", "уитнис", "a person who saw a crime and can describe it", "гэрч"),
    ],
    examples: [
      ex("The suspect was arrested a few hours after the burglary.", "зэ саспэкт воз эрэстид э фью аурз афтэр зэ бёргларий", "Сэжигтнийг орон байранд хулгай хийснээс хойш хэдхэн цагийн дараа баривчилсан."),
      ex("She pleaded not guilty to all charges.", "ши плийдид нот гилти ту ол чаржиз", "Тэр бүх яллагдах зүйлийг үгүйсгэсэн."),
      ex("The jury took two days to reach a verdict.", "зэ журий түк ту дэйз ту рийч э вёдикт", "Тангарагтнууд шийдвэр гаргахад хоёр хоног зарцуулсан."),
      ex("He was sentenced to three years in prison.", "хи воз сэнтэнст ту сри йирз ин призн", "Түүнд гурван жилийн хорих ял оногдуулсан."),
      ex("The witness gave evidence against the fraudster.", "зэ уитнис гэйв эвидэнс эгэнст зэ фродстэр", "Гэрч залилан хийгчийн эсрэг мэдүүлэг өгсөн."),
    ],
    quiz: quiz([
      q("q1", bi("A person who breaks into houses to steal is a…", "Байшинд нэвтэрч хулгай хийдэг хүн бол…"), [bi("burglar", "burglar"), bi("witness", "witness"), bi("juror", "juror")], 0),
      q("q2", bi("The court's final decision (guilty / not guilty) is the…", "Шүүхийн эцсийн шийдвэр (гэм буруутай / буруугүй) бол…"), [bi("sentence", "sentence"), bi("verdict", "verdict"), bi("bail", "bail")], 1, bi("The verdict is guilty or not guilty; the sentence is the punishment.", "Verdict нь гэм буруутай эсэх; sentence нь ял шийтгэл.")),
      q("q3", bi("If a court decides you did not commit the crime, you are…", "Шүүх таныг гэмт хэрэг үйлдээгүй гэж шийдвэл та…"), [bi("charged", "charged"), bi("arrested", "arrested"), bi("acquitted", "acquitted")], 2),
      q("q4", bi("Which phrase is correct?", "Аль хэллэг зөв бэ?"), [bi("do a crime", "do a crime"), bi("make a crime", "make a crime"), bi("commit a crime", "commit a crime")], 2),
    ]),
  },
);

const haveSomethingDone = lesson(
  "b2x-have-something-done",
  bi("Have / get something done", "Have / get something done: өөр хүнээр хийлгэх"),
  bi("Say that someone else did a job for you, or that something bad happened to you.", "Өөр хүнээр ажил хийлгэсэн эсвэл таагүй явдалд өртсөнөө хэлэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("The causative: have + object + past participle", "Хийлгэх хэв: have + тусагдахуун + 3-р хэлбэр"),
        bi(
          "We use have something done when we arrange for another person to do a service for us. The structure is: have (in any tense) + object + past participle. I had my passport renewed last week. She is having her flat painted. We've just had the locks changed. I must have my statement checked by a lawyer.\n\nThe important point: the subject does not do the action. If you say I repaired my car, you did it yourself. If you say I had my car repaired, a mechanic did it.\n\nQuestions and negatives use do / did: Where did you have your hair cut? I didn't have the document translated.",
          "Бид өөр хүнээр үйлчилгээ хийлгэхээр зохион байгуулахдаа have something done хэрэглэнэ. Бүтэц: have (ямар ч цагт) + тусагдахуун + 3-р хэлбэр. I had my passport renewed last week. (Би өнгөрсөн долоо хоногт паспортоо шинэчлүүлсэн.) She is having her flat painted. (Тэр байраа будуулж байна.) We've just had the locks changed. (Бид түгжээгээ дөнгөж сольсон.) I must have my statement checked by a lawyer. (Би мэдүүлгээ өмгөөлөгчөөр шалгуулах ёстой.)\n\nГол санаа: өгүүлбэрийн эзэн үйлдлийг өөрөө хийдэггүй. I repaired my car гэвэл өөрөө засна; I had my car repaired гэвэл засварчин засна.\n\nАсуулт, үгүйсгэл do / did-ээр хийгдэнэ: Where did you have your hair cut? I didn't have the document translated.",
        ),
      ),
      text(
        bi("Get something done, and bad experiences", "Get something done ба таагүй явдал"),
        bi(
          "In everyday speech, get something done is more informal: I got my phone fixed. It often suggests the job was finished with some effort or speed: We need to get this contract signed today.\n\nBoth structures can also describe something unpleasant that happened to us, without our wanting it: He had his wallet stolen on the bus. She got her car broken into outside the court. Here nobody was hired; the speaker is simply the victim. Context tells you which meaning is intended.",
          "Өдөр тутмын ярианд get something done нь арай чөлөөтэй: I got my phone fixed. (Би утсаа засуулсан.) Ажлыг хүчин чармайлтаар эсвэл хурдан дуусгасан санааг ихэвчлэн илтгэнэ: We need to get this contract signed today. (Бид энэ гэрээнд өнөөдөр гарын үсэг зуруулах хэрэгтэй.)\n\nХоёр бүтэц хоёулаа хүсээгүй таагүй явдалд өртсөнийг ч илэрхийлнэ: He had his wallet stolen on the bus. (Түүний түрийвчийг автобусанд хулгайлсан.) She got her car broken into outside the court. (Түүний машинд шүүхийн гадаа нэвтэрч оржээ.) Энд хэнийг ч хөлсөлсөнгүй; ярьж буй хүн зүгээр л хохирогч. Аль утгыг хэлж буйг нөхцөл байдал заана.",
        ),
      ),
      note(bi("Word order matters: I had the lawyer check it (had + person + base verb) is different from I had it checked (had + thing + past participle).", "Үгийн дараалал чухал: I had the lawyer check it (had + хүн + үйл үгийн үндсэн хэлбэр) нь I had it checked (had + юм + 3-р хэлбэр)-ээс өөр бүтэц.")),
    ],
    vocabulary: [
      w("renew", "ринью", "to make valid again", "сунгах, шинэчлэх"),
      w("lock", "лок", "a device to keep a door closed", "цоож, түгжээ"),
      w("statement", "стэйтмэнт", "an official written or spoken account", "мэдүүлэг, мэдэгдэл"),
      w("translate", "транслэйт", "to change words into another language", "орчуулах"),
      w("break into", "брэйк инту", "to enter a place illegally by force", "нэвтэрч орох"),
      w("install", "инстол", "to put equipment in place", "суурилуулах"),
      w("mechanic", "микэник", "a person who repairs cars", "засварчин"),
      w("notarise", "ноутэрайз", "to have a document officially certified", "нотариатаар батлуулах"),
    ],
    examples: [
      ex("We had an alarm installed after the break-in.", "уи хэд эн эларм инстолд афтэр зэ брэйк-ин", "Нэвтэрч орсны дараа бид дохиолол суурилуулсан."),
      ex("She's going to have the contract translated into Mongolian.", "ши'з гоуинг ту хэв зэ контракт транслэйтид инту монгоулиэн", "Тэр гэрээг монгол руу орчуулуулах гэж байна."),
      ex("I got my bag stolen while I was giving evidence.", "ай гот май бэг стоулэн уайл ай воз гивинг эвидэнс", "Би мэдүүлэг өгч байх хооронд цүнхээ хулгайд алдсан."),
      ex("Where did you have your documents notarised?", "уэр дид ю хэв ё докюмэнтс ноутэрайзд?", "Та бичиг баримтаа хаана нотариатаар батлуулсан бэ?"),
    ],
    quiz: quiz([
      q("q1", bi("I can't fix my laptop, so I'm going to ___.", "Би зөөврийн компьютераа засаж чадахгүй тул ___."), [bi("fix it by a technician", "fix it by a technician"), bi("have it fixed", "have it fixed"), bi("have fixed it", "have fixed it")], 1),
      q("q2", bi("Which sentence means the speaker was a victim?", "Аль өгүүлбэр ярьж буй хүн хохирогч болсныг илэрхийлж байна вэ?"), [bi("He had his car washed.", "He had his car washed."), bi("He had his car stolen.", "He had his car stolen."), bi("He had washed his car.", "He had washed his car.")], 1, bi("Nobody wants a theft; had + object + stolen shows bad luck.", "Хулгайг хэн ч хүсдэггүй; had + юм + stolen нь таагүй явдлыг илтгэнэ.")),
      q("q3", bi("Where ___ you ___ your passport photo taken?", "Where ___ you ___ your passport photo taken?"), [bi("did / have", "did / have"), bi("have / had", "have / had"), bi("do / had", "do / had")], 0),
      q("q4", bi("“She repaired the roof herself.” means…", "“She repaired the roof herself.” гэдэг нь…"), [bi("someone repaired it for her", "түүний оронд өөр хүн засна"), bi("she did the job personally", "тэр өөрөө ажлыг хийсэн"), bi("the roof was repaired later", "дээврийг хожим засна")], 1),
    ]),
  },
);

const itIsSaid = lesson(
  "b2x-it-is-said-that",
  bi("It is said that… / He is believed to…", "It is said that… / He is believed to…"),
  bi("Report opinions and rumours in a formal, impersonal way, as news and academic writing do.", "Үзэл бодол, цуу ярианы тухай мэдээ, эрдэм шинжилгээний бичигт байдаг албан, хүн тодорхойгүй хэлбэрээр дамжуулах."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Two ways to say the same thing", "Ижил санааг хоёр янзаар хэлэх"),
        bi(
          "With verbs such as say, believe, think, know, report, expect, consider, understand, we can avoid saying who holds the opinion. There are two patterns.\n\n1) It + passive + that-clause: It is said that the thief escaped through a window. It is believed that the gang operates in several countries.\n2) Subject + passive + to-infinitive: The thief is said to have escaped through a window. The gang is believed to operate in several countries.\n\nThe second pattern is more compact and is very common in news reports.",
          "say, believe, think, know, report, expect, consider, understand зэрэг үйл үгийн хувьд үзэл бодлыг хэн илэрхийлснийг заалгүй болно. Хоёр бүтэц бий.\n\n1) It + идэвхгүй үйл үг + that өгүүлбэр: It is said that the thief escaped through a window. (Хулгайч цонхоор зугтсан гэж ярьдаг.) It is believed that the gang operates in several countries. (Бүлэглэл хэд хэдэн улсад үйл ажиллагаа явуулдаг гэж үздэг.)\n2) Эзэн + идэвхгүй үйл үг + to-үйл үг: The thief is said to have escaped through a window. The gang is believed to operate in several countries.\n\nХоёр дахь бүтэц нь товч бөгөөд мэдээний бичигт маш их тохиолдоно.",
        ),
      ),
      text(
        bi("Which infinitive? Time matters", "Аль хэлбэрийг сонгох вэ? Цаг хугацаа чухал"),
        bi(
          "The infinitive shows when the action happened compared with the moment of reporting.\n• Same time / general: to + base verb → He is believed to live abroad. (He lives abroad now.)\n• Action in progress: to be + -ing → She is thought to be hiding in the capital.\n• Earlier: to have + past participle → He is said to have stolen over a million dollars.\n• Earlier and in progress: to have been + -ing → The company is reported to have been laundering money for years.\n\nIn the past, use was / were: The judge was said to have been bribed.\n\nCollocations: is alleged to (formal, unproven), is rumoured to, is understood to, is expected to, is feared to.",
          "To-үйл үгийн хэлбэр нь үйлдэл мэдээлж буй мөчөөс хойш эсвэл өмнө болсныг харуулна.\n• Яг одоо / ерөнхий: to + үндсэн хэлбэр → He is believed to live abroad. (Тэр гадаадад амьдардаг гэж үздэг.)\n• Үргэлжилж буй үйлдэл: to be + -ing → She is thought to be hiding in the capital. (Тэр нийслэлд нуугдаж байгаа гэж үздэг.)\n• Өмнө болсон: to have + 3-р хэлбэр → He is said to have stolen over a million dollars. (Тэр сая гаруй доллар хулгайлсан гэдэг.)\n• Өмнө эхэлж үргэлжилсэн: to have been + -ing → The company is reported to have been laundering money for years. (Компани олон жил мөнгө угааж ирсэн гэж мэдээлж байна.)\n\nӨнгөрсөн цагт was / were хэрэглэнэ: The judge was said to have been bribed. (Шүүгчид авлига өгсөн гэж ярьж байв.)\n\nХэллэгүүд: is alleged to (албан, батлагдаагүй), is rumoured to (цуу ярианд), is understood to, is expected to, is feared to.",
        ),
      ),
      note(bi("Journalists use allegedly and reportedly to avoid blaming someone before a court decides: The man allegedly attacked a guard.", "Сэтгүүлчид шүүх шийдэхээс өмнө хэн нэгнийг буруутгахгүйн тулд allegedly, reportedly гэж хэрэглэнэ: The man allegedly attacked a guard. (Тэр хүн хамгаалагч руу дайрсан гэх.)")),
    ],
    vocabulary: [
      w("allege", "эледж", "to say without proof that someone did wrong", "нотолгоогүйгээр буруутгах"),
      w("rumour", "румэр", "a story that many people repeat but may not be true", "цуу яриа"),
      w("gang", "гэнг", "an organised group of criminals", "бүлэглэл"),
      w("launder money", "лондэр мани", "to hide the illegal origin of money", "мөнгө угаах"),
      w("bribe", "брайб", "to give money to get an unfair advantage", "авлига өгөх"),
      w("escape", "искэйп", "to get away from a place or danger", "зугтах"),
      w("fear", "фиэр", "to be afraid that something bad is true", "түгшэх, айх"),
      w("reportedly", "рипортидли", "according to news reports", "мэдээлснээр"),
    ],
    examples: [
      ex("The mayor is said to have accepted a bribe.", "зэ мэйэр из сэд ту хэв эксэптид э брайб", "Захирагч авлига авсан гэдэг."),
      ex("It is believed that the gang operates from abroad.", "ит из билийвд зэт зэ гэнг оперэйтс фром эброд", "Бүлэглэл гадаадаас үйл ажиллагаа явуулдаг гэж үздэг."),
      ex("The suspect is thought to be living under a false name.", "зэ саспэкт из сот ту би ливинг андэр э фолс нэйм", "Сэжигтэн хуурамч нэрээр амьдарч байгаа гэж үздэг."),
      ex("The company is understood to have been losing money for years.", "зэ кампэни из андэрстуд ту хэв бийн лүзинг мани фор йирз", "Компани олон жил алдагдалтай байсан гэж ойлгогдож байна."),
    ],
    quiz: quiz([
      q("q1", bi("The painting ___ to have been stolen in 1990.", "The painting ___ to have been stolen in 1990."), [bi("believes", "believes"), bi("is believed", "is believed"), bi("is believing", "is believing")], 1),
      q("q2", bi("“People say he lives in Paris.” →", "“People say he lives in Paris.” →"), [bi("He is said to live in Paris.", "He is said to live in Paris."), bi("He is said to have lived in Paris.", "He is said to have lived in Paris."), bi("He says to live in Paris.", "He says to live in Paris.")], 0),
      q("q3", bi("Choose the best form: The robbers ___ to have escaped by boat.", "Хамгийн зөв хэлбэрийг сонго: The robbers ___ to have escaped by boat."), [bi("are thinking", "are thinking"), bi("think", "think"), bi("are thought", "are thought")], 2),
      q("q4", bi("Which sentence says the action was in progress for a long time before now?", "Аль өгүүлбэр үйлдэл одоогоос өмнө удаан үргэлжилсэн гэж хэлж байна вэ?"), [bi("is said to steal", "is said to steal"), bi("is said to have been stealing", "is said to have been stealing"), bi("is said to be stolen", "is said to be stolen")], 1),
    ]),
  },
);

const advancedPassive = lesson(
  "b2x-advanced-passive",
  bi("Advanced passive forms", "Идэвхгүй хэвийн нарийн хэлбэрүүд"),
  bi("Use the passive with modals, the perfect, the continuous, and with -ing and to-infinitive forms.", "Модаль үйл үг, төгс цаг, үргэлжлэх цаг, -ing ба to-үйл үгийн хэлбэртэй идэвхгүй хэвийг хэрэглэх."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Passive in different tenses and with modals", "Янз бүрийн цаг ба модаль үйл үгтэй идэвхгүй хэв"),
        bi(
          "The passive always contains be + past participle; only the form of be changes.\n• Present perfect: The case has been closed.\n• Past perfect: The evidence had been destroyed before the police arrived.\n• Present continuous: The suspect is being questioned now.\n• Past continuous: The building was being searched when I arrived.\n• Future: The verdict will be announced on Friday.\n• Modal: The law must be changed. The files could have been deleted. Nobody should be treated unfairly.\n\nThere is no passive for the future continuous or perfect continuous in everyday use; use the active instead.",
          "Идэвхгүй хэв үргэлж be + 3-р хэлбэр байна; зөвхөн be-ийн хэлбэр өөрчлөгдөнө.\n• Present perfect: The case has been closed. (Хэргийг хаасан.)\n• Past perfect: The evidence had been destroyed before the police arrived. (Цагдаа очихоос өмнө нотлох баримтыг устгасан байсан.)\n• Present continuous: The suspect is being questioned now. (Сэжигтнээс одоо байцааж байна.)\n• Past continuous: The building was being searched when I arrived. (Намайг очиход барилгыг нэгжиж байсан.)\n• Ирээдүй: The verdict will be announced on Friday. (Шийдвэрийг баасан гарагт зарлана.)\n• Модаль: The law must be changed. (Хуулийг өөрчлөх ёстой.) The files could have been deleted. (Файлуудыг устгасан байж болзошгүй.) Nobody should be treated unfairly. (Хэнтэй ч шударга бусаар харьцаж болохгүй.)\n\nАмьдралд ирээдүйн үргэлжлэх болон төгс үргэлжлэх цагийн идэвхгүй хэв хэрэглэгддэггүй; идэвхтэй хэвийг ашигла.",
        ),
      ),
      text(
        bi("Passive -ing and passive infinitive", "Идэвхгүй -ing ба идэвхгүй to-үйл үг"),
        bi(
          "After prepositions and some verbs we use being + past participle: He hates being told what to do. She was afraid of being sent to prison. After want, expect, hope, need and adjectives we use to be + past participle: He expects to be released soon. The prisoner wants to be moved. For something earlier: to have been + past participle: She seems to have been misunderstood.\n\nWe also use the passive with verbs that have two objects: I was given a warning (rather than A warning was given to me). The passive helps when the doer is unknown, unimportant, or when we want to put the main information at the start or end of the sentence.",
          "Угтвар үг болон зарим үйл үгийн дараа being + 3-р хэлбэр хэрэглэнэ: He hates being told what to do. (Тэр юу хийхийг нь хэлж өгөхийг үзэн яддаг.) She was afraid of being sent to prison. (Тэр шоронд явуулагдахаас айж байв.) want, expect, hope, need ба тэмдэг нэрийн дараа to be + 3-р хэлбэр: He expects to be released soon. (Тэр удахгүй суллагдана гэж найдаж байна.) The prisoner wants to be moved. (Хоригдол шилжүүлэгдэхийг хүсэж байна.) Өмнө болсон зүйлд to have been + 3-р хэлбэр: She seems to have been misunderstood. (Түүнийг буруу ойлгосон бололтой.)\n\nХоёр тусагдахуунтай үйл үгээр ч идэвхгүй хэв хийж болно: I was given a warning. (Надад анхааруулга өгсөн.) Идэвхгүй хэв нь үйлдэгч үл мэдэгдэх, чухал биш үед, эсвэл гол мэдээллийг өгүүлбэрийн эхэнд, төгсгөлд тавихад тус болдог.",
        ),
      ),
      note(bi("Passive does not work with intransitive verbs: say The accident happened, never The accident was happened.", "Тусагдахуунгүй үйл үгээр идэвхгүй хэв үүсдэггүй: The accident happened гэж хэл, The accident was happened гэж хэзээ ч хэлж болохгүй.")),
    ],
    vocabulary: [
      w("question", "квэсчэн", "to ask someone many questions officially", "байцаах"),
      w("search", "сёрч", "to look carefully for something", "нэгжих, хайх"),
      w("destroy", "дистрой", "to damage something so it no longer exists", "устгах"),
      w("release", "рилийс", "to let someone go free", "суллах"),
      w("warning", "уорнинг", "a statement that tells you about possible danger", "анхааруулга"),
      w("misunderstand", "мисандэрстэнд", "to understand wrongly", "буруу ойлгох"),
      w("treat", "трийт", "to behave towards someone in a certain way", "харьцах"),
      w("announce", "энаунс", "to say publicly and officially", "зарлах"),
    ],
    examples: [
      ex("The evidence had been destroyed before anyone noticed.", "зи эвидэнс хэд бийн дистройд бифор эниуан ноутист", "Хэн ч анзаарахаас өмнө нотлох баримтыг устгасан байсан."),
      ex("The suspect is being questioned at the moment.", "зэ саспэкт из бийинг квэсчэнд эт зэ моумэнт", "Сэжигтнээс яг одоо байцааж байна."),
      ex("He hates being treated like a criminal.", "хи хэйтс бийинг трийтид лайк э криминал", "Түүнд гэмт хэрэгтэн шиг харьцахыг үзэн яддаг."),
      ex("The prisoner expects to be released next month.", "зэ признэр икспэкст ту би рилийст нэкст манс", "Хоригдол ирэх сард суллагдана гэж найдаж байна."),
    ],
    quiz: quiz([
      q("q1", bi("The decision ___ yet.", "The decision ___ yet."), [bi("hasn't made", "hasn't made"), bi("hasn't been made", "hasn't been made"), bi("isn't making", "isn't making")], 1),
      q("q2", bi("She was afraid of ___ to prison.", "She was afraid of ___ to prison."), [bi("being sent", "being sent"), bi("to be sent", "to be sent"), bi("sending", "sending")], 0),
      q("q3", bi("Which sentence is wrong?", "Аль өгүүлбэр буруу вэ?"), [bi("The house is being painted.", "The house is being painted."), bi("The accident was happened last night.", "The accident was happened last night."), bi("The rules must be followed.", "The rules must be followed.")], 1, bi("happen is intransitive: it has no passive.", "happen нь тусагдахуунгүй үйл үг: идэвхгүй хэв үүсгэхгүй.")),
      q("q4", bi("“Someone was searching the office when we arrived.” →", "“Someone was searching the office when we arrived.” →"), [bi("The office was searched when we arrived.", "The office was searched when we arrived."), bi("The office was being searched when we arrived.", "The office was being searched when we arrived."), bi("The office had been searching when we arrived.", "The office had been searching when we arrived.")], 1),
    ]),
  },
);

const courtReading = lesson(
  "b2x-court-report-reading",
  bi("Reading: a court report", "Унших: шүүхийн мэдээ"),
  bi("Read a news report about a trial and notice the passive forms and the formal vocabulary.", "Шүүх хурлын тухай мэдээг уншиж, идэвхгүй хэв ба албан үгсийг ажиглах."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Text: “Fraud trial ends in prison sentence”", "Эх: «Залилангийн хэрэг хорих ялаар өндөрлөлөө»"),
        bi(
          "A 45-year-old accountant, Daniel Harker, was sentenced to four years in prison yesterday after being found guilty of fraud. The court heard that he had been transferring small amounts of money from his employer's accounts for six years. In total, almost £900,000 is believed to have been taken.\n\nThe fraud was only discovered when a new manager had the accounts checked by an independent auditor. Harker, who had pleaded not guilty, was said to have lived a luxurious life, and he was arrested at the airport while trying to leave the country.\n\nThe judge told him that he had abused the trust of colleagues who had been treated as friends. His lawyer announced that the verdict would be appealed. Some of the money is expected to be recovered from Harker's properties.",
          "45 настай нягтлан бодогч Даниел Харкер залилан хийсэн гэм буруутайд тооцогдсоныхоо дараа өчигдөр дөрвөн жилийн хорих ялаар шийтгэгдлээ. Шүүх хурал дээр тэрээр зургаан жилийн турш ажил олгогчийнхоо дансны мөнгийг бага багаар шилжүүлсэн гэдгийг сонссон. Нийтдээ ойролцоогоор 900,000 фунт авсан гэж үзэж байна.\n\nЗалилан нь шинэ менежер дансыг бие даасан аудиторөөр шалгуулах хүртэл илрээгүй. Гэмээ үгүйсгэж байсан Харкер тансаг амьдралаар амьдарч байсан гэдэг бөгөөд тэр улсаас гарахыг оролдож байхдаа нисэх онгоцны буудал дээр баривчлагдсан.\n\nШүүгч түүнд найз шигээ харьцаж байсан хамт олныхоо итгэлийг урвуулан ашигласан гэж хэлэв. Өмгөөлөгч нь шийдвэрийг давж заалдана гэж мэдэгдсэн. Зарим мөнгийг Харкерын эд хөрөнгөөс эргүүлэн авна гэж найдаж байна.",
        ),
      ),
      text(
        bi("What to notice", "Анхаарах зүйлс"),
        bi(
          "Passive forms in the text: was sentenced, being found guilty, had been transferring (active, past perfect continuous), is believed to have been taken, was discovered, had the accounts checked (causative), was said to have lived, was arrested, would be appealed, is expected to be recovered.\n\nNotice how a news report puts the important fact first and mostly avoids naming who did the action. Try summarising the story in three sentences using your own words.",
          "Эх доторх идэвхгүй хэлбэрүүд: was sentenced, being found guilty, is believed to have been taken, was discovered, was said to have lived, was arrested, would be appealed, is expected to be recovered. Мөн had the accounts checked (хийлгэх хэв) байна; had been transferring нь идэвхтэй past perfect continuous.\n\nМэдээнд чухал баримтыг эхэнд тавьж, үйлдлийг хэн хийснийг ихэвчлэн нэрлэдэггүйг анзаар. Түүхийг өөрийн үгээр гурван өгүүлбэрт багтааж хураангуйлж үз.",
        ),
      ),
    ],
    vocabulary: [
      w("accountant", "экаунтэнт", "a person who manages financial records", "нягтлан бодогч"),
      w("transfer", "трэнсфёр", "to move money or things from one place to another", "шилжүүлэх"),
      w("auditor", "ордитэр", "a person who checks financial accounts officially", "аудитор"),
      w("luxurious", "лагжюриэс", "very comfortable and expensive", "тансаг"),
      w("abuse trust", "эбьюз траст", "to use someone's trust in a bad way", "итгэлийг урвуулах"),
      w("appeal", "эпийл", "to ask a higher court to change a decision", "давж заалдах"),
      w("recover", "рикавэр", "to get back something lost or stolen", "эргүүлэн авах"),
      w("property", "пропэрти", "buildings or land that someone owns", "эд хөрөнгө"),
    ],
    examples: [
      ex("He was found guilty after a three-week trial.", "хи воз фаунд гилти афтэр э сри-уийк трайэл", "Гурван долоо хоногийн шүүх хурлын дараа түүнийг гэм буруутайд тооцсон."),
      ex("The accounts were checked by an independent auditor.", "зи экаунтс вөр чэкт бай эн индипэндэнт ордитэр", "Дансыг бие даасан аудитор шалгасан."),
      ex("The verdict is expected to be appealed.", "зэ вёдикт из икспэктид ту би эпийлд", "Шийдвэрийг давж заалдана гэж найдаж байна."),
      ex("Part of the money has been recovered.", "паат ов зэ мани хэз бийн рикавэрд", "Мөнгөний нэг хэсгийг эргүүлэн авсан."),
    ],
    quiz: quiz([
      q("q1", bi("How long was Harker sentenced to prison?", "Харкерт хэдэн жилийн хорих ял оногдсон бэ?"), [bi("Six years", "Зургаан жил"), bi("Four years", "Дөрвөн жил"), bi("Nine years", "Есөн жил")], 1),
      q("q2", bi("How was the fraud discovered?", "Залиланг яаж илрүүлсэн бэ?"), [bi("A witness called the police", "Гэрч цагдаа дуудсан"), bi("The accounts were checked by an auditor", "Дансыг аудитор шалгасан"), bi("Harker confessed", "Харкер гэмээ хүлээсэн")], 1),
      q("q3", bi("“Is believed to have been taken” refers to…", "“Is believed to have been taken” нь…"), [bi("the money", "мөнгө"), bi("the auditor", "аудитор"), bi("the judge", "шүүгч")], 0),
      q("q4", bi("What did Harker's lawyer say?", "Харкерын өмгөөлөгч юу гэсэн бэ?"), [bi("He would pay the money back", "Мөнгийг буцааж төлнө"), bi("The verdict would be appealed", "Шийдвэрийг давж заалдана"), bi("The trial was unfair to the judge", "Шүүгчид шударга бус байсан")], 1),
    ]),
  },
);

/* ───────────── Module 7: Health and mind ───────────── */

const wellbeingVocab = lesson(
  "b2x-wellbeing-vocabulary",
  bi("Mental health and wellbeing", "Сэтгэл зүй, сайн сайхан байдал"),
  bi("Talk about stress, emotions, habits and getting help without sounding clinical or cold.", "Стресс, сэтгэл хөдлөл, зуршил, тусламж авах талаар хүйтэн биш, байгалийн ярих."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Stress, anxiety and burnout", "Стресс, түгшүүр, ядралт"),
        bi(
          "Stress is a normal reaction to pressure, but long-term stress can cause anxiety (constant worry) or burnout (complete mental and physical exhaustion, usually from work). People may feel overwhelmed (unable to cope), low (sad, with little energy) or on edge (nervous). Depression is a medical condition, not just a bad mood: it lasts weeks or months.\n\nUseful verbs: cope with pressure, bottle up your feelings (not talk about them), snap at someone (speak angrily), open up to a friend, wind down after work, burn out.",
          "Stress (стресс) нь дарамтад үзүүлэх хэвийн хариу ч урт хугацааны стресс anxiety (байнгын түгшүүр) эсвэл burnout (ажлаас үүдэлтэй сэтгэл, бие махбодийн бүрэн ядралт) үүсгэж болно. Хүн overwhelmed (даван туулж чадахаа болих), low (гунигтай, эрч хүчгүй), on edge (догдолж, сандарсан) байж болно. Depression (сэтгэл гутрал) бол зүгээр муу сэтгэл санаа биш, долоо хоног, сараар үргэлжлэх эмнэлзүйн байдал.\n\nХэрэгтэй үйл үг: cope with pressure (дарамтыг даван туулах), bottle up your feelings (сэтгэлээ дотроо барих), snap at someone (хэн нэгэн рүү ууртай хариулах), open up to a friend (найздаа сэтгэлээ нээх), wind down after work (ажлын дараа тайвширч амрах), burn out (шатаж дуусах).",
        ),
      ),
      text(
        bi("Healthy habits and getting help", "Эрүүл зуршил, тусламж авах"),
        bi(
          "Wellbeing means being comfortable, healthy and content. It depends on sleep, diet, exercise, relationships and a sense of purpose. Some people try mindfulness (paying calm attention to the present moment) or meditation. A counsellor or therapist can offer support through counselling or therapy; in serious cases a psychiatrist may prescribe medication.\n\nIt takes courage to seek help, and the stigma around mental health is slowly decreasing. You can say: I've been struggling lately, or I think I need to talk to someone.",
          "Wellbeing (сайн сайхан байдал) гэдэг нь биеэ тухтай, эрүүл, сэтгэл ханамжтай байх. Энэ нь нойр, хоол, дасгал хөдөлгөөн, харилцаа, амьдралын утга учраас хамаарна. Зарим хүн mindfulness (одоо цагт тайван анхаарал хандуулах) эсвэл meditation (бясалгал) хийдэг. Counsellor (зөвлөх) эсвэл therapist (эмчилгээний сэтгэл зүйч) зөвлөгөө, эмчилгээ өгч, ноцтой тохиолдолд psychiatrist (сэтгэцийн эмч) эм бичиж өгч болно.\n\nТусламж хүсэхэд зориг хэрэгтэй бөгөөд сэтгэцийн эрүүл мэндийн талаарх stigma (нийгмийн гутаан доромжлол) аажмаар багасч байна. Та I've been struggling lately (Сүүлийн үед надад хэцүү байна) эсвэл I think I need to talk to someone (Надад хэн нэгэнтэй ярилцах хэрэгтэй юм шиг байна) гэж хэлж болно.",
        ),
      ),
      note(bi("Be careful: depressed describes a medical state. For a normal sad mood, say down, low or fed up.", "Анхаар: depressed нь эмнэлзүйн байдал. Хэвийн гуниг санааг down, low, fed up гэж хэлээрэй.")),
    ],
    vocabulary: [
      w("anxiety", "энзайэти", "constant worry and fear", "түгшүүр"),
      w("burnout", "бёрнаут", "extreme tiredness from too much work or stress", "ядралт, шатах"),
      w("overwhelmed", "оувэрүэлмд", "feeling that things are too much to cope with", "даван туулж чадахгүй байгаа"),
      w("cope with", "коуп уиз", "to deal with something difficult", "даван туулах"),
      w("bottle up", "ботл ап", "to hide strong feelings", "сэтгэлээ дотроо барих"),
      w("mindfulness", "майндфулнис", "calm awareness of the present moment", "анхаарал төвлөрөл"),
      w("therapist", "сэрэпист", "a professional who treats emotional problems by talking", "эмчилгээний сэтгэл зүйч"),
      w("stigma", "стигмэ", "shame or disapproval connected to something", "нийгмийн гутаан доромжлол"),
      w("wind down", "уайнд даун", "to relax after being busy or stressed", "тайвширч амрах"),
    ],
    examples: [
      ex("I felt overwhelmed by the amount of work.", "ай фэлт оувэрүэлмд бай зи эмаунт ов уёрк", "Ажлын хэмжээнээс болж би дарагдсан юм шиг санагдсан."),
      ex("He tends to bottle up his feelings instead of talking.", "хи тэндз ту ботл ап хиз фиилингз инстэд ов токинг", "Тэр ярихын оронд сэтгэлээ дотроо барьдаг."),
      ex("A long walk helps me wind down after work.", "э лонг уок хэлпс ми уайнд даун афтэр уёрк", "Удаан алхах нь ажлын дараа надад тайвширахад тусалдаг."),
      ex("Many people are still afraid of the stigma around therapy.", "мэни пийпл а стил эфрэйд ов зэ стигмэ эраунд сэрэпи", "Олон хүн эмчилгээг тойрсон гутаан доромжлолоос одоо ч айдаг."),
    ],
    quiz: quiz([
      q("q1", bi("Complete exhaustion caused by long-term work stress is…", "Урт хугацааны ажлын стрессээс үүссэн бүрэн ядралт бол…"), [bi("burnout", "burnout"), bi("mindfulness", "mindfulness"), bi("stigma", "stigma")], 0),
      q("q2", bi("To “bottle up” your feelings means to…", "Feelings-ээ “bottle up” хийх гэдэг нь…"), [bi("share them loudly", "чангаар хуваалцах"), bi("hide them and not talk about them", "нуугаад ярихгүй байх"), bi("write them down daily", "өдөр бүр бичих")], 1),
      q("q3", bi("Which is the best phrase for ordinary sadness?", "Энгийн гунигт аль хэллэг хамгийн тохиромжтой вэ?"), [bi("I am clinically depressed.", "I am clinically depressed."), bi("I'm feeling a bit down.", "I'm feeling a bit down."), bi("I'm burning out of money.", "I'm burning out of money.")], 1),
      q("q4", bi("A psychiatrist can…", "Psychiatrist нь…"), [bi("prescribe medication", "эм бичиж өгч чадна"), bi("only give advice", "зөвхөн зөвлөгөө өгнө"), bi("only teach mindfulness", "зөвхөн mindfulness заана")], 0),
    ]),
  },
);

const reportingPatterns = lesson(
  "b2x-reporting-verb-patterns",
  bi("Reporting verbs: the main patterns", "Дамжуулах үйл үгс: үндсэн бүтцүүд"),
  bi("Go beyond said and told: choose a verb and the pattern that follows it.", "said, told-оос цааш: үйл үгээ сонгож, түүний дараах бүтцийг зөв хэрэглэх."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Why use reporting verbs?", "Яагаад дамжуулах үйл үг хэрэглэх вэ?"),
        bi(
          "Reporting verbs show not only what was said but also the speaker's purpose or attitude. Compare: He said he would help, with He promised to help. Each verb takes a certain pattern, so you must learn the verb together with its structure.\n\nPattern A: verb + to-infinitive: agree, offer, promise, refuse, threaten, demand. She refused to answer. He threatened to call the police.\nPattern B: verb + object + to-infinitive: advise, ask, invite, order, persuade, remind, tell, warn, encourage. The doctor advised me to rest.\nPattern C: verb + -ing: admit, deny, suggest, recommend, mention. He denied taking the money.\nPattern D: verb + that-clause: claim, complain, explain, insist, announce, reveal, state. She claimed that she had been at home.",
          "Дамжуулах үйл үг нь юу хэлснийг төдийгүй хэлж буй хүний зорилго, хандлагыг харуулна. Харьцуул: He said he would help (Тэр тусална гэж хэлсэн) ба He promised to help (Тэр тусална гэж амласан). Үйл үг бүр өөрийн гэсэн бүтэцтэй тул үйл үгийг бүтэцтэй нь хамт сур.\n\nA бүтэц: үйл үг + to-үйл үг: agree, offer, promise, refuse, threaten, demand. She refused to answer. (Тэр хариулахаас татгалзсан.) He threatened to call the police. (Тэр цагдаа дуудна гэж заналхийлсэн.)\nB бүтэц: үйл үг + хүн + to-үйл үг: advise, ask, invite, order, persuade, remind, tell, warn, encourage. The doctor advised me to rest. (Эмч надад амрахыг зөвлөсөн.)\nC бүтэц: үйл үг + -ing: admit, deny, suggest, recommend, mention. He denied taking the money. (Тэр мөнгийг авсанаа үгүйсгэсэн.)\nD бүтэц: үйл үг + that өгүүлбэр: claim, complain, explain, insist, announce, reveal, state. She claimed that she had been at home. (Тэр гэртээ байсан гэж мэдэгдсэн.)",
        ),
      ),
      text(
        bi("Deny, admit and agree: a closer look", "Deny, admit, agree: ойроос харъя"),
        bi(
          "deny and admit take -ing, often a perfect form for the past: She denied stealing it. / She denied having stolen it. He admitted lying to the police. They admitted that they had made a mistake.\n\nagree + to-infinitive means to say yes to a plan: They agreed to meet at six. agree + that-clause expresses shared opinion: We agreed that the plan was too risky. Do not say agree to do with a preposition for opinions: agree with a person, agree on a plan, agree to a request.\n\nclaim and insist can be tricky: claim = say something is true without proof; insist = say firmly, often repeating: He insisted that he was innocent. He insisted on paying (-ing after a preposition).",
          "deny, admit-ийн дараа -ing орно, өнгөрсөнд ихэвчлэн төгс хэлбэр: She denied stealing it. / She denied having stolen it. (Тэр үүнийг хулгайлаагүй гэж үгүйсгэсэн.) He admitted lying to the police. (Тэр цагдаад худал хэлснээ хүлээсэн.) They admitted that they had made a mistake. (Тэд алдаа гаргасан гэдгээ хүлээн зөвшөөрсөн.)\n\nagree + to-үйл үг нь төлөвлөгөөнд зөвшөөрөхийг заана: They agreed to meet at six. (Тэд зургаан цагт уулзахаар тохирсон.) agree + that өгүүлбэр нь нийтлэг үзэл бодлыг илтгэнэ: We agreed that the plan was too risky. Угтвар үгээр ялгана: agree with a person (хүнтэй санал нэг байх), agree on a plan (төлөвлөгөөн дээр тохиролцох), agree to a request (хүсэлтийг зөвшөөрөх).\n\nclaim, insist нь төөрөгдөл үүсгэнэ: claim = нотолгоогүй үнэн гэж хэлэх; insist = тууштай, давтан хэлэх: He insisted that he was innocent. (Тэр буруугүй гэж зүтгэсэн.) He insisted on paying. (Тэр заавал төлнө гэж зүтгэсэн.) — угтвар үгийн дараа -ing.",
        ),
      ),
    ],
    vocabulary: [
      w("deny", "динай", "to say that something is not true", "үгүйсгэх"),
      w("admit", "эдмит", "to agree that something bad is true", "хүлээн зөвшөөрөх"),
      w("refuse", "рифьюз", "to say you will not do something", "татгалзах"),
      w("threaten", "срэтн", "to say you will do something bad", "заналхийлэх"),
      w("persuade", "пёсуэйд", "to make someone agree by giving reasons", "ятгах"),
      w("insist", "инсист", "to say firmly that something must happen or is true", "зүтгэх, шаардах"),
      w("claim", "клэйм", "to say something is true without proof", "мэдэгдэх, нотолгоогүй хэлэх"),
      w("remind", "римайнд", "to help someone remember", "сануулах"),
    ],
    examples: [
      ex("She refused to say where she had been.", "ши рифьюзд ту сэй уэр ши хэд бийн", "Тэр хаана байсноо хэлэхээс татгалзсан."),
      ex("He denied having seen the document.", "хи динайд хэвинг сийн зэ докюмэнт", "Тэр баримт бичгийг харсанаа үгүйсгэсэн."),
      ex("My friend persuaded me to see a counsellor.", "май фрэнд пёсуэйдид ми ту сий э каунсэлэр", "Найз маань намайг зөвлөхтэй уулзахаар ятгасан."),
      ex("They complained that the service was too slow.", "зэй комплэйнд зэт зэ сёвис воз түү слоу", "Тэд үйлчилгээ хэтэрхий удаан байна гэж гомдоллосон."),
    ],
    quiz: quiz([
      q("q1", bi("He admitted ___ the window.", "He admitted ___ the window."), [bi("to break", "to break"), bi("breaking", "breaking"), bi("that break", "that break")], 1),
      q("q2", bi("She ___ me to take a break.", "She ___ me to take a break."), [bi("suggested", "suggested"), bi("advised", "advised"), bi("denied", "denied")], 1, bi("advise takes object + to-infinitive.", "advise-ийн дараа хүн + to-үйл үг орно.")),
      q("q3", bi("They ___ to give us a refund.", "They ___ to give us a refund."), [bi("agreed", "agreed"), bi("denied", "denied"), bi("recommended", "recommended")], 0),
      q("q4", bi("Which sentence is correct?", "Аль өгүүлбэр зөв вэ?"), [bi("He insisted to pay the bill.", "He insisted to pay the bill."), bi("He insisted on paying the bill.", "He insisted on paying the bill."), bi("He insisted paying the bill.", "He insisted paying the bill.")], 1),
    ]),
  },
);

const accuseBlame = lesson(
  "b2x-accuse-blame-apologise",
  bi("Accuse, blame, apologise, congratulate", "Accuse, blame, apologise, congratulate"),
  bi("Use reporting verbs that need a preposition and an -ing form: accuse sb of doing, blame sb for…", "Угтвар үг ба -ing шаардсан дамжуулах үйл үгс: accuse sb of doing, blame sb for…"),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Verb + person + preposition + -ing", "Үйл үг + хүн + угтвар үг + -ing"),
        bi(
          "Several reporting verbs describe praise, criticism or an apology. They have the pattern verb + person + preposition + -ing:\n• accuse someone of doing: She accused him of lying.\n• blame someone for doing: They blamed the manager for losing the contract. (also blame something on someone: They blamed the loss on the manager.)\n• criticise someone for doing: The press criticised the minister for ignoring the problem.\n• congratulate someone on doing: I congratulated her on passing the exam.\n• thank someone for doing: He thanked us for coming.\n• apologise (to someone) for doing: He apologised for being late.\n• praise someone for doing; forgive someone for doing.",
          "Хэд хэдэн дамжуулах үйл үг магтаал, шүүмжлэл, уучлалт хүсэхийг илэрхийлнэ. Бүтэц нь үйл үг + хүн + угтвар үг + -ing:\n• accuse someone of doing (…гэж буруутгах): She accused him of lying. (Тэр түүнийг худал хэлсэн гэж буруутгасан.)\n• blame someone for doing (…ын төлөө буруутгах): They blamed the manager for losing the contract. (Тэд гэрээгээ алдсанд менежерийг буруутгасан.) Мөн blame something on someone: They blamed the loss on the manager.\n• criticise someone for doing (шүүмжлэх): The press criticised the minister for ignoring the problem.\n• congratulate someone on doing (баяр хүргэх): I congratulated her on passing the exam. (Би түүнд шалгалтад тэнцсэнд нь баяр хүргэсэн.)\n• thank someone for doing: He thanked us for coming.\n• apologise (to someone) for doing: He apologised for being late. (Тэр хоцорсондоо уучлал гуйсан.)\n• praise someone for doing; forgive someone for doing.",
        ),
      ),
      text(
        bi("In reported speech", "Шууд бус ярианд"),
        bi(
          "These verbs let us report in one short clause what would otherwise take a long sentence. “You stole my idea!” → She accused me of stealing her idea. “I'm so sorry I forgot your birthday.” → He apologised for forgetting my birthday. “Well done on your promotion!” → They congratulated him on his promotion.\n\nIf the earlier action is important, use having + past participle: She accused him of having leaked the report. Also remember the passive: He was accused of fraud. The company was blamed for the disaster. The prepositions are different from Mongolian, so learn them as fixed pairs: accuse OF, blame FOR, congratulate ON.",
          "Эдгээр үйл үг нь урт өгүүлбэр болох зүйлийг нэг товч хэллэгээр дамжуулах боломж олгоно. “You stole my idea!” → She accused me of stealing her idea. (Тэр намайг түүний санааг хулгайласан гэж буруутгасан.) “I'm so sorry I forgot your birthday.” → He apologised for forgetting my birthday. “Well done on your promotion!” → They congratulated him on his promotion.\n\nӨмнө болсон үйлдэл чухал бол having + 3-р хэлбэр: She accused him of having leaked the report. (Тэр түүнийг тайланг задруулсан гэж буруутгасан.) Идэвхгүй хэв ч бий: He was accused of fraud. The company was blamed for the disaster. Угтвар үг монгол хэлнээс өөр тул тогтсон хос болгон сур: accuse OF, blame FOR, congratulate ON.",
        ),
      ),
      note(bi("Common mistake: accuse him for stealing. Correct: accuse him of stealing.", "Түгээмэл алдаа: accuse him for stealing. Зөв: accuse him of stealing.")),
    ],
    vocabulary: [
      w("accuse", "экьюз", "to say someone has done something wrong", "буруутгах"),
      w("blame", "блэйм", "to say someone is responsible for something bad", "буруутгах, хариуцлага тохох"),
      w("criticise", "критисайз", "to say what is bad about someone or something", "шүүмжлэх"),
      w("congratulate", "кэнгрэчулэйт", "to tell someone you are happy about their success", "баяр хүргэх"),
      w("apologise", "эполэжайз", "to say sorry", "уучлал гуйх"),
      w("leak", "лийк", "to let secret information become public", "задруулах"),
      w("praise", "прэйз", "to say good things about someone", "магтах"),
      w("forgive", "фогив", "to stop being angry with someone", "уучлах"),
    ],
    examples: [
      ex("They accused the company of polluting the river.", "зэй экьюзд зэ кампэни ов полютинг зэ ривэр", "Тэд компанийг гол горхийг бохирдуулсан гэж буруутгасан."),
      ex("She blamed herself for not noticing the signs.", "ши блэймд хёсэлф фор нот ноутисинг зэ сайнз", "Тэр шинж тэмдгийг анзаараагүйдээ өөрийгөө буруутгасан."),
      ex("I congratulated my brother on winning the case.", "ай кэнгрэчулэйтид май брадэр он уининг зэ кэйс", "Би дүү дээ хэрэгт ялсанд нь баяр хүргэсэн."),
      ex("He apologised for having missed the meeting.", "хи эполэжайзд фор хэвинг мист зэ миитинг", "Тэр уулзалтад ирээгүйдээ уучлал гуйсан."),
    ],
    quiz: quiz([
      q("q1", bi("She accused him ___ lying.", "She accused him ___ lying."), [bi("for", "for"), bi("on", "on"), bi("of", "of")], 2),
      q("q2", bi("“Well done on passing your exam!” →", "“Well done on passing your exam!” →"), [bi("He congratulated me on passing the exam.", "He congratulated me on passing the exam."), bi("He congratulated me for pass the exam.", "He congratulated me for pass the exam."), bi("He accused me of passing the exam.", "He accused me of passing the exam.")], 0),
      q("q3", bi("They blamed the delay ___ the weather.", "They blamed the delay ___ the weather."), [bi("on", "on"), bi("of", "of"), bi("at", "at")], 0, bi("blame something ON someone/something.", "blame something ON someone/something.")),
      q("q4", bi("He apologised ___ late.", "He apologised ___ late."), [bi("of being", "of being"), bi("for being", "for being"), bi("to be", "to be")], 1),
    ]),
  },
);

const suggestWarn = lesson(
  "b2x-suggest-warn-advise",
  bi("Suggest, recommend, warn, advise", "Suggest, recommend, warn, advise"),
  bi("Give advice and warnings in reported speech with the correct structure for each verb.", "Зөвлөгөө, анхааруулгыг шууд бус яриагаар зөв бүтэцтэй дамжуулах."),
  {
    minutes: 21,
    blocks: [
      text(
        bi("Suggest and recommend", "Suggest ба recommend"),
        bi(
          "suggest and recommend do not take object + to-infinitive. Use one of three structures:\n1) -ing: She suggested taking a break.\n2) that + subject + (should) + base verb: She suggested that we (should) take a break. (The subjunctive without -s: He recommended that she see a specialist.)\n3) a noun: He recommended a good therapist.\n\nWrong: She suggested me to take a break. Right: She suggested that I take a break / She suggested taking a break. In the past, the that-clause can also be: She suggested that we took a break (more common in everyday speech).",
          "suggest, recommend-ийн дараа хүн + to-үйл үг орохгүй. Гурван бүтцийн аль нэгийг ашигла:\n1) -ing: She suggested taking a break. (Тэр завсарлага аваарай гэж санал болгосон.)\n2) that + эзэн + (should) + үндсэн хэлбэр: She suggested that we (should) take a break. (Субъюнктив: -s залгадаггүй: He recommended that she see a specialist. — Тэр мэргэжилтэнтэй уулзахыг зөвлөсөн.)\n3) нэр үг: He recommended a good therapist. (Тэр сайн сэтгэл зүйчийг зөвлөсөн.)\n\nБуруу: She suggested me to take a break. Зөв: She suggested that I take a break / She suggested taking a break. Өдөр тутмын ярианд that we took a break гэж өнгөрсөн цагаар ч хэлдэг.",
        ),
      ),
      text(
        bi("Warn, advise, urge, remind", "Warn, advise, urge, remind"),
        bi(
          "advise, warn, urge, remind, persuade and encourage take object + to-infinitive: The doctor advised him to cut down on caffeine. She warned us not to go out alone. The charity urged people to donate.\n\nwarn can also be used with about / of or a that-clause: She warned us about the risks. He warned that prices would rise. warn against + -ing: The report warns against ignoring the symptoms.\n\nadvise + -ing is possible when there is no object: The doctor advised resting. But with an object: advised me to rest. Choose a verb to show tone: advise (neutral), warn (danger), urge (strongly), remind (help remember).",
          "advise, warn, urge, remind, persuade, encourage-ийн дараа хүн + to-үйл үг орно: The doctor advised him to cut down on caffeine. (Эмч түүнд кофейн багасгахыг зөвлөсөн.) She warned us not to go out alone. (Тэр биднийг ганцаараа гарч болохгүй гэж анхааруулсан.) The charity urged people to donate. (Буяны байгууллага хүмүүсийг хандив өгөхийг уриалсан.)\n\nwarn нь about / of эсвэл that өгүүлбэртэй ч хэрэглэгдэнэ: She warned us about the risks. He warned that prices would rise. warn against + -ing: The report warns against ignoring the symptoms. (Тайлан шинж тэмдгийг үл тоохоос сэрэмжлүүлж байна.)\n\nХүнгүй үед advise + -ing боломжтой: The doctor advised resting. Харин хүнтэй бол: advised me to rest. Өнгө аясыг үйл үгээр заана: advise (төвийг сахисан), warn (аюул), urge (хүчтэй уриалах), remind (санах).",
        ),
      ),
    ],
    vocabulary: [
      w("recommend", "рэкомэнд", "to say that something is good or should be done", "зөвлөх, санал болгох"),
      w("urge", "ёрж", "to strongly encourage someone to do something", "уриалах, шаардан хэлэх"),
      w("warn", "уорн", "to tell someone about possible danger", "анхааруулах"),
      w("cut down on", "кат даун он", "to reduce the amount of something", "багасгах"),
      w("specialist", "спэшэлист", "a doctor or expert in one area", "мэргэжилтэн"),
      w("symptom", "симптэм", "a sign of an illness", "шинж тэмдэг"),
      w("donate", "доунэйт", "to give money or goods to help", "хандивлах"),
      w("encourage", "инкаридж", "to give someone confidence to do something", "урамшуулах"),
    ],
    examples: [
      ex("She suggested that I speak to my doctor.", "ши сэджэстид зэт ай спийк ту май доктэр", "Тэр надад эмчтэйгээ ярь гэж санал болгосон."),
      ex("The nurse recommended getting more sleep.", "зэ нёрс рэкомэндид гэтинг мор слийп", "Сувилагч илүү унтахыг зөвлөсөн."),
      ex("They warned us not to ignore the symptoms.", "зэй уорнд ас нот ту игнор зэ симптэмз", "Тэд биднийг шинж тэмдгийг үл тоомсорлохгүй байхыг анхааруулсан."),
      ex("He urged his colleagues to take regular breaks.", "хи ёрждз хиз колийгз ту тэйк рэгюлэр брэйкс", "Тэр хамт олноо тогтмол завсарлага авахыг уриалсан."),
    ],
    quiz: quiz([
      q("q1", bi("Which sentence is correct?", "Аль өгүүлбэр зөв вэ?"), [bi("She suggested me to rest.", "She suggested me to rest."), bi("She suggested that I rest.", "She suggested that I rest."), bi("She suggested me resting.", "She suggested me resting.")], 1),
      q("q2", bi("The doctor ___ him to stop smoking.", "The doctor ___ him to stop smoking."), [bi("advised", "advised"), bi("suggested", "suggested"), bi("recommended", "recommended")], 0, bi("Only advise takes object + to-infinitive here.", "Эндээс зөвхөн advise л хүн + to-үйл үгтэй.")),
      q("q3", bi("“Don't touch that wire!” → He ___ us not to touch the wire.", "“Don't touch that wire!” → He ___ us not to touch the wire."), [bi("warned", "warned"), bi("denied", "denied"), bi("admitted", "admitted")], 0),
      q("q4", bi("The report warns ___ ignoring early symptoms.", "The report warns ___ ignoring early symptoms."), [bi("to", "to"), bi("against", "against"), bi("of that", "of that")], 1),
    ]),
  },
);

const therapyDialogue = lesson(
  "b2x-therapy-dialogue",
  bi("Dialogue: a first counselling session", "Харилцан яриа: зөвлөгөөний анхны уулзалт"),
  bi("Read a realistic conversation and notice how reporting verbs and polite language are used.", "Бодит яриаг уншиж, дамжуулах үйл үг, эелдэг хэллэгийг ажиглах."),
  {
    minutes: 19,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Counsellor: Hello, Anna. Please take a seat. What brings you here today?\nAnna: To be honest, I've been feeling overwhelmed for months. My manager keeps piling work on me, and I can't switch off at night.\nCounsellor: That sounds exhausting. Have you talked to anyone about it?\nAnna: Not really. I admit I've been bottling it up. My sister suggested seeing someone, but I put it off.\nCounsellor: I'm glad you came. Do you think you're sleeping well?\nAnna: No. I wake up at three and start worrying. Last week I even snapped at a colleague, and I apologised for being rude afterwards.\nCounsellor: That's understandable. I'd recommend keeping a short diary of your sleep and your mood. I'd also advise you to set clear limits at work.\nAnna: My manager would never agree to that. He accused me of being lazy last month.\nCounsellor: Let's think about how to approach that conversation. And remember: asking for help isn't weakness.",
          "Зөвлөх: Сайн байна уу, Анна. Суугаарай. Өнөөдөр юу нь таныг энд авчирсан бэ?\nАнна: Үнэнийг хэлэхэд, би хэдэн сарын турш дарамттай байна. Менежер маань ажлыг тасралтгүй нэмж, би шөнө тархиа салгаж чаддаггүй.\nЗөвлөх: Ядаргаатай сонсогдож байна. Энэ тухай хэн нэгэнд ярьсан уу?\nАнна: Үгүй ээ. Би сэтгэлээ дотроо барьж байсанаа хүлээн зөвшөөрч байна. Эгч маань хэн нэгэнтэй уулзахыг санал болгосон ч би хойшлуулсан.\nЗөвлөх: Таныг ирсэнд баяртай байна. Та сайн унтаж чадаж байна уу?\nАнна: Үгүй. Гурван цагт сэрээд санаа зовж эхэлдэг. Өнгөрсөн долоо хоногт би хамт олондоо хүртэл хурцаар хариулж, дараа нь бүдүүлэг байсандаа уучлалт гуйсан.\nЗөвлөх: Ойлгомжтой. Би нойр, сэтгэл санаагаа товч тэмдэглэх дэвтэр барихыг зөвлөе. Мөн ажил дээрээ тодорхой хязгаар тогтоохыг танд зөвлөж байна.\nАнна: Менежер маань үүнийг хэзээ ч зөвшөөрөхгүй. Өнгөрсөн сард тэр намайг залхуу гэж буруутгасан.\nЗөвлөх: Тэр яриаг хэрхэн эхлэхийг хамт бодъё. Мөн санаарай: тусламж хүсэх нь сул дорой биш.",
        ),
      ),
      text(
        bi("Report the conversation", "Яриаг дамжуулж үз"),
        bi(
          "Practise: Anna told the counsellor that she had been feeling overwhelmed for months. She admitted bottling up her feelings. Her sister had suggested seeing someone. The counsellor recommended keeping a diary and advised her to set limits at work. Anna said her manager had accused her of being lazy.\n\nNow try reporting the rest yourself, using a different reporting verb for each sentence.",
          "Дадлага: Anna told the counsellor that she had been feeling overwhelmed for months. She admitted bottling up her feelings. Her sister had suggested seeing someone. The counsellor recommended keeping a diary and advised her to set limits at work. Anna said her manager had accused her of being lazy.\n\nОдоо ярианы үлдсэн хэсгийг өгүүлбэр бүрт өөр дамжуулах үйл үг ашиглан өөрөө дамжуулж үз.",
        ),
      ),
    ],
    vocabulary: [
      w("pile on", "пайл он", "to give someone more and more work", "ажил овоолон нэмэх"),
      w("switch off", "суйч оф", "to stop thinking about work and relax", "тархиа салгах"),
      w("put off", "пут оф", "to delay doing something", "хойшлуулах"),
      w("snap at", "снэп эт", "to speak angrily to someone suddenly", "ууртай хариулах"),
      w("diary", "дайэри", "a book where you write about your days", "өдрийн тэмдэглэл"),
      w("set limits", "сэт лимитс", "to decide what you will and will not accept", "хязгаар тогтоох"),
      w("exhausting", "игзостинг", "making you extremely tired", "туйлын ядраах"),
      w("weakness", "уийкнис", "a lack of strength", "сул тал, сул дорой байдал"),
    ],
    examples: [
      ex("I can't switch off after work.", "ай кант суйч оф афтэр уёрк", "Би ажлын дараа тархиа салгаж чаддаггүй."),
      ex("She put off seeing a doctor for weeks.", "ши пут оф сийинг э доктэр фор уийкс", "Тэр эмчид хандахаа хэдэн долоо хоног хойшлуулсан."),
      ex("He snapped at me for no reason.", "хи снэпт эт ми фор ноу рийзн", "Тэр ямар ч шалтгаангүйгээр над руу хурцаар хариулсан."),
      ex("Setting limits is not a sign of weakness.", "сэтинг лимитс из нот э сайн ов уийкнис", "Хязгаар тогтоох нь сул дорой байдлын шинж биш."),
    ],
    quiz: quiz([
      q("q1", bi("Who suggested seeing someone?", "Хэн хэн нэгэнтэй уулзахыг санал болгосон бэ?"), [bi("Anna's manager", "Аннагийн менежер"), bi("The counsellor", "Зөвлөх"), bi("Anna's sister", "Аннагийн эгч")], 2),
      q("q2", bi("What does the counsellor advise Anna to do at work?", "Зөвлөх Аннад ажил дээрээ юу хийхийг зөвлөсөн бэ?"), [bi("Leave the job", "Ажлаасаа гарах"), bi("Set clear limits", "Тодорхой хязгаар тогтоох"), bi("Work longer hours", "Илүү цагаар ажиллах")], 1),
      q("q3", bi("“He accused me of being lazy” means the manager…", "“He accused me of being lazy” гэдэг нь менежер…"), [bi("said I was lazy and blamed me", "намайг залхуу гэж буруутгасан"), bi("thanked me for working hard", "хөдөлмөрлөсөнд минь талархсан"), bi("promised to help me", "надад тусална гэж амласан")], 0),
      q("q4", bi("Which verb best fits: Anna ___ bottling up her feelings.", "Аль үйл үг тохирох вэ: Anna ___ bottling up her feelings."), [bi("admitted", "admitted"), bi("threatened", "threatened"), bi("persuaded", "persuaded")], 0),
    ]),
  },
);

/* ───────────── Module 8: Global issues ───────────── */

const globalVocab = lesson(
  "b2x-global-issues-vocabulary",
  bi("Climate, migration and inequality", "Уур амьсгал, цагаачлал, ялгаатай байдал"),
  bi("Build the vocabulary you need to discuss the big problems of our time.", "Бидний цаг үеийн томоохон асуудлуудыг хэлэлцэхэд хэрэгтэй үгсийг сурах."),
  {
    minutes: 21,
    blocks: [
      text(
        bi("The climate crisis", "Уур амьсгалын хямрал"),
        bi(
          "Global warming is the rise in the Earth's average temperature, mainly caused by greenhouse gas emissions from burning fossil fuels such as coal, oil and gas. Its effects include rising sea levels, melting glaciers, droughts, wildfires and extreme weather. Scientists say we must reduce our carbon footprint (the amount of carbon dioxide we produce) and switch to renewable energy such as wind and solar power.\n\nUseful collocations: tackle climate change, curb emissions, phase out coal, protect biodiversity, be at risk of flooding, an urgent threat, a sustainable solution.",
          "Global warming (дэлхийн дулаарал) нь дэлхийн дундаж температур нэмэгдэж буй үзэгдэл бөгөөд голчлон нүүрс, газрын тос, хий зэрэг fossil fuels (чулуужсан түлш) шатаахаас үүдэлтэй greenhouse gas emissions (хүлэмжийн хийн ялгарал)-аас болдог. Үр дагавар нь далайн түвшин нэмэгдэх, мөсөн гол хайлах, ган гачиг, түймэр, ширүүн цаг агаар. Эрдэмтэд бид carbon footprint (бидний үүсгэдэг нүүрстөрөгчийн ул мөр)-ийг багасгаж, салхи, нарны зэрэг renewable energy (сэргээгдэх эрчим хүч) рүү шилжих ёстой гэж үздэг.\n\nХэрэгтэй хэллэг: tackle climate change (уур амьсгалын өөрчлөлттэй тэмцэх), curb emissions (ялгарлыг хязгаарлах), phase out coal (нүүрсийг аажмаар зогсоох), protect biodiversity (биологийн төрөл зүйлийг хамгаалах), be at risk of flooding (үерийн эрсдэлтэй байх), an urgent threat (яаралтай заналхийлэл), a sustainable solution (тогтвортой шийдэл).",
        ),
      ),
      text(
        bi("Migration and inequality", "Цагаачлал ба ялгаатай байдал"),
        bi(
          "A migrant moves to another place, often for work; a refugee is forced to leave a country because of war or persecution; an asylum seeker asks another country for protection. Push factors (poverty, conflict) and pull factors (jobs, safety) explain why people migrate. Governments debate immigration policy and border controls, while communities talk about integration.\n\nInequality means an unfair difference between groups. The wealth gap or income gap between the rich and the poor is growing in many countries. Related words: poverty line, living standards, access to education, discrimination, social mobility, a fair distribution of resources. Remain neutral and respectful: say people living in poverty rather than the poor in formal writing.",
          "Migrant (цагаач, ажлаар нүүдэллэгч) ихэвчлэн ажлын шалтгаанаар өөр газар нүүдэг; refugee (дүрвэгч) дайн, хавчлагаас болж улсаа орхихоос аргагүй болсон хүн; asylum seeker (орогнол хүсэгч) өөр улсаас хамгаалалт хүсдэг. Push factors (түлхэгч хүчин зүйл: ядуурал, мөргөлдөөн) ба pull factors (татагч хүчин зүйл: ажил, аюулгүй байдал) нь хүмүүс яагаад нүүдэг болохыг тайлбарлана. Засгийн газар immigration policy (цагаачлалын бодлого), border controls (хилийн хяналт)-ыг хэлэлцэж, нийгэм integration (уусан нэгдэх)-ийг ярьдаг.\n\nInequality (тэгш бус байдал) нь бүлгүүдийн хоорондын шударга бус ялгаа. Баян, ядуугийн wealth gap / income gap (баялаг, орлогын зөрүү) олон оронд өсч байна. Холбоотой үгс: poverty line (ядуурлын шугам), living standards (амьжиргааны түвшин), access to education (боловсролд хамрагдах боломж), discrimination (ялгаварлал), social mobility (нийгмийн шатлалд ахих боломж), a fair distribution of resources (нөөцийн шударга хуваарилалт). Албан бичигт the poor-оос илүү people living in poverty гэж хүндэтгэлтэй хэлээрэй.",
        ),
      ),
    ],
    vocabulary: [
      w("emissions", "имишнз", "gases sent into the air", "хийн ялгарал"),
      w("fossil fuel", "фосил фьюэл", "coal, oil or gas used for energy", "чулуужсан түлш"),
      w("renewable", "риньюэбл", "that can be replaced naturally, such as wind", "сэргээгдэх"),
      w("drought", "драут", "a long period without rain", "ган гачиг"),
      w("refugee", "рэфьюжи", "a person forced to leave their country", "дүрвэгч"),
      w("asylum", "эсайлэм", "protection given by a country to people in danger", "орогнол"),
      w("inequality", "иникуолити", "an unfair difference between groups", "тэгш бус байдал"),
      w("sustainable", "састэйнэбл", "able to continue without harming the environment", "тогтвортой"),
      w("discrimination", "дискриминэйшн", "unfair treatment because of who someone is", "ялгаварлал"),
    ],
    examples: [
      ex("Governments must curb emissions to tackle climate change.", "гавэнмэнтс маст кёрб имишнз ту тэкл клаймэт чэйндж", "Засгийн газрууд уур амьсгалын өөрчлөлттэй тэмцэхийн тулд ялгарлыг хязгаарлах ёстой."),
      ex("Many refugees are seeking asylum in neighbouring countries.", "мэни рэфьюжиз а сийкинг эсайлэм ин нэйбэринг кантриз", "Олон дүрвэгч хөрш орнуудаас орогнол хүсч байна."),
      ex("The wealth gap has widened over the last decade.", "зэ уэлс гэп хэз уайндэнд оувэр зэ ласт дэкэйд", "Баялгийн зөрүү сүүлийн арван жилд ихэссэн."),
      ex("Switching to renewable energy is a sustainable solution.", "суйчинг ту риньюэбл энэджи из э састэйнэбл сэлюшн", "Сэргээгдэх эрчим хүч рүү шилжих нь тогтвортой шийдэл юм."),
    ],
    quiz: quiz([
      q("q1", bi("A person forced to leave a country because of war is a…", "Дайны улмаас улсаа орхисон хүн бол…"), [bi("tourist", "tourist"), bi("refugee", "refugee"), bi("citizen", "citizen")], 1),
      q("q2", bi("Which source of energy is renewable?", "Аль нь сэргээгдэх эрчим хүч вэ?"), [bi("coal", "coal"), bi("oil", "oil"), bi("wind", "wind")], 2),
      q("q3", bi("The difference in income between rich and poor is the…", "Баян ядууны орлогын зөрүүг … гэнэ."), [bi("income gap", "income gap"), bi("carbon footprint", "carbon footprint"), bi("border control", "border control")], 0),
      q("q4", bi("“Phase out coal” means to…", "“Phase out coal” гэдэг нь…"), [bi("buy more coal", "илүү нүүрс худалдаж авах"), bi("stop using coal gradually", "нүүрс хэрэглэхийг аажмаар зогсоох"), bi("discover coal", "нүүрс олох")], 1),
    ]),
  },
);

const participlePresent = lesson(
  "b2x-participle-clauses-ing",
  bi("Participle clauses with -ing", "-ing хэлбэртэй үйлт нэрийн өгүүлбэр"),
  bi("Join two actions in one sentence with -ing, and show reason, time and result more economically.", "Хоёр үйлдлийг -ing-ээр нэг өгүүлбэрт нэгтгэж, шалтгаан, цаг, үр дүнг товч илэрхийлэх."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Replacing a clause with -ing", "Өгүүлбэрийг -ing-ээр орлуулах"),
        bi(
          "A participle clause is a shorter way to say something when both parts have the same subject. We drop the subject and use an -ing form.\n• Two actions at the same time: She walked along the beach, thinking about her future.\n• One action after another (the first is expressed with -ing): Opening the door, he saw a stranger.\n• Reason (= because/since): Not knowing the language, she found it hard to make friends. = Because she didn't know the language…\n• Result: The factory released toxic waste, polluting the river.\n\nWith while / when / before / after we can keep the conjunction: Before leaving, check the windows. While working abroad, he learned three languages.",
          "Participle clause (үйлт нэрийн өгүүлбэр) нь хоёр хэсгийн эзэн ижил үед ярихад илүү товч арга. Эзнийг хасаад -ing хэлбэр хэрэглэнэ.\n• Нэгэн зэрэг болсон хоёр үйлдэл: She walked along the beach, thinking about her future. (Тэр ирээдүйнхээ тухай бодсоор далайн эрэг дагуу алхсан.)\n• Үйлдлүүд дараалан (эхний үйлдлийг -ing-ээр): Opening the door, he saw a stranger. (Хаалгыг онгойлгоод тэр танихгүй хүн харав.)\n• Шалтгаан (= because/since): Not knowing the language, she found it hard to make friends. = Because she didn't know the language… (Хэлийг мэдэхгүй байсан тул түүнд найз олоход хэцүү байв.)\n• Үр дүн: The factory released toxic waste, polluting the river. (Үйлдвэр хорт хаягдал гаргаж, голыг бохирдуулсан.)\n\nWhile / when / before / after холбоос хэвээр үлдэж болно: Before leaving, check the windows. (Явахаасаа өмнө цонхоо шалга.) While working abroad, he learned three languages.",
        ),
      ),
      text(
        bi("Perfect participle and the dangling error", "Төгс -ing ба буруу эзэн"),
        bi(
          "To show that one action was completed before the other, use having + past participle: Having studied the data, the scientists published a warning. = After they had studied the data… Negative: Not having enough water, the villagers moved away.\n\nThe subject of the participle clause must be the same as the main clause. A common error: Walking down the street, the rain started. (The rain was not walking.) Correct: Walking down the street, I felt the rain start.\n\nWe do not usually use -ing clauses with a different subject unless the subject is stated: The weather being bad, the match was cancelled (formal).",
          "Нэг үйлдэл нөгөөгөөсөө өмнө дууссаныг харуулахад having + 3-р хэлбэр хэрэглэнэ: Having studied the data, the scientists published a warning. = After they had studied the data… (Мэдээллийг судалсны дараа эрдэмтэд анхааруулга нийтэлсэн.) Үгүйсгэл: Not having enough water, the villagers moved away. (Ус хүрэлцээгүй тул тосгоныхон нүүсэн.)\n\nҮйлт нэрийн хэсгийн эзэн гол өгүүлбэрийн эзэнтэй ижил байх ёстой. Түгээмэл алдаа: Walking down the street, the rain started. (Бороо алхаагүй.) Зөв: Walking down the street, I felt the rain start.\n\nЭзэн нь өөр бол ихэвчлэн -ing хэлбэр хэрэглэхгүй, эзнийг нь тодорхой бичвэл (албан хэллэг): The weather being bad, the match was cancelled. (Цаг агаар муу байсан тул тэмцээн цуцлагдсан.)",
        ),
      ),
      note(bi("Participle clauses are typical of written English: essays, reports, news. In speech we usually use because, as, and, when.", "Participle clause нь бичгийн англи хэлэнд түгээмэл: эсээ, тайлан, мэдээ. Ярианд ихэвчлэн because, as, and, when хэрэглэдэг.")),
    ],
    vocabulary: [
      w("release", "рилийс", "to let something out into the environment", "гаргах, хаях"),
      w("toxic", "токсик", "poisonous", "хортой"),
      w("pollute", "полют", "to make air, water or land dirty", "бохирдуулах"),
      w("publish", "паблиш", "to make information available to the public", "нийтлэх"),
      w("data", "дэйтэ", "facts and numbers used for analysis", "өгөгдөл, мэдээлэл"),
      w("struggle", "стракл", "to try hard against difficulties", "тэмцэх, зүтгэх"),
      w("harvest", "хаавист", "the gathering of crops", "ургац хураалт"),
      w("shortage", "шотидж", "a situation where there is not enough of something", "хомсдол"),
    ],
    examples: [
      ex("Having lost their crops, the farmers left the village.", "хэвинг лост зэр кропс, зэ фаамэрз лэфт зэ вилидж", "Ургацаа алдсан тул тариачид тосгоноо орхисон."),
      ex("The factory closed down, leaving hundreds without jobs.", "зэ фэкторий клоузд даун, лийвинг хандрэдз уизаут жобс", "Үйлдвэр хаагдаж, олон зуун хүнийг ажилгүй болгосон."),
      ex("Not wanting to waste water, she turned off the tap.", "нот уонтинг ту уэйст уотэр, ши тёрнд оф зэ тэп", "Ус дэмий үрэхийг хүсэхгүй тул тэр цорготой хаасан."),
      ex("Before making a decision, read all the reports.", "бифор мэйкинг э дисижн, рийд ол зэ рипортс", "Шийдвэр гаргахаасаа өмнө бүх тайланг унш."),
    ],
    quiz: quiz([
      q("q1", bi("___ the data, the team published its findings.", "___ the data, the team published its findings."), [bi("Analysed", "Analysed"), bi("Having analysed", "Having analysed"), bi("To analyse", "To analyse")], 1),
      q("q2", bi("Which sentence has an error?", "Аль өгүүлбэрт алдаа байна вэ?"), [bi("Feeling tired, she went to bed.", "Feeling tired, she went to bed."), bi("Walking home, the rain began to fall.", "Walking home, the rain began to fall."), bi("Not knowing the answer, he stayed silent.", "Not knowing the answer, he stayed silent.")], 1, bi("The rain was not walking: the subject must match.", "Бороо алхаагүй: эзэн ижил байх ёстой.")),
      q("q3", bi("“Because she had no money, she couldn't travel.” →", "“Because she had no money, she couldn't travel.” →"), [bi("Having no money, she couldn't travel.", "Having no money, she couldn't travel."), bi("Has no money, she couldn't travel.", "Has no money, she couldn't travel."), bi("To have no money, she couldn't travel.", "To have no money, she couldn't travel.")], 0),
      q("q4", bi("The factory dumped waste, ___ the river.", "The factory dumped waste, ___ the river."), [bi("polluted", "polluted"), bi("to pollute", "to pollute"), bi("polluting", "polluting")], 2),
    ]),
  },
);

const participlePast = lesson(
  "b2x-participle-clauses-ed",
  bi("Past and passive participle clauses", "Идэвхгүй, өнгөрсөн үйлт нэрийн өгүүлбэр"),
  bi("Use -ed and being / having been clauses to give reasons and background in a compact way.", "-ed, being / having been бүтцээр шалтгаан, суурь мэдээллийг товч өгөх."),
  {
    minutes: 21,
    blocks: [
      text(
        bi("Passive meaning: -ed and being + -ed", "Идэвхгүй утга: -ed ба being + -ed"),
        bi(
          "When the subject receives the action, the participle clause uses the past participle (-ed / irregular form), often without being:\n• Built in the 1960s, the dam provides electricity to the whole region. (= Because it was built…)\n• Faced with rising prices, many families cannot afford heating.\n• Seen from space, the Earth looks fragile.\n\nBeing + past participle emphasises the process or reason: Being unemployed, he couldn't get a loan. Having been + past participle shows an earlier passive action: Having been warned about the storm, the villagers left early. Not having been told, they were surprised.",
          "Эзэн үйлдлийг хүлээн авч буй үед үйлт нэрийн хэсэгт 3-р хэлбэр (-ed / дүрмийн бус) хэрэглэнэ, ихэвчлэн being-гүйгээр:\n• Built in the 1960s, the dam provides electricity to the whole region. (1960-аад онд баригдсан тул далан бүхэл бүтэн бүс нутгийг цахилгаанаар хангадаг.) (= Because it was built…)\n• Faced with rising prices, many families cannot afford heating. (Үнэ өсөхөд нүүрлэж, олон өрх халаалтын зардлаа даахгүй байна.)\n• Seen from space, the Earth looks fragile. (Сансраас харахад дэлхий эмзэг харагддаг.)\n\nBeing + 3-р хэлбэр нь явц, шалтгааныг онцлоно: Being unemployed, he couldn't get a loan. (Ажилгүй байсан тул түүнд зээл олдсонгүй.) Having been + 3-р хэлбэр нь өмнө болсон идэвхгүй үйлдлийг заана: Having been warned about the storm, the villagers left early. (Шуурганы талаар анхааруулагдсан тул тосгоныхон эрт гарсан.) Not having been told, they were surprised.",
        ),
      ),
      text(
        bi("Reduced relative clauses", "Товчилсон дагалдах өгүүлбэр"),
        bi(
          "A relative clause (who / which / that + verb) can be shortened to a participle, saving words and sounding more formal.\n• Active, continuing: The scientists who are working on the project → The scientists working on the project.\n• Passive: The refugees who were rescued at sea → The refugees rescued at sea.\n• Be + adjective cannot be reduced in the same way (people who are poor → poor people).\n• For single states: The number of people living below the poverty line has doubled. Most of the money raised will go to schools.\n\nYou can only remove who / which + be when the relative pronoun is the subject of the clause. Not: The man I met (that is an ordinary object relative clause with a dropped pronoun, a different structure).",
          "Relative clause (who / which / that + үйл үг)-ийг үйлт нэрээр товчилж, үг хэмнэн, албан өнгө аясыг нэмж болно.\n• Идэвхтэй, үргэлжилж буй: The scientists who are working on the project → The scientists working on the project. (төсөл дээр ажиллаж буй эрдэмтэд)\n• Идэвхгүй: The refugees who were rescued at sea → The refugees rescued at sea. (далайд аврагдсан дүрвэгчид)\n• Be + тэмдэг нэрийг ингэж товчилдоггүй (people who are poor → poor people).\n• Төлөв байдалд: The number of people living below the poverty line has doubled. (Ядуурлын шугамаас доош амьдарч буй хүмүүсийн тоо хоёр дахин өссөн.) Most of the money raised will go to schools. (Цуглуулсан мөнгөний дийлэнх нь сургуульд очно.)\n\nWho / which + be-г зөвхөн төлөөний үг өгүүлбэрийн эзэн үед хасч болно. Үүнтэй төстэй боловч өөр бүтэц: The man I met (эд зүйл болсон дагалдах өгүүлбэр, төлөөний үгийг хассан).",
        ),
      ),
    ],
    vocabulary: [
      w("dam", "дэм", "a wall built across a river to hold water", "далан"),
      w("fragile", "фрэжайл", "easily broken or damaged", "эмзэг"),
      w("afford", "эфорд", "to have enough money to pay for", "багтаах, төлөх чадвартай байх"),
      w("loan", "лоун", "money that you borrow", "зээл"),
      w("rescue", "рэскью", "to save from danger", "аврах"),
      w("poverty line", "повэти лайн", "the income level below which a person is poor", "ядуурлын шугам"),
      w("raise money", "рэйз мани", "to collect money for a purpose", "мөнгө цуглуулах"),
      w("region", "рийжэн", "a large area of a country or the world", "бүс нутаг"),
    ],
    examples: [
      ex("Faced with drought, farmers are changing their crops.", "фэйст уиз драут, фаамэрз а чэйнжинг зэр кропс", "Ган гачигт нүүрлэж, тариачид ургацаа солиж байна."),
      ex("The people affected by the floods need urgent help.", "зэ пийпл эфэктид бай зэ флодз нийд ёржэнт хэлп", "Үерт өртсөн хүмүүст яаралтай тусламж хэрэгтэй."),
      ex("Having been refused entry, they returned home.", "хэвинг бийн рифьюзд энтри, зэй ритёнд хоум", "Нэвтрэхийг нь татгалзсан тул тэд гэртээ буцсан."),
      ex("Children living in poverty often leave school early.", "чилдрэн ливинг ин повэти офн лийв скүүл өрли", "Ядууралд амьдарч буй хүүхдүүд сургуулиа эрт орхидог."),
    ],
    quiz: quiz([
      q("q1", bi("The report, ___ last week, shows rising inequality.", "The report, ___ last week, shows rising inequality."), [bi("publishing", "publishing"), bi("published", "published"), bi("to publish", "to publish")], 1),
      q("q2", bi("“The people who live in the north” →", "“The people who live in the north” →"), [bi("The people lived in the north", "The people lived in the north"), bi("The people living in the north", "The people living in the north"), bi("The people lives in the north", "The people lives in the north")], 1),
      q("q3", bi("___ about the flood, the families moved to higher ground.", "___ about the flood, the families moved to higher ground."), [bi("Having been warned", "Having been warned"), bi("Having warned", "Having warned"), bi("Warning", "Warning")], 0),
      q("q4", bi("Which cannot be shortened with a participle?", "Аль нь үйлт нэрээр товчлогдохгүй вэ?"), [bi("people who are poor", "people who are poor"), bi("goods that were imported", "goods that were imported"), bi("workers who are demanding more pay", "workers who are demanding more pay")], 0, bi("be + adjective becomes an adjective: poor people.", "be + тэмдэг нэр нь шууд тэмдэг нэр болно: poor people.")),
    ]),
  },
);

const reducedRelative = lesson(
  "b2x-relative-clauses-advanced",
  bi("Relative clauses: formal and advanced uses", "Харьцааны өгүүлбэр: албан ба ахисан түвшний хэрэглээ"),
  bi("Use prepositions before whom / which, non-defining clauses and commenting clauses (which means…).", "whom / which-ийн өмнөх угтвар, тайлбарлах дагалдах өгүүлбэр, үнэлгээний (which means…) хэрэглээ."),
  {
    minutes: 21,
    blocks: [
      text(
        bi("Preposition + whom / which", "Угтвар үг + whom / which"),
        bi(
          "In formal writing the preposition can come before the relative pronoun: the organisation for which she works; the people with whom we spoke; the reasons for which the policy failed. In speech it is more natural to put the preposition at the end: the organisation she works for; the people we spoke to. Before the preposition, who becomes whom and that cannot be used.\n\nWith quantities: many of whom, some of which, none of whom: The conference welcomed 200 delegates, most of whom came from developing countries.",
          "Албан бичигт угтвар үг төлөөний үгийн өмнө орж болно: the organisation for which she works (тэр ажилладаг байгууллага); the people with whom we spoke; the reasons for which the policy failed. Ярианд угтвараа төгсгөлд нь тавих нь илүү байгалийн: the organisation she works for; the people we spoke to. Угтварын дараа who нь whom болж, that хэрэглэхгүй.\n\nТоо хэмжээтэй хослуулах: many of whom, some of which, none of whom: The conference welcomed 200 delegates, most of whom came from developing countries. (Чуулганд 200 төлөөлөгч оролцсон бөгөөд тэдний ихэнх нь хөгжиж буй орнуудаас ирсэн.)",
        ),
      ),
      text(
        bi("Non-defining clauses and commenting which", "Нэмэлт тайлбар ба which-ээр үнэлгээ өгөх"),
        bi(
          "A defining clause identifies which person or thing we mean: The women who live here are farmers. A non-defining clause adds extra information, is put between commas, and never uses that: Ulaanbaatar, which has over 1.5 million inhabitants, faces serious air pollution.\n\nWhich can also refer to a whole idea, to comment on it: Many young people leave the countryside, which puts pressure on city services. The company reduced emissions by 30%, which is encouraging. Whose shows possession: refugees whose homes were destroyed.\n\nWhere / when: a region where water is scarce; a time when jobs were guaranteed.",
          "Defining clause (тодорхойлох) нь аль хүн, зүйлийг хэлж буйг ялгана: The women who live here are farmers. (Энд амьдардаг эмэгтэйчүүд тариачид.) Non-defining clause (нэмэлт тайлбар) нь нэмэлт мэдээлэл өгч, таслалын дунд орж, that хэрэглэдэггүй: Ulaanbaatar, which has over 1.5 million inhabitants, faces serious air pollution. (1.5 саяас илүү оршин суугчтай Улаанбаатар агаарын ноцтой бохирдолтой тулгарч байна.)\n\nWhich нь бүхэл санааг орлож, түүнд үнэлгээ өгч болно: Many young people leave the countryside, which puts pressure on city services. (Олон залуу хөдөө орхиж, энэ нь хотын үйлчилгээнд дарамт үүсгэдэг.) The company reduced emissions by 30%, which is encouraging. Whose нь харьяалал заана: refugees whose homes were destroyed. (гэр орон нь сүйдсэн дүрвэгчид)\n\nWhere / when: a region where water is scarce (ус хомс бүс нутаг); a time when jobs were guaranteed.",
        ),
      ),
    ],
    vocabulary: [
      w("delegate", "дэлигэт", "a person sent to represent others at a meeting", "төлөөлөгч"),
      w("inhabitant", "инхэбитэнт", "a person who lives in a place", "оршин суугч"),
      w("scarce", "скэрс", "not enough; hard to find", "хомс"),
      w("pressure", "прэшэр", "a strong demand or influence", "дарамт"),
      w("developing country", "дивэлопинг кантри", "a country with low industrial development", "хөгжиж буй улс"),
      w("policy", "полиси", "an official plan or rule", "бодлого"),
      w("encouraging", "инкаридинг", "giving hope", "урам өгөм"),
      w("air pollution", "эр пэлюшн", "dirty or harmful air", "агаарын бохирдол"),
    ],
    examples: [
      ex("The people with whom we worked were very welcoming.", "зэ пийпл уиз хум уи уёркт вөр вэри уэлкамин", "Бидний хамт ажилласан хүмүүс маш найрсаг байсан."),
      ex("There were 50 delegates, many of whom had travelled overnight.", "зэр вөр фифти дэлигэтс, мэни ов хум хэд трэвэлд оувэрнайт", "50 төлөөлөгч байсан, тэдний олонх нь шөнөжин зорчсон."),
      ex("The river, which supplies the city with water, is drying up.", "зэ ривэр, уич сэплайз зэ сити уиз уотэр, из драйинг ап", "Хотыг усаар хангадаг гол ширгэж байна."),
      ex("She lost her job, which forced her to move abroad.", "ши лост хёр жоб, уич фостст хёр ту муув эброд", "Тэр ажлаа алдсан бөгөөд энэ нь түүнийг гадаад руу нүүхэд хүргэсэн."),
    ],
    quiz: quiz([
      q("q1", bi("The woman ___ I spoke is a refugee.", "The woman ___ I spoke is a refugee."), [bi("who to", "who to"), bi("to whom", "to whom"), bi("that to", "that to")], 1),
      q("q2", bi("Which sentence needs commas?", "Аль өгүүлбэрт таслал хэрэгтэй вэ?"), [bi("The town where I was born is small.", "The town where I was born is small."), bi("Darkhan which is in the north is an industrial town.", "Darkhan which is in the north is an industrial town."), bi("The man who called was angry.", "The man who called was angry.")], 1),
      q("q3", bi("Many people lost jobs, ___ increased poverty.", "Many people lost jobs, ___ increased poverty."), [bi("what", "what"), bi("that", "that"), bi("which", "which")], 2),
      q("q4", bi("Families ___ homes were flooded received aid.", "Families ___ homes were flooded received aid."), [bi("whose", "whose"), bi("which", "which"), bi("who's", "who's")], 0),
    ]),
  },
);

const globalReading = lesson(
  "b2x-global-reading",
  bi("Reading: climate and migration", "Унших: уур амьсгал ба цагаачлал"),
  bi("Read an article that uses participle and reduced relative clauses and answer questions.", "Үйлт нэрийн ба товчилсон дагалдах өгүүлбэр бүхий нийтлэл уншиж, асуултад хариулах."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Text: “When the rain stops coming”", "Эх: «Бороо ороо болих үед»"),
        bi(
          "Living in a region hit by repeated droughts, Amina's family had farmed the same land for generations. Having lost three harvests in a row, they could no longer feed their children. Faced with a choice between hunger and leaving, her husband travelled to the capital, hoping to find work.\n\nHe is one of millions of people displaced by climate change, a number expected to grow over the coming decades. Experts warn that countries least responsible for emissions, which often have the fewest resources, will be affected first. Governments meeting this autumn will discuss funds designed to help vulnerable communities adapt.\n\nCritics argue that, having promised so much in the past, rich countries must now deliver. Others point out that the money raised so far represents only a small fraction of what is needed. Meanwhile, Amina's village, once green, is slowly turning to dust.",
          "Давтан ган гачигт нэрвэгдсэн бүс нутагт амьдардаг Аминагийн гэр бүл үеийн үед нэг газраа тариалж ирсэн. Гурван жил дараалан ургацаа алдсан тул тэд хүүхдүүдээ тэжээж чадахаа болив. Өлсгөлөн болон нүүхийн хооронд сонголттой тулгарсан нөхөр нь ажил олно гэж найдан нийслэл рүү явав.\n\nТэрээр уур амьсгалын өөрчлөлтөөс болж нүүдэллэсэн сая сая хүний нэг бөгөөд энэ тоо ирэх хэдэн арван жилд нэмэгдэнэ гэж төсөөлж байна. Ялгарлыг хамгийн бага үүсгэсэн, ихэнхдээ нөөц хамгийн бага улсууд хамгийн түрүүнд хохирно гэж мэргэжилтнүүд анхааруулдаг. Энэ намар хуралдах засгийн газрууд эмзэг орчинд дасан зохицоход нь туслах зорилготой сангуудын талаар хэлэлцэнэ.\n\nШүүмжлэгчид өнгөрсөнд ийм их амласан баян орнууд одоо биелүүлэх ёстой гэж үздэг. Бусад нь одоогоор цуглуулсан мөнгө хэрэгцээт хэмжээний зөвхөн бага хэсэг л гэж онцолдог. Энэ хооронд нэг цагт ногоон байсан Аминагийн тосгон аажмаар тоос болж байна.",
        ),
      ),
      text(
        bi("Language focus", "Хэлзүйн анхаарал"),
        bi(
          "Find the participle clauses: Living in a region…, Having lost three harvests…, Faced with a choice…, hoping to find work, meeting this autumn, designed to help, having promised so much. Which are active and which passive? Which could be replaced by a because-clause?\n\nTry to write a two-sentence summary of the article using one participle clause.",
          "Үйлт нэрийн хэсгүүдийг ол: Living in a region…, Having lost three harvests…, Faced with a choice…, hoping to find work, meeting this autumn, designed to help, having promised so much. Аль нь идэвхтэй, аль нь идэвхгүй вэ? Аль нь because-өгүүлбэрээр солигдож болох вэ?\n\nНийтлэлийг нэг үйлт нэрийн хэсэг ашиглан хоёр өгүүлбэрээр хураангуйлж бич.",
        ),
      ),
    ],
    vocabulary: [
      w("generation", "жэнэрэйшн", "all the people born at about the same time", "үе"),
      w("displace", "дисплэйс", "to force people to leave their home", "нүүлгэх, нүүдэллэхэд хүргэх"),
      w("vulnerable", "вальнэрэбл", "easily harmed", "эмзэг, хохирох боломжтой"),
      w("adapt", "эдэпт", "to change to fit new conditions", "дасан зохицох"),
      w("deliver", "диливэр", "to do what you promised", "биелүүлэх"),
      w("fraction", "фрэкшн", "a small part of a whole", "жижиг хэсэг"),
      w("harvest", "хаавист", "the gathering of crops", "ургац"),
      w("fund", "фанд", "money collected for a special purpose", "сан"),
    ],
    examples: [
      ex("Having lost everything, the family moved to the city.", "хэвинг лост эвриспин, зэ фэмили муувд ту зэ сити", "Бүхнээ алдсан тул гэр бүл хот руу нүүсэн."),
      ex("Millions of people displaced by climate change need help.", "милиэнз ов пийпл дисплэйст бай клаймэт чэйндж нийд хэлп", "Уур амьсгалын өөрчлөлтөөс болж нүүдэллэсэн сая сая хүнд тусламж хэрэгтэй."),
      ex("The money raised is only a small fraction of what is needed.", "зэ мани рэйзд из оунли э смол фрэкшн ов уот из нийдид", "Цуглуулсан мөнгө хэрэгтэй хэмжээний зөвхөн жижиг хэсэг юм."),
      ex("Poor countries must adapt to changing conditions.", "пуэр кантриз маст эдэпт ту чэйнжинг кэндишнз", "Ядуу орнууд өөрчлөгдөж буй нөхцөлд дасан зохицох ёстой."),
    ],
    quiz: quiz([
      q("q1", bi("Why did Amina's husband go to the capital?", "Аминагийн нөхөр яагаад нийслэл рүү явсан бэ?"), [bi("to study", "сурахаар"), bi("to find work", "ажил хайхаар"), bi("to protest", "эсэргүүцэхээр")], 1),
      q("q2", bi("Which countries will be affected first, according to experts?", "Мэргэжилтнүүдийн хэлснээр аль улсууд түрүүнд нэрвэгдэх вэ?"), [bi("Those that emit the least but have fewest resources", "Хамгийн бага ялгаруулдаг ч нөөц нь хомс орнууд"), bi("The richest countries", "Хамгийн баян орнууд"), bi("Island countries only", "Зөвхөн арлын орнууд")], 0),
      q("q3", bi("“Designed to help vulnerable communities” is a…", "“Designed to help vulnerable communities” бол…"), [bi("reduced passive relative clause", "товчилсон идэвхгүй дагалдах өгүүлбэр"), bi("conditional clause", "болзолт өгүүлбэр"), bi("reported question", "шууд бус асуулт")], 0),
      q("q4", bi("The writer's attitude towards the money raised is…", "Цуглуулсан мөнгөнд зохиогчийн хандлага…"), [bi("it is more than enough", "хэтрүүлэн хангалттай"), bi("it is only a small part of what is needed", "хэрэгтэй хэмжээний зөвхөн бага хэсэг"), bi("it was wasted", "дэмий үрэгдсэн")], 1),
    ]),
  },
);

/* ───────────── Module 9: Arts and entertainment ───────────── */

const artsVocab = lesson(
  "b2x-arts-vocabulary",
  bi("Films, books and reviews", "Кино, ном, шүүмж"),
  bi("Describe a film or book, and express a balanced opinion in a review.", "Кино, номыг дүрслэн, шүүмжид тэнцвэртэй үзэл бодлоо илэрхийлэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Describing a story", "Түүхийг дүрслэх"),
        bi(
          "The plot is the series of events in a story; the setting is where and when it happens; the characters are the people in it, led by the protagonist (main character) and sometimes an antagonist (opponent). The theme is the main idea (love, power, loss). Films have a director, a screenplay, a cast and a soundtrack; novels have a narrator, chapters and a climax (the most exciting moment) before the ending.\n\nTypical phrases: The film is set in 1930s Paris. It tells the story of… The plot revolves around… The story takes a dark turn. There is a surprising twist at the end.",
          "Plot (өрнөл) нь түүхийн үйл явдлын дараалал; setting (орчин) нь үйл явдал хаана, хэзээ болох; characters (дүрүүд) нь түүхийн хүмүүс бөгөөд protagonist (гол дүр), заримдаа antagonist (эсрэг дүр) тэргүүлнэ. Theme (сэдэв, санаа) нь гол үзэл санаа (хайр, эрх мэдэл, алдагдал). Кино director (найруулагч), screenplay (кино зохиол), cast (жүжигчид), soundtrack (хөгжим)-тэй; роман narrator (өгүүлэгч), бүлэг, төгсгөлийн өмнөх climax (оргил мөч)-той.\n\nЦуврал хэллэг: The film is set in 1930s Paris. (Кино 1930-аад оны Парист өрнөнө.) It tells the story of… (Энэ нь …ийн түүхийг өгүүлнэ.) The plot revolves around… (Өрнөл …ийг тойрно.) The story takes a dark turn. (Түүх бүрэнхий эргэлт авна.) There is a surprising twist at the end. (Төгсгөлд гэнэтийн эргэлт бий.)",
        ),
      ),
      text(
        bi("Giving an opinion in a review", "Шүүмжид санал бодлоо хэлэх"),
        bi(
          "Positive: gripping, moving, thought-provoking, well-acted, a masterpiece, a must-see. Negative: predictable, slow-moving, over-rated, clichéd, disappointing. Balanced: It has its flaws, but… ; Although the plot is weak, the acting is superb.\n\nReviewers also use critics' vocabulary: the performance of the lead actor was outstanding; the cinematography is stunning; the dialogue feels forced; the pacing drags in the middle. Finish with a recommendation: I would recommend it to anyone who enjoys… ; It is well worth watching.",
          "Эерэг: gripping (догдлом, амьсгал даран), moving (сэтгэл хөдөлгөм), thought-provoking (бодууламж), well-acted (сайн тоглосон), a masterpiece (шилдэг бүтээл), a must-see (заавал үзэх). Сөрөг: predictable (таамаглахуйц), slow-moving (удаан өрнөдөг), over-rated (хэт өндөр үнэлэгдсэн), clichéd (хэвшмэл), disappointing (урам хугалам). Тэнцвэртэй: It has its flaws, but… ; Although the plot is weak, the acting is superb. (Өрнөл сул ч жүжиглэлт гайхалтай.)\n\nШүүмжлэгчийн хэллэг: the performance of the lead actor was outstanding (гол дүрийн жүжиглэлт гайхалтай байлаа); the cinematography is stunning (зураглал гайхалтай); the dialogue feels forced (харилцан яриа хиймэл санагдана); the pacing drags in the middle (дунд хэсэгт хурд удааширна). Төгсгөлд зөвлөмж өг: I would recommend it to anyone who enjoys… ; It is well worth watching.",
        ),
      ),
    ],
    vocabulary: [
      w("plot", "плот", "the series of events in a story", "өрнөл"),
      w("protagonist", "протэгэнист", "the main character", "гол дүр"),
      w("setting", "сэтинг", "the time and place of a story", "орчин, нөхцөл"),
      w("twist", "туист", "an unexpected turn in a story", "гэнэтийн эргэлт"),
      w("gripping", "грипинг", "so exciting you cannot stop watching or reading", "догдлом, татсан"),
      w("predictable", "придиктэбл", "easy to guess", "таамаглахуйц"),
      w("cinematography", "синэмэтографи", "the art of filming and lighting a film", "кино зураглал"),
      w("masterpiece", "мастэпийс", "an outstanding work of art", "шилдэг бүтээл"),
      w("pacing", "пэйсинг", "the speed at which a story develops", "өрнөлийн хурд"),
    ],
    examples: [
      ex("The film is set in a small fishing village in the 1950s.", "зэ филм из сэт ин э смол фишинг вилидж ин зэ нинтийн фифтиз", "Кино 1950-иад оны жижиг загасчдын тосгонд өрнөнө."),
      ex("The plot is predictable, but the acting is superb.", "зэ плот из придиктэбл, бат зи эктинг из сьюпёб", "Өрнөл таамаглахуйц ч жүжиглэлт гайхалтай."),
      ex("There is a surprising twist in the final chapter.", "зэр из э сэпрайзинг туист ин зэ файнэл чэптэр", "Сүүлийн бүлэгт гэнэтийн эргэлт бий."),
      ex("I would recommend this novel to anyone who enjoys mysteries.", "ай вуд рэкомэнд зис новэл ту эниуан ху инджойз мистэриз", "Нууцлаг түүх дуртай хүн бүрт энэ романыг зөвлөнө."),
    ],
    quiz: quiz([
      q("q1", bi("The main character of a story is the…", "Түүхийн гол дүрийг … гэнэ."), [bi("narrator", "narrator"), bi("protagonist", "protagonist"), bi("screenplay", "screenplay")], 1),
      q("q2", bi("A surprising change in the story is a…", "Түүхэн дэх гэнэтийн өөрчлөлт бол…"), [bi("twist", "twist"), bi("setting", "setting"), bi("theme", "theme")], 0),
      q("q3", bi("Which phrase is negative?", "Аль хэллэг сөрөг вэ?"), [bi("thought-provoking", "thought-provoking"), bi("a must-see", "a must-see"), bi("clichéd and predictable", "clichéd and predictable")], 2),
      q("q4", bi("“The film is set in Paris” means…", "“The film is set in Paris” гэдэг нь…"), [bi("it was filmed by a Parisian", "парисчууд хийсэн"), bi("the story takes place in Paris", "түүх Парист болно"), bi("it is about a painter", "зураачийн тухай")], 1),
    ]),
  },
);

const cleftSentences = lesson(
  "b2x-cleft-sentences",
  bi("Cleft sentences: What I need is… / It was… that…", "Cleft өгүүлбэр: What I need is… / It was… that…"),
  bi("Put the focus on the most important information by splitting one sentence into two parts.", "Нэг өгүүлбэрийг хоёр хэсэгт хувааж, хамгийн чухал мэдээллийг онцлох."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("It-clefts and wh-clefts", "It-cleft ба wh-cleft"),
        bi(
          "A cleft sentence emphasises one part. The normal sentence: The director's use of light impressed me. \n\nIt-cleft: It + be + focused part + that / who + rest. It was the director's use of light that impressed me. It was the lead actor who made the film special. It wasn't until the last scene that I understood the story. We can focus on a time or place too: It was in Berlin that they first met.\n\nWh-cleft (pseudo-cleft): What / All / The thing / The reason + clause + be + focus. What I need is a good rest. All she wanted was to be heard. The reason I disliked the book is that the ending was weak. What happened next was extraordinary.",
          "Cleft өгүүлбэр нь нэг хэсгийг онцолдог. Энгийн өгүүлбэр: The director's use of light impressed me.\n\nIt-cleft: It + be + онцлох хэсэг + that / who + үлдсэн хэсэг. It was the director's use of light that impressed me. (Намайг гайхшруулсан зүйл бол найруулагчийн гэрлийн хэрэглээ.) It was the lead actor who made the film special. (Киног онцгой болгосон хүн бол гол дүрийн жүжигчин.) It wasn't until the last scene that I understood the story. (Сүүлийн үзэгдэл хүртэл би түүхийг ойлгоогүй.) Цаг, газрыг ч онцолж болно: It was in Berlin that they first met. (Тэд анх Берлинд танилцсан юм.)\n\nWh-cleft (псевдо-cleft): What / All / The thing / The reason + өгүүлбэр + be + онцлох хэсэг. What I need is a good rest. (Надад хэрэгтэй зүйл бол сайн амралт.) All she wanted was to be heard. (Түүний хүссэн цорын ганц зүйл бол сонсогдох.) The reason I disliked the book is that the ending was weak. What happened next was extraordinary.",
        ),
      ),
      text(
        bi("Using clefts well", "Cleft-ийг зөв хэрэглэх"),
        bi(
          "• After what-clauses, use is / was with a noun, a to-infinitive, or a that-clause: What annoys me is the noise. What we should do is (to) ask for help. (the verb do → base verb: What she did was complain.)\n• Use a that-clause after reason: The reason (why) it failed is that… — not because: The reason it failed is because is common in speech but avoid it in formal essays.\n• Clefts are used to correct or contrast: A: You liked the music? B: No, it was the costumes that I loved.\n• Do not overuse: one or two cleft sentences in a paragraph give emphasis; too many sound artificial.",
          "• What-өгүүлбэрийн дараа is / was + нэр үг, to-үйл үг эсвэл that өгүүлбэр орно: What annoys me is the noise. (Намайг бухимдуулдаг зүйл бол дуу чимээ.) What we should do is (to) ask for help. (do үйл үгтэй бол үндсэн хэлбэр: What she did was complain.)\n• reason-ийн дараа that өгүүлбэр: The reason (why) it failed is that… — because биш: The reason it failed is because ярианд түгээмэл ч албан эсээнд хэрэглэхгүй.\n• Cleft нь засах, харьцуулахад хэрэглэгддэг: A: You liked the music? B: No, it was the costumes that I loved. (Үгүй, надад таалагдсан зүйл бол хувцас.)\n• Хэтрүүлж болохгүй: догол мөрөнд нэг, хоёр cleft өгүүлбэр онцлол өгөх ба хэт олон бол хиймэл сонсогдоно.",
        ),
      ),
    ],
    vocabulary: [
      w("impress", "импрэс", "to make someone admire you or something", "сэтгэл хөдөлгөх, гайхшруулах"),
      w("costume", "костьюм", "clothes worn by actors", "жүжигчдийн хувцас"),
      w("emphasise", "эмфэсайз", "to give special importance to", "онцлох"),
      w("annoy", "эной", "to make someone slightly angry", "бухимдуулах"),
      w("extraordinary", "икстродинэри", "very unusual or remarkable", "ер бусын"),
      w("director", "дайрэктэр", "the person who controls the making of a film", "найруулагч"),
      w("be heard", "би хёрд", "to have your opinion listened to", "сонсогдох"),
      w("contrast", "контраст", "a clear difference between things", "харьцуулал, ялгаа"),
    ],
    examples: [
      ex("It was the soundtrack that made the scene unforgettable.", "ит воз зэ саундтрэк зэт мэйд зэ сийн анфэргэтэбл", "Үзэгдлийг мартагдашгүй болгосон зүйл бол кино хөгжим байв."),
      ex("What I loved most about the book was its honesty.", "уот ай лавд моуст эбаут зэ бүк воз итс онисти", "Номонд надад хамгийн их таалагдсан зүйл бол түүний үнэнч байдал."),
      ex("It wasn't until the credits rolled that I realised it was a true story.", "ит уознт антил зэ крэдитс роулд зэт ай риалайзд ит воз э тру стори", "Киноны төгсгөлийн жагсаалт гарч эхэлсний дараа л би үнэн явдал гэдгийг ойлгосон."),
      ex("All the audience wanted was a happy ending.", "ол зи одиэнс уонтид воз э хэпи эндинг", "Үзэгчдийн хүссэн цорын ганц зүйл бол сайн төгсгөл байв."),
    ],
    quiz: quiz([
      q("q1", bi("It was the acting ___ made the film great.", "It was the acting ___ made the film great."), [bi("which", "which"), bi("that", "that"), bi("what", "what")], 1),
      q("q2", bi("___ I need is a good night's sleep.", "___ I need is a good night's sleep."), [bi("What", "What"), bi("It", "It"), bi("That", "That")], 0),
      q("q3", bi("Which is a correct cleft sentence?", "Аль нь зөв cleft өгүүлбэр вэ?"), [bi("What she did was to leave early.", "What she did was to leave early."), bi("It was she did leave early.", "It was she did leave early."), bi("What she did is leaving early was.", "What she did is leaving early was.")], 0),
      q("q4", bi("“I loved the costumes, not the music.” (emphasis) →", "“I loved the costumes, not the music.” (онцлол) →"), [bi("It the costumes that I loved.", "It the costumes that I loved."), bi("It was the costumes that I loved.", "It was the costumes that I loved."), bi("They were the costumes I loved that.", "They were the costumes I loved that.")], 1),
    ]),
  },
);

const inversion = lesson(
  "b2x-inversion",
  bi("Inversion: Never have I… / Not only…", "Inversion: Never have I… / Not only…"),
  bi("Reverse the subject and the auxiliary after negative adverbs for a strong, formal effect.", "Сөрөг утгатай бүрдлийн дараа туслах үйл үг ба эзнийг сөргөн хувиргаж, хүчтэй, албан өнгө аяс үүсгэх."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Negative adverbials at the start", "Эхэнд орох сөрөг утгатай үгс"),
        bi(
          "When we begin a sentence with a negative or restrictive expression, the subject and auxiliary swap places, as in a question. If there is no auxiliary, use do / does / did.\n• Never: Never have I seen such a moving film. (= I have never seen…)\n• Rarely / Seldom / Hardly ever: Rarely does a sequel match the original.\n• Not only … but also: Not only was the plot weak, but the acting was poor too.\n• Hardly / Scarcely / No sooner … when / than: Hardly had the film started when the power went out. No sooner had she sat down than the phone rang.\n• Under no circumstances / On no account: Under no circumstances should you reveal the ending.\n• Only then / Only after / Only when: Only after the final scene did I understand the title.\n• Little: Little did he know what was waiting for him.",
          "Өгүүлбэрийг сөрөг эсвэл хязгаарлах утгатай хэллэгээр эхлэхэд эзэн ба туслах үйл үг асуултын адил байраа солино. Туслах үйл үг байхгүй бол do / does / did хэрэглэнэ.\n• Never: Never have I seen such a moving film. (Би ийм сэтгэл хөдөлгөм кино хэзээ ч үзээгүй.) (= I have never seen…)\n• Rarely / Seldom / Hardly ever: Rarely does a sequel match the original. (Үргэлжлэл нь анхных шигээ сайн байх нь ховор.)\n• Not only … but also: Not only was the plot weak, but the acting was poor too. (Өрнөл сул байсан төдийгүй жүжиглэлт бас муу байв.)\n• Hardly / Scarcely / No sooner … when / than: Hardly had the film started when the power went out. (Кино эхэлсэн төдийд цахилгаан тасарлаа.) No sooner had she sat down than the phone rang.\n• Under no circumstances / On no account: Under no circumstances should you reveal the ending. (Ямар ч тохиолдолд төгсгөлийг задруулж болохгүй.)\n• Only then / Only after / Only when: Only after the final scene did I understand the title. (Эцсийн үзэгдлийн дараа л би нэрийг ойлгосон.)\n• Little: Little did he know what was waiting for him. (Түүнийг юу хүлээж байгааг тэр огт мэдээгүй.)",
        ),
      ),
      text(
        bi("Other inversions and style", "Бусад inversion ба хэв маяг"),
        bi(
          "Conditional inversion replaces if in formal writing: Had I known, I would have come. (= If I had known…) Should you need help, call us. (= If you should need…) Were she here, she would agree. So and such also invert: So gripping was the story that I couldn't put it down. Such was the success of the film that it ran for a year.\n\nAfter here / there and adverbs of place with be or motion verbs, the subject follows if it is a noun: Here comes the bus. On the screen appeared a face. (With pronouns there is no inversion: Here he comes.)\n\nInversion sounds dramatic and formal. Use it sparingly in essays and speeches; in everyday conversation it sounds literary.",
          "Албан бичигт if-ийг inversion-оор орлуулж болно: Had I known, I would have come. (Хэрэв би мэдсэн бол ирэх байсан.) (= If I had known…) Should you need help, call us. (Тусламж хэрэгтэй бол залгаарай.) Were she here, she would agree. So, such нь ч inversion үүсгэнэ: So gripping was the story that I couldn't put it down. (Түүх маш догдлом байсан тул би тавьж чадсангүй.) Such was the success of the film that it ran for a year.\n\nHere / there ба газар заасан үгийн дараа be эсвэл хөдөлгөөний үйл үгтэй, эзэн нэр үг бол эзэн нь араас орно: Here comes the bus. On the screen appeared a face. (Төлөөний үгтэй inversion болохгүй: Here he comes.)\n\nInversion нь жүжигчилсэн, албан өнгө аястай. Эсээ, илтгэлд бага хэрэглэ; өдөр тутмын ярианд уран зохиолын өнгө аястай сонсогдоно.",
        ),
      ),
    ],
    vocabulary: [
      w("sequel", "сикуэл", "a film or book that continues an earlier story", "үргэлжлэл"),
      w("rarely", "рэрли", "not often", "ховорхон"),
      w("scarcely", "скэрсли", "almost not; only just", "бараг"),
      w("circumstances", "сёкамстэнсиз", "the conditions of a situation", "нөхцөл байдал"),
      w("reveal", "ривийл", "to make something known", "задруулах, илчлэх"),
      w("ending", "эндинг", "the last part of a story", "төгсгөл"),
      w("success", "сэксэс", "the achieving of a goal or popularity", "амжилт"),
      w("credits", "крэдитс", "the list of names at the end of a film", "киноны төгсгөлийн нэрсийн жагсаалт"),
    ],
    examples: [
      ex("Never have I read such a gripping novel.", "нэвэр хэв ай рэд сач э грипинг новэл", "Би ийм догдлом роман хэзээ ч уншиж үзээгүй."),
      ex("Not only did the film win an award, but it also broke box-office records.", "нот оунли дид зэ филм уин эн эуорд, бат ит олсоу броук бокс-офис рэкодз", "Кино шагнал хүртэж зогсохгүй, кассын дээд амжилт ч эвдсэн."),
      ex("Hardly had the credits rolled when the audience applauded.", "хаадли хэд зэ крэдитс роулд уэн зи одиэнс эплодид", "Нэрсийн жагсаалт гарч эхэлмэгц үзэгчид алга ташив."),
      ex("Under no circumstances should you reveal the ending.", "андэр ноу сёкамстэнсиз шуд ю ривийл зи эндинг", "Ямар ч тохиолдолд төгсгөлийг задруулж болохгүй."),
    ],
    quiz: quiz([
      q("q1", bi("Never ___ such a beautiful film.", "Never ___ such a beautiful film."), [bi("I have seen", "I have seen"), bi("have I seen", "have I seen"), bi("I seen", "I seen")], 1),
      q("q2", bi("Not only ___ late, but he also forgot the tickets.", "Not only ___ late, but he also forgot the tickets."), [bi("he was", "he was"), bi("was he", "was he"), bi("did he", "did he")], 1),
      q("q3", bi("Hardly had the play begun ___ the lights went out.", "Hardly had the play begun ___ the lights went out."), [bi("than", "than"), bi("when", "when"), bi("that", "that")], 1, bi("hardly … when; no sooner … than.", "hardly … when; no sooner … than.")),
      q("q4", bi("___ you need more information, please contact us.", "___ you need more information, please contact us."), [bi("Should", "Should"), bi("Would", "Would"), bi("Had", "Had")], 0),
    ]),
  },
);

const emphasisPractice = lesson(
  "b2x-emphasis-in-writing",
  bi("Emphasis in speech and writing", "Ярианд, бичигт онцлол хийх"),
  bi("Combine clefts, inversion, do for emphasis and fronting to sound persuasive.", "Cleft, inversion, do-гоор онцлох, өгүүлбэрийн эхэнд гаргахыг хослуулан үнэмшилтэй болгох."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("More ways to emphasise", "Онцлох бусад арга"),
        bi(
          "Besides clefts and inversion you have other tools:\n• Emphatic do: I do like this author. She did warn us. (The auxiliary is stressed in speech.)\n• Fronting: A masterpiece it is not. Especially memorable was the final scene.\n• Intensifiers: absolutely brilliant, utterly boring, deeply moving, by far the best. (With gradable adjectives use very / extremely; with extreme adjectives use absolutely / utterly: absolutely terrible, not very terrible.)\n• Repetition and lists: It was funny, it was clever, it was unforgettable.\n• Emphatic reflexives: The author herself admitted the ending was weak.",
          "Cleft ба inversion-оос гадна бусад хэрэгсэл бий:\n• Emphatic do: I do like this author. (Надад энэ зохиолч үнэхээр таалагддаг.) She did warn us. (Тэр биднийг үнэхээр анхааруулсан.) (Ярианд туслах үйл үгэнд ударжаа (стресс) орно.)\n• Fronting (эхэнд гаргах): A masterpiece it is not. (Шилдэг бүтээл гэвэл биш.) Especially memorable was the final scene. (Ялангуяа мартагдашгүй нь сүүлийн үзэгдэл байлаа.)\n• Intensifiers: absolutely brilliant, utterly boring, deeply moving, by far the best. (Градацитай тэмдэг нэртэй very / extremely; туйлын утгатай тэмдэг нэртэй absolutely / utterly: absolutely terrible, very terrible гэж болохгүй.)\n• Давталт, жагсаалт: It was funny, it was clever, it was unforgettable.\n• Emphatic reflexive: The author herself admitted the ending was weak. (Зохиолч өөрөө төгсгөл сул гэдгийг хүлээн зөвшөөрсөн.)",
        ),
      ),
      text(
        bi("Write a persuasive paragraph", "Үнэмшилтэй догол мөр бич"),
        bi(
          "Model: I'm not usually a fan of historical drama, but this series is different. What makes it special is the writing: sharp, witty and honest. Not only does it avoid the usual clichés, it also gives its female characters real depth. It was the final episode that convinced me, though — so moving was it that I watched it twice. I would urge anyone with a free weekend to see it.\n\nYour task: write 5–6 sentences recommending a film or book you love, using at least one wh-cleft, one it-cleft, one inversion and one intensifier. Check that each emphatic structure is correct and that the paragraph still reads naturally.",
          "Загвар: I'm not usually a fan of historical drama, but this series is different. What makes it special is the writing: sharp, witty and honest. Not only does it avoid the usual clichés, it also gives its female characters real depth. It was the final episode that convinced me, though — so moving was it that I watched it twice. I would urge anyone with a free weekend to see it.\n\n(Орчуулга: Би ихэвчлэн түүхэн драмд дуртай хүн биш ч энэ цуврал өөр. Түүнийг онцгой болгодог зүйл бол зохиол: хурц, хошин, үнэнч. Энэ нь ердийн хэвшмэл байдлаас зайлсхийсэн төдийгүй эмэгтэй дүрүүдэд жинхэнэ гүн өгсөн. Намайг итгүүлсэн нь сүүлийн анги, тэр нь маш сэтгэл хөдөлгөм байсан тул би хоёр удаа үзсэн. Чөлөөт амралтын өдөртэй хүн бүрийг үзэхийг уриалж байна.)\n\nДасгал: дуртай кино эсвэл номоо зөвлөсөн 5–6 өгүүлбэр бич: дор хаяж нэг wh-cleft, нэг it-cleft, нэг inversion, нэг intensifier хэрэглэ. Онцлох бүтэц бүр зөв эсэх, догол мөр байгалийн сонсогдож байгаа эсэхийг шалга.",
        ),
      ),
    ],
    vocabulary: [
      w("convince", "кэнвинс", "to make someone believe or decide", "итгүүлэх"),
      w("witty", "уитти", "clever and amusing", "цэцэн, хошин"),
      w("cliché", "клишэй", "an idea or phrase that is overused", "хэвшмэл үг, санаа"),
      w("depth", "дэпс", "a deep, complex quality", "гүн, нарийн утга"),
      w("urge", "ёрж", "to strongly recommend", "уриалах"),
      w("absolutely", "абсолютли", "completely", "туйлын"),
      w("memorable", "мэмэрэбл", "easy to remember; special", "мартагдашгүй"),
      w("episode", "эписоуд", "one part of a TV series", "анги (цуврал)"),
    ],
    examples: [
      ex("I do think the ending was a mistake.", "ай ду синк зи эндинг воз э мистэйк", "Төгсгөл нь алдаа байсан гэж би үнэхээр боддог."),
      ex("The performance was absolutely stunning.", "зэ пэфомэнс воз абсолютли стаинг", "Жүжиглэлт туйлын гайхалтай байлаа."),
      ex("Especially impressive was the cinematography.", "испэшэли импрэсив воз зэ синэмэтографи", "Ялангуяа гайхалтай нь зураглал байлаа."),
      ex("The director herself said the script had changed ten times.", "зэ дайрэктэр хёсэлф сэд зэ скрипт хэд чэйнжд тэн таймз", "Найруулагч өөрөө зохиолоо арав удаа өөрчилсөн гэж хэлсэн."),
    ],
    quiz: quiz([
      q("q1", bi("Which is correct?", "Аль нь зөв вэ?"), [bi("The film was very terrible.", "The film was very terrible."), bi("The film was absolutely terrible.", "The film was absolutely terrible."), bi("The film was absolutely bad-ish.", "The film was absolutely bad-ish.")], 1, bi("Use absolutely with extreme adjectives such as terrible.", "terrible зэрэг туйлын утгатай тэмдэг нэртэй absolutely хэрэглэнэ.")),
      q("q2", bi("“I really did enjoy it.” The word did shows…", "“I really did enjoy it.” did гэдэг нь…"), [bi("past negative", "өнгөрсөн үгүйсгэл"), bi("emphasis", "онцлол"), bi("a question", "асуулт")], 1),
      q("q3", bi("Which sentence has the strongest emphatic structure?", "Аль өгүүлбэр хамгийн хүчтэй онцолсон бүтэцтэй вэ?"), [bi("I liked the music.", "I liked the music."), bi("It was the music that I liked.", "It was the music that I liked."), bi("The music I liked.", "The music I liked.")], 1),
      q("q4", bi("So moving ___ the story that she cried.", "So moving ___ the story that she cried."), [bi("was", "was"), bi("it was", "it was"), bi("is it", "is it")], 0),
    ]),
  },
);

const bookDialogue = lesson(
  "b2x-book-club-dialogue",
  bi("Dialogue: the book club", "Харилцан яриа: номын клуб"),
  bi("Listen in on a lively book-club discussion and notice cleft sentences, inversion and opinion phrases.", "Идэвхтэй номын клубын хэлэлцүүлгийг уншиж, cleft, inversion, санал бодлын хэллэгийг ажиглах."),
  {
    minutes: 19,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Marta: So, what did everyone think of the novel?\nJon: Honestly? What struck me was how slowly it begins. Hardly anything happens in the first hundred pages.\nSofia: I disagree. It was precisely that slow start that made the ending so powerful. Rarely have I been so moved by a final chapter.\nJon: Fair enough, but the characters felt flat. Not only was the hero predictable, but his motives were never explained.\nMarta: I take your point. What I loved, though, was the setting: a tiny island, a storm, no way out.\nSofia: And the twist! Never would I have guessed that the narrator was the villain.\nJon: Well, you've nearly convinced me. I might give the last third another try.\nMarta: Good. Next month's book is a thriller — and I do hope you'll all finish it this time!",
          "Марта: За, романыг хүн бүр яаж үзэв?\nЖон: Үнэнийг хэлэхэд? Намайг гайхшруулсан зүйл бол түүний эхлэл ямар удаан байсан бэ. Эхний зуун хуудсанд бараг юу ч болдоггүй.\nСофиа: Би санал нийлэхгүй байна. Төгсгөлийг хүчтэй болгосон зүйл бол яг тэр удаан эхлэл байсан юм. Төгсгөлийн бүлэгт ийм их сэтгэл хөдөлж үзсэн нь ховор.\nЖон: Зүй ёсны, гэхдээ дүрүүд хавтгай санагдсан. Баатар нь таамаглахуйц төдийгүй, түүний сэдэл хэзээ ч тайлбарлагдаагүй.\nМарта: Таны санааг ойлголоо. Гэхдээ надад таалагдсан зүйл бол орчин: жижиг арал, шуурга, гарах зам байхгүй.\nСофиа: Мөн эргэлт! Өгүүлэгч нь муу санаатан гэдгийг би хэзээ ч таамаглахгүй байсан.\nЖон: За, чи намайг бараг итгүүллээ. Сүүлийн гуравны нэгийг дахин оролдоно.\nМарта: Сайн байна. Дараа сарын ном бол триллер — энэ удаа та бүгд дуусгана гэж би үнэхээр найдаж байна!",
        ),
      ),
      text(
        bi("Useful opinion language", "Санал бодлын хэрэгтэй хэллэг"),
        bi(
          "Agreeing: I couldn't agree more. That's exactly how I felt. Partly agreeing: I take your point, but… ; Fair enough, but… Disagreeing politely: I see it differently. I'm not sure I agree. Opening: What struck me was… ; What I found most interesting was… Notice the clefts and inversions in the dialogue: What struck me was…, It was precisely that…, Rarely have I…, Not only was…, Never would I… Find each one and rewrite it as a normal sentence.",
          "Санал нийлэх: I couldn't agree more. (Би илүү санал нийлж чадахгүй.) That's exactly how I felt. Хэсэгчлэн санал нийлэх: I take your point, but… ; Fair enough, but… Эелдгээр эсрэг байх: I see it differently. I'm not sure I agree. Эхлэх: What struck me was… ; What I found most interesting was… Харилцан яриан дах cleft ба inversion-ийг ажигла: What struck me was…, It was precisely that…, Rarely have I…, Not only was…, Never would I… Бүрийг нь олж энгийн өгүүлбэрээр дахин бич.",
        ),
      ),
    ],
    vocabulary: [
      w("strike", "страйк", "to make someone notice or feel something strongly", "сэтгэлд хүрэх, анхаарал татах"),
      w("flat", "флэт", "lacking depth (of a character)", "хавтгай, гүнгүй"),
      w("motive", "моутив", "the reason for someone's actions", "сэдэл, шалтгаан"),
      w("villain", "виллэн", "the bad character in a story", "муу санаатан дүр"),
      w("thriller", "срилэр", "an exciting story full of suspense", "триллер"),
      w("take your point", "тэйк ё пойнт", "to accept that someone's idea is reasonable", "санааг чинь ойлгож байна"),
      w("fair enough", "фэр инаф", "I accept what you say", "зөв ээ, хүлээн зөвшөөрч байна"),
      w("narrator", "нэрэйтэр", "the person who tells the story", "өгүүлэгч"),
    ],
    examples: [
      ex("I take your point, but I still found it slow.", "ай тэйк ё пойнт, бат ай стил фаунд ит слоу", "Таны санааг ойлголоо, гэхдээ надад удаан санагдсан хэвээр."),
      ex("What struck me was the way the author uses silence.", "уот страк ми воз зэ уэй зи оотэр юзиз сайлэнс", "Намайг гайхшруулсан зүйл бол зохиолч чимээгүй байдлыг хэрэглэсэн арга."),
      ex("Never would I have guessed the ending.", "нэвэр вуд ай хэв гэст зи эндинг", "Төгсгөлийг би хэзээ ч таамаглахгүй байсан."),
      ex("The villain was more interesting than the hero.", "зэ виллэн воз мор интрэстинг зэн зэ хиэроу", "Муу санаатан дүр баатраас илүү сонирхолтой байсан."),
    ],
    quiz: quiz([
      q("q1", bi("What did Jon dislike about the book?", "Жоны номонд дургүй зүйл юу вэ?"), [bi("The setting", "Орчин"), bi("The slow start and flat characters", "Удаан эхлэл, хавтгай дүрүүд"), bi("The ending only", "Зөвхөн төгсгөл")], 1),
      q("q2", bi("Which character twist surprised Sofia?", "Софиаг ямар эргэлт гайхшруулсан бэ?"), [bi("The narrator was the villain", "Өгүүлэгч нь муу санаатан байсан"), bi("The island sank", "Арал живсэн"), bi("The hero died", "Баатар үхсэн")], 0),
      q("q3", bi("“I take your point” means…", "“I take your point” гэдэг нь…"), [bi("I agree completely", "Би бүрэн санал нийлж байна"), bi("I accept that your idea is reasonable", "Таны санааг үндэслэлтэй гэж хүлээн авна"), bi("I will take your book", "Би таны номыг авна")], 1),
      q("q4", bi("“Rarely have I been so moved.” Rewrite as a normal sentence:", "“Rarely have I been so moved.”-ийг энгийн өгүүлбэр болго:"), [bi("I have rarely been so moved.", "I have rarely been so moved."), bi("I rarely have been so moved.", "I rarely have been so moved."), bi("Rarely I have been so moved.", "Rarely I have been so moved.")], 0),
    ]),
  },
);

/* ───────────── Module 10: B2 review and assessment ───────────── */

const reviewOne = lesson(
  "b2x-review-tenses-conditionals",
  bi("Review: tenses, conditionals and modals", "Давтлага: цаг, болзолт өгүүлбэр, модаль үйл үг"),
  bi("Revise narrative tenses, future forms, third and mixed conditionals, wishes and modal perfects.", "Өгүүлэх цагууд, ирээдүйн хэлбэрүүд, 3-р ба холимог болзолт, хүсэл, модаль төгс хэлбэрийг давтах."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("Tenses and future forms", "Цаг ба ирээдүйн хэлбэрүүд"),
        bi(
          "Narrative tenses: past simple for the main events (She opened the door), past continuous for background (It was raining), past perfect for what happened earlier (She had forgotten her keys), past perfect continuous for an earlier activity with a result (She had been waiting for an hour). Example: When I arrived, the lecture had already started and everyone was taking notes.\n\nFuture forms: will for decisions and predictions; going to for plans and evidence; present continuous for arrangements; future continuous (will be doing) for an action in progress at a future time; future perfect (will have done) for an action completed before a future time: By 2030 I will have finished my degree.",
          "Өгүүлэх цагууд: гол үйл явдалд past simple (She opened the door), дэвсгэрт past continuous (It was raining), өмнө болсон зүйлд past perfect (She had forgotten her keys), үр дүнтэй өмнөх үйл ажиллагаанд past perfect continuous (She had been waiting for an hour). Жишээ: When I arrived, the lecture had already started and everyone was taking notes. (Намайг очиход лекц эхэлсэн, хүн бүр тэмдэглэл хөтөлж байв.)\n\nИрээдүйн хэлбэрүүд: шийдвэр, таамаглалд will; төлөвлөгөө, нотолгоотой үед going to; тохирсон зүйлд present continuous; ирээдүйн тодорхой мөчид үргэлжилж буй үйлдэлд future continuous (will be doing); ирээдүйн тодорхой мөчөөс өмнө дууссан үйлдэлд future perfect (will have done): By 2030 I will have finished my degree. (2030 он гэхэд би магистрын зэрэг хамгаалж дуусгасан байна.)",
        ),
      ),
      text(
        bi("Conditionals, wishes, modal perfects", "Болзолт, хүсэл, модаль төгс"),
        bi(
          "Third conditional: If + past perfect, would have + past participle (If I had known, I would have called). Mixed: If I had studied medicine, I would be a doctor now. If I were braver, I would have said something then.\n\nWishes: wish + past simple for the present (I wish I had more time); wish + past perfect for regret (I wish I had listened); wish + would for annoyance (I wish you would stop). If only is stronger.\n\nModal perfects: must have (sure it happened), can't have (sure it didn't), might / may / could have (possible), should have (criticism), needn't have (it wasn't necessary): He must have missed the bus. She can't have forgotten. You should have called.",
          "3-р болзолт: If + past perfect, would have + 3-р хэлбэр (If I had known, I would have called. — Мэдсэн бол залгах байсан). Холимог: If I had studied medicine, I would be a doctor now. (Хэрэв эм зүй сурсан бол одоо эмч байх байсан.) If I were braver, I would have said something then.\n\nХүсэл: одоо цагт wish + past simple (I wish I had more time), харамсалд wish + past perfect (I wish I had listened), бухимдалд wish + would (I wish you would stop). If only нь илүү хүчтэй.\n\nМодаль төгс: must have (мөн гэдэгт итгэлтэй), can't have (үгүй гэдэгт итгэлтэй), might / may / could have (болох байсан), should have (шүүмжлэл), needn't have (шаардлагагүй байсан): He must have missed the bus. (Тэр автобусыг алдсан байх.) She can't have forgotten. (Тэр мартсан байж болохгүй.) You should have called.",
        ),
      ),
    ],
    vocabulary: [
      w("by the time", "бай зэ тайм", "before or when a certain point arrives", "тэр үед гэхэд"),
      w("background", "бэкграунд", "the situation behind the main events", "дэвсгэр, суурь нөхцөл"),
      w("regret", "ригрэт", "a feeling of sadness about something done or not done", "харамсал"),
      w("assume", "эсьюм", "to accept something is true without proof", "таамаглах"),
      w("unnecessary", "аннэсэсэри", "not needed", "шаардлагагүй"),
      w("arrangement", "эрэйнжмэнт", "a plan made with others", "тохиролцоо"),
      w("deadline", "дэдлайн", "the final time to finish something", "эцсийн хугацаа"),
      w("blame", "блэйм", "to say someone is responsible", "буруутгах"),
    ],
    examples: [
      ex("By the time we arrived, the film had already started.", "бай зэ тайм уи эрайвд, зэ филм хэд олрэди стартид", "Бид очиход кино аль хэдийн эхэлсэн байсан."),
      ex("If I had saved more, I would be able to travel now.", "иф ай хэд сэйвд мор, ай вуд би эйбл ту трэвэл нау", "Хэрэв би илүү хуримтлуулсан бол одоо аялж чадах байсан."),
      ex("I wish I had taken that job offer.", "ай уиш ай хэд тэйкэн зэт жоб офэр", "Тэр ажлын саналыг хүлээж авсан бол сайн байсан юм."),
      ex("He can't have seen us; he walked straight past.", "хи кант хэв сийн ас; хи уокт стрэйт паст", "Тэр биднийг хараагүй байх; шууд хажуугаар нь өнгөрсөн."),
    ],
    quiz: quiz([
      q("q1", bi("By next June, she ___ her thesis.", "By next June, she ___ her thesis."), [bi("will finish", "will finish"), bi("will have finished", "will have finished"), bi("is finishing", "is finishing")], 1),
      q("q2", bi("If he ___ harder, he would have passed.", "If he ___ harder, he would have passed."), [bi("studied", "studied"), bi("had studied", "had studied"), bi("would study", "would study")], 1),
      q("q3", bi("“I regret not going.” →", "“I regret not going.” →"), [bi("I wish I went.", "I wish I went."), bi("I wish I had gone.", "I wish I had gone."), bi("I wish I would go.", "I wish I would go.")], 1),
      q("q4", bi("The lights are off. They ___ gone out.", "The lights are off. They ___ gone out."), [bi("must have", "must have"), bi("should have", "should have"), bi("needn't have", "needn't have")], 0),
    ]),
  },
);

const reviewTwo = lesson(
  "b2x-review-passive-reporting-emphasis",
  bi("Review: passive, reporting, participles and emphasis", "Давтлага: идэвхгүй хэв, дамжуулалт, үйлт нэр, онцлол"),
  bi("Check the structures from modules 6 to 9 together and spot common mistakes.", "6–9-р модулийн бүтцүүдийг хамтад нь шалгаж, түгээмэл алдааг олж засах."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("Passive and reporting", "Идэвхгүй хэв ба дамжуулалт"),
        bi(
          "• Passive: be + past participle in every tense and with modals (The law has been changed; The report must be finished). Causative: have/get + object + past participle (I had my car repaired). Impersonal: He is said to have left; It is believed that she is innocent.\n• Reporting verbs: verb + to (refuse, promise, agree), verb + object + to (advise, warn, remind), verb + -ing (deny, admit, suggest), verb + preposition + -ing (accuse of, blame for, congratulate on, apologise for), verb + that (claim, explain, insist). Never say suggest me to; say suggest that I… or suggest -ing.",
          "• Идэвхгүй: цаг бүрт, модальтай be + 3-р хэлбэр (The law has been changed; The report must be finished). Хийлгэх хэв: have/get + тусагдахуун + 3-р хэлбэр (I had my car repaired). Хүн тодорхойгүй: He is said to have left; It is believed that she is innocent.\n• Дамжуулах үйл үг: үйл үг + to (refuse, promise, agree), үйл үг + хүн + to (advise, warn, remind), үйл үг + -ing (deny, admit, suggest), үйл үг + угтвар + -ing (accuse of, blame for, congratulate on, apologise for), үйл үг + that (claim, explain, insist). suggest me to гэж хэзээ ч хэлэхгүй; suggest that I… эсвэл suggest -ing гэж хэл.",
        ),
      ),
      text(
        bi("Participles, relatives, emphasis", "Үйлт нэр, харьцааны өгүүлбэр, онцлол"),
        bi(
          "• Participle clauses: same subject, -ing for active, -ed for passive, having + past participle for an earlier action (Having finished, she left; Built in 1990, it is still strong). Avoid the dangling subject.\n• Reduced relatives: the people living here; the report published yesterday.\n• Advanced relatives: with whom, some of which, which as a comment.\n• Emphasis: It was… that…, What… is…, inversion with Never, Rarely, Not only, Hardly… when, No sooner… than, Under no circumstances, Only after…\n\nCommon mistakes to check: accuse for, suggest me to, Walking home, it started to rain, Not only he was late, I enjoyed very much the film.",
          "• Үйлт нэрийн хэсэг: эзэн ижил, идэвхтэй бол -ing, идэвхгүй бол -ed, өмнө болсон үйлдэлд having + 3-р хэлбэр (Having finished, she left; Built in 1990, it is still strong). Буруу эзнээс зайлсхий.\n• Товчилсон дагалдах: the people living here; the report published yesterday.\n• Ахисан дагалдах: with whom, some of which, which-ээр үнэлгээ.\n• Онцлол: It was… that…, What… is…, Never, Rarely, Not only, Hardly… when, No sooner… than, Under no circumstances, Only after… -тай inversion.\n\nШалгах түгээмэл алдаа: accuse for, suggest me to, Walking home, it started to rain, Not only he was late, I enjoyed very much the film.",
        ),
      ),
      note(bi("Strategy: when you edit your own writing, check one structure at a time: first tenses, then articles and prepositions, then linking words.", "Стратеги: өөрийн бичвэрийг засахдаа нэг бүтцийг нэг удаа шалга: эхлээд цаг, дараа нь артикл, угтвар үг, сүүлд нь холбоос үг.")),
    ],
    vocabulary: [
      w("edit", "эдит", "to check and improve a text", "засварлах"),
      w("dangling", "дэнглинг", "attached wrongly (a dangling participle)", "буруу холбогдсон"),
      w("impersonal", "импёсэнэл", "not about a particular person", "хүн тодорхойгүй"),
      w("structure", "страктчэр", "the way something is built", "бүтэц"),
      w("proofread", "пруфрийд", "to read a text to find mistakes", "алдаа шалгаж унших"),
      w("accuracy", "экьюрэси", "being correct and exact", "нарийвчлал, зөв байдал"),
      w("fluency", "флюэнси", "the ability to speak or write smoothly", "чөлөөтэй байдал"),
      w("range", "рэйнж", "a variety of structures or words", "олон янз, хүрээ"),
    ],
    examples: [
      ex("The company is said to have been losing money for years.", "зэ кампэни из сэд ту хэв бийн лүзинг мани фор йирз", "Компани олон жил алдагдалтай байсан гэдэг."),
      ex("She accused him of leaking the documents.", "ши экьюзд хим ов лийкинг зэ докюмэнтс", "Тэр түүнийг баримт бичиг задруулсан гэж буруутгасан."),
      ex("Having checked the figures, we sent the report.", "хэвинг чэкт зэ фигэз, уи сэнт зэ рипорт", "Тоон мэдээллийг шалгасны дараа бид тайланг илгээсэн."),
      ex("Not only did he apologise, but he also paid for the damage.", "нот оунли дид хи эполэжайз, бат хи олсоу пэйд фор зэ дэмидж", "Тэр уучлал гуйсан төдийгүй хохирлыг нь ч төлсөн."),
    ],
    quiz: quiz([
      q("q1", bi("Which sentence is correct?", "Аль өгүүлбэр зөв вэ?"), [bi("She suggested me to leave.", "She suggested me to leave."), bi("She suggested that I leave.", "She suggested that I leave."), bi("She suggested me leave.", "She suggested me leave.")], 1),
      q("q2", bi("Not only ___ rude, but he was also late.", "Not only ___ rude, but he was also late."), [bi("he was", "he was"), bi("was he", "was he"), bi("he is", "he is")], 1),
      q("q3", bi("Which has a dangling participle?", "Аль нь буруу холбогдсон үйлт нэртэй вэ?"), [bi("Opening the box, she found a letter.", "Opening the box, she found a letter."), bi("Opening the box, a letter fell out.", "Opening the box, a letter fell out."), bi("Having opened the box, he smiled.", "Having opened the box, he smiled.")], 1),
      q("q4", bi("He is said ___ the country last year.", "He is said ___ the country last year."), [bi("to leave", "to leave"), bi("to have left", "to have left"), bi("leaving", "leaving")], 1),
    ]),
  },
);

const discourseMarkers = lesson(
  "b2x-discourse-markers-hedging",
  bi("Discourse markers and hedging", "Холбоос үг ба сэтгэл гаргах зөөлрүүлэлт"),
  bi("Link ideas clearly and use cautious language so your arguments sound balanced and academic.", "Санааг тодорхой холбож, аргументыг тэнцвэртэй, эрдэмтэн өнгөтэй болгох болгоомжтой хэллэг хэрэглэх."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Discourse markers", "Дискурсийн холбоос үгс"),
        bi(
          "Good writers guide the reader with linking expressions.\n• Adding: moreover, furthermore, in addition, besides.\n• Contrasting: however, nevertheless, on the other hand, whereas, while, despite / in spite of + noun or -ing, although + clause.\n• Result: therefore, as a result, consequently, thus, hence.\n• Reason: since, as, owing to, due to, because of + noun.\n• Example: for instance, such as, in particular, namely.\n• Concluding: in conclusion, to sum up, overall, all things considered.\n\nPunctuation: however / therefore need a semicolon or full stop before and a comma after: Costs have risen; however, profits have fallen.",
          "Сайн бичигч уншигчийг холбоос хэллэгээр удирдана.\n• Нэмэх: moreover, furthermore, in addition, besides.\n• Эсэргүүцэх: however, nevertheless, on the other hand, whereas, while, despite / in spite of + нэр үг эсвэл -ing, although + өгүүлбэр.\n• Үр дүн: therefore, as a result, consequently, thus, hence.\n• Шалтгаан: since, as, owing to, due to, because of + нэр үг.\n• Жишээ: for instance, such as, in particular, namely.\n• Дүгнэх: in conclusion, to sum up, overall, all things considered.\n\nЗүйн тэмдэг: however / therefore-ийн өмнө цэг таслал эсвэл цэг, араас нь таслал: Costs have risen; however, profits have fallen. (Зардал өссөн; гэвч ашиг буурсан.)",
        ),
      ),
      text(
        bi("Hedging: being careful and precise", "Hedging: болгоомжтой, нарийвчлалтай хэлэх"),
        bi(
          "In academic English, writers avoid being too absolute. This is called hedging.\n• Modal verbs: may, might, could, would: This could suggest that…\n• Verbs: seem, appear, tend to, suggest, indicate: The results seem to show that…\n• Adverbs: probably, perhaps, possibly, arguably, generally, mostly, to some extent, in most cases.\n• Phrases: It could be argued that…, It is likely that…, There is some evidence that…, Research suggests that…\n\nCompare: Social media destroys young people's concentration. → Social media may reduce young people's ability to concentrate, at least to some extent. The second is safer and more convincing.",
          "Эрдэм шинжилгээний англиар зохиогчид хэт туйлширсан үг хэлэхээс зайлсхийдэг. Үүнийг hedging гэнэ.\n• Модаль үйл үг: may, might, could, would: This could suggest that… (Энэ нь …гэдгийг илтгэж болох юм.)\n• Үйл үг: seem, appear, tend to, suggest, indicate: The results seem to show that…\n• Дайвар үг: probably, perhaps, possibly, arguably, generally, mostly, to some extent, in most cases.\n• Хэллэг: It could be argued that…, It is likely that…, There is some evidence that…, Research suggests that…\n\nХарьцуул: Social media destroys young people's concentration. (Нийгмийн сүлжээ залуусын төвлөрлийг сүйтгэдэг.) → Social media may reduce young people's ability to concentrate, at least to some extent. Хоёр дахь нь илүү болгоомжтой, үнэмшилтэй.",
        ),
      ),
    ],
    vocabulary: [
      w("moreover", "мороувэр", "also, and more importantly", "түүнээс гадна"),
      w("nevertheless", "нэвэрсэлэс", "despite that", "гэсэн хэдий ч"),
      w("consequently", "консикуэнтли", "as a result", "үүний үр дүнд"),
      w("arguably", "агьюэбли", "it can be argued that", "маргаж болохоор"),
      w("tend to", "тэнд ту", "to usually do or be something", "…х хандлагатай"),
      w("to some extent", "ту сам икстэнт", "partly", "тодорхой хэмжээгээр"),
      w("indicate", "индикэйт", "to show or suggest", "илтгэх"),
      w("namely", "нэймли", "that is to say", "тухайлбал"),
    ],
    examples: [
      ex("Prices rose sharply; consequently, many families cut spending.", "прайсиз роузд шапли; консикуэнтли, мэни фэмилиз кат спэндинг", "Үнэ огцом өссөн; үүний үр дүнд олон өрх зардлаа танасан."),
      ex("Despite working long hours, he earned very little.", "диспайт уёркинг лонг аурз, хи ёрнд вэри литл", "Удаан цагаар ажилласан хэдий ч тэр маш бага олсон."),
      ex("The results seem to indicate a link between sleep and memory.", "зэ ризалтс сийм ту индикэйт э линк битуин слийп энд мэмэри", "Үр дүн нойр ба ой тогтоолтын хоорондын холбоог илтгэж байх шиг."),
      ex("It could be argued that remote work is more productive.", "ит күд би агьюд зэт римоут уёрк из мор прэдактив", "Зайнаас ажиллах нь илүү бүтээмжтэй гэж маргаж болно."),
    ],
    quiz: quiz([
      q("q1", bi("The weather was awful; ___, we enjoyed the trip.", "The weather was awful; ___, we enjoyed the trip."), [bi("therefore", "therefore"), bi("nevertheless", "nevertheless"), bi("moreover", "moreover")], 1),
      q("q2", bi("___ the heavy rain, the match went ahead.", "___ the heavy rain, the match went ahead."), [bi("Although", "Although"), bi("Despite", "Despite"), bi("However", "However")], 1, bi("Despite + noun; although + clause.", "Despite + нэр үг; although + өгүүлбэр.")),
      q("q3", bi("Which sentence is hedged?", "Аль өгүүлбэр зөөлрүүлсэн вэ?"), [bi("Exams are useless.", "Exams are useless."), bi("Exams may not always reflect ability.", "Exams may not always reflect ability."), bi("Exams will end soon.", "Exams will end soon.")], 1),
      q("q4", bi("Choose the best linker: Costs rose. ___, profits fell.", "Хамгийн тохирох холбоосыг сонго: Costs rose. ___, profits fell."), [bi("Because", "Because"), bi("Moreover", "Moreover"), bi("Because of", "Because of")], 1),
    ]),
  },
);

const essayWriting = lesson(
  "b2x-essay-writing",
  bi("Writing a B2 essay", "B2 түвшний эсээ бичих"),
  bi("Plan, structure and write a 200–250 word opinion or discussion essay.", "200–250 үгтэй санал бодлын эсвэл хэлэлцүүлгийн эсээг төлөвлөж, бүтээж, бичих."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("Structure of an opinion essay", "Саналын эсээний бүтэц"),
        bi(
          "1) Introduction: introduce the topic in your own words and give your opinion. Do not copy the question. Example: In recent years, many people have argued that governments should do more to tackle climate change. I strongly agree with this view.\n2) Body paragraph 1: main argument + explanation + example.\n3) Body paragraph 2: second argument + explanation + example.\n4) Counter-argument paragraph (optional): It could be argued that… However…\n5) Conclusion: sum up and restate your opinion in different words: To sum up, …\n\nOne paragraph = one main idea. Start each paragraph with a topic sentence; use linking words between paragraphs.",
          "1) Оршил: сэдвийг өөрийн үгээр танилцуулж, саналаа өг. Асуултыг хуулж болохгүй. Жишээ: In recent years, many people have argued that governments should do more to tackle climate change. I strongly agree with this view. (Сүүлийн жилүүдэд олон хүн засгийн газар уур амьсгалын өөрчлөлттэй тэмцэхэд илүү ихийг хийх ёстой гэж маргаж байна. Би энэ үзэлтэй бүрэн санал нийлж байна.)\n2) 1-р үндсэн догол мөр: гол аргумент + тайлбар + жишээ.\n3) 2-р үндсэн догол мөр: хоёр дахь аргумент + тайлбар + жишээ.\n4) Эсрэг аргумент догол мөр (заавал биш): It could be argued that… However…\n5) Дүгнэлт: хураангуйлж, саналаа өөр үгээр давт: To sum up, …\n\nНэг догол мөр = нэг гол санаа. Догол мөр бүрийг сэдэвчилсэн өгүүлбэрээр эхэл; догол мөрүүдийн хооронд холбоос үг ашигла.",
        ),
      ),
      text(
        bi("Model and checklist", "Загвар ба шалгах хуудас"),
        bi(
          "Model paragraph: First and foremost, renewable energy offers a long-term solution. Although it requires heavy investment, it reduces dependence on imported fuel. For instance, Denmark now produces nearly half of its electricity from wind, which has lowered both emissions and energy bills. Consequently, countries that invest early are likely to benefit economically as well as environmentally.\n\nChecklist: ✔ Did I answer the question? ✔ One idea per paragraph? ✔ Variety of linkers and structures (a participle clause, a passive, a cleft)? ✔ Hedging where needed? ✔ Formal register (no contractions, no slang)? ✔ Proofread for tense, articles and spelling?\n\nWriting task: Some people think that the best way to reduce crime is to give harsher punishments. Others believe prevention is more effective. Discuss both views and give your opinion (about 220 words). Plan for five minutes before you write.",
          "Загвар догол мөр: First and foremost, renewable energy offers a long-term solution. Although it requires heavy investment, it reduces dependence on imported fuel. For instance, Denmark now produces nearly half of its electricity from wind, which has lowered both emissions and energy bills. Consequently, countries that invest early are likely to benefit economically as well as environmentally.\n(Эхнийх нь сэргээгдэх эрчим хүч урт хугацааны шийдэл өгдөг. Их хөрөнгө оруулалт шаарддаг ч импортын түлшний хараат байдлыг бууруулдаг. Жишээлбэл Дани улс цахилгааныхаа бараг тал хувийг салхиар үйлдвэрлэж, ялгарал, эрчим хүчний төлбөр хоёуланг нь бууруулсан. Тиймээс эрт хөрөнгө оруулсан улсууд эдийн засаг, байгаль орчны хувьд хоёуланд нь ашиг хүртэх магадлалтай.)\n\nШалгах хуудас: ✔ Асуултад хариулсан уу? ✔ Догол мөр бүр нэг санаатай юу? ✔ Янз бүрийн холбоос, бүтэц (үйлт нэр, идэвхгүй хэв, cleft) байна уу? ✔ Хэрэгтэй газарт hedging байна уу? ✔ Албан хэв маяг (товчлол, ярианы үггүй)? ✔ Цаг, артикл, зөв бичгийн дүрмийг шалгасан уу?\n\nБичих даалгавар: Зарим хүн гэмт хэргийг бууруулах хамгийн сайн арга бол хатуу шийтгэл гэж үздэг. Бусад нь урьдчилан сэргийлэх нь илүү үр дүнтэй гэж үздэг. Хоёр үзлийг хэлэлцэж, өөрийн санал бодлоо өг (ойролцоогоор 220 үг). Бичихээсээ өмнө таван минут төлөвлө.",
        ),
      ),
    ],
    vocabulary: [
      w("introduction", "интродакшн", "the opening part of an essay", "оршил"),
      w("conclusion", "кэнклужн", "the closing part of an essay", "дүгнэлт"),
      w("argument", "аргьюмэнт", "a reason given to support an opinion", "аргумент, үндэслэл"),
      w("counter-argument", "каунтэр-аргьюмэнт", "an opposing point of view", "эсрэг аргумент"),
      w("topic sentence", "топик сэнтэнс", "the sentence that states a paragraph's main idea", "сэдэвчилсэн өгүүлбэр"),
      w("first and foremost", "фёрст энд форъмоуст", "most importantly", "юуны өмнө"),
      w("investment", "инвэстмэнт", "money put into something to gain later", "хөрөнгө оруулалт"),
      w("register", "рэжистэр", "the level of formality of language", "хэлний албан байдлын түвшин"),
    ],
    examples: [
      ex("In my view, prevention is more effective than punishment.", "ин май вью, привэншн из мор иффэктив зэн паниш мэнт", "Миний бодлоор урьдчилан сэргийлэх нь шийтгэлээс илүү үр дүнтэй."),
      ex("It could be argued that harsher sentences deter crime.", "ит күд би агьюд зэт хаашэр сэнтэнсиз дитёр крайм", "Хатуу ял гэмт хэргээс сэргийлдэг гэж маргаж болно."),
      ex("First and foremost, education reduces the risk of reoffending.", "фёрст энд форъмоуст, эдьюкэйшн ридьюсиз зэ риск ов риофэндинг", "Юуны өмнө боловсрол дахин гэмт хэрэг үйлдэх эрсдэлийг бууруулдаг."),
      ex("To sum up, a balanced approach seems the most sensible.", "ту сам ап, э бэлэнст эпроуч сиймз зэ моуст сэнсибл", "Дүгнэж хэлэхэд тэнцвэртэй хандлага хамгийн ухаалаг юм шиг байна."),
    ],
    quiz: quiz([
      q("q1", bi("What should the introduction do?", "Оршил юу хийх ёстой вэ?"), [bi("List all your examples", "Бүх жишээгээ жагсаах"), bi("Introduce the topic and state your opinion", "Сэдвийг танилцуулж, саналаа хэлэх"), bi("Repeat the conclusion", "Дүгнэлтийг давтах")], 1),
      q("q2", bi("A topic sentence…", "Сэдэвчилсэн өгүүлбэр…"), [bi("ends an essay", "эсээг төгсгөнө"), bi("states the main idea of a paragraph", "догол мөрийн гол санааг хэлнэ"), bi("lists vocabulary", "үгсийг жагсаана")], 1),
      q("q3", bi("Which is more suitable for a formal essay?", "Албан эсээнд аль нь тохиромжтой вэ?"), [bi("Kids these days are crazy about phones.", "Kids these days are crazy about phones."), bi("Young people tend to spend a great deal of time on their phones.", "Young people tend to spend a great deal of time on their phones."), bi("Phones are cool, aren't they?", "Phones are cool, aren't they?")], 1),
      q("q4", bi("The best way to finish an essay is…", "Эсээг төгсгөх хамгийн сайн арга бол…"), [bi("introduce a new argument", "шинэ аргумент оруулах"), bi("sum up and restate your opinion in new words", "хураангуйлж, саналаа шинэ үгээр давтах"), bi("copy the first paragraph", "эхний догол мөрийг хуулах")], 1),
    ]),
  },
);

const b2Assessment = lesson(
  "b2-assessment",
  bi("B2 assessment", "B2 түвшний эцсийн шалгалт"),
  bi("Ten questions covering the grammar and vocabulary of the whole B2 level.", "B2 түвшний бүх хэлзүй, үгсийн сангийн арван асуулт."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("How the assessment works", "Шалгалт хэрхэн явагдах вэ"),
        bi(
          "This final quiz has ten questions on narrative tenses, future forms, conditionals, wishes, modal perfects, the passive, reporting verbs, participle clauses, emphasis and linking. Read each question carefully; some options look correct but break a rule from the lessons. You need 70% to pass.\n\nIf you score lower, go back to the review lessons in this module and try again. Good luck!",
          "Энэ эцсийн шалгалт өгүүлэх цаг, ирээдүйн хэлбэр, болзолт өгүүлбэр, хүсэл, модаль төгс, идэвхгүй хэв, дамжуулах үйл үг, үйлт нэрийн хэсэг, онцлол, холбоос үгсийн талаар арван асуулттай. Асуулт бүрийг анхааралтай унш; зарим хариулт зөв мэт боловч хичээлийн дүрмийг зөрчсөн байдаг. Тэнцэхэд 70% хэрэгтэй.\n\nХэрэв доогуур оноо авбал энэ модулийн давтлага хичээлүүд рүү буцаж, дахин оролд. Амжилт хүсье!",
        ),
      ),
      note(bi("Tip: for each question, first decide what grammar point it tests, then eliminate two options.", "Зөвлөмж: асуулт бүрт эхлээд ямар дүрэм шалгаж буйг тодорхойлж, дараа нь хоёр хариултыг хас.")),
    ],
    vocabulary: [
      w("assessment", "эсэсмэнт", "a test or evaluation", "үнэлгээ, шалгалт"),
      w("eliminate", "илиминэйт", "to remove wrong options", "хасах"),
      w("accuracy", "экьюрэси", "being correct", "зөв байдал"),
      w("pass mark", "пас маак", "the score needed to pass", "тэнцэх оноо"),
      w("revise", "ривайз", "to study again before a test", "давтах"),
      w("improve", "импрүв", "to get better", "сайжрах"),
      w("review", "ривью", "to look at again", "дахин хянах"),
    ],
    examples: [
      ex("Read all the options before you choose.", "рийд ол зи опшнз бифор ю чуз", "Сонгохоосоо өмнө бүх хариултыг уншаарай."),
      ex("I need to revise the conditionals again.", "ай нийд ту ривайз зэ кэндишнэлз эгэн", "Би болзолт өгүүлбэрийг дахин давтах хэрэгтэй."),
      ex("She improved her score by working on her grammar.", "ши импрувд хёр скор бай уёркинг он хёр грэмэр", "Тэр хэлзүйгээ сайжруулж оноогоо нэмсэн."),
      ex("The pass mark is seventy percent.", "зэ пас маак из сэвэнти пэрсэнт", "Тэнцэх оноо жаран хувь юм."),
    ],
    quiz: quiz(
      [
        q("q1", bi("When we arrived at the station, the train ___.", "When we arrived at the station, the train ___."), [bi("already left", "already left"), bi("had already left", "had already left"), bi("was already leaving", "was already leaving")], 1),
        q("q2", bi("This time next week I ___ on a beach.", "This time next week I ___ on a beach."), [bi("will lie", "will lie"), bi("will be lying", "will be lying"), bi("will have lain", "will have lain")], 1),
        q("q3", bi("If she ___ the message, she would have replied.", "If she ___ the message, she would have replied."), [bi("had seen", "had seen"), bi("saw", "saw"), bi("would see", "would see")], 0),
        q("q4", bi("I wish I ___ so much last night. My head hurts.", "I wish I ___ so much last night. My head hurts."), [bi("didn't drink", "didn't drink"), bi("hadn't drunk", "hadn't drunk"), bi("wouldn't drink", "wouldn't drink")], 1),
        q("q5", bi("He isn't answering. He ___ asleep.", "He isn't answering. He ___ asleep."), [bi("must be", "must be"), bi("must have", "must have"), bi("should be", "should be")], 0),
        q("q6", bi("I ___ my hair cut tomorrow.", "I ___ my hair cut tomorrow."), [bi("am having", "am having"), bi("have", "have"), bi("am cutting", "am cutting")], 0),
        q("q7", bi("The painting is believed ___ in 1850.", "The painting is believed ___ in 1850."), [bi("to paint", "to paint"), bi("to have been painted", "to have been painted"), bi("painting", "painting")], 1),
        q("q8", bi("She accused him ___ her secret.", "She accused him ___ her secret."), [bi("for telling", "for telling"), bi("of telling", "of telling"), bi("to tell", "to tell")], 1),
        q("q9", bi("___ the exam, he went out to celebrate.", "___ the exam, he went out to celebrate."), [bi("Having finished", "Having finished"), bi("Finished to", "Finished to"), bi("Being finish", "Being finish")], 0),
        q("q10", bi("Not only ___ the job, but she also got a promotion.", "Not only ___ the job, but she also got a promotion."), [bi("she got", "she got"), bi("did she get", "did she get"), bi("she did get", "she did get")], 1),
      ],
      70,
    ),
  },
);

export const englishB2Part2: Module[] = [
  mod(
    6,
    "crime-and-justice",
    bi("Crime and justice", "Гэмт хэрэг ба шүүх"),
    bi("Crime, law and the courts; advanced passive forms: have something done, it is said that…, he is believed to…", "Гэмт хэрэг, хууль, шүүх; идэвхгүй хэвийн ахисан хэлбэрүүд: have something done, it is said that…, he is believed to…"),
    [crimeVocab, haveSomethingDone, itIsSaid, advancedPassive, courtReading],
  ),
  mod(
    7,
    "health-and-mind",
    bi("Health and mind", "Эрүүл мэнд ба сэтгэл"),
    bi("Psychology and wellbeing; reporting verbs and their patterns.", "Сэтгэл зүй, сайн сайхан байдал; дамжуулах үйл үгс ба тэдгээрийн бүтэц."),
    [wellbeingVocab, reportingPatterns, accuseBlame, suggestWarn, therapyDialogue],
  ),
  mod(
    8,
    "global-issues",
    bi("Global issues", "Дэлхийн асуудлууд"),
    bi("Climate, migration and inequality; participle clauses and reduced relative clauses.", "Уур амьсгал, цагаачлал, ялгаатай байдал; үйлт нэрийн өгүүлбэр ба товчилсон дагалдах өгүүлбэр."),
    [globalVocab, participlePresent, participlePast, reducedRelative, globalReading],
  ),
  mod(
    9,
    "arts-and-entertainment",
    bi("Arts and entertainment", "Урлаг ба зугаа цэнгэл"),
    bi("Films, books and reviews; emphasis with cleft sentences and inversion.", "Кино, ном, шүүмж; cleft өгүүлбэр ба inversion-оор онцлох."),
    [artsVocab, cleftSentences, inversion, emphasisPractice, bookDialogue],
  ),
  mod(
    10,
    "b2-review-and-assessment",
    bi("B2 review and assessment", "B2 давтлага ба эцсийн шалгалт"),
    bi("Revise the whole B2 level, learn discourse markers and hedging, write an essay and take the final assessment.", "B2 түвшнийг бүхэлд нь давтаж, холбоос үг ба hedging сурч, эсээ бичиж, эцсийн шалгалт өгөх."),
    [reviewOne, reviewTwo, discourseMarkers, essayWriting, b2Assessment],
  ),
];
