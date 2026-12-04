import type { Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";
import { mod } from "./a2-common";

/* English — A2, for Mongolian speakers, modules 6–10. DRAFT, unpublished until reviewed by an English teacher. */

/* ───────────────────────── Module 6: Home and daily life ───────────────────────── */

const myHome = lesson(
  "my-home",
  bi("My home: there is, there are", "Миний гэр: there is, there are"),
  bi("Rooms and furniture, and in / on / under / next to.", "Өрөө, тавилга, мөн in / on / under / next to."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Rooms and furniture", "Өрөө ба тавилга"),
        bi(
          "Rooms: living room, bedroom, kitchen, bathroom, hall, balcony. Furniture: sofa, armchair, table, chair, bed, wardrobe, shelf, desk, fridge, cooker.\n\nI live in a flat on the fifth floor. My parents live in a house / in a ger in the ger district.",
          "Өрөө: living room (зочны өрөө), bedroom (унтлагын өрөө), kitchen (гал тогоо), bathroom (угаалгын өрөө), hall (үүдний хэсэг), balcony (тагт). Тавилга: sofa (буйдан), armchair (түшлэгтэй сандал), table (ширээ), chair (сандал), bed (ор), wardrobe (хувцасны шүүгээ), shelf (тавиур), desk (бичгийн ширээ), fridge (хөргөгч), cooker (плитка).\n\nI live in a flat on the fifth floor. (Би тавдугаар давхрын байранд амьдардаг.) My parents live in a house / in a ger in the ger district. (Аав ээж маань байшинд / гэр хороололд гэрт амьдардаг.)",
        ),
      ),
      text(
        bi("there is / there are + where", "there is / there are + хаана"),
        bi(
          "There is (There's) + one thing: There's a sofa in the living room.\nThere are + more things: There are two bedrooms.\nQuestion: Is there a balcony? Are there any chairs? Negative: There isn't a garden. There aren't any shelves.\n\nWhere: in the cupboard, on the table, under the bed, next to the window, behind the door, above the sofa.",
          "There is (There's) + нэг зүйл: There's a sofa in the living room. (Зочны өрөөнд буйдан бий.)\nThere are + олон зүйл: There are two bedrooms. (Хоёр унтлагын өрөөтэй.)\nАсуулт: Is there a balcony? (Тагттай юу?) Are there any chairs? Үгүйсгэл: There isn't a garden. There aren't any shelves.\n\nХаана: in the cupboard (шүүгээн дотор), on the table (ширээн дээр), under the bed (орны доор), next to the window (цонхны хажууд), behind the door (хаалганы ард), above the sofa (буйдангийн дээр, өлгөөтэй).",
        ),
      ),
      note(bi("Mongolian “байна / бий” often becomes “there is / there are” in English, with the place at the end.", "Монголын “… байна / бий” нь англиар ихэвчлэн “there is / there are” болж, газар нь төгсгөлд ордог.")),
    ],
    vocabulary: [
      w("flat", "флэт", "flat (apartment)", "байр, орон сууц"),
      w("living room", "ливинг рүм", "living room", "зочны өрөө"),
      w("bedroom", "бэдрүм", "bedroom", "унтлагын өрөө"),
      w("kitchen", "кичин", "kitchen", "гал тогоо"),
      w("bathroom", "басрүм", "bathroom", "угаалгын өрөө"),
      w("wardrobe", "вордроуб", "wardrobe", "хувцасны шүүгээ"),
      w("fridge", "фриж", "fridge", "хөргөгч"),
      w("under", "андэр", "under", "доор"),
      w("floor", "флор", "floor (storey; ground)", "давхар; шал"),
    ],
    examples: [
      ex("There are three rooms in my flat.", "зэр ар сриий рүмз ин май флэт", "Манай байр гурван өрөөтэй."),
      ex("Is there a lift in your building?", "из зэр э лифт ин ёр билдинг?", "Танай байранд лифт бий юу?"),
      ex("My keys are on the table next to the door.", "май кийз ар он зэ тэйбл нэкст ту зэ дор", "Түлхүүр маань хаалганы хажуудах ширээн дээр байгаа."),
      ex("The cat is sleeping under the bed.", "зэ кэт из слийпинг андэр зэ бэд", "Муур орны доор унтаж байна."),
    ],
    quiz: quiz([
      q("q1", bi("___ two bathrooms in the house.", "___ two bathrooms in the house."), [bi("There is", "There is"), bi("There are", "There are"), bi("It has are", "It has are")], 1),
      q("q2", bi("You keep milk in the…", "Сүүг … хадгална."), [bi("fridge", "fridge"), bi("wardrobe", "wardrobe"), bi("balcony", "balcony")], 0),
      q("q3", bi("“Орны доор” is…", "“Орны доор” нь…"), [bi("on the bed", "on the bed"), bi("next to the bed", "next to the bed"), bi("under the bed", "under the bed")], 2),
    ]),
  },
);

const housework = lesson(
  "housework",
  bi("Housework: do and make", "Гэрийн ажил: do ба make"),
  bi("Chores, who does what, and have to / don't have to.", "Гэрийн ажил, хэн юу хийх, have to / don't have to."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("do or make?", "do уу, make үү?"),
        bi(
          "English says do for most jobs in the house: do the housework, do the washing-up (wash the dishes), do the laundry / the washing, do the shopping, do the ironing.\nmake is for creating something: make the bed, make dinner, make tea.\nOther verbs: clean the floor, vacuum the carpet, tidy your room, take out the rubbish, cook, water the plants.",
          "Гэрийн ихэнх ажилд do хэрэглэнэ: do the housework (гэрийн ажил хийх), do the washing-up (аяга таваг угаах), do the laundry / the washing (хувцас угаах), do the shopping (хүнсээ авах), do the ironing (индүүдэх).\nmake — ямар нэг юм бүтээх: make the bed (ор засах), make dinner (оройн хоол хийх), make tea (цай чанах).\nБусад: clean the floor (шал цэвэрлэх), vacuum the carpet (хивсэнд тоос сорогч хийх), tidy your room (өрөөгөө цэгцлэх), take out the rubbish (хог гаргах), cook (хоол хийх), water the plants (цэцэг услах).",
        ),
      ),
      text(
        bi("Who does it? I do it. / I have to do it.", "Хэн хийдэг вэ? I do it. / I have to do it."),
        bi(
          "Who does the cooking in your family? — My father does. / I do.\nObject pronouns again: The dishes are dirty. Can you wash them? The floor is wet. Don't walk on it.\n\nhave to = it's necessary: I have to clean my room every Saturday. She has to take out the rubbish.\ndon't have to = not necessary: On Sundays we don't have to cook. We go to my grandmother's.",
          "Who does the cooking in your family? (Танай гэрт хэн хоол хийдэг вэ?) — My father does. (Аав маань.) / I do. (Би.)\nТусагдахуун төлөөний үг: The dishes are dirty. Can you wash them? (Аяга таваг бохир байна. Угааж өгөх үү?) The floor is wet. Don't walk on it. (Шал нойтон байна. Дээгүүр нь бүү алх.)\n\nhave to = заавал: I have to clean my room every Saturday. (Бямба болгон өрөөгөө цэвэрлэх ёстой.) She has to take out the rubbish.\ndon't have to = шаардлагагүй: On Sundays we don't have to cook. We go to my grandmother's. (Ням гарагт бид хоол хийх шаардлагагүй. Эмээгийндээ очдог.)",
        ),
      ),
    ],
    vocabulary: [
      w("housework", "хаусвөрк", "housework", "гэрийн ажил"),
      w("do the washing-up", "ду зэ вошинг ап", "do the washing-up", "аяга таваг угаах"),
      w("do the laundry", "ду зэ лоондри", "do the laundry", "хувцас угаах"),
      w("make the bed", "мэйк зэ бэд", "make the bed", "ор засах"),
      w("tidy", "тайди", "to tidy", "цэгцлэх, эмхлэх"),
      w("vacuum", "вэкьюм", "to vacuum", "тоос сорогчоор цэвэрлэх"),
      w("take out the rubbish", "тэйк аут зэ рабиш", "take out the rubbish", "хог гаргах"),
      w("dirty", "дөрти", "dirty", "бохир"),
    ],
    examples: [
      ex("I make my bed every morning.", "ай мэйк май бэд эври морнинг", "Би өглөө болгон ороо засдаг."),
      ex("Who does the washing-up in your house?", "хү даз зэ вошинг ап ин ёр хаус?", "Танайд хэн аяга таваг угаадаг вэ?"),
      ex("The clothes are dirty. I have to wash them.", "зэ клоузз ар дөрти. ай хэв ту вош зэм", "Хувцас бохир байна. Би угаах ёстой."),
      ex("You don't have to help. I can do it.", "ю доунт хэв ту хэлп. ай кэн ду ит", "Чи туслах шаардлагагүй. Би хийж чадна."),
    ],
    quiz: quiz([
      q("q1", bi("___ the bed", "___ the bed"), [bi("do", "do"), bi("make", "make"), bi("wash", "wash")], 1),
      q("q2", bi("___ the shopping", "___ the shopping"), [bi("do", "do"), bi("make", "make"), bi("have", "have")], 0),
      q("q3", bi("The windows are dirty. Can you clean ___?", "The windows are dirty. Can you clean ___?"), [bi("it", "it"), bi("they", "they"), bi("them", "them")], 2),
      q("q4", bi("It's Sunday, no school. “I ___ get up early.”", "Ням гараг, хичээлгүй. “I ___ get up early.”"), [bi("mustn't", "mustn't"), bi("have to", "have to"), bi("don't have to", "don't have to")], 2),
    ]),
  },
);

const dailyRoutine = lesson(
  "daily-routine",
  bi("My daily routine", "Миний өдөр"),
  bi("From morning to night: routine verbs, times and first / then / after that.", "Өглөөнөөс орой хүртэл: өдөр тутмын үйл, цаг, first / then / after that."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Routine verbs", "Өдөр тутмын үйл"),
        bi(
          "wake up, get up, have a shower, get dressed, have breakfast, go to work / school, start work, have lunch, finish work, get home, have dinner, watch TV, go to bed.\n\nUse the present simple for routines. Remember -s with he / she: She gets up at seven. He has breakfast at home. (have → has, go → goes, watch → watches)",
          "wake up (сэрэх), get up (босох), have a shower (шүршүүрт орох), get dressed (хувцаслах), have breakfast (өглөөний цай уух), go to work / school, start work (ажил эхлэх), have lunch (үдийн хоол идэх), finish work (ажил тарах), get home (гэртээ ирэх), have dinner (оройн хоол идэх), watch TV, go to bed (унтах).\n\nӨдөр тутмын дэглэмд одоогийн энгийн цагийг хэрэглэнэ. he / she-тэй -s залгахаа бүү мартаарай: She gets up at seven. He has breakfast at home. (have → has, go → goes, watch → watches)",
        ),
      ),
      text(
        bi("Putting it in order", "Дараалуулж ярих"),
        bi(
          "First, I get up at 7. Then I have a shower. After that, I have breakfast. At 8:30 I take the bus to work. In the evening I cook dinner. Finally, I go to bed at about 11.\n\nUse “have” for meals: have breakfast, have lunch, have dinner (not “eat breakfast” — that's possible, but “have” is more common).",
          "First, I get up at 7. (Эхлээд 7 цагт босдог.) Then I have a shower. (Дараа нь шүршүүрт ордог.) After that, I have breakfast. (Үүний дараа өглөөний цай уудаг.) At 8:30 I take the bus to work. In the evening I cook dinner. Finally, I go to bed at about 11. (Эцэст нь 11 орчим цагт унтдаг.)\n\nХоолонд “have” хэрэглэнэ: have breakfast, have lunch, have dinner (“eat breakfast” гэж болох ч “have” илүү түгээмэл).",
        ),
      ),
    ],
    vocabulary: [
      w("wake up", "вэйк ап", "wake up", "сэрэх"),
      w("get up", "гэт ап", "get up", "босох"),
      w("get dressed", "гэт дрэст", "get dressed", "хувцаслах"),
      w("have breakfast", "хэв брэкфэст", "have breakfast", "өглөөний цай уух"),
      w("get home", "гэт хоум", "get home", "гэртээ ирэх"),
      w("go to bed", "гоу ту бэд", "go to bed", "унтахаар хэвтэх"),
      w("then", "зэн", "then", "дараа нь"),
      w("after that", "афтэр зэт", "after that", "үүний дараа"),
      w("finally", "файнэли", "finally", "эцэст нь"),
    ],
    examples: [
      ex("I usually wake up at half past six.", "ай южуэли вэйк ап эт хаф паст сикс", "Би ихэвчлэн зургаа хагаст сэрдэг."),
      ex("She has a shower and then gets dressed.", "ши хэз э шауэр энд зэн гэтс дрэст", "Тэр шүршүүрт ороод дараа нь хувцасладаг."),
      ex("We have lunch at one o'clock.", "уи хэв ланч эт уан оклок", "Бид нэг цагт үдийн хоол иддэг."),
      ex("My brother gets home at seven in the evening.", "май бразэр гэтс хоум эт сэвэн ин зи ийвнинг", "Ах маань оройн долоон цагт гэртээ ирдэг."),
    ],
    quiz: quiz([
      q("q1", bi("He ___ to bed at eleven.", "He ___ to bed at eleven."), [bi("go", "go"), bi("goes", "goes"), bi("going", "going")], 1),
      q("q2", bi("The most natural: “I ___ breakfast at 7.”", "Хамгийн байгалийн: “I ___ breakfast at 7.”"), [bi("drink", "drink"), bi("make up", "make up"), bi("have", "have")], 2),
      q("q3", bi("Put in order: “First…, ___…, finally…”", "Дараалал: “First…, ___…, finally…”"), [bi("then", "then"), bi("before", "before"), bi("yesterday", "yesterday")], 0),
    ]),
  },
);

