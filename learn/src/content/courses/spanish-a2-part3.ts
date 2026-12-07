import type { Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";
import { mod } from "./a2-common";

/* Spanish — A2, modules 6–10, for Mongolian speakers. DRAFT, unpublished until reviewed by a Spanish teacher. */

/* ───────────────────────── Module 6: Home and daily life ───────────────────────── */

const myHome = lesson(
  "mi-casa",
  bi("My home", "Миний гэр"),
  bi("Rooms and furniture; hay vs está.", "Өрөө ба тавилга; hay ба está."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Rooms and furniture", "Өрөө ба тавилга"),
        bi(
          "el piso (flat; LatAm: el departamento / el apartamento), la casa (house), el salón (living room; LatAm: la sala), la cocina (kitchen), el dormitorio (bedroom; LatAm: la recámara in Mexico), el baño (bathroom), el balcón, la terraza.\n\nla cama (bed), el sofá, la mesa (table), la silla (chair), el armario (wardrobe), la estantería (shelves), la nevera (fridge; LatAm: el refrigerador), la lavadora (washing machine).",
          "el piso (байр; Латин Америкт el departamento / el apartamento), la casa (байшин), el salón (зочны өрөө; Латин Америкт la sala), la cocina (гал тогоо), el dormitorio (унтлагын өрөө; Мексикт la recámara), el baño (угаалгын өрөө), el balcón (тагт), la terraza (дэнж).\n\nla cama (ор), el sofá (буйдан), la mesa (ширээ), la silla (сандал), el armario (хувцасны шүүгээ), la estantería (тавиур), la nevera (хөргөгч; Латин Америкт el refrigerador), la lavadora (угаалгын машин).",
        ),
      ),
      text(
        bi("hay or está?", "hay юу, está юу?"),
        bi(
          "hay = there is / there are, for something new or not specific (with un, una, unos, numbers or nothing): En mi piso hay dos dormitorios. ¿Hay lavadora?\n\nestá / están = is / are (located), for a specific, known thing (with el, la, mi…): La cocina está a la derecha. Mis libros están en la estantería.",
          "hay = … байна (шинэ, тодорхой бус зүйл; un, una, unos, тоо эсвэл гишүүнгүй): En mi piso hay dos dormitorios (Манай байранд хоёр унтлагын өрөө бий). ¿Hay lavadora? (Угаалгын машин байгаа юу?)\n\nestá / están = (хаана) байрлаж байна, тодорхой, мэдэгдэж буй зүйлд (el, la, mi… хамт): La cocina está a la derecha (Гал тогоо баруун талд байгаа). Mis libros están en la estantería (Миний номууд тавиур дээр байгаа).",
        ),
      ),
    ],
    vocabulary: [
      w("el piso", "эль писо", "flat; floor", "байр; давхар"),
      w("el salón", "эль салон", "living room", "зочны өрөө"),
      w("la cocina", "ла косина", "kitchen", "гал тогоо"),
      w("el dormitorio", "эль дормиторио", "bedroom", "унтлагын өрөө"),
      w("el baño", "эль баньо", "bathroom", "угаалгын өрөө"),
      w("la cama", "ла кама", "bed", "ор"),
      w("el armario", "эль армарио", "wardrobe, cupboard", "шүүгээ"),
      w("la nevera", "ла нэбэра", "fridge", "хөргөгч"),
      w("hay", "ай", "there is / are", "… байна"),
    ],
    examples: [
      ex("Mi piso tiene tres habitaciones y un balcón.", "ми писо тиэнэ трэс абитасионэс и ун балкон", "Манай байр гурван өрөө, нэг тагттай."),
      ex("En la cocina hay una mesa pequeña.", "эн ла косина ай уна мэса пэкэнья", "Гал тогоонд жижиг ширээ бий."),
      ex("El baño está al final del pasillo.", "эль баньо эста аль финаль дэль пасийо", "Угаалгын өрөө коридорын төгсгөлд байгаа."),
      ex("Vivo en un quinto piso sin ascensor.", "бибо эн ун кинто писо син асэнсор", "Би лифтгүй тавдугаар давхарт амьдардаг."),
    ],
    quiz: quiz([
      q("q1", bi("En el salón ___ un sofá grande.", "En el salón ___ un sofá grande."), [bi("hay", "hay"), bi("está", "está"), bi("es", "es")], 0),
      q("q2", bi("La nevera ___ en la cocina.", "La nevera ___ en la cocina."), [bi("hay", "hay"), bi("es", "es"), bi("está", "está")], 2),
      q("q3", bi("“el dormitorio” is…", "“el dormitorio” нь…"), [bi("the dining room", "хоолны өрөө"), bi("the bedroom", "унтлагын өрөө"), bi("the garage", "гараж")], 1),
    ]),
  },
);

const housework = lesson(
  "las-tareas-de-casa",
  bi("Housework", "Гэрийн ажил"),
  bi("Chores and who does what: me toca, tener que, siempre / nunca.", "Гэрийн ажил, хэн юу хийх: me toca, tener que, siempre / nunca."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Chores", "Гэрийн ажил"),
        bi(
          "hacer la cama (make the bed), hacer la compra (do the food shopping), poner la lavadora (put the washing on), tender la ropa (hang out the washing), planchar (iron), fregar los platos (wash up; LatAm: lavar los platos), barrer (sweep), pasar la aspiradora (vacuum), limpiar el baño, sacar la basura (take out the rubbish), cocinar.",
          "hacer la cama (ороо засах), hacer la compra (хүнсээ худалдаж авах), poner la lavadora (угаалгын машин ажиллуулах), tender la ropa (хувцас өлгөж хатаах), planchar (индүүдэх), fregar los platos (аяга таваг угаах; Латин Америкт lavar los platos), barrer (шүүрдэх), pasar la aspiradora (тоос сорох), limpiar el baño (угаалгын өрөө цэвэрлэх), sacar la basura (хог гаргах), cocinar (хоол хийх).",
        ),
      ),
      text(
        bi("Who does what?", "Хэн юу хийдэг вэ?"),
        bi(
          "me toca + infinitive = it's my turn to: Hoy me toca fregar los platos. ¿A quién le toca sacar la basura?\n\nyo me encargo de… = I take care of…: Yo me encargo de la compra.\n\nWith frequency words: Siempre hago la cama. Nunca plancho. Mi hermano pasa la aspiradora los sábados.",
          "me toca + үндсэн хэлбэр = …-х ээлж минь: Hoy me toca fregar los platos (Өнөөдөр аяга таваг угаах миний ээлж). ¿A quién le toca sacar la basura? (Хог гаргах хэний ээлж вэ?)\n\nyo me encargo de… = …-ыг би хариуцна: Yo me encargo de la compra (Хүнсний худалдан авалтыг би хариуцна).\n\nДавтамжийн үгтэй: Siempre hago la cama (Би үргэлж ороо засдаг). Nunca plancho (Би хэзээ ч индүүддэггүй). Mi hermano pasa la aspiradora los sábados (Ах маань бямба гараг бүр тоос сорогчоор цэвэрлэдэг).",
        ),
      ),
      note(bi("“hacer la compra” = food shopping for the home; “ir de compras” = shopping for fun (clothes etc.).", "“hacer la compra” = гэрийн хүнс авах; “ir de compras” = зугаацаж дэлгүүр хэсэх (хувцас гэх мэт).")),
    ],
    vocabulary: [
      w("las tareas de casa", "лас тарэас дэ каса", "housework", "гэрийн ажил"),
      w("hacer la compra", "асэр ла компра", "to do the food shopping", "хүнс худалдаж авах"),
      w("fregar los platos", "фрэгар лос платос", "to wash up", "аяга таваг угаах"),
      w("poner la lavadora", "понэр ла лабадора", "to put the washing on", "угаалгын машин ажиллуулах"),
      w("planchar", "планчар", "to iron", "индүүдэх"),
      w("pasar la aspiradora", "пасар ла аспирадора", "to vacuum", "тоос сорох"),
      w("sacar la basura", "сакар ла басура", "to take out the rubbish", "хог гаргах"),
      w("me toca", "мэ тока", "it's my turn", "миний ээлж"),
      w("limpiar", "лимпиар", "to clean", "цэвэрлэх"),
    ],
    examples: [
      ex("Hoy te toca a ti sacar la basura.", "ой тэ тока а ти сакар ла басура", "Өнөөдөр хог гаргах чиний ээлж."),
      ex("Los domingos limpiamos toda la casa.", "лос доминьгос лимпиамос тода ла каса", "Ням гараг бүр бид гэрээ бүхэлд нь цэвэрлэдэг."),
      ex("Yo cocino y mi marido friega los platos.", "йо косино и ми маридо фриэга лос платос", "Би хоол хийдэг, нөхөр маань аяга таваг угаадаг."),
      ex("Tengo que poner la lavadora.", "тэнго кэ понэр ла лабадора", "Би угаалгын машин ажиллуулах ёстой."),
    ],
    quiz: quiz([
      q("q1", bi("“It's my turn to cook” is…", "“Хоол хийх миний ээлж” нь…"), [bi("Me gusta cocinar.", "Me gusta cocinar."), bi("Me toca cocinar.", "Me toca cocinar."), bi("Tengo cocinar.", "Tengo cocinar.")], 1),
      q("q2", bi("“hacer la compra” means…", "“hacer la compra” гэдэг нь…"), [bi("to do the food shopping", "хүнс худалдаж авах"), bi("to sell things", "юм зарах"), bi("to pay a bill", "төлбөр төлөх")], 0),
      q("q3", bi("“sacar la basura” means…", "“sacar la basura” гэдэг нь…"), [bi("to sweep the floor", "шал шүүрдэх"), bi("to iron clothes", "хувцас индүүдэх"), bi("to take out the rubbish", "хог гаргах")], 2),
    ]),
  },
);

const routine = lesson(
  "mi-rutina-diaria",
  bi("My daily routine", "Миний өдөр"),
  bi("Reflexive verbs and estar + gerundio.", "Өөрийн хэвийн үйл үг ба estar + gerundio."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Reflexive verbs", "Өөрийн хэвийн үйл үг"),
        bi(
          "Many routine verbs are reflexive: the pronoun me, te, se, nos, os, se goes before the verb.\n\nlevantarse: me levanto, te levantas, se levanta, nos levantamos, os levantáis, se levantan.\n\ndespertarse (e → ie): me despierto (I wake up), ducharse (shower), vestirse (e → i: me visto, get dressed), acostarse (o → ue: me acuesto, go to bed).\n\nMe despierto a las siete, me ducho, desayuno y salgo de casa a las ocho. Por la noche ceno a las nueve y me acuesto a las once y media.",
          "Өдөр тутмын олон үйл үг өөрийн хэвийн байдаг: me, te, se, nos, os, se төлөөний үг үйл үгийн өмнө ордог.\n\nlevantarse (босох): me levanto, te levantas, se levanta, nos levantamos, os levantáis, se levantan.\n\ndespertarse (e → ie): me despierto (сэрэх), ducharse (шүршүүрт орох), vestirse (e → i: me visto, хувцаслах), acostarse (o → ue: me acuesto, унтахаар хэвтэх).\n\nMe despierto a las siete, me ducho, desayuno y salgo de casa a las ocho (Долоон цагт сэрээд, шүршүүрт орж, өглөөний цайгаа уугаад, найман цагт гэрээсээ гардаг). Por la noche ceno a las nueve y me acuesto a las once y media (Орой есөн цагт оройн хоол идээд, арван нэг хагаст унтдаг).",
        ),
      ),
      text(
        bi("estar + gerundio: right now", "estar + gerundio: яг одоо"),
        bi(
          "To say what is happening at this moment use estar + gerundio.\n\n-ar → -ando: trabajar → trabajando; -er/-ir → -iendo: comer → comiendo, escribir → escribiendo.\nIrregular: leer → leyendo, dormir → durmiendo, vestirse → vistiéndose.\n\n¿Qué estás haciendo? — Estoy cocinando. Los niños están durmiendo. Ahora mismo me estoy duchando (or: estoy duchándome).",
          "Яг одоо болж буй үйлийг estar + gerundio-оор хэлнэ.\n\n-ar → -ando: trabajar → trabajando; -er/-ir → -iendo: comer → comiendo, escribir → escribiendo.\nДүрмийн бус: leer → leyendo, dormir → durmiendo, vestirse → vistiéndose.\n\n¿Qué estás haciendo? (Чи юу хийж байна?) — Estoy cocinando (Хоол хийж байна). Los niños están durmiendo (Хүүхдүүд унтаж байна). Ahora mismo me estoy duchando / estoy duchándome (Яг одоо шүршүүрт орж байна).",
        ),
      ),
      note(bi("Spanish meal times are late: lunch (la comida) around 14:00–15:00, dinner (la cena) around 21:00–22:00. In Latin America they are usually earlier.", "Испанид хоолны цаг оройтуу: өдрийн хоол (la comida) 14:00–15:00 орчим, оройн хоол (la cena) 21:00–22:00 орчим. Латин Америкт ихэвчлэн эрт.")),
    ],
    vocabulary: [
      w("despertarse", "дэспэртарсэ", "to wake up", "сэрэх"),
      w("levantarse", "лэбантарсэ", "to get up", "босох"),
      w("ducharse", "дучарсэ", "to have a shower", "шүршүүрт орох"),
      w("vestirse", "бэстирсэ", "to get dressed", "хувцаслах"),
      w("desayunar", "дэсайюнар", "to have breakfast", "өглөөний цай уух"),
      w("acostarse", "акостарсэ", "to go to bed", "унтахаар хэвтэх"),
      w("estoy trabajando", "эстой трабахандо", "I'm working (now)", "би (одоо) ажиллаж байна"),
      w("durmiendo", "дурмиэндо", "sleeping", "унтаж байгаа"),
      w("ahora mismo", "аора мисмо", "right now", "яг одоо"),
    ],
    examples: [
      ex("Me levanto a las siete menos cuarto.", "мэ лэбанто а лас сиэтэ мэнос куарто", "Би долоон цаг болохоос арван таван минутын өмнө босдог."),
      ex("Mi hija se viste muy rápido.", "ми иха сэ бистэ муй рапидо", "Охин маань их хурдан хувцасладаг."),
      ex("¿Qué estás haciendo? — Estoy leyendo.", "кэ эстас асиэндо? — эстой лэйендо", "Чи юу хийж байна? — Ном уншиж байна."),
      ex("No puedo hablar, estamos comiendo.", "но пуэдо аблар, эстамос комиэндо", "Ярьж чадахгүй нь, бид хоол идэж байна."),
    ],
    quiz: quiz([
      q("q1", bi("Yo ___ a las once (acostarse).", "Yo ___ a las once (acostarse)."), [bi("me acosto", "me acosto"), bi("me acuesto", "me acuesto"), bi("se acuesta", "se acuesta")], 1),
      q("q2", bi("Gerundio of leer:", "leer-ийн gerundio:"), [bi("leyendo", "leyendo"), bi("leiendo", "leiendo"), bi("leando", "leando")], 0),
      q("q3", bi("“The children are sleeping” is…", "“Хүүхдүүд унтаж байна” нь…"), [bi("Los niños son durmiendo.", "Los niños son durmiendo."), bi("Los niños duermen ayer.", "Los niños duermen ayer."), bi("Los niños están durmiendo.", "Los niños están durmiendo.")], 2),
      q("q4", bi("Nosotros ___ a las siete (levantarse).", "Nosotros ___ a las siete (levantarse)."), [bi("nos levantamos", "nos levantamos"), bi("se levantamos", "se levantamos"), bi("levantamos nos", "levantamos nos")], 0),
    ]),
  },
);

