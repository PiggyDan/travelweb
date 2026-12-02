import type { Course, Lesson, Module } from "../types";
import { bi, ex, image, lesson, note, q, quiz, text, w } from "./build";

/*
 * Russian Culture and Customs (paid) and Russian History: An Introduction (free).
 * DRAFT CONTENT for Mongolian speakers. Stress is marked in the reading column.
 */

// ---------- Culture ----------

const russiaGlance: Lesson = lesson(
  "russia-at-a-glance",
  bi("Russia at a glance", "Орос товчхон"),
  bi("The world's largest country and our northern neighbour.", "Дэлхийн хамгийн том орон, бидний хойд хөрш."),
  {
    minutes: 10,
    free: true,
    blocks: [
      image("/images/russian/st-basil.jpg", bi("St Basil's Cathedral on Red Square", "Улаан талбай дахь Василий Блаженный сүм"), bi("St Basil's Cathedral, Moscow, in an early colour print (about 1900). Public domain.", "Москвагийн Василий Блаженный сүм, эртний өнгөт хэвлэл (1900 он орчим). Нийтийн өмч.")),
      text(
        null,
        bi(
          "Russia is the largest country on earth, stretching across 11 time zones from Europe to the Pacific, with about 146 million people. Most live in the European west, in cities like Moscow (Москва) and St Petersburg (Санкт-Петербург); Siberia, next to Mongolia, is vast and thinly populated.\n\nRussia is home to many peoples, including our close relatives the Buryats in Buryatia and the Kalmyks on the Caspian, both Mongolic peoples. Irkutsk and Ulan-Ude are just a train ride from Ulaanbaatar.",
          "Орос бол Европоос Номхон далай хүртэл 11 цагийн бүсийг хамарсан, 146 орчим сая хүн амтай дэлхийн хамгийн том орон. Хүн амын ихэнх нь Европын баруун хэсэгт, Москва (Москва), Санкт-Петербург (Санкт-Петербург) зэрэг хотод амьдардаг; Монголтой хил залгаа Сибирь уудам бөгөөд хүн ам сийрэг.\n\nОрост олон ард түмэн амьдардаг бөгөөд тэдний дунд манай ойрын төрөл болох Буриадад буриадууд, Каспийн хөвөөнд халимагууд гэсэн монгол угсааны хоёр ард түмэн бий. Эрхүү, Улаан-Үдэ Улаанбаатараас галт тэргээр ойрхон.",
        ),
      ),
    ],
    vocabulary: [w("Москва", "Москва́", "Moscow", "Москва"), w("Сибирь", "Сиби́рь", "Siberia", "Сибирь"), w("Бурятия", "Буря́тия", "Buryatia", "Буриад")],
    quiz: quiz([
      q("rg1", bi("How many time zones does Russia cross?", "Орос хэдэн цагийн бүсийг хамардаг вэ?"), [bi("11", "11"), bi("3", "3"), bi("24", "24")], 0),
      q("rg2", bi("Which Mongolic people live in Russia?", "Орост ямар монгол угсааны ард түмэн амьдардаг вэ?"), [bi("Buryats and Kalmyks", "Буриад, халимаг"), bi("Uyghurs", "Уйгур"), bi("Koreans only", "Зөвхөн солонгос")], 0),
    ]),
  },
);