const renting = lesson(
  "renting-a-flat",
  bi("Renting a flat", "Байр түрээслэх"),
  bi("Read a flat advert and ask about rent, bills and the deposit.", "Байрны зар уншиж, түрээс, төлбөр, барьцааны талаар асуух."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("A flat advert", "Байрны зар"),
        bi(
          "FOR RENT: Two-bedroom flat, 3rd floor, near the city centre. Furnished, new kitchen, balcony. 1,500,000 tugriks a month, bills not included. Deposit: one month's rent. No pets.\n\nfurnished = with furniture; unfurnished = without furniture. bills = money for electricity, heating, water and internet. deposit = money you pay at the start and get back at the end.",
          "ТҮРЭЭСЛҮҮЛНЭ: Хоёр унтлагын өрөөтэй байр, 3-р давхар, хотын төвд ойрхон. Тавилгатай, шинэ гал тогоо, тагттай. Сард 1,500,000 төгрөг, төлбөр (ус, цахилгаан г.м.) ороогүй. Барьцаа: нэг сарын түрээс. Тэжээвэр амьтан хориотой.\n\nfurnished = тавилгатай; unfurnished = тавилгагүй. bills = цахилгаан, халаалт, ус, интернэтийн төлбөр. deposit = эхэнд нь төлж, гарахдаа буцааж авдаг мөнгө (барьцаа).",
        ),
      ),
      text(
        bi("Questions to ask the landlord", "Байрны эзнээс асуух асуултууд"),
        bi(
          "How much is the rent? Are the bills included? How much is the deposit? Is there a lift? Is it near a bus stop? When can I move in? Can I see the flat? How many people live in the building?\n\nRemember: How much + uncountable (rent, money), How many + plural (rooms, people).",
          "How much is the rent? (Түрээс хэд вэ?) Are the bills included? (Төлбөр нь багтсан уу?) How much is the deposit? (Барьцаа хэд вэ?) Is there a lift? (Лифттэй юу?) Is it near a bus stop? (Автобусны буудалд ойрхон уу?) When can I move in? (Хэзээ нүүж орж болох вэ?) Can I see the flat? (Байрыг үзэж болох уу?) How many people live in the building?\n\nСанаарай: How much + тоолж болохгүй нэр (rent, money), How many + олон тоо (rooms, people).",
        ),
      ),
    ],
    vocabulary: [
      w("rent", "рэнт", "rent", "түрээс; түрээслэх"),
      w("landlord", "лэндлорд", "landlord", "байрны эзэн"),
      w("deposit", "дипозит", "deposit", "барьцаа мөнгө"),
      w("bills", "билз", "bills", "төлбөр (ус, цахилгаан г.м.)"),
      w("furnished", "фөрништ", "furnished", "тавилгатай"),
      w("move in", "мүүв ин", "move in", "нүүж орох"),
      w("lift", "лифт", "lift (elevator)", "лифт"),
      w("a month", "э манс", "a month (per month)", "сард"),
    ],
    examples: [
      ex("How much is the rent a month?", "хау мач из зэ рэнт э манс?", "Сарын түрээс хэд вэ?"),
      ex("Are the bills included?", "ар зэ билз инклүүдид?", "Төлбөр нь багтсан уу?"),
      ex("The flat is furnished, so you don't have to buy a bed.", "зэ флэт из фөрништ, соу ю доунт хэв ту бай э бэд", "Байр тавилгатай тул ор авах шаардлагагүй."),
      ex("When can I move in?", "вэн кэн ай мүүв ин?", "Хэзээ нүүж орж болох вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("A flat with furniture is…", "Тавилгатай байр бол…"), [bi("unfurnished", "unfurnished"), bi("furnished", "furnished"), bi("included", "included")], 1),
      q("q2", bi("How ___ rooms are there?", "How ___ rooms are there?"), [bi("much", "much"), bi("lot", "lot"), bi("many", "many")], 2),
      q("q3", bi("The money you pay first and get back at the end is the…", "Эхэнд нь төлж, гарахдаа буцааж авдаг мөнгө бол…"), [bi("deposit", "deposit"), bi("bill", "bill"), bi("change", "change")], 0),
    ]),
  },
);

const visitingFriends = lesson(
  "conversation-visiting-friends",
  bi("Conversation: visiting friends", "Яриа: найзынд зочлох"),
  bi("Being a guest and a host: offers, thanks and goodbyes.", "Зочин ба гэрийн эзэн: санал болгох, талархах, баяртай гэх."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Oyuna: Hi Mark! Come in, come in.\nMark: Hi Oyuna. Thanks for inviting me. These flowers are for you.\nOyuna: Oh, they're beautiful! Thank you. Please make yourself at home.\nMark: Should I take my shoes off?\nOyuna: Yes, please. Here are some slippers. Would you like something to drink? Tea, coffee, juice?\nMark: A cup of tea would be great, thanks.\nOyuna: Milk tea or black tea?\nMark: Milk tea, please. I love Mongolian milk tea.\n…\nMark: This is delicious. Did you make the buuz yourself?\nOyuna: Yes, my mother and I made them this morning. Would you like some more?\nMark: Just a few, thank you. I'm really full.\n…\nMark: Well, it's getting late. I should go. Thank you for a lovely evening.\nOyuna: Thank you for coming! See you soon.",
          "Oyuna: Hi Mark! Come in, come in. (Сайн уу, Марк! Ороорой, ороорой.)\nMark: Hi Oyuna. Thanks for inviting me. These flowers are for you. (Сайн уу, Оюуна. Урьсанд баярлалаа. Энэ цэцэг чамд.)\nOyuna: Oh, they're beautiful! Thank you. Please make yourself at home. (Ямар гоё юм бэ! Баярлалаа. Өөрийнхөө гэр шиг л байгаарай.)\nMark: Should I take my shoes off? (Гутлаа тайлах уу?)\nOyuna: Yes, please. Here are some slippers. Would you like something to drink? Tea, coffee, juice? (Тиймээ. Энэ шаахай байна. Юу уух вэ? Цай, кофе, жүүс?)\nMark: A cup of tea would be great, thanks. (Цай уувал сайхан байна, баярлалаа.)\nOyuna: Milk tea or black tea? (Сүүтэй цай юу, хар цай юу?)\nMark: Milk tea, please. I love Mongolian milk tea. (Сүүтэй цай. Монгол сүүтэй цайнд их дуртай.)\n…\nMark: This is delicious. Did you make the buuz yourself? (Их амттай юм. Буузаа өөрөө хийсэн үү?)\nOyuna: Yes, my mother and I made them this morning. Would you like some more? (Тийм ээ, ээж бид хоёр өглөө хийсэн. Дахиад идэх үү?)\nMark: Just a few, thank you. I'm really full. (Ганц хоёрыг л, баярлалаа. Үнэхээр цадчихлаа.)\n…\nMark: Well, it's getting late. I should go. Thank you for a lovely evening. (За, орой болж байна. Явах хэрэгтэй. Сайхан оройд баярлалаа.)\nOyuna: Thank you for coming! See you soon. (Ирсэнд баярлалаа! Удахгүй уулзъя.)",
        ),
      ),
      note(
        bi(
          "In English-speaking homes, guests often keep their shoes on, so it's polite to ask. Bringing something small (flowers, chocolates, a dessert) is common, as in Mongolia.",
          "Англиар ярьдаг орнуудын гэрт зочид ихэвчлэн гутлаа тайлдаггүй тул асуух нь эелдэг. Монголын адил жижиг бэлэг (цэцэг, шоколад, амттан) авч очих нь түгээмэл.",
        ),
      ),
    ],
    vocabulary: [
      w("Come in.", "кам ин", "Come in.", "Ороорой."),
      w("Thanks for inviting me.", "сэнкс фор инвайтинг ми", "Thanks for inviting me.", "Урьсанд баярлалаа."),
      w("Make yourself at home.", "мэйк ёрсэлф эт хоум", "Make yourself at home.", "Өөрийнхөө гэр шиг байгаарай."),
      w("take off", "тэйк оф", "take off (shoes, coat)", "тайлах"),
      w("slippers", "слиппэрз", "slippers", "шаахай"),
      w("delicious", "дилишэс", "delicious", "амттай"),
      w("I'm full.", "айм фул", "I'm full.", "Цадчихлаа."),
      w("Thank you for coming.", "сэнк ю фор каминг", "Thank you for coming.", "Ирсэнд баярлалаа."),
    ],
    examples: [
      ex("Thanks for inviting me.", "сэнкс фор инвайтинг ми", "Урьсанд баярлалаа."),
      ex("Should I take my shoes off?", "шүд ай тэйк май шүүз оф?", "Гутлаа тайлах уу?"),
      ex("Would you like something to drink?", "вүд ю лайк самсинг ту дринк?", "Юм уух уу?"),
      ex("It's getting late. I should go.", "итс гэтинг лэйт. ай шүд гоу", "Орой болж байна. Би явах хэрэгтэй."),
    ],
    quiz: quiz([
      q("q1", bi("What did Mark bring?", "Марк юу авчирсан бэ?"), [bi("Chocolates", "Шоколад"), bi("Buuz", "Бууз"), bi("Flowers", "Цэцэг")], 2),
      q("q2", bi("What does Mark drink?", "Марк юу уусан бэ?"), [bi("Milk tea", "Сүүтэй цай"), bi("Coffee", "Кофе"), bi("Juice", "Жүүс")], 0),
      q("q3", bi("Who made the buuz?", "Бууз хэн хийсэн бэ?"), [bi("Mark", "Марк"), bi("Oyuna and her mother", "Оюуна ээжтэйгээ"), bi("A restaurant", "Ресторан")], 1),
      q("q4", bi("“I'm full” means…", "“I'm full” гэдэг нь…"), [bi("Би өлсөж байна", "Би өлсөж байна"), bi("Би завгүй", "Би завгүй"), bi("Би ядарсан", "Би ядарсан"), bi("Би цадсан", "Би цадсан")], 3),
    ]),
  },
);

/* ───────────────────────── Module 7: Work and study ───────────────────────── */

const jobs = lesson(
  "jobs",
  bi("Jobs: What do you do?", "Мэргэжил: What do you do?"),
  bi("Say what your job is, where you work and what you do there.", "Мэргэжил, ажлын газар, юу хийдгээ хэлэх."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("What do you do?", "Та ямар ажил хийдэг вэ?"),
        bi(
          "The usual question is “What do you do?” (= What's your job?). Answer: I'm a teacher. I'm an engineer.\n\nYou must use a / an before a job: She's a doctor (not “She's doctor”). Mongolian has no article, so this is a very common mistake. Use an before a vowel sound: an engineer, an accountant, an architect.\n\nMore detail: I work for a bank (the company). I work in a hospital / in tourism (the place or area). I work as a driver (the role).",
          "Ажлын тухай ердийн асуулт: “What do you do?” (= Та ямар ажил хийдэг вэ?). Хариулт: I'm a teacher. I'm an engineer.\n\nМэргэжлийн өмнө заавал a / an хэрэглэнэ: She's a doctor (“She's doctor” биш). Монгол хэлэнд өгүүлэгч байхгүй тул энэ маш түгээмэл алдаа. Эгшиг авиагаар эхэлсэн үгийн өмнө an: an engineer, an accountant, an architect.\n\nДэлгэрэнгүй: I work for a bank (байгууллага). I work in a hospital / in tourism (газар эсвэл салбар). I work as a driver (албан тушаал, үүрэг).",
        ),
      ),
      note(bi("“What do you do?” is about your job, not about what you are doing right now (that's “What are you doing?”).", "“What do you do?” нь таны ажлын тухай; яг одоо юу хийж байгааг “What are you doing?” гэж асууна.")),
    ],
    vocabulary: [
      w("job", "жоб", "job", "ажил"),
      w("teacher", "тийчэр", "teacher", "багш"),
      w("engineer", "энжиниэр", "engineer", "инженер"),
      w("accountant", "экаунтэнт", "accountant", "нягтлан бодогч"),
      w("nurse", "нөрс", "nurse", "сувилагч"),
      w("shop assistant", "шоп эсистэнт", "shop assistant", "худалдагч"),
      w("herder", "хөрдэр", "herder", "малчин"),
      w("tour guide", "түр гайд", "tour guide", "аялалын хөтөч"),
      w("unemployed", "анимплойд", "unemployed", "ажилгүй"),
    ],
    examples: [
      ex("What do you do? — I'm an accountant.", "вот ду ю ду? — айм эн экаунтэнт", "Та ямар ажил хийдэг вэ? — Би нягтлан бодогч."),
      ex("My mother is a nurse. She works in a hospital.", "май мазэр из э нөрс. ши вөркс ин э хоспитл", "Ээж маань сувилагч. Эмнэлэгт ажилладаг."),
      ex("I work for a mining company.", "ай вөрк фор э майнинг кампэни", "Би уул уурхайн компанид ажилладаг."),
      ex("In summer he works as a tour guide.", "ин самэр хи вөркс эз э түр гайд", "Зун тэр аялалын хөтөчөөр ажилладаг."),
    ],
    quiz: quiz([
      q("q1", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("She is engineer.", "She is engineer."), bi("She is a engineer.", "She is a engineer."), bi("She is an engineer.", "She is an engineer.")], 2),
      q("q2", bi("“What do you do?” asks about…", "“What do you do?” юуг асууж байна вэ?"), [bi("your job", "таны ажлыг"), bi("what you are doing now", "яг одоо юу хийж байгааг"), bi("your hobby", "таны хоббиг")], 0),
      q("q3", bi("I work ___ a big bank.", "I work ___ a big bank."), [bi("as", "as"), bi("for", "for"), bi("at the as", "at the as")], 1),
    ]),
  },
);

const atWork = lesson(
  "at-work",
  bi("At work: already, yet, just", "Ажил дээр: already, yet, just"),
  bi("Meetings, emails and colleagues, and the present perfect for recent work.", "Хурал, имэйл, хамт олон, мөн саяхны ажлын тухай present perfect."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("The present perfect: have + past participle", "Present perfect: have + үйл үгийн 3-р хэлбэр"),
        bi(
          "have / has + past participle connects the past with now: the action is finished and the result is important now. I've finished the report (= it is ready now). She has sent the email.\n\nRegular verbs: the participle is the same as the past: finished, called, checked. Irregular verbs have their own form: do → done, write → written, send → sent, see → seen, read → read, meet → met, have → had.",
          "have / has + үйл үгийн 3-р хэлбэр (past participle) нь өнгөрсөн ба одоог холбоно: үйл дууссан, үр дүн нь одоо чухал. I've finished the report (Тайлангаа дуусгачихлаа = одоо бэлэн). She has sent the email (Тэр имэйлээ явуулчихсан).\n\nДүрмийн үйл үгийн 3-р хэлбэр нь өнгөрсөн цагтай адил: finished, called, checked. Дүрмийн бус үйл үг өөрийн хэлбэртэй: do → done, write → written, send → sent, see → seen, read → read, meet → met, have → had.",
        ),
      ),
      text(
        bi("already, yet, just", "already, yet, just"),
        bi(
          "already = sooner than expected, in positive sentences, before the participle: I've already sent it.\nyet = until now, in questions and negatives, at the end: Have you replied yet? I haven't read it yet.\njust = a very short time ago: The meeting has just started.\n\nDon't use the present perfect with a finished time (yesterday, last week, at 9 o'clock). Then use the past simple: I sent it yesterday.",
          "already = аль хэдийн (хүлээснээс эрт), батлах өгүүлбэрт, 3-р хэлбэрийн өмнө: I've already sent it (Аль хэдийн явуулчихсан).\nyet = одоог хүртэл, асуулт ба үгүйсгэлд, төгсгөлд: Have you replied yet? (Хариу бичсэн үү?) I haven't read it yet (Хараахан уншаагүй байна).\njust = дөнгөж сая: The meeting has just started (Хурал дөнгөж эхэллээ).\n\nДууссан цагтай (yesterday, last week, at 9 o'clock) present perfect хэрэглэхгүй. Тэр үед past simple: I sent it yesterday.",
        ),
      ),
    ],
    vocabulary: [
      w("meeting", "мийтинг", "meeting", "хурал, уулзалт"),
      w("colleague", "колийг", "colleague", "хамт ажиллагч"),
      w("manager", "мэнэжэр", "manager", "менежер, дарга"),
      w("report", "рипорт", "report", "тайлан"),
      w("reply", "риплай", "to reply", "хариу бичих"),
      w("already", "оолрэди", "already", "аль хэдийн"),
      w("yet", "ет", "yet", "одоо болтол, хараахан"),
      w("just", "жаст", "just", "дөнгөж сая"),
      w("deadline", "дэдлайн", "deadline", "эцсийн хугацаа"),
    ],
    examples: [
      ex("Have you finished the report yet?", "хэв ю финишт зэ рипорт ет?", "Тайлангаа дуусгасан уу?"),
      ex("Yes, I've already sent it to the manager.", "ес, айв оолрэди сэнт ит ту зэ мэнэжэр", "Тийм, аль хэдийн менежер рүү явуулчихсан."),
      ex("I haven't replied to his email yet.", "ай хэвнт риплайд ту хиз иймэйл ет", "Би түүний имэйлд хараахан хариу бичээгүй байна."),
      ex("The meeting has just started.", "зэ мийтинг хэз жаст стартид", "Хурал дөнгөж эхэллээ."),
    ],
    quiz: quiz([
      q("q1", bi("Have you called the client ___?", "Have you called the client ___?"), [bi("already", "already"), bi("yet", "yet"), bi("just", "just")], 1),
      q("q2", bi("The past participle of “write” is…", "“Write”-ийн 3-р хэлбэр…"), [bi("written", "written"), bi("wrote", "wrote"), bi("writed", "writed")], 0),
      q("q3", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("I've sent it yesterday.", "I've sent it yesterday."), bi("I have send it yesterday.", "I have send it yesterday."), bi("I sent it yesterday.", "I sent it yesterday.")], 2),
      q("q4", bi("She ___ just left the office.", "She ___ just left the office."), [bi("have", "have"), bi("is", "is"), bi("did", "did"), bi("has", "has")], 3),
    ]),
  },
);

