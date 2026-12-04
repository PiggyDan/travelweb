import type { Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";
import { mod } from "./a2-common";

/* Spanish — A2, modules 2–5, for Mongolian speakers. DRAFT, unpublished until reviewed by a Spanish teacher. */

/* ───────────────────────── Module 2: Plans and the future ───────────────────────── */

const future = lesson(
  "ir-a-y-futuro",
  bi("The future: voy a… and hablaré", "Ирээдүй цаг: voy a… ба hablaré"),
  bi("Talk about tomorrow and next year with ir a + infinitive and the futuro simple.", "ir a + үйл үгийн үндсэн хэлбэр, futuro simple-ээр маргааш, ирэх жилийн тухай ярих."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("ir a + infinitive: the everyday future", "ir a + үндсэн хэлбэр: өдөр тутмын ирээдүй"),
        bi(
          "The easiest way to talk about the future is ir (to go) in the present + a + infinitive:\n\nvoy a, vas a, va a, vamos a, vais a, van a + infinitive.\n\nVoy a estudiar = I am going to study. Mañana vamos a visitar a mis abuelos = Tomorrow we are going to visit my grandparents. Use it for plans and for things you can already see coming: Va a llover (It's going to rain).",
          "Ирээдүйн тухай ярих хамгийн хялбар арга бол ir (явах) үйл үгийн одоо цаг + a + үйл үгийн үндсэн хэлбэр:\n\nvoy a, vas a, va a, vamos a, vais a, van a + үндсэн хэлбэр.\n\nVoy a estudiar = Би хичээл хийх гэж байна (хийнэ). Mañana vamos a visitar a mis abuelos = Маргааш бид өвөө эмээ дээрээ очно. Төлөвлөгөө болон удахгүй болох нь илт зүйлд хэрэглэнэ: Va a llover (Бороо орох нь ээ).",
        ),
      ),
      text(
        bi("The futuro simple", "Futuro simple (энгийн ирээдүй цаг)"),
        bi(
          "The futuro simple adds endings to the whole infinitive, the same for -ar, -er and -ir:\n\nhablaré, hablarás, hablará, hablaremos, hablaréis, hablarán.\n\nA few verbs change the stem: tener → tendré, hacer → haré, poder → podré, salir → saldré, venir → vendré, decir → diré, haber → habrá.\n\nIt sounds a little more formal or distant: El año que viene viviré en Barcelona (Next year I will live in Barcelona). Mañana hará sol (Tomorrow it will be sunny).",
          "Futuro simple нь үйл үгийн бүтэн үндсэн хэлбэр дээр нөхцөл залгадаг, -ar, -er, -ir бүгдэд ижил:\n\nhablaré, hablarás, hablará, hablaremos, hablaréis, hablarán.\n\nЦөөн үйл үгийн үндэс өөрчлөгдөнө: tener → tendré, hacer → haré, poder → podré, salir → saldré, venir → vendré, decir → diré, haber → habrá.\n\nЭнэ хэлбэр арай албан ёсны, холын сонсогддог: El año que viene viviré en Barcelona (Ирэх жил би Барселонад амьдарна). Mañana hará sol (Маргааш нартай байна).",
        ),
      ),
      note(bi("Time words for the future: mañana (tomorrow), pasado mañana (the day after tomorrow), la semana que viene / la próxima semana (next week), el año que viene (next year), dentro de dos días (in two days).", "Ирээдүйн цагийн үгс: mañana (маргааш), pasado mañana (нөгөөдөр), la semana que viene / la próxima semana (ирэх долоо хоног), el año que viene (ирэх жил), dentro de dos días (хоёр өдрийн дараа).")),
    ],
    vocabulary: [
      w("voy a + infinitivo", "бой а …", "I'm going to…", "би …-х гэж байна / …-на"),
      w("mañana", "маньяна", "tomorrow", "маргааш"),
      w("pasado mañana", "пасадо маньяна", "the day after tomorrow", "нөгөөдөр"),
      w("la semana que viene", "ла сэмана кэ биэнэ", "next week", "ирэх долоо хоног"),
      w("el año que viene", "эль аньо кэ биэнэ", "next year", "ирэх жил"),
      w("dentro de dos días", "дэнтро дэ дос диас", "in two days", "хоёр өдрийн дараа"),
      w("tendré", "тэндрэ", "I will have", "надад … байх болно"),
      w("haré", "арэ", "I will do, make", "би хийнэ"),
      w("llover", "йобэр", "to rain", "бороо орох"),
    ],
    examples: [
      ex("Mañana voy a trabajar en casa.", "маньяна бой а трабахар эн каса", "Маргааш би гэрээсээ ажиллана."),
      ex("¿Qué vas a hacer el fin de semana?", "кэ бас а асэр эль фин дэ сэмана?", "Чи амралтын өдрөөр юу хийх гэж байна?"),
      ex("Mira las nubes: va a llover.", "мира лас нубэс: ба а йобэр", "Үүлийг хар: бороо орох нь."),
      ex("El año que viene estudiaré en México.", "эль аньо кэ биэнэ эстудиарэ эн мэхико", "Ирэх жил би Мексикт сурна."),
      ex("Dentro de dos días tendré vacaciones.", "дэнтро дэ дос диас тэндрэ бакасионэс", "Хоёр өдрийн дараа би амарна (амралттай болно)."),
    ],
    quiz: quiz([
      q("q1", bi("Nosotros ___ a cenar fuera.", "Nosotros ___ a cenar fuera."), [bi("vamos", "vamos"), bi("vais", "vais"), bi("van", "van")], 0),
      q("q2", bi("Futuro simple of tener (yo):", "tener-ийн futuro simple (yo):"), [bi("teneré", "teneré"), bi("tendré", "tendré"), bi("tenré", "tenré")], 1),
      q("q3", bi("“la semana que viene” means…", "“la semana que viene” гэдэг нь…"), [bi("last week", "өнгөрсөн долоо хоног"), bi("this week", "энэ долоо хоног"), bi("next week", "ирэх долоо хоног")], 2),
      q("q4", bi("“Va a llover” means…", "“Va a llover” гэдэг нь…"), [bi("It rained", "Бороо орсон"), bi("It's going to rain", "Бороо орох нь"), bi("It's raining", "Бороо орж байна")], 1),
    ]),
  },
);

const wouldLike = lesson(
  "quiero-me-gustaria",
  bi("Quiero… / Me gustaría…", "Quiero… / Me gustaría…: хүслээ хэлэх"),
  bi("Say politely what you want.", "Хүслээ эелдгээр хэлэх."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Three levels of politeness", "Эелдгийн гурван түвшин"),
        bi(
          "quiero + noun / infinitive = I want. Direct, normal with friends: Quiero un café. Quiero viajar.\n\nquería… (literally “I wanted”) is softer and very common in shops: Quería un kilo de tomates, por favor.\n\nme gustaría + infinitive = I would like to. Polite and good for wishes and dreams: Me gustaría visitar Perú. ¿Te gustaría venir? (Would you like to come?)",
          "quiero + нэр үг / үндсэн хэлбэр = би … хүсч байна. Шууд, найз нөхөдтэй ярихад хэвийн: Quiero un café. Quiero viajar.\n\nquería… (шууд утга нь “би хүсч байсан”) илүү зөөлөн, дэлгүүрт их хэрэглэнэ: Quería un kilo de tomates, por favor (Нэг кг улаан лооль авъя).\n\nme gustaría + үндсэн хэлбэр = …-маар байна. Эелдэг, хүсэл мөрөөдөлд тохиромжтой: Me gustaría visitar Perú (Перүд очмоор байна). ¿Te gustaría venir? (Чи ирмээр байна уу?)",
        ),
      ),
      text(
        bi("Other useful forms", "Бусад хэрэгтэй хэлбэр"),
        bi(
          "querer is a stem-changing verb: quiero, quieres, quiere, queremos, queréis, quieren.\n\nme apetece + infinitive / noun = I feel like (very common in Spain): ¿Te apetece un helado? In Latin America people say more often: ¿Tienes ganas de…? / ¿Se te antoja…? (Mexico).\n\nIn a café you can also say: Para mí, un té, por favor. / ¿Me pone un café? (Spain) / ¿Me da un café? (Latin America).",
          "querer нь үндэс нь өөрчлөгддөг үйл үг: quiero, quieres, quiere, queremos, queréis, quieren.\n\nme apetece + үндсэн хэлбэр / нэр үг = …-маар санагдаж байна (Испанид их хэрэглэнэ): ¿Te apetece un helado? (Зайрмаг идмээр байна уу?) Латин Америкт: ¿Tienes ganas de…? / ¿Se te antoja…? (Мексик).\n\nКафед бас ингэж хэлж болно: Para mí, un té, por favor (Надад цай, гуйя). / ¿Me pone un café? (Испани) / ¿Me da un café? (Латин Америк).",
        ),
      ),
    ],
    vocabulary: [
      w("quiero", "киэро", "I want", "би хүсч байна"),
      w("quería", "кэриа", "I'd like (polite, in shops)", "… авъя (эелдэг)"),
      w("me gustaría", "мэ густариа", "I would like", "…-маар байна"),
      w("¿Te gustaría…?", "тэ густариа…?", "Would you like…?", "Чи …-маар байна уу?"),
      w("me apetece", "мэ апэтэсэ", "I feel like", "…-маар санагдаж байна"),
      w("tener ganas de", "тэнэр ганас дэ", "to feel like", "…-х хүсэл байх"),
      w("soñar con", "соньяр кон", "to dream of", "…-ыг мөрөөдөх"),
      w("por favor", "пор фабор", "please", "гуйя"),
    ],
    examples: [
      ex("Quería dos billetes para Sevilla.", "кэриа дос бийэтэс пара сэбийа", "Севилья руу хоёр тасалбар авъя."),
      ex("Me gustaría aprender a bailar salsa.", "мэ густариа апрэндэр а байлар сальса", "Би сальса бүжиглэж сурмаар байна."),
      ex("¿Te gustaría cenar con nosotros?", "тэ густариа сэнар кон носотрос?", "Чи бидэнтэй оройн хоол идмээр байна уу?"),
      ex("No me apetece salir hoy.", "но мэ апэтэсэ салир ой", "Өнөөдөр гадагшаа гармааргүй байна."),
    ],
    quiz: quiz([
      q("q1", bi("The most polite way to say a wish:", "Хүслээ хамгийн эелдгээр хэлэх нь:"), [bi("Quiero ir.", "Quiero ir."), bi("Voy.", "Voy."), bi("Me gustaría ir.", "Me gustaría ir.")], 2),
      q("q2", bi("ellos ___ (querer)", "ellos ___ (querer)"), [bi("quieren", "quieren"), bi("queren", "queren"), bi("quierieron", "quierieron")], 0),
      q("q3", bi("In a shop, “Quería un kilo de manzanas” means…", "Дэлгүүрт “Quería un kilo de manzanas” гэвэл…"), [bi("I wanted apples yesterday", "Өчигдөр алим хүссэн"), bi("I'd like a kilo of apples", "Нэг кг алим авъя"), bi("I don't want apples", "Алим хэрэггүй")], 1),
      q("q4", bi("“¿Te apetece un café?” means…", "“¿Te apetece un café?” гэдэг нь…"), [bi("Do you feel like a coffee?", "Кофе уумаар байна уу?"), bi("Did you buy coffee?", "Кофе авсан уу?"), bi("Is the coffee hot?", "Кофе халуун уу?")], 0),
    ]),
  },
);