const mannersRu: Lesson = lesson(
  "russian-manners",
  bi("Manners and home life", "Ёс зүй ба гэрийн амьдрал"),
  bi("Serious faces, warm homes, flowers and shoes.", "Ноцтой царай, дулаахан гэр, цэцэг, гутал."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Russians often don't smile at strangers: a smile is kept for people you know, so a serious face isn't unfriendly. Once you're invited home, hospitality is warm and generous, very like a Mongolian welcome.\n\nAt home: take your shoes off at the door (you'll be offered slippers), bring something for the table (a cake, sweets, wine) and flowers for the hostess, always an odd number: even numbers are for funerals. Don't shake hands across a doorway; step inside first.\n\nOn transport, give your seat to older people and women with children. Use вы and name + patronymic with older people and at work.",
          "Оросууд танихгүй хүнд ихэвчлэн инээмсэглэдэггүй: инээмсэглэлийг танил хүндээ хадгалдаг тул ноцтой царай нь найрсаг бус гэсэн үг биш. Гэртээ урьсан бол зочломтгой байдал нь монгол зочломтгой ёс шиг дулаахан, өгөөмөр.\n\nГэрт: хаалган дээр гутлаа тайлна (тапочка өгнө), ширээнд ямар нэг юм (бялуу, чихэр, дарс), гэрийн эзэгтэйд цэцэг авчирна, заавал сондгой тоотой: тэгш тоо оршуулгад зориулагддаг. Босгоор дамжиж гар барихгүй; эхлээд дотогш орно.\n\nНийтийн тээвэрт ахмад настан, хүүхэдтэй эмэгтэйчүүдэд суудлаа тавьж өгнө. Ахмад хүн болон ажил дээр вы, нэр + эцгийн нэр хэрэглэнэ.",
        ),
      ),
      note(bi("Mongolians have the same rule about not greeting across the threshold (босго), so this one will feel natural.", "Монголчууд ч босгоор дамжиж мэндэлдэггүй тул энэ дүрэм танд танил санагдана.")),
    ],
    vocabulary: [w("в гостях", "в гостя́х", "visiting (as a guest)", "зочилж"), w("цветы", "цветы́", "flowers", "цэцэг"), w("тапочки", "та́почки", "slippers", "тапочка, гэрийн шаахай"), w("проходите", "проходи́те", "come in", "ороорой")],
    examples: [ex("Проходите, пожалуйста!", "Проходи́те, пожа́луйста!", "Ороорой!")],
    quiz: quiz([
      q("mr1", bi("How many flowers should you bring?", "Хэдэн цэцэг авчрах вэ?"), [bi("an odd number", "сондгой тоо"), bi("an even number", "тэгш тоо"), bi("exactly four", "яг дөрөв")], 0),
      q("mr2", bi("A Russian stranger doesn't smile at you. This means…", "Танихгүй орос хүн танд инээмсэглэхгүй байна. Энэ нь…"), [bi("nothing bad: smiles are for people you know", "муу зүйл биш: инээмсэглэлийг танил хүндээ хадгалдаг"), bi("they are angry", "уурласан"), bi("they want money", "мөнгө хүсч байна")], 0),
    ]),
  },
);

const holidaysRu: Lesson = lesson(
  "russian-holidays",
  bi("Holidays", "Баяр ёслол"),
  bi("New Year, Orthodox Christmas, Maslenitsa and Victory Day.", "Шинэ жил, Ортодокс Зул сар, Масленица, Ялалтын өдөр."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "New Year (Новый год) is the biggest holiday, much as it was in Mongolia in Soviet times: a decorated tree (ёлка), Grandfather Frost (Дед Мороз) and the Snow Maiden bring presents, families eat Olivier salad, and at midnight everyone toasts. The holidays continue to Orthodox Christmas on 7 January.\n\nMaslenitsa, at the end of winter, is a week of pancakes (блины) and farewell to the cold. 8 March, Women's Day, is a day for flowers, as in Mongolia. On 9 May, Victory Day, Russia remembers the end of the Second World War in Europe.",
          "Шинэ жил (Новый год) бол хамгийн том баяр, Зөвлөлтийн үед Монголд байсантай адил: чимэглэсэн гацуур (ёлка), Өвлийн өвгөн (Дед Мороз), Цасан охин бэлэг авчирч, гэр бүлүүд Оливье салат идэж, шөнө дундад бүгд хундага өргөдөг. Баяр 1-р сарын 7-ны Ортодокс Зул сар хүртэл үргэлжилнэ.\n\nӨвлийн төгсгөлд болдог Масленица бол хуушуур төст нимгэн бин (блины) иддэг, хүйтэнтэй салах долоо хоног. 3-р сарын 8-ны Эмэгтэйчүүдийн баяр Монголынх шиг цэцэг бэлэглэдэг өдөр. 5-р сарын 9-ний Ялалтын өдрөөр Орос Европ дахь Дэлхийн II дайны төгсгөлийг дурсдаг.",
        ),
      ),
    ],
    vocabulary: [w("Новый год", "Но́вый год", "New Year", "Шинэ жил"), w("ёлка", "ёлка", "New Year tree", "гацуур"), w("Дед Мороз", "Дед Моро́з", "Grandfather Frost", "Өвлийн өвгөн"), w("блины", "блины́", "pancakes", "бин"), w("С Новым годом!", "С Но́вым го́дом!", "Happy New Year!", "Шинэ оны мэнд!")],
    examples: [ex("С Новым годом!", "С Но́вым го́дом!", "Шинэ оны мэнд хүргэе!")],
    quiz: quiz([
      q("hr3", bi("Orthodox Christmas is on…", "Ортодокс Зул сар… -нд болдог"), [bi("7 January", "1-р сарын 7"), bi("25 December", "12-р сарын 25"), bi("9 May", "5-р сарын 9")], 0),
      q("hr4", bi("Maslenitsa is famous for…", "Масленица… -аараа алдартай"), [bi("pancakes", "бин"), bi("fireworks only", "зөвхөн салют"), bi("mooncakes", "сарны боов")], 0),
    ]),
  },
);