const studying = lesson(
  "studying",
  bi("School and university", "Сургууль, их сургууль"),
  bi("Subjects, exams and being good at something.", "Хичээл, шалгалт, ямар нэг зүйлд сайн байх."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Subjects and exams", "Хичээл ба шалгалт"),
        bi(
          "Subjects: maths, physics, chemistry, biology, history, geography, literature, English, IT, PE (sport).\n\nExams: take an exam (= sit an exam), pass an exam (get a good result), fail an exam (not pass), revise / study for an exam, get a good mark / grade.\n\nUniversity: I'm studying economics at the National University of Mongolia. I'm in my second year. I want to get a master's degree.",
          "Хичээл: maths (математик), physics (физик), chemistry (хими), biology (биологи), history (түүх), geography (газарзүй), literature (уран зохиол), English, IT (мэдээллийн технологи), PE (биеийн тамир).\n\nШалгалт: take an exam (шалгалт өгөх), pass an exam (шалгалтад тэнцэх), fail an exam (унах, тэнцэхгүй байх), revise / study for an exam (шалгалтанд бэлдэх), get a good mark / grade (сайн дүн авах).\n\nИх сургууль: I'm studying economics at the National University of Mongolia. (Би МУИС-д эдийн засаг сурч байна.) I'm in my second year. (Хоёрдугаар курст сурдаг.) I want to get a master's degree. (Магистрын зэрэг авахыг хүсдэг.)",
        ),
      ),
      text(
        bi("good at", "…-д сайн"),
        bi(
          "be good at + noun or verb-ing: I'm good at maths. She's good at drawing. I'm not very good at speaking English yet. He's bad at spelling.",
          "be good at + нэр үг эсвэл үйл үг-ing: I'm good at maths (Би математикт сайн). She's good at drawing (Тэр зурахдаа сайн). I'm not very good at speaking English yet (Англиар ярихдаа хараахан тийм ч сайн биш). He's bad at spelling (Тэр зөв бичихдээ муу).",
        ),
      ),
      note(
        bi(
          "In Mongolian you “give” an exam (шалгалт өгөх), but in English the student takes an exam. The teacher gives or sets it.",
          "Монголоор “шалгалт өгөх” гэдэг ч англиар сурагч шалгалтыг take хийнэ: “I'm taking an exam”. “Give an exam” гэвэл багш шалгалт авч байна гэсэн утгатай.",
        ),
      ),
    ],
    vocabulary: [
      w("subject", "сабжикт", "subject", "хичээл"),
      w("maths", "мэсс", "maths", "математик"),
      w("history", "хистэри", "history", "түүх"),
      w("take an exam", "тэйк эн игзэм", "take an exam", "шалгалт өгөх"),
      w("pass", "пас", "to pass (an exam)", "тэнцэх"),
      w("fail", "фэйл", "to fail (an exam)", "унах, тэнцэхгүй байх"),
      w("revise", "ривайз", "to revise (for an exam)", "давтах, бэлдэх"),
      w("degree", "дигрий", "degree", "эрдмийн зэрэг"),
      w("good at", "гүд эт", "good at", "…-д сайн"),
    ],
    examples: [
      ex("I'm taking my English exam next week.", "айм тэйкинг май инглиш игзэм нэкст уик", "Би ирэх долоо хоногт англи хэлний шалгалт өгнө."),
      ex("She passed all her exams.", "ши паст оол хөр игзэмз", "Тэр бүх шалгалтандаа тэнцсэн."),
      ex("My favourite subject is history.", "май фэйврит сабжикт из хистэри", "Миний дуртай хичээл бол түүх."),
      ex("I'm good at maths, but I'm bad at chemistry.", "айм гүд эт мэсс, бат айм бэд эт кэмистри", "Би математикт сайн, гэхдээ химид муу."),
    ],
    quiz: quiz([
      q("q1", bi("A student says: “Tomorrow I'm ___ an exam.”", "Сурагч: “Tomorrow I'm ___ an exam.”"), [bi("giving", "giving"), bi("taking", "taking"), bi("making", "making")], 1),
      q("q2", bi("She is good ___ singing.", "She is good ___ singing."), [bi("in", "in"), bi("for", "for"), bi("at", "at")], 2),
      q("q3", bi("He didn't pass. He ___ the exam.", "Тэр тэнцээгүй. He ___ the exam."), [bi("failed", "failed"), bi("revised", "revised"), bi("passed", "passed")], 0),
    ]),
  },
);

const haveYouEver = lesson(
  "have-you-ever",
  bi("Have you ever…?", "Have you ever…? Та …-ж байсан уу?"),
  bi("The present perfect for life experience: ever, never, been.", "Амьдралын туршлагыг present perfect-ээр: ever, never, been."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Experience in your life", "Амьдралын туршлага"),
        bi(
          "To talk about experiences in your life (we don't say when), use have / has + past participle.\n\nHave you ever been to Japan? (ever = at any time in your life) — Yes, I have. / No, I haven't.\nI've never eaten sushi. (never = not at any time)\nShe has visited Gobi three times.\n\nbeen to = went and came back: I've been to Korea. gone to = went and is still there: He's gone to Korea (he is there now).",
          "Амьдралдаа хийж үзсэн зүйлээ (хэзээ гэдгийг хэлэхгүйгээр) ярихдаа have / has + 3-р хэлбэр хэрэглэнэ.\n\nHave you ever been to Japan? (Та Японд очиж байсан уу? ever = амьдралдаа хэзээ нэгэн цагт) — Yes, I have. / No, I haven't.\nI've never eaten sushi. (Би суши идэж үзээгүй. never = хэзээ ч)\nShe has visited Gobi three times. (Тэр говьд гурван удаа очсон.)\n\nbeen to = очоод буцаж ирсэн: I've been to Korea. gone to = явсан, одоо тэнд байгаа: He's gone to Korea (тэр одоо Солонгост байна).",
        ),
      ),
      text(
        bi("Then: when? → past simple", "Дараа нь “хэзээ?” → past simple"),
        bi(
          "Start with the present perfect, then use the past simple for details (when, where, how):\n— Have you ever ridden a camel? — Yes, I have. I rode one in the Gobi last summer. — Did you like it? — Yes, it was fun!",
          "Эхлээд present perfect-ээр асууж, дараа нь дэлгэрэнгүйг (хэзээ, хаана, яаж) past simple-ээр ярина:\n— Have you ever ridden a camel? (Тэмээ унаж байсан уу?) — Yes, I have. I rode one in the Gobi last summer. (Тийм, өнгөрсөн зун говьд унасан.) — Did you like it? (Таалагдсан уу?) — Yes, it was fun! (Тийм, хөгжилтэй байсан!)",
        ),
      ),
      note(bi("Irregular participles to learn: be → been, eat → eaten, ride → ridden, see → seen, fly → flown, swim → swum, drive → driven.", "Цээжлэх дүрмийн бус 3-р хэлбэрүүд: be → been, eat → eaten, ride → ridden, see → seen, fly → flown, swim → swum, drive → driven.")),
    ],
    vocabulary: [
      w("ever", "эвэр", "ever", "хэзээ нэгэн цагт"),
      w("never", "нэвэр", "never", "хэзээ ч … үгүй"),
      w("been to", "бийн ту", "been to", "очиж байсан"),
      w("gone to", "гон ту", "gone to", "явсан (одоо тэнд байгаа)"),
      w("eaten", "ийтэн", "eaten (eat)", "идсэн"),
      w("seen", "сийн", "seen (see)", "харсан, үзсэн"),
      w("flown", "флоун", "flown (fly)", "ниссэн"),
      w("experience", "икспиэриэнс", "experience", "туршлага"),
    ],
    examples: [
      ex("Have you ever been to Europe? — No, I haven't.", "хэв ю эвэр бийн ту юрэп? — ноу, ай хэвнт", "Европт очиж байсан уу? — Үгүй."),
      ex("I've never seen the sea.", "айв нэвэр сийн зэ сий", "Би далай харж үзээгүй."),
      ex("She has flown on a plane many times.", "ши хэз флоун он э плэйн мэни таймз", "Тэр онгоцоор олон удаа ниссэн."),
      ex("I've eaten horse meat. I ate it at a Naadam festival.", "айв ийтэн хорс мийт. ай эйт ит эт э наадам фэстивл", "Би адууны мах идэж үзсэн. Наадамд идсэн."),
    ],
    quiz: quiz([
      q("q1", bi("Have you ever ___ a horse?", "Have you ever ___ a horse?"), [bi("rode", "rode"), bi("ride", "ride"), bi("ridden", "ridden")], 2),
      q("q2", bi("“Би хэзээ ч Лондонд очиж байгаагүй” is…", "“Би хэзээ ч Лондонд очиж байгаагүй” нь…"), [bi("I've never been to London.", "I've never been to London."), bi("I never went London.", "I never went London."), bi("I haven't never been to London.", "I haven't never been to London.")], 0),
      q("q3", bi("“He's gone to Seoul” means he is…", "“He's gone to Seoul” гэвэл тэр…"), [bi("back home now", "одоо гэртээ буцаж ирсэн"), bi("in Seoul now", "одоо Сөүлд байгаа"), bi("going next year", "ирэх жил явна")], 1),
      q("q4", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("I've visited Paris in 2019.", "I've visited Paris in 2019."), bi("I have visit Paris in 2019.", "I have visit Paris in 2019."), bi("I visited Paris in 2019.", "I visited Paris in 2019."), bi("I've visit Paris in 2019.", "I've visit Paris in 2019.")], 2),
    ]),
  },
);

const interview = lesson(
  "conversation-a-short-interview",
  bi("Conversation: a short interview", "Яриа: товч ярилцлага"),
  bi("Introduce your work, studies and experience in a job interview.", "Ажлын ярилцлагад ажил, сургууль, туршлагаа танилцуулах."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Manager: Good morning. Please have a seat. Can you tell me a little about yourself?\nTemuulen: Good morning. My name is Temuulen. I'm 24, and I graduated from university last year. I studied tourism.\nManager: And what do you do now?\nTemuulen: I work as a receptionist at a hotel in Ulaanbaatar.\nManager: Have you ever worked as a tour guide?\nTemuulen: Yes, I have. I worked for a travel company for two summers. I took groups to Khuvsgul Lake and the Gobi.\nManager: That's interesting. What languages do you speak?\nTemuulen: Mongolian, of course, and English. I can also speak a little Russian.\nManager: What are you good at?\nTemuulen: I'm good at working with people, and I'm very organised.\nManager: Great. Have you got any questions for us?\nTemuulen: Yes. When does the job start?\nManager: In May. We'll call you next week.\nTemuulen: Thank you very much.",
          "Manager: Good morning. Please have a seat. Can you tell me a little about yourself? (Өглөөний мэнд. Суугаарай. Өөрийнхөө тухай бага зэрэг ярихгүй юу?)\nTemuulen: Good morning. My name is Temuulen. I'm 24, and I graduated from university last year. I studied tourism. (Намайг Тэмүүлэн гэдэг. 24 настай, өнгөрсөн жил их сургууль төгссөн. Аялал жуулчлалаар сурсан.)\nManager: And what do you do now? (Одоо юу хийдэг вэ?)\nTemuulen: I work as a receptionist at a hotel in Ulaanbaatar. (Улаанбаатарын нэг зочид буудалд хүлээн авагчаар ажилладаг.)\nManager: Have you ever worked as a tour guide? (Аялалын хөтөчөөр ажиллаж байсан уу?)\nTemuulen: Yes, I have. I worked for a travel company for two summers. I took groups to Khuvsgul Lake and the Gobi. (Тийм. Аялалын компанид хоёр зун ажилласан. Бүлгүүдийг Хөвсгөл нуур, говь руу дагуулж явсан.)\nManager: That's interesting. What languages do you speak? (Сонирхолтой юм. Ямар хэлээр ярьдаг вэ?)\nTemuulen: Mongolian, of course, and English. I can also speak a little Russian. (Монгол хэл мэдээж, бас англи. Орос хэлээр бага зэрэг ярьж чадна.)\nManager: What are you good at? (Та юунд сайн бэ?)\nTemuulen: I'm good at working with people, and I'm very organised. (Хүмүүстэй ажиллахдаа сайн, бас их зохион байгуулалттай.)\nManager: Great. Have you got any questions for us? (Сайн байна. Танд асуух зүйл байна уу?)\nTemuulen: Yes. When does the job start? (Тийм. Ажил хэзээ эхлэх вэ?)\nManager: In May. We'll call you next week. (Тавдугаар сард. Ирэх долоо хоногт бид тан руу залгана.)\nTemuulen: Thank you very much. (Маш их баярлалаа.)",
        ),
      ),
    ],
    vocabulary: [
      w("interview", "интэрвью", "interview", "ярилцлага"),
      w("Have a seat.", "хэв э сийт", "Have a seat.", "Суугаарай."),
      w("graduate", "грэжуэйт", "to graduate", "төгсөх"),
      w("receptionist", "рисэпшэнист", "receptionist", "хүлээн авагч"),
      w("travel company", "трэвл кампэни", "travel company", "аялалын компани"),
      w("organised", "органайзд", "organised", "зохион байгуулалттай"),
      w("tell me about yourself", "тэл ми эбаут ёрсэлф", "tell me about yourself", "өөрийнхөө тухай ярь"),
      w("start", "старт", "to start", "эхлэх"),
    ],
    examples: [
      ex("Can you tell me a little about yourself?", "кэн ю тэл ми э литл эбаут ёрсэлф?", "Өөрийнхөө тухай бага зэрэг ярихгүй юу?"),
      ex("I graduated from university last year.", "ай грэжуэйтид фром юнивөрсити ласт йиэр", "Би өнгөрсөн жил их сургууль төгссөн."),
      ex("I work as a receptionist at a hotel.", "ай вөрк эз э рисэпшэнист эт э хоутэл", "Би зочид буудалд хүлээн авагчаар ажилладаг."),
      ex("We'll call you next week.", "уил коол ю нэкст уик", "Бид ирэх долоо хоногт тан руу залгана."),
    ],
    quiz: quiz([
      q("q1", bi("What did Temuulen study?", "Тэмүүлэн юугаар сурсан бэ?"), [bi("Economics", "Эдийн засаг"), bi("English", "Англи хэл"), bi("Tourism", "Аялал жуулчлал")], 2),
      q("q2", bi("What is his job now?", "Одоо ямар ажил хийдэг вэ?"), [bi("Receptionist", "Хүлээн авагч"), bi("Tour guide", "Аялалын хөтөч"), bi("Teacher", "Багш")], 0),
      q("q3", bi("Has he worked as a tour guide?", "Тэр аялалын хөтөчөөр ажиллаж байсан уу?"), [bi("No, never", "Үгүй, хэзээ ч"), bi("Yes, for two summers", "Тийм, хоёр зун"), bi("Yes, for ten years", "Тийм, арван жил")], 1),
      q("q4", bi("When does the job start?", "Ажил хэзээ эхлэх вэ?"), [bi("Next week", "Ирэх долоо хоногт"), bi("In June", "Зургадугаар сард"), bi("Tomorrow", "Маргааш"), bi("In May", "Тавдугаар сард")], 3),
    ]),
  },
);