const renting = lesson(
  "alquilar-un-piso",
  bi("Renting a flat", "Байр түрээслэх"),
  bi("Ads, rent and bills.", "Зар, түрээс, төлбөр."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Reading an ad", "Зар унших"),
        bi(
          "Se alquila piso = Flat for rent. Typical ad: “Se alquila piso de 70 m², 2 dormitorios, amueblado, exterior, 3.º con ascensor, cerca del metro. 850 €/mes + gastos. Fianza: un mes.”\n\namueblado = furnished, exterior = facing the street (with light), interior = facing the inner courtyard, gastos = bills (water, electricity, gas), la fianza = deposit, el contrato = contract, el casero / la casera = landlord / landlady (formal: el propietario).",
          "Se alquila piso = Байр түрээслүүлнэ. Ердийн зар: “Se alquila piso de 70 m², 2 dormitorios, amueblado, exterior, 3.º con ascensor, cerca del metro. 850 €/mes + gastos. Fianza: un mes.” (70 м² байр, 2 унтлагын өрөө, тавилгатай, гудамж руу харсан, лифттэй 3-р давхар, метроны ойролцоо. Сард 850 € + төлбөр. Барьцаа: нэг сар.)\n\namueblado = тавилгатай, exterior = гудамж руу харсан (гэрэлтэй), interior = дотор хашаа руу харсан, gastos = ашиглалтын төлбөр (ус, цахилгаан, хий), la fianza = барьцаа мөнгө, el contrato = гэрээ, el casero / la casera = байрны эзэн (албан ёсоор: el propietario).",
        ),
      ),
      text(
        bi("Asking questions", "Асуулт асуух"),
        bi(
          "¿Los gastos están incluidos? = Are bills included?\n¿Se admiten mascotas? = Are pets allowed?\n¿Cuándo puedo ver el piso? = When can I see the flat?\n¿Para cuánto tiempo es el contrato? = How long is the contract?\n¿Está libre ya? = Is it available now?",
          "¿Los gastos están incluidos? = Ашиглалтын төлбөр багтсан уу?\n¿Se admiten mascotas? = Тэжээвэр амьтан байлгаж болох уу?\n¿Cuándo puedo ver el piso? = Байрыг хэзээ үзэж болох вэ?\n¿Para cuánto tiempo es el contrato? = Гэрээ хэр хугацаатай вэ?\n¿Está libre ya? = Одоо сул байгаа юу?",
        ),
      ),
    ],
    vocabulary: [
      w("alquilar", "алькилар", "to rent", "түрээслэх"),
      w("el alquiler", "эль алькилэр", "rent", "түрээсийн төлбөр"),
      w("amueblado", "амуэбладо", "furnished", "тавилгатай"),
      w("los gastos", "лос гастос", "bills", "ашиглалтын төлбөр"),
      w("la fianza", "ла фианса", "deposit", "барьцаа мөнгө"),
      w("el contrato", "эль контрато", "contract", "гэрээ"),
      w("el ascensor", "эль асэнсор", "lift", "лифт"),
      w("el barrio", "эль баррио", "neighbourhood", "хороолол"),
      w("el vecino / la vecina", "эль бэсино / ла бэсина", "neighbour", "хөрш"),
    ],
    examples: [
      ex("Busco un piso amueblado en el centro.", "буско ун писо амуэбладо эн эль сэнтро", "Төвд тавилгатай байр хайж байна."),
      ex("El alquiler es de setecientos euros al mes.", "эль алькилэр эс дэ сэтэсиэнтос эурос аль мэс", "Түрээс сард долоон зуун евро."),
      ex("¿Los gastos están incluidos?", "лос гастос эстан инклуидос?", "Ашиглалтын төлбөр багтсан уу?"),
      ex("Mis vecinos son muy simpáticos.", "мис бэсинос сон муй симпатикос", "Хөршүүд маань их найрсаг."),
    ],
    quiz: quiz([
      q("q1", bi("“Se alquila” means…", "“Se alquila” гэдэг нь…"), [bi("For sale", "Зарна"), bi("Closed", "Хаалттай"), bi("For rent", "Түрээслүүлнэ")], 2),
      q("q2", bi("“la fianza” is…", "“la fianza” нь…"), [bi("the deposit", "барьцаа мөнгө"), bi("the lift", "лифт"), bi("the landlord", "байрны эзэн")], 0),
      q("q3", bi("“amueblado” means…", "“amueblado” гэдэг нь…"), [bi("empty", "хоосон"), bi("furnished", "тавилгатай"), bi("expensive", "үнэтэй")], 1),
    ]),
  },
);

const visiting = lesson(
  "conversacion-visita-a-unos-amigos",
  bi("Conversation: visiting friends", "Яриа: найзынд зочлох"),
  bi("Being a guest; the tú imperative (pasa, siéntate).", "Зочлох ёс; tú-гийн захирах хэлбэр (pasa, siéntate)."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("The tú imperative with pronouns", "Төлөөний үгтэй tú-гийн захирах хэлбэр"),
        bi(
          "Hosts use the tú imperative: pasa (come in), siéntate (sit down), ponte cómodo (make yourself comfortable), sírvete (help yourself). Pronouns are attached to the end: siéntate = sit (yourself) down; dámelo = give it to me.\n\nIrregular tú forms: ven (come), pon (put), haz (do), ten (have, take), sal (go out), di (say), ve (go).",
          "Гэрийн эзэд tú-гийн захирах хэлбэр хэрэглэнэ: pasa (ороорой), siéntate (суугаарай), ponte cómodo (тухтай байгаарай), sírvete (өөрөө аваад идээрэй). Төлөөний үгийг араас нь залгана: siéntate = суу; dámelo = үүнийг надад өг.\n\nДүрмийн бус tú хэлбэр: ven (ир), pon (тавь), haz (хий), ten (ав, бариад байж байгаарай), sal (гар), di (хэл), ve (яв).",
        ),
      ),
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Elena: ¡Hola, Munkh! ¡Qué alegría! Pasa, pasa.\nMunkh: Hola, Elena. Toma, he traído un postre.\nElena: ¡Ay, gracias! No tenías que traer nada. Siéntate, ponte cómodo.\nMunkh: ¡Qué piso tan bonito! Es muy luminoso.\nElena: Gracias. ¿Quieres algo de beber? ¿Un café, un refresco?\nMunkh: Un café, por favor.\nElena: Javier está terminando la cena. Ven, te enseño la terraza.\n…\nMunkh: Bueno, ya es tarde. Me voy. Muchas gracias por todo, la cena estaba buenísima.\nElena: Gracias a ti por venir. ¡Vuelve pronto!",
          "Елена: ¡Hola, Munkh! ¡Qué alegría! Pasa, pasa. (Сайн уу, Мөнх! Ямар их баяртай байна! Ороорой, ороорой.)\nМөнх: Hola, Elena. Toma, he traído un postre. (Сайн уу, Елена. Май, амттан авчирлаа.)\nЕлена: ¡Ay, gracias! No tenías que traer nada. Siéntate, ponte cómodo. (Өө, баярлалаа! Юм авчрах хэрэггүй байсан. Суу, тухтай байгаарай.)\nМөнх: ¡Qué piso tan bonito! Es muy luminoso. (Ямар гоё байр вэ! Их гэрэлтэй юм.)\nЕлена: Gracias. ¿Quieres algo de beber? ¿Un café, un refresco? (Баярлалаа. Юу уух вэ? Кофе юм уу ундаа?)\nМөнх: Un café, por favor. (Кофе уух уу.)\nЕлена: Javier está terminando la cena. Ven, te enseño la terraza. (Хавьер оройн хоолоо дуусгаж байна. Наашаа ир, дэнжийг үзүүлье.)\n…\nМөнх: Bueno, ya es tarde. Me voy. Muchas gracias por todo, la cena estaba buenísima. (За, орой болжээ. Би явлаа. Бүх зүйлд баярлалаа, оройн хоол үнэхээр амттай байлаа.)\nЕлена: Gracias a ti por venir. ¡Vuelve pronto! (Ирсэнд чинь баярлалаа. Дахиад ирээрэй!)",
        ),
      ),
      note(bi("In Spain a small gift (dessert, wine, flowers) is a nice gesture. Friends greet with two kisses on the cheeks (dos besos); in most of Latin America it is one.", "Испанид жижиг бэлэг (амттан, дарс, цэцэг) авчрах нь сайхан хэрэг. Найз нөхөд хацар дээр хоёр удаа үнсэж мэндэлдэг (dos besos); Латин Америкийн ихэнх оронд нэг удаа.")),
    ],
    vocabulary: [
      w("pasa", "паса", "come in (tú)", "ороорой"),
      w("siéntate", "сиэнтатэ", "sit down (tú)", "суугаарай"),
      w("ponte cómodo", "понтэ комодо", "make yourself comfortable", "тухтай байгаарай"),
      w("ven", "бэн", "come (tú)", "наашаа ир"),
      w("toma", "тома", "here you are (tú)", "май, ав"),
      w("he traído", "э траидо", "I've brought", "би авчирлаа"),
      w("luminoso", "луминосо", "bright, full of light", "гэрэлтэй"),
      w("¡Vuelve pronto!", "буэльбэ пронто!", "Come back soon!", "Дахиад ирээрэй!"),
      w("Me voy.", "мэ бой", "I'm off.", "Би явлаа."),
    ],
    examples: [
      ex("Pasa, estás en tu casa.", "паса, эстас эн ту каса", "Ороорой, өөрийн гэртээ байгаа юм шиг бай."),
      ex("Siéntate aquí, en el sofá.", "сиэнтатэ аки, эн эль софа", "Энд буйдан дээр суугаарай."),
      ex("Muchas gracias por la cena.", "мучас грасиас пор ла сэна", "Оройн хоолонд маш их баярлалаа."),
      ex("Ven a las ocho y trae a tu hermana.", "бэн а лас очо и траэ а ту эрмана", "Найман цагт ир, эгч (дүү)-гээ дагуулаад ир."),
    ],
    quiz: quiz([
      q("q1", bi("What did Munkh bring?", "Мөнх юу авчирсан бэ?"), [bi("Flowers", "Цэцэг"), bi("A dessert", "Амттан"), bi("Wine", "Дарс")], 1),
      q("q2", bi("tú imperative of venir:", "venir-ийн tú захирах хэлбэр:"), [bi("ven", "ven"), bi("viene", "viene"), bi("venga", "venga")], 0),
      q("q3", bi("“siéntate” means…", "“siéntate” гэдэг нь…"), [bi("I'm sorry", "Уучлаарай"), bi("stand up", "бос"), bi("sit down", "суугаарай")], 2),
    ]),
  },
);

/* ───────────────────────── Module 7: Work and study ───────────────────────── */

const jobs = lesson(
  "profesiones",
  bi("Jobs: ser and estar", "Мэргэжил: ser ба estar"),
  bi("Say what you do and where you work.", "Юу хийдэг, хаана ажилладгаа хэлэх."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Jobs", "Мэргэжил"),
        bi(
          "Jobs change for gender: el profesor / la profesora, el médico / la médica, el enfermero / la enfermera (nurse), el abogado / la abogada (lawyer), el ingeniero / la ingeniera, el camarero / la camarera (waiter; LatAm: el mesero), el cocinero / la cocinera (cook). Some don't change: el / la periodista (journalist), el / la guía, el / la estudiante.\n\nNo article after ser: Soy enfermera (not “soy una enfermera”).",
          "Мэргэжил хүйсээр өөрчлөгдөнө: el profesor / la profesora (багш), el médico / la médica (эмч), el enfermero / la enfermera (сувилагч), el abogado / la abogada (хуульч), el ingeniero / la ingeniera (инженер), el camarero / la camarera (зөөгч; Латин Америкт el mesero), el cocinero / la cocinera (тогооч). Зарим нь өөрчлөгдөхгүй: el / la periodista (сэтгүүлч), el / la guía (хөтөч), el / la estudiante (оюутан).\n\nser-ийн дараа гишүүн тавихгүй: Soy enfermera (“soy una enfermera” биш).",
        ),
      ),
      text(
        bi("ser vs estar at work", "Ажлын тухайд ser ба estar"),
        bi(
          "ser = what you are (identity, profession, origin, character): Soy ingeniero. Es muy trabajadora.\nestar = a temporary situation or state: Estoy en paro (I'm unemployed), Estoy de vacaciones, Estoy de prácticas (doing an internship), Estoy muy ocupado (busy).\n\nOther useful phrases: Trabajo en un hospital / en una empresa de turismo / desde casa. Trabajo como guía (I work as a guide). Trabajo a tiempo completo / a tiempo parcial.",
          "ser = хэн болох (мөн чанар, мэргэжил, гарал, зан чанар): Soy ingeniero (Би инженер). Es muy trabajadora (Тэр их ажилсаг).\nestar = түр зуурын нөхцөл байдал: Estoy en paro (Би ажилгүй байна), Estoy de vacaciones (Амралттай байна), Estoy de prácticas (Дадлага хийж байна), Estoy muy ocupado (Их завгүй байна).\n\nБусад хэрэгтэй хэллэг: Trabajo en un hospital / en una empresa de turismo / desde casa (Эмнэлэгт / аялал жуулчлалын компанид / гэрээсээ ажилладаг). Trabajo como guía (Хөтчөөр ажилладаг). Trabajo a tiempo completo / a tiempo parcial (Бүтэн / цагийн ажилтай).",
        ),
      ),
    ],
    vocabulary: [
      w("¿A qué te dedicas?", "а кэ тэ дэдикас?", "What do you do (for work)?", "Чи ямар ажил хийдэг вэ?"),
      w("el enfermero / la enfermera", "эль энфэрмэро / ла энфэрмэра", "nurse", "сувилагч"),
      w("el abogado / la abogada", "эль абогадо / ла абогада", "lawyer", "хуульч"),
      w("el camarero / la camarera", "эль камарэро / ла камарэра", "waiter / waitress", "зөөгч"),
      w("la empresa", "ла эмпрэса", "company", "компани"),
      w("estar en paro", "эстар эн паро", "to be unemployed", "ажилгүй байх"),
      w("a tiempo parcial", "а тиэмпо парсиаль", "part-time", "цагийн"),
      w("ocupado", "окупадо", "busy", "завгүй"),
      w("el sueldo", "эль суэльдо", "salary", "цалин"),
    ],
    examples: [
      ex("¿A qué te dedicas? — Soy profesora de matemáticas.", "а кэ тэ дэдикас? — сой профэсора дэ матэматикас", "Чи ямар ажил хийдэг вэ? — Би математикийн багш."),
      ex("Mi padre es ingeniero y trabaja en una mina.", "ми падрэ эс инхэниэро и трабаха эн уна мина", "Аав маань инженер, уурхайд ажилладаг."),
      ex("Ahora estoy en paro, busco trabajo.", "аора эстой эн паро, буско трабахо", "Одоо ажилгүй байгаа, ажил хайж байна."),
      ex("Trabajo como guía a tiempo parcial.", "трабахо комо гиа а тиэмпо парсиаль", "Би цагийн хөтчөөр ажилладаг."),
    ],
    quiz: quiz([
      q("q1", bi("“I'm a nurse” (female):", "“Би сувилагч” (эмэгтэй):"), [bi("Soy una enfermera.", "Soy una enfermera."), bi("Estoy enfermera.", "Estoy enfermera."), bi("Soy enfermera.", "Soy enfermera.")], 2),
      q("q2", bi("“Estoy de vacaciones” uses estar because…", "“Estoy de vacaciones”-д estar хэрэглэдэг нь…"), [bi("it's a temporary situation", "түр зуурын байдал учир"), bi("it's a profession", "мэргэжил учир"), bi("it's the past", "өнгөрсөн цаг учир")], 0),
      q("q3", bi("“¿A qué te dedicas?” asks…", "“¿A qué te dedicas?” юуг асууж байна?"), [bi("where you live", "хаана амьдардгийг"), bi("what you do for work", "ямар ажил хийдгийг"), bi("how old you are", "хэдэн настайг")], 1),
      q("q4", bi("Mi hermano ___ muy ocupado hoy.", "Mi hermano ___ muy ocupado hoy."), [bi("es", "es"), bi("está", "está"), bi("hay", "hay")], 1),
    ]),
  },
);

const atWork = lesson(
  "en-el-trabajo",
  bi("At work: le escribo, les envío", "Ажил дээр: le escribo, les envío"),
  bi("Meetings, emails and colleagues; indirect object pronouns.", "Хурал, имэйл, хамт олон; шууд бус тусагдахууны төлөөний үг."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Indirect object pronouns: to whom?", "Шууд бус тусагдахууны төлөөний үг: хэнд?"),
        bi(
          "me (to me), te (to you), le (to him / her / you-usted), nos (to us), os (to you all), les (to them / you-ustedes). They answer “to whom?”:\n\nLe escribo un correo a mi jefa (I write an email to my boss). ¿Me mandas el informe? (Will you send me the report?) Les explico el proyecto a los clientes.\n\nWhen le / les meet lo / la, le becomes se: ¿El informe? Se lo envío ahora (I'll send it to him/her now).",
          "me (надад), te (чамд), le (түүнд / танд-usted), nos (бидэнд), os (та нарт), les (тэдэнд / танай-ustedes). “Хэнд?” гэдэг асуултад хариулна:\n\nLe escribo un correo a mi jefa (Даргадаа имэйл бичнэ). ¿Me mandas el informe? (Тайлангаа надад явуулах уу?) Les explico el proyecto a los clientes (Үйлчлүүлэгчдэд төслөө тайлбарлана).\n\nle / les нь lo / la-тай зэрэгцвэл le нь se болно: ¿El informe? Se lo envío ahora (Тайлан уу? Одоо түүнд явуулъя).",
        ),
      ),
      text(
        bi("Office Spanish", "Албан газрын үгс"),
        bi(
          "la reunión (meeting), el correo (electrónico) / el email, el jefe / la jefa (boss), el compañero / la compañera de trabajo (colleague), el horario (working hours), la oficina, el informe (report).\n\nEstoy en una reunión, te llamo luego (I'm in a meeting, I'll call you later). Estoy terminando el informe.",
          "la reunión (хурал), el correo (electrónico) / el email (имэйл), el jefe / la jefa (дарга), el compañero / la compañera de trabajo (хамт ажилладаг хүн), el horario (ажлын цаг), la oficina (оффис), el informe (тайлан).\n\nEstoy en una reunión, te llamo luego (Хуралд сууж байна, дараа залгая). Estoy terminando el informe (Тайлангаа дуусгаж байна).",
        ),
      ),
    ],
    vocabulary: [
      w("la reunión", "ла рэунион", "meeting", "хурал"),
      w("el correo", "эль коррэо", "email; mail", "имэйл; шуудан"),
      w("el jefe / la jefa", "эль хэфэ / ла хэфа", "boss", "дарга"),
      w("el compañero de trabajo", "эль компаньеро дэ трабахо", "colleague", "хамт ажилладаг хүн"),
      w("el informe", "эль информэ", "report", "тайлан"),
      w("enviar / mandar", "энбиар / мандар", "to send", "илгээх"),
      w("le", "лэ", "to him / her / you (usted)", "түүнд / танд"),
      w("les", "лэс", "to them", "тэдэнд"),
      w("luego", "луэго", "later", "дараа"),
    ],
    examples: [
      ex("Le mando el documento esta tarde.", "лэ мандо эль докумэнто эста тардэ", "Баримт бичгийг өнөөдөр үдээс хойш танд явуулна."),
      ex("¿Me puedes ayudar con este correo?", "мэ пуэдэс айюдар кон эстэ коррэо?", "Энэ имэйл дээр надад тусалж чадах уу?"),
      ex("La reunión empieza a las diez.", "ла рэунион эмпиэса а лас диэс", "Хурал арван цагт эхэлнэ."),
      ex("¿El informe? Ya se lo he enviado.", "эль информэ? йа сэ ло э энбиадо", "Тайлан уу? Түүнд аль хэдийн явуулчихсан."),
    ],
    quiz: quiz([
      q("q1", bi("___ escribo a mis padres (to them).", "___ escribo a mis padres (тэдэнд)."), [bi("Le", "Le"), bi("Les", "Les"), bi("Los", "Los")], 1),
      q("q2", bi("¿El libro? ___ doy a Ana mañana.", "¿El libro? ___ doy a Ana mañana."), [bi("Se lo", "Se lo"), bi("Le lo", "Le lo"), bi("Lo le", "Lo le")], 0),
      q("q3", bi("“la reunión” is…", "“la reunión” нь…"), [bi("the salary", "цалин"), bi("the office", "оффис"), bi("the meeting", "хурал")], 2),
    ]),
  },
);

