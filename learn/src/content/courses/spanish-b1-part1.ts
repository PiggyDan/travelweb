import type { Bi, Lesson, Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/* Spanish — B1, for Mongolian speakers. Modules 1–5. DRAFT, unpublished until reviewed by a Spanish teacher. */

const mod = (number: number, slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number, title, summary, lessons });
/** A Spanish answer option, the same in both platform languages. */
const s = (x: string): Bi => bi(x, x);

/* ───────────── Module 1 — Life stories: imperfecto vs indefinido ───────────── */

const imperfecto = lesson(
  "imperfecto-como-era-antes",
  bi("The imperfect: how things used to be", "Imperfecto: урьд нь ямар байсан бэ"),
  bi("Forms and uses of the pretérito imperfecto: habits and descriptions in the past.", "Pretérito imperfecto-ийн хэлбэр, хэрэглээ: өнгөрсөн дэх зуршил, дүрслэл."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Forms", "Хэлбэрүүд"),
        bi(
          "The imperfecto is the easiest past tense in Spanish.\n\n-ar (hablar): hablaba, hablabas, hablaba, hablábamos, hablabais, hablaban\n-er / -ir (comer, vivir): comía, comías, comía, comíamos, comíais, comían; vivía, vivías, vivía…\n\nOnly three verbs are irregular:\nser: era, eras, era, éramos, erais, eran\nir: iba, ibas, iba, íbamos, ibais, iban\nver: veía, veías, veía, veíamos, veíais, veían",
          "Imperfecto бол испани хэлний хамгийн хялбар өнгөрсөн цаг.\n\n-ar (hablar): hablaba, hablabas, hablaba, hablábamos, hablabais, hablaban\n-er / -ir (comer, vivir): comía, comías, comía, comíamos, comíais, comían; vivía, vivías, vivía…\n\nЗөвхөн гурван үйл үг дүрмийн бус:\nser: era, eras, era, éramos, erais, eran\nir: iba, ibas, iba, íbamos, ibais, iban\nver: veía, veías, veía, veíamos, veíais, veían",
        ),
      ),
      text(
        bi("When do we use it?", "Хэзээ хэрэглэх вэ?"),
        bi(
          "1) Habits in the past (Mongolian “-даг байсан”): Cuando era niño, jugaba al fútbol todos los días.\n2) Descriptions of people, places and situations: La casa era grande y tenía un jardín.\n3) Age, time and weather in the past: Tenía diez años. Eran las ocho. Hacía frío.\n\nTypical words: antes, siempre, todos los días, a menudo, de pequeño, cuando era niño/a.",
          "1) Өнгөрсөн дэх зуршил (“-даг байсан”): Cuando era niño, jugaba al fútbol todos los días. (Бага байхдаа өдөр бүр хөл бөмбөг тоглодог байсан.)\n2) Хүн, газар, нөхцөл байдлын дүрслэл: La casa era grande y tenía un jardín. (Байшин том, цэцэрлэгтэй байсан.)\n3) Өнгөрсөн дэх нас, цаг, цаг агаар: Tenía diez años. Eran las ocho. Hacía frío.\n\nТүгээмэл үгс: antes, siempre, todos los días, a menudo, de pequeño, cuando era niño/a.",
        ),
      ),
      note(bi("Yo and él/ella have the same form: yo hablaba = he hablaba. Add the pronoun if it's not clear.", "Yo, él/ella хоёр ижил хэлбэртэй: yo hablaba = él hablaba. Ойлгомжгүй бол төлөөний үгийг нэмж хэлнэ.")),
    ],
    vocabulary: [
      w("cuando era niño", "куандо эра ниньо", "when I was a child", "намайг бага байхад"),
      w("de pequeño", "дэ пэкэньо", "as a child", "бага байхдаа"),
      w("todos los veranos", "тодос лос бэранос", "every summer", "зун бүр"),
      w("a menudo", "а мэнудо", "often", "байнга, ихэвчлэн"),
      w("jugaba", "хугаба", "I/he used to play", "тоглодог байсан"),
      w("vivíamos", "бибиамос", "we used to live", "бид амьдардаг байсан"),
      w("iba", "иба", "I/he used to go", "явдаг байсан"),
      w("era", "эра", "I/he/it was", "байсан"),
      w("tenía", "тэниа", "I/he had", "надад/түүнд байсан"),
    ],
    examples: [
      ex("Cuando era niña, vivía en el campo.", "куандо эра ниньа, бибиа эн эль кампо", "Би бага байхдаа хөдөө амьдардаг байсан."),
      ex("Todos los veranos íbamos al lago Khövsgöl.", "тодос лос бэранос ибамос аль лаго хөвсгөл", "Зун бүр бид Хөвсгөл нуур явдаг байсан."),
      ex("Mi abuelo era muy alto y tenía el pelo blanco.", "ми абуэло эра муй альто и тэниа эль пэло бланко", "Өвөө маань их өндөр, цагаан үстэй байсан."),
      ex("Eran las ocho y hacía frío.", "эран лас очо и асиа фрио", "Найман цаг болж байсан бөгөөд хүйтэн байлаа."),
    ],
    quiz: quiz([
      q("q1", bi("nosotros ___ (hablar), imperfecto", "nosotros ___ (hablar), imperfecto"), [s("hablábamos"), s("hablíamos"), s("hablaban")], 0),
      q("q2", bi("Which verb is irregular in the imperfecto?", "Аль үйл үг imperfecto-д дүрмийн бус вэ?"), [s("comer"), s("ver"), s("vivir")], 1),
      q("q3", s("Cuando era pequeño, ___ al fútbol todos los días."), [s("jugué"), s("juego"), s("jugaba")], 2),
      q("q4", bi("“Tenía diez años” means…", "“Tenía diez años” гэдэг нь…"), [bi("I have ten years", "Надад арван жил бий"), bi("I was ten years old", "Би арван настай байсан"), bi("I will be ten", "Би арван настай болно")], 1),
    ]),
  },
);

const impVsInd = lesson(
  "imperfecto-o-indefinido",
  bi("Imperfecto or indefinido?", "Imperfecto уу, indefinido уу?"),
  bi("Background and description versus finished events.", "Дэвсгэр, дүрслэл ба дууссан үйл явдал."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Scenery and action", "Тайз ба үйлдэл"),
        bi(
          "Think of a story as a play. The imperfecto paints the scenery: what things were like, what was going on, what used to happen. The indefinido moves the story forward: what happened, once, and finished.\n\nHacía sol y la gente paseaba por la calle (scenery). De repente, empezó a llover (event).\n\nAntes iba al cine cada semana (habit). Ayer fui al teatro (one finished event).",
          "Түүхийг жүжиг гэж төсөөлөөрэй. Imperfecto нь тайзны чимэглэл: ямар байсан, юу болж байсан, юу давтагддаг байсныг зурна. Indefinido нь түүхийг урагшлуулна: юу болсон, нэг удаа, дууссан.\n\nHacía sol y la gente paseaba por la calle (нар гэрэлтэж, хүмүүс гудамжаар зугаалж байв — дэвсгэр). De repente, empezó a llover (гэнэт бороо орж эхэлсэн — үйл явдал).\n\nAntes iba al cine cada semana (урьд нь долоо хоног бүр кинонд явдаг байсан — зуршил). Ayer fui al teatro (өчигдөр театрт очсон — нэг удаагийн дууссан үйл).",
        ),
      ),
      text(
        bi("Signal words and verbs that change meaning", "Дохио үгс ба утга нь өөрчлөгддөг үйл үгс"),
        bi(
          "Indefinido: ayer, el año pasado, en 2010, una vez, de repente, de pronto.\nImperfecto: antes, siempre, todos los días, mientras, en aquella época.\n\nSome verbs change meaning:\nconocí = I met (for the first time) / conocía = I knew\nsupe = I found out / sabía = I knew\nquise = I tried / quería = I wanted",
          "Indefinido: ayer, el año pasado, en 2010, una vez, de repente, de pronto.\nImperfecto: antes, siempre, todos los días, mientras, en aquella época.\n\nЗарим үйл үгийн утга өөрчлөгдөнө:\nconocí = би (анх) танилцсан / conocía = би таньдаг байсан\nsupe = би мэдэж авсан / sabía = би мэддэг байсан\nquise = би оролдсон / quería = би хүсч байсан",
        ),
      ),
    ],
    vocabulary: [
      w("de repente", "дэ рэпэнтэ", "suddenly", "гэнэт"),
      w("una vez", "уна бэс", "once, one time", "нэг удаа"),
      w("mientras", "миэнтрас", "while", "…байх зуур"),
      w("antes", "антэс", "before, in the past", "урьд нь"),
      w("en aquella época", "эн акэйя эпока", "at that time", "тэр үед"),
      w("conocí", "коноси", "I met", "би танилцсан"),
      w("conocía", "коносиа", "I knew (someone)", "би таньдаг байсан"),
      w("supe", "супэ", "I found out", "би мэдэж авсан"),
      w("sabía", "сабиа", "I knew", "би мэддэг байсан"),
    ],
    examples: [
      ex("Hacía sol cuando salí de casa.", "асиа соль куандо сали дэ каса", "Намайг гэрээсээ гарахад нар гэрэлтэж байсан."),
      ex("Antes iba al cine cada semana, pero ayer fui al teatro.", "антэс иба аль синэ када сэмана, пэро аейр фуи аль тэатро", "Урьд нь долоо хоног бүр кинонд явдаг байсан, харин өчигдөр театрт очсон."),
      ex("Conocí a mi mujer en 2015.", "коноси а ми мухэр эн дос миль кинсэ", "Би эхнэртэйгээ 2015 онд танилцсан."),
      ex("Yo no sabía la verdad.", "йо но сабиа ла бэрдад", "Би үнэнийг мэдээгүй байсан."),
    ],
    quiz: quiz([
      q("q1", s("Ayer ___ a mis padres."), [s("visité"), s("visitaba"), s("visito")], 0),
      q("q2", bi("Which sentence describes the background?", "Аль өгүүлбэр дэвсгэрийг дүрсэлж байна вэ?"), [s("Llovió mucho el lunes."), s("Llovía y hacía frío."), s("Llegué tarde.")], 1),
      q("q3", bi("“Conocí a Ana” means…", "“Conocí a Ana” гэдэг нь…"), [bi("I knew Ana for a long time", "Би Анаг удаан таньдаг байсан"), bi("I know Ana", "Би Анаг таньдаг"), bi("I met Ana for the first time", "Би Анатай анх танилцсан")], 2),
      q("q4", s("Mientras yo ___, sonó el teléfono."), [s("cociné"), s("cocinaba"), s("cocinaré")], 1),
    ]),
  },
);

const estabaGerundio = lesson(
  "estaba-haciendo-cuando",
  bi("I was doing… when…", "Би … хийж байтал…"),
  bi("Estaba + gerundio for interrupted actions, and the words that tell a story.", "Тасалдсан үйлд estaba + gerundio, түүх ярих холбоос үгс."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("An action in progress", "Үргэлжилж байсан үйл"),
        bi(
          "estar in the imperfecto + gerund = something was in progress: Estaba duchándome cuando llamaste (I was showering when you called). The interruption is in the indefinido.\n\nGerund: -ar → -ando (hablando), -er/-ir → -iendo (comiendo, viviendo). Irregular: leer → leyendo, ir → yendo, dormir → durmiendo, pedir → pidiendo, decir → diciendo.",
          "estar-ын imperfecto + gerundio = ямар нэг зүйл үргэлжилж байсан: Estaba duchándome cuando llamaste (Чамайг залгахад би шүршүүрт орж байсан). Тасалдуулсан үйл нь indefinido-д байна.\n\nGerundio: -ar → -ando (hablando), -er/-ir → -iendo (comiendo, viviendo). Дүрмийн бус: leer → leyendo, ir → yendo, dormir → durmiendo, pedir → pidiendo, decir → diciendo.",
        ),
      ),
      text(
        bi("Telling a story", "Түүх ярих"),
        bi(
          "Un día… (One day…), De repente… (Suddenly…), En ese momento… (At that moment…), Entonces… (Then…), Por eso… (That's why…), Al final… (In the end…).",
          "Un día… (Нэг өдөр…), De repente… (Гэнэт…), En ese momento… (Тэр мөчид…), Entonces… (Тэгээд…), Por eso… (Тийм учраас…), Al final… (Эцэст нь…).",
        ),
      ),
    ],
    vocabulary: [
      w("estaba durmiendo", "эстаба дурмиэндо", "I was sleeping", "би унтаж байсан"),
      w("un día", "ун диа", "one day", "нэг өдөр"),
      w("en ese momento", "эн эсэ момэнто", "at that moment", "тэр мөчид"),
      w("entonces", "энтонсэс", "then, so", "тэгээд, тэгэхэд"),
      w("por eso", "пор эсо", "that's why", "тийм учраас"),
      w("al final", "аль финаль", "in the end", "эцэст нь"),
      w("sonar", "сонар", "to ring", "дуугарах"),
      w("llamar a la puerta", "йамар а ла пуэрта", "to knock at the door", "хаалга тогших"),
    ],
    examples: [
      ex("Estaba durmiendo cuando sonó el teléfono.", "эстаба дурмиэндо куандо соно эль тэлэфоно", "Утас дуугарахад би унтаж байсан."),
      ex("Mientras caminábamos por el parque, empezó a llover.", "миэнтрас каминабамос пор эль паркэ, эмпэсо а йобэр", "Биднийг цэцэрлэгт хүрээлэнгээр алхаж байхад бороо орж эхэлсэн."),
      ex("Un día, de repente, alguien llamó a la puerta.", "ун диа, дэ рэпэнтэ, альгиэн йамо а ла пуэрта", "Нэг өдөр гэнэт хэн нэгэн хаалга тогшсон."),
      ex("Al final todo salió bien.", "аль финаль тодо салио биэн", "Эцэст нь бүх зүйл сайхан болсон."),
    ],
    quiz: quiz([
      q("q1", s("Estaba ___ (leer) un libro."), [s("leendo"), s("leído"), s("leyendo")], 2),
      q("q2", s("Cuando llegaste, yo ___ la cena."), [s("estaba preparando"), s("prepararé"), s("preparo")], 0),
      q("q3", bi("“De repente” means…", "“De repente” гэдэг нь…"), [bi("slowly", "аажмаар"), bi("suddenly", "гэнэт"), bi("finally", "эцэст нь")], 1),
    ]),
  },
);

