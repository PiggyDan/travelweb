import type { Course, Lesson, Module } from "../types";
import { bi, ex, image, lesson, note, q, quiz, text, w } from "./build";

/* Spanish-Speaking World: Culture and Customs (paid) and Spanish History: An Introduction (free). DRAFT CONTENT for Mongolian speakers. */

// ---------- Culture ----------

const hispanicWorld: Lesson = lesson(
  "the-spanish-speaking-world",
  bi("The Spanish-speaking world", "Испани хэлтэй ертөнц"),
  bi("Spain, Mexico and the Americas: one language, many cultures.", "Испани, Мексик, Америк тив: нэг хэл, олон соёл."),
  {
    minutes: 10,
    free: true,
    blocks: [
      image("/images/spanish/plaza-de-espana.jpg", bi("Tiled benches at the Plaza de España in Seville", "Севильягийн Испанийн талбайн шаазан вандан сандал"), bi("Plaza de España, Seville. Photo: Wikimedia Commons, CC0.", "Севильягийн Испанийн талбай. Зураг: Wikimedia Commons, CC0.")),
      text(
        null,
        bi(
          "Spain has about 48 million people, but most Spanish speakers live in the Americas: Mexico alone has over 120 million, followed by Colombia, Argentina, Peru, Venezuela, Chile and others. Each country has its own accent, words and food: a bus is an autobús in Spain, a camión in Mexico and a colectivo in Argentina.\n\nSpain itself is diverse: Catalan, Basque and Galician are also official in their regions. Wherever you go, Spanish from this course will be understood.",
          "Испани 48 орчим сая хүн амтай боловч испани хэлтнүүдийн ихэнх нь Америк тивд амьдардаг: зөвхөн Мексикт 120 гаруй сая, дараа нь Колумб, Аргентин, Перу, Венесуэл, Чили болон бусад орон. Улс бүр өөрийн аялга, үг, хоолтой: автобусыг Испанид autobús, Мексикт camión, Аргентинд colectivo гэдэг.\n\nИспани өөрөө олон янз: каталан, баск, галиси хэл өөрсдийн бүс нутагт бас албан ёсны хэл. Хаашаа ч явсан энэ сургалтын испани хэл ойлгогдоно.",
        ),
      ),
    ],
    vocabulary: [w("México", "мэхико", "Mexico", "Мексик"), w("Latinoamérica", "латиноамэрика", "Latin America", "Латин Америк"), w("el acento", "эль аксэнто", "accent", "аялга")],
    quiz: quiz([
      q("hw1", bi("Which country has the most Spanish speakers?", "Аль оронд хамгийн олон испани хэлтэн байдаг вэ?"), [bi("Mexico", "Мексик"), bi("Spain", "Испани"), bi("Chile", "Чили")], 0),
      q("hw2", bi("Which language is also official in a region of Spain?", "Испанийн бүс нутагт аль хэл бас албан ёсны вэ?"), [bi("Catalan", "Каталан"), bi("Russian", "Орос"), bi("Korean", "Солонгос")], 0),
    ]),
  },
);

