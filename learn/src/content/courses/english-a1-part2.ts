import type { Lesson } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/* English for Beginners — A1, modules 5–8. DRAFT CONTENT, same status as english-a1.ts. */

export const toBe: Lesson = lesson(
  "am-is-are",
  bi("I am, you are, he is", "Am, is, are"),
  bi("The verb “to be”: the most important verb in English.", "“To be” үйл үг: англи хэлний хамгийн чухал үйл үг."),
  {
    minutes: 15,
    blocks: [
      text(
        null,
        bi(
          "Mongolian often needs no verb: Би оюутан. English always needs one: I am a student. This verb, to be, changes with the person:\n\nI am → I'm\nyou are → you're\nhe is / she is / it is → he's, she's, it's\nwe are, they are → we're, they're",
          "Монгол хэлэнд ихэвчлэн үйл үг хэрэггүй: Би оюутан. Англи хэлэнд заавал хэрэгтэй: I am a student. Энэ to be үйл үг хүнээсээ хамаарч өөрчлөгдөнө:\n\nI am → I'm (би)\nyou are → you're (чи, та, та нар)\nhe is / she is / it is → he's, she's, it's (тэр эрэгтэй / эмэгтэй / тэр юм)\nwe are, they are → we're, they're (бид, тэд)",
        ),
      ),
      text(
        bi("Questions and “not”", "Асуулт ба үгүйсгэл"),
        bi(
          "For a question, put the verb first: You are tired → Are you tired? She is a doctor → Is she a doctor?\n\nFor “not”, add not after the verb: I'm not hungry. He isn't (is not) at home. They aren't (are not) here.",
          "Асуухдаа үйл үгээ урд нь тавина: You are tired → Are you tired? She is a doctor → Is she a doctor?\n\nҮгүйсгэхдээ үйл үгийн араас not нэмнэ: I'm not hungry. He isn't (is not) at home. They aren't (are not) here.",
        ),
      ),
      note(
        bi(
          "English uses he for a man and she for a woman. Mongolian тэр covers both, so take care.",
          "Англи хэлэнд эрэгтэйд he, эмэгтэйд she гэнэ. Монгол «тэр» хоёуланг нь илэрхийлдэг тул анхаараарай.",
        ),
      ),
    ],
    vocabulary: [
      w("I", "ай", "I", "би"),
      w("you", "ю", "you", "чи, та"),
      w("he", "хи", "he (a man)", "тэр (эрэгтэй)"),
      w("she", "ши", "she (a woman)", "тэр (эмэгтэй)"),
      w("we", "уи", "we", "бид"),
      w("they", "зэй", "they", "тэд"),
      w("tired", "тайэрд", "tired", "ядарсан"),
      w("hungry", "хангри", "hungry", "өлссөн"),
    ],
    examples: [
      ex("She is my sister.", "ши из май систэр.", "Тэр бол миний эгч/дүү."),
      ex("Are you hungry? — No, I'm not.", "ар ю хангри? — ноу, айм нот.", "Чи өлсөж байна уу? — Үгүй."),
      ex("We are from Mongolia.", "уи ар фром монголиа.", "Бид Монголоос ирсэн."),
    ],
    quiz: quiz([
      q("tb1", bi("He ___ a teacher.", "He ___ a teacher."), [bi("is", "is"), bi("are", "are"), bi("am", "am")], 0),
      q("tb2", bi("They ___ from Korea.", "They ___ from Korea."), [bi("are", "are"), bi("is", "is"), bi("am", "am")], 0),
      q("tb3", bi("Make a question: “You are tired.”", "Асуулт болго: “You are tired.”"), [bi("Are you tired?", "Are you tired?"), bi("You tired are?", "You tired are?"), bi("Is you tired?", "Is you tired?")], 0),
      q("tb4", bi("Your mother is…", "Ээж чинь… (he/she?)"), [bi("she", "she"), bi("he", "he"), bi("it", "it")], 0),
    ]),
  },
);