const habits = lesson(
  "costumbres-antes-y-ahora",
  bi("Then and now: soler, ya no, seguir", "Тэр үе ба одоо: soler, ya no, seguir"),
  bi("Talk about how your habits have changed.", "Зуршил тань хэрхэн өөрчлөгдсөн тухай ярих."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Habits", "Зуршил"),
        bi(
          "soler + infinitive = to usually do. Present: Suelo cenar a las nueve (I usually have dinner at nine). Past (imperfecto): Solía levantarme temprano (I used to get up early).\n\nya no = no longer: Ya no fumo.\nseguir + gerund = still, keep on: Sigo viviendo en Darkhan.\ndejar de + infinitive = to stop doing: Dejé de comer carne.\nempezar a + infinitive = to start doing: Empecé a correr el año pasado.",
          "soler + инфинитив = ихэвчлэн хийдэг. Одоо цаг: Suelo cenar a las nueve (Би ихэвчлэн есөн цагт оройн хоол иддэг). Өнгөрсөн (imperfecto): Solía levantarme temprano (Би эрт босдог байсан).\n\nya no = одоо больсон: Ya no fumo (Би одоо тамхи татахаа больсон).\nseguir + gerundio = одоо ч …сээр байна: Sigo viviendo en Darkhan (Би Дарханд амьдарсаар байна).\ndejar de + инфинитив = …хийхээ болих: Dejé de comer carne (Мах идэхээ больсон).\nempezar a + инфинитив = …хийж эхлэх: Empecé a correr el año pasado (Өнгөрсөн жил гүйж эхэлсэн).",
        ),
      ),
    ],
    vocabulary: [
      w("soler", "солэр", "to usually do", "ихэвчлэн хийдэг"),
      w("solía", "солиа", "I/he used to", "…дэг байсан"),
      w("ya no", "йа но", "no longer", "одоо больсон"),
      w("todavía", "тодабиа", "still", "одоо ч, хараахан"),
      w("seguir + gerundio", "сэгир + хэрундио", "to keep on doing", "…сээр байх"),
      w("dejar de", "дэхар дэ", "to stop (doing)", "…хийхээ болих"),
      w("empezar a", "эмпэсар а", "to start (doing)", "…хийж эхлэх"),
      w("la costumbre", "ла костумбрэ", "habit, custom", "зуршил, заншил"),
    ],
    examples: [
      ex("Antes solía fumar, pero ya no fumo.", "антэс солиа фумар, пэро йа но фумо", "Урьд нь би тамхи татдаг байсан, харин одоо больсон."),
      ex("Mi hermano sigue viviendo en Ulán Bator.", "ми эрмано сигэ бибиэндо эн улан батор", "Ах маань Улаанбаатарт амьдарсаар байгаа."),
      ex("Dejé de comer carne hace dos años.", "дэхэ дэ комэр карнэ асэ дос аньос", "Би хоёр жилийн өмнө мах идэхээ больсон."),
      ex("En verano suelo ir al campo.", "эн бэрано суэло ир аль кампо", "Зун би ихэвчлэн хөдөө явдаг."),
    ],
    quiz: quiz([
      q("q1", bi("“Ya no trabajo allí” means…", "“Ya no trabajo allí” гэдэг нь…"), [bi("I still work there", "Би тэнд ажилласаар байна"), bi("I no longer work there", "Би тэнд ажиллахаа больсон"), bi("I've just started there", "Би тэнд саяхан ажиллаж эхэлсэн")], 1),
      q("q2", s("Antes ___ (soler) correr por las mañanas."), [s("suelo"), s("solí"), s("solía")], 2),
      q("q3", bi("“Sigo estudiando” means…", "“Sigo estudiando” гэдэг нь…"), [bi("I'm still studying", "Би сурсаар байна"), bi("I stopped studying", "Би сурахаа больсон"), bi("I will study", "Би сурна")], 0),
      q("q4", bi("“dejar de + infinitive” means…", "“dejar de + инфинитив” гэдэг нь…"), [bi("to leave something", "ямар нэг юм орхих"), bi("to stop doing", "…хийхээ болих"), bi("to let someone", "хэн нэгнийг зөвшөөрөх")], 1),
    ]),
  },
);

const grandma = lesson(
  "lectura-la-vida-de-mi-abuela",
  bi("Reading: my grandmother's life", "Уншлага: эмээгийн минь амьдрал"),
  bi("A life story that mixes the imperfecto and the indefinido.", "Imperfecto, indefinido хоёрыг хольсон амьдралын түүх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Text", "Эх"),
        bi(
          "Mi abuela Tsetseg nació en 1950 en Arjangai. Su familia era nómada: vivían en una ger y tenían muchos caballos y ovejas. Cada otoño se mudaban a otro valle. Cuando tenía siete años, empezó a ir a la escuela del sum. Allí aprendió a leer y conoció a su mejor amiga. En 1970 se fue a Ulán Bator para estudiar medicina. Mientras estudiaba, trabajaba por las noches en una biblioteca, y allí conoció a mi abuelo. Se casaron en 1975 y tuvieron cuatro hijos. Mi abuela fue médica durante treinta años. Ahora ya no trabaja, pero sigue leyendo todos los días.",
          "Mi abuela Tsetseg nació en 1950 en Arjangai. (Эмээ Цэцэг маань 1950 онд Архангайд төрсөн.)\nSu familia era nómada: vivían en una ger y tenían muchos caballos y ovejas. (Гэр бүл нь нүүдэлчин байсан: гэрт амьдарч, олон адуу хоньтой байжээ.)\nCada otoño se mudaban a otro valle. (Намар болгон өөр хөндий рүү нүүдэг байв.)\nCuando tenía siete años, empezó a ir a la escuela del sum. (Долоон настайдаа сумын сургуульд явж эхэлсэн.)\nAllí aprendió a leer y conoció a su mejor amiga. (Тэнд уншиж сурч, хамгийн дотны найзтайгаа танилцсан.)\nEn 1970 se fue a Ulán Bator para estudiar medicina. (1970 онд анагаах ухаан сурахаар Улаанбаатар явсан.)\nMientras estudiaba, trabajaba por las noches en una biblioteca, y allí conoció a mi abuelo. (Сурч байхдаа орой бүр номын санд ажилладаг байсан бөгөөд тэнд өвөөтэй минь танилцсан.)\nSe casaron en 1975 y tuvieron cuatro hijos. (Тэд 1975 онд гэрлэж, дөрвөн хүүхэдтэй болсон.)\nMi abuela fue médica durante treinta años. (Эмээ маань гучин жил эмч хийсэн.)\nAhora ya no trabaja, pero sigue leyendo todos los días. (Одоо ажиллахаа больсон ч өдөр бүр ном уншсаар байна.)",
        ),
      ),
      text(
        bi("Look at the tenses", "Цагуудыг ажиглаарай"),
        bi(
          "Imperfecto for description and habits: era nómada, vivían, tenían, se mudaban, trabajaba. Indefinido for the events of her life: nació, empezó, aprendió, conoció, se fue, se casaron, tuvieron. Fue médica durante treinta años is indefinido because the period is closed and seen as a whole.",
          "Дүрслэл, зуршилд imperfecto: era nómada, vivían, tenían, se mudaban, trabajaba. Амьдралын үйл явдалд indefinido: nació, empezó, aprendió, conoció, se fue, se casaron, tuvieron. Fue médica durante treinta años нь indefinido, учир нь хугацаа нь дуусч, бүхэлдээ харагдаж байна.",
        ),
      ),
    ],
    vocabulary: [
      w("nació", "насио", "he/she was born", "төрсөн"),
      w("nómada", "номада", "nomadic", "нүүдэлчин"),
      w("mudarse", "мударсэ", "to move (house)", "нүүх"),
      w("el valle", "эль байе", "valley", "хөндий"),
      w("casarse", "касарсэ", "to get married", "гэрлэх"),
      w("tuvieron", "тубиэрон", "they had", "тэд …тэй болсон"),
      w("durante", "дурантэ", "for, during", "…турш, …-ын үед"),
      w("la biblioteca", "ла библиотэка", "library", "номын сан"),
    ],
    examples: [
      ex("Mi abuela nació en 1950.", "ми абуэла насио эн миль новэсиэнтос синкуэнта", "Эмээ маань 1950 онд төрсөн."),
      ex("Cada otoño se mudaban a otro valle.", "када отоньо сэ мудабан а отро байе", "Намар болгон тэд өөр хөндий рүү нүүдэг байв."),
      ex("Se casaron en 1975.", "сэ касарон эн миль новэсиэнтос сэтэнта и синко", "Тэд 1975 онд гэрлэсэн."),
    ],
    quiz: quiz([
      q("q1", bi("Where was the grandmother born?", "Эмээ хаана төрсөн бэ?"), [bi("In Arkhangai", "Архангайд"), bi("In Ulaanbaatar", "Улаанбаатарт"), bi("In a library", "Номын санд")], 0),
      q("q2", bi("What did she do while she was studying?", "Сурч байхдаа тэр юу хийдэг байсан бэ?"), [bi("She lived in a ger", "Гэрт амьдардаг байсан"), bi("She worked as a doctor", "Эмчээр ажилладаг байсан"), bi("She worked at a library at night", "Орой номын санд ажилладаг байсан")], 2),
      q("q3", bi("Why is “vivían en una ger” in the imperfecto?", "“vivían en una ger” яагаад imperfecto-д байгаа вэ?"), [bi("It is a single event", "Нэг удаагийн үйл явдал"), bi("It describes their way of life", "Тэдний амьдралын хэв маягийг дүрсэлж байна"), bi("It is in the future", "Ирээдүйд болох")], 1),
      q("q4", bi("What does she do now?", "Тэр одоо юу хийдэг вэ?"), [bi("She still works as a doctor", "Эмчээр ажилласаар байна"), bi("She moves every autumn", "Намар бүр нүүдэг"), bi("She still reads every day", "Өдөр бүр ном уншсаар байна")], 2),
    ]),
  },
);

/* ───────────── Module 2 — Travel and experiences ───────────── */

const perfecto = lesson(
  "has-estado-alguna-vez",
  bi("Have you ever…? The present perfect", "Чи хэзээ нэгэн цагт …байсан уу? Pretérito perfecto"),
  bi("Talk about experiences with he + participle, ya and todavía no.", "He + participio, ya, todavía no-оор туршлагаа ярих."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Forms", "Хэлбэрүүд"),
        bi(
          "haber (he, has, ha, hemos, habéis, han) + participle.\nParticiple: -ar → -ado (viajado), -er/-ir → -ido (comido, vivido).\nIrregular: hacer → hecho, ver → visto, escribir → escrito, decir → dicho, poner → puesto, volver → vuelto, abrir → abierto, romper → roto.",
          "haber (he, has, ha, hemos, habéis, han) + participio.\nParticipio: -ar → -ado (viajado), -er/-ir → -ido (comido, vivido).\nДүрмийн бус: hacer → hecho, ver → visto, escribir → escrito, decir → dicho, poner → puesto, volver → vuelto, abrir → abierto, romper → roto.",
        ),
      ),
      text(
        bi("Uses", "Хэрэглээ"),
        bi(
          "1) Life experiences, without saying when: ¿Has estado alguna vez en México? — No, nunca he estado allí.\n2) Things in a period that is not over yet (hoy, esta semana, este año): Esta mañana he desayunado tarde.\n3) With ya (already) and todavía no (not yet): Ya he hecho la maleta. Todavía no he comprado los billetes.",
          "1) Хэзээ гэдгийг хэлэхгүйгээр амьдралын туршлага: ¿Has estado alguna vez en México? — No, nunca he estado allí. (Мексикт очиж байсан уу? — Үгүй, хэзээ ч очиж байгаагүй.)\n2) Хараахан дуусаагүй хугацаанд болсон зүйл (hoy, esta semana, este año): Esta mañana he desayunado tarde.\n3) ya (аль хэдийн), todavía no (хараахан …гүй)-тэй: Ya he hecho la maleta. Todavía no he comprado los billetes.",
        ),
      ),
      note(bi("In most of Latin America people often use the indefinido here instead: ¿Ya comiste? Both are correct.", "Латин Америкийн ихэнх оронд энд ихэвчлэн indefinido хэрэглэдэг: ¿Ya comiste? Хоёулаа зөв.")),
    ],
    vocabulary: [
      w("alguna vez", "альгуна бэс", "ever", "хэзээ нэгэн цагт"),
      w("nunca", "нунка", "never", "хэзээ ч"),
      w("ya", "йа", "already", "аль хэдийн"),
      w("todavía no", "тодабиа но", "not yet", "хараахан …гүй"),
      w("he estado", "э эстадо", "I have been", "би очиж байсан"),
      w("he visto", "э бисто", "I have seen", "би харсан"),
      w("he hecho", "э эчо", "I have done/made", "би хийсэн"),
      w("hacer la maleta", "асэр ла малэта", "to pack", "чемодан бэлдэх"),
    ],
    examples: [
      ex("¿Has estado alguna vez en Perú?", "ас эстадо альгуна бэс эн пэру?", "Чи хэзээ нэгэн цагт Перүд очиж байсан уу?"),
      ex("Nunca he visto el mar.", "нунка э бисто эль мар", "Би далай хэзээ ч харж байгаагүй."),
      ex("Ya he hecho la maleta.", "йа э эчо ла малэта", "Би чемоданаа аль хэдийн бэлдчихсэн."),
      ex("Todavía no hemos comprado los billetes.", "тодабиа но эмос компрадо лос бийэтэс", "Бид билетээ хараахан аваагүй байна."),
    ],
    quiz: quiz([
      q("q1", bi("The participle of ver is…", "ver-ийн participio нь…"), [s("veído"), s("visto"), s("vido")], 1),
      q("q2", bi("“¿Has estado alguna vez en Chile?” asks about…", "“¿Has estado alguna vez en Chile?” нь юуны тухай асууж байна вэ?"), [bi("an experience", "туршлага"), bi("a future plan", "ирээдүйн төлөвлөгөө"), bi("a habit", "зуршил")], 0),
      q("q3", bi("“Todavía no he comido” means…", "“Todavía no he comido” гэдэг нь…"), [bi("I've already eaten", "Би аль хэдийн идчихсэн"), bi("I never eat", "Би хэзээ ч иддэггүй"), bi("I haven't eaten yet", "Би хараахан хоол идээгүй байна")], 2),
      q("q4", bi("The participle of escribir is…", "escribir-ийн participio нь…"), [s("escrito"), s("escribido"), s("escribiendo")], 0),
    ]),
  },
);