const studying = lesson(
  "estudios",
  bi("School and university: cuando era pequeño…", "Сургууль, их сургууль: cuando era pequeño…"),
  bi("Subjects and exams; the imperfecto for past habits.", "Хичээл, шалгалт; өнгөрсөн зуршилд imperfecto."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Studies", "Суралцах"),
        bi(
          "el colegio (school), el instituto (secondary school; LatAm: la secundaria / el liceo), la universidad, la carrera (degree course): Estudio la carrera de Medicina. las asignaturas (subjects; LatAm: las materias): matemáticas, historia, inglés, física, química, biología.\n\naprobar (pass) ≠ suspender (fail; LatAm: reprobar) un examen. sacar buena nota = get a good mark.",
          "el colegio (сургууль), el instituto (ахлах сургууль; Латин Америкт la secundaria / el liceo), la universidad (их сургууль), la carrera (их сургуулийн мэргэжил): Estudio la carrera de Medicina (Анагаахын мэргэжлээр сурдаг). las asignaturas (хичээлүүд; Латин Америкт las materias): matemáticas, historia, inglés, física, química, biología.\n\naprobar (тэнцэх) ≠ suspender (унах; Латин Америкт reprobar) un examen. sacar buena nota = сайн дүн авах.",
        ),
      ),
      text(
        bi("The imperfecto: how things used to be", "Imperfecto: урьд нь ямар байсан"),
        bi(
          "Use the pretérito imperfecto to describe the past and past habits (“used to”, “was …-ing”).\n\n-ar: estudiaba, estudiabas, estudiaba, estudiábamos, estudiabais, estudiaban.\n-er / -ir: tenía, tenías, tenía, teníamos, teníais, tenían (vivir → vivía…).\nOnly three irregulars: ser → era, ir → iba, ver → veía.\n\nCuando era pequeño, iba al colegio andando. Mi profesora era muy simpática. Estudiaba mucho, pero no me gustaban las matemáticas.\n\nCompare: indefinido = a finished event (Ayer suspendí el examen); imperfecto = background and habits (Antes estudiaba todos los días).",
          "Pretérito imperfecto-г өнгөрсөн үеийг дүрслэх болон өнгөрсөн зуршилд (“…-дэг байсан”, “…-ж байсан”) хэрэглэнэ.\n\n-ar: estudiaba, estudiabas, estudiaba, estudiábamos, estudiabais, estudiaban.\n-er / -ir: tenía, tenías, tenía, teníamos, teníais, tenían (vivir → vivía…).\nДүрмийн бус ердөө гурав: ser → era, ir → iba, ver → veía.\n\nCuando era pequeño, iba al colegio andando (Бага байхдаа сургууль руугаа явганаар явдаг байсан). Mi profesora era muy simpática (Багш маань их эелдэг байсан). Estudiaba mucho, pero no me gustaban las matemáticas (Их хичээл хийдэг байсан ч математикт дургүй байсан).\n\nХарьцуулбал: indefinido = дууссан нэг үйл явдал (Ayer suspendí el examen — Өчигдөр шалгалтандаа унасан); imperfecto = орчин, зуршил (Antes estudiaba todos los días — Өмнө нь өдөр бүр хичээл хийдэг байсан).",
        ),
      ),
    ],
    vocabulary: [
      w("el colegio", "эль колэхио", "school", "сургууль"),
      w("la universidad", "ла унибэрсидад", "university", "их сургууль"),
      w("la asignatura", "ла асигнатура", "subject", "хичээл"),
      w("el examen", "эль эксамэн", "exam", "шалгалт"),
      w("aprobar", "апробар", "to pass", "тэнцэх"),
      w("suspender", "суспэндэр", "to fail", "унах (шалгалтад)"),
      w("la nota", "ла нота", "mark, grade", "дүн"),
      w("era", "эра", "I/he/she was (imperfecto)", "байсан (imperfecto)"),
      w("iba", "иба", "I/he/she used to go", "явдаг байсан"),
    ],
    examples: [
      ex("Estudio Derecho en la Universidad de Salamanca.", "эстудио дэрэчо эн ла унибэрсидад дэ саламанка", "Би Саламанкагийн их сургуульд хууль зүйгээр сурдаг."),
      ex("¡He aprobado el examen de español!", "э апробадо эль эксамэн дэ эспаньоль!", "Испани хэлний шалгалтандаа тэнцчихлээ!"),
      ex("De niña vivía en Erdenet.", "дэ нинья бибиа эн эрдэнэт", "Бага байхдаа би Эрдэнэтэд амьдардаг байсан."),
      ex("En el colegio jugábamos al fútbol todos los días.", "эн эль колэхио хугабамос аль футболь тодос лос диас", "Сургуульд бид өдөр бүр хөл бөмбөг тоглодог байсан."),
    ],
    quiz: quiz([
      q("q1", bi("Imperfecto of ir (yo):", "ir-ийн imperfecto (yo):"), [bi("fui", "fui"), bi("iba", "iba"), bi("voy", "voy")], 1),
      q("q2", bi("“Cuando ___ pequeño, vivía en el campo.” (ser)", "“Cuando ___ pequeño, vivía en el campo.” (ser)"), [bi("era", "era"), bi("fue", "fue"), bi("es", "es")], 0),
      q("q3", bi("“suspender un examen” means…", "“suspender un examen” гэдэг нь…"), [bi("to pass an exam", "шалгалтад тэнцэх"), bi("to postpone an exam", "шалгалтыг хойшлуулах"), bi("to fail an exam", "шалгалтад унах")], 2),
      q("q4", bi("Which describes a past habit?", "Аль нь өнгөрсөн зуршлыг илэрхийлж байна?"), [bi("Antes estudiaba todos los días.", "Antes estudiaba todos los días."), bi("Ayer estudié dos horas.", "Ayer estudié dos horas."), bi("Mañana voy a estudiar.", "Mañana voy a estudiar.")], 0),
    ]),
  },
);

const haveYouEver = lesson(
  "alguna-vez-has",
  bi("Have you ever…? ¿Alguna vez has…?", "Та …-ж байсан уу? ¿Alguna vez has…?"),
  bi("The pretérito perfecto for experience, and how it differs from the indefinido.", "Туршлагын тухай pretérito perfecto, indefinido-оос ялгаатай нь."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Forming the pretérito perfecto", "Pretérito perfecto-г бүтээх"),
        bi(
          "haber in the present + participle: he, has, ha, hemos, habéis, han + -ado (-ar) / -ido (-er, -ir).\n\nhe trabajado, has comido, ha vivido.\nIrregular participles: hacer → hecho, ver → visto, escribir → escrito, decir → dicho, volver → vuelto, abrir → abierto, poner → puesto, romper → roto.\n\n¿Alguna vez has estado en México? (Have you ever been to Mexico?) — Sí, he estado dos veces. / No, nunca he estado allí.",
          "haber-ийн одоо цаг + үйлийн нэр: he, has, ha, hemos, habéis, han + -ado (-ar) / -ido (-er, -ir).\n\nhe trabajado, has comido, ha vivido.\nДүрмийн бус үйлийн нэр: hacer → hecho, ver → visto, escribir → escrito, decir → dicho, volver → vuelto, abrir → abierto, poner → puesto, romper → roto.\n\n¿Alguna vez has estado en México? (Та Мексикт очиж байсан уу?) — Sí, he estado dos veces (Тийм, хоёр удаа очсон). / No, nunca he estado allí (Үгүй, тэнд хэзээ ч очиж байгаагүй).",
        ),
      ),
      text(
        bi("Perfecto or indefinido?", "Perfecto уу, indefinido уу?"),
        bi(
          "In Spain:\n• pretérito perfecto = experience without a date, and time that is not finished: hoy, esta mañana, esta semana, este año, ya, todavía no, nunca. Hoy he trabajado mucho. ¿Ya has comido?\n• indefinido = a finished time: ayer, el lunes, el año pasado, en 2019. Ayer trabajé mucho.\n\nIn most of Latin America people use the indefinido much more, even for today: Hoy trabajé mucho. ¿Ya comiste? Both are correct; learn to recognise both.",
          "Испанид:\n• pretérito perfecto = огноогүй туршлага, дуусаагүй хугацаа: hoy, esta mañana, esta semana, este año, ya (аль хэдийн), todavía no (хараахан үгүй), nunca. Hoy he trabajado mucho (Өнөөдөр их ажиллалаа). ¿Ya has comido? (Хоолоо идчихсэн үү?)\n• indefinido = дууссан хугацаа: ayer, el lunes, el año pasado, en 2019. Ayer trabajé mucho (Өчигдөр их ажилласан).\n\nЛатин Америкийн ихэнх оронд indefinido-г илүү их, бүр өнөөдрийн тухайд ч хэрэглэдэг: Hoy trabajé mucho. ¿Ya comiste? Хоёулаа зөв; аль алийг нь таньж сурах хэрэгтэй.",
        ),
      ),
      note(bi("The two parts are never separated: “No lo he visto” (not “he no lo visto”). Pronouns and “no” go before haber.", "Хоёр хэсгийг хэзээ ч салгахгүй: “No lo he visto” (“he no lo visto” биш). Төлөөний үг болон “no” нь haber-ийн өмнө орно.")),
    ],
    vocabulary: [
      w("¿Alguna vez has…?", "альгуна бэс ас…?", "Have you ever…?", "Чи …-ж байсан уу?"),
      w("nunca", "нунка", "never", "хэзээ ч"),
      w("ya", "йа", "already", "аль хэдийн"),
      w("todavía no", "тодабиа но", "not yet", "хараахан үгүй"),
      w("he estado", "э эстадо", "I have been", "би очиж байсан"),
      w("he hecho", "э эчо", "I have done", "би хийсэн"),
      w("he visto", "э бисто", "I have seen", "би үзсэн"),
      w("dos veces", "дос бэсэс", "twice", "хоёр удаа"),
      w("la experiencia", "ла эспэриэнсиа", "experience", "туршлага"),
    ],
    examples: [
      ex("¿Alguna vez has comido tacos?", "альгуна бэс ас комидо такос?", "Чи тако идэж үзсэн үү?"),
      ex("Nunca he visto el mar.", "нунка э бисто эль мар", "Би далай хэзээ ч харж байгаагүй."),
      ex("Esta semana he tenido tres exámenes.", "эста сэмана э тэнидо трэс эксамэнэс", "Энэ долоо хоногт надад гурван шалгалт байлаа."),
      ex("Todavía no he escrito el correo.", "тодабиа но э эскрито эль коррэо", "Би имэйлээ хараахан бичээгүй байна."),
      ex("El año pasado trabajé en un hotel.", "эль аньо пасадо трабахэ эн ун отэль", "Өнгөрсөн жил би зочид буудалд ажилласан."),
    ],
    quiz: quiz([
      q("q1", bi("Participle of hacer:", "hacer-ийн үйлийн нэр:"), [bi("hacido", "hacido"), bi("hecho", "hecho"), bi("hizo", "hizo")], 1),
      q("q2", bi("In Spain: “Esta mañana ___ al médico.”", "Испанид: “Esta mañana ___ al médico.”"), [bi("he ido", "he ido"), bi("iba", "iba"), bi("voy a ir ayer", "voy a ir ayer")], 0),
      q("q3", bi("“Ayer ___ una película.” (ver)", "“Ayer ___ una película.” (ver)"), [bi("he visto", "he visto"), bi("veía", "veía"), bi("vi", "vi")], 2),
      q("q4", bi("Correct word order:", "Зөв үгийн дараалал:"), [bi("He no lo visto.", "He no lo visto."), bi("No lo he visto.", "No lo he visto."), bi("No he lo visto.", "No he lo visto.")], 1),
    ]),
  },
);

const interview = lesson(
  "conversacion-una-entrevista",
  bi("Conversation: a short interview", "Яриа: товч ярилцлага"),
  bi("Introduce your work and studies.", "Ажил, сургуулиа танилцуулах."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Dialogue: a job interview at a travel agency", "Харилцан яриа: аялал жуулчлалын агентлагт ажлын ярилцлага"),
        bi(
          "Sra. López: Buenos días. Siéntese, por favor. Hábleme un poco de usted.\nNaraa: Buenos días. Me llamo Naraa, soy de Mongolia. Estudié Turismo en Ulán Bator y ahora estoy haciendo un máster en Madrid.\nSra. López: ¿Tiene experiencia como guía?\nNaraa: Sí. Durante tres veranos trabajé como guía en el desierto del Gobi. Además, este año he hecho prácticas en un hotel.\nSra. López: Muy bien. ¿Qué idiomas habla?\nNaraa: Hablo mongol, inglés y español. También entiendo un poco de ruso.\nSra. López: ¿Ha trabajado alguna vez con grupos grandes?\nNaraa: Sí, a veces llevaba grupos de veinte personas.\nSra. López: Perfecto. ¿Puede trabajar los fines de semana?\nNaraa: Sí, no hay problema.\nSra. López: Muchas gracias, Naraa. Le llamaremos la semana que viene.",
          "Хатагтай Лопес: Buenos días. Siéntese, por favor. Hábleme un poco de usted. (Өглөөний мэнд. Сууна уу. Өөрийнхөө тухай жаахан яриач.)\nНараа: Buenos días. Me llamo Naraa, soy de Mongolia. Estudié Turismo en Ulán Bator y ahora estoy haciendo un máster en Madrid. (Өглөөний мэнд. Намайг Нараа гэдэг, Монголоос ирсэн. Улаанбаатарт аялал жуулчлалын чиглэлээр сурсан, одоо Мадридад магистр хийж байна.)\nХатагтай Лопес: ¿Tiene experiencia como guía? (Хөтчийн туршлага бий юу?)\nНараа: Sí. Durante tres veranos trabajé como guía en el desierto del Gobi. Además, este año he hecho prácticas en un hotel. (Тийм. Гурван зун Говьд хөтчөөр ажилласан. Мөн энэ жил зочид буудалд дадлага хийсэн.)\nХатагтай Лопес: Muy bien. ¿Qué idiomas habla? (Сайн байна. Ямар хэлээр ярьдаг вэ?)\nНараа: Hablo mongol, inglés y español. También entiendo un poco de ruso. (Монгол, англи, испани хэлээр ярьдаг. Бас орос хэл жаахан ойлгодог.)\nХатагтай Лопес: ¿Ha trabajado alguna vez con grupos grandes? (Том бүлэгтэй ажиллаж байсан уу?)\nНараа: Sí, a veces llevaba grupos de veinte personas. (Тийм, заримдаа хорин хүний бүлэг хөтөлдөг байсан.)\nХатагтай Лопес: Perfecto. ¿Puede trabajar los fines de semana? (Сайн. Амралтын өдрүүдэд ажиллаж чадах уу?)\nНараа: Sí, no hay problema. (Тийм, асуудалгүй.)\nХатагтай Лопес: Muchas gracias, Naraa. Le llamaremos la semana que viene. (Маш их баярлалаа, Нараа. Бид ирэх долоо хоногт тан руу залгана.)",
        ),
      ),
      note(bi("In an interview use usted: ¿Tiene…?, ¿Habla…?, Siéntese. Notice all the tenses together: estudié (finished), he hecho (this year), llevaba (habit), llamaremos (future).", "Ярилцлагад usted хэрэглэнэ: ¿Tiene…?, ¿Habla…?, Siéntese. Бүх цаг хамт байгааг анзаараарай: estudié (дууссан), he hecho (энэ жил), llevaba (зуршил), llamaremos (ирээдүй).")),
    ],
    vocabulary: [
      w("la entrevista", "ла энтрэбиста", "interview", "ярилцлага"),
      w("Hábleme de usted", "аблэмэ дэ устэд", "Tell me about yourself", "Өөрийнхөө тухай яриач"),
      w("la experiencia", "ла эспэриэнсиа", "experience", "туршлага"),
      w("hacer prácticas", "асэр практикас", "to do an internship", "дадлага хийх"),
      w("el idioma", "эль идиома", "language", "хэл"),
      w("además", "адэмас", "besides, also", "үүнээс гадна"),
      w("el máster", "эль мастэр", "master's degree", "магистр"),
      w("el desierto", "эль дэсиэрто", "desert", "цөл"),
    ],
    examples: [
      ex("Estudié Turismo en Ulán Bator.", "эстудиэ турисмо эн улан батор", "Би Улаанбаатарт аялал жуулчлалаар сурсан."),
      ex("Hablo inglés y un poco de español.", "абло инглэс и ун поко дэ эспаньоль", "Би англиар болон жаахан испаниар ярьдаг."),
      ex("Le llamaremos la semana que viene.", "лэ ямарэмос ла сэмана кэ биэнэ", "Бид ирэх долоо хоногт тан руу залгана."),
    ],
    quiz: quiz([
      q("q1", bi("Where did Naraa work as a guide?", "Нараа хаана хөтчөөр ажилласан бэ?"), [bi("In Madrid", "Мадридад"), bi("In a hotel", "Зочид буудалд"), bi("In the Gobi desert", "Говьд")], 2),
      q("q2", bi("Which languages does she speak?", "Тэр ямар хэлээр ярьдаг вэ?"), [bi("Mongolian, English, Spanish", "Монгол, англи, испани"), bi("Only Spanish", "Зөвхөн испани"), bi("Mongolian and Russian", "Монгол, орос")], 0),
      q("q3", bi("“Le llamaremos” is in which tense?", "“Le llamaremos” аль цагт байна?"), [bi("pretérito perfecto", "pretérito perfecto"), bi("futuro simple", "futuro simple"), bi("imperfecto", "imperfecto")], 1),
    ]),
  },
);