export const presentSimple: Lesson = lesson(
  "present-simple",
  bi("Everyday actions", "Өдөр тутмын үйл хөдлөл"),
  bi("I work, she works: talking about habits, with do and does.", "I work, she works: дадал зуршлын тухай, do ба does."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Word order", "Үгийн дараалал"),
        bi(
          "In Mongolian the verb comes last: Би ном уншдаг. In English the verb comes right after the person: I read books. Person → verb → the rest.",
          "Монгол хэлэнд үйл үг төгсгөлд ирдэг: Би ном уншдаг. Англи хэлэнд үйл үг хүний шууд араас ирнэ: I read books. Хүн → үйл үг → бусад.",
        ),
      ),
      text(
        bi("Add -s for he and she", "He, she-д -s нэмнэ"),
        bi(
          "For habits and facts use the simple form: I work, you work, we work, they work. With he, she or it, add -s: he works, she lives, it rains. A few change more: go → goes, have → has, watch → watches.\n\nQuestions use do (does for he/she): Do you like tea? Does she work here? Negatives use don't / doesn't: I don't drink coffee. He doesn't eat meat. After does and doesn't, the verb has no -s.",
          "Дадал зуршил, баримтыг энгийн хэлбэрээр хэлнэ: I work, you work, we work, they work. He, she, it-тэй бол -s нэмнэ: he works, she lives, it rains. Зарим нь илүү өөрчлөгдөнө: go → goes, have → has, watch → watches.\n\nАсуултад do хэрэглэнэ (he/she бол does): Do you like tea? Does she work here? Үгүйсгэлд don't / doesn't: I don't drink coffee. He doesn't eat meat. Does, doesn't-ийн дараа үйл үг -s авахгүй.",
        ),
      ),
    ],
    vocabulary: [
      w("work", "вөрк", "work", "ажиллах"),
      w("live", "лив", "live", "амьдрах"),
      w("like", "лайк", "like", "дуртай"),
      w("read", "рийд", "read", "унших"),
      w("drink", "дринк", "drink", "уух"),
      w("eat", "ийт", "eat", "идэх"),
      w("go", "гоу", "go", "явах"),
      w("speak", "спийк", "speak", "ярих"),
    ],
    examples: [
      ex("I live in Ulaanbaatar.", "ай лив ин улаанбаатар.", "Би Улаанбаатарт амьдардаг."),
      ex("She speaks English and Mongolian.", "ши спийкс инглиш энд монголиан.", "Тэр англи, монголоор ярьдаг."),
      ex("Do you like milk tea? — Yes, I do.", "ду ю лайк милк тий? — ес, ай ду.", "Чи сүүтэй цайнд дуртай юу? — Тийм."),
      ex("He doesn't eat meat.", "хи дазнт ийт мийт.", "Тэр мах иддэггүй."),
    ],
    quiz: quiz([
      q("ps1", bi("She ___ in a bank.", "She ___ in a bank."), [bi("works", "works"), bi("work", "work"), bi("working", "working")], 0),
      q("ps2", bi("Choose the correct order.", "Зөв дарааллыг сонго."), [bi("I read books.", "I read books."), bi("I books read.", "I books read."), bi("Books I read.", "Books I read.")], 0),
      q("ps3", bi("___ he speak English?", "___ he speak English?"), [bi("Does", "Does"), bi("Do", "Do"), bi("Is", "Is")], 0),
      q("ps4", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("She doesn't like coffee.", "She doesn't like coffee."), bi("She don't likes coffee.", "She don't likes coffee."), bi("She doesn't likes coffee.", "She doesn't likes coffee.")], 0),
    ]),
  },
);

export const myFamily: Lesson = lesson(
  "my-family-in-english",
  bi("My family", "Миний гэр бүл"),
  bi("Family words and my, your, his, her.", "Гэр бүлийн үгс ба my, your, his, her."),
  {
    minutes: 13,
    blocks: [
      text(
        null,
        bi(
          "English doesn't separate older and younger: ах and дүү (эрэгтэй) are both brother; эгч and дүү (эмэгтэй) are both sister. If you need to, say older brother or younger sister.\n\nTo say whose: my (миний), your (чиний, таны), his (түүний, эрэгтэй), her (түүний, эмэгтэй), our (бидний), their (тэдний).\n\nHave got / have: I have two brothers. She has one sister.",
          "Англи хэлэнд ах, дүүг ялгадаггүй: ах ба эрэгтэй дүү хоёулаа brother; эгч ба эмэгтэй дүү хоёулаа sister. Шаардлагатай бол older brother (ах), younger sister (эмэгтэй дүү) гэнэ.\n\nХэнийх болохыг: my (миний), your (чиний, таны), his (түүний, эрэгтэй), her (түүний, эмэгтэй), our (бидний), their (тэдний).\n\nБайгаа зүйлээ: I have two brothers. She has one sister.",
        ),
      ),
    ],
    vocabulary: [
      w("mother", "мазэр", "mother (mum, mom)", "ээж"),
      w("father", "фазэр", "father (dad)", "аав"),
      w("brother", "бразэр", "brother", "ах, эрэгтэй дүү"),
      w("sister", "систэр", "sister", "эгч, эмэгтэй дүү"),
      w("son", "сан", "son", "хүү"),
      w("daughter", "доотэр", "daughter", "охин"),
      w("grandmother", "грэндмазэр", "grandmother", "эмээ"),
      w("grandfather", "грэндфазэр", "grandfather", "өвөө"),
      w("husband", "хазбэнд", "husband", "нөхөр"),
      w("wife", "вайф", "wife", "эхнэр"),
    ],
    examples: [
      ex("This is my mother. Her name is Saraa.", "зис из май мазэр. хөр нэйм из сараа.", "Энэ бол миний ээж. Түүнийг Сараа гэдэг."),
      ex("I have one brother and two sisters.", "ай хэв уан бразэр энд ту систэрз.", "Би нэг ах/дүү, хоёр эгч/дүүтэй."),
    ],
    quiz: quiz([
      q("fa1", bi("Your father's mother is your…", "Аавын чинь ээж бол таны…"), [bi("grandmother", "grandmother"), bi("sister", "sister"), bi("daughter", "daughter")], 0),
      q("fa2", bi("This is my brother. ___ name is Tuvshin.", "This is my brother. ___ name is Tuvshin."), [bi("His", "His"), bi("Her", "Her"), bi("My", "My")], 0),
      q("fa3", bi("She ___ two sons.", "She ___ two sons."), [bi("has", "has"), bi("have", "have"), bi("is", "is")], 0),
    ]),
  },
);