const plans = lesson(
  "hacer-planes",
  bi("Making plans", "Төлөвлөгөө гаргах"),
  bi("Holidays, weekends and trips: pensar, querer, ir a.", "Амралт, амралтын өдөр, аялал: pensar, querer, ir a."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Talking about plans", "Төлөвлөгөөний тухай ярих"),
        bi(
          "pienso + infinitive = I'm thinking of / I plan to: Pienso ir a la playa en agosto.\ntengo pensado + infinitive = I have planned to.\nel plan es… = the plan is…\n\nAsk: ¿Qué planes tienes para el verano? (What are your plans for the summer?) ¿Adónde vas a ir de vacaciones? (Where are you going on holiday?)",
          "pienso + үндсэн хэлбэр = би …-хаар бодож байна / төлөвлөж байна: Pienso ir a la playa en agosto (Наймдугаар сард далайн эрэг явахаар бодож байна).\ntengo pensado + үндсэн хэлбэр = би …-хаар төлөвлөчихсөн.\nel plan es… = төлөвлөгөө нь…\n\nАсуух: ¿Qué planes tienes para el verano? (Зун ямар төлөвлөгөөтэй вэ?) ¿Adónde vas a ir de vacaciones? (Амралтаараа хаашаа явах вэ?)",
        ),
      ),
      text(
        bi("Holiday words", "Амралтын үгс"),
        bi(
          "ir de vacaciones = to go on holiday, hacer un viaje = to take a trip, ir a la playa / a la montaña = to go to the beach / the mountains, hacer la maleta = to pack, reservar un hotel = to book a hotel, alquilar un coche = to hire a car.\n\nIn Spain most people take holidays in August; Semana Santa (Easter week) and the puente (a long weekend) are also popular for short trips.",
          "ir de vacaciones = амралтаараа явах, hacer un viaje = аялал хийх, ir a la playa / a la montaña = далайн эрэг / уул руу явах, hacer la maleta = чемодангаа бэлдэх, reservar un hotel = зочид буудал захиалах, alquilar un coche = машин түрээслэх.\n\nИспанид ихэнх хүн наймдугаар сард амардаг; Semana Santa (Улаан өндөгний баярын долоо хоног) болон puente (урт амралтын өдрүүд) богино аялалд түгээмэл.",
        ),
      ),
      note(bi("pensar changes e → ie: pienso, piensas, piensa, pensamos, pensáis, piensan.", "pensar-ын e нь ie болно: pienso, piensas, piensa, pensamos, pensáis, piensan.")),
    ],
    vocabulary: [
      w("las vacaciones", "лас бакасионэс", "holidays", "амралт"),
      w("ir de vacaciones", "ир дэ бакасионэс", "to go on holiday", "амралтаараа явах"),
      w("hacer un viaje", "асэр ун биахэ", "to take a trip", "аялал хийх"),
      w("pienso + inf.", "пиэнсо …", "I'm thinking of…", "…-хаар бодож байна"),
      w("hacer la maleta", "асэр ла малэта", "to pack a suitcase", "чемодангаа бэлдэх"),
      w("reservar", "рэсэрбар", "to book", "захиалах"),
      w("alquilar un coche", "алькилар ун кочэ", "to hire a car", "машин түрээслэх"),
      w("la playa", "ла плайя", "the beach", "далайн эрэг"),
      w("la montaña", "ла монтанья", "the mountains", "уул"),
    ],
    examples: [
      ex("¿Qué planes tienes para el verano?", "кэ планэс тиэнэс пара эль бэрано?", "Зун ямар төлөвлөгөөтэй вэ?"),
      ex("Pienso ir a la montaña con mi familia.", "пиэнсо ир а ла монтанья кон ми фамилиа", "Гэр бүлтэйгээ уул руу явахаар бодож байна."),
      ex("Vamos a alquilar un coche en Mallorca.", "бамос а алькилар ун кочэ эн майорка", "Бид Майоркад машин түрээслэнэ."),
      ex("Esta noche voy a hacer la maleta.", "эста ночэ бой а асэр ла малэта", "Өнөө орой би чемодангаа бэлдэнэ."),
    ],
    quiz: quiz([
      q("q1", bi("yo ___ ir a Perú (pensar)", "yo ___ ir a Perú (pensar)"), [bi("penso", "penso"), bi("pienso", "pienso"), bi("piensa", "piensa")], 1),
      q("q2", bi("“hacer la maleta” means…", "“hacer la maleta” гэдэг нь…"), [bi("to pack a suitcase", "чемодангаа бэлдэх"), bi("to buy a bag", "цүнх авах"), bi("to lose luggage", "ачаагаа гээх")], 0),
      q("q3", bi("“¿Adónde vas a ir de vacaciones?” asks about…", "“¿Adónde vas a ir de vacaciones?” юуг асууж байна вэ?"), [bi("when you came back", "хэзээ буцаж ирснийг"), bi("how much it cost", "хэдэн төгрөг болсныг"), bi("where you will go on holiday", "амралтаараа хаашаа явахыг")], 2),
    ]),
  },
);

const canMay = lesson(
  "poder-tener-que-hay-que",
  bi("Poder, tener que, hay que", "Poder, tener que, hay que: чадах, болох, ёстой"),
  bi("Ability, permission and obligation.", "Чадвар, зөвшөөрөл, үүрэг."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("poder: can, may", "poder: чадах, болох"),
        bi(
          "poder (o → ue): puedo, puedes, puede, podemos, podéis, pueden + infinitive.\n\nAbility: No puedo venir mañana (I can't come tomorrow).\nPermission: ¿Puedo abrir la ventana? (May I open the window?) ¿Se puede pagar con tarjeta? (Can one pay by card?)\nRequest: ¿Puedes ayudarme? / ¿Podría ayudarme? (polite, usted)\n\nFor learned skills Spanish often uses saber: Sé nadar = I can (know how to) swim.",
          "poder (o → ue): puedo, puedes, puede, podemos, podéis, pueden + үндсэн хэлбэр.\n\nЧадвар/боломж: No puedo venir mañana (Маргааш ирж чадахгүй).\nЗөвшөөрөл: ¿Puedo abrir la ventana? (Цонх нээж болох уу?) ¿Se puede pagar con tarjeta? (Картаар төлж болох уу?)\nГуйлт: ¿Puedes ayudarme? / ¿Podría ayudarme? (эелдэг, usted)\n\nСурч эзэмшсэн чадварт ихэвчлэн saber хэрэглэнэ: Sé nadar = Би сэлж чадна (мэднэ).",
        ),
      ),
      text(
        bi("tener que and hay que: must", "tener que, hay que: ёстой"),
        bi(
          "tener que + infinitive = to have to (a person's obligation): Tengo que trabajar el sábado. Tienes que descansar.\n\nhay que + infinitive = one has to (general rule, nobody in particular): Hay que llevar pasaporte. En el museo hay que hablar bajo.\n\nNegative: no tienes que = you don't have to; no se puede = it's not allowed.",
          "tener que + үндсэн хэлбэр = …-х ёстой (тухайн хүний үүрэг): Tengo que trabajar el sábado (Бямба гарагт ажиллах ёстой). Tienes que descansar (Чи амрах хэрэгтэй).\n\nhay que + үндсэн хэлбэр = …-х хэрэгтэй (ерөнхий дүрэм, хэн нэгэнд хамаагүй): Hay que llevar pasaporte (Паспорт авч явах хэрэгтэй). En el museo hay que hablar bajo (Музейд нам дуугаар ярих ёстой).\n\nҮгүйсгэл: no tienes que = чи …-х албагүй; no se puede = болохгүй, хориотой.",
        ),
      ),
    ],
    vocabulary: [
      w("puedo", "пуэдо", "I can", "би чадна / болно"),
      w("¿Se puede…?", "сэ пуэдэ…?", "Is it allowed / possible to…?", "…-ж болох уу?"),
      w("¿Podría…?", "подриа…?", "Could you…? (polite)", "Та …-ж болох уу?"),
      w("sé nadar", "сэ надар", "I can swim", "би сэлж чадна"),
      w("tengo que", "тэнго кэ", "I have to", "би …-х ёстой"),
      w("hay que", "ай кэ", "one has to", "…-х хэрэгтэй"),
      w("no se puede", "но сэ пуэдэ", "it's not allowed", "болохгүй"),
      w("ayudar", "айюдар", "to help", "туслах"),
      w("descansar", "дэскансар", "to rest", "амрах"),
    ],
    examples: [
      ex("¿Puedo sentarme aquí?", "пуэдо сэнтармэ аки?", "Энд сууж болох уу?"),
      ex("Lo siento, no puedo ir a la fiesta.", "ло сиэнто, но пуэдо ир а ла фиэста", "Уучлаарай, би үдэшлэгт очиж чадахгүй."),
      ex("Mañana tengo que levantarme a las seis.", "маньяна тэнго кэ лэбантармэ а лас сэйс", "Маргааш би зургаан цагт босох ёстой."),
      ex("Aquí no se puede fumar.", "аки но сэ пуэдэ фумар", "Энд тамхи татаж болохгүй."),
      ex("Hay que comprar las entradas antes.", "ай кэ компрар лас энтрадас антэс", "Тасалбарыг урьдчилан авах хэрэгтэй."),
    ],
    quiz: quiz([
      q("q1", bi("nosotros ___ (poder)", "nosotros ___ (poder)"), [bi("puedemos", "puedemos"), bi("pueden", "pueden"), bi("podemos", "podemos")], 2),
      q("q2", bi("A general rule: “___ llevar casco.”", "Ерөнхий дүрэм: “___ llevar casco.”"), [bi("Hay que", "Hay que"), bi("Tengo", "Tengo"), bi("Puedo que", "Puedo que")], 0),
      q("q3", bi("“I can swim” (a skill) is best said…", "“Би сэлж чадна” (эзэмшсэн чадвар)-ыг хэрхэн хэлэх вэ?"), [bi("Puedo nadar", "Puedo nadar"), bi("Sé nadar", "Sé nadar"), bi("Tengo nadar", "Tengo nadar")], 1),
      q("q4", bi("“No tienes que venir” means…", "“No tienes que venir” гэдэг нь…"), [bi("You can't come", "Чи ирж болохгүй"), bi("You must come", "Чи заавал ир"), bi("You don't have to come", "Чи ирэх албагүй")], 2),
    ]),
  },
);

const meetFriend = lesson(
  "conversacion-quedar-con-un-amigo",
  bi("Conversation: meeting a friend", "Яриа: найзтайгаа уулзах"),
  bi("Invite, agree a time, accept or decline.", "Урих, цаг тохирох, зөвшөөрөх, татгалзах."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Carlos: Hola, Saraa. ¿Qué vas a hacer el viernes por la tarde?\nSaraa: Todavía no sé. ¿Por qué?\nCarlos: Voy a ir al cine con Marta. ¿Te gustaría venir?\nSaraa: ¡Sí, me encantaría! Pero el viernes tengo que trabajar hasta las siete.\nCarlos: No pasa nada. La película empieza a las ocho y media.\nSaraa: Perfecto. ¿Dónde quedamos?\nCarlos: ¿Quedamos a las ocho delante del cine?\nSaraa: Vale, de acuerdo. ¡Hasta el viernes!",
          "Carlos: Hola, Saraa. ¿Qué vas a hacer el viernes por la tarde? (Баасан гарагийн үдээс хойш юу хийх вэ?)\nSaraa: Todavía no sé. ¿Por qué? (Одоогоор мэдэхгүй. Яагаад?)\nCarlos: Voy a ir al cine con Marta. ¿Te gustaría venir? (Мартатай кино үзэх гэж байна. Чи ирмээр байна уу?)\nSaraa: ¡Sí, me encantaría! Pero el viernes tengo que trabajar hasta las siete. (Тийм, их баярлана! Гэхдээ баасан гарагт долоон цаг хүртэл ажиллах ёстой.)\nCarlos: No pasa nada. La película empieza a las ocho y media. (Зүгээр. Кино найман хагаст эхэлнэ.)\nSaraa: Perfecto. ¿Dónde quedamos? (Сайн байна. Хаана уулзах вэ?)\nCarlos: ¿Quedamos a las ocho delante del cine? (Найман цагт кино театрын урд уулзах уу?)\nSaraa: Vale, de acuerdo. ¡Hasta el viernes! (За, тохирлоо. Баасан гарагт уулзъя!)",
        ),
      ),
      note(bi("To decline politely: Lo siento, no puedo. ¿Qué tal otro día? (Sorry, I can't. How about another day?) “Vale” = OK is typical of Spain; in Latin America you will hear “Está bien”, “Dale” (Argentina) or “Órale” (Mexico).", "Эелдгээр татгалзах: Lo siento, no puedo. ¿Qué tal otro día? (Уучлаарай, болохгүй нь. Өөр өдөр яах вэ?) “Vale” = за гэдэг нь Испанид түгээмэл; Латин Америкт “Está bien”, “Dale” (Аргентин), “Órale” (Мексик) гэж хэлнэ.")),
    ],
    vocabulary: [
      w("quedar", "кэдар", "to meet up, arrange to meet", "уулзахаар тохирох"),
      w("¿Dónde quedamos?", "дондэ кэдамос?", "Where shall we meet?", "Хаана уулзах вэ?"),
      w("me encantaría", "мэ энкантариа", "I'd love to", "их баярлана, дуртай"),
      w("no pasa nada", "но паса нада", "no problem", "зүгээр, асуудалгүй"),
      w("vale / de acuerdo", "балэ / дэ акуэрдо", "OK / agreed", "за / тохирлоо"),
      w("todavía no", "тодабиа но", "not yet", "одоохондоо үгүй"),
      w("delante de", "дэлантэ дэ", "in front of", "…-ын урд"),
      w("¿Qué tal otro día?", "кэ таль отро диа?", "How about another day?", "Өөр өдөр яах вэ?"),
    ],
    examples: [
      ex("¿Te gustaría venir al cine?", "тэ густариа бэнир аль синэ?", "Кино үзэхээр ирмээр байна уу?"),
      ex("¿Quedamos a las ocho?", "кэдамос а лас очо?", "Найман цагт уулзах уу?"),
      ex("Lo siento, el viernes no puedo.", "ло сиэнто, эль биэрнэс но пуэдо", "Уучлаарай, баасан гарагт болохгүй."),
    ],
    quiz: quiz([
      q("q1", bi("Why can't Saraa come early?", "Сараа яагаад эрт ирж чадахгүй вэ?"), [bi("She has to work until seven", "Долоон цаг хүртэл ажиллах ёстой"), bi("She is ill", "Өвчтэй"), bi("She has no money", "Мөнгөгүй")], 0),
      q("q2", bi("Where do they meet?", "Тэд хаана уулзах вэ?"), [bi("At Marta's house", "Мартагийн гэрт"), bi("In front of the cinema", "Кино театрын урд"), bi("At a café", "Кафед")], 1),
      q("q3", bi("“¿Dónde quedamos?” means…", "“¿Dónde quedamos?” гэдэг нь…"), [bi("Where are we?", "Бид хаана байна?"), bi("Where do you live?", "Чи хаана амьдардаг вэ?"), bi("Where shall we meet?", "Хаана уулзах вэ?")], 2),
    ]),
  },
);

