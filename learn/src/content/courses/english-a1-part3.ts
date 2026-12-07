import type { Course, Lesson, Module } from "../types";
import { daysAndMonths, englishSounds, helloGoodbye, introduceYourself, numbers, pleaseThankYou, theAlphabet, theTime, whyEnglish } from "./english-a1";
import { atACafe, coloursAndClothes, describingPeople, foodAndDrink, howMuch, myFamily, presentSimple, toBe } from "./english-a1-part2";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/* English for Beginners — A1, modules 9–11 and the course. DRAFT CONTENT, same status as english-a1.ts. */

const myDay: Lesson = lesson(
  "my-daily-routine",
  bi("My day", "Миний өдөр"),
  bi("Daily routine, and how often: always, usually, never.", "Өдөр тутмын хэвшил, хэр олон: always, usually, never."),
  {
    minutes: 13,
    blocks: [
      text(
        null,
        bi(
          "Talk about your day with the present simple: I get up at seven. I have breakfast. I go to work by bus.\n\nWords for how often go before the verb: I always drink tea in the morning. She usually walks to school. We never eat fast food. With is/are they go after: He is always late.",
          "Өдрийнхөө тухай энгийн одоо цагаар ярина: I get up at seven. I have breakfast. I go to work by bus.\n\nДавтамжийн үгс үйл үгийн өмнө ирнэ: I always drink tea in the morning (үргэлж). She usually walks to school (ихэвчлэн). We never eat fast food (хэзээ ч). Is/are-ийн дараа ирнэ: He is always late.",
        ),
      ),
    ],
    vocabulary: [
      w("get up", "гэт ап", "get up", "босох"),
      w("have breakfast", "хэв брэкфаст", "have breakfast", "өглөөний цай уух"),
      w("go to work", "гоу ту вөрк", "go to work", "ажилдаа явах"),
      w("come home", "кам хоум", "come home", "гэртээ ирэх"),
      w("go to bed", "гоу ту бэд", "go to bed", "унтахаар хэвтэх"),
      w("always", "олвэйз", "always", "үргэлж"),
      w("usually", "южуэли", "usually", "ихэвчлэн"),
      w("sometimes", "самтаймз", "sometimes", "заримдаа"),
      w("never", "нэвэр", "never", "хэзээ ч"),
    ],
    examples: [
      ex("I usually get up at seven o'clock.", "ай южуэли гэт ап эт сэвэн оклок.", "Би ихэвчлэн долоон цагт босдог."),
      ex("She never drinks coffee.", "ши нэвэр дринкс кофи.", "Тэр хэзээ ч кофе уудаггүй."),
    ],
    quiz: quiz([
      q("md1", bi("Where does “always” go?", "“always” хаана орох вэ?"), [bi("I always walk to work.", "I always walk to work."), bi("I walk always to work.", "I walk always to work."), bi("Always I walk work.", "Always I walk work.")], 0),
      q("md2", bi("“Never” means…", "“Never” гэдэг нь…"), [bi("not at any time", "хэзээ ч үгүй"), bi("every day", "өдөр бүр"), bi("sometimes", "заримдаа")], 0),
    ]),
  },
);