/* ───────────────────────── Module 8: Free time and hobbies ───────────────────────── */

const hobbies = lesson(
  "hobbies",
  bi("Hobbies: I love reading", "Хобби: I love reading"),
  bi("like, love, enjoy, hate + -ing, and asking about free time.", "like, love, enjoy, hate + -ing, чөлөөт цагийн тухай асуух."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Verb + -ing", "Үйл үг + -ing"),
        bi(
          "After like, love, enjoy, hate and don't mind, use the -ing form: I love reading. She enjoys cooking. I don't like getting up early. He hates waiting. I don't mind washing up (= it's OK for me).\n\nAsking: What do you do in your free time? What are your hobbies? Do you like dancing?",
          "like, love, enjoy, hate, don't mind-ын дараа үйл үгийн -ing хэлбэр хэрэглэнэ: I love reading (Ном унших их дуртай). She enjoys cooking (Тэр хоол хийх дуртай). I don't like getting up early (Эрт босох дургүй). He hates waiting (Хүлээхийг үзэн яддаг). I don't mind washing up (Аяга таваг угаахад надад зүгээр).\n\nАсуух: What do you do in your free time? (Чөлөөт цагаараа юу хийдэг вэ?) What are your hobbies? (Хобби чинь юу вэ?) Do you like dancing? (Бүжиглэх дуртай юу?)",
        ),
      ),
      text(
        bi("From strong to weak", "Хүчтэйгээс сул руу"),
        bi(
          "I love it ❤ → I really like it → I like it → I don't mind it → I don't like it → I hate it.",
          "I love it (маш их дуртай) → I really like it (их дуртай) → I like it (дуртай) → I don't mind it (зүгээр, болно) → I don't like it (дургүй) → I hate it (үзэн яддаг).",
        ),
      ),
    ],
    vocabulary: [
      w("hobby", "хоби", "hobby", "хобби"),
      w("free time", "фрий тайм", "free time", "чөлөөт цаг"),
      w("enjoy", "инжой", "to enjoy", "таашаах, дуртай байх"),
      w("hate", "хэйт", "to hate", "үзэн ядах"),
      w("I don't mind", "ай доунт майнд", "I don't mind", "Надад зүгээр"),
      w("reading", "рийдинг", "reading", "ном унших"),
      w("drawing", "дроуинг", "drawing", "зураг зурах"),
      w("hiking", "хайкинг", "hiking", "явган аялал"),
      w("collect", "кэлэкт", "to collect", "цуглуулах"),
    ],
    examples: [
      ex("What do you do in your free time?", "вот ду ю ду ин ёр фрий тайм?", "Чөлөөт цагаараа юу хийдэг вэ?"),
      ex("I love hiking in the mountains.", "ай лав хайкинг ин зэ маунтинз", "Би ууланд явган аялах их дуртай."),
      ex("My sister enjoys drawing.", "май систэр инжойз дроуинг", "Эгч маань зураг зурах дуртай."),
      ex("I don't like waiting for the bus.", "ай доунт лайк вэйтинг фор зэ бас", "Би автобус хүлээх дургүй."),
    ],
    quiz: quiz([
      q("q1", bi("She enjoys ___.", "She enjoys ___."), [bi("to swim", "to swim"), bi("swimming", "swimming"), bi("swim", "swim")], 1),
      q("q2", bi("“Надад зүгээр” is…", "“Надад зүгээр” нь…"), [bi("I don't mind.", "I don't mind."), bi("I don't like.", "I don't like."), bi("I hate it.", "I hate it.")], 0),
      q("q3", bi("The strongest is…", "Хамгийн хүчтэй нь…"), [bi("I like it.", "I like it."), bi("I don't mind it.", "I don't mind it."), bi("I love it.", "I love it.")], 2),
    ]),
  },
);

const sport = lesson(
  "sport",
  bi("Sport: play, go, do", "Спорт: play, go, do"),
  bi("Which verb goes with which sport, and win / lose / watch.", "Аль спорттой аль үйл үг хэрэглэх, win / lose / watch."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("play, go or do?", "play, go эсвэл do?"),
        bi(
          "play + ball games and games against someone: play football, play basketball, play volleyball, play chess, play table tennis.\ngo + sports ending in -ing: go swimming, go skiing, go running, go cycling, go skating.\ndo + other activities, often without a ball or a team: do yoga, do karate, do judo, do archery, do exercise.",
          "play + бөмбөгтэй тоглоом, эсрэг талтай тоглоом: play football, play basketball (сагсан бөмбөг), play volleyball (гар бөмбөг), play chess (шатар), play table tennis (ширээний теннис).\ngo + -ing-ээр төгссөн спорт: go swimming (усанд сэлэх), go skiing (цана), go running (гүйх), go cycling (дугуй унах), go skating (тэшүүр).\ndo + бусад, ихэвчлэн бөмбөггүй, багийн бус: do yoga, do karate, do judo, do archery (сур харваа), do exercise (дасгал хийх).",
        ),
      ),
      text(
        bi("Watching and results", "Үзэх ба үр дүн"),
        bi(
          "watch a match / a game on TV, go to a match, support a team (I support Real Madrid). win → won, lose → lost: We won 3–1. They lost the final. It was a draw (= nobody won).\n\nMongolian wrestling (bökh) and archery are the “manly games” of Naadam, together with horse racing.",
          "watch a match / a game on TV (тэмцээн зурагтаар үзэх), go to a match (тэмцээн дээр очих), support a team (багийг дэмжих: I support Real Madrid). win → won (ялах), lose → lost (ялагдах): We won 3–1. They lost the final. It was a draw (= тэнцсэн).\n\nМонгол бөх, сур харваа нь морин уралдааны хамт Наадмын “эрийн гурван наадам” юм.",
        ),
      ),
    ],
    vocabulary: [
      w("football", "фүтбол", "football", "хөлбөмбөг"),
      w("basketball", "баскитбол", "basketball", "сагсан бөмбөг"),
      w("go swimming", "гоу свиминг", "go swimming", "усанд сэлэх"),
      w("do yoga", "ду йоуга", "do yoga", "иог хийх"),
      w("wrestling", "рэслинг", "wrestling", "бөх"),
      w("archery", "арчэри", "archery", "сур харваа"),
      w("match", "мэч", "match (game)", "тэмцээн, тоглолт"),
      w("win / won", "вин / ван", "win / won", "ялах / ялсан"),
      w("lose / lost", "лүүз / лост", "lose / lost", "ялагдах / ялагдсан"),
    ],
    examples: [
      ex("I play basketball with my friends on Sundays.", "ай плэй баскитбол уиз май фрэндз он сандэйз", "Би Ням гарагт найзуудтайгаа сагс тоглодог."),
      ex("In winter we go skiing.", "ин винтэр уи гоу скийинг", "Өвөл бид цана гулгадаг."),
      ex("My mother does yoga every morning.", "май мазэр даз йоуга эври морнинг", "Ээж маань өглөө бүр иог хийдэг."),
      ex("Did your team win? — No, we lost 2–0.", "дид ёр тийм вин? — ноу, уи лост тү нил", "Танай баг яласан уу? — Үгүй, 2–0-ээр хожигдсон."),
    ],
    quiz: quiz([
      q("q1", bi("___ chess", "___ chess"), [bi("go", "go"), bi("do", "do"), bi("play", "play")], 2),
      q("q2", bi("___ skiing", "___ skiing"), [bi("go", "go"), bi("play", "play"), bi("do", "do")], 0),
      q("q3", bi("___ karate", "___ karate"), [bi("play", "play"), bi("do", "do"), bi("go", "go")], 1),
      q("q4", bi("Past of “win”:", "“Win”-ийн өнгөрсөн цаг:"), [bi("winned", "winned"), bi("wan", "wan"), bi("wun", "wun"), bi("won", "won")], 3),
    ]),
  },
);

const filmsMusic = lesson(
  "films-and-music",
  bi("Films and music: giving your opinion", "Кино ба хөгжим: санал бодлоо хэлэх"),
  bi("Types of film and music, I think…, and bored vs boring.", "Кино, хөгжмийн төрөл, I think…, bored ба boring."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("What kind of…?", "Ямар төрлийн…?"),
        bi(
          "Films: comedy, action film, horror film, romantic film, documentary, cartoon (animation).\nMusic: pop, rock, classical, jazz, hip-hop, folk music (e.g. long song and khöömii).\n\nWhat kind of music do you like? — I like rock, but I don't like jazz. Who's your favourite singer? What's the best film you've ever seen?",
          "Кино: comedy (инээдмийн), action film (тулаант), horror film (аймшгийн), romantic film (романтик), documentary (баримтат), cartoon (хүүхэлдэйн).\nХөгжим: pop, rock, classical (сонгодог), jazz, hip-hop, folk music (ардын хөгжим, жишээ нь уртын дуу, хөөмий).\n\nWhat kind of music do you like? (Ямар хөгжимд дуртай вэ?) — I like rock, but I don't like jazz. Who's your favourite singer? (Хамгийн дуртай дуучин чинь хэн бэ?) What's the best film you've ever seen? (Үзсэн хамгийн сайн кино чинь юу вэ?)",
        ),
      ),
      text(
        bi("Opinions and -ed / -ing adjectives", "Санал бодол ба -ed / -ing тэмдэг нэр"),
        bi(
          "I think it's great. I don't think it's very good. In my opinion, the book is better than the film.\n\n-ing describes the thing: The film was boring / interesting / exciting.\n-ed describes how a person feels: I was bored. I'm interested in music. We were excited.\n\nSo “I am boring” means other people find you boring!",
          "I think it's great. (Гоё гэж бодож байна.) I don't think it's very good. (Тийм ч сайн биш гэж бодож байна.) In my opinion, the book is better than the film. (Миний бодлоор ном нь киноноосоо дээр.)\n\n-ing нь юмыг тодорхойлно: The film was boring (уйтгартай) / interesting (сонирхолтой) / exciting (сэтгэл хөдөлгөм).\n-ed нь хүний мэдрэмжийг: I was bored (Би уйдсан). I'm interested in music (Хөгжим сонирхдог). We were excited (Бид их догдолсон).\n\nТиймээс “I am boring” гэвэл “Би уйтгартай хүн” гэсэн утга болно!",
        ),
      ),
      note(bi("Say “I don't think it's good”, not “I think it isn't good”: English puts the “not” on “think”.", "“I think it isn't good” биш “I don't think it's good” гэж хэлдэг: англиар үгүйсгэлийг “think” дээр тавина.")),
    ],
    vocabulary: [
      w("comedy", "комэди", "comedy", "инээдмийн кино"),
      w("documentary", "докьюмэнтри", "documentary", "баримтат кино"),
      w("classical music", "клэсикл мьюзик", "classical music", "сонгодог хөгжим"),
      w("favourite", "фэйврит", "favourite", "хамгийн дуртай"),
      w("I think…", "ай синк", "I think…", "Би … гэж бодож байна"),
      w("boring", "бооринг", "boring", "уйтгартай"),
      w("bored", "боорд", "bored", "уйдсан"),
      w("interesting", "интрэстинг", "interesting", "сонирхолтой"),
      w("exciting", "иксайтинг", "exciting", "сэтгэл хөдөлгөм"),
    ],
    examples: [
      ex("What kind of films do you like? — I love comedies.", "вот кайнд оф филмз ду ю лайк? — ай лав комэдиз", "Ямар кинонд дуртай вэ? — Инээдмийн кинонд их дуртай."),
      ex("I think the new Mongolian film is excellent.", "ай синк зэ нью монголиэн филм из эксэлэнт", "Шинэ монгол кино маш сайн гэж бодож байна."),
      ex("The match was boring, so I was bored.", "зэ мэч воз бооринг, соу ай воз боорд", "Тэмцээн уйтгартай байсан тул би уйдсан."),
      ex("I'm interested in classical music.", "айм интрэстид ин клэсикл мьюзик", "Би сонгодог хөгжим сонирхдог."),
    ],
    quiz: quiz([
      q("q1", bi("The lesson was very long. I was ___.", "The lesson was very long. I was ___."), [bi("boring", "boring"), bi("bored", "bored"), bi("bore", "bore")], 1),
      q("q2", bi("A film about real animals and nature is a…", "Бодит амьтан, байгалийн тухай кино бол…"), [bi("documentary", "documentary"), bi("horror film", "horror film"), bi("comedy", "comedy")], 0),
      q("q3", bi("Which is the most natural?", "Аль нь хамгийн байгалийн бэ?"), [bi("I think it isn't good.", "I think it isn't good."), bi("I not think it's good.", "I not think it's good."), bi("I don't think it's good.", "I don't think it's good.")], 2),
    ]),
  },
);