/* ───────────────────────── Module 3: Shopping and comparing ───────────────────────── */

const clothes = lesson(
  "ropa-y-tallas",
  bi("Clothes and sizes", "Хувцас ба хэмжээ"),
  bi("Ask for a size and colour.", "Хэмжээ, өнгө асуух."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Clothes", "Хувцас"),
        bi(
          "la camisa (shirt), la camiseta (T-shirt), el jersey (jumper; LatAm: el suéter), los pantalones (trousers), los vaqueros (jeans; LatAm: los jeans), la falda (skirt), el vestido (dress), la chaqueta (jacket), el abrigo (coat), los zapatos (shoes), las zapatillas (trainers).\n\nllevar = to wear: Hoy llevo un vestido azul.",
          "la camisa (цамц), la camiseta (футболк), el jersey (ноосон цамц; Латин Америкт el suéter), los pantalones (өмд), los vaqueros (жинс; Латин Америкт los jeans), la falda (банзал), el vestido (даашинз), la chaqueta (хүрэм), el abrigo (пальто), los zapatos (гутал), las zapatillas (пүүз).\n\nllevar = өмсөх, өмссөн байх: Hoy llevo un vestido azul (Өнөөдөр би цэнхэр даашинз өмссөн).",
        ),
      ),
      text(
        bi("Sizes and colours", "Хэмжээ ба өнгө"),
        bi(
          "¿Qué talla tiene? = What size are you? (clothes: S, M, L or 38, 40…). ¿Qué número calza? = What shoe size are you? Calzo un 39.\n\nColours agree with the noun: un jersey negro, una falda negra, unos zapatos negros. Some colours do not change for masculine/feminine: verde, azul, gris, marrón, naranja, rosa.\n\n¿Lo tiene en rojo? = Do you have it in red? ¿Tiene una talla más grande / más pequeña?",
          "¿Qué talla tiene? = Та ямар хэмжээтэй вэ? (хувцас: S, M, L эсвэл 38, 40…). ¿Qué número calza? = Хэдэн размерын гутал өмсдөг вэ? Calzo un 39 (Би 39 өмсдөг).\n\nӨнгө нэр үгтэйгээ зохицно: un jersey negro, una falda negra, unos zapatos negros. Зарим өнгө эр/эм хүйсээр өөрчлөгдөхгүй: verde, azul, gris, marrón, naranja, rosa.\n\n¿Lo tiene en rojo? = Улаан өнгөтэй нь байна уу? ¿Tiene una talla más grande / más pequeña? = Арай том / жижиг хэмжээ байна уу?",
        ),
      ),
    ],
    vocabulary: [
      w("la camisa", "ла камиса", "shirt", "цамц"),
      w("los pantalones", "лос панталонэс", "trousers", "өмд"),
      w("el vestido", "эль бэстидо", "dress", "даашинз"),
      w("la chaqueta", "ла чакэта", "jacket", "хүрэм"),
      w("los zapatos", "лос сапатос", "shoes", "гутал"),
      w("la talla", "ла тайя", "size (clothes)", "хувцасны хэмжээ"),
      w("el número", "эль нумэро", "shoe size", "гутлын размер"),
      w("llevar", "йэбар", "to wear", "өмсөх"),
      w("negro / blanco / rojo", "нэгро / бланко / рохо", "black / white / red", "хар / цагаан / улаан"),
    ],
    examples: [
      ex("¿Qué talla tiene?", "кэ тайя тиэнэ?", "Та ямар хэмжээтэй вэ?"),
      ex("Tengo la talla M.", "тэнго ла тайя эмэ", "Би M хэмжээтэй."),
      ex("¿Tiene esta camisa en blanco?", "тиэнэ эста камиса эн бланко?", "Энэ цамц цагаан өнгөтэй нь байна уу?"),
      ex("Calzo un cuarenta.", "кальсо ун куарэнта", "Би 40 размерын гутал өмсдөг."),
    ],
    quiz: quiz([
      q("q1", bi("una falda ___ (black)", "una falda ___ (хар)"), [bi("negro", "negro"), bi("negra", "negra"), bi("negras", "negras")], 1),
      q("q2", bi("“¿Qué número calza?” asks about…", "“¿Qué número calza?” юуг асууж байна?"), [bi("your shoe size", "гутлын размер"), bi("your phone number", "утасны дугаар"), bi("the price", "үнэ")], 0),
      q("q3", bi("Which colour does NOT change for feminine?", "Аль өнгө эм хүйст өөрчлөгддөггүй вэ?"), [bi("rojo", "rojo"), bi("blanco", "blanco"), bi("verde", "verde")], 2),
    ]),
  },
);

const comparing = lesson(
  "comparativos-superlativos",
  bi("Bigger, cheaper, better", "Том, хямд, сайн: харьцуулах"),
  bi("Comparatives and superlatives.", "Харьцуулах ба давуулах зэрэг."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Comparatives", "Харьцуулах зэрэг"),
        bi(
          "más + adjective + que = more … than: Este abrigo es más caro que ese (This coat is more expensive than that one).\nmenos + adjective + que = less … than: Madrid es menos grande que Ciudad de México.\ntan + adjective + como = as … as: La falda es tan bonita como el vestido.\n\nIrregular: bueno → mejor (better), malo → peor (worse), grande (age) → mayor (older), pequeño (age) → menor (younger). Mi hermano es mayor que yo.",
          "más + тэмдэг нэр + que = …-аас илүү …: Este abrigo es más caro que ese (Энэ пальто тэрнээс үнэтэй).\nmenos + тэмдэг нэр + que = …-аас бага …: Madrid es menos grande que Ciudad de México. (Мадрид Мехико хотоос жижиг).\ntan + тэмдэг нэр + como = …-тай адил …: La falda es tan bonita como el vestido (Банзал даашинзтай адил гоё).\n\nДүрмийн бус: bueno → mejor (илүү сайн), malo → peor (илүү муу), grande (нас) → mayor (ах, том), pequeño (нас) → menor (дүү, бага). Mi hermano es mayor que yo (Ах маань надаас том).",
        ),
      ),
      text(
        bi("Superlatives", "Давуулах зэрэг"),
        bi(
          "el / la / los / las + más + adjective (+ de) = the most…: Es la tienda más barata de la ciudad (It's the cheapest shop in the city). Es el mejor restaurante del barrio.\n\n-ísimo = very, extremely: caro → carísimo, barato → baratísimo, bueno → buenísimo. ¡Este jersey es carísimo!",
          "el / la / los / las + más + тэмдэг нэр (+ de) = хамгийн…: Es la tienda más barata de la ciudad (Энэ бол хотын хамгийн хямд дэлгүүр). Es el mejor restaurante del barrio (Энэ хорооллын хамгийн сайн ресторан).\n\n-ísimo = маш, туйлын: caro → carísimo, barato → baratísimo, bueno → buenísimo. ¡Este jersey es carísimo! (Энэ ноосон цамц аймаар үнэтэй юм!)",
        ),
      ),
      note(bi("Do not say “más bueno” or “más malo” for quality: use mejor / peor.", "Чанарын хувьд “más bueno”, “más malo” гэж хэлэхгүй: mejor / peor хэрэглэнэ.")),
    ],
    vocabulary: [
      w("más … que", "мас … кэ", "more … than", "…-аас илүү"),
      w("menos … que", "мэнос … кэ", "less … than", "…-аас бага"),
      w("tan … como", "тан … комо", "as … as", "…-тай адил"),
      w("mejor", "мэхор", "better / best", "илүү сайн / хамгийн сайн"),
      w("peor", "пэор", "worse / worst", "илүү муу / хамгийн муу"),
      w("caro", "каро", "expensive", "үнэтэй"),
      w("barato", "барато", "cheap", "хямд"),
      w("mayor / menor", "майор / мэнор", "older / younger", "ах эгч / дүү"),
      w("carísimo", "карисимо", "extremely expensive", "аймаар үнэтэй"),
    ],
    examples: [
      ex("Estos zapatos son más cómodos que esos.", "эстос сапатос сон мас комодос кэ эсос", "Энэ гутал тэрнээс илүү эвтэйхэн."),
      ex("La camiseta azul es tan barata como la roja.", "ла камисэта асуль эс тан барата комо ла роха", "Цэнхэр футболк улаантай адил хямд."),
      ex("Es la mejor tienda de la calle.", "эс ла мэхор тиэнда дэ ла каейе", "Энэ бол гудамжны хамгийн сайн дэлгүүр."),
      ex("Mi hermana es menor que yo.", "ми эрмана эс мэнор кэ йо", "Дүү охин маань надаас бага."),
    ],
    quiz: quiz([
      q("q1", bi("Este hotel es ___ que el otro (better).", "Este hotel es ___ que el otro (илүү сайн)."), [bi("más bueno", "más bueno"), bi("mejor", "mejor"), bi("tan bueno", "tan bueno")], 1),
      q("q2", bi("“as cheap as” is…", "“…-тай адил хямд” нь…"), [bi("tan barato como", "tan barato como"), bi("más barato que", "más barato que"), bi("tan barato que", "tan barato que")], 0),
      q("q3", bi("“Es la ciudad ___ grande de España.”", "“Es la ciudad ___ grande de España.”"), [bi("mucho", "mucho"), bi("tan", "tan"), bi("más", "más")], 2),
      q("q4", bi("“carísimo” means…", "“carísimo” гэдэг нь…"), [bi("quite cheap", "нэлээд хямд"), bi("very expensive", "маш үнэтэй"), bi("dear friend", "хайрт найз")], 1),
    ]),
  },
);