const foodRuCulture: Lesson = lesson(
  "russian-food-and-tea",
  bi("Food and tea", "Хоол ба цай"),
  bi("Borscht, pelmeni, the samovar and bread and salt.", "Борш, пельмень, самовар, талх давс."),
  {
    minutes: 11,
    blocks: [
      image("/images/russian/samovars.jpg", bi("Old Russian samovars", "Хуучин орос самоварууд"), bi("Samovars at the Samovar Museum in Kasimov. Photo: Wikimedia Commons, CC0.", "Касимов хотын Самоварын музей. Зураг: Wikimedia Commons, CC0.")),
      text(
        null,
        bi(
          "Classic Russian dishes: borscht (борщ, beetroot soup with sour cream), pelmeni (пельмени, small meat dumplings, close to our банш), blini, buckwheat (гречка) and pickles. Soup is a normal part of lunch.\n\nTea culture is strong: black tea, often with lemon, jam or sweets, traditionally from a samovar. Guests are welcomed with bread and salt (хлеб-соль), the way Mongolians offer milk tea. At a meal, toasts are made often: listen, raise your glass and say За здоровье! (to health!).",
          "Сонгодог орос хоол: борш (борщ, цөцгийтэй манжингийн шөл), пельмень (пельмени, манай баншинд ойр жижиг махан бууз), бин, сагаг будаа (гречка), даршилсан ногоо. Шөл бол өдрийн хоолны энгийн хэсэг.\n\nЦайны соёл хүчтэй: хар цайг ихэвчлэн нимбэг, чанамал, чихэртэй, уламжлал ёсоор самовараас уудаг. Монголчууд сүүтэй цайгаар угтдаг шиг зочныг талх, давс (хлеб-соль)-аар угтдаг. Зоогийн үеэр олон удаа хундага өргөдөг: сонсож, хундагаа өргөөд За здоровье! (эрүүл мэндийн төлөө!) гэнэ.",
        ),
      ),
    ],
    vocabulary: [w("борщ", "борщ", "borscht", "борш"), w("пельмени", "пельме́ни", "pelmeni (dumplings)", "пельмень (банш)"), w("самовар", "самова́р", "samovar", "самовар"), w("варенье", "варе́нье", "jam", "чанамал"), w("За здоровье!", "За здоро́вье!", "Cheers! (to health)", "Эрүүл мэндийн төлөө!")],
    quiz: quiz([
      q("fr5", bi("Borscht is a soup made with…", "Борш… -аар хийсэн шөл"), [bi("beetroot", "манжин"), bi("noodles only", "зөвхөн гоймон"), bi("fish", "загас")], 0),
      q("fr6", bi("Guests are traditionally welcomed with…", "Зочныг уламжлал ёсоор… угтдаг"), [bi("bread and salt", "талх, давсаар"), bi("a red envelope", "улаан дугтуйгаар"), bi("kimchi", "кимчигээр")], 0),
    ]),
  },
);

const lifeRu: Lesson = lesson(
  "study-work-and-daily-life-in-russia",
  bi("Study, work and daily life", "Сурлага, ажил, өдөр тутам"),
  bi("Studying in Russia, the dacha, the metro and winter.", "Орост суралцах, дача, метро, өвөл."),
  {
    minutes: 11,
    blocks: [
      text(
        null,
        bi(
          "Many Mongolians study in Russia, often on government quota scholarships, especially in medicine, engineering and the sciences. The first year is usually a preparatory year of Russian. Exams are often oral: you take a question card and answer in front of the teacher.\n\nIn summer many city families go to their dacha, a country cottage with a vegetable garden. Moscow's metro is famous for its palace-like stations. Winters are long and cold, but buildings are well heated: dress in layers you can take off indoors.",
          "Олон монголчууд Орост, ихэвчлэн засгийн газрын квотын тэтгэлгээр, ялангуяа анагаах ухаан, инженер, байгалийн ухааны чиглэлээр суралцдаг. Эхний жил ихэвчлэн орос хэлний бэлтгэл жил байдаг. Шалгалт ихэвчлэн амаар: асуултын билет сугалж, багшийн өмнө хариулна.\n\nЗун хотын олон гэр бүл ногооны талбайтай хөдөөний байшин буюу дачадаа очдог. Москвагийн метро ордон шиг буудлуудаараа алдартай. Өвөл урт, хүйтэн ч байшингууд сайн халаалттай: дотор тайлж болох давхар хувцас өмсөөрэй.",
        ),
      ),
      note(bi("Russia's emergency number is 112 (also 102 police, 103 ambulance).", "Оросын яаралтай тусламжийн дугаар 112 (мөн 102 цагдаа, 103 түргэн тусламж).")),
    ],
    vocabulary: [w("университет", "университе́т", "university", "их сургууль"), w("экзамен", "экза́мен", "exam", "шалгалт"), w("дача", "да́ча", "country cottage", "дача, зуслангийн байшин"), w("метро", "метро́", "metro", "метро")],
    quiz: quiz([
      q("lr1", bi("A dacha is…", "Дача бол…"), [bi("a country cottage with a garden", "цэцэрлэгтэй хөдөөний байшин"), bi("a kind of soup", "шөлний нэр"), bi("a university", "их сургууль")], 0),
      q("lr2", bi("Russian university exams are often…", "Оросын их сургуулийн шалгалт ихэвчлэн…"), [bi("oral, with question cards", "асуултын билеттэй, амаар"), bi("only online", "зөвхөн цахимаар"), bi("never held", "хэзээ ч болдоггүй")], 0),
    ]),
  },
);