export const describingPeople: Lesson = lesson(
  "describing-people-in-english",
  bi("Describing people", "Хүнийг тодорхойлох"),
  bi("Tall, young, kind: adjectives come before the noun.", "Өндөр, залуу, сайхан сэтгэлтэй: тэмдэг нэр нэр үгийн өмнө."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Like in Mongolian, adjectives come before the noun: a tall man (өндөр эр), a big city. After is/are they stand alone: He is tall. The city is big.\n\nAdjectives never change in English: a tall man, two tall men.\n\nTo ask: What is she like? (Ямар хүн бэ?) What does he look like? (Ямар харагддаг вэ?)",
          "Монгол хэлтэй адил тэмдэг нэр нэр үгийн өмнө ирнэ: a tall man (өндөр эр), a big city. Is/are-ийн дараа ганцаараа ирнэ: He is tall. The city is big.\n\nАнгли хэлэнд тэмдэг нэр хэзээ ч өөрчлөгддөггүй: a tall man, two tall men.\n\nАсуухдаа: What is she like? (Ямар хүн бэ?) What does he look like? (Ямар харагддаг вэ?)",
        ),
      ),
    ],
    vocabulary: [
      w("tall", "тоол", "tall", "өндөр"),
      w("short", "шорт", "short", "намхан, богино"),
      w("young", "янг", "young", "залуу"),
      w("old", "оулд", "old", "хөгшин, настай"),
      w("kind", "кайнд", "kind", "сайхан сэтгэлтэй"),
      w("funny", "фани", "funny", "хөгжилтэй"),
      w("beautiful", "бьютифул", "beautiful", "үзэсгэлэнтэй"),
      w("hair", "хэйр", "hair", "үс"),
    ],
    examples: [
      ex("My grandfather is old but very strong.", "май грэндфазэр из оулд бат вэри стронг.", "Өвөө маань настай ч маш хүчтэй."),
      ex("She has long black hair.", "ши хэз лонг блэк хэйр.", "Тэр урт хар үстэй."),
    ],
    quiz: quiz([
      q("dp1", bi("Choose the correct phrase.", "Зөв хэллэгийг сонго."), [bi("a kind woman", "a kind woman"), bi("a woman kind", "a woman kind"), bi("a kinds woman", "a kinds woman")], 0),
      q("dp2", bi("The opposite of “young” is…", "“young”-ийн эсрэг үг…"), [bi("old", "old"), bi("tall", "tall"), bi("short", "short")], 0),
    ]),
  },
);