const pluscuam = lesson(
  "pluscuamperfecto",
  bi("Had done: the pluperfect", "Өмнө нь хийчихсэн байсан: pluscuamperfecto"),
  bi("Había + participle for the past before the past.", "Өнгөрсөн үйлээс ч өмнө болсон үйлд había + participio."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Form and use", "Хэлбэр ба хэрэглээ"),
        bi(
          "haber in the imperfecto (había, habías, había, habíamos, habíais, habían) + participle.\n\nIt tells what had already happened before another past moment:\nCuando llegué a la estación, el tren ya había salido. (First the train left, then I arrived.)\nCompare: Cuando llegué, el tren salió. (The train left just as I arrived.)",
          "haber-ийн imperfecto (había, habías, había, habíamos, habíais, habían) + participio.\n\nӨнгөрсөн өөр нэг мөчөөс өмнө аль хэдийн болчихсон байсан зүйлийг хэлнэ:\nCuando llegué a la estación, el tren ya había salido. (Эхлээд галт тэрэг явсан, дараа нь би ирсэн.)\nХарьцуул: Cuando llegué, el tren salió. (Намайг ирэхэд галт тэрэг яг хөдөлсөн.)",
        ),
      ),
      text(
        bi("First impressions", "Анхны сэтгэгдэл"),
        bi(
          "nunca había + participle is perfect for new experiences on a trip: Nunca había comido algo tan picante (I had never eaten anything so spicy). Nunca había visto tanta gente.",
          "nunca había + participio нь аяллын шинэ туршлагыг хэлэхэд тохиромжтой: Nunca había comido algo tan picante (Би ийм халуун ногоотой юм урьд нь хэзээ ч идэж байгаагүй). Nunca había visto tanta gente (Ийм олон хүн урьд нь харж байгаагүй).",
        ),
      ),
    ],
    vocabulary: [
      w("había salido", "абиа салидо", "had left", "явчихсан байсан"),
      w("ya había", "йа абиа", "had already", "аль хэдийн …чихсан байсан"),
      w("nunca había visto", "нунка абиа бисто", "had never seen", "хэзээ ч харж байгаагүй"),
      w("todavía no había", "тодабиа но абиа", "had not yet", "хараахан …ээгүй байсан"),
      w("olvidar", "олбидар", "to forget", "мартах"),
      w("tan picante", "тан пикантэ", "so spicy", "тийм халуун ногоотой"),
      w("la estación", "ла эстасион", "station", "буудал"),
      w("salir de", "салир дэ", "to leave (a place)", "…-аас гарах"),
    ],
    examples: [
      ex("Cuando llegué a la estación, el tren ya había salido.", "куандо йэгэ а ла эстасион, эль трэн йа абиа салидо", "Намайг буудал дээр очиход галт тэрэг аль хэдийн явчихсан байсан."),
      ex("Nunca había visto una ciudad tan bonita.", "нунка абиа бисто уна сиудад тан бонита", "Ийм гоё хот би урьд нь хэзээ ч харж байгаагүй."),
      ex("No pude entrar porque había olvidado las llaves.", "но пудэ энтрар поркэ абиа олбидадо лас йабэс", "Түлхүүрээ мартчихсан байсан тул би орж чадаагүй."),
      ex("Antes de este viaje, nunca habíamos salido de Mongolia.", "антэс дэ эстэ биахэ, нунка абиамос салидо дэ монголиа", "Энэ аяллаас өмнө бид Монголоос хэзээ ч гарч байгаагүй."),
    ],
    quiz: quiz([
      q("q1", bi("ellos ___ (salir), pluscuamperfecto", "ellos ___ (salir), pluscuamperfecto"), [s("han salido"), s("salieron"), s("habían salido")], 2),
      q("q2", bi("“Cuando llegué, la película ya había empezado.” What happened first?", "“Cuando llegué, la película ya había empezado.” Аль нь түрүүлж болсон бэ?"), [bi("The film started", "Кино эхэлсэн"), bi("I arrived", "Би ирсэн"), bi("Both at the same time", "Хоёулаа зэрэг")], 0),
      q("q3", bi("“Nunca había visto la nieve” means…", "“Nunca había visto la nieve” гэдэг нь…"), [bi("I never see snow", "Би хэзээ ч цас хардаггүй"), bi("I had never seen snow (before then)", "Би (тэр үеэс өмнө) хэзээ ч цас харж байгаагүй"), bi("I will never see snow", "Би хэзээ ч цас харахгүй")], 1),
    ]),
  },
);

const tellTrip = lesson(
  "contar-un-viaje",
  bi("Telling the story of a trip", "Аяллын тухай ярих"),
  bi("Sequence words, al + infinitive and tardar en.", "Дарааллын үгс, al + инфинитив, tardar en."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Putting events in order", "Үйл явдлыг дараалуулах"),
        bi(
          "primero (first), luego / después (then), más tarde (later), al día siguiente (the next day), por fin (at last), al final (in the end).\n\nal + infinitive = when / on doing something: Al llegar al hotel, nos duchamos (When we arrived at the hotel, we had a shower).",
          "primero (эхлээд), luego / después (дараа нь), más tarde (хожим нь), al día siguiente (маргааш нь), por fin (эцэст нь, арай гэж), al final (төгсгөлд нь).\n\nal + инфинитив = …хэрэгт, …-аад: Al llegar al hotel, nos duchamos (Зочид буудалд ирээд бид шүршүүрт орсон).",
        ),
      ),
      text(
        bi("How long did it take?", "Хэр удаан болсон бэ?"),
        bi(
          "tardar + time + en + infinitive: Tardamos doce horas en llegar (It took us twelve hours to get there). ¿Cuánto se tarda en llegar a Toledo? — Una hora en tren.",
          "tardar + хугацаа + en + инфинитив: Tardamos doce horas en llegar (Хүрэхэд бидэнд арван хоёр цаг зарцуулсан). ¿Cuánto se tarda en llegar a Toledo? — Una hora en tren. (Толедо хүрэхэд хэр удах вэ? — Галт тэргээр нэг цаг.)",
        ),
      ),
    ],
    vocabulary: [
      w("primero", "примэро", "first", "эхлээд"),
      w("luego", "луэго", "then", "дараа нь"),
      w("al día siguiente", "аль диа сигиэнтэ", "the next day", "маргааш нь"),
      w("al llegar", "аль йэгар", "on arriving", "ирэхэд, ирээд"),
      w("por fin", "пор фин", "at last", "эцэст нь, арай гэж"),
      w("tardar en", "тардар эн", "to take (time) to", "…хийхэд хугацаа зарцуулах"),
      w("alojarse", "алохарсэ", "to stay (at a hotel)", "буудаллах"),
      w("recorrer", "рэкоррэр", "to travel around", "тойрч аялах"),
    ],
    examples: [
      ex("Al llegar al hotel, dejamos las maletas y salimos a cenar.", "аль йэгар аль отэль, дэхамос лас малэтас и салимос а сэнар", "Зочид буудалд ирээд бид чемоданаа тавиад оройн хоол идэхээр гарсан."),
      ex("Tardamos doce horas en llegar a Madrid.", "тардамос досэ орас эн йэгар а мадрид", "Мадрид хүрэхэд бидэнд арван хоёр цаг зарцуулсан."),
      ex("Al día siguiente recorrimos el centro en bicicleta.", "аль диа сигиэнтэ рэкорримос эль сэнтро эн бисиклэта", "Маргааш нь бид хотын төвөөр дугуйгаар аялсан."),
      ex("Por fin llegamos a Machu Picchu.", "пор фин йэгамос а мачу пикчу", "Эцэст нь бид Мачу Пикчуд хүрсэн."),
    ],
    quiz: quiz([
      q("q1", bi("“Al llegar” means…", "“Al llegar” гэдэг нь…"), [bi("before arriving", "ирэхээс өмнө"), bi("on arriving", "ирэхэд"), bi("after leaving", "гарсны дараа")], 1),
      q("q2", bi("“Tardé dos horas en llegar” means…", "“Tardé dos horas en llegar” гэдэг нь…"), [bi("It took me two hours to get there", "Хүрэхэд надад хоёр цаг зарцуулсан"), bi("I arrived two hours late", "Би хоёр цаг хоцорч ирсэн"), bi("I waited two hours", "Би хоёр цаг хүлээсэн")], 0),
      q("q3", bi("“Al día siguiente” means…", "“Al día siguiente” гэдэг нь…"), [bi("the day before", "өмнөх өдөр нь"), bi("every day", "өдөр бүр"), bi("the next day", "маргааш нь")], 2),
    ]),
  },
);

const travelProblems = lesson(
  "problemas-en-el-viaje",
  bi("Problems on a trip: se me olvidó", "Аяллын асуудал: se me olvidó"),
  bi("Delays, lost luggage and the “accidental se”.", "Хоцролт, алдагдсан ачаа, “санамсаргүй se”."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("It wasn't my fault!", "Би буруугүй!"),
        bi(
          "For accidents Spanish likes to say that the thing did it “to me”: se + me/te/le/nos/os/les + verb. The verb agrees with the thing, not the person.\n\nSe me olvidó el pasaporte (I forgot my passport — it “got forgotten on me”).\nSe me olvidaron las llaves (plural thing → plural verb).\nSe le rompió el móvil (His phone broke).\nSe nos perdió la maleta (We lost our suitcase).",
          "Санамсаргүй болсон зүйлийг испани хэлэнд “тэр юм надад …болчихсон” гэж хэлдэг: se + me/te/le/nos/os/les + үйл үг. Үйл үг нь хүнтэй биш, тухайн зүйлтэй зохицно.\n\nSe me olvidó el pasaporte (Паспортоо мартчихсан).\nSe me olvidaron las llaves (олон тоо → үйл үг олон тоонд).\nSe le rompió el móvil (Түүний утас эвдэрчихсэн).\nSe nos perdió la maleta (Бидний чемодан алга болчихсон).",
        ),
      ),
      note(bi("At the airport: el vuelo tiene retraso (is delayed), está cancelado (cancelled), perder el vuelo (to miss the flight), reclamar (to make a claim).", "Нисэх буудалд: el vuelo tiene retraso (нислэг хоцорч байна), está cancelado (цуцлагдсан), perder el vuelo (нислэгээс хоцрох), reclamar (гомдол гаргах).")),
    ],
    vocabulary: [
      w("se me olvidó", "сэ мэ олбидо", "I forgot (accidentally)", "мартчихсан"),
      w("se me perdió", "сэ мэ пэрдио", "I lost", "алдчихсан, гээчихсэн"),
      w("se me rompió", "сэ мэ ромпио", "it broke on me", "эвдэрчихсэн"),
      w("el retraso", "эль рэтрасо", "delay", "хоцролт"),
      w("cancelado", "кансэладо", "cancelled", "цуцлагдсан"),
      w("perder el vuelo", "пэрдэр эль буэло", "to miss the flight", "нислэгээс хоцрох"),
      w("la tarjeta de embarque", "ла тархэта дэ эмбаркэ", "boarding pass", "суух тасалбар"),
      w("reclamar", "рэкламар", "to make a claim", "гомдол гаргах, нэхэмжлэх"),
    ],
    examples: [
      ex("Se me olvidó el pasaporte en el hotel.", "сэ мэ олбидо эль пасапортэ эн эль отэль", "Би паспортоо зочид буудалд мартчихсан."),
      ex("El vuelo tiene dos horas de retraso.", "эль буэло тиэнэ дос орас дэ рэтрасо", "Нислэг хоёр цаг хоцорч байна."),
      ex("Se nos perdieron las maletas.", "сэ нос пэрдиэрон лас малэтас", "Бидний чемоданууд алга болчихсон."),
      ex("Quiero reclamar, por favor.", "киэро рэкламар, пор фабор", "Би гомдол гаргамаар байна."),
    ],
    quiz: quiz([
      q("q1", bi("“Se me rompió el móvil” means…", "“Se me rompió el móvil” гэдэг нь…"), [bi("My phone broke (by accident)", "Утас маань (санамсаргүй) эвдэрчихсэн"), bi("I broke my phone on purpose", "Би утсаа зориуд эвдэлсэн"), bi("I bought a new phone", "Би шинэ утас авсан")], 0),
      q("q2", s("Se me ___ las llaves."), [s("olvidó"), s("olvidaron"), s("olvidé")], 1),
      q("q3", bi("“retraso” means…", "“retraso” гэдэг нь…"), [bi("refund", "мөнгө буцаалт"), bi("seat", "суудал"), bi("delay", "хоцролт")], 2),
    ]),
  },
);