const theWeather: Lesson = lesson(
  "the-weather-in-english",
  bi("The weather and seasons", "Цаг агаар ба улирал"),
  bi("It's cold, it's sunny: the favourite topic of small talk.", "Хүйтэн, нартай: ярианы хамгийн дуртай сэдэв."),
  {
    minutes: 11,
    blocks: [
      text(
        null,
        bi(
          "Weather sentences start with It's: It's cold. It's sunny. It's raining. It's snowing. Ask: What's the weather like today?\n\nThe four seasons are spring, summer, autumn (fall in America) and winter. Use in: in winter, in summer.\n\nIn Britain especially, people start conversations with the weather: Lovely day, isn't it?",
          "Цаг агаарын өгүүлбэр It's-ээр эхэлнэ: It's cold. It's sunny. It's raining. It's snowing. Асуухдаа: What's the weather like today?\n\nДөрвөн улирал: spring (хавар), summer (зун), autumn (намар, Америкт fall), winter (өвөл). In хэрэглэнэ: in winter, in summer.\n\nЯлангуяа Британид яриагаа цаг агаараас эхэлдэг: Lovely day, isn't it? (Сайхан өдөр байна, тийм үү?)",
        ),
      ),
    ],
    vocabulary: [
      w("weather", "вэзэр", "weather", "цаг агаар"),
      w("hot", "хот", "hot", "халуун"),
      w("cold", "коулд", "cold", "хүйтэн"),
      w("sunny", "сани", "sunny", "нартай"),
      w("windy", "винди", "windy", "салхитай"),
      w("rain", "рэйн", "rain", "бороо"),
      w("snow", "сноу", "snow", "цас"),
      w("winter", "винтэр", "winter", "өвөл"),
      w("summer", "самэр", "summer", "зун"),
    ],
    examples: [
      ex("It's very cold in Ulaanbaatar in winter.", "итс вэри коулд ин улаанбаатар ин винтэр.", "Өвөл Улаанбаатарт маш хүйтэн байдаг."),
      ex("What's the weather like today? — It's sunny and windy.", "уотс зэ вэзэр лайк тудэй? — итс сани энд винди.", "Өнөөдөр цаг агаар ямар байна? — Нартай, салхитай."),
    ],
    quiz: quiz([
      q("wt1", bi("___ raining.", "___ raining."), [bi("It's", "It's"), bi("Is", "Is"), bi("They're", "They're")], 0),
      q("wt2", bi("In America, autumn is also called…", "Америкт намрыг бас … гэдэг"), [bi("fall", "fall"), bi("spring", "spring"), bi("winter", "winter")], 0),
    ]),
  },
);

const directions: Lesson = lesson(
  "asking-for-directions",
  bi("Asking the way", "Зам асуух"),
  bi("Where is…? Left, right and straight on.", "… хаана байдаг вэ? Зүүн, баруун, чигээрээ."),
  {
    minutes: 13,
    blocks: [
      text(
        null,
        bi(
          "Ask politely: Excuse me, where is the station? Is there a bank near here? How do I get to the museum?\n\nYou will hear: Go straight on (чигээрээ яв). Turn left / turn right (зүүн / баруун тийш эргэ). It's on the left. It's next to the hotel (зочид буудлын хажууд). It's opposite the park (цэцэрлэгт хүрээлэнгийн эсрэг талд).\n\nIf you didn't understand: Sorry, can you say that again, please? Can you speak more slowly?",
          "Эелдгээр асуу: Excuse me, where is the station? Is there a bank near here? How do I get to the museum?\n\nИйм хариулт сонсоно: Go straight on (чигээрээ яв). Turn left / turn right (зүүн / баруун тийш эргэ). It's on the left (зүүн талд байна). It's next to the hotel (зочид буудлын хажууд). It's opposite the park (цэцэрлэгт хүрээлэнгийн эсрэг талд).\n\nОйлгоогүй бол: Sorry, can you say that again, please? (Дахиад хэлж өгөхгүй юу?) Can you speak more slowly? (Арай удаан ярихгүй юу?)",
        ),
      ),
    ],
    vocabulary: [
      w("left", "лэфт", "left", "зүүн"),
      w("right", "райт", "right", "баруун"),
      w("straight on", "стрэйт он", "straight on", "чигээрээ"),
      w("near", "ниэр", "near", "ойрхон"),
      w("next to", "нэкст ту", "next to", "хажууд"),
      w("station", "стэйшн", "station", "буудал"),
      w("street", "стрийт", "street", "гудамж"),
      w("map", "мэп", "map", "газрын зураг"),
    ],
    examples: [
      ex("Excuse me, is there a pharmacy near here?", "экскьюз ми, из зэр э фармаси ниэр хиэр?", "Уучлаарай, ойрхон эмийн сан байна уу?"),
      ex("Go straight on and turn left.", "гоу стрэйт он энд төрн лэфт.", "Чигээрээ яваад зүүн тийш эргэ."),
      ex("Can you speak more slowly, please?", "кэн ю спийк мор слоули, плийз?", "Арай удаан ярихгүй юу?"),
    ],
    quiz: quiz([
      q("di1", bi("“Turn right” means…", "“Turn right” гэдэг нь…"), [bi("turn to the right", "баруун тийш эргэ"), bi("turn to the left", "зүүн тийш эргэ"), bi("go straight", "чигээрээ яв")], 0),
      q("di2", bi("You didn't understand. You say…", "Ойлгоогүй үедээ…"), [bi("Sorry, can you say that again?", "Sorry, can you say that again?"), bi("You're welcome.", "You're welcome."), bi("Good night.", "Good night.")], 0),
    ]),
  },
);