const atShop = lesson(
  "en-la-tienda",
  bi("At the shop: ¿Me lo puedo probar?", "Дэлгүүрт: ¿Me lo puedo probar?"),
  bi("Asking, trying on and returning; the pronouns lo, la, los, las.", "Асуух, өмсөж үзэх, буцаах; lo, la, los, las төлөөний үг."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Direct object pronouns", "Шууд тусагдахууны төлөөний үг"),
        bi(
          "To avoid repeating a thing, use lo (masculine), la (feminine), los, las (plural). They go before the conjugated verb:\n\n¿El jersey? Lo compro. (The jumper? I'll buy it.)\n¿La falda? No la quiero.\n¿Los zapatos? Los llevo.\n\nWith an infinitive you can also attach it at the end: Quiero probarlo = Lo quiero probar (I want to try it on).",
          "Нэг зүйлийг давтахгүйн тулд lo (эр хүйс), la (эм хүйс), los, las (олон тоо) хэрэглэнэ. Хувирсан үйл үгийн өмнө тавина:\n\n¿El jersey? Lo compro. (Ноосон цамц уу? Үүнийг авъя.)\n¿La falda? No la quiero. (Банзал уу? Хэрэггүй.)\n¿Los zapatos? Los llevo. (Гутал уу? Авч явъя.)\n\nҮндсэн хэлбэртэй бол араас нь залгаж болно: Quiero probarlo = Lo quiero probar (Өмсөж үзмээр байна).",
        ),
      ),
      text(
        bi("Useful sentences in a shop", "Дэлгүүрт хэрэгтэй өгүүлбэр"),
        bi(
          "¿Me lo puedo probar? = Can I try it on? ¿Dónde están los probadores? = Where are the fitting rooms?\nMe queda grande / pequeño / bien = It's too big / too small / it fits (lit. “it stays on me”).\nSolo estoy mirando, gracias = I'm just looking, thanks.\nQuería devolver esto = I'd like to return this. ¿Tiene el tique? = Do you have the receipt? Le devolvemos el dinero = We'll refund you.",
          "¿Me lo puedo probar? = Өмсөж үзэж болох уу? ¿Dónde están los probadores? = Хувцас өмсөж үзэх өрөө хаана байна?\nMe queda grande / pequeño / bien = Надад том / жижиг / яг таарч байна.\nSolo estoy mirando, gracias = Зүгээр үзэж байна, баярлалаа.\nQuería devolver esto = Үүнийг буцаамаар байна. ¿Tiene el tique? = Баримт байна уу? Le devolvemos el dinero = Бид мөнгийг тань буцааж өгнө.",
        ),
      ),
    ],
    vocabulary: [
      w("probarse", "пробарсэ", "to try on", "өмсөж үзэх"),
      w("el probador", "эль пробадор", "fitting room", "өмсөж үзэх өрөө"),
      w("me queda bien", "мэ кэда биэн", "it fits me", "надад таарч байна"),
      w("me queda grande", "мэ кэда грандэ", "it's too big for me", "надад том байна"),
      w("devolver", "дэбольбэр", "to return, give back", "буцаах"),
      w("el tique / el recibo", "эль тикэ / эль рэсибо", "receipt", "баримт"),
      w("cambiar", "камбиар", "to exchange", "солих"),
      w("solo estoy mirando", "соло эстой мирандо", "I'm just looking", "зүгээр үзэж байна"),
      w("lo / la", "ло / ла", "it, him / it, her", "үүнийг, түүнийг"),
    ],
    examples: [
      ex("Este vestido es precioso. ¿Me lo puedo probar?", "эстэ бэстидо эс прэсиосо. мэ ло пуэдо пробар?", "Энэ даашинз үнэхээр гоё юм. Өмсөж үзэж болох уу?"),
      ex("Los pantalones me quedan pequeños.", "лос панталонэс мэ кэдан пэкэньос", "Өмд надад жижиг байна."),
      ex("¿La chaqueta? Sí, la compro.", "ла чакэта? си, ла компро", "Хүрэм үү? Тийм, үүнийг авна."),
      ex("Quería cambiar estas zapatillas.", "кэриа камбиар эстас сапатийас", "Энэ пүүзийг солиулмаар байна."),
    ],
    quiz: quiz([
      q("q1", bi("¿La camisa? Sí, ___ quiero.", "¿La camisa? Sí, ___ quiero."), [bi("lo", "lo"), bi("los", "los"), bi("la", "la")], 2),
      q("q2", bi("“Me queda pequeño” means…", "“Me queda pequeño” гэдэг нь…"), [bi("It's too small for me", "Надад жижиг байна"), bi("I have little left", "Надад бага үлдсэн"), bi("I'm staying a little", "Би бага зэрэг үлдэнэ")], 0),
      q("q3", bi("To return an item you say…", "Бараа буцаахдаа…"), [bi("Quería probar esto.", "Quería probar esto."), bi("Quería devolver esto.", "Quería devolver esto."), bi("Solo estoy mirando.", "Solo estoy mirando.")], 1),
      q("q4", bi("¿Los vaqueros? ___ compro.", "¿Los vaqueros? ___ compro."), [bi("Los", "Los"), bi("Lo", "Lo"), bi("Las", "Las")], 0),
    ]),
  },
);

const paying = lesson(
  "pagar",
  bi("Paying", "Төлбөр төлөх"),
  bi("Cards, cash, change and receipts.", "Карт, бэлэн мөнгө, хариулт, баримт."),
  {
    minutes: 13,
    blocks: [
      text(
        bi("At the till", "Кассанд"),
        bi(
          "¿Cuánto es? / ¿Cuánto cuesta? = How much is it? Son veinticinco euros con cincuenta (€25.50).\n¿Cómo va a pagar? = How are you going to pay? En efectivo (cash) o con tarjeta (by card).\n¿Se puede pagar con el móvil? = Can I pay with my phone? (LatAm: el celular)\nNo tengo cambio / suelto = I have no change. Aquí tiene el cambio (LatAm: el vuelto) = Here's your change.\n¿Me da el tique, por favor? = Can I have the receipt?",
          "¿Cuánto es? / ¿Cuánto cuesta? = Хэд вэ? / Ямар үнэтэй вэ? Son veinticinco euros con cincuenta (25.50 евро).\n¿Cómo va a pagar? = Яаж төлөх вэ? En efectivo (бэлнээр) o con tarjeta (картаар).\n¿Se puede pagar con el móvil? = Утсаар төлж болох уу? (Латин Америкт el celular)\nNo tengo cambio / suelto = Надад задгай мөнгө алга. Aquí tiene el cambio (Латин Америкт el vuelto) = Хариулт тань энэ байна.\n¿Me da el tique, por favor? = Баримт өгөөч.",
        ),
      ),
      note(bi("In Spain prices use a comma for decimals: 3,50 € = three euros fifty. Sales are “las rebajas” (January and July); “descuento” = discount.", "Испанид бутархайг таслалаар бичнэ: 3,50 € = гурван евро тавь. Хямдралын улирал “las rebajas” (нэг, долдугаар сард); “descuento” = хөнгөлөлт.")),
    ],
    vocabulary: [
      w("¿Cuánto es?", "куанто эс?", "How much is it?", "Хэд вэ?"),
      w("pagar", "пагар", "to pay", "төлөх"),
      w("en efectivo", "эн эфэктибо", "in cash", "бэлнээр"),
      w("con tarjeta", "кон тархэта", "by card", "картаар"),
      w("el cambio / la vuelta", "эль камбио / ла буэльта", "change", "хариулт"),
      w("el precio", "эль прэсио", "price", "үнэ"),
      w("las rebajas", "лас рэбахас", "the sales", "хямдрал"),
      w("el descuento", "эль дэскуэнто", "discount", "хөнгөлөлт"),
      w("la caja", "ла каха", "till, checkout", "касс"),
    ],
    examples: [
      ex("¿Cuánto cuesta este abrigo?", "куанто куэста эстэ абриго?", "Энэ пальто ямар үнэтэй вэ?"),
      ex("¿Puedo pagar con tarjeta?", "пуэдо пагар кон тархэта?", "Картаар төлж болох уу?"),
      ex("Lo siento, no tengo cambio.", "ло сиэнто, но тэнго камбио", "Уучлаарай, задгай мөнгө алга."),
      ex("Hay un descuento del veinte por ciento.", "ай ун дэскуэнто дэль бэйнтэ пор сиэнто", "Хорин хувийн хөнгөлөлттэй."),
    ],
    quiz: quiz([
      q("q1", bi("“en efectivo” means…", "“en efectivo” гэдэг нь…"), [bi("by card", "картаар"), bi("by phone", "утсаар"), bi("in cash", "бэлнээр")], 2),
      q("q2", bi("In Latin America “el cambio” (change) is often…", "Латин Америкт “el cambio” (хариулт)-ыг ихэвчлэн…"), [bi("el vuelto", "el vuelto"), bi("el móvil", "el móvil"), bi("la caja", "la caja")], 0),
      q("q3", bi("“las rebajas” are…", "“las rebajas” гэдэг нь…"), [bi("receipts", "баримтууд"), bi("the sales", "хямдрал"), bi("coins", "зоос")], 1),
    ]),
  },
);

const present = lesson(
  "conversacion-comprar-un-regalo",
  bi("Conversation: buying a present", "Яриа: бэлэг авах"),
  bi("Put it all together.", "Бүгдийг хэрэглэх."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Dependienta: Buenas tardes. ¿Puedo ayudarle?\nOyuna: Sí, gracias. Busco un regalo para mi madre. Quería un pañuelo.\nDependienta: Tenemos estos de seda. ¿Le gusta este rojo?\nOyuna: Es muy bonito, pero ¿tiene uno menos llamativo?\nDependienta: Este gris es más elegante y también más barato.\nOyuna: ¿Cuánto cuesta?\nDependienta: Treinta euros. El rojo cuesta cuarenta y cinco.\nOyuna: Me llevo el gris. ¿Me lo puede envolver para regalo?\nDependienta: Por supuesto. ¿Cómo va a pagar?\nOyuna: Con tarjeta. Y si no le gusta, ¿lo puedo cambiar?\nDependienta: Sí, tiene treinta días con el tique.",
          "Худалдагч: Buenas tardes. ¿Puedo ayudarle? (Өдрийн мэнд. Танд туслах уу?)\nОюуна: Sí, gracias. Busco un regalo para mi madre. Quería un pañuelo. (Тийм, баярлалаа. Ээждээ бэлэг хайж байна. Ороолт авъя гэсэн юм.)\nХудалдагч: Tenemos estos de seda. ¿Le gusta este rojo? (Эдгээр торгон ороолт байна. Энэ улаан нь танд таалагдаж байна уу?)\nОюуна: Es muy bonito, pero ¿tiene uno menos llamativo? (Их гоё юм, гэхдээ арай даруухан нь байна уу?)\nХудалдагч: Este gris es más elegante y también más barato. (Энэ саарал нь илүү ганган, бас хямд.)\nОюуна: ¿Cuánto cuesta? (Ямар үнэтэй вэ?)\nХудалдагч: Treinta euros. El rojo cuesta cuarenta y cinco. (Гучин евро. Улаан нь дөчин таван евро.)\nОюуна: Me llevo el gris. ¿Me lo puede envolver para regalo? (Саарлыг нь авъя. Бэлгийн цаасаар боож өгөх үү?)\nХудалдагч: Por supuesto. ¿Cómo va a pagar? (Мэдээж. Яаж төлөх вэ?)\nОюуна: Con tarjeta. Y si no le gusta, ¿lo puedo cambiar? (Картаар. Хэрэв ээжид таалагдахгүй бол солиулж болох уу?)\nХудалдагч: Sí, tiene treinta días con el tique. (Тийм, баримттайгаа гучин хоногийн дотор болно.)",
        ),
      ),
    ],
    vocabulary: [
      w("el regalo", "эль рэгало", "present", "бэлэг"),
      w("buscar", "бускар", "to look for", "хайх"),
      w("el pañuelo", "эль паньюэло", "scarf, headscarf", "ороолт, алчуур"),
      w("la seda", "ла сэда", "silk", "торго"),
      w("llamativo", "йаматибо", "eye-catching, flashy", "нүд татам, тод"),
      w("me llevo…", "мэ йэбо…", "I'll take…", "…-ыг авъя"),
      w("envolver para regalo", "энбольбэр пара рэгало", "to gift-wrap", "бэлгийн цаасаар боох"),
      w("por supuesto", "пор супуэсто", "of course", "мэдээж"),
    ],
    examples: [
      ex("Busco un regalo para mi padre.", "буско ун рэгало пара ми падрэ", "Аавдаа бэлэг хайж байна."),
      ex("Me llevo este.", "мэ йэбо эстэ", "Үүнийг авъя."),
      ex("¿Me lo puede envolver para regalo?", "мэ ло пуэдэ энбольбэр пара рэгало?", "Бэлгийн цаасаар боож өгөх үү?"),
    ],
    quiz: quiz([
      q("q1", bi("Who is the present for?", "Бэлэг хэнд зориулагдсан бэ?"), [bi("Oyuna's sister", "Оюунаагийн эгч"), bi("Oyuna's friend", "Оюунаагийн найз"), bi("Oyuna's mother", "Оюунаагийн ээж")], 2),
      q("q2", bi("Why does Oyuna choose the grey one?", "Оюуна яагаад саарлыг сонгосон бэ?"), [bi("It's more elegant and cheaper", "Илүү ганган, хямд"), bi("It's bigger", "Илүү том"), bi("Red is sold out", "Улаан нь дууссан")], 0),
      q("q3", bi("How long can she exchange it?", "Хэдэн хоногийн дотор солиулж болох вэ?"), [bi("15 days", "15 хоног"), bi("30 days", "30 хоног"), bi("Never", "Болохгүй")], 1),
    ]),
  },
);