export const russianCulture: Course = {
  slug: "russian-culture-and-customs",
  category: "russian",
  subject: "ru",
  level: "Intro",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("Russian Culture and Customs", "Оросын соёл, ёс заншил"),
  subtitle: bi("Manners, holidays, food and daily life in Russia.", "Ёс зүй, баяр, хоол, Оросын өдөр тутмын амьдрал."),
  description: bi(
    "What to know before you study, work or travel in Russia: the country and its peoples, manners at home and in public, New Year and other holidays, food and tea, and daily life from the dacha to the metro. Short, practical lessons with the words you'll need.",
    "Орост суралцах, ажиллах, аялахаас өмнө мэдэх зүйлс: улс орон, ард түмэн, гэрт болон олон нийтийн газар баримтлах ёс, Шинэ жил болон бусад баяр, хоол, цай, дачаас метро хүртэлх өдөр тутмын амьдрал. Хэрэгтэй үгтэй богино, практик хичээлүүд.",
  ),
  image: "/images/russian/matryoshka.jpg",
  imageAlt: bi("Matryoshka dolls", "Матрёшка хүүхэлдэй"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Know Russia's regions and peoples, including our Buryat and Kalmyk relatives", "Оросын бүс нутаг, ард түмнүүд, тэр дундаа буриад, халимаг төрлүүдээ мэдэх"),
    bi("Behave well as a guest in a Russian home", "Орос айлд зочилохдоо ёс журмаа сахих"),
    bi("Know the main holidays, food and tea customs", "Гол баярууд, хоол, цайны ёсыг мэдэх"),
    bi("Be ready for study and daily life in Russia", "Орост суралцах, амьдрахад бэлэн байх"),
  ],
  price: { usd: 15, mnt: 52000 },
  modules: [
    { slug: "people-and-manners", number: 1, title: bi("People and Manners", "Хүмүүс ба ёс зүй"), summary: bi("Russia today and manners.", "Өнөөгийн Орос ба ёс зүй."), lessons: [russiaGlance, mannersRu] },
    { slug: "celebrations-and-daily-life", number: 2, title: bi("Celebrations and Daily Life", "Баяр ёслол ба өдөр тутам"), summary: bi("Holidays, food and life in Russia.", "Баяр, хоол, Орос дахь амьдрал."), lessons: [holidaysRu, foodRuCulture, lifeRu] },
  ] satisfies Module[],
};

// ---------- History ----------

const kievanRus: Lesson = lesson(
  "kievan-rus",
  bi("Kievan Rus'", "Киевийн Русь"),
  bi("The first East Slavic state and the coming of Christianity.", "Зүүн славянуудын анхны улс ба христийн шашин."),
  {
    minutes: 10,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "Russia's history begins with Kievan Rus', a state of East Slavic peoples centred on Kyiv from the late 800s. Chronicles say it was founded by Varangian (Viking) princes, starting with Rurik. In 988 Prince Vladimir adopted Orthodox Christianity from Byzantium, bringing churches, icons and the Cyrillic alphabet, created earlier for Slavic languages.\n\nToday Russians, Ukrainians and Belarusians all trace their origins to Kievan Rus'.",
          "Оросын түүх 800-аад оны сүүлээс Киев хотыг төвлөсөн зүүн славян ард түмнүүдийн улс Киевийн Русиас эхэлдэг. Шастирт өгүүлснээр түүнийг Рюрикээс эхтэй варяг (викинг) ноёд үүсгэн байгуулжээ. 988 онд Владимир ноён Византаас ортодокс христийн шашныг хүлээн авснаар сүм хийд, дүрс зураг, мөн славян хэлэнд зориулан өмнө нь зохиосон кирилл үсэг дэлгэрсэн.\n\nӨнөөдөр орос, украин, беларусь ард түмэн бүгд Киевийн Русиас эх үүсвэрээ татдаг.",
        ),
      ),
    ],
    vocabulary: [w("князь", "князь", "prince", "ноён, хунтайж"), w("церковь", "це́рковь", "church", "сүм"), w("история", "исто́рия", "history", "түүх")],
    quiz: quiz([
      q("kr1", bi("Kievan Rus' adopted Christianity in…", "Киевийн Русь христийн шашныг… онд хүлээн авсан"), [bi("988", "988"), bi("1240", "1240"), bi("1917", "1917")], 0),
      q("kr2", bi("The Cyrillic alphabet was created for…", "Кирилл үсгийг… зориулан зохиосон"), [bi("Slavic languages", "славян хэлэнд"), bi("Mongolian", "монгол хэлэнд"), bi("Latin", "латин хэлэнд")], 0),
    ]),
  },
);