const warmthEs: Lesson = lesson(
  "warmth-greetings-and-time",
  bi("Greetings, family and time", "Мэндчилгээ, гэр бүл, цаг"),
  bi("Two kisses, late dinners and a relaxed sense of time.", "Хоёр үнсэлт, оройтсон оройн хоол, тайван цагийн мэдрэмж."),
  {
    minutes: 11,
    blocks: [
      text(
        null,
        bi(
          "Spanish speakers are warm and expressive. In Spain friends and new acquaintances often greet with two light kisses on the cheeks (right, then left); in Latin America one kiss is common. Men usually shake hands. In business, a handshake is always fine.\n\nFamily is central: Sunday lunches can last for hours, and young adults often live with their parents until they marry.\n\nTime is relaxed for social events: arriving 15–30 minutes late to a party is normal, but be on time for work and official appointments. In Spain, shops may close in the afternoon, and dinner starts around 9 or 10 pm.",
          "Испани хэлтнүүд дулаахан, илэрхийлэлтэй. Испанид найз нөхөд, шинэ танил хацар дээр хоёр удаа зөөлөн үнсэлцэж (баруун, дараа нь зүүн) мэндэлдэг; Латин Америкт нэг үнсэлт түгээмэл. Эрэгтэйчүүд ихэвчлэн гар барьдаг. Бизнест гар барих нь үргэлж тохиромжтой.\n\nГэр бүл бол гол: Ням гарагийн өдрийн хоол хэдэн цагаар үргэлжилж болох бөгөөд залуучууд ихэвчлэн гэрлэх хүртлээ эцэг эхтэйгээ амьдардаг.\n\nНийгмийн арга хэмжээнд цаг тайван: үдэшлэгт 15–30 минут хоцорч очих нь хэвийн ч ажил, албан уулзалтад цагтаа очоорой. Испанид дэлгүүрүүд үдээс хойш хаагдаж болох бөгөөд оройн хоол 21–22 цагт эхэлдэг.",
        ),
      ),
    ],
    vocabulary: [w("el beso", "эль бэсо", "kiss", "үнсэлт"), w("la familia", "ла фамилиа", "family", "гэр бүл"), w("la siesta", "ла сиэста", "afternoon nap", "үдийн нойр"), w("tarde", "тардэ", "late; afternoon", "оройтсон; үдээс хойш")],
    examples: [ex("¡Encantada! ¿Dos besos?", "энкантада! дос бэсос?", "Танилцсандаа баяртай байна! Хоёр үнсэлт үү?")],
    quiz: quiz([
      q("we3", bi("In Spain, friends often greet with…", "Испанид найз нөхөд ихэвчлэн… мэндэлдэг"), [bi("two kisses on the cheeks", "хацар дээр хоёр үнсэлтээр"), bi("a deep bow", "гүн бөхийлтөөр"), bi("no contact at all", "огт хүрэлцэхгүйгээр")], 0),
      q("we4", bi("Dinner in Spain usually starts around…", "Испанид оройн хоол ихэвчлэн… эхэлдэг"), [bi("9–10 pm", "21–22 цагт"), bi("5 pm", "17 цагт"), bi("midnight", "шөнө дундад")], 0),
    ]),
  },
);

const fiestasEs: Lesson = lesson(
  "fiestas",
  bi("Fiestas and holidays", "Баяр наадам"),
  bi("Twelve grapes, the Three Kings, Holy Week and the Day of the Dead.", "Арван хоёр усан үзэм, Гурван хаан, Ариун долоо хоног, Нас барагсдын өдөр."),
  {
    minutes: 11,
    blocks: [
      text(
        null,
        bi(
          "On New Year's Eve Spaniards eat twelve grapes, one for each stroke of midnight, for twelve lucky months. In Spain and much of Latin America children get presents from the Three Kings (los Reyes Magos) on 6 January.\n\nHoly Week (Semana Santa), before Easter, brings religious processions. Each town has its own fiesta: the running of the bulls in Pamplona, the tomato fight (La Tomatina) near Valencia. In Mexico, the Day of the Dead (Día de Muertos, 1–2 November) honours ancestors with altars, flowers and food, an idea Mongolians, who also honour their ancestors, will understand.",
          "Шинэ жилийн өмнөх шөнө испаничууд шөнө дундын цагийн цохилт бүрд нэг нэгээр нь арван хоёр усан үзэм идэж, арван хоёр сарын аз хүсдэг. Испани болон Латин Америкийн ихэнх оронд хүүхдүүд 1-р сарын 6-нд Гурван хаан (los Reyes Magos)-аас бэлэг авдаг.\n\nУлаан өндөгний баярын өмнөх Ариун долоо хоног (Semana Santa)-т шашны жагсаал болдог. Хот бүр өөрийн баяртай: Памплонагийн бухтай гүйлт, Валенсийн ойролцоох улаан лоолийн тулаан (La Tomatina). Мексикт Нас барагсдын өдөр (Día de Muertos, 11-р сарын 1–2) тахилын ширээ, цэцэг, хоолоор өвөг дээдсээ хүндэтгэдэг нь өвөг дээдсээ мөн хүндэлдэг монголчуудад ойлгомжтой санаа юм.",
        ),
      ),
    ],
    vocabulary: [w("la fiesta", "ла фиэста", "party, festival", "баяр, үдэшлэг"), w("la Navidad", "ла навидад", "Christmas", "Зул сар"), w("¡Feliz Año Nuevo!", "фэлис аньо нуэво!", "Happy New Year!", "Шинэ оны мэнд!"), w("las uvas", "лас увас", "grapes", "усан үзэм")],
    quiz: quiz([
      q("fi1", bi("On New Year's Eve Spaniards eat…", "Шинэ жилийн өмнөх шөнө испаничууд… иддэг"), [bi("twelve grapes", "арван хоёр усан үзэм"), bi("dumplings", "банш"), bi("mooncakes", "сарны боов")], 0),
      q("fi2", bi("The Day of the Dead is celebrated in…", "Нас барагсдын өдрийг… тэмдэглэдэг"), [bi("Mexico", "Мексикт"), bi("Spain only", "зөвхөн Испанид"), bi("Argentina only", "зөвхөн Аргентинд")], 0),
    ]),
  },
);