/* ───────────────────────── Module 8: Free time and hobbies ───────────────────────── */

const hobbies = lesson(
  "aficiones",
  bi("Hobbies: me gusta, me encanta", "Хобби: me gusta, me encanta"),
  bi("What you like doing; gustar, encantar, interesar.", "Юу хийх дуртай вэ; gustar, encantar, interesar."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("gustar and friends", "gustar ба түүнтэй төстэй үйл үгс"),
        bi(
          "gustar works “backwards”: the thing you like is the subject.\n\nme / te / le / nos / os / les + gusta + singular noun or infinitive: Me gusta la música. Me gusta leer.\n… + gustan + plural noun: Me gustan los libros de aventuras.\n\nencantar = to love (stronger): Me encanta bailar. interesar = to interest: Me interesa la fotografía.\nNegative: No me gusta nada = I don't like it at all.\n\nAgreeing: A mí también (me too) / A mí tampoco (me neither). Disagreeing: A mí sí / A mí no.",
          "gustar “урвуу” ажилладаг: таны дуртай зүйл нь өгүүлэгдэхүүн болно.\n\nme / te / le / nos / os / les + gusta + ганц тооны нэр үг эсвэл үндсэн хэлбэр: Me gusta la música (Би хөгжимд дуртай). Me gusta leer (Би унших дуртай).\n… + gustan + олон тооны нэр үг: Me gustan los libros de aventuras (Би адал явдлын номонд дуртай).\n\nencantar = маш их дуртай: Me encanta bailar (Бүжиглэх их дуртай). interesar = сонирхох: Me interesa la fotografía (Гэрэл зураг сонирхдог).\nҮгүйсгэл: No me gusta nada = Огт дургүй.\n\nСанал нийлэх: A mí también (Би ч гэсэн) / A mí tampoco (Би ч гэсэн дургүй). Санал зөрөх: A mí sí / A mí no.",
        ),
      ),
      note(bi("To stress or clarify the person add a + name/pronoun: A Ana le gusta pintar. A mis padres les encanta viajar.", "Хүнийг онцлох, тодруулахын тулд a + нэр/төлөөний үг нэмнэ: A Ana le gusta pintar (Ана зураг зурах дуртай). A mis padres les encanta viajar (Аав ээж маань аялах их дуртай).")),
    ],
    vocabulary: [
      w("la afición / el hobby", "ла афисион / эль хобби", "hobby", "хобби"),
      w("me gusta", "мэ густа", "I like", "би дуртай"),
      w("me encanta", "мэ энканта", "I love", "би их дуртай"),
      w("me interesa", "мэ интэрэса", "I'm interested in", "би сонирхдог"),
      w("pintar", "пинтар", "to paint", "зураг зурах"),
      w("la fotografía", "ла фотографиа", "photography", "гэрэл зураг"),
      w("leer", "лээр", "to read", "унших"),
      w("a mí también", "а ми тамбиэн", "me too", "би ч гэсэн"),
      w("a mí tampoco", "а ми тампоко", "me neither", "би ч гэсэн үгүй"),
    ],
    examples: [
      ex("Me encanta cocinar para mis amigos.", "мэ энканта косинар пара мис амигос", "Найзууддаа хоол хийх их дуртай."),
      ex("A mi hermano le gustan los videojuegos.", "а ми эрмано лэ густан лос бидэохуэгос", "Ах маань видео тоглоомд дуртай."),
      ex("No me gusta nada el reguetón. — A mí tampoco.", "но мэ густа нада эль рэгэтон. — а ми тампоко", "Би реггетонд огт дургүй. — Би ч гэсэн."),
      ex("¿Te interesa la historia?", "тэ интэрэса ла историа?", "Чи түүх сонирхдог уу?"),
    ],
    quiz: quiz([
      q("q1", bi("Me ___ las películas de terror.", "Me ___ las películas de terror."), [bi("gusta", "gusta"), bi("gustan", "gustan"), bi("gusto", "gusto")], 1),
      q("q2", bi("A Pedro ___ encanta nadar.", "A Pedro ___ encanta nadar."), [bi("le", "le"), bi("lo", "lo"), bi("se", "se")], 0),
      q("q3", bi("“No me gusta el café.” — “Me neither.”", "“No me gusta el café.” — “Би ч гэсэн.”"), [bi("A mí también.", "A mí también."), bi("A mí sí.", "A mí sí."), bi("A mí tampoco.", "A mí tampoco.")], 2),
    ]),
  },
);

const sport = lesson(
  "deportes",
  bi("Sport", "Спорт"),
  bi("Playing and watching sport: jugar a, hacer, practicar.", "Спорт хийх, үзэх: jugar a, hacer, practicar."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("jugar, hacer, practicar", "jugar, hacer, practicar"),
        bi(
          "jugar (u → ue) a + game/ball sport: juego al fútbol, al baloncesto (LatAm: al básquet), al tenis, al ajedrez (chess). (In parts of Latin America people also say “jugar fútbol” without al.)\n\nhacer + many other sports and exercise: hacer deporte, hacer yoga, hacer ejercicio, hacer senderismo (hiking).\n\nir a + place / ir en: ir al gimnasio, ir a nadar, montar en bici / a caballo (ride a bike / a horse).\n\npracticar is more formal: ¿Practicas algún deporte?",
          "jugar (u → ue) a + тоглоом/бөмбөгтэй спорт: juego al fútbol (хөл бөмбөг тоглодог), al baloncesto (сагсан бөмбөг; Латин Америкт al básquet), al tenis, al ajedrez (шатар). (Латин Америкийн зарим хэсэгт al-гүйгээр “jugar fútbol” гэдэг.)\n\nhacer + бусад олон спорт, дасгал: hacer deporte (спортоор хичээллэх), hacer yoga, hacer ejercicio (дасгал хийх), hacer senderismo (явган аялал хийх).\n\nir a + газар: ir al gimnasio (фитнес явах), ir a nadar (усанд сэлэх явах), montar en bici / a caballo (дугуй унах / морь унах).\n\npracticar нь арай албан: ¿Practicas algún deporte? (Ямар нэг спортоор хичээллэдэг үү?)",
        ),
      ),
      text(
        bi("Watching", "Үзэх"),
        bi(
          "ver un partido (watch a match), el equipo (team), ganar (win), perder (lose), empatar (draw), el jugador / la jugadora (player), el aficionado (fan). ¿De qué equipo eres? = Which team do you support? Soy del Real Madrid / del Barça / de Boca Juniors.\n\nAyer el Atlético ganó dos a uno (2–1).",
          "ver un partido (тоглолт үзэх), el equipo (баг), ganar (ялах), perder (ялагдах), empatar (тэнцэх), el jugador / la jugadora (тоглогч), el aficionado (хөгжөөн дэмжигч). ¿De qué equipo eres? = Чи аль багийг дэмждэг вэ? Soy del Real Madrid / del Barça / de Boca Juniors.\n\nAyer el Atlético ganó dos a uno (Өчигдөр Атлетико хоёр нэгээр хожсон).",
        ),
      ),
      note(bi("Mongolian sports in Spanish: la lucha mongola (Mongolian wrestling), el tiro con arco (archery), las carreras de caballos (horse racing). El Naadam es la gran fiesta de los tres deportes.", "Монгол спорт испаниар: la lucha mongola (бөх), el tiro con arco (сур харваа), las carreras de caballos (морин уралдаан). El Naadam es la gran fiesta de los tres deportes (Наадам бол эрийн гурван наадмын их баяр).")),
    ],
    vocabulary: [
      w("jugar al fútbol", "хугар аль футболь", "to play football", "хөл бөмбөг тоглох"),
      w("hacer deporte", "асэр дэпортэ", "to do sport", "спортоор хичээллэх"),
      w("el gimnasio", "эль химнасио", "gym", "фитнес, биеийн тамирын заал"),
      w("hacer senderismo", "асэр сэндэрисмо", "to go hiking", "явган аялал хийх"),
      w("montar a caballo", "монтар а кабайо", "to ride a horse", "морь унах"),
      w("el partido", "эль партидо", "match", "тоглолт"),
      w("el equipo", "эль экипо", "team", "баг"),
      w("ganar / perder", "ганар / пэрдэр", "to win / to lose", "ялах / ялагдах"),
      w("la lucha", "ла луча", "wrestling", "бөх"),
    ],
    examples: [
      ex("Los domingos juego al baloncesto con mis amigos.", "лос доминьгос хуэго аль балонсэсто кон мис амигос", "Ням гараг бүр найзуудтайгаа сагсан бөмбөг тоглодог."),
      ex("Hago yoga dos veces por semana.", "аго йога дос бэсэс пор сэмана", "Долоо хоногт хоёр удаа йог хийдэг."),
      ex("¿Viste el partido ayer? — Sí, ¡ganamos!", "бистэ эль партидо аейр? — си, ганамос!", "Өчигдрийн тоглолтыг үзсэн үү? — Тийм, бид хожлоо!"),
      ex("En Mongolia aprendí a montar a caballo.", "эн монголиа апрэнди а монтар а кабайо", "Би Монголд морь унаж сурсан."),
    ],
    quiz: quiz([
      q("q1", bi("Yo ___ al tenis los sábados.", "Yo ___ al tenis los sábados."), [bi("hago", "hago"), bi("juego", "juego"), bi("practico a", "practico a")], 1),
      q("q2", bi("“to do yoga” is…", "“йог хийх” нь…"), [bi("jugar al yoga", "jugar al yoga"), bi("montar yoga", "montar yoga"), bi("hacer yoga", "hacer yoga")], 2),
      q("q3", bi("“empatar” means…", "“empatar” гэдэг нь…"), [bi("to draw (a match)", "тэнцэх"), bi("to win", "ялах"), bi("to train", "бэлтгэл хийх")], 0),
    ]),
  },
);

const filmsMusic = lesson(
  "cine-y-musica",
  bi("Films and music: giving your opinion", "Кино ба хөгжим: санал бодлоо хэлэх"),
  bi("Creo que, me parece, para mí; recommending with lo / la.", "Creo que, me parece, para mí; lo / la ашиглан санал болгох."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Giving an opinion", "Санал бодол хэлэх"),
        bi(
          "Creo que… / Pienso que… = I think that…: Creo que es una película muy buena.\nMe parece + adjective = It seems to me…: Me parece aburrida (I find it boring). ¿Qué te parece? = What do you think of it?\nPara mí… = For me…: Para mí, la mejor cantante es Rosalía.\n\nAdjectives: divertido (fun), aburrido (boring), emocionante (exciting), triste (sad), interesante, precioso (beautiful), malísimo (terrible).",
          "Creo que… / Pienso que… = Би …гэж бодож байна: Creo que es una película muy buena (Маш сайн кино гэж бодож байна).\nMe parece + тэмдэг нэр = Надад … санагдаж байна: Me parece aburrida (Надад уйтгартай санагдаж байна). ¿Qué te parece? = Чамд ямар санагдаж байна?\nPara mí… = Миний хувьд…: Para mí, la mejor cantante es Rosalía (Миний хувьд хамгийн шилдэг дуучин бол Росалиа).\n\nТэмдэг нэр: divertido (хөгжилтэй), aburrido (уйтгартай), emocionante (сэтгэл хөдөлгөм), triste (гунигтай), interesante (сонирхолтой), precioso (гоё сайхан), malísimo (аймаар муу).",
        ),
      ),
      text(
        bi("Talking about a film or a song", "Кино, дууны тухай ярих"),
        bi(
          "una película de acción / de miedo (horror) / romántica / una comedia / un documental / una serie. el director, el actor / la actriz, el cantante / la cantante, el grupo (band), la canción (song), el concierto.\n\nRecommending with lo / la: ¿Has visto “Coco”? — No, no la he visto. — ¡Tienes que verla! (You have to see it!)",
          "una película de acción (тулаант кино) / de miedo (аймшгийн) / romántica (романтик) / una comedia (инээдмийн) / un documental (баримтат кино) / una serie (цуврал). el director (найруулагч), el actor / la actriz (жүжигчин), el cantante / la cantante (дуучин), el grupo (хамтлаг), la canción (дуу), el concierto (тоглолт).\n\nlo / la ашиглан санал болгох: ¿Has visto “Coco”? (“Коко”-г үзсэн үү?) — No, no la he visto (Үгүй, үзээгүй). — ¡Tienes que verla! (Заавал үзээрэй!)",
        ),
      ),
    ],
    vocabulary: [
      w("creo que", "крэо кэ", "I think that", "гэж бодож байна"),
      w("¿Qué te parece?", "кэ тэ парэсэ?", "What do you think (of it)?", "Чамд ямар санагдаж байна?"),
      w("la película", "ла пэликула", "film", "кино"),
      w("la canción", "ла кансион", "song", "дуу"),
      w("el concierto", "эль консиэрто", "concert", "тоглолт, концерт"),
      w("divertido", "дибэртидо", "fun, funny", "хөгжилтэй"),
      w("aburrido", "абурридо", "boring", "уйтгартай"),
      w("emocionante", "эмосионантэ", "exciting", "сэтгэл хөдөлгөм"),
      w("la serie", "ла сэриэ", "TV series", "цуврал"),
    ],
    examples: [
      ex("¿Qué te parece esta canción? — Me parece preciosa.", "кэ тэ парэсэ эста кансион? — мэ парэсэ прэсиоса", "Энэ дуу чамд ямар санагдаж байна? — Үнэхээр гоё санагдаж байна."),
      ex("Creo que la serie es un poco aburrida.", "крэо кэ ла сэриэ эс ун поко абуррида", "Цуврал жаахан уйтгартай гэж бодож байна."),
      ex("Para mí, es la mejor película del año.", "пара ми, эс ла мэхор пэликула дэль аньо", "Миний хувьд энэ бол оны шилдэг кино."),
      ex("¿El concierto? ¡Tienes que verlo!", "эль консиэрто? тиэнэс кэ бэрло!", "Концерт уу? Заавал үзэх хэрэгтэй!"),
    ],
    quiz: quiz([
      q("q1", bi("“¿Qué te parece?” means…", "“¿Qué te parece?” гэдэг нь…"), [bi("What do you think of it?", "Чамд ямар санагдаж байна?"), bi("What does it look like?", "Энэ юутай төстэй вэ?"), bi("Where does it appear?", "Хаана гарах вэ?")], 0),
      q("q2", bi("¿La película? No ___ he visto.", "¿La película? No ___ he visto."), [bi("lo", "lo"), bi("le", "le"), bi("la", "la")], 2),
      q("q3", bi("The opposite of “divertido” is…", "“divertido”-ийн эсрэг утга…"), [bi("emocionante", "emocionante"), bi("aburrido", "aburrido"), bi("precioso", "precioso")], 1),
    ]),
  },
);