const mongolsMoscow: Lesson = lesson(
  "the-mongols-and-the-rise-of-moscow",
  bi("The Mongols and the rise of Moscow", "Монголчууд ба Москвагийн мандал"),
  bi("Batu Khan, the Golden Horde and 1480.", "Бат хаан, Алтан Орд, 1480 он."),
  {
    minutes: 11,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "Between 1237 and 1240 the Mongol army led by Batu Khan, grandson of Chinggis Khaan, conquered the Rus' principalities. For about 240 years they paid tribute to the Golden Horde (Алтан Орд), whose capital Sarai stood on the Volga. Russian princes had to travel to the khan for permission to rule.\n\nThe Mongol period left a deep mark: postal stations, census-taking, and words like деньги (money), казна (treasury) and ям (post station, from Mongolian jam) came into Russian. Moscow grew strong by collecting tribute for the khans, and in 1480, after the “Great Stand on the Ugra River”, it stopped paying. Russian history calls this period the “Mongol-Tatar yoke”.",
          "1237–1240 онд Чингис хааны ач Бат хааны удирдсан монгол цэрэг Орос ноёдуудыг эзлэн авсан. Тэд 240 орчим жил нийслэл Сарай нь Ижил мөрний хөвөөнд байсан Алтан Ордод алба гувчуур төлж байв. Орос ноёд захирах эрхээ авахын тулд хаанд бараалхах ёстой байжээ.\n\nМонголын үе гүн ул мөр үлдээсэн: өртөө, хүн ам тоолох тогтолцоо бий болж, деньги (мөнгө — түрэг-монгол «тэнгэ»-ээс), казна (сан хөмрөг), ям (өртөө, монгол «зам»-аас) зэрэг үг орос хэлэнд орсон. Москва хаадад алба гувчуур хурааж хүчирхэгжиж, 1480 онд «Угра мөрөн дээрх их зогсолт»-ын дараа алба төлөхөө зогсоосон. Оросын түүхэнд энэ үеийг «монгол-татарын дарлал» гэдэг.",
        ),
      ),
      note(bi("History looks different from each side: for Mongolians the Golden Horde is part of the Great Mongol Empire; for Russians it was a time of hardship. Knowing both views helps you talk about it with respect.", "Түүх тал бүрээс өөр харагддаг: монголчуудын хувьд Алтан Орд бол Их Монгол Улсын нэг хэсэг; оросуудын хувьд зовлонт үе. Хоёр талын үзлийг мэдэх нь энэ сэдвээр хүндэтгэлтэй ярилцахад тусална.")),
    ],
    vocabulary: [w("Золотая Орда", "Золота́я Орда́", "the Golden Horde", "Алтан Орд"), w("хан", "хан", "khan", "хаан"), w("деньги", "де́ньги", "money", "мөнгө")],
    quiz: quiz([
      q("mm1", bi("Who led the Mongol conquest of Rus'?", "Орос ноёдуудыг эзлэхэд монгол цэргийг хэн удирдсан бэ?"), [bi("Batu Khan", "Бат хаан"), bi("Khubilai Khan", "Хубилай хаан"), bi("Peter the Great", "Их Петр")], 0),
      q("mm2", bi("Which Russian word comes from the Turkic-Mongol «тэнгэ»?", "Аль орос үг түрэг-монгол «тэнгэ»-ээс гаралтай вэ?"), [bi("деньги", "деньги"), bi("школа", "школа"), bi("метро", "метро")], 0),
    ]),
  },
);