const foodEsCulture: Lesson = lesson(
  "paella-tapas-and-tacos",
  bi("Paella, tapas and tacos", "Паелья, тапас, тако"),
  bi("Food from Spain and Latin America.", "Испани, Латин Америкийн хоол."),
  {
    minutes: 10,
    blocks: [
      image("/images/spanish/paella.jpg", bi("Paella", "Паелья"), bi("Paella valenciana. Photo: Wikimedia Commons, CC0.", "Валенси маягийн паелья. Зураг: Wikimedia Commons, CC0.")),
      text(
        null,
        bi(
          "From Spain: paella, a rice dish from Valencia cooked in a wide pan; tortilla española, a thick potato omelette; jamón, cured ham; and tapas, small plates shared with drinks. Olive oil is used in almost everything.\n\nFrom Latin America: Mexican tacos, tamales and spicy salsas; Argentine steak (asado) and the shared mate tea; Peruvian ceviche (raw fish in lime). Meal times and dishes change from country to country, so ask: ¿Qué me recomienda? (what do you recommend?).",
          "Испаниас: Валенсиас гаралтай, өргөн тогоонд чанадаг будаатай хоол паелья; төмстэй өтгөн омлет tortilla española; утсан гахайн мах jamón; ундаатай хамт хуваалцдаг жижиг таваг хоол тапас. Бараг бүх зүйлд оливын тос хэрэглэдэг.\n\nЛатин Америкаас: Мексикийн тако, тамале, халуун ногоотой салса; Аргентины шарсан мах (asado), хуваалцаж уудаг мате цай; Перугийн севиче (лаймтай түүхий загас). Хоолны цаг, хоол орон орноор өөр тул ¿Qué me recomienda? (та юу санал болгох вэ?) гэж асуугаарай.",
        ),
      ),
    ],
    vocabulary: [w("la paella", "ла паэя", "paella", "паелья"), w("las tapas", "лас тапас", "tapas (small plates)", "тапас (жижиг хоол)"), w("el aceite de oliva", "эль асэйтэ дэ олива", "olive oil", "оливын тос"), w("¡Buen provecho!", "буэн провэчо!", "enjoy your meal!", "сайхан хооллоорой!")],
    quiz: quiz([
      q("fs1", bi("Paella comes from…", "Паелья… -аас гаралтай"), [bi("Valencia, Spain", "Испанийн Валенси"), bi("Mexico City", "Мехико"), bi("Lima", "Лима")], 0),
      q("fs2", bi("Mate is…", "Мате бол…"), [bi("a shared tea drunk in Argentina", "Аргентинд хуваалцаж уудаг цай"), bi("a Spanish dance", "испани бүжиг"), bi("a type of taco", "такогийн төрөл")], 0),
    ]),
  },
);