const airport = lesson(
  "dialogo-en-el-aeropuerto",
  bi("Dialogue: at the airport", "Яриа: нисэх буудалд"),
  bi("Report lost luggage at Madrid airport.", "Мадридын нисэх буудалд алдагдсан ачааны тухай мэдэгдэх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Empleada: Buenas tardes, ¿en qué puedo ayudarle?\nBat: Buenas tardes. He llegado de Estambul hace una hora y mi maleta no ha salido.\nEmpleada: Vaya, lo siento. ¿Me deja su tarjeta de embarque y el resguardo de la maleta?\nBat: Sí, aquí los tiene. En Ulán Bator facturé la maleta directamente hasta Madrid.\nEmpleada: Un momento… Sí, su maleta se quedó en Estambul. Había un problema con la conexión. Llegará mañana en el primer vuelo.\nBat: ¿Mañana? ¡Pero toda mi ropa está en la maleta!\nEmpleada: Lo entiendo. Se la enviaremos al hotel. ¿Me da la dirección? Puede comprar lo básico: la aerolínea le devolverá el dinero si guarda los recibos.\nBat: Vale, muchas gracias.",
          "Empleada: Buenas tardes, ¿en qué puedo ayudarle? (Өдрийн мэнд, танд юугаар туслах вэ?)\nBat: Buenas tardes. He llegado de Estambul hace una hora y mi maleta no ha salido. (Би Истанбулаас нэг цагийн өмнө ирсэн, гэтэл чемодан маань гарч ирээгүй.)\nEmpleada: Vaya, lo siento. ¿Me deja su tarjeta de embarque y el resguardo de la maleta? (Өө, уучлаарай. Суух тасалбар, ачааны баримтаа өгөхгүй юу?)\nBat: Sí, aquí los tiene. En Ulán Bator facturé la maleta directamente hasta Madrid. (За, энд байна. Улаанбаатарт чемоданаа шууд Мадрид хүртэл тушаасан.)\nEmpleada: Un momento… Sí, su maleta se quedó en Estambul. Había un problema con la conexión. Llegará mañana en el primer vuelo. (Түр хүлээгээрэй… Тийм, таны чемодан Истанбулд үлдсэн байна. Дамжин нислэгт асуудал гарсан байсан. Маргааш эхний нислэгээр ирнэ.)\nBat: ¿Mañana? ¡Pero toda mi ropa está en la maleta! (Маргааш уу? Миний бүх хувцас чемодандаа байгаа шүү дээ!)\nEmpleada: Lo entiendo. Se la enviaremos al hotel. ¿Me da la dirección? Puede comprar lo básico: la aerolínea le devolverá el dinero si guarda los recibos. (Ойлгож байна. Бид үүнийг танд зочид буудал руу тань хүргэнэ. Хаягаа өгөхгүй юу? Хамгийн хэрэгтэй зүйлсээ авч болно: баримтаа хадгалвал агаарын тээврийн компани мөнгийг тань буцааж өгнө.)\nBat: Vale, muchas gracias. (За, их баярлалаа.)",
        ),
      ),
    ],
    vocabulary: [
      w("facturar", "фактурар", "to check in (luggage)", "ачаа тушаах"),
      w("el resguardo", "эль рэсгуардо", "receipt, stub", "баримт, тасалбар"),
      w("la conexión", "ла конэксион", "connecting flight", "дамжин нислэг"),
      w("quedarse", "кэдарсэ", "to stay, remain", "үлдэх"),
      w("enviar", "эмбиар", "to send", "илгээх"),
      w("la dirección", "ла дирэксион", "address", "хаяг"),
      w("devolver el dinero", "дэболбэр эль динэро", "to refund", "мөнгө буцааж өгөх"),
      w("guardar los recibos", "гуардар лос рэсибос", "to keep the receipts", "баримтаа хадгалах"),
    ],
    examples: [
      ex("Mi maleta no ha salido.", "ми малэта но а салидо", "Миний чемодан гарч ирээгүй."),
      ex("Su maleta se quedó en Estambul.", "су малэта сэ кэдо эн эстамбуль", "Таны чемодан Истанбулд үлдсэн."),
      ex("Se la enviaremos al hotel.", "сэ ла эмбиарэмос аль отэль", "Бид үүнийг танд зочид буудал руу хүргэнэ."),
    ],
    quiz: quiz([
      q("q1", bi("Where is Bat's suitcase?", "Батын чемодан хаана байна вэ?"), [bi("In Madrid", "Мадридад"), bi("In Istanbul", "Истанбулд"), bi("In Ulaanbaatar", "Улаанбаатарт")], 1),
      q("q2", bi("When will it arrive?", "Хэзээ ирэх вэ?"), [bi("Tomorrow, on the first flight", "Маргааш эхний нислэгээр"), bi("Tonight", "Өнөө орой"), bi("In a week", "Долоо хоногийн дараа")], 0),
      q("q3", bi("What must Bat keep to get his money back?", "Мөнгөө буцааж авахын тулд Бат юуг хадгалах ёстой вэ?"), [bi("His boarding pass", "Суух тасалбараа"), bi("His passport", "Паспортоо"), bi("The receipts", "Баримтуудаа")], 2),
    ]),
  },
);

/* ───────────── Module 3 — The future and hypotheses ───────────── */

const futuro = lesson(
  "futuro-simple",
  bi("The simple future", "Энгийн ирээдүй цаг"),
  bi("Viajaré, comerás, vivirá: plans and predictions.", "Viajaré, comerás, vivirá: төлөвлөгөө ба таамаг."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("One set of endings for all verbs", "Бүх үйл үгэнд нэг ижил нөхцөл"),
        bi(
          "Take the whole infinitive and add: -é, -ás, -á, -emos, -éis, -án.\nviajar → viajaré, viajarás, viajará, viajaremos, viajaréis, viajarán\ncomer → comeré…, vivir → viviré…",
          "Инфинитивыг бүтнээр нь аваад -é, -ás, -á, -emos, -éis, -án нэмнэ.\nviajar → viajaré, viajarás, viajará, viajaremos, viajaréis, viajarán\ncomer → comeré…, vivir → viviré…",
        ),
      ),
      text(
        bi("Future or ir a?", "Futuro уу, ir a уу?"),
        bi(
          "ir a + infinitive is for plans and things that are about to happen: Voy a cenar con Ana. The futuro sounds a bit more distant, formal or certain, and is used for predictions and promises: El año que viene viajaré a Chile. Mañana lloverá en el norte. Te llamaré, te lo prometo.\n\nTime words: mañana, pasado mañana, la semana que viene, el próximo año, dentro de dos años, algún día.",
          "ir a + инфинитив нь төлөвлөгөө, удахгүй болох зүйлд: Voy a cenar con Ana. Futuro нь арай алс, албан ёсны эсвэл итгэлтэй сонсогдох бөгөөд таамаг, амлалтад хэрэглэнэ: El año que viene viajaré a Chile. Mañana lloverá en el norte. Te llamaré, te lo prometo (Чам руу залгана, амлаж байна).\n\nЦагийн үгс: mañana, pasado mañana, la semana que viene, el próximo año, dentro de dos años, algún día.",
        ),
      ),
    ],
    vocabulary: [
      w("el año que viene", "эль аньо кэ биэнэ", "next year", "ирэх жил"),
      w("pasado mañana", "пасадо маньяна", "the day after tomorrow", "нөгөөдөр"),
      w("dentro de", "дэнтро дэ", "in (time from now)", "…-ын дараа"),
      w("algún día", "альгун диа", "some day", "хэзээ нэгэн цагт"),
      w("el próximo mes", "эль проксимо мэс", "next month", "ирэх сар"),
      w("probablemente", "пробаблэмэнтэ", "probably", "магадгүй"),
      w("prometer", "промэтэр", "to promise", "амлах"),
      w("la carrera", "ла каррэра", "university degree", "их сургуулийн мэргэжил"),
    ],
    examples: [
      ex("El año que viene viajaré a Chile.", "эль аньо кэ биэнэ биахарэ а чилэ", "Ирэх жил би Чили рүү аялна."),
      ex("Dentro de dos años terminaré la carrera.", "дэнтро дэ дос аньос тэрминарэ ла каррэра", "Хоёр жилийн дараа би их сургуулиа төгсөнө."),
      ex("Mañana lloverá en el norte.", "маньяна йобэра эн эль нортэ", "Маргааш хойд хэсгээр бороо орно."),
      ex("Algún día aprenderé a bailar salsa.", "альгун диа апрэндэрэ а байлар сальса", "Хэзээ нэгэн цагт би сальса бүжиглэж сурна."),
    ],
    quiz: quiz([
      q("q1", bi("nosotros ___ (vivir), futuro", "nosotros ___ (vivir), futuro"), [s("vivimos"), s("viviríamos"), s("viviremos")], 2),
      q("q2", bi("“dentro de dos años” means…", "“dentro de dos años” гэдэг нь…"), [bi("in two years' time", "хоёр жилийн дараа"), bi("two years ago", "хоёр жилийн өмнө"), bi("for two years", "хоёр жилийн турш")], 0),
      q("q3", bi("ella ___ (comer), futuro", "ella ___ (comer), futuro"), [s("comía"), s("comerá"), s("comeré")], 1),
    ]),
  },
);

const futuroIrr = lesson(
  "futuro-irregular-y-probabilidad",
  bi("Irregular futures and guessing", "Дүрмийн бус ирээдүй цаг ба таамаглал"),
  bi("Tendré, haré, podré… and “Estará en casa” to guess about now.", "Tendré, haré, podré… болон одоогийн талаар таамаглах “Estará en casa”."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Irregular stems", "Дүрмийн бус язгуур"),
        bi(
          "The endings are the same; only the stem changes:\ntener → tendr-, poner → pondr-, salir → saldr-, venir → vendr-\npoder → podr-, saber → sabr-, querer → querr-, haber → habr-\nhacer → har-, decir → dir-\n\ntendré, haré, podré, saldremos, dirán, habrá (there will be).",
          "Нөхцөл нь ижил, зөвхөн язгуур өөрчлөгдөнө:\ntener → tendr-, poner → pondr-, salir → saldr-, venir → vendr-\npoder → podr-, saber → sabr-, querer → querr-, haber → habr-\nhacer → har-, decir → dir-\n\ntendré, haré, podré, saldremos, dirán, habrá (… байх болно).",
        ),
      ),
      text(
        bi("Guessing about the present", "Одоогийн талаар таамаглах"),
        bi(
          "The futuro is also used to guess about now, like Mongolian “…байгаа байх”:\n¿Dónde está Bat? — Estará en el trabajo. (He's probably at work.)\n¿Qué hora es? — Serán las tres. (It must be about three.)\n¿Cuántos años tiene? — Tendrá unos cuarenta.",
          "Futuro-г мөн одоогийн талаар таамаглахад хэрэглэдэг, монголоор “…байгаа байх” гэсэнтэй адил:\n¿Dónde está Bat? — Estará en el trabajo. (Ажил дээрээ байгаа байх.)\n¿Qué hora es? — Serán las tres. (Гурван цаг болж байгаа байх.)\n¿Cuántos años tiene? — Tendrá unos cuarenta. (Дөчөөд настай байх.)",
        ),
      ),
    ],
    vocabulary: [
      w("tendré", "тэндрэ", "I will have", "надад … байх болно"),
      w("haré", "арэ", "I will do/make", "би хийнэ"),
      w("podré", "подрэ", "I will be able to", "би чадна"),
      w("saldré", "сальдрэ", "I will go out/leave", "би гарна"),
      w("diré", "дирэ", "I will say", "би хэлнэ"),
      w("vendrá", "бэндра", "he/she will come", "тэр ирнэ"),
      w("habrá", "абра", "there will be", "… байх болно"),
      w("estará", "эстара", "he/she/it will be; is probably", "байх болно; байгаа байх"),
      w("serán las tres", "сэран лас трэс", "it's probably three o'clock", "гурван цаг болж байгаа байх"),
    ],
    examples: [
      ex("Mañana tendré más tiempo.", "маньяна тэндрэ мас тиэмпо", "Маргааш надад илүү цаг гарна."),
      ex("¿Vendrás a la fiesta?", "бэндрас а ла фиэста?", "Чи үдэшлэгт ирэх үү?"),
      ex("No sé dónde está Bat. Estará en el trabajo.", "но сэ дондэ эста бат. эстара эн эль трабахо", "Бат хаана байгааг мэдэхгүй. Ажил дээрээ байгаа байх."),
      ex("En el futuro habrá más coches eléctricos.", "эн эль футуро абра мас кочэс элэктрикос", "Ирээдүйд цахилгаан машин илүү олон болно."),
    ],
    quiz: quiz([
      q("q1", bi("yo ___ (hacer), futuro", "yo ___ (hacer), futuro"), [s("haré"), s("haceré"), s("hiceré")], 0),
      q("q2", bi("“Serán las diez” means…", "“Serán las diez” гэдэг нь…"), [bi("It was ten o'clock", "Арван цаг болж байсан"), bi("It will be ten tomorrow", "Маргааш арван цаг болно"), bi("It's probably about ten", "Арван цаг болж байгаа байх")], 2),
      q("q3", bi("ellos ___ (poder), futuro", "ellos ___ (poder), futuro"), [s("poderán"), s("podrán"), s("pudieron")], 1),
    ]),
  },
);