const tsars: Lesson = lesson(
  "the-tsars",
  bi("The tsars", "Хаад"),
  bi("Ivan the Terrible, Peter the Great and Catherine the Great.", "Аймшигт Иван, Их Петр, Их Екатерина."),
  {
    minutes: 11,
    free: true,
    blocks: [
      image("/images/russian/palace-square.jpg", bi("The Winter Palace in St Petersburg", "Санкт-Петербургийн Өвлийн ордон"), bi("Palace Square and the Winter Palace, St Petersburg. Photo: Wikimedia Commons, CC0.", "Санкт-Петербургийн Ордны талбай ба Өвлийн ордон. Зураг: Wikimedia Commons, CC0.")),
      text(
        null,
        bi(
          "In 1547 Ivan IV, “the Terrible”, was crowned the first tsar of Russia; he conquered Kazan and began the expansion east into Siberia. Peter the Great (ruled 1682–1725) modernised Russia on European lines, built a navy and founded St Petersburg in 1703 as his new capital. Catherine the Great (1762–1796) expanded the empire further and supported art and education.\n\nBy the 1700s Russia's border reached Mongolian lands, and the Treaty of Kyakhta (1727) fixed part of the border between the Russian and Qing empires, where Mongolia's northern border lies today.",
          "1547 онд IV Иван буюу «Аймшигт» Оросын анхны хаан болж өргөмжлөгдсөн; тэрээр Казанийг эзлэн авч, зүүн зүгт Сибирь рүү тэлэлтийг эхлүүлсэн. Их Петр (1682–1725 онд засагласан) Оросыг Европын загвараар шинэчилж, тэнгисийн цэрэг байгуулж, 1703 онд Санкт-Петербургийг шинэ нийслэлээ болгон үүсгэн байгуулжээ. Их Екатерина (1762–1796) эзэнт гүрнийг цааш тэлж, урлаг, боловсролыг дэмжсэн.\n\n1700-аад он гэхэд Оросын хил Монгол нутагт тулж ирсэн бөгөөд Хиагтын гэрээ (1727) Орос, Чин гүрний хилийн нэг хэсгийг тогтоосон нь өнөөгийн Монголын хойд хилийн шугамтай давхцдаг.",
        ),
      ),
    ],
    vocabulary: [w("царь", "царь", "tsar", "хаан"), w("империя", "импе́рия", "empire", "эзэнт гүрэн"), w("Санкт-Петербург", "Санкт-Петербу́рг", "St Petersburg", "Санкт-Петербург")],
    quiz: quiz([
      q("ts3", bi("Who founded St Petersburg?", "Санкт-Петербургийг хэн үүсгэн байгуулсан бэ?"), [bi("Peter the Great", "Их Петр"), bi("Ivan the Terrible", "Аймшигт Иван"), bi("Lenin", "Ленин")], 0),
      q("ts4", bi("The Treaty of Kyakhta (1727) fixed…", "Хиагтын гэрээ (1727)… тогтоосон"), [bi("part of the Russia–Qing border", "Орос–Чин гүрний хилийн нэг хэсгийг"), bi("the price of tea", "цайны үнийг"), bi("the Russian alphabet", "орос цагаан толгойг")], 0),
    ]),
  },
);

const empireCulture: Lesson = lesson(
  "napoleon-writers-and-reform",
  bi("Napoleon, writers and reform", "Наполеон, зохиолчид, шинэчлэл"),
  bi("1812, Pushkin and Tolstoy, and the end of serfdom.", "1812, Пушкин, Толстой, хамжлагат ёсны төгсгөл."),
  {
    minutes: 10,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "In 1812 Napoleon invaded Russia and reached Moscow, but the city burned, winter came, and his army was destroyed on the retreat. The war became a symbol of Russian endurance.\n\nThe 1800s were the golden age of Russian literature: Pushkin, the father of modern Russian poetry; Tolstoy (War and Peace); Dostoevsky (Crime and Punishment); and Chekhov. Russian music bloomed too, with Tchaikovsky.\n\nIn 1861 Tsar Alexander II freed the serfs, peasants who had been bound to the land and its owners, but poverty and unrest kept growing.",
          "1812 онд Наполеон Орос руу довтолж Москва хүртэл хүрсэн боловч хот шатаж, өвөл болж, ухрах замдаа түүний арми бут цохигдсон. Энэ дайн Оросын тэсвэр хатуужлын бэлгэ тэмдэг болжээ.\n\n1800-аад он бол орос уран зохиолын алтан үе: орчин үеийн орос яруу найргийн эцэг Пушкин; Толстой («Дайн ба энх»); Достоевский («Гэм ба шийтгэл»); Чехов. Чайковскийн бүтээлээр орос хөгжим ч цэцэглэсэн.\n\n1861 онд II Александр хаан газар болон эзэндээ хамааралтай байсан тариачид буюу хамжлагуудыг чөлөөлсөн ч ядуурал, үймээн нэмэгдсээр байв.",
        ),
      ),
    ],
    vocabulary: [w("война", "война́", "war", "дайн"), w("писатель", "писа́тель", "writer", "зохиолч"), w("Толстой", "Толсто́й", "Tolstoy", "Толстой")],
    quiz: quiz([
      q("nw1", bi("Who wrote War and Peace?", "«Дайн ба энх»-ийг хэн бичсэн бэ?"), [bi("Tolstoy", "Толстой"), bi("Pushkin", "Пушкин"), bi("Chekhov", "Чехов")], 0),
      q("nw2", bi("Napoleon invaded Russia in…", "Наполеон Орос руу… онд довтолсон"), [bi("1812", "1812"), bi("1703", "1703"), bi("1941", "1941")], 0),
    ]),
  },
);