const lifeEs: Lesson = lesson(
  "study-work-and-daily-life-in-spain",
  bi("Study, work and daily life", "Сурлага, ажил, өдөр тутам"),
  bi("Studying in Spain and Latin America, the NIE, and staying safe.", "Испани, Латин Америкт суралцах, NIE, аюулгүй байх."),
  {
    minutes: 10,
    blocks: [
      text(
        null,
        bi(
          "Spain's public universities are relatively affordable, and Spanish opens doors across 20 countries. Foreign residents in Spain need an NIE (foreigner identity number) for work, renting and banking. In Latin America, Mexico, Chile and Argentina attract many international students.\n\nDaily life is lived outside: plazas, cafés and evening walks (el paseo). In big cities, watch your phone and bag in crowded places, as anywhere. Learn a few local words in each country; people love it when you try.",
          "Испанийн улсын их сургуулиуд харьцангуй хямд бөгөөд испани хэл 20 оронд үүд хаалга нээнэ. Испанид оршин суугаа гадаадын иргэд ажил, түрээс, банкны үйлчилгээнд NIE (гадаадын иргэний дугаар) хэрэгтэй. Латин Америкт Мексик, Чили, Аргентин олон гадаад оюутныг татдаг.\n\nӨдөр тутмын амьдрал гадаа өрнөдөг: талбай, кафе, оройн зугаалга (el paseo). Том хотуудад хаана ч адил хөл хөдөлгөөн ихтэй газар утас, цүнхээ анхаараарай. Орон бүрт нутгийн хэдэн үг сураарай; хичээж байгааг тань хүмүүс их үнэлдэг.",
        ),
      ),
      note(bi("Emergency numbers: 112 in Spain and the EU, 911 in Mexico and many Latin American countries.", "Яаралтай тусламжийн дугаар: Испани, ЕХ-д 112, Мексик болон Латин Америкийн олон оронд 911.")),
    ],
    vocabulary: [w("la universidad", "ла унивэрсидад", "university", "их сургууль"), w("el trabajo", "эль трабахо", "work", "ажил"), w("la plaza", "ла пласа", "town square", "талбай"), w("el paseo", "эль пасэо", "stroll", "зугаалга")],
    quiz: quiz([
      q("ls1", bi("The NIE is…", "NIE бол…"), [bi("a foreigner identity number in Spain", "Испани дахь гадаадын иргэний дугаар"), bi("a dish", "хоол"), bi("a holiday", "баяр")], 0),
      q("ls2", bi("The emergency number in Spain is…", "Испанийн яаралтай тусламжийн дугаар…"), [bi("112", "112"), bi("103", "103"), bi("999", "999")], 0),
    ]),
  },
);

export const spanishCulture: Course = {
  slug: "spanish-culture-and-customs",
  category: "spanish",
  subject: "es",
  level: "Intro",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("The Spanish-Speaking World: Culture and Customs", "Испани хэлтэй орнуудын соёл, ёс заншил"),
  subtitle: bi("Greetings, fiestas, food and daily life in Spain and Latin America.", "Испани, Латин Америкийн мэндчилгээ, баяр, хоол, өдөр тутам."),
  description: bi(
    "What to know before you study, work or travel in Spain or Latin America: one language and many countries, greetings, family and a relaxed sense of time, New Year's grapes and the Day of the Dead, paella, tapas and tacos, and practical daily life. Short, practical lessons with the words you'll need.",
    "Испани, Латин Америкт суралцах, ажиллах, аялахаас өмнө мэдэх зүйлс: нэг хэл, олон орон, мэндчилгээ, гэр бүл, тайван цагийн мэдрэмж, шинэ жилийн усан үзэм ба Нас барагсдын өдөр, паелья, тапас, тако, өдөр тутмын амьдрал. Хэрэгтэй үгтэй богино, практик хичээлүүд.",
  ),
  image: "/images/spanish/paella.jpg",
  imageAlt: bi("Paella", "Паелья"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Know the Spanish-speaking countries and their differences", "Испани хэлтэй орнууд, тэдгээрийн ялгааг мэдэх"),
    bi("Greet people the right way in Spain and Latin America", "Испани, Латин Америкт зөв мэндлэх"),
    bi("Know the main fiestas and dishes", "Гол баяр, хоолыг мэдэх"),
    bi("Prepare for study and daily life abroad", "Гадаадад суралцах, амьдрахад бэлтгэх"),
  ],
  price: { usd: 15, mnt: 52000 },
  modules: [
    { slug: "people-and-manners", number: 1, title: bi("People and Manners", "Хүмүүс ба ёс зүй"), summary: bi("The Spanish-speaking world and greetings.", "Испани хэлтэй ертөнц ба мэндчилгээ."), lessons: [hispanicWorld, warmthEs] },
    { slug: "celebrations-and-daily-life", number: 2, title: bi("Celebrations and Daily Life", "Баяр ёслол ба өдөр тутам"), summary: bi("Fiestas, food and daily life.", "Баяр, хоол, өдөр тутам."), lessons: [fiestasEs, foodEsCulture, lifeEs] },
  ] satisfies Module[],
};

// ---------- History ----------