const howOften = lesson(
  "how-often",
  bi("How often? Always, sometimes, never", "Хэр олон удаа? Always, sometimes, never"),
  bi("Adverbs of frequency and where they go in the sentence.", "Давтамжийн дайвар үг ба өгүүлбэр дэх байрлал."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("From always to never", "Үргэлжээс хэзээ ч үгүй хүртэл"),
        bi(
          "always (100%) → usually → often → sometimes → rarely / hardly ever → never (0%).\n\nPosition: before the main verb, but after be.\nI always get up at seven. She often goes to the gym. We never watch horror films.\nI'm always tired on Mondays. He is never late.",
          "always (үргэлж, 100%) → usually (ихэвчлэн) → often (байнга, олонтаа) → sometimes (заримдаа) → rarely / hardly ever (ховор) → never (хэзээ ч, 0%).\n\nБайрлал: үндсэн үйл үгийн өмнө, харин be-ийн дараа.\nI always get up at seven. (Би үргэлж долоон цагт босдог.) She often goes to the gym. We never watch horror films.\nI'm always tired on Mondays. (Даваа гарагт үргэлж ядардаг.) He is never late. (Тэр хэзээ ч хоцордоггүй.)",
        ),
      ),
      text(
        bi("How often…? Once a week", "How often…? Долоо хоногт нэг удаа"),
        bi(
          "How often do you go swimming? — Once a week. / Twice a month. / Three times a year. / Every day. / Every weekend.\nThese longer phrases usually go at the end: I go swimming twice a week.",
          "How often do you go swimming? (Хэр олон удаа усанд сэлдэг вэ?) — Once a week (долоо хоногт нэг удаа). / Twice a month (сард хоёр удаа). / Three times a year (жилд гурван удаа). / Every day (өдөр бүр). / Every weekend (амралтын өдөр бүр).\nЭдгээр урт хэллэг ихэвчлэн төгсгөлд ордог: I go swimming twice a week.",
        ),
      ),
      note(bi("“never” already means “not”: say “I never drink coffee”, not “I don't never drink coffee”.", "“never” өөрөө үгүйсгэл: “I never drink coffee” гэнэ, “I don't never drink coffee” биш.")),
    ],
    vocabulary: [
      w("always", "оолвэйз", "always", "үргэлж"),
      w("usually", "южуэли", "usually", "ихэвчлэн"),
      w("often", "офэн", "often", "байнга, олонтаа"),
      w("sometimes", "самтаймз", "sometimes", "заримдаа"),
      w("rarely", "рэрли", "rarely", "ховор"),
      w("never", "нэвэр", "never", "хэзээ ч"),
      w("once", "уанс", "once", "нэг удаа"),
      w("How often…?", "хау офэн", "How often…?", "Хэр олон удаа…?"),
    ],
    examples: [
      ex("How often do you play football? — Twice a week.", "хау офэн ду ю плэй фүтбол? — твайс э уик", "Хэр олон удаа хөл бөмбөг тоглодог вэ? — Долоо хоногт хоёр удаа."),
      ex("I usually read before bed.", "ай южуэли рийд бифор бэд", "Би ихэвчлэн унтахын өмнө ном уншдаг."),
      ex("She is always happy.", "ши из оолвэйз хэпи", "Тэр үргэлж баяртай байдаг."),
      ex("We sometimes go to the countryside at the weekend.", "уи самтаймз гоу ту зэ кантрисайд эт зэ уикэнд", "Бид заримдаа амралтын өдөр хөдөө явдаг."),
    ],
    quiz: quiz([
      q("q1", bi("Where does “often” go? “I ___ go ___ to the cinema ___.”", "“Often” хаана орох вэ?"), [bi("I often go to the cinema.", "I often go to the cinema."), bi("I go often to the cinema.", "I go often to the cinema."), bi("Often I go cinema.", "Often I go cinema.")], 0),
      q("q2", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("He never is late.", "He never is late."), bi("He is never late.", "He is never late."), bi("He doesn't never late.", "He doesn't never late.")], 1),
      q("q3", bi("“Сард нэг удаа” is…", "“Сард нэг удаа” нь…"), [bi("one time in month", "one time in month"), bi("once month", "once month"), bi("once a month", "once a month")], 2),
      q("q4", bi("0% is…", "0% нь…"), [bi("sometimes", "sometimes"), bi("rarely", "rarely"), bi("usually", "usually"), bi("never", "never")], 3),
    ]),
  },
);

const freeEvening = lesson(
  "conversation-a-free-evening",
  bi("Conversation: a free evening", "Яриа: чөлөөт орой"),
  bi("Make suggestions and decide together: Let's…, Why don't we…?, How about…?", "Санал гаргаж хамтдаа шийдэх: Let's…, Why don't we…?, How about…?"),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Making suggestions", "Санал гаргах"),
        bi(
          "Let's + verb: Let's go out tonight.\nWhy don't we + verb?: Why don't we see a film?\nHow about / What about + verb-ing?: How about going bowling?\nShall we + verb?: Shall we order pizza?\n\nAnswers: Good idea! / That sounds great. / I'm not sure. / I'd rather stay in.",
          "Let's + үйл үг: Let's go out tonight. (Өнөө орой гадагшаа гарцгаая.)\nWhy don't we + үйл үг?: Why don't we see a film? (Кино үзэх үү?)\nHow about / What about + үйл үг-ing?: How about going bowling? (Боулинг тоглоход яасан?)\nShall we + үйл үг?: Shall we order pizza? (Пицца захиалах уу?)\n\nХариулт: Good idea! (Санаа сайн байна!) / That sounds great. (Гоё санагдаж байна.) / I'm not sure. (Мэдэхгүй ээ.) / I'd rather stay in. (Гэртээ байсан нь дээр.)",
        ),
      ),
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Zaya: I'm so bored. What shall we do tonight?\nBen: Why don't we go to the cinema?\nZaya: Hmm, I don't really feel like a film. I often go to the cinema. How about going to a concert? There's a folk music concert at the theatre.\nBen: I've never heard Mongolian throat singing live. What time does it start?\nZaya: At seven. Tickets are 30,000 tugriks.\nBen: OK, that sounds great. Let's have dinner first.\nZaya: Good idea. Shall we try the new Korean restaurant?\nBen: Sure. I'll meet you there at half past five.",
          "Zaya: I'm so bored. What shall we do tonight? (Их уйдаж байна. Өнөө орой юу хийх вэ?)\nBen: Why don't we go to the cinema? (Кино театр явах уу?)\nZaya: Hmm, I don't really feel like a film. I often go to the cinema. How about going to a concert? There's a folk music concert at the theatre. (Кино үзмээр санагдахгүй байна. Би кинонд байнга явдаг. Тоглолт үзэхэд яасан? Театрт ардын хөгжмийн тоглолт байна.)\nBen: I've never heard Mongolian throat singing live. What time does it start? (Би монгол хөөмийг амьдаар нь сонсож үзээгүй. Хэдэн цагт эхлэх вэ?)\nZaya: At seven. Tickets are 30,000 tugriks. (Долоон цагт. Тасалбар 30,000 төгрөг.)\nBen: OK, that sounds great. Let's have dinner first. (За, гоё санагдаж байна. Эхлээд оройн хоол идье.)\nZaya: Good idea. Shall we try the new Korean restaurant? (Санаа сайн байна. Шинэ солонгос ресторанд нь орох уу?)\nBen: Sure. I'll meet you there at half past five. (Тэгье. Тав хагаст тэнд уулзъя.)",
        ),
      ),
    ],
    vocabulary: [
      w("Let's…", "лэтс", "Let's…", "…-цгаая"),
      w("Why don't we…?", "вай доунт уи", "Why don't we…?", "…-вал яасан? …-х уу?"),
      w("How about…?", "хау эбаут", "How about… (-ing)?", "…-вал яасан?"),
      w("Shall we…?", "шэл уи", "Shall we…?", "…-х уу?"),
      w("feel like", "фийл лайк", "feel like (want)", "…-мээр санагдах"),
      w("concert", "консэрт", "concert", "тоглолт, концерт"),
      w("throat singing", "сроут сингинг", "throat singing (khöömii)", "хөөмий"),
      w("That sounds great.", "зэт саундз грэйт", "That sounds great.", "Гоё санагдаж байна."),
    ],
    examples: [
      ex("Why don't we go to the cinema?", "вай доунт уи гоу ту зэ синэма?", "Кино театр явах уу?"),
      ex("How about going to a concert?", "хау эбаут гоуинг ту э консэрт?", "Тоглолт үзэхэд яасан?"),
      ex("Let's have dinner first.", "лэтс хэв динэр фөрст", "Эхлээд оройн хоол идье."),
      ex("I don't feel like a film tonight.", "ай доунт фийл лайк э филм тунайт", "Өнөө орой кино үзмээр санагдахгүй байна."),
    ],
    quiz: quiz([
      q("q1", bi("How about ___ a walk?", "How about ___ a walk?"), [bi("go for", "go for"), bi("to go for", "to go for"), bi("going for", "going for")], 2),
      q("q2", bi("Where are Zaya and Ben going after dinner?", "Заяа, Бен хоёр оройн хоолны дараа хаашаа явах вэ?"), [bi("To the cinema", "Кино театр"), bi("To a concert", "Тоглолт руу"), bi("Home", "Гэр лүүгээ")], 1),
      q("q3", bi("Why doesn't Zaya want to see a film?", "Заяа яагаад кино үзэхийг хүсэхгүй байна вэ?"), [bi("She often goes to the cinema.", "Тэр кинонд байнга явдаг."), bi("It's too expensive.", "Хэтэрхий үнэтэй."), bi("She's tired.", "Ядарсан.")], 0),
    ]),
  },
);

/* ───────────────────────── Module 9: Celebrations and traditions ───────────────────────── */

const holidays = lesson(
  "holidays",
  bi("Holidays of the year", "Жилийн баярууд"),
  bi("Tsagaan Sar, Naadam, New Year and Christmas; saying dates in English.", "Цагаан сар, Наадам, Шинэ жил, Зул сарын баяр; огноог англиар хэлэх."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Celebrations in Mongolia and abroad", "Монгол болон гадаадын баярууд"),
        bi(
          "Tsagaan Sar is the Lunar New Year. It's in January or February, and families visit their oldest relatives.\nNaadam is the national festival, from 11 to 15 July, with wrestling, horse racing and archery.\nNew Year's Eve is on 31 December. Many people celebrate with a tree and presents in Mongolia.\nIn the UK and the USA, Christmas (25 December) is the biggest family holiday.",
          "Tsagaan Sar — Цагаан сар бол билгийн тооллын шинэ жил. Нэг эсвэл хоёрдугаар сард болдог, айлууд ахмад хамаатан садан дээрээ золгоно.\nNaadam — Наадам бол үндэсний баяр, 7-р сарын 11-15-нд болдог, бөх, морь уралдаан, сур харваатай.\nNew Year's Eve — Шинэ жилийн өмнөх орой 12-р сарын 31-нд. Монголд олон хүн гацуур мод, бэлэгтэйгээр тэмдэглэдэг.\nИх Британи, АНУ-д Зул сарын баяр (Christmas, 12-р сарын 25) бол гэр бүлийн хамгийн том баяр.",
        ),
      ),
      text(
        bi("Saying dates", "Огноо хэлэх"),
        bi(
          "Dates use ordinal numbers: first (1st), second (2nd), third (3rd), fourth (4th), fifth (5th)… eleventh (11th), twelfth (12th), twentieth (20th), twenty-first (21st), thirty-first (31st).\n\nWrite: 11 July (UK) or July 11 (US). Say: the eleventh of July or July the eleventh.\nUse on with dates and days: on 11 July, on New Year's Day. Use in with months and seasons: in July, in winter. Use at with festivals as a period: at Tsagaan Sar, at Christmas.",
          "Огноонд дэс тоо хэрэглэнэ: first (1st, нэгдүгээр), second (2nd), third (3rd), fourth (4th), fifth (5th)… eleventh (11th), twelfth (12th), twentieth (20th), twenty-first (21st), thirty-first (31st).\n\nБичих: 11 July (Британи) эсвэл July 11 (Америк). Хэлэх: the eleventh of July эсвэл July the eleventh.\nОгноо, өдрийн өмнө on: on 11 July, on New Year's Day. Сар, улирлын өмнө in: in July, in winter. Баярын үеийг хэлэхдээ at: at Tsagaan Sar, at Christmas.",
        ),
      ),
    ],
    vocabulary: [
      w("celebrate", "сэлэбрэйт", "to celebrate", "тэмдэглэх"),
      w("festival", "фэстивл", "festival", "баяр наадам"),
      w("Lunar New Year", "лүүнэр нью йиэр", "Lunar New Year", "билгийн тооллын шинэ жил"),
      w("New Year's Eve", "нью йиэрз ийв", "New Year's Eve", "шинэ жилийн өмнөх орой"),
      w("Christmas", "крисмэс", "Christmas", "Зул сарын баяр"),
      w("relatives", "рэлэтивз", "relatives", "хамаатан садан"),
      w("public holiday", "паблик холидэй", "public holiday", "бүх нийтийн амралтын өдөр"),
      w("first, second, third", "фөрст, сэкэнд, сөрд", "first, second, third", "нэгдүгээр, хоёрдугаар, гуравдугаар"),
    ],
    examples: [
      ex("Naadam starts on the eleventh of July.", "наадам стартс он зи илэвэнс оф жулай", "Наадам 7-р сарын 11-нд эхэлдэг."),
      ex("At Tsagaan Sar we visit our grandparents.", "эт цагаан сар уи визит ауэр грэндпэрэнтс", "Цагаан сараар бид өвөө эмээ дээрээ очдог."),
      ex("My birthday is on the twenty-third of March.", "май бөрсдэй из он зэ твэнти сөрд оф марч", "Миний төрсөн өдөр 3-р сарын 23-нд."),
      ex("How do you celebrate New Year in your country?", "хау ду ю сэлэбрэйт нью йиэр ин ёр кантри?", "Танай оронд шинэ жилийг яаж тэмдэглэдэг вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("How do you say 22nd?", "22nd-ийг яаж хэлэх вэ?"), [bi("twenty-two", "twenty-two"), bi("twenty-second", "twenty-second"), bi("twenty-twoth", "twenty-twoth")], 1),
      q("q2", bi("Christmas is ___ 25 December.", "Christmas is ___ 25 December."), [bi("on", "on"), bi("in", "in"), bi("at", "at")], 0),
      q("q3", bi("When is Naadam?", "Наадам хэзээ болдог вэ?"), [bi("In February", "2-р сард"), bi("On 31 December", "12-р сарын 31-нд"), bi("From 11 to 15 July", "7-р сарын 11-15-нд")], 2),
    ]),
  },
);