const soviet: Lesson = lesson(
  "revolution-and-the-soviet-union",
  bi("Revolution and the Soviet Union", "Хувьсгал ба Зөвлөлт Холбоот Улс"),
  bi("1917, the USSR, the war, space, and close ties with Mongolia.", "1917, ЗХУ, дайн, сансар, Монголтой нягт холбоо."),
  {
    minutes: 11,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "In 1917 revolution ended the monarchy, and the Bolsheviks under Lenin took power. The Soviet Union (СССР) was formed in 1922. Under Stalin it industrialised quickly at a terrible human cost. In the Second World War it lost more than 25 million people and helped defeat Nazi Germany. In 1961 Yuri Gagarin became the first human in space.\n\nMongolia was the Soviet Union's closest ally: the Mongolian People's Republic was declared in 1924, Soviet and Mongolian troops defeated Japan at Khalkhin Gol in 1939, and Mongolia adopted the Cyrillic script in the 1940s. In 1981 Jügderdemidiin Gürragchaa flew to space on a Soviet mission. Mongolia also suffered under the same system: the purges of the 1930s took tens of thousands of lives.",
          "1917 оны хувьсгал хаант засгийг дуусгавар болгож, Лениний удирдсан большевикууд засгийн эрхийг авсан. Зөвлөлт Холбоот Улс (СССР) 1922 онд байгуулагдсан. Сталины үед аж үйлдвэржилт хурдацтай явагдсан ч хүний асар их хохиролтой байлаа. Дэлхийн II дайнд 25 саяас олон хүнээ алдаж, нацист Германыг ялахад хувь нэмрээ оруулсан. 1961 онд Юрий Гагарин сансарт ниссэн анхны хүн болжээ.\n\nМонгол бол Зөвлөлт Холбоот Улсын хамгийн ойрын холбоотон байв: 1924 онд Бүгд Найрамдах Монгол Ард Улсыг тунхагласан, 1939 онд Халх голд ЗХУ, Монголын цэрэг Японыг ялсан, 1940-өөд онд Монгол кирилл үсэг хэрэглэх болсон. 1981 онд Жүгдэрдэмидийн Гүррагчаа Зөвлөлтийн хөлгөөр сансарт ниссэн. Монгол мөн тэр тогтолцооны дор зовлон амссан: 1930-аад оны хэлмэгдүүлэлтэд хэдэн арван мянган хүн амь үрэгджээ.",
        ),
      ),
    ],
    vocabulary: [w("революция", "револю́ция", "revolution", "хувьсгал"), w("Советский Союз", "Сове́тский Сою́з", "the Soviet Union", "Зөвлөлт Холбоот Улс"), w("космос", "ко́смос", "space", "сансар")],
    quiz: quiz([
      q("sv1", bi("Who was the first human in space?", "Сансарт ниссэн анхны хүн хэн бэ?"), [bi("Yuri Gagarin", "Юрий Гагарин"), bi("Lenin", "Ленин"), bi("Tolstoy", "Толстой")], 0),
      q("sv2", bi("The battle of Khalkhin Gol was in…", "Халх голын байлдаан… онд болсон"), [bi("1939", "1939"), bi("1812", "1812"), bi("1991", "1991")], 0),
    ]),
  },
);