const airportHotel: Lesson = lesson(
  "airport-and-hotel",
  bi("At the airport and hotel", "Нисэх буудал, зочид буудалд"),
  bi("Passport control, checking in and asking for help.", "Паспортын хяналт, бүртгүүлэх, тусламж хүсэх."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("At the airport", "Нисэх буудалд"),
        bi(
          "At passport control you may be asked: What is the purpose of your visit? (Ямар зорилгоор ирсэн бэ?) Answer: I'm here on holiday / for work / to study. How long are you staying? — For two weeks.\n\nUseful words: passport, ticket, boarding pass, gate, luggage (baggage), flight, delayed (хойшилсон).",
          "Паспортын хяналтад ингэж асууж магадгүй: What is the purpose of your visit? (Ямар зорилгоор ирсэн бэ?) Хариулт: I'm here on holiday / for work / to study. How long are you staying? (Хэр удаан байх вэ?) — For two weeks.\n\nХэрэгтэй үгс: passport (паспорт), ticket (тасалбар), boarding pass (суух тасалбар), gate (гарц), luggage (ачаа тээш), flight (нислэг), delayed (хойшилсон).",
        ),
      ),
      text(
        bi("At the hotel", "Зочид буудалд"),
        bi(
          "Checking in: Hello, I have a reservation. My name is… Ask: What time is breakfast? What's the Wi-Fi password? Could you call a taxi for me, please?\n\nIf something is wrong: The air conditioning doesn't work. Could I have another towel, please?",
          "Бүртгүүлэхдээ: Hello, I have a reservation (Би захиалгатай). My name is… Асуухдаа: What time is breakfast? What's the Wi-Fi password? Could you call a taxi for me, please?\n\nЯмар нэг юм болохгүй байвал: The air conditioning doesn't work (Агааржуулагч ажиллахгүй байна). Could I have another towel, please? (Дахиад нэг алчуур авч болох уу?)",
        ),
      ),
      note(
        bi(
          "Could you…? is even more polite than Can you…? Use it with staff and strangers.",
          "Could you…? нь Can you…?-ээс ч илүү эелдэг. Ажилтан, танихгүй хүмүүст хэрэглээрэй.",
        ),
      ),
    ],
    vocabulary: [
      w("passport", "паспорт", "passport", "паспорт"),
      w("ticket", "тикит", "ticket", "тасалбар"),
      w("flight", "флайт", "flight", "нислэг"),
      w("luggage", "лагиж", "luggage", "ачаа тээш"),
      w("reservation", "рэзэрвэйшн", "reservation, booking", "захиалга"),
      w("room", "рүүм", "room", "өрөө"),
      w("key", "кий", "key", "түлхүүр"),
      w("holiday", "холидэй", "holiday (vacation in the US)", "амралт"),
    ],
    examples: [
      ex("I'm here on holiday for two weeks.", "айм хиэр он холидэй фор ту вийкс.", "Би хоёр долоо хоног амрахаар ирсэн."),
      ex("Hello, I have a reservation. My name is Anu.", "хэлоу, ай хэв э рэзэрвэйшн. май нэйм из ану.", "Сайн байна уу, би захиалгатай. Намайг Ану гэдэг."),
      ex("Could you call a taxi for me, please?", "куд ю коол э такси фор ми, плийз?", "Надад такси дуудаж өгөхгүй юу?"),
    ],
    quiz: quiz([
      q("ah1", bi("“What is the purpose of your visit?” A good answer:", "“What is the purpose of your visit?”-д тохирох хариулт:"), [bi("I'm here to study.", "I'm here to study."), bi("I'm twenty.", "I'm twenty."), bi("It's sunny.", "It's sunny.")], 0),
      q("ah2", bi("Your bags at the airport are your…", "Нисэх буудал дахь цүнх, ачаа тань…"), [bi("luggage", "luggage"), bi("ticket", "ticket"), bi("gate", "gate")], 0),
      q("ah3", bi("The most polite request:", "Хамгийн эелдэг хүсэлт:"), [bi("Could you help me, please?", "Could you help me, please?"), bi("Help me.", "Help me."), bi("You help me.", "You help me.")], 0),
    ]),
  },
);