const birthdays = lesson(
  "birthdays",
  bi("Birthdays and congratulations", "Төрсөн өдөр, баяр хүргэх"),
  bi("Happy birthday!, Congratulations!, and wishing people well.", "Happy birthday!, Congratulations!, сайн сайхныг ерөөх."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("What to say", "Юу гэж хэлэх вэ"),
        bi(
          "Happy birthday! — for a birthday. Happy New Year! Happy Tsagaan Sar! Merry Christmas!\nCongratulations! — for a success or big news: a new job, a wedding, a baby, passing an exam.\nGood luck! — before an exam or an interview. Get well soon! — to someone who is ill.\n\nWishes: I hope you have a wonderful day. I wish you lots of happiness. All the best!",
          "Happy birthday! — төрсөн өдөрт. Happy New Year! (Шинэ оны мэнд!) Happy Tsagaan Sar! (Сар шинэдээ сайхан шинэлээрэй!) Merry Christmas! (Зул сарын баярын мэнд!)\nCongratulations! — амжилт, том мэдээнд баяр хүргэх: шинэ ажил, хурим, хүүхэд төрөх, шалгалт давах.\nGood luck! (Амжилт хүсье!) — шалгалт, ярилцлагын өмнө. Get well soon! (Түргэн эдгэрээрэй!) — өвчтэй хүнд.\n\nЕрөөл: I hope you have a wonderful day. (Гайхалтай өдрийг өнгөрүүлээрэй.) I wish you lots of happiness. (Танд аз жаргал хүсье.) All the best! (Бүх л сайн сайхныг хүсье!)",
        ),
      ),
      text(
        bi("Talking about birthdays", "Төрсөн өдрийн тухай ярих"),
        bi(
          "When's your birthday? — It's on 5 May. How old are you going to be? — I'm going to be 30. / I'll be 30. What did you get for your birthday? — My friends gave me a watch. I'm having a party on Saturday.",
          "When's your birthday? (Төрсөн өдөр чинь хэзээ вэ?) — It's on 5 May. How old are you going to be? (Хэдэн нас хүрэх гэж байна?) — I'm going to be 30. / I'll be 30. (30 хүрнэ.) What did you get for your birthday? (Төрсөн өдрөөрөө юу бэлэг авсан бэ?) — My friends gave me a watch. (Найзууд маань цаг бэлэглэсэн.) I'm having a party on Saturday. (Бямба гарагт үдэшлэг хийнэ.)",
        ),
      ),
      note(bi("“Congratulations” always has -s at the end.", "“Congratulations” үргэлж төгсгөлдөө -s-тэй.")),
    ],
    vocabulary: [
      w("Happy birthday!", "хэпи бөрсдэй", "Happy birthday!", "Төрсөн өдрийн мэнд хүргэе!"),
      w("Congratulations!", "кэнгрэчулэйшнз", "Congratulations!", "Баяр хүргэе!"),
      w("Good luck!", "гүд лак", "Good luck!", "Амжилт хүсье!"),
      w("Get well soon!", "гэт вэл сүүн", "Get well soon!", "Түргэн эдгэрээрэй!"),
      w("I hope…", "ай хоуп", "I hope…", "Би … гэж найдаж байна"),
      w("wish", "виш", "to wish", "хүсэх, ерөөх"),
      w("candle", "кэндл", "candle", "лаа"),
      w("card", "кард", "card", "ил захидал, карт"),
    ],
    examples: [
      ex("Happy birthday! I hope you have a wonderful day.", "хэпи бөрсдэй! ай хоуп ю хэв э вандэрфул дэй", "Төрсөн өдрийн мэнд! Гайхалтай өдрийг өнгөрүүлээрэй."),
      ex("You passed your exam? Congratulations!", "ю паст ёр игзэм? кэнгрэчулэйшнз!", "Шалгалтаа давсан уу? Баяр хүргэе!"),
      ex("Good luck with your interview tomorrow!", "гүд лак уиз ёр интэрвью тумороу!", "Маргаашийн ярилцлагад чинь амжилт хүсье!"),
      ex("She's going to be twenty next week.", "шиз гоуинг ту би твэнти нэкст уик", "Тэр ирэх долоо хоногт хорин нас хүрнэ."),
    ],
    quiz: quiz([
      q("q1", bi("Your friend got a new job. You say…", "Найз чинь шинэ ажилд орлоо. Та…"), [bi("Get well soon!", "Get well soon!"), bi("Good luck!", "Good luck!"), bi("Congratulations!", "Congratulations!")], 2),
      q("q2", bi("Your friend is ill. You say…", "Найз чинь өвчтэй. Та…"), [bi("Get well soon!", "Get well soon!"), bi("Happy birthday!", "Happy birthday!"), bi("Congratulation!", "Congratulation!")], 0),
      q("q3", bi("Your friend has an exam tomorrow. You say…", "Найз чинь маргааш шалгалт өгнө. Та…"), [bi("Congratulations!", "Congratulations!"), bi("Good luck!", "Good luck!"), bi("Merry Christmas!", "Merry Christmas!")], 1),
    ]),
  },
);

const invitations = lesson(
  "invitations",
  bi("Invitations", "Урилга"),
  bi("Invite someone, accept and decline politely, in speech and in writing.", "Аман болон бичгээр урих, эелдгээр зөвшөөрөх, татгалзах."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Inviting, accepting, declining", "Урих, зөвшөөрөх, татгалзах"),
        bi(
          "Invite: Would you like to come to my birthday party? Are you free on Saturday? I'm having a party. Can you come?\nAccept: I'd love to, thanks! / That sounds great. What time? / Thanks, I'll be there.\nDecline: I'm sorry, I can't. I'm visiting my parents. / I'd love to, but I'm working that day. / I'm afraid I'm busy. Thanks for asking!\n\nIt's polite to give a short reason when you say no.",
          "Урих: Would you like to come to my birthday party? (Миний төрсөн өдрийн үдэшлэгт ирэх үү?) Are you free on Saturday? I'm having a party. Can you come? (Бямба гарагт завтай юу? Би үдэшлэг хийнэ. Ирж чадах уу?)\nЗөвшөөрөх: I'd love to, thanks! (Дуртай, баярлалаа!) / That sounds great. What time? (Гоё. Хэдэн цагт?) / Thanks, I'll be there. (Баярлалаа, очно.)\nТатгалзах: I'm sorry, I can't. I'm visiting my parents. (Уучлаарай, чадахгүй нь. Аав ээж дээрээ очно.) / I'd love to, but I'm working that day. (Очмоор л байна, гэхдээ тэр өдөр ажилтай.) / I'm afraid I'm busy. Thanks for asking! (Харамсалтай нь завгүй. Урьсанд баярлалаа!)\n\nТатгалзахдаа богино шалтгаан хэлэх нь эелдэг.",
        ),
      ),
      text(
        bi("A written invitation", "Бичгээр урих"),
        bi(
          "You're invited to Saraa's 25th birthday party!\nWhen: Saturday 14 June, from 7 p.m.\nWhere: Blue Sky restaurant, 3rd floor.\nPlease reply by 10 June.\n\n“Please reply” (or RSVP) means: tell the host if you are coming.",
          "You're invited to Saraa's 25th birthday party! (Сараагийн 25 насны төрсөн өдрийн үдэшлэгт таныг урьж байна!)\nWhen: Saturday 14 June, from 7 p.m. (Хэзээ: 6-р сарын 14, Бямба гараг, оройн 7 цагаас.)\nWhere: Blue Sky restaurant, 3rd floor. (Хаана: Блю Скай ресторан, 3-р давхар.)\nPlease reply by 10 June. (6-р сарын 10-ны дотор хариу өгнө үү.)\n\n“Please reply” (эсвэл RSVP) = ирэх эсэхээ эзэнд мэдэгдээрэй.",
        ),
      ),
    ],
    vocabulary: [
      w("invite", "инвайт", "to invite", "урих"),
      w("invitation", "инвитэйшн", "invitation", "урилга"),
      w("accept", "эксэпт", "to accept", "хүлээн авах, зөвшөөрөх"),
      w("decline", "диклайн", "to decline (say no)", "татгалзах"),
      w("I'm afraid…", "айм эфрэйд", "I'm afraid… (polite: sorry)", "Харамсалтай нь…"),
      w("reply", "риплай", "to reply", "хариу өгөх"),
      w("guest", "гэст", "guest", "зочин"),
      w("host", "хоуст", "host", "гэрийн эзэн, зохион байгуулагч"),
    ],
    examples: [
      ex("Would you like to come to my party on Saturday?", "вүд ю лайк ту кам ту май парти он сэтэрдэй?", "Бямба гарагт миний үдэшлэгт ирэх үү?"),
      ex("I'd love to! What time does it start?", "айд лав ту! вот тайм даз ит старт?", "Дуртай! Хэдэн цагт эхлэх вэ?"),
      ex("I'm afraid I can't. I'm working that evening.", "айм эфрэйд ай кант. айм вөркинг зэт ийвнинг", "Харамсалтай нь чадахгүй нь. Тэр орой ажилтай."),
      ex("Thanks for the invitation.", "сэнкс фор зи инвитэйшн", "Урьсанд баярлалаа."),
    ],
    quiz: quiz([
      q("q1", bi("A polite way to say no:", "Эелдгээр татгалзах нь:"), [bi("No, I don't come.", "No, I don't come."), bi("I'd love to, but I'm busy that day.", "I'd love to, but I'm busy that day."), bi("I not want.", "I not want.")], 1),
      q("q2", bi("“Please reply by 10 June” means…", "“Please reply by 10 June” гэдэг нь…"), [bi("Come on 10 June", "6-р сарын 10-нд ир"), bi("The party is on 10 June", "Үдэшлэг 6-р сарын 10-нд"), bi("Say if you're coming before 10 June", "6-р сарын 10-ны дотор ирэх эсэхээ хэл")], 2),
      q("q3", bi("I'm ___ a party on Friday. Can you come?", "I'm ___ a party on Friday. Can you come?"), [bi("having", "having"), bi("doing", "doing"), bi("going", "going")], 0),
    ]),
  },
);

const festiveFood = lesson(
  "food-for-celebrations",
  bi("Food for celebrations", "Баярын хоол"),
  bi("Traditional dishes, and some / any / a lot of / a few / a little with food.", "Уламжлалт хоол, хоолтой хэрэглэх some / any / a lot of / a few / a little."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Festive food", "Баярын хоол"),
        bi(
          "At Tsagaan Sar there are steamed dumplings (buuz), a big plate of mutton (a whole sheep's back), a tall pile of biscuits (ul boov) with sweets and dairy food on top, and milk tea.\nAt Naadam people eat khuushuur (fried meat pastries) and drink airag (fermented mare's milk).\nFor birthdays in many countries there is a cake with candles.\n\nWe made two hundred buuz! — Wow, that's a lot of buuz!",
          "Цагаан сараар бууз, ууц, ул боов (дээр нь чихэр, цагаан идээ), сүүтэй цай байдаг.\nНаадмаар хүмүүс хуушуур идэж, айраг уудаг.\nОлон оронд төрсөн өдрөөр лаатай бялуу байдаг.\n\nWe made two hundred buuz! (Бид хоёр зуун бууз хийсэн!) — Wow, that's a lot of buuz! (Хөөх, их бууз байна шүү!)",
        ),
      ),
      text(
        bi("How much food? some, any, a few, a little", "Хэр их хоол? some, any, a few, a little"),
        bi(
          "Countable (dumplings, sweets, biscuits): a few buuz, many sweets, How many…?\nUncountable (tea, meat, milk, sugar, cake as a substance): a little sugar, much meat, How much…?\nBoth: some (positive and offers), any (questions and negatives), a lot of.\n\nWould you like some tea? Is there any milk? There aren't any biscuits left. Just a little, please.",
          "Тоолж болох (бууз, чихэр, боов): a few buuz (цөөн хэдэн бууз), many sweets, How many…?\nТоолж болохгүй (цай, мах, сүү, элсэн чихэр): a little sugar (бага зэрэг элсэн чихэр), much meat, How much…?\nАль алинд: some (батлах, санал болгох), any (асуулт, үгүйсгэл), a lot of (их, олон).\n\nWould you like some tea? (Цай уух уу?) Is there any milk? (Сүү байна уу?) There aren't any biscuits left. (Боов дуусчихсан.) Just a little, please. (Жаахан л өгөөч.)",
        ),
      ),
      note(bi("In offers, use “some” even in a question: “Would you like some more buuz?”", "Санал болгохдоо асуулт байсан ч “some” хэрэглэнэ: “Would you like some more buuz?”")),
    ],
    vocabulary: [
      w("dumplings", "дамплингз", "dumplings", "бууз, банш"),
      w("mutton", "матн", "mutton", "хонины мах"),
      w("biscuits", "бискитс", "biscuits", "жигнэмэг, боов"),
      w("sweets", "свийтс", "sweets (candy)", "чихэр"),
      w("dairy food", "дэйри фүүд", "dairy food", "цагаан идээ"),
      w("cake", "кэйк", "cake", "бялуу"),
      w("a few", "э фью", "a few (+ plural)", "цөөн хэдэн"),
      w("a little", "э литл", "a little (+ uncountable)", "бага зэрэг"),
      w("traditional", "трэдишэнл", "traditional", "уламжлалт"),
    ],
    examples: [
      ex("At Tsagaan Sar we eat a lot of buuz.", "эт цагаан сар уи ийт э лот оф бууз", "Цагаан сараар бид их бууз иддэг."),
      ex("Would you like some more tea?", "вүд ю лайк сам мор тий?", "Дахиад цай уух уу?"),
      ex("Just a little milk, please.", "жаст э литл милк, плийз", "Жаахан л сүү хийгээрэй."),
      ex("There are only a few biscuits left.", "зэр ар оунли э фью бискитс лэфт", "Цөөн хэдэн боов л үлдсэн."),
    ],
    quiz: quiz([
      q("q1", bi("Can I have a ___ sugar?", "Can I have a ___ sugar?"), [bi("few", "few"), bi("many", "many"), bi("little", "little")], 2),
      q("q2", bi("We've only got a ___ sweets.", "We've only got a ___ sweets."), [bi("few", "few"), bi("little", "little"), bi("much", "much")], 0),
      q("q3", bi("Is there ___ airag in the fridge?", "Is there ___ airag in the fridge?"), [bi("a", "a"), bi("any", "any"), bi("many", "many")], 1),
      q("q4", bi("Fermented mare's milk is…", "Исгэсэн гүүний сүү бол…"), [bi("ul boov", "ул боов"), bi("buuz", "бууз"), bi("khuushuur", "хуушуур"), bi("airag", "айраг")], 3),
    ]),
  },
);