const alAndalus: Lesson = lesson(
  "romans-and-al-andalus",
  bi("Romans and al-Andalus", "Ромчууд ба Аль-Андалус"),
  bi("Latin roots and eight centuries of Muslim Spain.", "Латин үндэс ба лалын шашинт Испанийн найман зуун."),
  {
    minutes: 10,
    free: true,
    blocks: [
      image("/images/spanish/alhambra.jpg", bi("The Alhambra in Granada at sunset", "Нар жаргах үеийн Гранадагийн Альгамбра"), bi("The Alcazaba of the Alhambra, Granada. Photo: Wikimedia Commons, CC0.", "Гранадагийн Альгамбрагийн Алькасаба. Зураг: Wikimedia Commons, CC0.")),
      text(
        null,
        bi(
          "The Romans ruled the Iberian Peninsula for about 600 years, and Spanish grew out of their Latin. After Rome fell, the Visigoths ruled until 711, when Muslim armies from North Africa crossed into Spain.\n\nAl-Andalus, Muslim Spain, became a centre of science, philosophy and architecture, with Córdoba one of Europe's greatest cities. Christian kingdoms in the north slowly pushed south in the Reconquista. The last Muslim kingdom, Granada, with its palace the Alhambra, fell in 1492. Thousands of Spanish words come from Arabic: aceite (oil), azúcar (sugar), ojalá (I hope).",
          "Ромчууд Иберийн хойгийг 600 орчим жил захирсан бөгөөд испани хэл тэдний латин хэлнээс үүссэн. Ром унасны дараа вестготууд 711 он хүртэл захирч, тэр жил Хойд Африкаас лалын шашинт цэрэг Испани руу гатлан иржээ.\n\nЛалын шашинт Испани буюу Аль-Андалус шинжлэх ухаан, гүн ухаан, архитектурын төв болж, Кордоба Европын хамгийн агуу хотуудын нэг байв. Хойд зүгийн Христийн вант улсууд Реконкистагаар аажмаар урагш шахсан. Альгамбра ордонтой сүүлчийн лалын вант улс Гранада 1492 онд унажээ. Мянга мянган испани үг араб хэлнээс гаралтай: aceite (тос), azúcar (элсэн чихэр), ojalá (ёстой л…).",
        ),
      ),
    ],
    vocabulary: [w("la historia", "ла историа", "history", "түүх"), w("el palacio", "эль паласио", "palace", "ордон"), w("el árabe", "эль арабэ", "Arabic", "араб хэл")],
    quiz: quiz([
      q("aa1", bi("Spanish grew out of…", "Испани хэл… -аас үүссэн"), [bi("Latin", "латин хэл"), bi("Arabic", "араб хэл"), bi("Greek", "грек хэл")], 0),
      q("aa2", bi("The Alhambra is in…", "Альгамбра… хотод байдаг"), [bi("Granada", "Гранада"), bi("Madrid", "Мадрид"), bi("Mexico City", "Мехико")], 0),
    ]),
  },
);

const year1492: Lesson = lesson(
  "1492",
  bi("1492: a turning point", "1492: эргэлтийн цэг"),
  bi("Granada, Columbus and the first Spanish grammar.", "Гранада, Колумб, испани хэлний анхны дүрэм."),
  {
    minutes: 10,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "1492 changed Spain and the world. Queen Isabella and King Ferdinand, whose marriage had united Castile and Aragon, conquered Granada. In the same year they expelled Spain's Jews, and later Muslims were forced to convert or leave.\n\nAlso in 1492, Christopher Columbus, sailing for Spain to find a route to Asia, reached the Caribbean, beginning European contact with the Americas. And Antonio de Nebrija published the first grammar of the Spanish language, one of the first of any modern European language.",
          "1492 он Испани болон дэлхийг өөрчилсөн. Гэрлэлтээрээ Кастиль, Арагоныг нэгтгэсэн хатан Изабелла, хаан Фердинанд Гранадыг эзэлсэн. Мөн тэр жил тэд Испанийн еврейчүүдийг хөөж, хожим лалын шашинтнуудыг шашнаа солих эсвэл гарахыг албадсан.\n\nМөн 1492 онд Ази руу зам хайж Испанийн нэрийн өмнөөс далайд гарсан Христофор Колумб Карибын тэнгист хүрч, европчууд Америк тивтэй харилцаж эхэлсэн. Антонио де Небриха испани хэлний анхны дүрмийг хэвлүүлсэн нь орчин үеийн Европын хэлнүүдийн анхны дүрмийн нэг юм.",
        ),
      ),
    ],
    vocabulary: [w("la reina", "ла рэйна", "queen", "хатан хаан"), w("el rey", "эль рэй", "king", "хаан"), w("el barco", "эль барко", "ship", "хөлөг онгоц")],
    quiz: quiz([
      q("y1", bi("What happened in 1492?", "1492 онд юу болсон бэ?"), [bi("Granada fell and Columbus reached the Americas", "Гранада унаж, Колумб Америкт хүрсэн"), bi("Spain joined the EU", "Испани ЕХ-нд элссэн"), bi("The Romans arrived", "Ромчууд ирсэн")], 0),
      q("y2", bi("Columbus was trying to reach…", "Колумб… хүрэхийг зорьж байсан"), [bi("Asia", "Ази"), bi("Africa", "Африк"), bi("the North Pole", "Хойд туйл")], 0),
    ]),
  },
);