/* ───────────────────────── Module 4: Health and the body ───────────────────────── */

const body = lesson(
  "el-cuerpo",
  bi("The body", "Хүний бие"),
  bi("Words for the body and face.", "Бие, нүүрний үгс."),
  {
    minutes: 13,
    blocks: [
      text(
        bi("The body", "Бие"),
        bi(
          "la cabeza (head), el cuello (neck), la espalda (back), el pecho (chest), el estómago / la barriga (stomach / belly), el brazo (arm), la mano (hand, feminine despite -o!), el dedo (finger), la pierna (leg), la rodilla (knee), el pie (foot).",
          "la cabeza (толгой), el cuello (хүзүү), la espalda (нуруу), el pecho (цээж), el estómago / la barriga (ходоод / гэдэс), el brazo (гар, бугуйнаас дээш), la mano (гар, сарвуу; -o-гоор төгссөн ч эм хүйс!), el dedo (хуруу), la pierna (хөл), la rodilla (өвдөг), el pie (хөлийн тавхай).",
        ),
      ),
      text(
        bi("The face", "Нүүр"),
        bi(
          "la cara (face), los ojos (eyes), la nariz (nose), la boca (mouth), los dientes (teeth), las orejas (ears; the inner ear = el oído), el pelo (hair).\n\nSpanish usually says “the” rather than “my” with body parts: Me lavo las manos (I wash my hands). Tiene los ojos verdes (He/She has green eyes).",
          "la cara (нүүр), los ojos (нүд), la nariz (хамар), la boca (ам), los dientes (шүд), las orejas (чих; дотор чих = el oído), el pelo (үс).\n\nИспани хэлэнд биеийн хэсэгтэй “миний” биш тодотгох гишүүн хэрэглэдэг: Me lavo las manos (Гараа угаана). Tiene los ojos verdes (Тэр ногоон нүдтэй).",
        ),
      ),
    ],
    vocabulary: [
      w("la cabeza", "ла кабэса", "head", "толгой"),
      w("la espalda", "ла эспальда", "back", "нуруу"),
      w("el estómago", "эль эстомаго", "stomach", "ходоод"),
      w("la mano", "ла мано", "hand", "гар (сарвуу)"),
      w("la pierna", "ла пиэрна", "leg", "хөл"),
      w("el pie", "эль пиэ", "foot", "хөлийн тавхай"),
      w("los ojos", "лос охос", "eyes", "нүд"),
      w("la garganta", "ла гарганта", "throat", "хоолой"),
      w("los dientes", "лос диэнтэс", "teeth", "шүд"),
      w("el oído", "эль оидо", "(inner) ear", "чих (дотор)"),
    ],
    examples: [
      ex("Tengo las manos frías.", "тэнго лас манос фриас", "Миний гар хүйтэн байна."),
      ex("Mi hija tiene el pelo largo.", "ми иха тиэнэ эль пэло ларго", "Охин маань урт үстэй."),
      ex("Lávate los dientes.", "лабатэ лос диэнтэс", "Шүдээ угаа."),
    ],
    quiz: quiz([
      q("q1", bi("“la mano” is…", "“la mano” нь…"), [bi("masculine", "эр хүйс"), bi("feminine", "эм хүйс"), bi("plural", "олон тоо")], 1),
      q("q2", bi("“Нуруу” in Spanish:", "“Нуруу” испаниар:"), [bi("la espalda", "la espalda"), bi("el pecho", "el pecho"), bi("la rodilla", "la rodilla")], 0),
      q("q3", bi("“I wash my hands” is…", "“Би гараа угаана” нь…"), [bi("Lavo mis manos de mí.", "Lavo mis manos de mí."), bi("Me lavo mis las manos.", "Me lavo mis las manos."), bi("Me lavo las manos.", "Me lavo las manos.")], 2),
    ]),
  },
);

const hurts = lesson(
  "me-duele",
  bi("What hurts? Me duele…", "Хаана өвдөж байна? Me duele…"),
  bi("Say how you feel with doler, tener and estar.", "doler, tener, estar ашиглан биеийн байдлаа хэлэх."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("doler works like gustar", "doler нь gustar шиг ажилладаг"),
        bi(
          "In Spanish the body part is the subject: “the head hurts to me”.\n\nme / te / le / nos / os / les + duele + singular: Me duele la cabeza (My head hurts).\n… + duelen + plural: Me duelen los pies (My feet hurt).\n\nAsk: ¿Qué te duele? (What hurts?) ¿Le duele aquí? (Does it hurt here? — usted)",
          "Испани хэлэнд биеийн хэсэг нь өгүүлэгдэхүүн болно: “толгой надад өвдөж байна”.\n\nme / te / le / nos / os / les + duele + ганц тоо: Me duele la cabeza (Толгой өвдөж байна).\n… + duelen + олон тоо: Me duelen los pies (Хөл өвдөж байна).\n\nАсуух: ¿Qué te duele? (Чамд хаана өвдөж байна?) ¿Le duele aquí? (Энд өвдөж байна уу? — usted)",
        ),
      ),
      text(
        bi("tener and estar", "tener ба estar"),
        bi(
          "tener + noun: tengo fiebre (a fever), tos (a cough), gripe (flu), un resfriado (a cold), dolor de muelas (toothache), náuseas (nausea).\n\nestar + adjective for a temporary state: estoy enfermo/a (ill), cansado/a (tired), mareado/a (dizzy), resfriado/a (have a cold). ¿Cómo estás? — Estoy mejor, gracias.",
          "tener + нэр үг: tengo fiebre (халуурч байна), tos (ханиалгаж байна), gripe (томуу), un resfriado (ханиад), dolor de muelas (шүд өвдөх), náuseas (бөөлжис хүрэх).\n\nestar + тэмдэг нэр түр зуурын байдалд: estoy enfermo/a (өвчтэй), cansado/a (ядарсан), mareado/a (толгой эргэж байна), resfriado/a (ханиад хүрсэн). ¿Cómo estás? — Estoy mejor, gracias (Дээрдсэн, баярлалаа).",
        ),
      ),
      note(bi("Ser vs estar: estar for temporary states and feelings (estoy enfermo); ser for identity and permanent features (es médico, es alto).", "Ser ба estar: estar түр зуурын байдал, мэдрэмжид (estoy enfermo — өвчтэй байна); ser хэн болох, байнгын шинжид (es médico — эмч, es alto — өндөр).")),
    ],
    vocabulary: [
      w("me duele", "мэ дуэлэ", "it hurts me", "надад өвдөж байна"),
      w("me duelen", "мэ дуэлэн", "they hurt me", "(олон) өвдөж байна"),
      w("la fiebre", "ла фиэбрэ", "fever", "халуурал"),
      w("la tos", "ла тос", "cough", "ханиалга"),
      w("la gripe", "ла грипэ", "flu", "томуу"),
      w("el resfriado", "эль рэсфриадо", "cold", "ханиад"),
      w("enfermo / enferma", "энфэрмо / энфэрма", "ill", "өвчтэй"),
      w("mareado", "марэадо", "dizzy", "толгой эргэсэн"),
      w("cansado", "кансадо", "tired", "ядарсан"),
    ],
    examples: [
      ex("Me duele mucho la garganta.", "мэ дуэлэ мучо ла гарганта", "Хоолой маш их өвдөж байна."),
      ex("A mi hijo le duelen los oídos.", "а ми ихо лэ дуэлэн лос оидос", "Хүүгийн маань чих өвдөж байна."),
      ex("Tengo fiebre y tos.", "тэнго фиэбрэ и тос", "Би халуураад ханиалгаж байна."),
      ex("Hoy estoy muy cansada.", "ой эстой муй кансада", "Өнөөдөр би их ядарч байна."),
    ],
    quiz: quiz([
      q("q1", bi("Me ___ las piernas.", "Me ___ las piernas."), [bi("duele", "duele"), bi("duelo", "duelo"), bi("duelen", "duelen")], 2),
      q("q2", bi("“I have a fever” is…", "“Би халуурч байна” нь…"), [bi("Tengo fiebre.", "Tengo fiebre."), bi("Soy fiebre.", "Soy fiebre."), bi("Me duele fiebre.", "Me duele fiebre.")], 0),
      q("q3", bi("“I'm ill (today)”:", "“Би (өнөөдөр) өвчтэй байна”:"), [bi("Soy enfermo.", "Soy enfermo."), bi("Estoy enfermo.", "Estoy enfermo."), bi("Tengo enfermo.", "Tengo enfermo.")], 1),
      q("q4", bi("A María ___ duele la espalda.", "A María ___ duele la espalda."), [bi("le", "le"), bi("la", "la"), bi("me", "me")], 0),
    ]),
  },
);

const pharmacy = lesson(
  "en-la-farmacia",
  bi("At the pharmacy", "Эмийн санд"),
  bi("Ask for medicine and understand instructions (imperativo usted).", "Эм асуух, зааврыг ойлгох (usted-ийн захирах хэлбэр)."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Asking for something", "Эм асуух"),
        bi(
          "¿Tiene algo para el dolor de cabeza / la tos / la garganta? = Do you have something for a headache / a cough / a sore throat?\n¿Necesito receta? = Do I need a prescription?\nunas pastillas (tablets), un jarabe (syrup), una crema, unas tiritas (plasters; LatAm: curitas), un ibuprofeno, un paracetamol.",
          "¿Tiene algo para el dolor de cabeza / la tos / la garganta? = Толгой өвдөх / ханиалга / хоолой өвдөхөд ямар нэг эм байна уу?\n¿Necesito receta? = Жор хэрэгтэй юу?\nunas pastillas (шахмал эм), un jarabe (сироп), una crema (тос), unas tiritas (наалт боолт; Латин Америкт curitas), un ibuprofeno, un paracetamol.",
        ),
      ),
      text(
        bi("Instructions: the usted imperative", "Заавар: usted-ийн захирах хэлбэр"),
        bi(
          "Pharmacists and doctors give instructions with the usted imperative. Take the yo form of the present, drop -o and add the “opposite” vowel:\n\n-ar → -e: tomar → tome (take); -er/-ir → -a: beber → beba (drink), abrir → abra.\nIrregular yo forms keep their stem: tener (tengo) → tenga, hacer (hago) → haga, venir (vengo) → venga.\n\nTome una pastilla cada ocho horas (Take one tablet every eight hours). Beba mucha agua. No tome alcohol.",
          "Эмийн санч, эмч нар usted-ийн захирах хэлбэрээр заавар өгдөг. Одоо цагийн yo хэлбэрээс -o-г хасаад “эсрэг” эгшиг залгана:\n\n-ar → -e: tomar → tome (уугаарай); -er/-ir → -a: beber → beba (уугаарай), abrir → abra (нээгээрэй).\nyo хэлбэр нь дүрмийн бус бол тэр үндсээ хадгална: tener (tengo) → tenga, hacer (hago) → haga, venir (vengo) → venga.\n\nTome una pastilla cada ocho horas (Найман цаг тутамд нэг шахмал уугаарай). Beba mucha agua (Их ус уугаарай). No tome alcohol (Архи бүү уу).",
        ),
      ),
      note(bi("“cada ocho horas” = every eight hours; “dos veces al día” = twice a day; “antes / después de las comidas” = before / after meals.", "“cada ocho horas” = найман цаг тутам; “dos veces al día” = өдөрт хоёр удаа; “antes / después de las comidas” = хоолны өмнө / дараа.")),
    ],
    vocabulary: [
      w("la farmacia", "ла фармасиа", "pharmacy", "эмийн сан"),
      w("la receta", "ла рэсэта", "prescription", "жор"),
      w("la pastilla", "ла пастийа", "tablet, pill", "шахмал эм"),
      w("el jarabe", "эль харабэ", "syrup", "сироп"),
      w("la tirita", "ла тирита", "plaster", "наалт боолт"),
      w("tome", "томэ", "take (usted)", "уугаарай (та)"),
      w("cada ocho horas", "када очо орас", "every eight hours", "найман цаг тутам"),
      w("dos veces al día", "дос бэсэс аль диа", "twice a day", "өдөрт хоёр удаа"),
      w("después de comer", "дэспуэс дэ комэр", "after eating", "хоолны дараа"),
    ],
    examples: [
      ex("¿Tiene algo para la tos?", "тиэнэ альго пара ла тос?", "Ханиалганд ямар нэг эм байна уу?"),
      ex("Para este medicamento necesita receta.", "пара эстэ мэдикамэнто нэсэсита рэсэта", "Энэ эмэнд жор хэрэгтэй."),
      ex("Tome este jarabe tres veces al día.", "томэ эстэ харабэ трэс бэсэс аль диа", "Энэ сиропыг өдөрт гурван удаа уугаарай."),
      ex("Descanse y beba mucha agua.", "дэскансэ и бэба муча агуа", "Амраад, их ус уугаарай."),
    ],
    quiz: quiz([
      q("q1", bi("usted imperative of tomar:", "tomar-ын usted захирах хэлбэр:"), [bi("toma", "toma"), bi("tome", "tome"), bi("tomo", "tomo")], 1),
      q("q2", bi("usted imperative of beber:", "beber-ийн usted захирах хэлбэр:"), [bi("beba", "beba"), bi("bebe", "bebe"), bi("bebo", "bebo")], 0),
      q("q3", bi("“dos veces al día” means…", "“dos veces al día” гэдэг нь…"), [bi("every two days", "хоёр өдөр тутам"), bi("for two days", "хоёр өдрийн турш"), bi("twice a day", "өдөрт хоёр удаа")], 2),
      q("q4", bi("usted imperative of tener:", "tener-ийн usted захирах хэлбэр:"), [bi("tene", "tene"), bi("tiene", "tiene"), bi("tenga", "tenga")], 2),
    ]),
  },
);