const condicional = lesson(
  "condicional",
  bi("Would: the conditional", "…байх байсан: condicional"),
  bi("Polite requests, advice and imagined situations.", "Эелдэг хүсэлт, зөвлөгөө, төсөөлсөн нөхцөл."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Form", "Хэлбэр"),
        bi(
          "Infinitive + -ía, -ías, -ía, -íamos, -íais, -ían: viajaría, comerías, viviría. The irregular stems are the same as in the future: tendría, haría, podría, saldría, vendría, diría, querría, sabría, habría, pondría.",
          "Инфинитив + -ía, -ías, -ía, -íamos, -íais, -ían: viajaría, comerías, viviría. Дүрмийн бус язгуур нь ирээдүй цагийнхтай адил: tendría, haría, podría, saldría, vendría, diría, querría, sabría, habría, pondría.",
        ),
      ),
      text(
        bi("Uses", "Хэрэглээ"),
        bi(
          "1) Politeness: ¿Podría ayudarme? Me gustaría una habitación doble. ¿Te importaría cerrar la ventana?\n2) Advice: Deberías descansar (You should rest). Yo que tú / Yo en tu lugar, iría al médico (If I were you, I'd go to the doctor).\n3) Imagined situations: Con más dinero, viajaría por todo el mundo.",
          "1) Эелдэг байдал: ¿Podría ayudarme? (Надад тусалж болох уу?) Me gustaría una habitación doble. (Хоёр хүний өрөө авмаар байна.) ¿Te importaría cerrar la ventana? (Цонхоо хаавал чамд төвөгтэй юу?)\n2) Зөвлөгөө: Deberías descansar (Чи амрах хэрэгтэй). Yo que tú / Yo en tu lugar, iría al médico (Би чиний оронд байсан бол эмчид очих байсан).\n3) Төсөөлсөн нөхцөл: Con más dinero, viajaría por todo el mundo. (Илүү мөнгөтэй бол дэлхийгээр аялах байсан.)",
        ),
      ),
      note(bi("“Si tuviera dinero, viajaría” (If I had money…) needs the imperfect subjunctive. You will learn it at B2.", "“Si tuviera dinero, viajaría” (Мөнгөтэй байсан бол…) нь imperfecto de subjuntivo шаарддаг. Үүнийг B2 шатанд сурна.")),
    ],
    vocabulary: [
      w("me gustaría", "мэ густариа", "I would like", "би …маар байна"),
      w("podría", "подриа", "could (you/I)", "…чадах уу, болох уу"),
      w("deberías", "дэбэриас", "you should", "чи …ёстой, …хэрэгтэй"),
      w("yo que tú", "йо кэ ту", "if I were you", "би чиний оронд байсан бол"),
      w("yo en tu lugar", "йо эн ту лугар", "in your place", "би чиний оронд"),
      w("¿Te importaría…?", "тэ импортариа…?", "Would you mind…?", "…вал чамд төвөгтэй юу?"),
      w("sería", "сэриа", "it would be", "… байх байсан"),
      w("aceptar", "асэптар", "to accept", "хүлээн авах, зөвшөөрөх"),
    ],
    examples: [
      ex("Me gustaría reservar una mesa para dos.", "мэ густариа рэсэрбар уна мэса пара дос", "Хоёр хүний ширээ захиалмаар байна."),
      ex("¿Podría hablar más despacio, por favor?", "подриа аблар мас дэспасио, пор фабор?", "Та арай удаан ярьж болох уу?"),
      ex("Deberías dormir más.", "дэбэриас дормир мас", "Чи илүү их унтах хэрэгтэй."),
      ex("Yo que tú, aceptaría el trabajo.", "йо кэ ту, асэптариа эль трабахо", "Би чиний оронд байсан бол тэр ажлыг авах байсан."),
    ],
    quiz: quiz([
      q("q1", bi("Which is the most polite?", "Аль нь хамгийн эелдэг вэ?"), [s("Quiero agua."), s("¿Me daría un poco de agua?"), s("¡Dame agua!")], 1),
      q("q2", bi("“Yo que tú…” is used to…", "“Yo que tú…”-г юунд хэрэглэдэг вэ?"), [bi("give advice", "зөвлөгөө өгөх"), bi("talk about the past", "өнгөрсний тухай ярих"), bi("introduce yourself", "өөрийгөө танилцуулах")], 0),
      q("q3", bi("tú ___ (deber), condicional", "tú ___ (deber), condicional"), [s("debes"), s("deberás"), s("deberías")], 2),
      q("q4", bi("yo ___ (decir), condicional", "yo ___ (decir), condicional"), [s("deciría"), s("diría"), s("dijera")], 1),
    ]),
  },
);

const siClauses = lesson(
  "si-tengo-tiempo",
  bi("If I have time…: real conditions", "Цаг гарвал…: бодит нөхцөл"),
  bi("Si + present, and how to say maybe.", "Si + одоо цаг, магадгүй гэж хэлэх арга."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Si + present", "Si + одоо цаг"),
        bi(
          "For real, possible conditions: si + present, then present, future or a command.\nSi tengo tiempo, te llamaré. (If I have time, I'll call you.)\nSi llueve, nos quedamos en casa.\nSi tienes hambre, come algo.\n\nNever use the future after si: ✗ Si tendré tiempo… ✓ Si tengo tiempo…",
          "Бодит, боломжтой нөхцөлд: si + одоо цаг, дараа нь одоо цаг, ирээдүй цаг эсвэл тушаах хэлбэр.\nSi tengo tiempo, te llamaré. (Цаг гарвал чам руу залгана.)\nSi llueve, nos quedamos en casa. (Бороо орвол бид гэртээ үлдэнэ.)\nSi tienes hambre, come algo. (Өлсөж байвал ямар нэг юм ид.)\n\nSi-гийн дараа хэзээ ч ирээдүй цаг хэрэглэхгүй: ✗ Si tendré tiempo… ✓ Si tengo tiempo…",
        ),
      ),
      text(
        bi("Maybe", "Магадгүй"),
        bi(
          "a lo mejor + indicative (very common in speech): A lo mejor vamos a la playa.\nprobablemente / seguramente: Probablemente llegaré tarde.\nseguro que = surely: Seguro que te gusta.",
          "a lo mejor + индикатив (ярианд маш түгээмэл): A lo mejor vamos a la playa. (Магадгүй бид далайн эрэг явна.)\nprobablemente / seguramente: Probablemente llegaré tarde. (Би хоцрох байх.)\nseguro que = гарцаагүй: Seguro que te gusta. (Чамд гарцаагүй таалагдана.)",
        ),
      ),
    ],
    vocabulary: [
      w("si", "си", "if", "хэрэв, …вал"),
      w("a lo mejor", "а ло мэхор", "maybe", "магадгүй"),
      w("seguro que", "сэгуро кэ", "surely", "гарцаагүй"),
      w("seguramente", "сэгурамэнтэ", "most likely", "магадгүй, лав"),
      w("depende", "дэпэндэ", "it depends", "шалтгаална"),
      w("en ese caso", "эн эсэ касо", "in that case", "тэгвэл, тэр тохиолдолд"),
      w("si no", "си но", "otherwise, if not", "тэгэхгүй бол"),
      w("quedarse en casa", "кэдарсэ эн каса", "to stay at home", "гэртээ үлдэх"),
    ],
    examples: [
      ex("Si tengo tiempo, te llamaré esta noche.", "си тэнго тиэмпо, тэ йамарэ эста ночэ", "Цаг гарвал өнөө орой чам руу залгана."),
      ex("Si llueve, nos quedaremos en casa.", "си йуэбэ, нос кэдарэмос эн каса", "Бороо орвол бид гэртээ үлдэнэ."),
      ex("Si tienes hambre, come algo.", "си тиэнэс амбрэ, комэ альго", "Өлсөж байвал ямар нэг юм ид."),
      ex("A lo mejor vamos a la playa el sábado.", "а ло мэхор бамос а ла плайя эль сабадо", "Магадгүй бид бямба гарагт далайн эрэг явна."),
    ],
    quiz: quiz([
      q("q1", bi("Which sentence is correct?", "Аль өгүүлбэр зөв бэ?"), [s("Si tendré dinero, compraré un coche."), s("Si tengo dinero, compraré un coche."), s("Si tenga dinero, compraré un coche.")], 1),
      q("q2", bi("“a lo mejor” means…", "“a lo mejor” гэдэг нь…"), [bi("the best", "хамгийн сайн"), bi("better than", "…-аас дээр"), bi("maybe", "магадгүй")], 2),
      q("q3", s("Si estás cansado, ___ un poco."), [s("descansa"), s("descansaste"), s("descansabas")], 0),
    ]),
  },
);

const world2050 = lesson(
  "lectura-el-mundo-en-2050",
  bi("Reading: the world in 2050", "Уншлага: 2050 оны дэлхий"),
  bi("A short text full of predictions in the futuro.", "Futuro-гоор илэрхийлсэн таамгуудтай богино эх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Text", "Эх"),
        bi(
          "¿Cómo será la vida en 2050? Muchos expertos creen que viviremos más años y que trabajaremos menos horas. Los coches serán eléctricos y muchos no tendrán conductor. Probablemente compraremos casi todo por internet y los robots harán muchas tareas de la casa. Pero también habrá problemas: hará más calor, habrá menos agua en algunos países y las ciudades estarán más llenas. En 2050 yo tendré cincuenta y cinco años. Viviré en el campo, cerca de Ulán Bator, y podré trabajar desde casa. ¿Y tú? ¿Dónde estarás y qué harás?",
          "¿Cómo será la vida en 2050? (2050 онд амьдрал ямар байх бол?)\nMuchos expertos creen que viviremos más años y que trabajaremos menos horas. (Олон шинжээч бид урт наслах, цөөн цаг ажиллах болно гэж үздэг.)\nLos coches serán eléctricos y muchos no tendrán conductor. (Машинууд цахилгаан болж, олонх нь жолоочгүй болно.)\nProbablemente compraremos casi todo por internet y los robots harán muchas tareas de la casa. (Бид бараг бүх юмаа интернэтээр худалдаж авч, робот гэрийн олон ажлыг хийх байх.)\nPero también habrá problemas: hará más calor, habrá menos agua en algunos países y las ciudades estarán más llenas. (Гэхдээ бас асуудал гарна: илүү халуун болж, зарим оронд ус багасч, хотууд улам хөл хөдөлгөөнтэй болно.)\nEn 2050 yo tendré cincuenta y cinco años. (2050 онд би тавин таван настай болно.)\nViviré en el campo, cerca de Ulán Bator, y podré trabajar desde casa. (Улаанбаатарын ойролцоо хөдөө амьдарч, гэрээсээ ажиллаж чадна.)\n¿Y tú? ¿Dónde estarás y qué harás? (Харин чи? Хаана байж, юу хийж байх бол?)",
        ),
      ),
    ],
    vocabulary: [
      w("el experto", "эль экспэрто", "expert", "шинжээч"),
      w("el conductor", "эль кондуктор", "driver", "жолооч"),
      w("las tareas de la casa", "лас тарэас дэ ла каса", "housework", "гэрийн ажил"),
      w("por internet", "пор интэрнэт", "online", "интернэтээр"),
      w("lleno", "йэно", "full, crowded", "дүүрэн"),
      w("desde casa", "дэсдэ каса", "from home", "гэрээсээ"),
      w("hará calor", "ара калор", "it will be hot", "халуун болно"),
      w("cerca de", "сэрка дэ", "near", "…-ын ойролцоо"),
    ],
    examples: [
      ex("¿Cómo será la vida en 2050?", "комо сэра ла бида эн дос миль синкуэнта?", "2050 онд амьдрал ямар байх бол?"),
      ex("Los robots harán muchas tareas de la casa.", "лос роботс аран мучас тарэас дэ ла каса", "Робот гэрийн олон ажлыг хийнэ."),
      ex("Podré trabajar desde casa.", "подрэ трабахар дэсдэ каса", "Би гэрээсээ ажиллаж чадна."),
    ],
    quiz: quiz([
      q("q1", bi("According to the text, cars will be…", "Эхэд дурдсанаар машинууд…"), [bi("more expensive", "илүү үнэтэй"), bi("forbidden in cities", "хотод хориотой"), bi("electric", "цахилгаан")], 2),
      q("q2", bi("Which problem is mentioned?", "Ямар асуудлыг дурдсан бэ?"), [bi("Less water in some countries", "Зарим оронд ус багасах"), bi("No internet", "Интернэтгүй болох"), bi("Fewer robots", "Робот цөөрөх")], 0),
      q("q3", bi("Where will the writer live?", "Зохиогч хаана амьдрах вэ?"), [bi("In the centre of Ulaanbaatar", "Улаанбаатарын төвд"), bi("In the countryside near Ulaanbaatar", "Улаанбаатарын ойролцоо хөдөө"), bi("Abroad", "Гадаадад")], 1),
    ]),
  },
);

/* ───────────── Module 4 — Wishes: the present subjunctive ───────────── */

const subjForms = lesson(
  "presente-de-subjuntivo",
  bi("The present subjunctive: regular forms", "Presente de subjuntivo: дүрмийн хэлбэрүүд"),
  bi("What the subjunctive is and how to build it from the yo form.", "Subjuntivo гэж юу вэ, yo хэлбэрээс хэрхэн үүсгэх вэ."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("What is it?", "Энэ юу вэ?"),
        bi(
          "The subjunctive is a mood, not a tense. It is used for things that are wished, needed, doubted or felt — not simply stated as facts. It usually appears after que, in a second part of the sentence with a different subject: Quiero que vengas (I want you to come).",
          "Subjuntivo бол цаг биш, хэв шинж (mood). Баримт байдлаар шууд хэлэхгүй, харин хүсэж, шаардаж, эргэлзэж, мэдэрч буй зүйлд хэрэглэнэ. Ихэвчлэн que-гийн дараа, өөр өгүүлэгдэхүүнтэй хоёр дахь хэсэгт гардаг: Quiero que vengas (Чамайг ирээсэй гэж хүсэж байна).",
        ),
      ),
      text(
        bi("How to build it", "Хэрхэн үүсгэх вэ"),
        bi(
          "Take the yo form of the present, drop -o, and swap the vowel: -ar verbs take -e, -er/-ir verbs take -a.\nhablar (hablo): hable, hables, hable, hablemos, habléis, hablen\ncomer (como): coma, comas, coma, comamos, comáis, coman\nvivir (vivo): viva, vivas, viva, vivamos, viváis, vivan\n\nIrregular yo forms carry over: tengo → tenga, hago → haga, salgo → salga, digo → diga, vengo → venga, pongo → ponga, conozco → conozca.\nSpelling: buscar → busque, llegar → llegue, empezar → empiece.",
          "Одоо цагийн yo хэлбэрийг аваад -o-г хасаж, эгшгийг солино: -ar үйл үг -e, -er/-ir үйл үг -a авна.\nhablar (hablo): hable, hables, hable, hablemos, habléis, hablen\ncomer (como): coma, comas, coma, comamos, comáis, coman\nvivir (vivo): viva, vivas, viva, vivamos, viváis, vivan\n\nДүрмийн бус yo хэлбэр хадгалагдана: tengo → tenga, hago → haga, salgo → salga, digo → diga, vengo → venga, pongo → ponga, conozco → conozca.\nБичлэг: buscar → busque, llegar → llegue, empezar → empiece.",
        ),
      ),
    ],
    vocabulary: [
      w("hable", "аблэ", "(that) I/he speak", "ярих (subj.)"),
      w("coma", "кома", "(that) I/he eat", "идэх (subj.)"),
      w("viva", "биба", "(that) I/he live", "амьдрах (subj.)"),
      w("tenga", "тэнга", "(that) I/he have", "байх, эзэмших (subj.)"),
      w("haga", "ага", "(that) I/he do", "хийх (subj.)"),
      w("salga", "сальга", "(that) I/he go out", "гарах (subj.)"),
      w("diga", "дига", "(that) I/he say", "хэлэх (subj.)"),
      w("venga", "бэнга", "(that) I/he come", "ирэх (subj.)"),
      w("llegue", "йэгэ", "(that) I/he arrive", "ирэх, хүрэх (subj.)"),
    ],
    examples: [
      ex("Espero que hables con él.", "эспэро кэ аблэс кон эль", "Чамайг түүнтэй ярина гэж найдаж байна."),
      ex("Quiero que vengas mañana.", "киэро кэ бэнгас маньяна", "Чамайг маргааш ирээсэй гэж хүсэж байна."),
      ex("Es importante que comas bien.", "эс импортантэ кэ комас биэн", "Чи сайн хооллох нь чухал."),
      ex("Ojalá llegue a tiempo.", "охала йэгэ а тиэмпо", "Цагтаа ирээсэй."),
    ],
    quiz: quiz([
      q("q1", bi("Subjunctive of hablar (yo)", "hablar-ын subjuntivo (yo)"), [s("hable"), s("habla"), s("hablé")], 0),
      q("q2", bi("Subjunctive of tener (tú)", "tener-ийн subjuntivo (tú)"), [s("tienes"), s("teneas"), s("tengas")], 2),
      q("q3", bi("Subjunctive of comer (nosotros)", "comer-ийн subjuntivo (nosotros)"), [s("comemos"), s("comamos"), s("comimos")], 1),
      q("q4", bi("Subjunctive of llegar (él)", "llegar-ын subjuntivo (él)"), [s("llega"), s("llege"), s("llegue")], 2),
    ]),
  },
);