const empireEs: Lesson = lesson(
  "the-spanish-empire",
  bi("The Spanish Empire", "Испанийн эзэнт гүрэн"),
  bi("Conquest of the Americas, silver, and its cost.", "Америк тивийг эзэлсэн нь, мөнгө, түүний үнэ."),
  {
    minutes: 11,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "In the 1500s Spanish conquistadors overthrew the Aztec Empire in Mexico (1521) and the Inca Empire in Peru (1530s). Spain built an empire “on which the sun never set”, from the Americas to the Philippines, and silver from Bolivia and Mexico flowed across the world, even reaching China.\n\nThe cost for the peoples of the Americas was terrible: war, forced labour and new diseases killed millions. Spanish and Catholicism spread across the continent, mixing with Indigenous and African cultures to create the rich, varied cultures of Latin America today. The 1500s and 1600s were also Spain's literary Golden Age: Cervantes wrote Don Quixote (1605).",
          "1500-аад онд испани байлдан дагуулагчид Мексикийн Ацтекийн эзэнт гүрэн (1521), Перугийн Инкийн эзэнт гүрнийг (1530-аад он) мөхөөсөн. Испани Америк тивээс Филиппин хүртэл «нар хэзээ ч жаргадаггүй» эзэнт гүрэн байгуулж, Боливи, Мексикийн мөнгө (металл) дэлхий даяар, тэр ч байтугай Хятад хүртэл урсаж байв.\n\nАмерик тивийн ард түмнүүдэд асар их хохирол учирсан: дайн, албадан хөдөлмөр, шинэ өвчин сая сая хүний амийг авсан. Испани хэл, католик шашин тив даяар дэлгэрч, уугуул болон африк соёлтой холилдон өнөөгийн Латин Америкийн баялаг, олон янзын соёлыг бий болгосон. 1500–1600-аад он бол Испанийн уран зохиолын алтан үе: Сервантес «Дон Кихот» (1605)-ыг бичжээ.",
        ),
      ),
    ],
    vocabulary: [w("el imperio", "эль импэрио", "empire", "эзэнт гүрэн"), w("la plata", "ла плата", "silver", "мөнгө (металл)"), w("Don Quijote", "дон кихотэ", "Don Quixote", "Дон Кихот")],
    quiz: quiz([
      q("em3", bi("Which empire fell to Spain in Mexico in 1521?", "1521 онд Мексикт аль эзэнт гүрэн Испанид унасан бэ?"), [bi("the Aztec Empire", "Ацтекийн эзэнт гүрэн"), bi("the Inca Empire", "Инкийн эзэнт гүрэн"), bi("the Roman Empire", "Ромын эзэнт гүрэн")], 0),
      q("em4", bi("Who wrote Don Quixote?", "«Дон Кихот»-ыг хэн бичсэн бэ?"), [bi("Cervantes", "Сервантес"), bi("Columbus", "Колумб"), bi("Bolívar", "Боливар")], 0),
    ]),
  },
);