const review: Lesson = lesson(
  "english-a1-review",
  bi("Course review", "Сургалтын давтлага"),
  bi("Everything from the course in one page.", "Сургалтын бүх зүйлийг нэг хуудсанд."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("What you can now do", "Одоо юу хийж чадах вэ"),
        bi(
          "You can spell your name with the English alphabet, greet people at any time of day, introduce yourself, count to a hundred and tell the time. You can use am, is, are and talk about habits (I work, she works), describe your family, order food, shop, talk about your day and the weather, ask the way and get through an airport and hotel.",
          "Та одоо англи цагаан толгойгоор нэрээ үсэглэж, өдрийн аль ч цагт мэндэлж, өөрийгөө танилцуулж, зуу хүртэл тоолж, цаг хэлж чадна. Am, is, are хэрэглэж, дадал зуршлын тухай ярьж (I work, she works), гэр бүлээ тодорхойлж, хоол захиалж, дэлгүүр хэсэж, өдөр болон цаг агаарынхаа тухай ярьж, зам асууж, нисэх буудал, зочид буудалд харилцаж чадна.",
        ),
      ),
      text(
        bi("The five rules to remember", "Санах ёстой таван дүрэм"),
        bi(
          "1. The verb comes after the person: I read books.\n2. English always needs a verb: I am a student.\n3. He, she, it: add -s: she works.\n4. Questions start with do/does or the verb to be: Do you…? Is she…?\n5. Be polite: please, thank you, could you…?",
          "1. Үйл үг хүний араас ирнэ: I read books.\n2. Англи хэлэнд үйл үг заавал байна: I am a student.\n3. He, she, it-д -s нэмнэ: she works.\n4. Асуулт do/does эсвэл to be-ээр эхэлнэ: Do you…? Is she…?\n5. Эелдэг байгаарай: please, thank you, could you…?",
        ),
      ),
      note(
        bi(
          "Next step: watch short videos in English with subtitles, and say five new sentences aloud every day.",
          "Дараагийн алхам: англи хэлтэй богино бичлэгийг хадмалтай нь үзэж, өдөр бүр таван шинэ өгүүлбэр чангаар хэлж байгаарай.",
        ),
      ),
    ],
  },
);