const doctor = lesson(
  "en-el-medico",
  bi("At the doctor", "Эмчид"),
  bi("Symptoms and advice: desde hace, tiene que, debería.", "Шинж тэмдэг, зөвлөгөө: desde hace, tiene que, debería."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Explaining your symptoms", "Шинж тэмдгээ тайлбарлах"),
        bi(
          "Pedir cita = to make an appointment: Quería pedir cita con el médico.\n\nThe doctor asks: ¿Qué le pasa? (What's wrong?) ¿Desde cuándo? (Since when?)\nYou answer with desde hace + time (for + time, still going on): Me duele el estómago desde hace dos días (My stomach has hurt for two days). Or: desde el lunes (since Monday).\n\n¿Es alérgico a algún medicamento? — Sí, soy alérgico a la penicilina.",
          "Pedir cita = эмчид цаг авах: Quería pedir cita con el médico (Эмчид цаг авмаар байна).\n\nЭмч асууна: ¿Qué le pasa? (Танд юу болсон бэ?) ¿Desde cuándo? (Хэзээнээс?)\ndesde hace + хугацаа (одоог хүртэл үргэлжилж буй) гэж хариулна: Me duele el estómago desde hace dos días (Хоёр өдрийн турш гэдэс өвдөж байна). Эсвэл: desde el lunes (даваа гарагаас хойш).\n\n¿Es alérgico a algún medicamento? (Ямар нэг эмэнд харшилтай юу?) — Sí, soy alérgico a la penicilina (Тийм, пенициллинд харшилтай).",
        ),
      ),
      text(
        bi("The doctor's advice", "Эмчийн зөвлөгөө"),
        bi(
          "Tiene que + infinitive = you must: Tiene que quedarse en casa tres días.\nDebería + infinitive = you should (softer advice): Debería dormir más. Debería dejar de fumar (stop smoking).\nImperative: Abra la boca. Respire hondo (Breathe deeply). Túmbese aquí (Lie down here).\n\nLe voy a hacer una receta = I'll write you a prescription.",
          "Tiene que + үндсэн хэлбэр = …-х ёстой: Tiene que quedarse en casa tres días (Гурван өдөр гэртээ байх ёстой).\nDebería + үндсэн хэлбэр = …-вал зохилтой (зөөлөн зөвлөгөө): Debería dormir más (Илүү их унтвал зохилтой). Debería dejar de fumar (Тамхиа хаявал зохилтой).\nЗахирах хэлбэр: Abra la boca (Амаа ангай). Respire hondo (Гүнзгий амьсгал ав). Túmbese aquí (Энд хэвт).\n\nLe voy a hacer una receta = Би танд жор бичиж өгье.",
        ),
      ),
    ],
    vocabulary: [
      w("el médico / la médica", "эль мэдико / ла мэдика", "doctor", "эмч"),
      w("pedir cita", "пэдир сита", "to make an appointment", "цаг авах"),
      w("¿Qué le pasa?", "кэ лэ паса?", "What's wrong? (usted)", "Танд юу болсон бэ?"),
      w("desde hace", "дэсдэ асэ", "for (time, until now)", "…-ын турш, …-аас хойш"),
      w("alérgico a", "алэрхико а", "allergic to", "…-д харшилтай"),
      w("debería", "дэбэриа", "you/I should", "…-вал зохилтой"),
      w("respirar", "рэспирар", "to breathe", "амьсгалах"),
      w("el síntoma", "эль синтома", "symptom", "шинж тэмдэг"),
      w("el centro de salud", "эль сэнтро дэ салуд", "health centre", "эрүүл мэндийн төв"),
    ],
    examples: [
      ex("Me duele la cabeza desde hace tres días.", "мэ дуэлэ ла кабэса дэсдэ асэ трэс диас", "Гурван өдрийн турш толгой өвдөж байна."),
      ex("Soy alérgica a los antibióticos.", "сой алэрхика а лос антибиотикос", "Би антибиотикт харшилтай."),
      ex("Debería descansar más.", "дэбэриа дэскансар мас", "Та илүү их амарвал зохилтой."),
      ex("Abra la boca y diga “a”.", "абра ла бока и дига а", "Амаа ангайгаад “аа” гэж хэлээрэй."),
    ],
    quiz: quiz([
      q("q1", bi("“for two days (until now)” is…", "“хоёр өдрийн турш (одоог хүртэл)” нь…"), [bi("hace dos días", "hace dos días"), bi("desde hace dos días", "desde hace dos días"), bi("en dos días", "en dos días")], 1),
      q("q2", bi("Softer advice: “You should sleep more.”", "Зөөлөн зөвлөгөө: “Та илүү унтвал зохилтой.”"), [bi("Debería dormir más.", "Debería dormir más."), bi("Duerma más ayer.", "Duerma más ayer."), bi("Hay dormir más.", "Hay dormir más.")], 0),
      q("q3", bi("“pedir cita” means…", "“pedir cita” гэдэг нь…"), [bi("to ask for medicine", "эм асуух"), bi("to go on a date", "болзоонд явах"), bi("to make an appointment", "цаг авах")], 2),
    ]),
  },
);

const emergency = lesson(
  "conversacion-una-emergencia",
  bi("Conversation: an emergency", "Яриа: яаралтай тусламж"),
  bi("Ask for help and call 112.", "Тусламж хүсэх, 112 руу залгах."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Words for emergencies", "Яаралтай үед хэрэгтэй үгс"),
        bi(
          "¡Socorro! / ¡Ayuda! = Help! ¡Llame a una ambulancia! = Call an ambulance! ¡Cuidado! = Careful!\nEl número de emergencias en España y en toda Europa es el 112. In Mexico and several Latin American countries it is 911.\nHa habido un accidente = There has been an accident. Está herido = He is injured. Está sangrando = He is bleeding. Se ha caído = He has fallen.",
          "¡Socorro! / ¡Ayuda! = Туслаарай! ¡Llame a una ambulancia! = Түргэн тусламж дуудаарай! ¡Cuidado! = Болгоомжтой!\nИспани болон бүх Европт яаралтай тусламжийн дугаар 112. Мексик болон Латин Америкийн хэд хэдэн оронд 911.\nHa habido un accidente = Осол гарлаа. Está herido = Тэр шархадсан. Está sangrando = Цус гарч байна. Se ha caído = Тэр унасан.",
        ),
      ),
      text(
        bi("Dialogue: a phone call", "Харилцан яриа: утасны дуудлага"),
        bi(
          "Operadora: Emergencias, 112. ¿Qué ha pasado?\nBold: Hola. Mi amigo se ha caído por la escalera y no puede mover la pierna.\nOperadora: ¿Está consciente?\nBold: Sí, está consciente, pero le duele mucho.\nOperadora: ¿Dónde están?\nBold: En la calle Mayor, número 15, segundo piso.\nOperadora: Muy bien. La ambulancia va a llegar en diez minutos. No lo mueva y abra la puerta.\nBold: De acuerdo. ¡Muchas gracias!",
          "Оператор: Emergencias, 112. ¿Qué ha pasado? (Яаралтай тусламж, 112. Юу болов?)\nБолд: Hola. Mi amigo se ha caído por la escalera y no puede mover la pierna. (Сайн байна уу. Найз маань шатнаас унаад хөлөө хөдөлгөж чадахгүй байна.)\nОператор: ¿Está consciente? (Ухаантай юу?)\nБолд: Sí, está consciente, pero le duele mucho. (Тийм, ухаантай, гэхдээ их өвдөж байна.)\nОператор: ¿Dónde están? (Та нар хаана байна?)\nБолд: En la calle Mayor, número 15, segundo piso. (Майор гудамж, 15 тоот, хоёрдугаар давхар.)\nОператор: Muy bien. La ambulancia va a llegar en diez minutos. No lo mueva y abra la puerta. (Сайн. Түргэн тусламж арван минутад очно. Түүнийг бүү хөдөлгө, хаалгаа нээгээрэй.)\nБолд: De acuerdo. ¡Muchas gracias! (За ойлголоо. Маш их баярлалаа!)",
        ),
      ),
    ],
    vocabulary: [
      w("¡Socorro!", "сокорро!", "Help!", "Туслаарай!"),
      w("la ambulancia", "ла амбулансиа", "ambulance", "түргэн тусламж"),
      w("el accidente", "эль аксидэнтэ", "accident", "осол"),
      w("herido", "эридо", "injured", "шархадсан"),
      w("caerse", "каэрсэ", "to fall", "унах"),
      w("consciente", "консиэнтэ", "conscious", "ухаантай"),
      w("¡Cuidado!", "куидадо!", "Careful!", "Болгоомжтой!"),
      w("la policía", "ла полисиа", "police", "цагдаа"),
      w("el hospital / las urgencias", "эль оспиталь / лас урхэнсиас", "hospital / A&E", "эмнэлэг / яаралтай тусламжийн тасаг"),
    ],
    examples: [
      ex("¡Llame a una ambulancia, por favor!", "ямэ а уна амбулансиа, пор фабор!", "Түргэн тусламж дуудаарай!"),
      ex("Mi amigo se ha caído.", "ми амиго сэ а каидо", "Найз маань унасан."),
      ex("¿Dónde está el hospital más cercano?", "дондэ эста эль оспиталь мас сэркано?", "Хамгийн ойрын эмнэлэг хаана байна?"),
    ],
    quiz: quiz([
      q("q1", bi("The emergency number in Spain is…", "Испанид яаралтай тусламжийн дугаар…"), [bi("911", "911"), bi("103", "103"), bi("112", "112")], 2),
      q("q2", bi("What happened to Bold's friend?", "Болдын найзад юу болсон бэ?"), [bi("He fell down the stairs", "Шатнаас унасан"), bi("He has a fever", "Халуурсан"), bi("He lost his passport", "Паспортаа гээсэн")], 0),
      q("q3", bi("What does the operator tell Bold?", "Оператор Болдод юу гэж хэлсэн бэ?"), [bi("Take him to hospital", "Эмнэлэгт хүргэ"), bi("Don't move him and open the door", "Хөдөлгөлгүй, хаалгаа нээ"), bi("Give him water", "Ус өг")], 1),
      q("q4", bi("“¡Cuidado!” means…", "“¡Cuidado!” гэдэг нь…"), [bi("Careful!", "Болгоомжтой!"), bi("Thank you!", "Баярлалаа!"), bi("Hurry up!", "Хурдал!")], 0),
    ]),
  },
);