const russiaToday: Lesson = lesson(
  "russia-and-mongolia-today",
  bi("Russia and Mongolia today", "Өнөөгийн Орос ба Монгол"),
  bi("1991, a new Russia, and a neighbour we still share so much with.", "1991, шинэ Орос, олон зүйлээ хуваалцсаар буй хөрш."),
  {
    minutes: 9,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "In 1991 the Soviet Union broke up into 15 countries, and the Russian Federation became its largest successor. In the same years Mongolia became a democracy and opened to the whole world.\n\nRussia remains one of Mongolia's two neighbours and a key partner: most of our fuel comes from Russia, the Ulaanbaatar Railway is a joint Mongolian-Russian company, and many Mongolian doctors, engineers and teachers studied in Russian universities. The Cyrillic letters you read every day are a lasting link between our languages.",
          "1991 онд Зөвлөлт Холбоот Улс 15 улс болж задарч, ОХУ түүний хамгийн том залгамжлагч болсон. Мөн тэр жилүүдэд Монгол ардчилсан орон болж, дэлхий дахинд нээгдсэн.\n\nОрос бол Монголын хоёр хөршийн нэг, гол түнш хэвээр байна: манай шатахууны ихэнх нь Оросоос ирдэг, Улаанбаатар төмөр зам бол Монгол-Оросын хамтарсан компани, олон монгол эмч, инженер, багш Оросын их сургуульд суралцсан. Өдөр бүр уншдаг кирилл үсэг маань хоёр хэлний байнгын холбоос юм.",
        ),
      ),
      note(bi("Ready to start speaking? Continue with Russian for Beginners — A1.", "Ярьж эхлэхэд бэлэн үү? «Орос хэлний анхан шат — A1» сургалтаар үргэлжлүүлээрэй.")),
    ],
    vocabulary: [w("Российская Федерация", "Росси́йская Федера́ция", "Russian Federation", "ОХУ"), w("сосед", "сосе́д", "neighbour", "хөрш"), w("железная дорога", "желе́зная доро́га", "railway", "төмөр зам")],
    quiz: quiz([
      q("rt1", bi("The Soviet Union broke up in…", "Зөвлөлт Холбоот Улс… онд задарсан"), [bi("1991", "1991"), bi("1961", "1961"), bi("2000", "2000")], 0),
      q("rt2", bi("The Ulaanbaatar Railway is…", "Улаанбаатар төмөр зам бол…"), [bi("a joint Mongolian-Russian company", "Монгол-Оросын хамтарсан компани"), bi("owned by China", "Хятадын өмч"), bi("closed", "хаагдсан")], 0),
    ]),
  },
);

export const russianHistory: Course = {
  slug: "russian-history-introduction",
  category: "russian",
  subject: "ru",
  level: "Intro",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("Russian History: An Introduction", "Оросын түүхийн танилцуулга"),
  subtitle: bi("From Kievan Rus' and the Golden Horde to the Soviet Union and today. Free.", "Киевийн Русь, Алтан Ордоос ЗХУ, өнөөг хүртэл. Үнэгүй."),
  description: bi(
    "Six short lessons on Russian history and its many links with Mongolia: Kievan Rus', the Golden Horde and the rise of Moscow, the tsars and the Treaty of Kyakhta, Napoleon and the great writers, the Soviet Union and Mongolia, and Russia today. Every lesson is free.",
    "Оросын түүх ба Монголтой олон талын холбооны тухай зургаан богино хичээл: Киевийн Русь, Алтан Орд ба Москвагийн мандал, хаад ба Хиагтын гэрээ, Наполеон ба агуу зохиолчид, ЗХУ ба Монгол, өнөөгийн Орос. Бүх хичээл үнэгүй.",
  ),
  image: "/images/russian/palace-square.jpg",
  imageAlt: bi("The Winter Palace in St Petersburg", "Санкт-Петербургийн Өвлийн ордон"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Place the main periods of Russian history on a timeline", "Оросын түүхийн гол үеүдийг цаг хугацааны дагуу байршуулах"),
    bi("Explain the Golden Horde from both the Mongolian and Russian view", "Алтан Ордыг монгол, орос хоёр талын үүднээс тайлбарлах"),
    bi("Describe Mongolia's 20th-century ties with the Soviet Union", "Монгол ба ЗХУ-ын XX зууны харилцааг тайлбарлах"),
  ],
  price: null,
  modules: [
    { slug: "rus-and-empire", number: 1, title: bi("Rus' and Empire", "Русь ба эзэнт гүрэн"), summary: bi("Kievan Rus', the Golden Horde and the tsars.", "Киевийн Русь, Алтан Орд, хаад."), lessons: [kievanRus, mongolsMoscow, tsars] },
    { slug: "modern-russia", number: 2, title: bi("Modern Russia", "Орчин үеийн Орос"), summary: bi("Writers, revolution, the USSR and today.", "Зохиолчид, хувьсгал, ЗХУ, өнөөдөр."), lessons: [empireCulture, soviet, russiaToday] },
  ] satisfies Module[],
};