export const foodAndDrink: Lesson = lesson(
  "food-and-drink",
  bi("Food and drink", "Хоол, ундаа"),
  bi("Everyday food words, and some, any, a and an.", "Өдөр тутмын хоолны үгс, some, any, a, an."),
  {
    minutes: 13,
    blocks: [
      text(
        null,
        bi(
          "Things you can count take a or an and a plural -s: an apple, two apples, an egg. Things you can't count (water, rice, milk, meat, bread) have no a and no -s: some water, some rice.\n\nUse some in positive sentences and any in questions and negatives: I'd like some tea. Do you have any milk? We don't have any bread.",
          "Тоолж болох зүйлд a, an болон олон тооны -s хэрэглэнэ: an apple, two apples, an egg. Тоолж болохгүй зүйлд (water, rice, milk, meat, bread) a ч, -s ч хэрэглэхгүй: some water, some rice.\n\nБатлах өгүүлбэрт some, асуулт ба үгүйсгэлд any хэрэглэнэ: I'd like some tea. Do you have any milk? We don't have any bread.",
        ),
      ),
    ],
    vocabulary: [
      w("bread", "брэд", "bread", "талх"),
      w("rice", "райс", "rice", "будаа"),
      w("meat", "мийт", "meat", "мах"),
      w("milk", "милк", "milk", "сүү"),
      w("egg", "эг", "egg", "өндөг"),
      w("apple", "эпл", "apple", "алим"),
      w("tea", "тий", "tea", "цай"),
      w("coffee", "кофи", "coffee", "кофе"),
      w("breakfast", "брэкфаст", "breakfast", "өглөөний цай"),
      w("dinner", "динэр", "dinner", "оройн хоол"),
    ],
    examples: [
      ex("I have eggs and bread for breakfast.", "ай хэв эгз энд брэд фор брэкфаст.", "Би өглөө өндөг, талх иддэг."),
      ex("Do you have any milk?", "ду ю хэв эни милк?", "Танд сүү байна уу?"),
    ],
    quiz: quiz([
      q("fd1", bi("Which can you count?", "Алийг нь тоолж болох вэ?"), [bi("apple", "apple"), bi("water", "water"), bi("rice", "rice")], 0),
      q("fd2", bi("Do you have ___ sugar?", "Do you have ___ sugar?"), [bi("any", "any"), bi("a", "a"), bi("an", "an")], 0),
    ]),
  },
);

export const atACafe: Lesson = lesson(
  "at-a-cafe",
  bi("At a café or restaurant", "Кафе, ресторанд"),
  bi("Order politely, ask for the bill and pay.", "Эелдгээр захиалах, тооцоо гуйх, төлөх."),
  {
    minutes: 13,
    blocks: [
      text(
        null,
        bi(
          "To order, use I'd like… (I would like) or Can I have…, please? They are polite. I want… can sound rude in a restaurant.\n\nThe waiter may ask: Are you ready to order? Anything else? For here or to go? (eat in or take away).\n\nAt the end: Can I have the bill, please? (British) or Can I have the check, please? (American). Can I pay by card?",
          "Захиалахдаа I'd like… (I would like) эсвэл Can I have…, please? гэж хэлнэ. Эдгээр нь эелдэг. I want… гэвэл ресторанд бүдүүлэг сонсогдож магадгүй.\n\nЗөөгч ингэж асууж магадгүй: Are you ready to order? (Захиалахад бэлэн үү?) Anything else? (Өөр юм уу?) For here or to go? (Энд идэх үү, авч явах уу?)\n\nТөгсгөлд нь: Can I have the bill, please? (Британи) эсвэл Can I have the check, please? (Америк). Can I pay by card? (Картаар төлж болох уу?)",
        ),
      ),
    ],
    vocabulary: [
      w("menu", "мэнью", "menu", "цэс"),
      w("waiter", "уэйтэр", "waiter", "зөөгч"),
      w("order", "ордэр", "order", "захиалах"),
      w("bill", "бил", "bill (UK)", "тооцоо"),
      w("check", "чэк", "check (US)", "тооцоо"),
      w("delicious", "дилишэс", "delicious", "амттай"),
      w("water", "уотэр", "water", "ус"),
    ],
    examples: [
      ex("I'd like a coffee, please.", "айд лайк э кофи, плийз.", "Нэг кофе өгөөч."),
      ex("Can I have the bill, please?", "кэн ай хэв зэ бил, плийз?", "Тооцоогоо авъя."),
      ex("Can I pay by card?", "кэн ай пэй бай кард?", "Картаар төлж болох уу?"),
    ],
    quiz: quiz([
      q("ca1", bi("The most polite way to order:", "Хамгийн эелдэг захиалга:"), [bi("I'd like a tea, please.", "I'd like a tea, please."), bi("Give tea.", "Give tea."), bi("I want tea.", "I want tea.")], 0),
      q("ca2", bi("In America, the bill is called the…", "Америкт тооцоог … гэдэг"), [bi("check", "check"), bi("menu", "menu"), bi("order", "order")], 0),
    ]),
  },
);