const howOften = lesson(
  "con-que-frecuencia",
  bi("How often? ¿Con qué frecuencia?", "Хэр олон удаа? ¿Con qué frecuencia?"),
  bi("Always, often, sometimes, never; habits now and in the past.", "Үргэлж, байнга, заримдаа, хэзээ ч; одоогийн ба өнгөрсөн зуршил."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Frequency words", "Давтамжийн үгс"),
        bi(
          "siempre (always), casi siempre (almost always), a menudo / con frecuencia (often), a veces (sometimes), de vez en cuando (from time to time), casi nunca (hardly ever), nunca (never).\n\nuna vez / dos veces al día, a la semana, al mes, al año (once / twice a day, a week…). todos los días (every day), cada lunes (every Monday).\n\nnunca before the verb: Nunca veo la tele. After the verb you need “no”: No veo nunca la tele.",
          "siempre (үргэлж), casi siempre (бараг үргэлж), a menudo / con frecuencia (байнга), a veces (заримдаа), de vez en cuando (хааяа), casi nunca (бараг хэзээ ч үгүй), nunca (хэзээ ч үгүй).\n\nuna vez / dos veces al día, a la semana, al mes, al año (өдөрт / долоо хоногт / сард / жилд нэг / хоёр удаа). todos los días (өдөр бүр), cada lunes (даваа гараг бүр).\n\nnunca үйл үгийн өмнө: Nunca veo la tele (Би хэзээ ч зурагт үздэггүй). Үйл үгийн дараа байвал “no” хэрэгтэй: No veo nunca la tele.",
        ),
      ),
      text(
        bi("Then and now", "Тэр үед ба одоо"),
        bi(
          "Use the present for habits now and the imperfecto for habits in the past:\n\nAntes jugaba al fútbol todos los días, pero ahora casi nunca juego.\nDe pequeña veía dibujos animados cada mañana; ahora veo series a veces.\n\nsoler + infinitive = to usually do: Suelo correr por la mañana. In the past: Solía ir al campo en verano.",
          "Одоогийн зуршилд одоо цаг, өнгөрсөн зуршилд imperfecto хэрэглэнэ:\n\nAntes jugaba al fútbol todos los días, pero ahora casi nunca juego (Өмнө нь өдөр бүр хөл бөмбөг тоглодог байсан, харин одоо бараг тоглодоггүй).\nDe pequeña veía dibujos animados cada mañana; ahora veo series a veces (Бага байхдаа өглөө бүр хүүхэлдэйн кино үздэг байсан; одоо заримдаа цуврал үздэг).\n\nsoler + үндсэн хэлбэр = ихэвчлэн …-дэг: Suelo correr por la mañana (Ихэвчлэн өглөө гүйдэг). Өнгөрсөнд: Solía ir al campo en verano (Зун хөдөө явдаг байсан).",
        ),
      ),
    ],
    vocabulary: [
      w("siempre", "сиэмпрэ", "always", "үргэлж"),
      w("a menudo", "а мэнудо", "often", "байнга"),
      w("a veces", "а бэсэс", "sometimes", "заримдаа"),
      w("de vez en cuando", "дэ бэс эн куандо", "from time to time", "хааяа"),
      w("casi nunca", "каси нунка", "hardly ever", "бараг хэзээ ч үгүй"),
      w("una vez a la semana", "уна бэс а ла сэмана", "once a week", "долоо хоногт нэг удаа"),
      w("todos los días", "тодос лос диас", "every day", "өдөр бүр"),
      w("soler", "солэр", "to usually (do)", "ихэвчлэн …-дэг"),
      w("antes / ahora", "антэс / аора", "before / now", "өмнө нь / одоо"),
    ],
    examples: [
      ex("¿Con qué frecuencia vas al gimnasio?", "кон кэ фрэкуэнсиа бас аль химнасио?", "Чи хэр олон удаа фитнес явдаг вэ?"),
      ex("Voy tres veces a la semana.", "бой трэс бэсэс а ла сэмана", "Долоо хоногт гурван удаа явдаг."),
      ex("Casi nunca como carne.", "каси нунка комо карнэ", "Би бараг мах иддэггүй."),
      ex("Antes leía mucho; ahora no tengo tiempo.", "антэс лэиа мучо; аора но тэнго тиэмпо", "Өмнө нь их уншдаг байсан; одоо цаг алга."),
    ],
    quiz: quiz([
      q("q1", bi("Which is the most frequent?", "Аль нь хамгийн олон давтамжтай вэ?"), [bi("a veces", "a veces"), bi("casi siempre", "casi siempre"), bi("de vez en cuando", "de vez en cuando")], 1),
      q("q2", bi("Correct sentence:", "Зөв өгүүлбэр:"), [bi("Veo nunca la tele.", "Veo nunca la tele."), bi("No nunca veo la tele.", "No nunca veo la tele."), bi("No veo nunca la tele.", "No veo nunca la tele.")], 2),
      q("q3", bi("“Antes ___ al tenis.” (jugar, past habit)", "“Antes ___ al tenis.” (jugar, өнгөрсөн зуршил)"), [bi("jugaba", "jugaba"), bi("jugué", "jugué"), bi("juego", "juego")], 0),
      q("q4", bi("“Suelo correr” means…", "“Suelo correr” гэдэг нь…"), [bi("I run alone", "Би ганцаараа гүйдэг"), bi("I usually run", "Би ихэвчлэн гүйдэг"), bi("I ran on the floor", "Би шалан дээр гүйсэн")], 1),
    ]),
  },
);

const freeEvening = lesson(
  "conversacion-una-tarde-libre",
  bi("Conversation: a free evening", "Яриа: чөлөөт орой"),
  bi("Decide what to do together.", "Хамт юу хийхээ шийдэх."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Lucas: Esta noche no tengo nada que hacer. ¿Qué te apetece hacer?\nAnu: No sé… ¿Vamos al cine? Están poniendo la nueva película de Almodóvar.\nLucas: Mmm, a mí no me gustan mucho sus películas. Me parecen un poco raras.\nAnu: ¿Sí? A mí me encantan. Bueno, ¿y si vamos a un concierto? En la plaza hay un grupo de flamenco gratis.\nLucas: ¡Eso me parece genial! ¿A qué hora empieza?\nAnu: A las diez. Antes podemos tomar unas tapas.\nLucas: Perfecto. ¿Te paso a buscar a las ocho y media?\nAnu: Vale. ¡Hasta luego!",
          "Лукас: Esta noche no tengo nada que hacer. ¿Qué te apetece hacer? (Өнөө орой надад хийх юм алга. Чи юу хиймээр байна?)\nАну: No sé… ¿Vamos al cine? Están poniendo la nueva película de Almodóvar. (Мэдэхгүй ээ… Кино руу явах уу? Альмодоварын шинэ кино гарч байна.)\nЛукас: Mmm, a mí no me gustan mucho sus películas. Me parecen un poco raras. (Ммм, би түүний кинонд тийм ч дургүй. Жаахан хачин санагддаг.)\nАну: ¿Sí? A mí me encantan. Bueno, ¿y si vamos a un concierto? En la plaza hay un grupo de flamenco gratis. (Тийм үү? Би бол их дуртай. За, тэгвэл концерт явах уу? Талбай дээр фламенкогийн хамтлаг үнэгүй тоглож байна.)\nЛукас: ¡Eso me parece genial! ¿A qué hora empieza? (Энэ гайхалтай санагдаж байна! Хэдэн цагт эхлэх вэ?)\nАну: A las diez. Antes podemos tomar unas tapas. (Арван цагт. Түрүүлээд тапас идэж болно.)\nЛукас: Perfecto. ¿Te paso a buscar a las ocho y media? (Сайн байна. Найман хагаст чамайг очиж авах уу?)\nАну: Vale. ¡Hasta luego! (За. Дараа уулзъя!)",
        ),
      ),
      note(bi("Suggesting: ¿Vamos a…? / ¿Y si…? / ¿Por qué no…? Reacting: ¡Buena idea! / ¡Genial! / Prefiero… / No me apetece mucho.", "Санал гаргах: ¿Vamos a…? / ¿Y si…? / ¿Por qué no…? Хариу үйлдэл: ¡Buena idea! / ¡Genial! / Prefiero… (Би …-г илүүд үзнэ) / No me apetece mucho (Тийм ч их хүсэхгүй байна).")),
    ],
    vocabulary: [
      w("¿Qué te apetece hacer?", "кэ тэ апэтэсэ асэр?", "What do you feel like doing?", "Чи юу хиймээр байна?"),
      w("¿Y si…?", "и си…?", "What if…? / How about…?", "Тэгвэл … яах вэ?"),
      w("gratis", "гратис", "free (of charge)", "үнэгүй"),
      w("genial", "хэниаль", "great", "гайхалтай"),
      w("raro", "раро", "strange", "хачин"),
      w("las tapas", "лас тапас", "tapas (small dishes)", "тапас (жижиг хоол)"),
      w("pasar a buscar", "пасар а бускар", "to pick up", "очиж авах"),
      w("nada que hacer", "нада кэ асэр", "nothing to do", "хийх юм алга"),
    ],
    examples: [
      ex("¿Y si vamos a un concierto?", "и си бамос а ун консиэрто?", "Тэгвэл концерт явах уу?"),
      ex("Esa idea me parece genial.", "эса идэа мэ парэсэ хэниаль", "Тэр санаа надад гайхалтай санагдаж байна."),
      ex("Te paso a buscar a las ocho.", "тэ пасо а бускар а лас очо", "Найман цагт чамайг очиж авъя."),
    ],
    quiz: quiz([
      q("q1", bi("Why doesn't Lucas want to see the film?", "Лукас яагаад кино үзэхийг хүсэхгүй байна?"), [bi("He has already seen it", "Аль хэдийн үзсэн"), bi("It's too expensive", "Хэтэрхий үнэтэй"), bi("He finds the director's films strange", "Найруулагчийн кинонууд хачин санагддаг")], 2),
      q("q2", bi("What do they decide to do?", "Тэд юу хийхээр шийдсэн бэ?"), [bi("Go to a free flamenco concert", "Үнэгүй фламенкогийн тоглолт үзэх"), bi("Stay at home", "Гэртээ байх"), bi("Play football", "Хөл бөмбөг тоглох")], 0),
      q("q3", bi("“Te paso a buscar” means…", "“Te paso a buscar” гэдэг нь…"), [bi("I'll look for you online", "Чамайг интернэтээс хайна"), bi("I'll pick you up", "Чамайг очиж авна"), bi("I'll pass you the ball", "Бөмбөгөө чамд дамжуулна")], 1),
    ]),
  },
);

/* ───────────────────────── Module 9: Celebrations and traditions ───────────────────────── */

const holidays = lesson(
  "fiestas-del-ano",
  bi("Holidays of the year", "Жилийн баярууд"),
  bi("The big celebrations of Spain and Latin America.", "Испани, Латин Америкийн томоохон баярууд."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Spain", "Испани"),
        bi(
          "La Navidad (Christmas): Nochebuena (24 December) is a big family dinner. Nochevieja (31 December): at midnight people eat twelve grapes, one with each chime of the clock. El Día de Reyes (6 January): the Three Kings bring presents to children. Semana Santa (Easter week) has processions in the streets. Many towns have their own fiestas: las Fallas in Valencia (March), la Feria de Abril in Seville, San Fermín in Pamplona (July).",
          "La Navidad (Христийн мэндэлсний баяр): Nochebuena (12-р сарын 24) бол гэр бүлийн том оройн зоог. Nochevieja (12-р сарын 31): шөнө дунд цаг цохих бүрт нэг усан үзэм идэж, нийт арван хоёр үзэм иддэг. El Día de Reyes (1-р сарын 6): Гурван хаан хүүхдүүдэд бэлэг авчирдаг. Semana Santa (Улаан өндөгний баярын долоо хоног)-д гудамжаар жагсаал явдаг. Олон хот өөрийн баяртай: Валенсийн las Fallas (3-р сар), Севильягийн la Feria de Abril, Памплонагийн San Fermín (7-р сар).",
        ),
      ),
      text(
        bi("Latin America", "Латин Америк"),
        bi(
          "El Día de Muertos (1–2 November) in Mexico: families remember the dead with altars, flowers and pan de muerto; it is a happy celebration, not a sad one. Carnaval (February–March) is huge in many countries. Las Fiestas Patrias (independence days): 16 September in Mexico, 18 September in Chile, 28 July in Peru.\n\nTalking about a festival: Se celebra en marzo (It is celebrated in March). La gente se disfraza (People dress up). Hay fuegos artificiales (There are fireworks).",
          "El Día de Muertos (11-р сарын 1–2) Мексикт: гэр бүлүүд тахилын ширээ, цэцэг, pan de muerto (талх)-гаар нас барагсдаа дурсдаг; энэ нь гунигтай биш, баяр баясгалантай баяр. Carnaval (2–3-р сар) олон оронд маш том. Las Fiestas Patrias (тусгаар тогтнолын өдрүүд): Мексикт 9-р сарын 16, Чилид 9-р сарын 18, Перүд 7-р сарын 28.\n\nБаярын тухай ярих: Se celebra en marzo (Гуравдугаар сард тэмдэглэдэг). La gente se disfraza (Хүмүүс хувцас хувиргадаг). Hay fuegos artificiales (Салют буудуулдаг).",
        ),
      ),
      note(bi("Compare with Mongolia: Tsagaan Sar is “el Año Nuevo lunar mongol”, and Naadam is “la fiesta nacional de julio”. In Spain, el 12 de octubre is la Fiesta Nacional.", "Монголтой харьцуулбал: Цагаан сар бол “el Año Nuevo lunar mongol”, Наадам бол “la fiesta nacional de julio”. Испанид 10-р сарын 12 бол la Fiesta Nacional (Үндэсний баяр).")),
    ],
    vocabulary: [
      w("la fiesta", "ла фиэста", "festival; party", "баяр; үдэшлэг"),
      w("la Navidad", "ла набидад", "Christmas", "Христийн мэндэлсний баяр"),
      w("Nochevieja", "ночэбиэха", "New Year's Eve", "Шинэ жилийн өмнөх шөнө"),
      w("el Año Nuevo", "эль аньо нуэбо", "New Year", "Шинэ жил"),
      w("celebrar", "сэлэбрар", "to celebrate", "тэмдэглэх"),
      w("la tradición", "ла традисион", "tradition", "уламжлал"),
      w("los fuegos artificiales", "лос фуэгос артифисиалэс", "fireworks", "салют"),
      w("disfrazarse", "дисфрасарсэ", "to dress up (in costume)", "хувцас хувиргах"),
      w("el desfile / la procesión", "эль дэсфилэ / ла просэсион", "parade / procession", "жагсаал"),
    ],
    examples: [
      ex("En Nochevieja comemos doce uvas.", "эн ночэбиэха комэмос досэ убас", "Шинэ жилийн өмнөх шөнө бид арван хоёр усан үзэм иддэг."),
      ex("El Día de Muertos se celebra en noviembre.", "эль диа дэ муэртос сэ сэлэбра эн нобиэмбрэ", "Нас барагсдын өдрийг арваннэгдүгээр сард тэмдэглэдэг."),
      ex("En Mongolia celebramos el Tsagaan Sar en invierno.", "эн монголиа сэлэбрамос эль цагаан сар эн инбиэрно", "Монголд бид Цагаан сарыг өвөл тэмдэглэдэг."),
      ex("Cuando era niño, me encantaba el Día de Reyes.", "куандо эра ниньо, мэ энкантаба эль диа дэ рэйес", "Бага байхдаа Гурван хааны өдөрт их дуртай байсан."),
    ],
    quiz: quiz([
      q("q1", bi("What do Spaniards eat at midnight on Nochevieja?", "Испаничууд Шинэ жилийн өмнөх шөнө дунд юу иддэг вэ?"), [bi("Twelve grapes", "Арван хоёр усан үзэм"), bi("Pan de muerto", "Pan de muerto"), bi("Paella", "Паэлья")], 0),
      q("q2", bi("When do children in Spain traditionally get presents from the Three Kings?", "Испанийн хүүхдүүд Гурван хаанаас бэлгээ хэзээ авдаг вэ?"), [bi("24 December", "12-р сарын 24"), bi("1 November", "11-р сарын 1"), bi("6 January", "1-р сарын 6")], 2),
      q("q3", bi("The Day of the Dead in Mexico is…", "Мексикийн Нас барагсдын өдөр бол…"), [bi("a very sad day", "маш гунигтай өдөр"), bi("a happy celebration of remembrance", "дурсамжийн баяр баясгалантай баяр"), bi("a sports festival", "спортын наадам")], 1),
    ]),
  },
);