const subjIrr = lesson(
  "subjuntivo-irregulares",
  bi("Irregular subjunctives", "Дүрмийн бус subjuntivo"),
  bi("Sea, vaya, esté, dé, sepa, haya, and stem-changing verbs.", "Sea, vaya, esté, dé, sepa, haya ба язгуур нь өөрчлөгддөг үйл үгс."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Six verbs to learn by heart", "Цээжлэх зургаан үйл үг"),
        bi(
          "ser → sea, ir → vaya, estar → esté, dar → dé, saber → sepa, haber → haya.\nA trick to remember them: D-I-S-H-E-S (Dar, Ir, Ser, Haber, Estar, Saber).\n\nser: sea, seas, sea, seamos, seáis, sean\nir: vaya, vayas, vaya, vayamos, vayáis, vayan",
          "ser → sea, ir → vaya, estar → esté, dar → dé, saber → sepa, haber → haya.\nЦээжлэх арга: D-I-S-H-E-S (Dar, Ir, Ser, Haber, Estar, Saber).\n\nser: sea, seas, sea, seamos, seáis, sean\nir: vaya, vayas, vaya, vayamos, vayáis, vayan",
        ),
      ),
      text(
        bi("Stem-changing verbs", "Язгуур нь өөрчлөгддөг үйл үгс"),
        bi(
          "They change as in the present, except in nosotros and vosotros: querer → quiera, queramos; poder → pueda, podamos; volver → vuelva, volvamos.\n-ir verbs also change in nosotros/vosotros: pedir → pida, pidamos; dormir → duerma, durmamos; sentir → sienta, sintamos.",
          "Одоо цагийнх шиг өөрчлөгдөх боловч nosotros, vosotros-т өөрчлөгдөхгүй: querer → quiera, queramos; poder → pueda, podamos; volver → vuelva, volvamos.\n-ir үйл үг nosotros/vosotros-т ч өөрчлөгдөнө: pedir → pida, pidamos; dormir → duerma, durmamos; sentir → sienta, sintamos.",
        ),
      ),
    ],
    vocabulary: [
      w("sea", "сэа", "(that) it be", "байх (ser, subj.)"),
      w("vaya", "байя", "(that) I/he go", "явах (subj.)"),
      w("esté", "эстэ", "(that) I/he be", "байх (estar, subj.)"),
      w("dé", "дэ", "(that) I/he give", "өгөх (subj.)"),
      w("sepa", "сэпа", "(that) I/he know", "мэдэх (subj.)"),
      w("haya", "айя", "(that) there be", "байх (haber, subj.)"),
      w("pueda", "пуэда", "(that) I/he can", "чадах (subj.)"),
      w("quiera", "киэра", "(that) I/he want", "хүсэх (subj.)"),
      w("duerma", "дуэрма", "(that) I/he sleep", "унтах (subj.)"),
    ],
    examples: [
      ex("Espero que el examen no sea difícil.", "эспэро кэ эль эксамэн но сэа дифисиль", "Шалгалт хэцүү биш байгаасай гэж найдаж байна."),
      ex("Ojalá haya sol mañana.", "охала айя соль маньяна", "Маргааш нартай байгаасай."),
      ex("Quiero que estés tranquilo.", "киэро кэ эстэс транкило", "Чамайг тайван байгаасай гэж хүсэж байна."),
      ex("Es mejor que vayamos en metro.", "эс мэхор кэ байямос эн мэтро", "Бид метрогоор явсан нь дээр."),
    ],
    quiz: quiz([
      q("q1", bi("Subjunctive of ir (nosotros)", "ir-ийн subjuntivo (nosotros)"), [s("vamos"), s("vayamos"), s("iremos")], 1),
      q("q2", bi("Subjunctive of saber (yo)", "saber-ийн subjuntivo (yo)"), [s("sepa"), s("sabe"), s("supe")], 0),
      q("q3", bi("Subjunctive of dormir (nosotros)", "dormir-ын subjuntivo (nosotros)"), [s("dormimos"), s("duermamos"), s("durmamos")], 2),
    ]),
  },
);

const ojala = lesson(
  "ojala-y-buenos-deseos",
  bi("Ojalá and good wishes", "Ojalá ба сайн сайхныг хүсэх"),
  bi("Wish people well: ¡Que te mejores! ¡Que tengas buen viaje!", "Сайн сайхныг хүсэх: ¡Que te mejores! ¡Que tengas buen viaje!"),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Ojalá and espero que", "Ojalá ба espero que"),
        bi(
          "ojalá (from Arabic, “if God wills”) + subjunctive = I really hope: Ojalá apruebes (I hope you pass).\nespero que + subjunctive: Espero que os guste la comida.\nIf the same person hopes and does, use the infinitive: Espero llegar pronto (I hope to arrive soon) — Espero que llegues pronto (I hope you arrive soon).",
          "ojalá (араб гаралтай, “бурхан зөвшөөрвөл”) + subjuntivo = …аасай: Ojalá apruebes (Шалгалтаа давж гараасай).\nespero que + subjuntivo: Espero que os guste la comida (Хоол та нарт таалагдана гэж найдаж байна).\nНайдаж буй хүн, үйлдэх хүн нэг бол инфинитив: Espero llegar pronto (Удахгүй хүрнэ гэж найдаж байна) — Espero que llegues pronto (Чамайг удахгүй ирнэ гэж найдаж байна).",
        ),
      ),
      text(
        bi("Que + subjunctive: ready-made wishes", "Que + subjuntivo: бэлэн ерөөлүүд"),
        bi(
          "¡Que te mejores! (Get well soon!) ¡Que tengas un buen viaje! (Have a good trip!) ¡Que lo pases bien! (Have fun!) ¡Que aproveche! (Enjoy your meal!) ¡Que descanses! (Rest well!) ¡Que cumplas muchos más! (Many happy returns!) ¡Que seáis muy felices! (to a couple at a wedding).",
          "¡Que te mejores! (Хурдан эдгэрээрэй!) ¡Que tengas un buen viaje! (Сайхан аялаарай!) ¡Que lo pases bien! (Сайхан цагийг өнгөрүүлээрэй!) ¡Que aproveche! (Сайхан хооллоорой!) ¡Que descanses! (Сайхан амраарай!) ¡Que cumplas muchos más! (Олон сайхан төрсөн өдрийг үдээрэй!) ¡Que seáis muy felices! (Хуримын үеэр хосуудад: Аз жаргалтай сайхан амьдраарай!)",
        ),
      ),
    ],
    vocabulary: [
      w("ojalá", "охала", "I hope, if only", "…аасай"),
      w("¡Que te mejores!", "кэ тэ мэхорэс!", "Get well soon!", "Хурдан эдгэрээрэй!"),
      w("¡Que tengas buen viaje!", "кэ тэнгас буэн биахэ!", "Have a good trip!", "Сайхан аялаарай!"),
      w("¡Que lo pases bien!", "кэ ло пасэс биэн!", "Have a good time!", "Сайхан цагийг өнгөрүүлээрэй!"),
      w("¡Que aproveche!", "кэ апробэчэ!", "Enjoy your meal!", "Сайхан хооллоорой!"),
      w("¡Que descanses!", "кэ дэскансэс!", "Rest well!", "Сайхан амраарай!"),
      w("¡Enhorabuena!", "энорабуэна!", "Congratulations!", "Баяр хүргэе!"),
      w("¡Felicidades!", "фэлисидадэс!", "Congratulations! Happy birthday!", "Баяр хүргэе! Төрсөн өдрийн мэнд!"),
      w("aprobar", "апробар", "to pass (an exam)", "шалгалт давах"),
    ],
    examples: [
      ex("Ojalá apruebes el examen.", "охала апруэбэс эль эксамэн", "Шалгалтаа давж гараасай."),
      ex("¡Que tengas un buen viaje!", "кэ тэнгас ун буэн биахэ!", "Сайхан аялаарай!"),
      ex("Espero que os guste la comida mongola.", "эспэро кэ ос густэ ла комида монгола", "Монгол хоол та нарт таалагдана гэж найдаж байна."),
      ex("¡Que te mejores pronto!", "кэ тэ мэхорэс пронто!", "Хурдан эдгэрээрэй!"),
    ],
    quiz: quiz([
      q("q1", bi("What do you say to a friend who is ill?", "Өвчтэй найздаа юу гэж хэлэх вэ?"), [s("¡Que aproveche!"), s("¡Felicidades!"), s("¡Que te mejores!")], 2),
      q("q2", s("Ojalá ___ buen tiempo el domingo."), [s("haga"), s("hace"), s("hizo")], 0),
      q("q3", bi("“Espero llegar pronto”: who arrives?", "“Espero llegar pronto”: хэн ирэх вэ?"), [bi("You", "Чи"), bi("I, the speaker", "Би, ярьж буй хүн"), bi("They", "Тэд")], 1),
    ]),
  },
);

const quieroQue = lesson(
  "quiero-que-vengas",
  bi("I want you to…: quiero que + subjunctive", "Чамайг …аасай гэж хүсэж байна: quiero que + subjuntivo"),
  bi("Wanting, asking and feeling about what others do.", "Бусдын үйлдлийн талаар хүсэх, гуйх, мэдрэх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Two subjects → que + subjunctive", "Хоёр өгүүлэгдэхүүн → que + subjuntivo"),
        bi(
          "After verbs of wanting and influence (querer, preferir, necesitar, pedir, esperar), use que + subjunctive when the second person is different:\nQuiero ir al cine. (I want to go — same person → infinitive)\nQuiero que vayas al cine. (I want you to go — different person → subjunctive)\n\nMongolian does it with “-аасай” or “-хыг хүсэх”: Чамайг ирээсэй гэж хүсэж байна.",
          "Хүсэх, нөлөөлөх утгатай үйл үгийн (querer, preferir, necesitar, pedir, esperar) дараа хоёр дахь хүн өөр бол que + subjuntivo хэрэглэнэ:\nQuiero ir al cine. (Би кинонд явмаар байна — нэг хүн → инфинитив)\nQuiero que vayas al cine. (Чамайг кинонд яваасай гэж хүсэж байна — өөр хүн → subjuntivo)\n\nМонгол хэлэнд “-аасай” эсвэл “-хыг хүсэх”-ээр илэрхийлдэг.",
        ),
      ),
      text(
        bi("Feelings about others", "Бусдын талаарх мэдрэмж"),
        bi(
          "Verbs like gustar also take the subjunctive when someone else does the action: Me alegra que estés aquí (I'm glad you're here). Me molesta que llegues tarde (It annoys me that you're late). Me encanta que me escribas.",
          "gustar төрлийн үйл үгс ч үйлдлийг өөр хүн хийж байвал subjuntivo авна: Me alegra que estés aquí (Чамайг энд байгаад баяртай байна). Me molesta que llegues tarde (Чамайг хоцордог нь намайг бухимдуулдаг). Me encanta que me escribas (Чамайг надад бичдэгт их дуртай).",
        ),
      ),
    ],
    vocabulary: [
      w("querer que", "кэрэр кэ", "to want (someone) to", "…аасай гэж хүсэх"),
      w("preferir que", "прэфэрир кэ", "to prefer that", "…вал илүү дээр гэж үзэх"),
      w("necesitar que", "нэсэситар кэ", "to need (someone) to", "…хэрэгтэй байх"),
      w("pedir que", "пэдир кэ", "to ask (someone) to", "…хийхийг гуйх"),
      w("me alegra que", "мэ алэгра кэ", "I'm glad that", "…д баяртай байна"),
      w("me molesta que", "мэ молэста кэ", "it bothers me that", "…нь намайг бухимдуулдаг"),
      w("me encanta que", "мэ энканта кэ", "I love it that", "…д их дуртай"),
      w("ayudar", "айюдар", "to help", "туслах"),
    ],
    examples: [
      ex("Mis padres quieren que estudie medicina.", "мис падрэс киэрэн кэ эстудиэ мэдисина", "Аав ээж маань намайг анагаах ухаан сураасай гэж хүсдэг."),
      ex("Prefiero que nos veamos el lunes.", "прэфиэро кэ нос бэамос эль лунэс", "Даваа гарагт уулзвал надад илүү тохиромжтой."),
      ex("Te pido que me ayudes.", "тэ пидо кэ мэ айюдэс", "Надад туслаач гэж чамаас гуйж байна."),
      ex("Me alegra que estés aquí.", "мэ алэгра кэ эстэс аки", "Чамайг энд байгаад баяртай байна."),
      ex("Quiero aprender español.", "киэро апрэндэр эспаньоль", "Би испани хэл сурмаар байна."),
    ],
    quiz: quiz([
      q("q1", s("Quiero que tú ___ conmigo."), [s("vienes"), s("vengas"), s("venir")], 1),
      q("q2", bi("“I want to study Spanish”: Quiero ___ español.", "“Би испани хэл сурмаар байна”: Quiero ___ español."), [s("que estudie"), s("estudie"), s("estudiar")], 2),
      q("q3", bi("“Me molesta que…” expresses…", "“Me molesta que…” юуг илэрхийлдэг вэ?"), [bi("annoyance", "бухимдал"), bi("joy", "баяр баясгалан"), bi("a plan", "төлөвлөгөө")], 0),
    ]),
  },
);