const party = lesson(
  "conversation-at-a-party",
  bi("Conversation: at a party", "Яриа: үдэшлэгт"),
  bi("Small talk with someone new, and saying thank you and goodbye.", "Шинэ хүнтэй энгийн яриа өрнүүлэх, талархаж, салах ёс гүйцэтгэх."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Lisa: Hi! I don't think we've met. I'm Lisa, Saraa's colleague.\nDorj: Nice to meet you, Lisa. I'm Dorj, Saraa's brother.\nLisa: Oh, really? This is a great party. Did you make all this food?\nDorj: No, our mother did. Have you tried the khuushuur?\nLisa: Not yet. Is it spicy?\nDorj: No, it isn't. It's meat in fried pastry. Try one!\nLisa: Mmm, it's delicious! So, what do you do, Dorj?\nDorj: I'm a student. I'm studying engineering. And you?\nLisa: I work with Saraa at the bank. Have you ever been to England? Saraa says you want to study there.\nDorj: No, I haven't, but I'm going to apply to a university in London next year.\nLisa: Good luck! I'm from London. I can tell you about it.\n…\nLisa: Saraa, thank you for inviting me. I had a lovely time.\nSaraa: Thank you for coming, Lisa! Get home safely.",
          "Lisa: Hi! I don't think we've met. I'm Lisa, Saraa's colleague. (Сайн уу! Бид танилцаагүй бололтой. Би Лиза, Сараагийн хамт ажиллагч.)\nDorj: Nice to meet you, Lisa. I'm Dorj, Saraa's brother. (Танилцсандаа таатай байна. Би Дорж, Сараагийн дүү.)\nLisa: Oh, really? This is a great party. Did you make all this food? (Тийм үү? Гоё үдэшлэг байна. Энэ бүх хоолыг чи хийсэн үү?)\nDorj: No, our mother did. Have you tried the khuushuur? (Үгүй, ээж маань хийсэн. Хуушуураас амссан уу?)\nLisa: Not yet. Is it spicy? (Хараахан амсаагүй. Халуун ногоотой юу?)\nDorj: No, it isn't. It's meat in fried pastry. Try one! (Үгүй. Гурилан бүрхүүлтэй шарсан мах. Нэгийг амсаад үз!)\nLisa: Mmm, it's delicious! So, what do you do, Dorj? (Ммм, их амттай! Дорж, чи юу хийдэг вэ?)\nDorj: I'm a student. I'm studying engineering. And you? (Оюутан. Инженерийн чиглэлээр сурч байна. Чи?)\nLisa: I work with Saraa at the bank. Have you ever been to England? Saraa says you want to study there. (Би Сараатай банкинд хамт ажилладаг. Англид очиж байсан уу? Сараа чамайг тэнд сурахыг хүсдэг гэсэн.)\nDorj: No, I haven't, but I'm going to apply to a university in London next year. (Үгүй, гэхдээ ирэх жил Лондонгийн нэг их сургуульд материалаа өгнө.)\nLisa: Good luck! I'm from London. I can tell you about it. (Амжилт хүсье! Би Лондонгийнх. Чамд ярьж өгч болно.)\n…\nLisa: Saraa, thank you for inviting me. I had a lovely time. (Сараа, урьсанд баярлалаа. Их сайхан өнгөрүүллээ.)\nSaraa: Thank you for coming, Lisa! Get home safely. (Ирсэнд баярлалаа, Лиза! Гэртээ сайн хүрээрэй.)",
        ),
      ),
      note(
        bi(
          "“brother” can be older or younger (ах or дүү). If needed, say “my older brother” or “my younger brother”.",
          "“brother” нь ах ч, дүү ч байж болно. Шаардлагатай бол “my older brother” (ах), “my younger brother” (дүү) гэнэ.",
        ),
      ),
    ],
    vocabulary: [
      w("I don't think we've met.", "ай доунт синк уив мэт", "I don't think we've met.", "Бид танилцаагүй бололтой."),
      w("Nice to meet you.", "найс ту мийт ю", "Nice to meet you.", "Танилцсандаа таатай байна."),
      w("try", "трай", "to try (taste)", "амсах, оролдох"),
      w("spicy", "спайси", "spicy", "халуун ногоотой"),
      w("apply", "эплай", "to apply", "өргөдөл гаргах"),
      w("I had a lovely time.", "ай хэд э лавли тайм", "I had a lovely time.", "Их сайхан өнгөрүүллээ."),
      w("Get home safely.", "гэт хоум сэйфли", "Get home safely.", "Гэртээ сайн хүрээрэй."),
      w("small talk", "смоол тоок", "small talk", "энгийн яриа"),
    ],
    examples: [
      ex("Nice to meet you. I'm Saraa's brother.", "найс ту мийт ю. айм сараагийн бразэр", "Танилцсандаа таатай байна. Би Сараагийн дүү."),
      ex("Have you tried the khuushuur?", "хэв ю трайд зэ хуушуур?", "Хуушуураас амссан уу?"),
      ex("I'm going to apply to a university in London.", "айм гоуинг ту эплай ту э юнивөрсити ин ландэн", "Би Лондонгийн их сургуульд материалаа өгнө."),
      ex("Thank you for inviting me. I had a lovely time.", "сэнк ю фор инвайтинг ми. ай хэд э лавли тайм", "Урьсанд баярлалаа. Их сайхан өнгөрүүллээ."),
    ],
    quiz: quiz([
      q("q1", bi("Who is Dorj?", "Дорж хэн бэ?"), [bi("Lisa's colleague", "Лизагийн хамт ажиллагч"), bi("Saraa's brother", "Сараагийн дүү"), bi("A waiter", "Зөөгч")], 1),
      q("q2", bi("Who made the food?", "Хоолыг хэн хийсэн бэ?"), [bi("Dorj and Saraa's mother", "Дорж, Сараа хоёрын ээж"), bi("Lisa", "Лиза"), bi("Dorj", "Дорж")], 0),
      q("q3", bi("What is Dorj going to do next year?", "Дорж ирэх жил юу хийх гэж байна вэ?"), [bi("Visit Lisa's family", "Лизагийн гэр бүлд зочлох"), bi("Start work at a bank", "Банкинд ажиллаж эхлэх"), bi("Apply to a university in London", "Лондонгийн их сургуульд материал өгөх")], 2),
      q("q4", bi("What does Lisa say when she leaves?", "Лиза явахдаа юу гэж хэлсэн бэ?"), [bi("Good luck!", "Good luck!"), bi("Congratulations!", "Congratulations!"), bi("Nice to meet you.", "Nice to meet you."), bi("Thank you for inviting me.", "Thank you for inviting me.")], 3),
    ]),
  },
);

/* ───────────────────────── Module 10: Review and A2 assessment ───────────────────────── */

const reviewGrammar = lesson(
  "review-grammar",
  bi("Review: grammar", "Давтлага: дүрэм"),
  bi("All the main grammar of A2 in one place.", "A2-ын гол дүрмүүд нэг дор."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Talking about time", "Цагийн тухай"),
        bi(
          "Past simple (finished time): I went to Terelj last week. Did you go? I didn't go.\nPresent perfect (experience, recent result, no finished time): I've been to Korea. Have you finished yet? I've already eaten.\nPresent simple (routines) + frequency: I usually get up at 7. She is never late.\nFuture: going to (plan) — I'm going to study medicine. will (decision now, promise, prediction) — I'll help you. Present continuous (arrangement) — I'm meeting Bat at 6.",
          "Past simple (дууссан цаг): I went to Terelj last week. Did you go? I didn't go.\nPresent perfect (туршлага, саяхны үр дүн, дууссан цаггүй): I've been to Korea. Have you finished yet? I've already eaten.\nPresent simple (дэглэм) + давтамж: I usually get up at 7. She is never late.\nИрээдүй: going to (төлөвлөгөө) — I'm going to study medicine. will (яг одоо шийдсэн, амлалт, таамаг) — I'll help you. Present continuous (тохирсон уулзалт) — I'm meeting Bat at 6.",
        ),
      ),
      text(
        bi("Modals, comparing and quantities", "Модаль үйл үг, харьцуулалт, тоо хэмжээ"),
        bi(
          "can / could (ability, requests), may (formal permission), should (advice), must / have to (necessary), mustn't (not allowed), don't have to (not necessary), would like (polite want).\nComparing: cheaper than, more expensive than, the best, the most beautiful; too big, not big enough.\nQuantities: How much + uncountable, How many + plural; some (positive, offers), any (questions, negatives); a few + plural, a little + uncountable.\nPronouns: me, you, him, her, it, us, them. Directions: Turn left. Go straight on. Don't cross here.",
          "can / could (чадвар, хүсэлт), may (албан ёсны зөвшөөрөл), should (зөвлөгөө), must / have to (заавал), mustn't (хориотой), don't have to (шаардлагагүй), would like (эелдэг хүсэл).\nХарьцуулалт: cheaper than, more expensive than, the best, the most beautiful; too big, not big enough.\nТоо хэмжээ: How much + тоолж болохгүй, How many + олон тоо; some (батлах, санал), any (асуулт, үгүйсгэл); a few + олон тоо, a little + тоолж болохгүй.\nТөлөөний үг: me, you, him, her, it, us, them. Зам заах: Turn left. Go straight on. Don't cross here.",
        ),
      ),
    ],
    vocabulary: [
      w("past simple", "паст симпл", "past simple", "өнгөрсөн энгийн цаг"),
      w("present perfect", "прэзэнт пөрфикт", "present perfect", "одоо төгссөн цаг"),
      w("future", "фьючэр", "future", "ирээдүй цаг"),
      w("advice", "эдвайс", "advice", "зөвлөгөө"),
      w("rule", "рүүл", "rule", "дүрэм"),
      w("mistake", "мистэйк", "mistake", "алдаа"),
    ],
    examples: [
      ex("I've never been to Japan, but I went to Korea last year.", "айв нэвэр бийн ту жэпэн, бат ай вэнт ту кориа ласт йиэр", "Би Японд очиж байгаагүй, гэхдээ өнгөрсөн жил Солонгост очсон."),
      ex("It's going to rain. You should take an umbrella.", "итс гоуинг ту рэйн. ю шүд тэйк эн амбрэла", "Бороо орох нь. Шүхэр авч явбал зүгээр."),
      ex("This flat is bigger, but it's too expensive.", "зис флэт из бигэр, бат итс түү икспэнсив", "Энэ байр том, гэхдээ хэтэрхий үнэтэй."),
      ex("You don't have to pay now. You can pay tomorrow.", "ю доунт хэв ту пэй нау. ю кэн пэй тумороу", "Одоо төлөх шаардлагагүй. Маргааш төлж болно."),
    ],
    quiz: quiz([
      q("q1", bi("I ___ my homework yet.", "I ___ my homework yet."), [bi("didn't finish", "didn't finish"), bi("haven't finished", "haven't finished"), bi("don't finish", "don't finish")], 1),
      q("q2", bi("Look at the sky! It ___ snow.", "Look at the sky! It ___ snow."), [bi("is going to", "is going to"), bi("goes to", "goes to"), bi("will to", "will to")], 0),
      q("q3", bi("This is ___ restaurant in the city.", "This is ___ restaurant in the city."), [bi("the better", "the better"), bi("best", "best"), bi("the best", "the best")], 2),
      q("q4", bi("You ___ park here. It's not allowed.", "You ___ park here. It's not allowed."), [bi("don't have to", "don't have to"), bi("shouldn't to", "shouldn't to"), bi("can", "can"), bi("mustn't", "mustn't")], 3),
    ]),
  },
);

const reviewVocab = lesson(
  "review-vocabulary",
  bi("Review: vocabulary", "Давтлага: үгсийн сан"),
  bi("The key words of the level, topic by topic.", "Түвшний гол үгс, сэдэв сэдвээр."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Word families by topic", "Сэдвээр бүлэглэсэн үгс"),
        bi(
          "Shopping: size, try on, changing room, cash, change, receipt, discount, refund.\nHealth: headache, a cold, a cough, a temperature, tablet, prescription, appointment, ambulance.\nTravel: ticket, single, return, platform, leave, arrive, turn left, opposite, reservation, check out.\nHome: flat, kitchen, wardrobe, rent, bills, deposit, do the washing-up, make the bed.\nWork and study: colleague, meeting, report, deadline, subject, take an exam, pass, fail.\nFree time: hobby, enjoy, match, win, lose, boring, interesting, once a week.\nCelebrations: celebrate, invitation, Congratulations!, Good luck!, guest, host.",
          "Дэлгүүр: size, try on, changing room, cash, change, receipt, discount, refund.\nЭрүүл мэнд: headache, a cold, a cough, a temperature, tablet, prescription, appointment, ambulance.\nАялал: ticket, single, return, platform, leave, arrive, turn left, opposite, reservation, check out.\nГэр: flat, kitchen, wardrobe, rent, bills, deposit, do the washing-up, make the bed.\nАжил, сургууль: colleague, meeting, report, deadline, subject, take an exam, pass, fail.\nЧөлөөт цаг: hobby, enjoy, match, win, lose, boring, interesting, once a week.\nБаяр ёслол: celebrate, invitation, Congratulations!, Good luck!, guest, host.",
        ),
      ),
      note(bi("Tip: say each word aloud in a short sentence about your own life. That is the fastest way to remember it.", "Зөвлөгөө: үг бүрийг өөрийн амьдралын тухай богино өгүүлбэрт оруулан чангаар хэлээрэй. Энэ бол цээжлэх хамгийн хурдан арга.")),
    ],
    vocabulary: [
      w("receipt", "рисийт", "receipt", "баримт"),
      w("prescription", "прискрипшн", "prescription", "эмийн жор"),
      w("platform", "плэтформ", "platform", "тавцан"),
      w("deposit", "дипозит", "deposit", "барьцаа мөнгө"),
      w("colleague", "колийг", "colleague", "хамт ажиллагч"),
      w("deadline", "дэдлайн", "deadline", "эцсийн хугацаа"),
      w("invitation", "инвитэйшн", "invitation", "урилга"),
      w("opposite", "опэзит", "opposite", "эсрэг талд"),
    ],
    examples: [
      ex("Can I have a receipt, please?", "кэн ай хэв э рисийт, плийз?", "Баримт өгөөч."),
      ex("The train to Darkhan leaves from platform 1.", "зэ трэйн ту дархан лийвз фром плэтформ уан", "Дархан явах галт тэрэг 1-р тавцангаас хөдөлнө."),
      ex("The deadline for the report is Friday.", "зэ дэдлайн фор зэ рипорт из фрайдэй", "Тайлангийн эцсийн хугацаа Баасан гараг."),
      ex("Thank you for the invitation!", "сэнк ю фор зи инвитэйшн!", "Урьсанд баярлалаа!"),
    ],
    quiz: quiz([
      q("q1", bi("Which word does NOT belong to health?", "Аль үг эрүүл мэндийн сэдэвт хамаарахгүй вэ?"), [bi("cough", "cough"), bi("tablet", "tablet"), bi("platform", "platform")], 2),
      q("q2", bi("The paper you get after you pay is a…", "Төлбөр төлсний дараа авдаг цаас бол…"), [bi("receipt", "receipt"), bi("refund", "refund"), bi("deposit", "deposit")], 0),
      q("q3", bi("A person you work with is a…", "Хамт ажилладаг хүн бол…"), [bi("guest", "guest"), bi("colleague", "colleague"), bi("landlord", "landlord")], 1),
      q("q4", bi("The opposite of “win” is…", "“Win”-ийн эсрэг үг…"), [bi("pass", "pass"), bi("fail", "fail"), bi("leave", "leave"), bi("lose", "lose")], 3),
    ]),
  },
);