const independenceEs: Lesson = lesson(
  "latin-american-independence",
  bi("Latin American independence", "Латин Америкийн тусгаар тогтнол"),
  bi("Bolívar, San Martín and new nations.", "Боливар, Сан Мартин ба шинэ улсууд."),
  {
    minutes: 10,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "In the early 1800s, while Napoleon occupied Spain, independence movements rose across Spanish America. Leaders like Simón Bolívar in the north and José de San Martín in the south led long wars, and by the 1820s most of Latin America was independent. Mexico won independence in 1821.\n\nBolívar dreamed of one great American nation, but the region became many republics. Spain lost its last American colonies, Cuba and Puerto Rico, in 1898.",
          "1800-аад оны эхээр Наполеон Испанийг эзэлж байх үед Испанийн Америк даяар тусгаар тогтнолын хөдөлгөөн өрнөсөн. Хойд хэсэгт Симон Боливар, өмнөд хэсэгт Хосе де Сан Мартин зэрэг удирдагчид урт дайныг удирдаж, 1820-иод он гэхэд Латин Америкийн ихэнх нь тусгаар тогтносон. Мексик 1821 онд тусгаар тогтнолоо олсон.\n\nБоливар Америкийн нэг агуу улсыг мөрөөдөж байсан ч бүс нутаг олон бүгд найрамдах улс болжээ. Испани Америк дахь сүүлчийн колониуд болох Куба, Пуэрто-Рикогоо 1898 онд алдсан.",
        ),
      ),
    ],
    vocabulary: [w("la independencia", "ла индэпэндэнсиа", "independence", "тусгаар тогтнол"), w("la república", "ла рэпублика", "republic", "бүгд найрамдах улс"), w("libre", "либрэ", "free", "чөлөөт")],
    quiz: quiz([
      q("in6", bi("Simón Bolívar is famous for…", "Симон Боливар… -аараа алдартай"), [bi("leading independence in South America", "Өмнөд Америкийн тусгаар тогтнолыг удирдсан"), bi("writing Don Quixote", "«Дон Кихот»-ыг бичсэн"), bi("building the Alhambra", "Альгамбрыг барьсан")], 0),
      q("in7", bi("Mexico became independent in…", "Мексик… онд тусгаар тогтносон"), [bi("1821", "1821"), bi("1492", "1492"), bi("1975", "1975")], 0),
    ]),
  },
);

const modernSpain: Lesson = lesson(
  "civil-war-to-democracy",
  bi("From civil war to democracy", "Иргэний дайнаас ардчилал хүртэл"),
  bi("1936–1939, Franco, and Spain's peaceful transition.", "1936–1939, Франко, Испанийн тайван шилжилт."),
  {
    minutes: 10,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "The Spanish Civil War (1936–1939) between the Republic and General Franco's Nationalists killed hundreds of thousands. Franco ruled as a dictator until his death in 1975.\n\nSpain then made a famous peaceful transition: King Juan Carlos I supported democracy, a new constitution was approved in 1978, and in 1986 Spain joined the European Community. In a few decades Spain became a modern, open country and one of the world's top tourist destinations, an example often studied by other young democracies, including Mongolia after 1990.",
          "Бүгд Найрамдах Улс, генерал Франкогийн үндсэрхэг хүчний хоорондох Испанийн иргэний дайн (1936–1939) хэдэн зуун мянган хүний амийг авсан. Франко 1975 онд нас барах хүртлээ дарангуйлагчаар засаглажээ.\n\nҮүний дараа Испани алдартай тайван шилжилт хийсэн: хаан I Хуан Карлос ардчиллыг дэмжиж, 1978 онд шинэ үндсэн хууль батлагдаж, 1986 онд Испани Европын хамтын нийгэмлэгт элссэн. Хэдхэн арван жилд Испани орчин үеийн, нээлттэй, дэлхийн тэргүүлэх аялал жуулчлалын орон болсон нь 1990 оноос хойшх Монгол зэрэг залуу ардчилсан орнуудын ихэвчлэн судалдаг жишээ юм.",
        ),
      ),
    ],
    vocabulary: [w("la guerra", "ла гэрра", "war", "дайн"), w("la democracia", "ла дэмокрасиа", "democracy", "ардчилал"), w("la constitución", "ла конститусион", "constitution", "үндсэн хууль")],
    quiz: quiz([
      q("ms1", bi("Spain's democratic constitution dates from…", "Испанийн ардчилсан үндсэн хууль… онд батлагдсан"), [bi("1978", "1978"), bi("1492", "1492"), bi("1936", "1936")], 0),
      q("ms2", bi("Spain joined the European Community in…", "Испани Европын хамтын нийгэмлэгт… онд элссэн"), [bi("1986", "1986"), bi("1898", "1898"), bi("2020", "2020")], 0),
    ]),
  },
);