export const howMuch: Lesson = lesson(
  "how-much-is-it",
  bi("How much is it?", "Хэд вэ?"),
  bi("Prices, this and that, and shopping phrases.", "Үнэ, this ба that, дэлгүүрийн хэллэг."),
  {
    minutes: 13,
    blocks: [
      text(
        null,
        bi(
          "Ask the price: How much is this? How much are these shoes? The answer: It's ten dollars. They're twenty pounds.\n\nThis (энэ) and these (эдгээр) are near you; that (тэр) and those (тэдгээр) are further away.\n\nUseful in shops: I'm just looking (зүгээр үзэж байна). Can I try it on? (Өмсөж үзэж болох уу?) I'll take it (Үүнийг авъя). It's too expensive (Хэтэрхий үнэтэй).",
          "Үнэ асуухдаа: How much is this? How much are these shoes? Хариулт: It's ten dollars. They're twenty pounds.\n\nThis (энэ), these (эдгээр) нь ойрхон; that (тэр), those (тэдгээр) нь холдуу байгаа зүйл.\n\nДэлгүүрт хэрэгтэй: I'm just looking (зүгээр үзэж байна). Can I try it on? (Өмсөж үзэж болох уу?) I'll take it (Үүнийг авъя). It's too expensive (Хэтэрхий үнэтэй).",
        ),
      ),
    ],
    vocabulary: [
      w("how much", "хау мач", "how much (price)", "хэд вэ, ямар үнэтэй"),
      w("price", "прайс", "price", "үнэ"),
      w("cheap", "чийп", "cheap", "хямд"),
      w("expensive", "экспэнсив", "expensive", "үнэтэй"),
      w("money", "мани", "money", "мөнгө"),
      w("shop", "шоп", "shop (store in the US)", "дэлгүүр"),
      w("buy", "бай", "buy", "худалдаж авах"),
    ],
    examples: [
      ex("Excuse me, how much is this bag?", "экскьюз ми, хау мач из зис бэг?", "Уучлаарай, энэ цүнх хэд вэ?"),
      ex("It's too expensive. Do you have a cheaper one?", "итс ту экспэнсив. ду ю хэв э чийпэр уан?", "Хэтэрхий үнэтэй юм. Арай хямд нь байна уу?"),
    ],
    quiz: quiz([
      q("hm1", bi("How much ___ these shoes?", "How much ___ these shoes?"), [bi("are", "are"), bi("is", "is"), bi("am", "am")], 0),
      q("hm2", bi("The opposite of “cheap” is…", "“cheap”-ийн эсрэг үг…"), [bi("expensive", "expensive"), bi("price", "price"), bi("money", "money")], 0),
    ]),
  },
);

export const coloursAndClothes: Lesson = lesson(
  "colours-and-clothes",
  bi("Colours and clothes", "Өнгө ба хувцас"),
  bi("Colours, clothes and sizes.", "Өнгө, хувцас, хэмжээ."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Colours come before the thing, like other adjectives: a red dress, black shoes. Sizes are usually S (small), M (medium), L (large) and XL (extra large).\n\nTo ask for another: Do you have this in blue? Do you have a bigger size?",
          "Өнгө бусад тэмдэг нэрийн адил зүйлийн өмнө ирнэ: a red dress, black shoes. Хэмжээ ихэвчлэн S (жижиг), M (дунд), L (том), XL (их том).\n\nӨөрийг асуухдаа: Do you have this in blue? (Үүний цэнхэр нь байна уу?) Do you have a bigger size? (Арай том хэмжээ байна уу?)",
        ),
      ),
    ],
    vocabulary: [
      w("red", "рэд", "red", "улаан"),
      w("blue", "блю", "blue", "цэнхэр"),
      w("green", "грийн", "green", "ногоон"),
      w("black", "блэк", "black", "хар"),
      w("white", "уайт", "white", "цагаан"),
      w("yellow", "елоу", "yellow", "шар"),
      w("shirt", "шөрт", "shirt", "цамц"),
      w("shoes", "шүүз", "shoes", "гутал"),
      w("coat", "коут", "coat", "пальто, хүрэм"),
      w("size", "сайз", "size", "хэмжээ"),
    ],
    examples: [
      ex("Do you have this shirt in white?", "ду ю хэв зис шөрт ин уайт?", "Энэ цамцны цагаан нь байна уу?"),
      ex("I need a warm coat for winter.", "ай нийд э уорм коут фор винтэр.", "Надад өвлийн дулаан хүрэм хэрэгтэй."),
    ],
    quiz: quiz([
      q("cc1", bi("The colour of snow is…", "Цасны өнгө…"), [bi("white", "white"), bi("black", "black"), bi("green", "green")], 0),
      q("cc2", bi("Choose the correct phrase.", "Зөв хэллэгийг сонго."), [bi("a blue shirt", "a blue shirt"), bi("a shirt blue", "a shirt blue"), bi("a blues shirt", "a blues shirt")], 0),
    ]),
  },
);