const birthdays = lesson(
  "cumpleanos-y-felicitaciones",
  bi("Birthdays and congratulations", "Төрсөн өдөр, баяр хүргэх"),
  bi("Wish someone well: ¡Feliz cumpleaños!, ¡Enhorabuena!, ¡Que…!", "Сайн сайхныг ерөөх: ¡Feliz cumpleaños!, ¡Enhorabuena!, ¡Que…!"),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Fixed expressions", "Тогтсон хэллэгүүд"),
        bi(
          "¡Feliz cumpleaños! = Happy birthday! ¡Felicidades! = Congratulations / Best wishes (birthdays, saint's days, any celebration).\n¡Enhorabuena! = Congratulations (on an achievement: an exam, a new job, a baby). In Latin America people usually say ¡Felicitaciones!\n¡Feliz Navidad! ¡Feliz Año Nuevo! ¡Felices fiestas!\n\nWishes with “que” (learn them as set phrases): ¡Que cumplas muchos más! (Many happy returns!) ¡Que lo pases muy bien! (Have a great time!) ¡Que te mejores! (Get well soon!) ¡Que tengas suerte! (Good luck!)",
          "¡Feliz cumpleaños! = Төрсөн өдрийн мэнд хүргэе! ¡Felicidades! = Баяр хүргэе (төрсөн өдөр, нэрийн өдөр, ямар ч баяр).\n¡Enhorabuena! = Баяр хүргэе (амжилтад: шалгалт, шинэ ажил, хүүхэд төрөх). Латин Америкт ихэвчлэн ¡Felicitaciones! гэдэг.\n¡Feliz Navidad! (Зул сарын мэнд!) ¡Feliz Año Nuevo! (Шинэ оны мэнд!) ¡Felices fiestas! (Баярын мэнд!)\n\n“que”-тэй ерөөлүүд (тогтсон хэллэг болгон цээжлээрэй): ¡Que cumplas muchos más! (Олон сайхан төрсөн өдрийг үзээрэй!) ¡Que lo pases muy bien! (Сайхан цагийг өнгөрүүлээрэй!) ¡Que te mejores! (Хурдан эдгээрэй!) ¡Que tengas suerte! (Амжилт хүсье!)",
        ),
      ),
      text(
        bi("Talking about birthdays", "Төрсөн өдрийн тухай ярих"),
        bi(
          "¿Cuándo es tu cumpleaños? — Es el 3 de mayo. ¿Cuántos años cumples? — Cumplo treinta (I'm turning thirty).\nla tarta (cake; LatAm: el pastel / la torta), las velas (candles), soplar las velas (blow out the candles), el regalo, la tarjeta (card).\n\nIn Spanish-speaking countries everyone sings “Cumpleaños feliz” (Spain) or “Las mañanitas” (Mexico).",
          "¿Cuándo es tu cumpleaños? (Чиний төрсөн өдөр хэзээ вэ?) — Es el 3 de mayo (Тавдугаар сарын 3). ¿Cuántos años cumples? (Хэдэн нас хүрч байна?) — Cumplo treinta (Гучин нас хүрч байна).\nla tarta (бялуу; Латин Америкт el pastel / la torta), las velas (лаа), soplar las velas (лаа үлээх), el regalo (бэлэг), la tarjeta (ил захидал).\n\nИспани хэлт орнуудад бүгд “Cumpleaños feliz” (Испани) эсвэл “Las mañanitas” (Мексик) дууг дуулдаг.",
        ),
      ),
    ],
    vocabulary: [
      w("¡Feliz cumpleaños!", "фэлис кумплэаньос!", "Happy birthday!", "Төрсөн өдрийн мэнд!"),
      w("¡Felicidades!", "фэлисидадэс!", "Congratulations! Best wishes!", "Баяр хүргэе!"),
      w("¡Enhorabuena!", "энорабуэна!", "Congratulations! (achievement)", "Амжилтад чинь баяр хүргэе!"),
      w("cumplir años", "кумплир аньос", "to have a birthday, turn (an age)", "нас хүрэх"),
      w("la tarta", "ла тарта", "cake", "бялуу"),
      w("las velas", "лас бэлас", "candles", "лаа"),
      w("¡Que te mejores!", "кэ тэ мэхорэс!", "Get well soon!", "Хурдан эдгээрэй!"),
      w("¡Que lo pases bien!", "кэ ло пасэс биэн!", "Have a good time!", "Сайхан өнгөрүүлээрэй!"),
      w("la tarjeta", "ла тархэта", "card", "ил захидал"),
    ],
    examples: [
      ex("¡Feliz cumpleaños, Sofía! ¡Que cumplas muchos más!", "фэлис кумплэаньос, софиа! кэ кумплас мучос мас!", "Төрсөн өдрийн мэнд, София! Олон сайхан төрсөн өдрийг үзээрэй!"),
      ex("¿Has aprobado? ¡Enhorabuena!", "ас апробадо? энорабуэна!", "Тэнцчихсэн үү? Баяр хүргэе!"),
      ex("Mañana mi abuela cumple ochenta años.", "маньяна ми абуэла кумплэ очэнта аньос", "Маргааш эмээ маань наян нас хүрнэ."),
      ex("¿Estás enfermo? ¡Que te mejores!", "эстас энфэрмо? кэ тэ мэхорэс!", "Өвдчихсөн үү? Хурдан эдгээрэй!"),
    ],
    quiz: quiz([
      q("q1", bi("Your friend got a new job. You say…", "Найз чинь шинэ ажилд орсон. Та юу гэх вэ?"), [bi("¡Que te mejores!", "¡Que te mejores!"), bi("¡Enhorabuena!", "¡Enhorabuena!"), bi("¡Feliz Navidad!", "¡Feliz Navidad!")], 1),
      q("q2", bi("“Cumplo veinticinco años” means…", "“Cumplo veinticinco años” гэдэг нь…"), [bi("I'm turning twenty-five", "Хорин таван нас хүрч байна"), bi("I worked for 25 years", "25 жил ажилласан"), bi("I have 25 presents", "25 бэлэгтэй")], 0),
      q("q3", bi("Someone is ill. You say…", "Хэн нэгэн өвчтэй байна. Та юу гэх вэ?"), [bi("¡Felicidades!", "¡Felicidades!"), bi("¡Que cumplas muchos más!", "¡Que cumplas muchos más!"), bi("¡Que te mejores!", "¡Que te mejores!")], 2),
    ]),
  },
);

const invitations = lesson(
  "invitaciones",
  bi("Invitations", "Урилга"),
  bi("Invite, accept and decline politely.", "Эелдгээр урих, зөвшөөрөх, татгалзах."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Inviting", "Урих"),
        bi(
          "¿Quieres venir a mi fiesta? / ¿Te apetece venir? / ¿Te gustaría venir a cenar el sábado?\nTe invito a… = I'm inviting you to… (also: I'm paying!): Te invito a un café.\nIn writing: Te invitamos a celebrar el cumpleaños de Pablo el sábado 12 a las 20:00. ¡Te esperamos!",
          "¿Quieres venir a mi fiesta? (Миний үдэшлэгт ирэх үү?) / ¿Te apetece venir? / ¿Te gustaría venir a cenar el sábado? (Бямба гарагт оройн хоолонд ирмээр байна уу?)\nTe invito a… = Чамайг …-д урьж байна (бас: би дайлъя!): Te invito a un café (Кофе дайлъя).\nБичгээр: Te invitamos a celebrar el cumpleaños de Pablo el sábado 12 a las 20:00. ¡Te esperamos! (12-ны бямба гарагт 20:00 цагт Паблогийн төрсөн өдрийг тэмдэглэхэд урьж байна. Таныг хүлээж байна!)",
        ),
      ),
      text(
        bi("Accepting and declining", "Зөвшөөрөх ба татгалзах"),
        bi(
          "Accept: ¡Claro que sí! / ¡Me encantaría! / ¡Con mucho gusto! / ¿Llevo algo? (Shall I bring something?)\n\nDecline politely, with a reason: Lo siento mucho, pero no puedo. Es que tengo que trabajar. / ¡Qué pena! Ese día estoy de viaje. / Muchas gracias por la invitación, pero ya tengo planes.\n\n“Es que…” is the typical way to start an excuse.",
          "Зөвшөөрөх: ¡Claro que sí! (Мэдээж!) / ¡Me encantaría! (Их баярлана!) / ¡Con mucho gusto! (Дуртайяа!) / ¿Llevo algo? (Юм авчрах уу?)\n\nШалтгаантайгаар эелдгээр татгалзах: Lo siento mucho, pero no puedo. Es que tengo que trabajar (Уучлаарай, гэхдээ болохгүй нь. Ажиллах ёстой юм). / ¡Qué pena! Ese día estoy de viaje (Харамсалтай! Тэр өдөр би аялалд явчихсан байна). / Muchas gracias por la invitación, pero ya tengo planes (Урьсанд баярлалаа, гэхдээ надад төлөвлөгөө байгаа).\n\n“Es que…” нь шалтаг хэлж эхлэх ердийн арга.",
        ),
      ),
      note(bi("“Te invito” often means the speaker will pay. If a Spanish friend says “Hoy invito yo”, they are paying the bill.", "“Te invito” нь ихэвчлэн ярьж буй хүн мөнгийг нь төлнө гэсэн утгатай. Испани найз тань “Hoy invito yo” гэвэл тооцоог тэр төлнө гэсэн үг.")),
    ],
    vocabulary: [
      w("la invitación", "ла инбитасион", "invitation", "урилга"),
      w("invitar", "инбитар", "to invite; to treat", "урих; дайлах"),
      w("¡Claro que sí!", "кларо кэ си!", "Of course!", "Мэдээж!"),
      w("con mucho gusto", "кон мучо густо", "with pleasure", "дуртайяа"),
      w("¡Qué pena!", "кэ пэна!", "What a pity!", "Харамсалтай!"),
      w("es que…", "эс кэ…", "the thing is…", "юу гэвэл…"),
      w("ya tengo planes", "йа тэнго планэс", "I already have plans", "надад төлөвлөгөө байгаа"),
      w("¿Llevo algo?", "йэбо альго?", "Shall I bring something?", "Юм авчрах уу?"),
      w("esperar", "эспэрар", "to wait; to expect", "хүлээх"),
    ],
    examples: [
      ex("¿Te gustaría venir a mi boda?", "тэ густариа бэнир а ми бода?", "Миний хуримд ирмээр байна уу?"),
      ex("¡Me encantaría! ¿Llevo algo?", "мэ энкантариа! йэбо альго?", "Их баярлана! Юм авчрах уу?"),
      ex("Lo siento, es que ese día trabajo.", "ло сиэнто, эс кэ эсэ диа трабахо", "Уучлаарай, тэр өдөр би ажилтай юм."),
      ex("Hoy invito yo.", "ой инбито йо", "Өнөөдөр би дайлъя."),
    ],
    quiz: quiz([
      q("q1", bi("A polite way to start an excuse:", "Шалтгаан хэлж эхлэх эелдэг арга:"), [bi("Es que…", "Es que…"), bi("Claro que…", "Claro que…"), bi("Con mucho…", "Con mucho…")], 0),
      q("q2", bi("“¡Qué pena!” means…", "“¡Qué pena!” гэдэг нь…"), [bi("How shameful!", "Ичмээр юм!"), bi("What pain!", "Ямар их өвдөлт вэ!"), bi("What a pity!", "Харамсалтай!")], 2),
      q("q3", bi("“Hoy invito yo” means…", "“Hoy invito yo” гэдэг нь…"), [bi("I'm inviting myself", "Би өөрийгөө урьж байна"), bi("Today I'm paying", "Өнөөдөр би дайлъя"), bi("I'm not invited", "Намайг урьсангүй")], 1),
    ]),
  },
);

const festiveFood = lesson(
  "comida-de-fiesta",
  bi("Food for celebrations", "Баярын хоол"),
  bi("Traditional dishes and how they are made (se + verb).", "Уламжлалт хоол, түүнийг хэрхэн бэлтгэдэг (se + үйл үг)."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Festive food", "Баярын хоол"),
        bi(
          "Spain: el turrón (nougat) and los polvorones at Christmas; el roscón de Reyes (a ring-shaped cake with a hidden figure) on 6 January; las torrijas (like French toast) at Easter; el cordero asado (roast lamb).\nMexico: los tamales (corn dough steamed in leaves), el pozole (corn and meat soup), el pan de muerto.\nArgentina and Uruguay: el asado (barbecue) for any celebration.",
          "Испани: Зул сарын баяраар el turrón (самартай чихэр) ба los polvorones (жигнэмэг); 1-р сарын 6-нд el roscón de Reyes (дотроо жижиг баримал нуусан цагираг бялуу); Улаан өндөгний баяраар las torrijas (өндөгтэй шарсан талх); el cordero asado (шарсан хурганы мах).\nМексик: los tamales (навчинд ороож жигнэсэн эрдэнэ шишийн зуурмаг), el pozole (эрдэнэ шиш, махтай шөл), el pan de muerto.\nАргентин, Уругвай: ямар ч баяраар el asado (шарсан мах).",
        ),
      ),
      text(
        bi("Describing a dish: se + verb", "Хоолыг тайлбарлах: se + үйл үг"),
        bi(
          "To explain how something is made or eaten, use se + verb (impersonal): Se hace con harina y huevos (It's made with flour and eggs). Se come en Navidad (It's eaten at Christmas). Se sirve caliente (It's served hot). Plural: Los tamales se cocinan al vapor.\n\nWith the imperfecto you can remember: En casa de mi abuela siempre comíamos buuz en el Tsagaan Sar.",
          "Ямар нэг зүйлийг хэрхэн хийдэг, иддэгийг тайлбарлахдаа se + үйл үг (хэн нэгэнгүй) хэрэглэнэ: Se hace con harina y huevos (Гурил, өндгөөр хийдэг). Se come en Navidad (Зул сарын баяраар иддэг). Se sirve caliente (Халуунаар нь тавьдаг). Олон тоо: Los tamales se cocinan al vapor (Тамалесыг уураар жигнэдэг).\n\nImperfecto-гоор дурсаж болно: En casa de mi abuela siempre comíamos buuz en el Tsagaan Sar (Цагаан сараар эмээгийндээ бид үргэлж бууз иддэг байсан).",
        ),
      ),
    ],
    vocabulary: [
      w("el plato típico", "эль плато типико", "traditional dish", "уламжлалт хоол"),
      w("el turrón", "эль туррон", "nougat", "туррон (самартай чихэр)"),
      w("el cordero", "эль кордэро", "lamb", "хурганы мах"),
      w("la harina", "ла арина", "flour", "гурил"),
      w("al horno", "аль орно", "baked, roast", "жигнэсэн, шарсан"),
      w("al vapor", "аль бапор", "steamed", "уураар жигнэсэн"),
      w("se hace con", "сэ асэ кон", "it's made with", "…-аар хийдэг"),
      w("dulce / salado", "дульсэ / саладо", "sweet / savoury", "чихэрлэг / давслаг"),
      w("la receta", "ла рэсэта", "recipe", "жор"),
    ],
    examples: [
      ex("El roscón se come el seis de enero.", "эль роскон сэ комэ эль сэйс дэ энэро", "Роскон бялууг нэгдүгээр сарын зургаанд иддэг."),
      ex("Los buuz se hacen con carne de cordero.", "лос бууз сэ асэн кон карнэ дэ кордэро", "Буузыг хурганы махаар хийдэг."),
      ex("Los tamales se cocinan al vapor.", "лос тамалэс сэ косинан аль бапор", "Тамалесыг уураар жигнэдэг."),
      ex("De niño, siempre comía turrón en Navidad.", "дэ ниньо, сиэмпрэ комиа туррон эн набидад", "Бага байхдаа Зул сарын баяраар үргэлж туррон иддэг байсан."),
    ],
    quiz: quiz([
      q("q1", bi("“Se come en Navidad” means…", "“Se come en Navidad” гэдэг нь…"), [bi("He eats at Christmas", "Тэр Зул сараар иддэг"), bi("It's eaten at Christmas", "Зул сарын баяраар иддэг"), bi("Eat it at Christmas!", "Зул сараар идээрэй!")], 1),
      q("q2", bi("Los tamales ___ con maíz.", "Los tamales ___ con maíz."), [bi("se hace", "se hace"), bi("se hacen", "se hacen"), bi("hacen se", "hacen se")], 1),
      q("q3", bi("Which dish is typical of 6 January in Spain?", "Испанид 1-р сарын 6-нд ямар хоол иддэг вэ?"), [bi("el roscón de Reyes", "el roscón de Reyes"), bi("el pozole", "el pozole"), bi("el asado", "el asado")], 0),
    ]),
  },
);