/* ───────────────────────── Module 5: Travel and transport ───────────────────────── */

const gettingAround = lesson(
  "moverse-por-la-ciudad",
  bi("Getting around", "Хотод зорчих"),
  bi("Bus, metro, taxi and train.", "Автобус, метро, такси, галт тэрэг."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Means of transport", "Тээврийн хэрэгсэл"),
        bi(
          "ir en + transport: ir en autobús, en metro, en tren, en taxi, en coche, en bici, en avión. But: ir a pie / andando (on foot).\n\nTaking transport: In Spain people say coger el autobús. In much of Latin America “coger” is rude, so say tomar el autobús, which is correct everywhere. In Mexico a bus is also “el camión”, in Argentina “el colectivo”, in Cuba “la guagua”.",
          "ir en + тээвэр: ir en autobús (автобусаар явах), en metro, en tren (галт тэргээр), en taxi, en coche (машинаар), en bici (дугуйгаар), en avión (онгоцоор). Харин: ir a pie / andando (явганаар).\n\nТээвэрт суух: Испанид coger el autobús гэдэг. Латин Америкийн ихэнх оронд “coger” бүдүүлэг утгатай тул tomar el autobús гэж хэлээрэй, энэ нь хаана ч зөв. Мексикт автобусыг “el camión”, Аргентинд “el colectivo”, Кубад “la guagua” гэдэг.",
        ),
      ),
      text(
        bi("Useful questions", "Хэрэгтэй асуултууд"),
        bi(
          "¿Qué autobús va al centro? = Which bus goes to the centre?\n¿Dónde está la parada? = Where is the stop? ¿Dónde está la estación de metro más cercana?\n¿Cuánto se tarda en llegar? = How long does it take to get there? Se tarda veinte minutos.\n¿Dónde tengo que bajarme? = Where do I have to get off? ¿Tengo que hacer transbordo? = Do I have to change?",
          "¿Qué autobús va al centro? = Төв рүү аль автобус явдаг вэ?\n¿Dónde está la parada? = Буудал хаана байна? ¿Dónde está la estación de metro más cercana? = Хамгийн ойрын метроны буудал хаана байна?\n¿Cuánto se tarda en llegar? = Хүрэхэд хэр удах вэ? Se tarda veinte minutos (Хорин минут болно).\n¿Dónde tengo que bajarme? = Хаана буух ёстой вэ? ¿Tengo que hacer transbordo? = Шилжиж суух хэрэгтэй юу?",
        ),
      ),
    ],
    vocabulary: [
      w("el autobús", "эль аутобус", "bus", "автобус"),
      w("la parada", "ла парада", "stop", "зогсоол"),
      w("la estación", "ла эстасион", "station", "буудал"),
      w("el tren", "эль трэн", "train", "галт тэрэг"),
      w("a pie / andando", "а пиэ / андандо", "on foot", "явганаар"),
      w("tomar / coger", "томар / кохэр", "to take (transport)", "(тээвэрт) суух"),
      w("bajarse", "бахарсэ", "to get off", "буух"),
      w("subir", "субир", "to get on", "суух"),
      w("hacer transbordo", "асэр трансбордо", "to change (lines)", "шилжиж суух"),
    ],
    examples: [
      ex("Voy al trabajo en metro.", "бой аль трабахо эн мэтро", "Би ажилдаа метрогоор явдаг."),
      ex("¿Qué autobús va a la playa?", "кэ аутобус ба а ла плайя?", "Далайн эрэг рүү аль автобус явдаг вэ?"),
      ex("Tiene que bajarse en la próxima parada.", "тиэнэ кэ бахарсэ эн ла проксима парада", "Та дараагийн буудал дээр буух ёстой."),
      ex("Se tarda diez minutos andando.", "сэ тарда диэс минутос андандо", "Явганаар арван минут болно."),
    ],
    quiz: quiz([
      q("q1", bi("“on foot” is…", "“явганаар” нь…"), [bi("en pie", "en pie"), bi("a pie", "a pie"), bi("por pie", "por pie")], 1),
      q("q2", bi("Which verb is safe everywhere for “take the bus”?", "“Автобусанд суух”-д хаана ч зөв үйл үг аль нь вэ?"), [bi("tomar", "tomar"), bi("coger", "coger"), bi("llevar", "llevar")], 0),
      q("q3", bi("“¿Dónde tengo que bajarme?” means…", "“¿Dónde tengo que bajarme?” гэдэг нь…"), [bi("Where do I buy a ticket?", "Хаана тасалбар авах вэ?"), bi("Where is the toilet?", "Бие засах газар хаана вэ?"), bi("Where do I have to get off?", "Хаана буух ёстой вэ?")], 2),
    ]),
  },
);

const ticket = lesson(
  "comprar-un-billete",
  bi("Buying a ticket", "Тасалбар авах"),
  bi("Times, platforms and prices.", "Цаг, тавцан, үнэ."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("At the ticket office", "Тасалбарын кассанд"),
        bi(
          "Un billete (LatAm: un boleto / un pasaje) para Granada, por favor.\nde ida = one way, de ida y vuelta = return.\n¿A qué hora sale el próximo tren? = What time does the next train leave? ¿A qué hora llega? = What time does it arrive?\n¿De qué andén sale? = Which platform does it leave from? (LatAm: la plataforma / el andén)\n¿Hay descuento para estudiantes? ¿Es directo o hay que hacer transbordo?",
          "Un billete (Латин Америкт un boleto / un pasaje) para Granada, por favor = Гранада руу нэг тасалбар өгөөч.\nde ida = нэг талын, de ida y vuelta = очиж ирэх.\n¿A qué hora sale el próximo tren? = Дараагийн галт тэрэг хэдэн цагт хөдлөх вэ? ¿A qué hora llega? = Хэдэн цагт хүрэх вэ?\n¿De qué andén sale? = Аль тавцангаас хөдлөх вэ?\n¿Hay descuento para estudiantes? = Оюутны хөнгөлөлт байна уу? ¿Es directo o hay que hacer transbordo? = Шууд уу, шилжих хэрэгтэй юу?",
        ),
      ),
      note(bi("Timetables use the 24-hour clock: El tren sale a las 17:45 (las diecisiete cuarenta y cinco). In Spain the fast train is the AVE.", "Цагийн хуваарь 24 цагийн системтэй: El tren sale a las 17:45 (арван долоон цаг дөчин таван минутад). Испанид хурдан галт тэргийг AVE гэдэг.")),
    ],
    vocabulary: [
      w("el billete / el boleto", "эль бийэтэ / эль болэто", "ticket", "тасалбар"),
      w("de ida y vuelta", "дэ ида и буэльта", "return", "очиж ирэх"),
      w("de ida", "дэ ида", "one way", "нэг талын"),
      w("salir", "салир", "to leave, depart", "хөдлөх, гарах"),
      w("llegar", "йэгар", "to arrive", "хүрэх, ирэх"),
      w("el andén", "эль андэн", "platform", "тавцан"),
      w("el horario", "эль орарио", "timetable", "цагийн хуваарь"),
      w("con retraso", "кон рэтрасо", "delayed", "хоцорсон"),
      w("el asiento", "эль асиэнто", "seat", "суудал"),
    ],
    examples: [
      ex("Un billete de ida y vuelta para Toledo, por favor.", "ун бийэтэ дэ ида и буэльта пара толэдо, пор фабор", "Толедо руу очиж ирэх нэг тасалбар өгөөч."),
      ex("¿A qué hora sale el próximo autobús?", "а кэ ора салэ эль проксимо аутобус?", "Дараагийн автобус хэдэн цагт хөдлөх вэ?"),
      ex("El tren sale del andén cuatro.", "эль трэн салэ дэль андэн куатро", "Галт тэрэг дөрөвдүгээр тавцангаас хөдөлнө."),
      ex("El vuelo llega con retraso.", "эль буэло йэга кон рэтрасо", "Нислэг хоцорч ирж байна."),
    ],
    quiz: quiz([
      q("q1", bi("A return ticket is…", "Очиж ирэх тасалбар нь…"), [bi("de ida", "de ida"), bi("de vuelta sola", "de vuelta sola"), bi("de ida y vuelta", "de ida y vuelta")], 2),
      q("q2", bi("“el andén” is…", "“el andén” нь…"), [bi("the platform", "тавцан"), bi("the seat", "суудал"), bi("the timetable", "хуваарь")], 0),
      q("q3", bi("In much of Latin America a ticket is often…", "Латин Америкт тасалбарыг ихэвчлэн…"), [bi("el tique", "el tique"), bi("el boleto", "el boleto"), bi("la entrada de tren", "la entrada de tren")], 1),
    ]),
  },
);

const way = lesson(
  "preguntar-el-camino",
  bi("Asking the way", "Зам асуух"),
  bi("Left, right, straight on, and the imperative.", "Зүүн, баруун, чигээрээ, захирах хэлбэр."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Asking", "Асуух"),
        bi(
          "Perdone, ¿dónde está la catedral? / ¿Para ir a la estación? / ¿Hay una farmacia por aquí?\n¿Está lejos? — No, está cerca, a cinco minutos.\n\nPlaces: a la derecha (on the right), a la izquierda (on the left), todo recto (straight on; LatAm: derecho), en la esquina (on the corner), al final de la calle (at the end of the street), enfrente de (opposite), al lado de (next to), entre (between).",
          "Perdone, ¿dónde está la catedral? = Уучлаарай, сүм хаана байдаг вэ? / ¿Para ir a la estación? = Буудал руу яаж явах вэ? / ¿Hay una farmacia por aquí? = Энд ойрхон эмийн сан байна уу?\n¿Está lejos? = Хол уу? — No, está cerca, a cinco minutos (Үгүй, ойрхон, таван минутын зайтай).\n\nБайршил: a la derecha (баруун талд), a la izquierda (зүүн талд), todo recto (чигээрээ; Латин Америкт derecho), en la esquina (буланд), al final de la calle (гудамжны төгсгөлд), enfrente de (…-ын эсрэг талд), al lado de (…-ын хажууд), entre (…-ын хооронд).",
        ),
      ),
      text(
        bi("Giving directions: the imperative", "Чиглэл заах: захирах хэлбэр"),
        bi(
          "tú (friends): -ar → -a, -er/-ir → -e: gira (turn), sigue (go on), cruza (cross), toma (take). Irregular: ve (go), ven (come).\nusted (strangers): gire, siga, cruce, tome / coja (Spain).\n\nSiga todo recto y gire la segunda calle a la derecha. Cruce la plaza y la estación está a la izquierda.",
          "tú (найз нөхөд): -ar → -a, -er/-ir → -e: gira (эргэ), sigue (цааш яв), cruza (гар, хөндлөн гар), toma (ав, яв). Дүрмийн бус: ve (яв), ven (наашаа ир).\nusted (танихгүй хүн): gire, siga, cruce, tome / coja (Испани).\n\nSiga todo recto y gire la segunda calle a la derecha (Чигээрээ яваад хоёр дахь гудамжаар баруун тийш эргээрэй). Cruce la plaza y la estación está a la izquierda (Талбайг гараад буудал зүүн талд байна).",
        ),
      ),
      note(bi("derecha = right, derecho / recto = straight. Don't mix them up!", "derecha = баруун, derecho / recto = чигээрээ. Андуурч болохгүй!")),
    ],
    vocabulary: [
      w("a la derecha", "а ла дэрэча", "on the right", "баруун талд"),
      w("a la izquierda", "а ла искиэрда", "on the left", "зүүн талд"),
      w("todo recto", "тодо рэкто", "straight on", "чигээрээ"),
      w("la esquina", "ла эскина", "corner", "булан"),
      w("girar", "хирар", "to turn", "эргэх"),
      w("seguir", "сэгир", "to continue", "цааш явах"),
      w("cruzar", "крусар", "to cross", "хөндлөн гарах"),
      w("cerca / lejos", "сэрка / лэхос", "near / far", "ойр / хол"),
      w("enfrente de", "энфрэнтэ дэ", "opposite", "эсрэг талд"),
    ],
    examples: [
      ex("Perdone, ¿dónde está el museo?", "пэрдонэ, дондэ эста эль мусэо?", "Уучлаарай, музей хаана байдаг вэ?"),
      ex("Siga todo recto y gire a la izquierda.", "сига тодо рэкто и хирэ а ла искиэрда", "Чигээрээ яваад зүүн тийш эргээрэй."),
      ex("El banco está enfrente de la iglesia.", "эль банко эста энфрэнтэ дэ ла иглэсиа", "Банк сүмийн эсрэг талд байдаг."),
      ex("Cruza la calle y toma el autobús 5.", "круса ла каейе и тома эль аутобус синко", "Гудамжаа гараад 5-р автобусанд суу."),
    ],
    quiz: quiz([
      q("q1", bi("“a la izquierda” means…", "“a la izquierda” гэдэг нь…"), [bi("on the right", "баруун талд"), bi("straight on", "чигээрээ"), bi("on the left", "зүүн талд")], 2),
      q("q2", bi("usted imperative of girar:", "girar-ын usted захирах хэлбэр:"), [bi("gire", "gire"), bi("gira", "gira"), bi("giro", "giro")], 0),
      q("q3", bi("tú imperative of seguir:", "seguir-ийн tú захирах хэлбэр:"), [bi("siga", "siga"), bi("sigue", "sigue"), bi("seguir", "seguir")], 1),
      q("q4", bi("“enfrente de” means…", "“enfrente de” гэдэг нь…"), [bi("opposite", "эсрэг талд"), bi("behind", "ард"), bi("inside", "дотор")], 0),
    ]),
  },
);