const farewell = lesson(
  "conversacion-una-despedida",
  bi("Conversation: a farewell party", "Яриа: үдэлтийн үдэшлэг"),
  bi("Friends wish Sara well before she moves to Mexico.", "Найзууд нь Мексик рүү нүүх гэж буй Сарад сайн сайхныг хүснэ."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Sara: ¡Gracias a todos por venir a mi despedida!\nTuya: ¡Te vamos a echar de menos! ¿Cuándo te vas?\nSara: El lunes. Primero estaré un mes en Ciudad de México y luego empezaré a trabajar en Oaxaca.\nTuya: ¡Qué emoción! Espero que te guste el trabajo y que conozcas a gente maja.\nPablo: Y ojalá no haga demasiado calor… Te recomiendo que pruebes el mole. ¡Está buenísimo!\nSara: ¡Claro! Y quiero que me visitéis. Tenéis casa en Oaxaca.\nTuya: ¡Prometido! ¡Que tengas un buen viaje y que te vaya muy bien!\nSara: ¡Gracias! Os escribiré todas las semanas.",
          "Sara: ¡Gracias a todos por venir a mi despedida! (Үдэлтэнд минь ирсэн бүгдэд баярлалаа!)\nTuya: ¡Te vamos a echar de menos! ¿Cuándo te vas? (Бид чамайгаа санана! Хэзээ явах вэ?)\nSara: El lunes. Primero estaré un mes en Ciudad de México y luego empezaré a trabajar en Oaxaca. (Даваа гарагт. Эхлээд нэг сар Мехико хотод байгаад, дараа нь Оахакад ажиллаж эхэлнэ.)\nTuya: ¡Qué emoción! Espero que te guste el trabajo y que conozcas a gente maja. (Ямар сэтгэл хөдөлгөм юм бэ! Ажил чинь таалагдаж, сайхан хүмүүстэй танилцана гэж найдаж байна.)\nPablo: Y ojalá no haga demasiado calor… Te recomiendo que pruebes el mole. ¡Está buenísimo! (Бас хэт халуун биш байгаасай… Моле амсаж үзэхийг зөвлөж байна. Үнэхээр амттай!)\nSara: ¡Claro! Y quiero que me visitéis. Tenéis casa en Oaxaca. (Мэдээж! Та нарыг над дээр зочлоосой гэж хүсэж байна. Оахакад та нарт буух газар бий.)\nTuya: ¡Prometido! ¡Que tengas un buen viaje y que te vaya muy bien! (Амлалаа! Сайхан аялж, бүх зүйл чинь сайхан бүтээсэй!)\nSara: ¡Gracias! Os escribiré todas las semanas. (Баярлалаа! Та нар руу долоо хоног бүр бичнэ.)",
        ),
      ),
      note(bi("Mole is a famous Mexican sauce, often made with chillies and chocolate. Oaxaca is known as “the land of the seven moles”.", "Моле бол чинжүү, шоколадаар хийдэг Мексикийн алдартай соус. Оахакаг “долоон молегийн нутаг” гэдэг.")),
    ],
    vocabulary: [
      w("la despedida", "ла дэспэдида", "farewell (party)", "үдэлт"),
      w("echar de menos", "эчар дэ мэнос", "to miss (someone)", "санах, бэтгэрэх"),
      w("¡Qué emoción!", "кэ эмосион!", "How exciting!", "Ямар сэтгэл хөдөлгөм вэ!"),
      w("majo / maja", "махо / маха", "nice (people, Spain)", "сайхан, эелдэг (хүн)"),
      w("probar", "пробар", "to try, taste", "амсах, туршиж үзэх"),
      w("¡Prometido!", "промэтидо!", "Promise!", "Амлалаа!"),
      w("que te vaya bien", "кэ тэ байя биэн", "all the best", "бүх зүйл чинь сайхан бүтээсэй"),
      w("visitar", "бизитар", "to visit", "зочлох"),
    ],
    examples: [
      ex("¡Te vamos a echar de menos!", "тэ бамос а эчар дэ мэнос!", "Бид чамайгаа санана!"),
      ex("Te recomiendo que pruebes el mole.", "тэ рэкомиэндо кэ пруэбэс эль молэ", "Моле амсаж үзэхийг зөвлөж байна."),
      ex("Quiero que me visitéis.", "киэро кэ мэ бизитэйс", "Та нарыг над дээр зочлоосой гэж хүсэж байна."),
    ],
    quiz: quiz([
      q("q1", bi("Where will Sara start working?", "Сара хаана ажиллаж эхлэх вэ?"), [bi("In Mexico City", "Мехико хотод"), bi("In Madrid", "Мадридад"), bi("In Oaxaca", "Оахакад")], 2),
      q("q2", bi("What does Pablo recommend?", "Пабло юу зөвлөж байна вэ?"), [bi("To try the mole", "Моле амсаж үзэх"), bi("To learn to dance", "Бүжиглэж сурах"), bi("To travel in winter", "Өвөл аялах")], 0),
      q("q3", bi("“echar de menos” means…", "“echar de menos” гэдэг нь…"), [bi("to throw away", "хаях"), bi("to miss someone", "хэн нэгнийг санах"), bi("to have less", "бага байх")], 1),
    ]),
  },
);

/* ───────────── Module 5 — Health: advice and negative commands ───────────── */

const symptoms = lesson(
  "sintomas-y-enfermedades",
  bi("Symptoms and illnesses", "Шинж тэмдэг ба өвчин"),
  bi("Say what is wrong, how long you've had it, and make an appointment.", "Юу болоод байгаа, хэр удсан тухайгаа хэлж, эмчид цаг авах."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("What's wrong?", "Юу болов?"),
        bi(
          "doler works like gustar: Me duele la cabeza (one thing). Me duelen los pies (plural).\ntener + noun: tengo fiebre, tengo tos, tengo gripe, tengo náuseas.\nestar + adjective: estoy resfriado/a, estoy mareado/a.\nser alérgico/a a…: Soy alérgica a la penicilina.",
          "doler нь gustar шиг ажилладаг: Me duele la cabeza (толгой өвдөж байна — ганц тоо). Me duelen los pies (хөл өвдөж байна — олон тоо).\ntener + нэр үг: tengo fiebre (халуурч байна), tengo tos (ханиалгаж байна), tengo gripe (томуу туссан), tengo náuseas (бөөлжис цутгаж байна).\nestar + тэмдэг нэр: estoy resfriado/a (ханиад хүрсэн), estoy mareado/a (толгой эргэж байна).\nser alérgico/a a…: Soy alérgica a la penicilina (Би пенициллинд харшилтай).",
        ),
      ),
      text(
        bi("For how long?", "Хэр удаж байна?"),
        bi(
          "desde hace + time: Me duele la garganta desde hace tres días.\nllevar + time + con / + gerund: Llevo dos días con fiebre. Llevo una semana tosiendo.",
          "desde hace + хугацаа: Me duele la garganta desde hace tres días (Гурван өдөр хоолой өвдөж байна).\nllevar + хугацаа + con / + gerundio: Llevo dos días con fiebre (Хоёр өдөр халуурч байна). Llevo una semana tosiendo (Долоо хоног ханиалгаж байна).",
        ),
      ),
    ],
    vocabulary: [
      w("me duele", "мэ дуэлэ", "it hurts (me)", "өвдөж байна"),
      w("tener fiebre", "тэнэр фиэбрэ", "to have a fever", "халуурах"),
      w("la tos", "ла тос", "cough", "ханиалга"),
      w("estar resfriado", "эстар рэсфриадо", "to have a cold", "ханиад хүрэх"),
      w("la gripe", "ла грипэ", "flu", "томуу"),
      w("estar mareado", "эстар марэадо", "to feel dizzy", "толгой эргэх"),
      w("ser alérgico a", "сэр алэрхико а", "to be allergic to", "…-д харшилтай байх"),
      w("la receta", "ла рэсэта", "prescription", "жор"),
      w("pedir cita", "пэдир сита", "to make an appointment", "цаг авах"),
      w("la garganta", "ла гарганта", "throat", "хоолой"),
    ],
    examples: [
      ex("Me duele la garganta desde hace tres días.", "мэ дуэлэ ла гарганта дэсдэ асэ трэс диас", "Гурван өдөр хоолой өвдөж байна."),
      ex("Llevo dos días con fiebre.", "йэбо дос диас кон фиэбрэ", "Хоёр өдөр халуурч байна."),
      ex("Soy alérgica a la penicilina.", "сой алэрхика а ла пэнисилина", "Би пенициллинд харшилтай."),
      ex("Quería pedir cita con el médico.", "кэриа пэдир сита кон эль мэдико", "Эмчид цаг авмаар байна."),
    ],
    quiz: quiz([
      q("q1", s("Me ___ los pies."), [s("duele"), s("duelen"), s("duelo")], 1),
      q("q2", bi("“Llevo dos días con fiebre” means…", "“Llevo dos días con fiebre” гэдэг нь…"), [bi("I've had a fever for two days", "Хоёр өдөр халуурч байна"), bi("I had a fever two days ago", "Хоёр өдрийн өмнө халуурсан"), bi("I'll have a fever in two days", "Хоёр өдрийн дараа халуурна")], 0),
      q("q3", bi("At the doctor's, “la receta” is…", "Эмнэлэгт “la receta” гэдэг нь…"), [bi("the waiting room", "хүлээлгийн өрөө"), bi("the pharmacy", "эмийн сан"), bi("the prescription", "жор")], 2),
    ]),
  },
);

const recommendations = lesson(
  "es-importante-que",
  bi("Advice: es importante que, te recomiendo que", "Зөвлөгөө: es importante que, te recomiendo que"),
  bi("Give recommendations with the subjunctive.", "Subjuntivo-оор зөвлөмж өгөх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Impersonal expressions", "Хувь хүнгүй хэллэгүүд"),
        bi(
          "es importante / necesario / mejor / bueno / fundamental + que + subjunctive, when we speak about a specific person:\nEs importante que bebas mucha agua.\nIn general, without a person, use the infinitive: Es importante beber agua.\n\nBut facts take the indicative: Es verdad que… / Es evidente que… / Está claro que… + indicative.",
          "es importante / necesario / mejor / bueno / fundamental + que + subjuntivo, тодорхой хүний тухай ярихад:\nEs importante que bebas mucha agua (Чи их ус уух нь чухал).\nЕрөнхийд нь, хүнгүйгээр бол инфинитив: Es importante beber agua (Ус уух нь чухал).\n\nХарин баримтад индикатив: Es verdad que… / Es evidente que… / Está claro que… + индикатив.",
        ),
      ),
      text(
        bi("Recommending", "Зөвлөх"),
        bi(
          "recomendar / aconsejar + que + subjunctive: Te recomiendo que hagas ejercicio. El médico me aconseja que duerma más.",
          "recomendar / aconsejar + que + subjuntivo: Te recomiendo que hagas ejercicio (Дасгал хийхийг чамд зөвлөж байна). El médico me aconseja que duerma más (Эмч намайг илүү унтахыг зөвлөдөг).",
        ),
      ),
    ],
    vocabulary: [
      w("es importante que", "эс импортантэ кэ", "it's important that", "…нь чухал"),
      w("es necesario que", "эс нэсэсарио кэ", "it's necessary that", "…шаардлагатай"),
      w("es mejor que", "эс мэхор кэ", "it's better that", "…нь дээр"),
      w("recomendar", "рэкомэндар", "to recommend", "зөвлөх"),
      w("aconsejar", "аконсэхар", "to advise", "зөвлөгөө өгөх"),
      w("hacer ejercicio", "асэр эхэрсисио", "to exercise", "дасгал хийх"),
      w("una vida sana", "уна бида сана", "a healthy life", "эрүүл амьдрал"),
      w("el estrés", "эль эстрэс", "stress", "стресс"),
      w("descansar", "дэскансар", "to rest", "амрах"),
    ],
    examples: [
      ex("Es importante que bebas mucha agua.", "эс импортантэ кэ бэбас муча агуа", "Чи их ус уух нь чухал."),
      ex("Te recomiendo que hagas ejercicio tres veces por semana.", "тэ рэкомиэндо кэ агас эхэрсисио трэс бэсэс пор сэмана", "Долоо хоногт гурван удаа дасгал хийхийг зөвлөж байна."),
      ex("Es mejor que no tomes café por la noche.", "эс мэхор кэ но томэс кафэ пор ла ночэ", "Орой кофе уухгүй байсан нь дээр."),
      ex("Es verdad que el estrés es malo para la salud.", "эс бэрдад кэ эль эстрэс эс мало пара ла салуд", "Стресс эрүүл мэндэд муу гэдэг үнэн."),
    ],
    quiz: quiz([
      q("q1", s("Es importante que (tú) ___ bien."), [s("duermes"), s("dormir"), s("duermas")], 2),
      q("q2", bi("Which one takes the indicative?", "Аль нь индикатив авдаг вэ?"), [s("Es verdad que…"), s("Es necesario que…"), s("Es mejor que…")], 0),
      q("q3", s("Te aconsejo que ___ al médico."), [s("vas"), s("vayas"), s("ir")], 1),
    ]),
  },
);