const assessment: Lesson = lesson(
  "english-a1-assessment",
  bi("A1 assessment", "A1 шалгалт"),
  bi("Twelve questions across the whole course. Pass mark 70%.", "Бүх сургалтыг хамарсан арван хоёр асуулт. Тэнцэх оноо 70%."),
  {
    minutes: 20,
    blocks: [
      text(
        null,
        bi(
          "Answer the twelve questions below. You need 70% to pass. You can try again as many times as you like.",
          "Доорх арван хоёр асуултад хариулна уу. Тэнцэхийн тулд 70% авах шаардлагатай. Хэдэн ч удаа дахин оролдож болно.",
        ),
      ),
    ],
    quiz: {
      title: bi("A1 assessment", "A1 шалгалт"),
      passPercent: 70,
      questions: [
        q("ea1", bi("The letter “H” is called…", "“H” үсгийг … гэдэг"), [bi("эйч", "эйч"), bi("ха", "ха"), bi("эн", "эн")], 0),
        q("ea2", bi("At 10 am you meet your boss. You say…", "Өглөөний 10 цагт даргатайгаа уулзахдаа…"), [bi("Good morning", "Good morning"), bi("Good night", "Good night"), bi("Good evening", "Good evening")], 0),
        q("ea3", bi("I'm ___ engineer.", "I'm ___ engineer."), [bi("an", "an"), bi("a", "a"), bi("the", "the")], 0),
        q("ea4", bi("15 is…", "15 бол…"), [bi("fifteen", "fifteen"), bi("fifty", "fifty"), bi("five", "five")], 0),
        q("ea5", bi("Naadam is ___ July.", "Naadam is ___ July."), [bi("in", "in"), bi("on", "on"), bi("at", "at")], 0),
        q("ea6", bi("We ___ students.", "We ___ students."), [bi("are", "are"), bi("is", "is"), bi("am", "am")], 0),
        q("ea7", bi("My sister ___ in Seoul.", "My sister ___ in Seoul."), [bi("lives", "lives"), bi("live", "live"), bi("living", "living")], 0),
        q("ea8", bi("___ you like tea?", "___ you like tea?"), [bi("Do", "Do"), bi("Does", "Does"), bi("Are", "Are")], 0),
        q("ea9", bi("My father's father is my…", "Аавын аав бол миний…"), [bi("grandfather", "grandfather"), bi("brother", "brother"), bi("son", "son")], 0),
        q("ea10", bi("The polite way to order:", "Эелдэг захиалга:"), [bi("I'd like a soup, please.", "I'd like a soup, please."), bi("Soup now.", "Soup now."), bi("I want soup.", "I want soup.")], 0),
        q("ea11", bi("Choose the correct sentence.", "Зөв өгүүлбэрийг сонго."), [bi("She always gets up early.", "She always gets up early."), bi("She gets always up early.", "She gets always up early."), bi("Always she get up early.", "Always she get up early.")], 0),
        q("ea12", bi("“It's opposite the bank” means it is…", "“It's opposite the bank” гэдэг нь…"), [bi("across from the bank", "банкны эсрэг талд"), bi("inside the bank", "банкны дотор"), bi("far from the bank", "банкнаас хол")], 0),
      ],
    },
  },
);

const modules: Module[] = [
  { slug: "welcome", number: 1, title: bi("Welcome to English", "Англи хэлэнд тавтай морил"), summary: bi("Why English, and how the course works.", "Яагаад англи хэл, сургалт хэрхэн явагдах вэ."), lessons: [whyEnglish] },
  { slug: "alphabet-and-sounds", number: 2, title: bi("Alphabet and Sounds", "Цагаан толгой ба авиа"), summary: bi("The 26 letters and the sounds Mongolian doesn't have.", "26 үсэг ба монгол хэлэнд байхгүй авиа."), lessons: [theAlphabet, englishSounds] },
  { slug: "greetings", number: 3, title: bi("Greetings", "Мэндчилгээ"), summary: bi("Say hello, introduce yourself and be polite.", "Мэндлэх, өөрийгөө танилцуулах, эелдэг харилцах."), lessons: [helloGoodbye, introduceYourself, pleaseThankYou] },
  { slug: "numbers-and-time", number: 4, title: bi("Numbers and Time", "Тоо ба цаг"), summary: bi("Count, tell the time and name the days.", "Тоолох, цаг хэлэх, гарагуудыг нэрлэх."), lessons: [numbers, theTime, daysAndMonths] },
  { slug: "grammar-foundations", number: 5, title: bi("Grammar Foundations", "Дүрмийн үндэс"), summary: bi("To be, word order and everyday actions.", "To be, үгийн дараалал, өдөр тутмын үйл."), lessons: [toBe, presentSimple] },
  { slug: "people-and-family", number: 6, title: bi("People and Family", "Хүмүүс ба гэр бүл"), summary: bi("Family members and describing people.", "Гэр бүлийн гишүүд, хүнийг тодорхойлох."), lessons: [myFamily, describingPeople] },
  { slug: "food", number: 7, title: bi("Food and Restaurants", "Хоол ба зоогийн газар"), summary: bi("Food words, ordering and paying.", "Хоолны үгс, захиалах, төлөх."), lessons: [foodAndDrink, atACafe] },
  { slug: "shopping", number: 8, title: bi("Shopping", "Дэлгүүр хэсэх"), summary: bi("Prices, colours and clothes.", "Үнэ, өнгө, хувцас."), lessons: [howMuch, coloursAndClothes] },
  { slug: "daily-life", number: 9, title: bi("Daily Life", "Өдөр тутмын амьдрал"), summary: bi("Your routine and the weather.", "Өдрийн хэвшил ба цаг агаар."), lessons: [myDay, theWeather] },
  { slug: "travel", number: 10, title: bi("Travel", "Аялал"), summary: bi("Directions, airports and hotels.", "Зам, нисэх буудал, зочид буудал."), lessons: [directions, airportHotel] },
  { slug: "final-assessment", number: 11, title: bi("Final Assessment", "Төгсөлтийн шалгалт"), summary: bi("Review everything and take the A1 assessment.", "Бүгдийг давтаж, A1 шалгалт өгөх."), lessons: [review, assessment] },
];