const hotel = lesson(
  "en-el-hotel",
  bi("At the hotel", "Зочид буудалд"),
  bi("Check in, problems and check out.", "Бүртгүүлэх, асуудал, гарах."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Checking in", "Бүртгүүлэх"),
        bi(
          "Tengo una reserva a nombre de… = I have a booking in the name of…\nuna habitación individual / doble (single / double room), con baño (with a bathroom), con vistas al mar (with a sea view).\n¿El desayuno está incluido? = Is breakfast included? ¿A qué hora es el desayuno?\n¿Me deja su pasaporte, por favor? = May I have your passport? Aquí tiene la llave. Su habitación es la 304.",
          "Tengo una reserva a nombre de… = …-ын нэр дээр захиалга байгаа.\nuna habitación individual / doble (нэг / хоёр хүний өрөө), con baño (угаалгын өрөөтэй), con vistas al mar (далай харагдах).\n¿El desayuno está incluido? = Өглөөний цай багтсан уу? ¿A qué hora es el desayuno? = Өглөөний цай хэдэн цагт вэ?\n¿Me deja su pasaporte, por favor? = Паспортоо өгөхгүй юу? Aquí tiene la llave. Su habitación es la 304 (Түлхүүр тань. Таны өрөө 304).",
        ),
      ),
      text(
        bi("Problems and checking out", "Асуудал ба гарах"),
        bi(
          "No funciona el aire acondicionado / la calefacción / el wifi = The air conditioning / heating / wifi doesn't work.\nNo hay agua caliente = There's no hot water. La habitación está sucia = The room is dirty.\n¿Puede cambiarme de habitación? = Can you move me to another room?\n\nCheck out: ¿A qué hora hay que dejar la habitación? ¿Puedo dejar la maleta aquí hasta las cinco? La cuenta, por favor.",
          "No funciona el aire acondicionado / la calefacción / el wifi = Агааржуулагч / халаалт / wifi ажиллахгүй байна.\nNo hay agua caliente = Халуун ус алга. La habitación está sucia = Өрөө бохир байна.\n¿Puede cambiarme de habitación? = Өрөөг минь сольж өгөх үү?\n\nГарах: ¿A qué hora hay que dejar la habitación? = Өрөөгөө хэдэн цагт суллах ёстой вэ? ¿Puedo dejar la maleta aquí hasta las cinco? = Чемоданаа энд таван цаг хүртэл үлдээж болох уу? La cuenta, por favor = Тооцоогоо хийе.",
        ),
      ),
    ],
    vocabulary: [
      w("la reserva", "ла рэсэрба", "booking", "захиалга"),
      w("la habitación doble", "ла абитасион доблэ", "double room", "хоёр хүний өрөө"),
      w("la llave", "ла йабэ", "key", "түлхүүр"),
      w("el desayuno", "эль дэсайюно", "breakfast", "өглөөний цай"),
      w("incluido", "инклуидо", "included", "багтсан"),
      w("no funciona", "но фунсиона", "it doesn't work", "ажиллахгүй байна"),
      w("la calefacción", "ла калэфаксион", "heating", "халаалт"),
      w("el agua caliente", "эль агуа калиэнтэ", "hot water", "халуун ус"),
      w("la recepción", "ла рэсэпсион", "reception", "хүлээн авах"),
    ],
    examples: [
      ex("Tengo una reserva a nombre de Ganbold.", "тэнго уна рэсэрба а номбрэ дэ ганболд", "Ганболдын нэр дээр захиалга байгаа."),
      ex("¿El desayuno está incluido?", "эль дэсайюно эста инклуидо?", "Өглөөний цай багтсан уу?"),
      ex("En mi habitación no funciona la ducha.", "эн ми абитасион но фунсиона ла дуча", "Миний өрөөнд шүршүүр ажиллахгүй байна."),
      ex("¿Puedo dejar la maleta en recepción?", "пуэдо дэхар ла малэта эн рэсэпсион?", "Чемоданаа хүлээн авах дээр үлдээж болох уу?"),
    ],
    quiz: quiz([
      q("q1", bi("“Tengo una reserva” means…", "“Tengo una reserva” гэдэг нь…"), [bi("I have a booking", "Надад захиалга байгаа"), bi("I have a key", "Надад түлхүүр байгаа"), bi("I want a room", "Өрөө хэрэгтэй")], 0),
      q("q2", bi("To say the heating doesn't work:", "Халаалт ажиллахгүй байна гэж хэлэхэд:"), [bi("No hay la calefacción caliente.", "No hay la calefacción caliente."), bi("La calefacción está sucia.", "La calefacción está sucia."), bi("No funciona la calefacción.", "No funciona la calefacción.")], 2),
      q("q3", bi("“una habitación doble” is…", "“una habitación doble” нь…"), [bi("two rooms", "хоёр өрөө"), bi("a double room", "хоёр хүний өрөө"), bi("a big bathroom", "том угаалгын өрөө")], 1),
    ]),
  },
);

const trip = lesson(
  "conversacion-un-viaje-de-fin-de-semana",
  bi("Conversation: a weekend trip", "Яриа: амралтын өдрийн аялал"),
  bi("Plan and talk about a trip.", "Аяллаа төлөвлөж ярих."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Ana: Este fin de semana es puente. ¿Hacemos un viaje?\nTemuujin: ¡Buena idea! ¿Adónde podemos ir?\nAna: ¿Qué tal Segovia? Está a media hora en tren rápido desde Madrid.\nTemuujin: Perfecto. ¿Cómo vamos, en tren o en autobús?\nAna: En tren es más rápido, pero el autobús es más barato.\nTemuujin: Prefiero el tren. ¿Compramos los billetes por internet?\nAna: Sí, y tenemos que reservar un hotel. Hay uno pequeño cerca del acueducto.\nTemuujin: ¿Cuánto cuesta la noche?\nAna: Ochenta euros la habitación doble, con desayuno incluido.\nTemuujin: Está bien. ¡Y vamos a comer cochinillo, el plato típico!",
          "Ана: Este fin de semana es puente. ¿Hacemos un viaje? (Энэ амралт урт амралт. Аялал хийх үү?)\nТэмүүжин: ¡Buena idea! ¿Adónde podemos ir? (Сайн санаа! Хаашаа явж болох вэ?)\nАна: ¿Qué tal Segovia? Está a media hora en tren rápido desde Madrid. (Сеговиа яах вэ? Мадридаас хурдан галт тэргээр хагас цагийн зайтай.)\nТэмүүжин: Perfecto. ¿Cómo vamos, en tren o en autobús? (Сайн байна. Юугаар явах вэ, галт тэрэг үү, автобус уу?)\nАна: En tren es más rápido, pero el autobús es más barato. (Галт тэргээр илүү хурдан, гэхдээ автобус хямд.)\nТэмүүжин: Prefiero el tren. ¿Compramos los billetes por internet? (Би галт тэргийг илүүд үзнэ. Тасалбараа интернэтээр авах уу?)\nАна: Sí, y tenemos que reservar un hotel. Hay uno pequeño cerca del acueducto. (Тийм, бас зочид буудал захиалах ёстой. Усан сувгийн ойролцоо жижиг нэг байна.)\nТэмүүжин: ¿Cuánto cuesta la noche? (Нэг шөнө ямар үнэтэй вэ?)\nАна: Ochenta euros la habitación doble, con desayuno incluido. (Хоёр хүний өрөө наян евро, өглөөний цайтай.)\nТэмүүжин: Está bien. ¡Y vamos a comer cochinillo, el plato típico! (Болж байна. Тэгээд уламжлалт хоол болох шарсан торай идье!)",
        ),
      ),
    ],
    vocabulary: [
      w("el puente", "эль пуэнтэ", "long weekend (also: bridge)", "урт амралт (бас: гүүр)"),
      w("¡Buena idea!", "буэна идэа!", "Good idea!", "Сайн санаа!"),
      w("¿Qué tal…?", "кэ таль…?", "How about…?", "… яах вэ?"),
      w("preferir", "прэфэрир", "to prefer", "илүүд үзэх"),
      w("por internet", "пор интэрнэт", "online", "интернэтээр"),
      w("la noche", "ла ночэ", "night", "шөнө"),
      w("el plato típico", "эль плато типико", "local dish", "уламжлалт хоол"),
      w("rápido", "рапидо", "fast", "хурдан"),
    ],
    examples: [
      ex("¿Hacemos un viaje este fin de semana?", "асэмос ун биахэ эстэ фин дэ сэмана?", "Энэ амралтын өдөр аялал хийх үү?"),
      ex("En tren es más rápido.", "эн трэн эс мас рапидо", "Галт тэргээр илүү хурдан."),
      ex("Prefiero ir en autobús.", "прэфиэро ир эн аутобус", "Би автобусаар явахыг илүүд үзнэ."),
    ],
    quiz: quiz([
      q("q1", bi("Where do Ana and Temuujin plan to go?", "Ана, Тэмүүжин хоёр хаашаа явахаар төлөвлөж байна?"), [bi("Toledo", "Толедо"), bi("Segovia", "Сеговиа"), bi("Granada", "Гранада")], 1),
      q("q2", bi("Why does Ana mention the bus?", "Ана яагаад автобусыг дурдсан бэ?"), [bi("It's faster", "Илүү хурдан"), bi("It has wifi", "Wifi-тай"), bi("It's cheaper", "Илүү хямд")], 2),
      q("q3", bi("What is included in the hotel price?", "Зочид буудлын үнэд юу багтсан бэ?"), [bi("Breakfast", "Өглөөний цай"), bi("Dinner", "Оройн хоол"), bi("Train tickets", "Галт тэрэгний тасалбар")], 0),
    ]),
  },
);

export const spanishA2Part2: Module[] = [
  mod(2, "plans-and-the-future", bi("Plans and the future", "Төлөвлөгөө ба ирээдүй"), bi("Say what you will do, want to do and are planning.", "Хийх, хийх хүсэлтэй, төлөвлөж буй зүйлээ хэлэх."), [future, wouldLike, plans, canMay, meetFriend]),
  mod(3, "shopping-and-comparing", bi("Shopping and comparing", "Дэлгүүр хэсэх, харьцуулах"), bi("Clothes, sizes, comparisons and paying.", "Хувцас, хэмжээ, харьцуулалт, төлбөр."), [clothes, comparing, atShop, paying, present]),
  mod(4, "health-and-the-body", bi("Health and the body", "Эрүүл мэнд ба бие"), bi("The body, saying what hurts, the pharmacy and the doctor.", "Бие, өвдөж буй газар, эмийн сан, эмч."), [body, hurts, pharmacy, doctor, emergency]),
  mod(5, "travel-and-transport", bi("Travel and transport", "Аялал ба тээвэр"), bi("Tickets, stations, directions and hotels.", "Тасалбар, буудал, чиглэл, зочид буудал."), [gettingAround, ticket, way, hotel, trip]),
];