const negImperative = lesson(
  "imperativo-negativo",
  bi("Don't…! The negative imperative", "…бүү хий! Үгүйсгэх тушаах хэлбэр"),
  bi("No comas, no salgas, no se preocupe.", "No comas, no salgas, no se preocupe."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Affirmative tú (review)", "Батлах tú (давталт)"),
        bi(
          "Affirmative tú = the él form of the present: habla, come, escribe. Eight irregulars: ten, haz, pon, sal, ven, di, ve (ir), sé (ser).",
          "Батлах tú хэлбэр = одоо цагийн él хэлбэр: habla, come, escribe. Найман дүрмийн бус: ten, haz, pon, sal, ven, di, ve (ir), sé (ser).",
        ),
      ),
      text(
        bi("Negative = no + subjunctive", "Үгүйсгэх = no + subjuntivo"),
        bi(
          "All negative commands use the subjunctive:\ntú: no hables, no comas, no escribas, no tengas, no hagas, no salgas, no vayas, no seas\nusted: no hable, no coma, no se preocupe\nustedes: no hablen, no coman\nvosotros: no habléis, no comáis\n\nThe usted and ustedes forms are the same in affirmative and negative: ¡Pase! / ¡No pase!",
          "Бүх үгүйсгэх тушаах хэлбэр subjuntivo хэрэглэнэ:\ntú: no hables, no comas, no escribas, no tengas, no hagas, no salgas, no vayas, no seas\nusted: no hable, no coma, no se preocupe\nustedes: no hablen, no coman\nvosotros: no habléis, no comáis\n\nUsted, ustedes хэлбэр батлах, үгүйсгэхэд ижил: ¡Pase! (Ороорой!) / ¡No pase! (Бүү ор!)",
        ),
      ),
    ],
    vocabulary: [
      w("no fumes", "но фумэс", "don't smoke", "тамхи бүү тат"),
      w("no comas", "но комас", "don't eat", "бүү ид"),
      w("no te preocupes", "но тэ прэокупэс", "don't worry", "санаа бүү зов"),
      w("no tengas miedo", "но тэнгас миэдо", "don't be afraid", "бүү ай"),
      w("no salgas", "но сальгас", "don't go out", "гадагшаа бүү гар"),
      w("no hagas", "но агас", "don't do", "бүү хий"),
      w("no vayas", "но байяс", "don't go", "бүү яв"),
      w("no seas", "но сэас", "don't be", "бүү бай"),
      w("no olvides", "но олбидэс", "don't forget", "бүү мартаарай"),
    ],
    examples: [
      ex("No comas tanto azúcar.", "но комас танто асукар", "Ийм их чихэр бүү ид."),
      ex("No salgas sin abrigo, hace frío.", "но сальгас син абриго, асэ фрио", "Хүрэмгүй гадагшаа бүү гар, хүйтэн байна."),
      ex("No tengas miedo.", "но тэнгас миэдо", "Бүү ай."),
      ex("Señora, no se preocupe.", "сэньора, но сэ прэокупэ", "Хатагтай, та бүү санаа зов."),
    ],
    quiz: quiz([
      q("q1", bi("The negative of “come” (tú) is…", "“come” (tú)-гийн үгүйсгэх хэлбэр нь…"), [s("no comas"), s("no come"), s("no comes")], 0),
      q("q2", bi("The negative of “ve” (ir, tú) is…", "“ve” (ir, tú)-гийн үгүйсгэх хэлбэр нь…"), [s("no ve"), s("no vas"), s("no vayas")], 2),
      q("q3", bi("The negative of “haz” is…", "“haz”-ийн үгүйсгэх хэлбэр нь…"), [s("no haces"), s("no hagas"), s("no haz")], 1),
      q("q4", bi("To a stranger (usted): “No ___ aquí, por favor.” (fumar)", "Танихгүй хүнд (usted): “No ___ aquí, por favor.” (fumar)"), [s("fuma"), s("fumes"), s("fume")], 2),
    ]),
  },
);

const imperativePronouns = lesson(
  "imperativo-con-pronombres",
  bi("Commands with pronouns: tómalo / no lo tomes", "Төлөөний үгтэй тушаах хэлбэр: tómalo / no lo tomes"),
  bi("Where pronouns go in positive and negative commands.", "Батлах, үгүйсгэх тушаалд төлөөний үг хаана байрлах вэ."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("After or before?", "Ард уу, урд уу?"),
        bi(
          "Affirmative: the pronoun is attached to the end, and a written accent often appears to keep the stress: toma → tómalo, sienta → siéntate, di → dímelo.\nNegative: the pronoun goes before the verb, as usual: no lo tomes, no te sientes, no me lo digas.\n\nReflexive verbs: acuéstate / no te acuestes; levántese (usted) / no se levante.",
          "Батлах: төлөөний үг үйл үгийн төгсгөлд залгаж бичигдэнэ, өргөлтийг хадгалахын тулд өргөлтийн тэмдэг ихэвчлэн нэмэгдэнэ: toma → tómalo, sienta → siéntate, di → dímelo.\nҮгүйсгэх: төлөөний үг ердийнхөөрөө үйл үгийн өмнө: no lo tomes, no te sientes, no me lo digas.\n\nӨөртөө чиглэсэн үйл үг: acuéstate / no te acuestes (хэвт / бүү хэвт); levántese (usted) / no se levante (бос / бүү бос).",
        ),
      ),
      note(bi("At the doctor's, medicine instructions often use this: Tómese una pastilla cada ocho horas. No la tome con el estómago vacío.", "Эмчийн зааварт үүнийг байнга хэрэглэдэг: Tómese una pastilla cada ocho horas (Найман цаг тутам нэг шахмал уугаарай). No la tome con el estómago vacío (Өлөн үедээ бүү уу).")),
    ],
    vocabulary: [
      w("tómalo", "томало", "take it", "үүнийг уу / ав"),
      w("no lo tomes", "но ло томэс", "don't take it", "үүнийг бүү уу / бүү ав"),
      w("siéntate", "сиэнтатэ", "sit down", "суу"),
      w("no te sientes", "но тэ сиэнтэс", "don't sit down", "бүү суу"),
      w("acuéstate", "акуэстатэ", "lie down, go to bed", "хэвт, унт"),
      w("cuídate", "куидатэ", "take care", "биеэ бодоорой"),
      w("dímelo", "димэло", "tell me (it)", "надад хэлээч"),
      w("la pastilla", "ла пастийя", "pill", "шахмал эм"),
      w("el jarabe", "эль харабэ", "syrup", "сироп"),
    ],
    examples: [
      ex("Tómate esta pastilla después de comer.", "томатэ эста пастийя дэспуэс дэ комэр", "Энэ эмийг хоолны дараа уугаарай."),
      ex("No te levantes todavía.", "но тэ лэбантэс тодабиа", "Одоохондоо бүү бос."),
      ex("¿El jarabe? Tómalo dos veces al día.", "эль харабэ? томало дос бэсэс аль диа", "Сироп уу? Өдөрт хоёр удаа уугаарай."),
      ex("Cuídate mucho.", "куидатэ мучо", "Биеэ сайн бодоорой."),
    ],
    quiz: quiz([
      q("q1", s("No ___ (levantarse, tú) todavía."), [s("levántate"), s("te levantes"), s("te levantas")], 1),
      q("q2", bi("The affirmative of “no lo comas” is…", "“no lo comas”-ийн батлах хэлбэр нь…"), [s("cómelo"), s("lo come"), s("come lo")], 0),
      q("q3", bi("In affirmative commands, pronouns go…", "Батлах тушаалд төлөөний үг…"), [bi("before the verb", "үйл үгийн өмнө"), bi("as a separate word after the verb", "үйл үгийн дараа тусад нь"), bi("attached to the end of the verb", "үйл үгийн төгсгөлд залгаж")], 2),
    ]),
  },
);

const atDoctor = lesson(
  "dialogo-en-la-consulta",
  bi("Dialogue: at the doctor's", "Яриа: эмчийн өрөөнд"),
  bi("Oyun explains her symptoms and gets advice.", "Оюун шинж тэмдгээ тайлбарлаж, зөвлөгөө авна."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Médica: Buenos días. Siéntese, por favor. ¿Qué le pasa?\nOyun: Buenos días, doctora. Desde hace cuatro días me duele mucho la garganta y tengo tos.\nMédica: ¿Tiene fiebre?\nOyun: Anoche tenía treinta y ocho y medio. Y hoy estoy muy cansada.\nMédica: A ver, abra la boca… Sí, tiene la garganta muy inflamada. ¿Es alérgica a algún medicamento?\nOyun: No, a ninguno.\nMédica: Bien. Le voy a recetar un antibiótico. Tómelo cada ocho horas durante siete días. Es importante que lo tome todos los días, aunque ya esté mejor.\nOyun: ¿Puedo ir a trabajar?\nMédica: Le recomiendo que se quede en casa dos o tres días y que beba muchos líquidos. No fume y no tome bebidas frías.\nOyun: Muchas gracias, doctora.\nMédica: De nada. ¡Que se mejore!",
          "Médica: Buenos días. Siéntese, por favor. ¿Qué le pasa? (Өглөөний мэнд. Сууна уу. Танд юу болов?)\nOyun: Buenos días, doctora. Desde hace cuatro días me duele mucho la garganta y tengo tos. (Өглөөний мэнд, эмч ээ. Дөрвөн өдөр хоолой маш их өвдөж, ханиалгаж байна.)\nMédica: ¿Tiene fiebre? (Халуурч байна уу?)\nOyun: Anoche tenía treinta y ocho y medio. Y hoy estoy muy cansada. (Өчигдөр орой гучин найм хагас хэм байсан. Өнөөдөр их ядарч байна.)\nMédica: A ver, abra la boca… Sí, tiene la garganta muy inflamada. ¿Es alérgica a algún medicamento? (За, амаа ангайгаарай… Тийм, хоолой тань их үрэвссэн байна. Ямар нэг эмэнд харшилтай юу?)\nOyun: No, a ninguno. (Үгүй, ямар ч эмэнд харшилгүй.)\nMédica: Bien. Le voy a recetar un antibiótico. Tómelo cada ocho horas durante siete días. Es importante que lo tome todos los días, aunque ya esté mejor. (За. Би танд антибиотик бичиж өгье. Долоо хоногийн турш найман цаг тутам уугаарай. Биеэ сайжирсан ч өдөр бүр уух нь чухал.)\nOyun: ¿Puedo ir a trabajar? (Ажилдаа явж болох уу?)\nMédica: Le recomiendo que se quede en casa dos o tres días y que beba muchos líquidos. No fume y no tome bebidas frías. (Хоёр гурван өдөр гэртээ байж, их шингэн уухыг зөвлөж байна. Тамхи бүү тат, хүйтэн ундаа бүү уу.)\nOyun: Muchas gracias, doctora. (Их баярлалаа, эмч ээ.)\nMédica: De nada. ¡Que se mejore! (Зүгээр. Хурдан эдгэрээрэй!)",
        ),
      ),
    ],
    vocabulary: [
      w("¿Qué le pasa?", "кэ лэ паса?", "What's wrong (with you)?", "Танд юу болов?"),
      w("inflamado", "инфламадо", "swollen, inflamed", "үрэвссэн"),
      w("el medicamento", "эль мэдикамэнто", "medicine", "эм"),
      w("recetar", "рэсэтар", "to prescribe", "эм бичиж өгөх"),
      w("el antibiótico", "эль антибиотико", "antibiotic", "антибиотик"),
      w("cada ocho horas", "када очо орас", "every eight hours", "найман цаг тутам"),
      w("aunque", "аункэ", "even if, although", "…ч гэсэн"),
      w("los líquidos", "лос ликидос", "fluids", "шингэн"),
      w("¡Que se mejore!", "кэ сэ мэхорэ!", "Get well soon! (usted)", "Хурдан эдгэрээрэй!"),
    ],
    examples: [
      ex("¿Es alérgica a algún medicamento?", "эс алэрхика а альгун мэдикамэнто?", "Та ямар нэг эмэнд харшилтай юу?"),
      ex("Tómelo cada ocho horas durante siete días.", "томэло када очо орас дурантэ сиэтэ диас", "Долоо хоногийн турш найман цаг тутам уугаарай."),
      ex("Le recomiendo que se quede en casa.", "лэ рэкомиэндо кэ сэ кэдэ эн каса", "Гэртээ байхыг танд зөвлөж байна."),
    ],
    quiz: quiz([
      q("q1", bi("How long has Oyun had a sore throat?", "Оюуны хоолой хэр удаан өвдөж байна вэ?"), [bi("Two days", "Хоёр өдөр"), bi("Four days", "Дөрвөн өдөр"), bi("A week", "Долоо хоног")], 1),
      q("q2", bi("How often must she take the antibiotic?", "Антибиотикоо хэр давтамжтай уух ёстой вэ?"), [bi("Once a day", "Өдөрт нэг удаа"), bi("Only when it hurts", "Зөвхөн өвдөхөд"), bi("Every eight hours", "Найман цаг тутам")], 2),
      q("q3", bi("What does the doctor recommend?", "Эмч юу зөвлөж байна вэ?"), [bi("Stay at home and drink a lot of fluids", "Гэртээ байж, их шингэн уух"), bi("Go to work as usual", "Ердийнхөөрөө ажилдаа явах"), bi("Drink cold drinks", "Хүйтэн ундаа уух")], 0),
    ]),
  },
);

export const spanishB1Part1: Module[] = [
  mod(1, "historias-de-vida", bi("Life stories", "Амьдралын түүх"), bi("The imperfecto and the indefinido together: habits, descriptions and events.", "Imperfecto, indefinido хамтдаа: зуршил, дүрслэл, үйл явдал."), [imperfecto, impVsInd, estabaGerundio, habits, grandma]),
  mod(2, "viajes-y-experiencias", bi("Travel and experiences", "Аялал ба туршлага"), bi("The present perfect, the pluperfect, telling a trip and solving problems.", "Pretérito perfecto, pluscuamperfecto, аялал ярих, асуудал шийдэх."), [perfecto, pluscuam, tellTrip, travelProblems, airport]),
  mod(3, "el-futuro-y-las-hipotesis", bi("The future and hypotheses", "Ирээдүй ба таамаглал"), bi("The futuro simple, the condicional and real conditions with si.", "Futuro simple, condicional, si-тэй бодит нөхцөл."), [futuro, futuroIrr, condicional, siClauses, world2050]),
  mod(4, "deseos-y-subjuntivo", bi("Wishes: the subjunctive", "Хүсэл: subjuntivo"), bi("Form the present subjunctive and use it for wishes and wanting others to do things.", "Presente de subjuntivo үүсгэж, хүсэл ерөөл, бусдаас хүсэхэд хэрэглэх."), [subjForms, subjIrr, ojala, quieroQue, farewell]),
  mod(5, "la-salud", bi("Health and well-being", "Эрүүл мэнд"), bi("Symptoms, recommendations with the subjunctive and negative commands.", "Шинж тэмдэг, subjuntivo-той зөвлөмж, үгүйсгэх тушаах хэлбэр."), [symptoms, recommendations, negImperative, imperativePronouns, atDoctor]),
];