const listening = lesson(
  "listening-practice",
  bi("Listening practice", "Сонсгол"),
  bi("Three short dialogues. Press Play all, listen first, then read and answer.", "Гурван богино яриа. Play all дарж эхлээд сонсоод, дараа нь уншиж хариулаарай."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("How to practise", "Хэрхэн дасгал хийх вэ"),
        bi(
          "The sentences below are three short dialogues. First listen to them with Play all (switch on Slow if you need it) without reading. Then answer the questions. Finally, read the texts here and check.",
          "Доорх өгүүлбэрүүд нь гурван богино яриа. Эхлээд Play all товчоор уншихгүйгээр сонсоорой (хэрэгтэй бол Slow-г асаа). Дараа нь асуултад хариулаад, эцэст нь энд байгаа бичвэрийг уншиж шалгаарай.",
        ),
      ),
      text(
        bi("The dialogues", "Яриануудын бичвэр"),
        bi(
          "1) At the station\nA: A return ticket to Erdenet, please.\nB: That's 46,000 tugriks. The train leaves at 7:40 tonight from platform 3.\n\n2) At the pharmacy\nA: Have you got anything for a sore throat?\nB: Yes. Take one of these three times a day, after meals.\n\n3) On the phone\nA: Are you free on Saturday? I'm having a barbecue.\nB: I'd love to come, but I'm working until four. Can I come at five?\nA: Of course. See you then!",
          "1) Буудал дээр\nA: Эрдэнэт рүү очих буцах тасалбар өгөөч.\nB: 46,000 төгрөг. Галт тэрэг өнөө орой 7:40-д 3-р тавцангаас хөдөлнө.\n\n2) Эмийн санд\nA: Хоолой өвдөхөд ямар нэг эм байна уу?\nB: Байна. Үүнээс хоолны дараа өдөрт гурван удаа нэгийг уугаарай.\n\n3) Утсаар\nA: Бямба гарагт завтай юу? Би шорлог хийнэ.\nB: Очмоор байна, гэхдээ дөрвөн цаг хүртэл ажилтай. Таван цагт очиж болох уу?\nA: Мэдээж. Тэгэхэд уулзъя!",
        ),
      ),
    ],
    vocabulary: [
      w("return ticket", "ритөрн тикит", "return ticket", "очих буцах тасалбар"),
      w("tonight", "тунайт", "tonight", "өнөө орой"),
      w("sore throat", "сор сроут", "sore throat", "хоолой өвдөх"),
      w("barbecue", "барбикью", "barbecue", "шорлог, гадаа шарсан мах"),
      w("until", "антил", "until", "хүртэл"),
      w("See you then!", "сий ю зэн", "See you then!", "Тэгэхэд уулзъя!"),
    ],
    examples: [
      ex("A return ticket to Erdenet, please.", "э ритөрн тикит ту эрдэнэт, плийз", "Эрдэнэт рүү очих буцах тасалбар өгөөч."),
      ex("The train leaves at seven forty tonight from platform three.", "зэ трэйн лийвз эт сэвэн форти тунайт фром плэтформ сриий", "Галт тэрэг өнөө орой 7:40-д 3-р тавцангаас хөдөлнө."),
      ex("Have you got anything for a sore throat?", "хэв ю гот энисинг фор э сор сроут?", "Хоолой өвдөхөд ямар нэг эм байна уу?"),
      ex("Take one of these three times a day, after meals.", "тэйк уан оф зийз сриий таймз э дэй, афтэр мийлз", "Үүнээс хоолны дараа өдөрт гурван удаа нэгийг уугаарай."),
      ex("I'd love to come, but I'm working until four.", "айд лав ту кам, бат айм вөркинг антил фор", "Очмоор байна, гэхдээ дөрвөн цаг хүртэл ажилтай."),
    ],
    quiz: quiz([
      q("q1", bi("Dialogue 1: What time does the train leave?", "1-р яриа: Галт тэрэг хэдэн цагт хөдлөх вэ?"), [bi("7:40 in the morning", "Өглөөний 7:40"), bi("3:40", "3:40"), bi("7:40 in the evening", "Оройн 7:40")], 2),
      q("q2", bi("Dialogue 1: What kind of ticket?", "1-р яриа: Ямар тасалбар вэ?"), [bi("Return", "Очих буцах"), bi("Single", "Нэг талын"), bi("Two singles", "Хоёр нэг талын")], 0),
      q("q3", bi("Dialogue 2: How often should A take the medicine?", "2-р яриа: А эмээ хэр олон удаа уух вэ?"), [bi("Once a day", "Өдөрт нэг удаа"), bi("Three times a day", "Өдөрт гурван удаа"), bi("Before meals", "Хоолны өмнө")], 1),
      q("q4", bi("Dialogue 3: When will B arrive?", "3-р яриа: B хэдэн цагт ирэх вэ?"), [bi("At four", "Дөрвөн цагт"), bi("He won't come", "Ирэхгүй"), bi("On Sunday", "Ням гарагт"), bi("At five", "Таван цагт")], 3),
    ]),
  },
);

const reading = lesson(
  "reading-practice",
  bi("Reading practice", "Уншлага"),
  bi("Read an email from a friend and answer the questions.", "Найзын имэйлийг уншаад асуултад хариулах."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("An email from Anu", "Анугийн имэйл"),
        bi(
          "Hi Kate,\n\nHow are you? Sorry I haven't written for so long. I've been very busy! Two months ago I moved to Darkhan for a new job. I work as an English teacher at a secondary school. The students are great, but I have to get up at six every morning.\n\nMy new flat is smaller than my old flat in Ulaanbaatar, but it's cheaper and it's very close to the school, so I go to work on foot. There's a big park opposite my building, and I often go running there after work.\n\nDarkhan is quieter than Ulaanbaatar, and there aren't many traffic jams. I've already made some new friends. Last weekend we went to the countryside and had a picnic by the river.\n\nAre you still coming to Mongolia in July? You should come to Darkhan! I'll show you the city, and then we can go to Naadam together.\n\nWrite soon!\nAnu",
          "Сайн уу, Кейт,\n\nСайн байна уу? Удаан бичээгүйд уучлаарай. Их завгүй байлаа! Хоёр сарын өмнө шинэ ажилд ороод Дархан руу нүүсэн. Ерөнхий боловсролын сургуульд англи хэлний багшаар ажиллаж байна. Сурагчид гайхалтай, гэхдээ өглөө бүр зургаан цагт босох хэрэгтэй.\n\nШинэ байр маань Улаанбаатар дахь хуучин байрнаас жижиг, гэхдээ хямд, сургуульд маш ойрхон тул ажилдаа алхаж явдаг. Манай байрны эсрэг талд том цэцэрлэгт хүрээлэн бий, би ажлын дараа тэнд байнга гүйдэг.\n\nДархан Улаанбаатараас нам гүм, түгжрэл бараг байхгүй. Би аль хэдийн шинэ найзуудтай боллоо. Өнгөрсөн амралтаар бид хөдөө гарч, голын эрэг дээр зугаалсан.\n\nЧи 7-р сард Монголд ирэх хэвээрээ юу? Дарханд ирээрэй! Би чамд хотоо үзүүлье, тэгээд хамтдаа Наадамд явж болно.\n\nУдахгүй бичээрэй!\nАну",
        ),
      ),
    ],
    vocabulary: [
      w("move", "мүүв", "to move (house)", "нүүх"),
      w("secondary school", "сэкэндэри скүл", "secondary school", "ерөнхий боловсролын сургууль"),
      w("close to", "клоус ту", "close to", "ойрхон"),
      w("quiet", "квайэт", "quiet", "нам гүм"),
      w("countryside", "кантрисайд", "countryside", "хөдөө"),
      w("picnic", "пикник", "picnic", "зугаалга"),
      w("still", "стил", "still", "одоо ч, хэвээрээ"),
      w("show", "шоу", "to show", "үзүүлэх"),
    ],
    examples: [
      ex("Two months ago I moved to Darkhan.", "тү мансс эгоу ай мүүвд ту дархан", "Хоёр сарын өмнө би Дархан руу нүүсэн."),
      ex("My new flat is smaller, but it's cheaper.", "май нью флэт из смоолэр, бат итс чийпэр", "Шинэ байр маань жижиг, гэхдээ хямд."),
      ex("There's a big park opposite my building.", "зэрз э биг парк опэзит май билдинг", "Манай байрны эсрэг талд том цэцэрлэгт хүрээлэн бий."),
      ex("I've already made some new friends.", "айв оолрэди мэйд сам нью фрэндз", "Би аль хэдийн шинэ найзуудтай боллоо."),
    ],
    quiz: quiz([
      q("q1", bi("What is Anu's job?", "Ану ямар ажил хийдэг вэ?"), [bi("A doctor", "Эмч"), bi("An English teacher", "Англи хэлний багш"), bi("A student", "Оюутан")], 1),
      q("q2", bi("How does Anu go to work?", "Ану ажилдаа юугаар явдаг вэ?"), [bi("On foot", "Алхаж"), bi("By bus", "Автобусаар"), bi("By car", "Машинаар")], 0),
      q("q3", bi("Which is TRUE about her new flat?", "Шинэ байрных нь тухай аль нь ҮНЭН бэ?"), [bi("It's bigger than the old one.", "Хуучнаасаа том."), bi("It's more expensive.", "Илүү үнэтэй."), bi("It's smaller but cheaper.", "Жижиг ч хямд.")], 2),
      q("q4", bi("What does Anu want to do with Kate in July?", "Ану 7-р сард Кейттэй юу хийхийг хүсэж байна вэ?"), [bi("Go running", "Гүйх"), bi("Have a picnic by the river", "Голын эрэг дээр зугаалах"), bi("Move to Darkhan", "Дархан руу нүүх"), bi("Go to Naadam", "Наадамд явах")], 3),
    ]),
  },
);

const assessment = lesson(
  "a2-assessment",
  bi("A2 assessment", "A2 шалгалт"),
  bi("The final test of the level: ten questions on grammar, vocabulary and everyday English.", "Түвшний төгсгөлийн шалгалт: дүрэм, үгсийн сан, өдөр тутмын англи хэлний арван асуулт."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Before you start", "Эхлэхийн өмнө"),
        bi(
          "This test checks the whole A2 course: the past, the future, modal verbs, comparing, quantities, the present perfect, prepositions and everyday phrases. There are ten questions. You need 7 correct answers (70%) to pass. Take your time, and read each sentence to the end before you choose.",
          "Энэ шалгалт A2 хичээлийг бүхэлд нь шалгана: өнгөрсөн цаг, ирээдүй, модаль үйл үг, харьцуулалт, тоо хэмжээ, present perfect, угтвар үг, өдөр тутмын хэллэг. Арван асуулттай. Тэнцэхийн тулд 7 зөв хариулт (70%) хэрэгтэй. Яаралгүй, өгүүлбэр бүрийг эцэс хүртэл нь уншаад сонгоорой.",
        ),
      ),
      note(bi("If you don't pass, review the modules and try again. Mistakes show you what to practise next.", "Тэнцэхгүй бол бүлгүүдээ давтаад дахин оролдоорой. Алдаа тань дараа нь юуг давтахыг харуулна.")),
    ],
    quiz: quiz(
      [
        q("q1", bi("We ___ to Khuvsgul last summer.", "We ___ to Khuvsgul last summer."), [bi("have gone", "have gone"), bi("went", "went"), bi("go", "go")], 1),
        q("q2", bi("I've bought the tickets. We ___ fly to Tokyo on Monday.", "I've bought the tickets. We ___ fly to Tokyo on Monday."), [bi("are going to", "are going to"), bi("will to", "will to"), bi("going", "going")], 0),
        q("q3", bi("Have you ever ___ airag?", "Have you ever ___ airag?"), [bi("drink", "drink"), bi("drank", "drank"), bi("drunk", "drunk")], 2),
        q("q4", bi("My brother is ___ than me.", "My brother is ___ than me."), [bi("more old", "more old"), bi("older", "older"), bi("oldest", "oldest"), bi("the older", "the older")], 1),
        q("q5", bi("How ___ water do you drink every day?", "How ___ water do you drink every day?"), [bi("many", "many"), bi("lot", "lot"), bi("much", "much")], 2),
        q("q6", bi("You've got a temperature. You ___ go to the doctor.", "You've got a temperature. You ___ go to the doctor."), [bi("should", "should"), bi("mustn't", "mustn't"), bi("don't have to", "don't have to")], 0),
        q("q7", bi("The museum is ___ the bank and the hotel.", "The museum is ___ the bank and the hotel."), [bi("opposite of", "opposite of"), bi("next", "next"), bi("on", "on"), bi("between", "between")], 3),
        q("q8", bi("This coat isn't ___ for the Mongolian winter.", "This coat isn't ___ for the Mongolian winter."), [bi("enough warm", "enough warm"), bi("warm enough", "warm enough"), bi("too warm enough", "too warm enough")], 1),
        q("q9", bi("I saw Saraa yesterday and gave ___ the present.", "I saw Saraa yesterday and gave ___ the present."), [bi("her", "her"), bi("she", "she"), bi("hers", "hers")], 0),
        q(
          "q10",
          bi("Your friend invites you to a party, but you are busy. The best answer is…", "Найз чинь үдэшлэгт урьсан ч та завгүй. Хамгийн тохирох хариулт…"),
          [bi("No, I don't want.", "No, I don't want."), bi("I can't to come.", "I can't to come."), bi("I'd love to, but I'm working that day.", "I'd love to, but I'm working that day."), bi("I'm not come.", "I'm not come.")],
          2,
        ),
      ],
      70,
    ),
  },
);

export const englishA2Part3: Module[] = [
  mod(6, "home-and-daily-life", bi("Home and daily life", "Гэр орон, өдөр тутам"), bi("Rooms and furniture, there is / are, housework, routines and renting a flat.", "Өрөө, тавилга, there is / are, гэрийн ажил, өдөр тутмын дэглэм, байр түрээслэх."), [
    myHome,
    housework,
    dailyRoutine,
    renting,
    visitingFriends,
  ]),
  mod(7, "work-and-study", bi("Work and study", "Ажил ба сургууль"), bi("Jobs, the workplace, studying, and the present perfect with already, yet, ever and never.", "Мэргэжил, ажлын байр, суралцах, мөн already, yet, ever, never-тэй present perfect."), [
    jobs,
    atWork,
    studying,
    haveYouEver,
    interview,
  ]),
  mod(8, "free-time", bi("Free time and hobbies", "Чөлөөт цаг, хобби"), bi("Hobbies, sport, films and music, adverbs of frequency and suggestions.", "Хобби, спорт, кино, хөгжим, давтамжийн дайвар үг, санал гаргах."), [
    hobbies,
    sport,
    filmsMusic,
    howOften,
    freeEvening,
  ]),
  mod(9, "celebrations-and-traditions", bi("Celebrations and traditions", "Баяр ёслол, уламжлал"), bi("Holidays and dates, birthdays and wishes, invitations and festive food.", "Баяр, огноо, төрсөн өдөр, ерөөл, урилга, баярын хоол."), [
    holidays,
    birthdays,
    invitations,
    festiveFood,
    party,
  ]),
  mod(10, "a2-review-and-assessment", bi("Review and A2 assessment", "Давтлага ба A2 шалгалт"), bi("Review the level, practise listening and reading, and take the A2 assessment.", "Түвшнээ давтаж, сонсгол, уншлагын дасгал хийж, A2 шалгалт өгөх."), [
    reviewGrammar,
    reviewVocab,
    listening,
    reading,
    assessment,
  ]),
];