const spanishToday: Lesson = lesson(
  "spanish-today",
  bi("Spanish today, and Mongolia", "Өнөөгийн испани хэл ба Монгол"),
  bi("A world language, and why it's useful for Mongolians.", "Дэлхийн хэл, монголчуудад яагаад хэрэгтэй вэ."),
  {
    minutes: 9,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "Spanish is now the world's second most spoken first language and one of the official languages of the United Nations. It is growing fast in the United States, and Latin American music, films and football are followed everywhere.\n\nFor Mongolians, Spanish opens study and work in Spain and Latin America, helps in tourism (visitors from Spain, Mexico and Argentina come to see the steppe and Naadam), and connects to fellow mining countries like Chile and Peru, which share many of Mongolia's challenges and opportunities.",
          "Испани хэл одоо эх хэлээрээ ярьдаг хүний тоогоор дэлхийд хоёрт ордог бөгөөд НҮБ-ын албан ёсны хэлний нэг. АНУ-д хурдан өсөж байгаа бөгөөд Латин Америкийн хөгжим, кино, хөлбөмбөгийг хаа сайгүй сонирхдог.\n\nМонголчуудад испани хэл Испани, Латин Америкт суралцах, ажиллах боломж нээж, аялал жуулчлалд тусалж (Испани, Мексик, Аргентинаас тал нутаг, Наадам үзэхээр аялагчид ирдэг), Монголтой олон сорилт, боломжоо хуваалцдаг Чили, Перу зэрэг уул уурхайн орнуудтай холбоно.",
        ),
      ),
      note(bi("Ready to start speaking? Continue with Spanish for Beginners — A1.", "Ярьж эхлэхэд бэлэн үү? «Испани хэлний анхан шат — A1» сургалтаар үргэлжлүүлээрэй.")),
    ],
    vocabulary: [w("el mundo", "эль мундо", "world", "дэлхий"), w("el idioma", "эль идиома", "language", "хэл"), w("el turismo", "эль туризмо", "tourism", "аялал жуулчлал")],
    quiz: quiz([
      q("st1", bi("Spanish is an official language of…", "Испани хэл бол… албан ёсны хэл"), [bi("the United Nations", "НҮБ-ын"), bi("Mongolia", "Монголын"), bi("China", "Хятадын")], 0),
      q("st2", bi("Which mining country speaks Spanish?", "Аль уул уурхайн орон испаниар ярьдаг вэ?"), [bi("Chile", "Чили"), bi("Australia", "Австрали"), bi("Kazakhstan", "Казахстан")], 0),
    ]),
  },
);

export const spanishHistory: Course = {
  slug: "spanish-history-introduction",
  category: "spanish",
  subject: "es",
  level: "Intro",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("Spanish History: An Introduction", "Испанийн түүхийн танилцуулга"),
  subtitle: bi("From al-Andalus and 1492 to Latin American independence and today. Free.", "Аль-Андалус, 1492 оноос Латин Америкийн тусгаар тогтнол, өнөөг хүртэл. Үнэгүй."),
  description: bi(
    "Six short lessons on the history of Spain and the Spanish-speaking world: Romans and al-Andalus, the turning point of 1492, the Spanish Empire and its cost, Latin American independence, civil war and democracy, and Spanish as a world language today. Every lesson is free.",
    "Испани болон испани хэлтэй ертөнцийн түүхийн зургаан богино хичээл: Ромчууд ба Аль-Андалус, 1492 оны эргэлт, Испанийн эзэнт гүрэн ба түүний үнэ, Латин Америкийн тусгаар тогтнол, иргэний дайн ба ардчилал, өнөөгийн дэлхийн хэл болох испани хэл. Бүх хичээл үнэгүй.",
  ),
  image: "/images/spanish/alhambra.jpg",
  imageAlt: bi("The Alhambra in Granada", "Гранадагийн Альгамбра"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Place the main events of Spanish history on a timeline", "Испанийн түүхийн гол үйл явдлыг цаг хугацааны дагуу байршуулах"),
    bi("Explain how Spanish spread to the Americas, and at what cost", "Испани хэл Америк тивд хэрхэн, ямар үнээр дэлгэрснийг тайлбарлах"),
    bi("Describe Spain's path from dictatorship to democracy", "Испани дарангуйллаас ардчилал руу хэрхэн шилжсэнийг тайлбарлах"),
  ],
  price: null,
  modules: [
    { slug: "spain-and-the-world", number: 1, title: bi("Spain and the World", "Испани ба дэлхий"), summary: bi("Al-Andalus, 1492 and the empire.", "Аль-Андалус, 1492, эзэнт гүрэн."), lessons: [alAndalus, year1492, empireEs] },
    { slug: "new-nations", number: 2, title: bi("New Nations and Today", "Шинэ улсууд ба өнөөдөр"), summary: bi("Independence, democracy and Spanish today.", "Тусгаар тогтнол, ардчилал, өнөөгийн испани хэл."), lessons: [independenceEs, modernSpain, spanishToday] },
  ] satisfies Module[],
};