export const englishA1: Course = {
  slug: "english-for-beginners-a1",
  category: "english",
  subject: "en",
  level: "A1",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("English for Beginners — A1", "Англи хэлний анхан шат — A1"),
  subtitle: bi(
    "Start English from zero: the alphabet, everyday phrases and the grammar you need first.",
    "Англи хэлийг тэгээс эхлүүлээрэй: цагаан толгой, өдөр тутмын хэллэг, хамгийн түрүүнд хэрэгтэй дүрэм.",
  ),
  description: bi(
    "A structured first English course for Mongolian speakers. Eleven modules take you from the alphabet and the sounds Mongolian doesn't have, through greetings, numbers, basic grammar, family, food and shopping, to daily life and travel, finishing with an A1 assessment. Every explanation is in Mongolian and English, every word has a sound guide, and you can listen to each word and sentence.",
    "Монгол хэлтэй хүмүүст зориулсан бүтэцтэй англи хэлний анхан шатны сургалт. Арван нэгэн бүлэг нь цагаан толгой, монгол хэлэнд байхгүй авианаас эхлээд мэндчилгээ, тоо, үндсэн дүрэм, гэр бүл, хоол, дэлгүүр, өдөр тутмын амьдрал, аялал хүртэл хамарч, A1 шалгалтаар төгсөнө. Тайлбар бүр монгол, англи хэлээр, үг бүр дуудлагын заавартай бөгөөд үг, өгүүлбэр бүрийг сонсож болно.",
  ),
  image: "/images/english/london-thames.jpg",
  imageAlt: bi("The River Thames in London", "Лондонгийн Темза мөрөн"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Read and spell with the 26 letters of the English alphabet", "Англи цагаан толгойн 26 үсгээр уншиж, үсэглэх"),
    bi("Greet people, introduce yourself and use polite expressions", "Мэндлэх, өөрийгөө танилцуулах, эелдэг үг хэллэг хэрэглэх"),
    bi("Use am, is, are and the present simple correctly", "Am, is, are болон энгийн одоо цагийг зөв хэрэглэх"),
    bi("Count, tell the time, shop and order food", "Тоолох, цаг хэлэх, дэлгүүр хэсэх, хоол захиалах"),
    bi("Ask the way and get by at an airport and hotel", "Зам асууж, нисэх буудал, зочид буудалд харилцах"),
  ],
  // Owner's price (2026-12-07): $30 per English level; all levels together $150.
  price: { usd: 30, mnt: 104000 },
  modules,
};