const party = lesson(
  "conversacion-en-una-fiesta",
  bi("Conversation: at a party", "Яриа: үдэшлэгт"),
  bi("Small talk and thanks.", "Энгийн яриа, талархал."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Pablo: ¡Bilguun! ¡Qué bien que has venido!\nBilguun: ¡Feliz cumpleaños, Pablo! Toma, es un pequeño regalo de Mongolia.\nPablo: ¡Muchas gracias! No tenías que traer nada. ¿Qué es?\nBilguun: Es un hadag, una tela azul. En Mongolia la damos para desear felicidad.\nPablo: ¡Qué bonito! Mira, te presento a mi prima Carmen.\nCarmen: Encantada. ¿De qué conoces a Pablo?\nBilguun: Somos compañeros de clase en la escuela de idiomas. ¿Y tú, a qué te dedicas?\nCarmen: Soy enfermera. Oye, hablas muy bien español. ¿Cuánto tiempo llevas en España?\nBilguun: Ocho meses. Antes vivía en Ulán Bator.\nCarmen: ¿Quieres algo de beber? Hay sangría y zumos.\nBilguun: Un zumo, gracias.\n…\nBilguun: Bueno, me tengo que ir. ¡Muchas gracias por la invitación! Lo he pasado genial.\nPablo: ¡Gracias a ti por venir!",
          "Пабло: ¡Bilguun! ¡Qué bien que has venido! (Билгүүн! Ирсэн чинь ямар сайн бэ!)\nБилгүүн: ¡Feliz cumpleaños, Pablo! Toma, es un pequeño regalo de Mongolia. (Төрсөн өдрийн мэнд, Пабло! Май, Монголоос авчирсан жижиг бэлэг.)\nПабло: ¡Muchas gracias! No tenías que traer nada. ¿Qué es? (Маш их баярлалаа! Юм авчрах хэрэггүй байсан. Энэ юу вэ?)\nБилгүүн: Es un hadag, una tela azul. En Mongolia la damos para desear felicidad. (Энэ хадаг, цэнхэр даавуу. Монголд аз жаргал ерөөж барьдаг.)\nПабло: ¡Qué bonito! Mira, te presento a mi prima Carmen. (Ямар гоё вэ! Хараач, үеэл дүү Карментай минь танилцуулъя.)\nКармен: Encantada. ¿De qué conoces a Pablo? (Танилцсандаа баяртай байна. Паблог яаж таньдаг вэ?)\nБилгүүн: Somos compañeros de clase en la escuela de idiomas. ¿Y tú, a qué te dedicas? (Бид хэлний сургуульд хамт сурдаг. Чи ямар ажил хийдэг вэ?)\nКармен: Soy enfermera. Oye, hablas muy bien español. ¿Cuánto tiempo llevas en España? (Би сувилагч. Хөөе, чи испаниар их сайн ярьдаг юм. Испанид хэр удаж байна?)\nБилгүүн: Ocho meses. Antes vivía en Ulán Bator. (Найман сар. Өмнө нь Улаанбаатарт амьдардаг байсан.)\nКармен: ¿Quieres algo de beber? Hay sangría y zumos. (Юу уух вэ? Сангриа, жүүс байна.)\nБилгүүн: Un zumo, gracias. (Жүүс уух уу, баярлалаа.)\n…\nБилгүүн: Bueno, me tengo que ir. ¡Muchas gracias por la invitación! Lo he pasado genial. (За, би явах хэрэгтэй. Урьсанд маш их баярлалаа! Гайхалтай сайхан өнгөрүүллээ.)\nПабло: ¡Gracias a ti por venir! (Ирсэнд чинь баярлалаа!)",
        ),
      ),
      note(bi("“¿Cuánto tiempo llevas en España?” = How long have you been in Spain? (llevar + time). In Latin America “el jugo” is used instead of “el zumo”.", "“¿Cuánto tiempo llevas en España?” = Испанид хэр удаж байна? (llevar + хугацаа). Латин Америкт “el zumo”-ийн оронд “el jugo” гэдэг.")),
    ],
    vocabulary: [
      w("te presento a…", "тэ прэсэнто а…", "let me introduce you to…", "…-тай танилцуулъя"),
      w("encantado / encantada", "энкантадо / энкантада", "pleased to meet you", "танилцсандаа баяртай байна"),
      w("¿De qué conoces a…?", "дэ кэ коносэс а…?", "How do you know…?", "…-ыг яаж таньдаг вэ?"),
      w("el primo / la prima", "эль примо / ла прима", "cousin", "үеэл"),
      w("¿Cuánto tiempo llevas…?", "куанто тиэмпо йэбас…?", "How long have you been…?", "Хэр удаж байна…?"),
      w("Lo he pasado genial.", "ло э пасадо хэниаль", "I've had a great time.", "Гайхалтай сайхан өнгөрүүллээ."),
      w("me tengo que ir", "мэ тэнго кэ ир", "I have to go", "би явах хэрэгтэй"),
      w("el zumo / el jugo", "эль сумо / эль хуго", "juice", "жүүс"),
    ],
    examples: [
      ex("Te presento a mi amiga Saraa.", "тэ прэсэнто а ми амига сараа", "Найз Сараатайгаа танилцуулъя."),
      ex("¿De qué os conocéis?", "дэ кэ ос коносэйс?", "Та нар яаж танилцсан бэ?"),
      ex("Muchas gracias por todo. Lo he pasado muy bien.", "мучас грасиас пор тодо. ло э пасадо муй биэн", "Бүх зүйлд баярлалаа. Их сайхан өнгөрүүллээ."),
    ],
    quiz: quiz([
      q("q1", bi("What present did Bilguun bring?", "Билгүүн ямар бэлэг авчирсан бэ?"), [bi("A book", "Ном"), bi("A cake", "Бялуу"), bi("A hadag", "Хадаг")], 2),
      q("q2", bi("How does Bilguun know Pablo?", "Билгүүн Паблог яаж таньдаг вэ?"), [bi("They are classmates at a language school", "Хэлний сургуульд хамт сурдаг"), bi("They are cousins", "Үеэлүүд"), bi("They work together in a hospital", "Эмнэлэгт хамт ажилладаг")], 0),
      q("q3", bi("“Lo he pasado genial” means…", "“Lo he pasado genial” гэдэг нь…"), [bi("I passed the exam", "Шалгалтандаа тэнцсэн"), bi("I've had a great time", "Гайхалтай сайхан өнгөрүүллээ"), bi("I passed by a genius", "Суут хүний хажуугаар өнгөрсөн")], 1),
    ]),
  },
);

/* ───────────────────────── Module 10: Review and A2 assessment ───────────────────────── */

const reviewGrammar = lesson(
  "repaso-gramatica",
  bi("Review: grammar", "Давтлага: дүрэм"),
  bi("All the grammar of A2 in one place.", "A2-ын бүх дүрэм нэг дор."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Past tenses", "Өнгөрсөн цагууд"),
        bi(
          "Indefinido – finished actions at a finished time: Ayer fui al cine. El año pasado viví en Lima.\nPretérito perfecto – experience and unfinished time (Spain): Hoy he trabajado mucho. ¿Alguna vez has estado en Cuba?\nImperfecto – descriptions and habits: De niño vivía en el campo. La casa era grande. Siempre íbamos a la playa.\n\nTogether: Cuando era estudiante (background), trabajaba en un bar (habit). Un día conocí a mi mujer allí (event).",
          "Indefinido – дууссан хугацаанд дууссан үйл: Ayer fui al cine (Өчигдөр кино үзсэн). El año pasado viví en Lima (Өнгөрсөн жил Лимад амьдарсан).\nPretérito perfecto – туршлага, дуусаагүй хугацаа (Испани): Hoy he trabajado mucho. ¿Alguna vez has estado en Cuba?\nImperfecto – дүрслэл, зуршил: De niño vivía en el campo (Бага байхдаа хөдөө амьдардаг байсан). La casa era grande (Байшин том байсан). Siempre íbamos a la playa (Бид үргэлж далайн эрэг явдаг байсан).\n\nХамтдаа: Cuando era estudiante (орчин), trabajaba en un bar (зуршил). Un día conocí a mi mujer allí (үйл явдал). = Оюутан байхдаа бааранд ажилладаг байлаа. Нэг өдөр тэнд эхнэртэйгээ танилцсан.",
        ),
      ),
      text(
        bi("Future, wishes and obligation", "Ирээдүй, хүсэл, үүрэг"),
        bi(
          "ir a + infinitive: Voy a viajar. Futuro: Viajaré. Wishes: Quiero… / Me gustaría… Ability and permission: puedo, ¿se puede…? Obligation: tengo que, hay que, debería.\n\nComparisons: más / menos … que, tan … como, mejor, peor, el más…\nestar + gerundio: Estoy estudiando. Imperative: tú habla / come / ven; usted hable / coma / venga.",
          "ir a + үндсэн хэлбэр: Voy a viajar (Аялна). Futuro: Viajaré. Хүсэл: Quiero… / Me gustaría… Чадвар, зөвшөөрөл: puedo, ¿se puede…? Үүрэг: tengo que, hay que, debería.\n\nХарьцуулалт: más / menos … que, tan … como, mejor, peor, el más…\nestar + gerundio: Estoy estudiando (Хичээл хийж байна). Захирах хэлбэр: tú habla / come / ven; usted hable / coma / venga.",
        ),
      ),
      text(
        bi("Pronouns and verbs like gustar", "Төлөөний үг ба gustar төрлийн үйл үг"),
        bi(
          "Direct: lo, la, los, las (what?): ¿El pan? Lo compro yo.\nIndirect: me, te, le, nos, os, les (to whom?): Le doy el libro a Ana. Together le / les → se: Se lo doy.\ngustar, encantar, interesar, doler, parecer: Me gusta el cine. Me gustan las series. Me duele la cabeza. ¿Qué te parece?\n\nser vs estar: Soy médico (identity) / Estoy cansado (state) / La farmacia está en la plaza (location).",
          "Шууд: lo, la, los, las (юуг?): ¿El pan? Lo compro yo (Талх уу? Би авна).\nШууд бус: me, te, le, nos, os, les (хэнд?): Le doy el libro a Ana (Анад ном өгнө). Хамт байвал le / les → se: Se lo doy.\ngustar, encantar, interesar, doler, parecer: Me gusta el cine. Me gustan las series. Me duele la cabeza. ¿Qué te parece?\n\nser ба estar: Soy médico (хэн болох) / Estoy cansado (байдал) / La farmacia está en la plaza (байршил).",
        ),
      ),
    ],
    vocabulary: [
      w("fui", "фуи", "I went (indefinido)", "би явсан (indefinido)"),
      w("he ido", "э идо", "I have gone (perfecto)", "би явсан (perfecto)"),
      w("iba", "иба", "I used to go (imperfecto)", "би явдаг байсан (imperfecto)"),
      w("voy a ir", "бой а ир", "I'm going to go", "би явна (ir a)"),
      w("iré", "ирэ", "I will go (futuro)", "би явна (futuro)"),
      w("estoy yendo", "эстой йендо", "I'm going (right now)", "би (одоо) явж байна"),
      w("ve / vaya", "бэ / байя", "go! (tú / usted)", "яв! (tú / usted)"),
      w("se lo", "сэ ло", "it to him / her", "түүнд үүнийг"),
    ],
    examples: [
      ex("Cuando era pequeña, vivía en Darkhan.", "куандо эра пэкэнья, бибиа эн дархан", "Бага байхдаа би Дарханд амьдардаг байсан."),
      ex("Esta semana he trabajado mucho y estoy cansado.", "эста сэмана э трабахадо мучо и эстой кансадо", "Энэ долоо хоногт их ажилласан болохоор ядарч байна."),
      ex("El año que viene voy a estudiar en Chile.", "эль аньо кэ биэнэ бой а эстудиар эн чилэ", "Ирэх жил би Чилид сурна."),
      ex("¿Las llaves? Se las he dado a Marta.", "лас йабэс? сэ лас э дадо а марта", "Түлхүүр үү? Мартад өгчихсөн."),
    ],
    quiz: quiz([
      q("q1", bi("De niño, ___ al fútbol todos los días.", "De niño, ___ al fútbol todos los días."), [bi("jugué", "jugué"), bi("jugaba", "jugaba"), bi("he jugado", "he jugado")], 1),
      q("q2", bi("¿El regalo? ___ doy mañana a mi madre.", "¿El regalo? ___ doy mañana a mi madre."), [bi("Le lo", "Le lo"), bi("La le", "La le"), bi("Se lo", "Se lo")], 2),
      q("q3", bi("La farmacia ___ al lado del banco.", "La farmacia ___ al lado del banco."), [bi("está", "está"), bi("es", "es"), bi("hay", "hay")], 0),
      q("q4", bi("usted imperative of venir:", "venir-ийн usted захирах хэлбэр:"), [bi("ven", "ven"), bi("venga", "venga"), bi("viene", "viene")], 1),
    ]),
  },
);

const reviewVocab = lesson(
  "repaso-vocabulario",
  bi("Review: vocabulary", "Давтлага: үгсийн сан"),
  bi("The key words of the level, by topic.", "Түвшний гол үгс, сэдвээр."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Key words by topic", "Сэдвээрх гол үгс"),
        bi(
          "Plans: mañana, la semana que viene, las vacaciones, quedar, reservar.\nShopping: la talla, probarse, me queda bien, el precio, barato / caro, pagar con tarjeta.\nHealth: me duele, la fiebre, la farmacia, la receta, pedir cita.\nTravel: el billete de ida y vuelta, el andén, a la derecha / izquierda, todo recto, la habitación doble.\nHome: el piso, el dormitorio, el alquiler, hacer la compra, me toca.\nWork and study: el trabajo, la reunión, el jefe, aprobar / suspender.\nFree time: me gusta, a menudo, a veces, nunca, el partido, la película.\nCelebrations: ¡Feliz cumpleaños!, ¡Enhorabuena!, la invitación, celebrar.",
          "Төлөвлөгөө: mañana (маргааш), la semana que viene (ирэх долоо хоног), las vacaciones (амралт), quedar (уулзахаар тохирох), reservar (захиалах).\nДэлгүүр: la talla (хэмжээ), probarse (өмсөж үзэх), me queda bien (надад таарч байна), el precio (үнэ), barato / caro (хямд / үнэтэй), pagar con tarjeta (картаар төлөх).\nЭрүүл мэнд: me duele (өвдөж байна), la fiebre (халуурал), la farmacia (эмийн сан), la receta (жор), pedir cita (цаг авах).\nАялал: el billete de ida y vuelta (очиж ирэх тасалбар), el andén (тавцан), a la derecha / izquierda (баруун / зүүн тийш), todo recto (чигээрээ), la habitación doble (хоёр хүний өрөө).\nГэр: el piso (байр), el dormitorio (унтлагын өрөө), el alquiler (түрээс), hacer la compra (хүнс авах), me toca (миний ээлж).\nАжил, сургууль: el trabajo (ажил), la reunión (хурал), el jefe (дарга), aprobar / suspender (тэнцэх / унах).\nЧөлөөт цаг: me gusta (дуртай), a menudo (байнга), a veces (заримдаа), nunca (хэзээ ч), el partido (тоглолт), la película (кино).\nБаяр: ¡Feliz cumpleaños!, ¡Enhorabuena!, la invitación (урилга), celebrar (тэмдэглэх).",
        ),
      ),
      note(bi("Spain vs Latin America: el móvil / el celular, el coche / el carro (auto), el ordenador / la computadora, el zumo / el jugo, el billete / el boleto, coger / tomar.", "Испани ба Латин Америк: el móvil / el celular (гар утас), el coche / el carro (auto) (машин), el ordenador / la computadora (компьютер), el zumo / el jugo (жүүс), el billete / el boleto (тасалбар), coger / tomar (суух, авах).")),
    ],
    vocabulary: [
      w("quedar", "кэдар", "to arrange to meet", "уулзахаар тохирох"),
      w("probarse", "пробарсэ", "to try on", "өмсөж үзэх"),
      w("me duele", "мэ дуэлэ", "it hurts", "өвдөж байна"),
      w("de ida y vuelta", "дэ ида и буэльта", "return (ticket)", "очиж ирэх"),
      w("el alquiler", "эль алькилэр", "rent", "түрээс"),
      w("aprobar", "апробар", "to pass (an exam)", "тэнцэх"),
      w("a menudo", "а мэнудо", "often", "байнга"),
      w("¡Enhorabuena!", "энорабуэна!", "Congratulations!", "Баяр хүргэе!"),
      w("el móvil / el celular", "эль мобиль / эль сэлулар", "mobile phone", "гар утас"),
      w("el coche / el carro", "эль кочэ / эль карро", "car", "машин"),
    ],
    examples: [
      ex("¿Quedamos mañana para tomar algo?", "кэдамос маньяна пара томар альго?", "Маргааш уулзаж юм уух уу?"),
      ex("Estos pantalones no me quedan bien.", "эстос панталонэс но мэ кэдан биэн", "Энэ өмд надад таарахгүй байна."),
      ex("A veces voy al trabajo en bici.", "а бэсэс бой аль трабахо эн биси", "Заримдаа ажилдаа дугуйгаар явдаг."),
    ],
    quiz: quiz([
      q("q1", bi("Odd one out:", "Илүүг нь ол:"), [bi("la talla", "la talla"), bi("probarse", "probarse"), bi("el andén", "el andén"), bi("me queda bien", "me queda bien")], 2),
      q("q2", bi("Latin American word for “el ordenador”:", "“el ordenador”-ын Латин Америк хувилбар:"), [bi("la computadora", "la computadora"), bi("el celular", "el celular"), bi("el carro", "el carro")], 0),
      q("q3", bi("“pedir cita” belongs to the topic…", "“pedir cita” аль сэдэвт хамаарах вэ?"), [bi("Shopping", "Дэлгүүр"), bi("Celebrations", "Баяр"), bi("Health", "Эрүүл мэнд")], 2),
      q("q4", bi("“me toca” means…", "“me toca” гэдэг нь…"), [bi("it touches me", "надад хүрч байна"), bi("it's my turn", "миний ээлж"), bi("I play", "би тоглодог")], 1),
    ]),
  },
);

const listening = lesson(
  "practica-de-comprension-auditiva",
  bi("Listening practice", "Сонсгол"),
  bi("Short dialogues with questions (read them aloud or use the Play button).", "Богино яриа, асуулттай (чангаар уншаарай эсвэл Play товчийг ашиглаарай)."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Dialogue 1: at the station", "Яриа 1: буудал дээр"),
        bi(
          "— Buenos días. ¿A qué hora sale el próximo tren para Valencia?\n— A las once y cuarto, del andén tres.\n— ¿Cuánto cuesta un billete de ida?\n— Treinta y dos euros.\n— Vale, uno, por favor. ¿Puedo pagar con tarjeta?\n— Sí, claro.",
          "— Өглөөний мэнд. Валенсия руу явах дараагийн галт тэрэг хэдэн цагт хөдлөх вэ?\n— Арван нэгэн цаг арван таван минутад, гуравдугаар тавцангаас.\n— Нэг талын тасалбар ямар үнэтэй вэ?\n— Гучин хоёр евро.\n— За, нэгийг өгөөч. Картаар төлж болох уу?\n— Тийм, мэдээж.",
        ),
      ),
      text(
        bi("Dialogue 2: at the doctor", "Яриа 2: эмчид"),
        bi(
          "— ¿Qué le pasa?\n— Me duele mucho la garganta y tengo fiebre desde ayer.\n— A ver… Abra la boca. Sí, está muy roja. Tome estas pastillas cada ocho horas y beba mucha agua.\n— ¿Puedo ir a trabajar?\n— No, debería quedarse en casa dos días.",
          "— Танд юу болсон бэ?\n— Хоолой маш их өвдөж, өчигдрөөс хойш халуурч байна.\n— Харъя… Амаа ангай. Тийм, их улайсан байна. Эдгээр шахмалыг найман цаг тутам ууж, их ус уугаарай.\n— Ажилдаа явж болох уу?\n— Үгүй, хоёр өдөр гэртээ байвал зохилтой.",
        ),
      ),
      text(
        bi("Dialogue 3: weekend plans", "Яриа 3: амралтын өдрийн төлөвлөгөө"),
        bi(
          "— ¿Qué vas a hacer el sábado?\n— Por la mañana tengo que limpiar el piso, pero por la tarde estoy libre.\n— ¿Te apetece ir al partido? Tengo dos entradas.\n— ¡Me encantaría! ¿Dónde quedamos?\n— En la puerta del estadio a las seis.",
          "— Бямба гарагт юу хийх вэ?\n— Өглөө байраа цэвэрлэх ёстой, гэхдээ үдээс хойш чөлөөтэй.\n— Тоглолт үзэхээр явмаар байна уу? Надад хоёр тасалбар байгаа.\n— Их баярлана! Хаана уулзах вэ?\n— Цэнгэлдэх хүрээлэнгийн үүдэнд зургаан цагт.",
        ),
      ),
    ],
    vocabulary: [
      w("¿A qué hora sale…?", "а кэ ора салэ…?", "What time does … leave?", "… хэдэн цагт хөдлөх вэ?"),
      w("a ver", "а бэр", "let's see", "харъя"),
      w("libre", "либрэ", "free", "чөлөөтэй"),
      w("la entrada", "ла энтрада", "ticket (for a show, match)", "тасалбар (тоглолт, үзвэр)"),
      w("el estadio", "эль эстадио", "stadium", "цэнгэлдэх хүрээлэн"),
      w("rojo", "рохо", "red", "улаан"),
    ],
    examples: [
      ex("El tren sale a las once y cuarto.", "эль трэн салэ а лас онсэ и куарто", "Галт тэрэг арван нэгэн цаг арван таван минутад хөдөлнө."),
      ex("Por la tarde estoy libre.", "пор ла тардэ эстой либрэ", "Үдээс хойш би чөлөөтэй."),
      ex("Tengo dos entradas para el partido.", "тэнго дос энтрадас пара эль партидо", "Надад тоглолтын хоёр тасалбар байгаа."),
    ],
    quiz: quiz([
      q("q1", bi("Dialogue 1: which platform does the train leave from?", "Яриа 1: галт тэрэг аль тавцангаас хөдлөх вэ?"), [bi("1", "1"), bi("3", "3"), bi("11", "11")], 1),
      q("q2", bi("Dialogue 2: since when has the patient had a fever?", "Яриа 2: өвчтөн хэзээнээс хойш халуурч байна?"), [bi("Since yesterday", "Өчигдрөөс хойш"), bi("For a week", "Долоо хоногийн турш"), bi("Since this morning", "Өнөө өглөөнөөс")], 0),
      q("q3", bi("Dialogue 2: what does the doctor advise?", "Яриа 2: эмч юу зөвлөсөн бэ?"), [bi("Go to work", "Ажилдаа яв"), bi("Go to hospital", "Эмнэлэгт хэвт"), bi("Stay at home for two days", "Хоёр өдөр гэртээ бай")], 2),
      q("q4", bi("Dialogue 3: what must he do on Saturday morning?", "Яриа 3: бямба гарагийн өглөө юу хийх ёстой вэ?"), [bi("Clean the flat", "Байраа цэвэрлэх"), bi("Go to a match", "Тоглолт үзэх"), bi("Work", "Ажиллах")], 0),
    ]),
  },
);

const reading = lesson(
  "practica-de-lectura",
  bi("Reading practice", "Уншлага"),
  bi("Short texts with questions.", "Богино бичвэр, асуулттай."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Text 1: an email", "Бичвэр 1: имэйл"),
        bi(
          "Hola, Tuya:\n¿Qué tal? Te escribo desde Cusco, en Perú. Llegué hace cinco días y ya he visitado muchos lugares. Ayer subí a Machu Picchu: ¡fue increíble! El problema es la altura: el primer día me dolía mucho la cabeza. Aquí la gente es muy amable y la comida es buenísima. Mañana voy a ir al lago Titicaca en autobús. Vuelvo a Lima el domingo.\nUn abrazo,\nOdko",
          "Сайн уу, Туяа:\nЯмар байна? Би Перүгийн Куско хотоос бичиж байна. Таван өдрийн өмнө ирээд аль хэдийн олон газар үзчихлээ. Өчигдөр Мачу Пикчу руу гарсан: гайхалтай байсан! Асуудал нь өндөрлөг: эхний өдөр толгой маш их өвдөж байсан. Энд хүмүүс их эелдэг, хоол нь үнэхээр амттай. Маргааш автобусаар Титикака нуур руу явна. Ням гарагт Лима руу буцна.\nТэврэлт илгээе,\nОдко",
        ),
      ),
      text(
        bi("Text 2: an advert", "Бичвэр 2: зар"),
        bi(
          "SE ALQUILA HABITACIÓN en piso compartido, barrio de Gracia (Barcelona). Habitación exterior, amueblada, con escritorio y armario. Cocina y baño compartidos con dos estudiantes. 450 €/mes, gastos incluidos. No se admiten mascotas. A cinco minutos del metro. Llamar por las tardes: 600 123 456.",
          "ӨРӨӨ ТҮРЭЭСЛҮҮЛНЭ, хамтын байранд, Грасиа хороолол (Барселона). Гудамж руу харсан, тавилгатай, бичгийн ширээ, шүүгээтэй өрөө. Гал тогоо, угаалгын өрөөг хоёр оюутантай хуваалцана. Сард 450 €, ашиглалтын төлбөр багтсан. Тэжээвэр амьтан хориотой. Метро хүртэл таван минут. Үдээс хойш залгана уу: 600 123 456.",
        ),
      ),
      text(
        bi("Text 3: then and now", "Бичвэр 3: тэр үед ба одоо"),
        bi(
          "Cuando era joven, mi abuelo vivía en un pueblo pequeño de Andalucía. No había coches y la gente iba a todas partes a pie o en burro. Trabajaba en el campo desde las seis de la mañana. Ahora vive en Sevilla con mis padres. Le encanta pasear por el parque y casi siempre juega a las cartas con sus amigos por la tarde. Dice que la vida antes era más difícil, pero más tranquila.",
          "Залуу байхдаа өвөө маань Андалусын жижиг тосгонд амьдардаг байсан. Машин байгаагүй, хүмүүс хаа сайгүй явганаар эсвэл илжгээр явдаг байв. Тэр өглөө зургаан цагаас талбайд ажилладаг байсан. Одоо Севильяд аав ээжтэй маань хамт амьдардаг. Цэцэрлэгт хүрээлэнд зугаалах их дуртай, үдээс хойш бараг үргэлж найзуудтайгаа хөзөр тоглодог. Өмнө нь амьдрал хэцүү, гэхдээ илүү тайван байсан гэж тэр ярьдаг.",
        ),
      ),
    ],
    vocabulary: [
      w("la altura", "ла альтура", "altitude, height", "өндөр, өндөрлөг"),
      w("amable", "амаблэ", "kind, friendly", "эелдэг"),
      w("un abrazo", "ун абрасо", "a hug (letter ending)", "тэврэлт (захидлын төгсгөл)"),
      w("compartido", "компартидо", "shared", "хуваалцсан"),
      w("el escritorio", "эль эскриторио", "desk", "бичгийн ширээ"),
      w("las mascotas", "лас маскотас", "pets", "тэжээвэр амьтад"),
      w("el pueblo", "эль пуэбло", "village", "тосгон"),
      w("tranquilo", "транкило", "calm, quiet", "тайван"),
    ],
    examples: [
      ex("Llegué hace cinco días.", "йэгэ асэ синко диас", "Би таван өдрийн өмнө ирсэн."),
      ex("La habitación tiene los gastos incluidos.", "ла абитасион тиэнэ лос гастос инклуидос", "Өрөөний үнэд ашиглалтын төлбөр багтсан."),
      ex("Antes la vida era más tranquila.", "антэс ла бида эра мас транкила", "Өмнө нь амьдрал илүү тайван байсан."),
    ],
    quiz: quiz([
      q("q1", bi("Text 1: what problem did Odko have on the first day?", "Бичвэр 1: Одко эхний өдөр ямар асуудалтай тулгарсан бэ?"), [bi("She lost her bag", "Цүнхээ гээсэн"), bi("Her head hurt because of the altitude", "Өндөрлөгөөс болж толгой өвдсөн"), bi("The food was bad", "Хоол муу байсан")], 1),
      q("q2", bi("Text 1: how will Odko travel to Lake Titicaca?", "Бичвэр 1: Одко Титикака нуур руу юугаар явах вэ?"), [bi("By bus", "Автобусаар"), bi("By plane", "Онгоцоор"), bi("By train", "Галт тэргээр")], 0),
      q("q3", bi("Text 2: which is true?", "Бичвэр 2: аль нь үнэн бэ?"), [bi("Bills are extra", "Ашиглалтын төлбөр тусдаа"), bi("Pets are welcome", "Тэжээвэр амьтан болно"), bi("Bills are included", "Ашиглалтын төлбөр багтсан")], 2),
      q("q4", bi("Text 3: what does the grandfather do now in the afternoons?", "Бичвэр 3: өвөө одоо үдээс хойш юу хийдэг вэ?"), [bi("Works in the fields", "Талбайд ажилладаг"), bi("Plays cards with friends", "Найзуудтайгаа хөзөр тоглодог"), bi("Rides a donkey", "Илжиг унадаг")], 1),
    ]),
  },
);

const assessment = lesson(
  "a2-assessment",
  bi("A2 assessment", "A2 шалгалт"),
  bi("The final test of the level.", "Түвшний төгсгөлийн шалгалт."),
  {
    minutes: 30,
    blocks: [
      text(
        bi("How the test works", "Шалгалт хэрхэн явагдах вэ"),
        bi(
          "Ten questions cover the whole A2 course: past tenses, the future, comparisons, pronouns, gustar and doler, the imperative, ser and estar, and everyday situations. You need 70% to pass. Take your time, and if you get a question wrong, go back to the lesson it comes from.\n\nThis test is similar in level to the DELE A2 exam of the Instituto Cervantes, but it is not an official certificate.",
          "Арван асуулт A2 хичээлийг бүхэлд нь хамарна: өнгөрсөн цагууд, ирээдүй, харьцуулалт, төлөөний үг, gustar ба doler, захирах хэлбэр, ser ба estar, өдөр тутмын нөхцөл. Тэнцэхийн тулд 70% авах хэрэгтэй. Яаралгүй хийгээрэй; буруу хариулсан асуултынхаа хичээл рүү буцаж давтаарай.\n\nЭнэ шалгалт Сервантесийн хүрээлэнгийн DELE A2 шалгалттай ойролцоо түвшинтэй боловч албан ёсны гэрчилгээ биш.",
        ),
      ),
      note(bi("Good luck! ¡Mucha suerte!", "Амжилт хүсье! ¡Mucha suerte!")),
    ],
    vocabulary: [
      w("el examen", "эль эксамэн", "exam", "шалгалт"),
      w("la pregunta", "ла прэгунта", "question", "асуулт"),
      w("la respuesta", "ла рэспуэста", "answer", "хариулт"),
      w("¡Mucha suerte!", "муча суэртэ!", "Good luck!", "Амжилт хүсье!"),
      w("el nivel", "эль нибэль", "level", "түвшин"),
      w("aprobar", "апробар", "to pass", "тэнцэх"),
    ],
    examples: [
      ex("He aprobado el nivel A2.", "э апробадо эль нибэль а дос", "Би A2 түвшинд тэнцлээ."),
      ex("El año que viene voy a estudiar el B1.", "эль аньо кэ биэнэ бой а эстудиар эль бэ уно", "Ирэх жил B1 түвшинд суралцана."),
      ex("¡Mucha suerte en el examen!", "муча суэртэ эн эль эксамэн!", "Шалгалтад чинь амжилт хүсье!"),
    ],
    quiz: quiz(
      [
        q("q1", bi("Ayer ___ al cine con mis amigos.", "Ayer ___ al cine con mis amigos."), [bi("he ido", "he ido"), bi("fui", "fui"), bi("iba", "iba"), bi("voy", "voy")], 1),
        q("q2", bi("Cuando ___ pequeña, vivía en el campo.", "Cuando ___ pequeña, vivía en el campo."), [bi("era", "era"), bi("fui", "fui"), bi("estaba", "estaba"), bi("soy", "soy")], 0),
        q("q3", bi("¿Alguna vez ___ paella?", "¿Alguna vez ___ paella?"), [bi("comiste ayer", "comiste ayer"), bi("comías", "comías"), bi("has comido", "has comido"), bi("comerás", "comerás")], 2),
        q("q4", bi("El año que viene ___ en Argentina.", "El año que viene ___ en Argentina."), [bi("viví", "viví"), bi("vivía", "vivía"), bi("he vivido", "he vivido"), bi("viviré", "viviré")], 3),
        q("q5", bi("Madrid es ___ grande que Sevilla.", "Madrid es ___ grande que Sevilla."), [bi("tan", "tan"), bi("más", "más"), bi("mejor", "mejor"), bi("muy", "muy")], 1),
        q("q6", bi("A mis padres ___ encanta viajar.", "A mis padres ___ encanta viajar."), [bi("les", "les"), bi("los", "los"), bi("le", "le"), bi("se", "se")], 0),
        q("q7", bi("Me ___ los pies después de caminar tanto.", "Me ___ los pies después de caminar tanto."), [bi("duele", "duele"), bi("duelo", "duelo"), bi("duelen", "duelen"), bi("dolían ayer mañana", "dolían ayer mañana")], 2),
        q("q8", bi("¿Las entradas? Ya ___ he comprado.", "¿Las entradas? Ya ___ he comprado."), [bi("lo", "lo"), bi("les", "les"), bi("la", "la"), bi("las", "las")], 3),
        q("q9", bi("A tourist asks you the way. You say (usted): “___ todo recto y ___ a la derecha.”", "Жуулчин зам асууж байна. Та (usted): “___ todo recto y ___ a la derecha.”"), [bi("Sigue / gira", "Sigue / gira"), bi("Siga / gire", "Siga / gire"), bi("Seguir / girar", "Seguir / girar"), bi("Sigo / giro", "Sigo / giro")], 1),
        q("q10", bi("No puedo hablar ahora, ___ cenando.", "No puedo hablar ahora, ___ cenando."), [bi("soy", "soy"), bi("hay", "hay"), bi("estoy", "estoy"), bi("tengo", "tengo")], 2),
      ],
      70,
    ),
  },
);

export const spanishA2Part3: Module[] = [
  mod(6, "home-and-daily-life", bi("Home and daily life", "Гэр орон, өдөр тутам"), bi("Rooms, chores, routines and neighbours.", "Өрөө, гэрийн ажил, дэглэм, хөрш."), [myHome, housework, routine, renting, visiting]),
  mod(7, "work-and-study", bi("Work and study", "Ажил ба сургууль"), bi("Jobs, the workplace, studying and experience.", "Мэргэжил, ажлын байр, суралцах, туршлага."), [jobs, atWork, studying, haveYouEver, interview]),
  mod(8, "free-time", bi("Free time and hobbies", "Чөлөөт цаг, хобби"), bi("Sport, music, films, likes and dislikes.", "Спорт, хөгжим, кино, дуртай, дургүй зүйл."), [hobbies, sport, filmsMusic, howOften, freeEvening]),
  mod(9, "celebrations-and-traditions", bi("Celebrations and traditions", "Баяр ёслол, уламжлал"), bi("Holidays, birthdays, invitations and wishes.", "Баяр, төрсөн өдөр, урилга, ерөөл."), [holidays, birthdays, invitations, festiveFood, party]),
  mod(10, "a2-review-and-assessment", bi("Review and A2 assessment", "Давтлага ба A2 шалгалт"), bi("Review the level and take the A2 assessment.", "Түвшнээ давтаж, A2 шалгалт өгөх."), [reviewGrammar, reviewVocab, listening, reading, assessment]),
];
