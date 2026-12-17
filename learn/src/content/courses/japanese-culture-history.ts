import type { Course, Lesson, Module } from "../types";
import { bi, ex, image, lesson, note, q, quiz, text, w } from "./build";

/* Japanese Culture and Customs ($15) and Japanese History: An Introduction ($15). DRAFT CONTENT for Mongolian speakers. */

// ---------- Culture ----------

const jpGlance: Lesson = lesson(
  "japan-at-a-glance",
  bi("Japan at a glance", "Япон товчхон"),
  bi("Islands, mountains, earthquakes and 125 million people.", "Арлууд, уулс, газар хөдлөлт, 125 сая хүн."),
  {
    minutes: 10,
    free: true,
    blocks: [
      image("/images/japanese/fuji-kawaguchi.jpg", bi("Mount Fuji seen from Lake Kawaguchi", "Кавагүчи нуураас харагдах Фүжи уул"), bi("Fuji from Kawaguchi, hand-coloured postcard, c. 1918. Wikimedia Commons, public domain.", "Кавагүчигээс харагдах Фүжи, гараар будсан ил захидал, 1918 орчим. Wikimedia Commons, нийтийн өмч.")),
      text(
        null,
        bi(
          "Japan is a chain of islands about four times smaller than Mongolia but with about thirty-five times more people: about 125 million. Most live on the narrow coastal plains, because three quarters of the land is mountains and forests. The capital Tokyo, with its surrounding cities, is the largest metropolitan area in the world.\n\nThe four main islands are Honshū, Hokkaidō, Kyūshū and Shikoku. Japan sits on the Pacific “Ring of Fire”: earthquakes are frequent, and every school, office and home practises what to do. Mount Fuji (3,776 m), a volcano, is the country's highest peak and its symbol.",
          "Япон бол Монголоос дөрөв дахин жижиг боловч гучин тав орчим дахин олон, 125 орчим сая хүн амтай арлын улс. Газар нутгийн дөрөвний гурав нь уул, ой учраас ихэнх хүн далайн эргийн нарийн тэгш газарт амьдардаг. Нийслэл Токио ойр орчмын хотуудтайгаа дэлхийн хамгийн том хот суурин газар.\n\nДөрвөн том арал нь Хоншюү, Хоккайдо, Кюүшюү, Шикокү. Япон Номхон далайн «Галт цагираг» дээр оршдог тул газар хөдлөлт олонтаа болж, сургууль, оффис, гэр бүр яах ёстойгоо дадлагажуулдаг. Галт уул Фүжи (3776 м) бол тус улсын хамгийн өндөр оргил, бэлгэ тэмдэг.",
        ),
      ),
    ],
    vocabulary: [w("とうきょう", "тоокёо", "Tokyo", "Токио"), w("しま", "шима", "island", "арал"), w("じしん", "жишин", "earthquake", "газар хөдлөлт"), w("ふじさん", "фүжисан", "Mount Fuji", "Фүжи уул")],
    quiz: quiz([
      q("jg1", bi("Compared with Mongolia, Japan has…", "Монголтой харьцуулахад Япон…"), [bi("less land but far more people", "газар бага ч хүн ам хамаагүй олон"), bi("more land and fewer people", "газар их, хүн ам цөөн"), bi("the same population", "ижил хүн амтай")], 0),
      q("jg2", bi("Mount Fuji is…", "Фүжи уул бол…"), [bi("a volcano and Japan's highest peak", "галт уул, Японы хамгийн өндөр оргил"), bi("an island", "арал"), bi("a temple", "сүм")], 0),
    ]),
  },
);

const politeJp: Lesson = lesson(
  "politeness-and-the-group",
  bi("Politeness, shoes and the group", "Эелдэг байдал, гутал, хамт олон"),
  bi("Bowing, taking off shoes, not causing trouble, and gifts.", "Бөхийх, гутал тайлах, бусдад төвөг удахгүй байх, бэлэг."),
  {
    minutes: 11,
    blocks: [
      text(
        null,
        bi(
          "Japanese life values harmony (和, wa) and not causing trouble to others (めいわく, meiwaku). People queue neatly, keep quiet on trains, take their rubbish home and rarely say a direct “no”. Reading the situation without words is called くうきを よむ (“reading the air”).\n\nTake your shoes off at the entrance (げんかん) of a home, many restaurants, temples and even some schools; put on the slippers you are given, and use the separate toilet slippers. Mongolians will recognise the respect for the threshold of a ger.\n\nGifts are wrapped carefully and given with both hands; when you come back from a trip, you bring small local sweets (おみやげ) for your colleagues. Business cards are also given and received with both hands and read before you put them away.",
          "Японы амьдралд эв найрамдал (和, ва), бусдад төвөг удахгүй байх (めいわく, мэйвакү) чухал. Хүмүүс эмх цэгцтэй дараалалд зогсож, галт тэргэнд чимээгүй байж, хогоо гэртээ авч харьж, шууд «үгүй» гэх нь ховор. Үггүйгээр нөхцөл байдлыг ойлгохыг くうきを よむ («агаарыг унших») гэдэг.\n\nГэр, олон ресторан, сүм, бүр зарим сургуулийн үүдэнд (げんかん) гутлаа тайлна; өгсөн шаахайг өмсөж, жорлонд тусдаа шаахай хэрэглэнэ. Монголчууд гэрийн босгыг хүндэлдэг ёсыг санах биз.\n\nБэлгийг нямбай боож, хоёр гараараа өгнө; аялалаас буцахдаа хамт ажиллагсаддаа тухайн нутгийн жижиг амттан (おみやげ) авчирдаг. Нэрийн хуудсыг ч хоёр гараар өгч, авч, хадгалахаасаа өмнө уншдаг.",
        ),
      ),
    ],
    vocabulary: [w("げんかん", "гэнкан", "entrance hall", "үүдний хэсэг"), w("くつ", "күцү", "shoes", "гутал"), w("おみやげ", "омиягэ", "souvenir gift", "бэлэг дурсгал"), w("めいし", "мэйши", "business card", "нэрийн хуудас"), w("めいわく", "мэйвакү", "trouble, nuisance", "төвөг")],
    examples: [ex("くつを ぬいで ください。", "күцү о нүйдэ күдасай.", "Гутлаа тайлна уу.")],
    quiz: quiz([
      q("jp1", bi("Where do you take off your shoes?", "Гутлаа хаана тайлдаг вэ?"), [bi("at the genkan, the entrance", "гэнкан буюу үүдэнд"), bi("in the kitchen", "гал тогоонд"), bi("never", "хэзээ ч тайлдаггүй")], 0),
      q("jp2", bi("Omiyage are…", "Омиягэ бол…"), [bi("small gifts brought back from a trip", "аялалаас авчирдаг жижиг бэлэг"), bi("shoes", "гутал"), bi("business cards", "нэрийн хуудас")], 0),
    ]),
  },
);

const seasonsJp: Lesson = lesson(
  "hanami-and-festivals",
  bi("Hanami, New Year and festivals", "Ханами, шинэ жил, баяр наадам"),
  bi("Cherry-blossom picnics, shrine visits and summer festivals.", "Интоорын цэцгийн зугаалга, бунханд мөргөх, зуны баяр."),
  {
    minutes: 10,
    blocks: [
      image("/images/japanese/himeji-picnic.jpg", bi("Families picnicking under cherry blossoms at Himeji Castle", "Химэжи цайзын дэргэд интоорын цэцэг дор зугаалж буй гэр бүлүүд"), bi("Hanami at Himeji Castle, 2016. Photo: DimiTalen, Wikimedia Commons, CC0.", "Химэжи цайз дахь ханами, 2016. Зураг: DimiTalen, Wikimedia Commons, CC0.")),
      text(
        null,
        bi(
          "In late March and April, the cherry trees (さくら) bloom for about a week. Families, friends and colleagues spread blue sheets under the trees and picnic: this is はなみ (hanami, “flower viewing”). The TV news follows the “cherry blossom front” as it moves north.\n\nNew Year (おしょうがつ, 1–3 January) is the biggest holiday: families gather, eat special dishes, children receive money in small envelopes (おとしだま) — much like Mongolian Tsagaan Sar gifts — and people visit a shrine to pray for the year. In summer, towns hold まつり (festivals) with portable shrines, fireworks and food stalls, and people wear light cotton ゆかた.",
          "3-р сарын сүүл, 4-р сард интоорын мод (さくら) долоо хоног орчим цэцэглэнэ. Гэр бүл, найз нөхөд, хамт ажиллагсад модны доор цэнхэр дэвсгэр дэлгэж зугаалдаг: үүнийг はなみ (ханами, «цэцэг үзэх») гэдэг. Зурагтын мэдээ «интоорын цэцгийн шугам» хойд зүг рүү хөдлөхийг дагаж мэдээлдэг.\n\nШинэ жил (おしょうがつ, 1-р сарын 1–3) бол хамгийн том баяр: гэр бүл цугларч, тусгай хоол идэж, хүүхдүүд жижиг дугтуйтай мөнгө (おとしだま) авдаг нь монгол Цагаан сарын бэлэгтэй адил, хүмүүс шинэ жилийн өлзийг даатгаж бунханд мөргөдөг. Зун хотууд зөөврийн бунхан, салют, хоолны лангуутай まつり (баяр наадам) зохиож, хүмүүс нимгэн даавуун ゆかた өмсдөг.",
        ),
      ),
    ],
    vocabulary: [w("はなみ", "ханами", "cherry-blossom viewing", "цэцэг үзэх"), w("おしょうがつ", "ошёогацү", "New Year", "шинэ жил"), w("おとしだま", "отошидама", "New Year money gift", "шинэ жилийн мөнгөн бэлэг"), w("まつり", "мацүри", "festival", "баяр наадам"), w("あけまして おめでとうございます", "акэмашитэ омэдэтоо гозаймасү", "Happy New Year", "Шинэ оны мэнд хүргэе")],
    quiz: quiz([
      q("jh1", bi("Hanami means…", "Ханами гэдэг нь…"), [bi("viewing cherry blossoms", "интоорын цэцэг үзэх"), bi("New Year", "шинэ жил"), bi("a bullet train", "сум галт тэрэг")], 0),
      q("jh2", bi("Otoshidama is…", "Отошидама бол…"), [bi("New Year money for children", "хүүхдэд өгөх шинэ жилийн мөнгө"), bi("a summer festival", "зуны баяр"), bi("a temple", "сүм")], 0),
    ]),
  },
);

const foodJp: Lesson = lesson(
  "japanese-food",
  bi("Rice, sushi, ramen and the bento", "Будаа, сүши, рамэн, бэнтоо"),
  bi("What Japanese people really eat every day.", "Японууд өдөр бүр юу иддэг вэ."),
  {
    minutes: 10,
    blocks: [
      text(
        null,
        bi(
          "A traditional meal is rice, miso soup, fish or meat, and small side dishes, all in small bowls. Japanese cuisine (わしょく, washoku) is on UNESCO's list of intangible heritage. Sushi is vinegared rice with fish or vegetables; for everyday eating people more often have ramen noodles, curry rice (カレーライス), fried chicken (からあげ) or a bento lunch box from home or the konbini.\n\nFor Mongolians: Japanese food uses little meat and much fish, seaweed and soy sauce. Sumo wrestlers eat a big hot-pot stew called ちゃんこなべ (chanko-nabe) — Mongolian wrestlers in Japan have eaten it for decades.",
          "Уламжлалт хоол нь будаа, мисо шөл, загас эсвэл мах, жижиг хачир бөгөөд бүгдийг жижиг аяганд хийдэг. Японы хоол (わしょく, вашокү) ЮНЕСКО-гийн биет бус өвийн жагсаалтад багтдаг. Сүши бол цуутай будаатай загас эсвэл ногоо; өдөр тутам хүмүүс илүү ихээр рамэн гоймон, карри будаа (カレーライス), шарсан тахиа (からあげ), гэрээс эсвэл комбиниос авсан бэнтоо хайрцагтай хоол иддэг.\n\nМонголчуудад: Японы хоолонд мах бага, загас, далайн ургамал, шар буурцгийн сүмс их ордог. Сумо бөхчүүд ちゃんこなべ (чанко-набэ) гэдэг том халуун тогооны шөл иддэг — Японд байгаа монгол бөхчүүд хэдэн арван жил үүнийг идэж ирсэн.",
        ),
      ),
    ],
    vocabulary: [w("ごはん", "гохан", "rice; meal", "будаа; хоол"), w("みそしる", "мисоширү", "miso soup", "мисо шөл"), w("ラーメン", "раамэн", "ramen", "рамэн"), w("べんとう", "бэнтоо", "lunch box", "хайрцагтай хоол"), w("はし", "хаши", "chopsticks", "савх")],
    quiz: quiz([
      q("jf1", bi("A bento is…", "Бэнтоо бол…"), [bi("a lunch box", "хайрцагтай хоол"), bi("a soup", "шөл"), bi("a drink", "ундаа")], 0),
      q("jf2", bi("Chanko-nabe is eaten by…", "Чанко-набэ-г… иддэг"), [bi("sumo wrestlers", "сумо бөхчүүд"), bi("only children", "зөвхөн хүүхдүүд"), bi("nobody today", "өнөөдөр хэн ч")], 0),
    ]),
  },
);

const lifeJp: Lesson = lesson(
  "study-work-and-daily-life-in-japan",
  bi("Study, work and daily life in Japan", "Японд суралцах, ажиллах, өдөр тутам"),
  bi("Language schools, the residence card, rubbish sorting and sumo.", "Хэлний сургууль, оршин суух үнэмлэх, хог ангилах, сумо."),
  {
    minutes: 10,
    blocks: [
      text(
        null,
        bi(
          "Tens of thousands of Mongolians live in Japan, and many begin at a Japanese language school before university or a vocational college (せんもんがっこう). Scholarships such as the Japanese government (MEXT) scholarship are open to Mongolian students. Work visas now include the “specified skilled worker” programme for care, construction, farming and restaurants, which usually needs a Japanese test (JLPT N4 or similar).\n\nAfter arriving you receive a residence card (ざいりゅうカード) and register at the city office within 14 days. Rubbish must be sorted carefully (burnable, non-burnable, plastic, bottles) and put out only on the right day — your neighbours will notice!\n\nJapan and Mongolia share a strong bond through sumo: Mongolian-born yokozuna include Asashōryū, Hakuhō, Harumafuji, Kakuryū and Terunofuji.",
          "Японд хэдэн арван мянган монгол хүн амьдардаг бөгөөд олонх нь их сургууль эсвэл мэргэжлийн коллеж (せんもんがっこう)-оос өмнө япон хэлний сургуульд эхэлдэг. Японы засгийн газрын (MEXT) зэрэг тэтгэлэгт монгол оюутнууд хамрагдаж болно. Ажлын визэнд асаргаа, барилга, хөдөө аж ахуй, ресторанд зориулсан «тусгай ур чадвартай ажилтан» хөтөлбөр багтдаг бөгөөд ихэвчлэн япон хэлний шалгалт (JLPT N4 эсвэл түүнтэй адил) шаарддаг.\n\nИрснийхээ дараа оршин суух үнэмлэх (ざいりゅうカード) авч, 14 хоногийн дотор хотын захиргаанд бүртгүүлнэ. Хогоо нарийн ангилж (шатдаг, шатдаггүй, хуванцар, сав) зөвхөн тогтоосон өдөр гаргана — хөршүүд чинь анзаарна шүү!\n\nЯпон, Монгол сумогоор дамжин бат холбоотой: Монголд төрсөн ёкозүна нарт Асашёорюү, Хакухо, Харумафүжи, Какүрюү, Тэрүноофүжи багтдаг.",
        ),
      ),
      note(bi("Emergency numbers in Japan: 110 for the police, 119 for fire and ambulance.", "Японы яаралтай тусламжийн дугаар: цагдаа 110, гал, түргэн тусламж 119.")),
    ],
    vocabulary: [w("だいがく", "дайгакү", "university", "их сургууль"), w("しごと", "шигото", "work, job", "ажил"), w("ざいりゅうカード", "зайрюү каадо", "residence card", "оршин суух үнэмлэх"), w("ごみ", "гоми", "rubbish", "хог"), w("よこづな", "ёкозүна", "sumo grand champion", "сумогийн аварга")],
    quiz: quiz([
      q("jl1", bi("Rubbish in Japan must be…", "Японд хогийг…"), [bi("sorted and put out on the right day", "ангилж, тогтоосон өдөр гаргана"), bi("burnt at home", "гэртээ шатаана"), bi("left on the street any time", "хүссэн үедээ гудамжинд орхино")], 0),
      q("jl2", bi("Which of these is a Mongolian-born yokozuna?", "Эдгээрээс аль нь Монголд төрсөн ёкозүна вэ?"), [bi("Hakuhō", "Хакухо"), bi("Hokusai", "Хокүсай"), bi("Sharaku", "Шаракү")], 0),
    ]),
  },
);

export const japaneseCulture: Course = {
  slug: "japanese-culture-and-customs",
  category: "japanese",
  subject: "ja",
  level: "Intro",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("Japanese Culture and Customs", "Японы соёл, ёс заншил"),
  subtitle: bi("Politeness, cherry blossoms, food and daily life in Japan.", "Эелдэг байдал, интоорын цэцэг, хоол, Японы өдөр тутмын амьдрал."),
  description: bi(
    "What to know before you study, work or travel in Japan: islands, mountains and earthquakes, harmony and politeness, shoes and gifts, hanami, New Year and summer festivals, everyday food from rice to ramen, and practical life from the residence card to rubbish sorting — plus the Mongolian yokozuna of sumo. Short, practical lessons with the words you'll need.",
    "Японд суралцах, ажиллах, аялахаас өмнө мэдэх зүйлс: арлууд, уулс, газар хөдлөлт, эв найрамдал, эелдэг байдал, гутал, бэлэг, ханами, шинэ жил, зуны баяр, будаанаас рамэн хүртэлх өдөр тутмын хоол, оршин суух үнэмлэхээс хог ангилах хүртэлх практик амьдрал — мөн сумогийн монгол ёкозүна нар. Хэрэгтэй үгтэй богино, практик хичээлүүд.",
  ),
  image: "/images/japanese/himeji-picnic.jpg",
  imageAlt: bi("Hanami under cherry blossoms at Himeji Castle", "Химэжи цайзын дэргэдэх интоорын цэцгийн ханами"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Understand Japanese politeness, harmony and home manners", "Японы эелдэг байдал, эв найрамдал, гэрийн ёсыг ойлгох"),
    bi("Know hanami, New Year and Japanese festivals", "Ханами, шинэ жил, Японы баяр наадмыг мэдэх"),
    bi("Know everyday Japanese food", "Өдөр тутмын япон хоолыг мэдэх"),
    bi("Prepare for study, work and daily life in Japan", "Японд суралцах, ажиллах, амьдрахад бэлтгэх"),
  ],
  price: { usd: 15, mnt: 52000 },
  modules: [
    { slug: "people-and-manners", number: 1, title: bi("People and Manners", "Хүмүүс ба ёс зүй"), summary: bi("The country and Japanese politeness.", "Улс орон ба японы эелдэг байдал."), lessons: [jpGlance, politeJp] },
    { slug: "celebrations-and-daily-life", number: 2, title: bi("Celebrations and Daily Life", "Баяр ёслол ба өдөр тутам"), summary: bi("Festivals, food and life in Japan.", "Баяр, хоол, Япон дахь амьдрал."), lessons: [seasonsJp, foodJp, lifeJp] },
  ] satisfies Module[],
};

// ---------- History ----------

const earlyJp: Lesson = lesson(
  "early-japan",
  bi("Early Japan and the emperor", "Эртний Япон ба эзэн хаан"),
  bi("Rice farming, Shintō, Buddhism and borrowing from China.", "Тариалан, шинто, буддизм, Хятадаас зээлсэн нь."),
  {
    minutes: 10,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "Rice farming reached Japan from the Asian mainland more than 2,000 years ago. Japan's native religion, Shintō (しんとう), honours kami — spirits of nature, mountains and ancestors — at shrines marked by a red gate (とりい). Many Mongolians notice similarities with the worship of mountains and the ovoo.\n\nFrom the 500s Japan borrowed eagerly from China and Korea: Buddhism, Chinese characters, laws and city planning. Nara and then Kyōto (from 794) were built as imperial capitals on the Chinese model. Japan's imperial family claims an unbroken line to this day, the oldest hereditary monarchy in the world.",
          "Будаа тариалах аргачлал Азийн эх газраас 2000 гаруй жилийн өмнө Японд иржээ. Японы уугуул шашин шинто (しんとう) нь байгаль, уул, өвөг дээдсийн сүнс болох ками-г улаан хаалга (とりい)-аар тэмдэглэсэн бунханд хүндэтгэдэг. Олон монгол хүн уул, овоо тахих ёстой төстэйг анзаардаг.\n\n500-аад оноос Япон Хятад, Солонгосоос буддизм, хятад үсэг, хууль, хот төлөвлөлтийг идэвхтэй зээлжээ. Нара, дараа нь Киото (794 оноос) хятад загвараар эзэн хааны нийслэл болж баригдсан. Японы эзэн хааны гэр бүл өнөөг хүртэл тасралтгүй удамтай гэж үздэг нь дэлхийн хамгийн эртний удамшлын хаант засаглал юм.",
        ),
      ),
    ],
    vocabulary: [w("しんとう", "шинтоо", "Shintō", "шинто шашин"), w("じんじゃ", "жинжа", "shrine", "бунхан"), w("おてら", "отэра", "Buddhist temple", "буддын сүм"), w("てんのう", "тэнноо", "emperor", "эзэн хаан"), w("れきし", "рэкиши", "history", "түүх")],
    quiz: quiz([
      q("je1", bi("A torii is…", "Торий бол…"), [bi("the gate of a Shintō shrine", "шинто бунхны хаалга"), bi("a kind of rice", "будааны төрөл"), bi("a sword", "сэлэм")], 0),
      q("je2", bi("Kyōto became the capital in…", "Киото… онд нийслэл болсон"), [bi("794", "794"), bi("1868", "1868"), bi("1945", "1945")], 0),
    ]),
  },
);

const samuraiJp: Lesson = lesson(
  "samurai-and-shoguns",
  bi("Samurai and shōguns", "Самурай ба шёогүн"),
  bi("Warrior rule from 1185 and the age of civil war.", "1185 оноос дайчдын засаглал, иргэний дайны үе."),
  {
    minutes: 10,
    blocks: [
      image("/images/japanese/himeji-castle.jpg", bi("Himeji Castle", "Химэжи цайз"), bi("Himeji Castle, completed in 1609. Photo: Reggaeman, Wikimedia Commons, public domain.", "1609 онд баригдаж дууссан Химэжи цайз. Зураг: Reggaeman, Wikimedia Commons, нийтийн өмч.")),
      text(
        null,
        bi(
          "From 1185 real power passed from the emperor's court to warrior families. The military ruler took the title shōgun (しょうぐん), and the warriors who served lords were the samurai (さむらい), famous for horseback archery, swords and a code of loyalty.\n\nIn the 1400s–1500s Japan fell into a century of civil war (the Sengoku period), when lords built great castles such as Himeji. Three leaders — Oda Nobunaga, Toyotomi Hideyoshi and Tokugawa Ieyasu — reunited the country by 1600.",
          "1185 оноос жинхэнэ эрх мэдэл эзэн хааны ордноос дайчин овгуудад шилжжээ. Цэргийн захирагч шёогүн (しょうぐん) цол хүртэж, ноёдод үйлчилдэг дайчдыг самурай (さむらい) гэдэг байв; тэд морьт харваа, сэлэм, үнэнч байдлын ёс зүйгээрээ алдартай.\n\n1400–1500-аад онд Япон зуун жилийн иргэний дайнд (Сэнгокү үе) нэрвэгдэж, ноёд Химэжи зэрэг том цайз барьжээ. Ода Нобүнага, Тоётоми Хидэёши, Токүгава Иэясү гэсэн гурван удирдагч 1600 он гэхэд улсаа дахин нэгтгэсэн.",
        ),
      ),
    ],
    vocabulary: [w("さむらい", "самүрай", "samurai", "самурай"), w("しょうぐん", "шёогүн", "shōgun", "шёогүн"), w("しろ", "широ", "castle", "цайз"), w("かたな", "катана", "sword", "сэлэм")],
    quiz: quiz([
      q("js1", bi("A shōgun was…", "Шёогүн бол…"), [bi("the military ruler of Japan", "Японы цэргийн захирагч"), bi("a Buddhist monk", "буддын лам"), bi("a merchant", "худалдаачин")], 0),
      q("js2", bi("Who finally reunited Japan around 1600?", "1600 орчимд Японыг эцэслэн нэгтгэсэн нь хэн бэ?"), [bi("Tokugawa Ieyasu", "Токүгава Иэясү"), bi("Hokusai", "Хокүсай"), bi("Khubilai Khan", "Хубилай хаан")], 0),
    ]),
  },
);

const mongolInvasions: Lesson = lesson(
  "the-mongol-invasions-of-japan",
  bi("The Mongol invasions: 1274 and 1281", "Монголын довтолгоо: 1274 ба 1281"),
  bi("Khubilai Khan's fleets, the samurai, and the “divine wind”.", "Хубилай хааны флот, самурай, «тэнгэрийн салхи»."),
  {
    minutes: 12,
    blocks: [
      image("/images/japanese/mongol-invasion-scroll.jpg", bi("Samurai riding out against the Mongol invaders, from the Mōko Shūrai Ekotoba scroll", "«Мооко шюүрай экотоба» хуйлмал зургаас: Монголын цэргийн эсрэг мордож буй самурай"), bi("Detail of the Mōko Shūrai Ekotoba, painted for the samurai Takezaki Suenaga (c. 1293). Photo: Siwamura, Wikimedia Commons, CC BY-SA 4.0.", "Самурай Такэзаки Сүэнагад зориулан зурсан «Мооко шюүрай экотоба»-ийн хэсэг (1293 орчим). Зураг: Siwamura, Wikimedia Commons, CC BY-SA 4.0.")),
      text(
        null,
        bi(
          "After conquering northern China and Korea, Khubilai Khan, founder of the Yuan dynasty and grandson of Chinggis Khaan, sent letters asking Japan to submit. The shōgun's government (the Kamakura shogunate) refused.\n\nIn 1274 a Mongol, Chinese and Korean fleet landed in Hakata Bay in northern Kyūshū. The samurai, used to single combat, met Mongol tactics, massed archers and exploding bombs for the first time; the invaders withdrew, and a storm wrecked many ships. In 1281 a much larger fleet came, but the Japanese had built a stone wall along the bay and held the coast for weeks, until a typhoon destroyed most of the fleet.\n\nThe Japanese called these storms かみかぜ (kamikaze, “divine wind”). The invasions are remembered in Japan as a time when the country was saved, and the scroll above was painted for one samurai to prove his deeds in battle.",
          "Хойд Хятад, Солонгосыг эзэлсний дараа Юань улсыг үндэслэгч, Чингис хааны ач Хубилай хаан Японд дагаар орохыг шаардсан захидал илгээжээ. Шёогүний засгийн газар (Камакүрагийн шёогүнат) татгалзав.\n\n1274 онд монгол, хятад, солонгос флот Кюүшюүгийн хойд хэсгийн Хаката буланд газарджээ. Ганцаарчилсан тулаанд дассан самурайчууд монголын тактик, бөөнөөр харвадаг харваачид, тэсрэх бөмбөгтэй анх удаа тулгарав; довтлогчид ухарч, шуурга олон хөлөг онгоцыг сүйтгэжээ. 1281 онд хамаагүй том флот ирсэн ч японууд булангийн дагуу чулуун хана барьж, хэдэн долоо хоног эргээ хамгаалсаар байтал хар шуурга флотын ихэнхийг сүйрүүлжээ.\n\nЯпончууд эдгээр шуургыг かみかぜ (камикадзэ, «тэнгэрийн салхи») гэж нэрлэсэн. Японд энэ довтолгоог улс орон аврагдсан үе гэж дурсдаг бөгөөд дээрх хуйлмал зургийг нэгэн самурай тулалдаанд гаргасан гавьяагаа нотлохын тулд зуруулжээ.",
        ),
      ),
      note(bi("History looks different from each side: in Mongolia this is a story of the empire's limits at sea; in Japan, of national survival. Remains of the 1281 fleet have been found underwater off Takashima island.", "Түүх тал бүрээс өөр харагддаг: Монголд энэ бол эзэнт гүрний далай дахь хязгаарын тухай түүх; Японд бол улс орон амь гарсан түүх. 1281 оны флотын үлдэгдлийг Такашима арлын ойролцоо усан доороос олсон.")),
    ],
    vocabulary: [w("げんこう", "гэнкоо", "the Mongol invasions", "Монголын довтолгоо"), w("フビライ・ハン", "фүбирай хан", "Khubilai Khan", "Хубилай хаан"), w("かみかぜ", "камикадзэ", "divine wind", "тэнгэрийн салхи"), w("たいふう", "тайфүү", "typhoon", "хар шуурга")],
    quiz: quiz([
      q("jm1", bi("The Mongol fleets attacked Japan in…", "Монголын флот Японд… онд довтолсон"), [bi("1274 and 1281", "1274 ба 1281"), bi("1185 and 1600", "1185 ба 1600"), bi("1868 and 1945", "1868 ба 1945")], 0),
      q("jm2", bi("Kamikaze originally meant…", "Камикадзэ анх… гэсэн утгатай байсан"), [bi("the divine wind, storms that destroyed the fleets", "флотыг сүйтгэсэн шуурга буюу тэнгэрийн салхи"), bi("a type of sword", "сэлэмний төрөл"), bi("a samurai family", "самурайн овог")], 0),
      q("jm3", bi("Who sent the invasions?", "Довтолгоог хэн илгээсэн бэ?"), [bi("Khubilai Khan", "Хубилай хаан"), bi("Chinggis Khaan", "Чингис хаан"), bi("Tokugawa Ieyasu", "Токүгава Иэясү")], 0),
    ]),
  },
);

const edoJp: Lesson = lesson(
  "edo-and-meiji",
  bi("Edo peace and the Meiji revolution", "Эдогийн амар амгалан ба Мэйжигийн хувьсгал"),
  bi("250 years of closed borders, then rapid modernisation.", "250 жилийн хаалттай хил, дараа нь хурдан шинэчлэл."),
  {
    minutes: 10,
    blocks: [
      text(
        null,
        bi(
          "The Tokugawa shōguns ruled from Edo (today's Tokyo) from 1603 to 1868. Japan was almost closed to the outside world — only Dutch and Chinese traders were allowed, in Nagasaki — and enjoyed 250 years of peace. Cities grew, and a lively popular culture of kabuki theatre and woodblock prints (ukiyo-e) flourished.\n\nIn 1853 American warships forced Japan to open. In 1868 the Meiji Restoration returned power to the emperor and began a fast modernisation: railways, factories, schools for all, a constitution and a modern army. Within forty years Japan had become an industrial power.",
          "Токүгавагийн шёогүнууд 1603–1868 онд Эдо (одоогийн Токио)-гоос захирч байв. Япон гадаад ертөнцөд бараг хаалттай байсан — зөвхөн голланд, хятад худалдаачдыг Нагасакид зөвшөөрдөг байв — бөгөөд 250 жил амар амгалан байжээ. Хотууд өсч, кабүки театр, модон барын зураг (укиёо-э) бүхий амьд олон нийтийн соёл цэцэглэсэн.\n\n1853 онд Америкийн байлдааны хөлөг онгоцууд Японыг нээлттэй болгохыг албадав. 1868 онд Мэйжигийн сэргэлт эрх мэдлийг эзэн хаанд буцааж, төмөр зам, үйлдвэр, бүх нийтийн сургууль, үндсэн хууль, орчин үеийн арми бүхий хурдан шинэчлэлийг эхлүүлжээ. Дөчөөд жилийн дотор Япон аж үйлдвэрийн гүрэн болсон.",
        ),
      ),
    ],
    vocabulary: [w("えど", "эдо", "Edo (old Tokyo)", "Эдо (хуучин Токио)"), w("めいじ", "мэйжи", "Meiji era", "Мэйжигийн үе"), w("てつどう", "тэцүдоо", "railway", "төмөр зам"), w("かいこく", "кайкокү", "opening the country", "улсаа нээх")],
    quiz: quiz([
      q("jd1", bi("During the Edo period Japan was…", "Эдогийн үед Япон…"), [bi("almost closed to the outside world", "гадаад ертөнцөд бараг хаалттай"), bi("ruled by Mongolia", "Монголын захиргаанд"), bi("at war every year", "жил бүр дайнд")], 0),
      q("jd2", bi("The Meiji Restoration began in…", "Мэйжигийн сэргэлт… онд эхэлсэн"), [bi("1868", "1868"), bi("1603", "1603"), bi("1945", "1945")], 0),
    ]),
  },
);

const warJp: Lesson = lesson(
  "war-and-recovery",
  bi("War, Hiroshima and recovery", "Дайн, Хирошима, сэргэлт"),
  bi("Empire, Khalkhyn Gol, 1945, and the economic miracle.", "Эзэнт гүрэн, Халх гол, 1945, эдийн засгийн гайхамшиг."),
  {
    minutes: 11,
    blocks: [
      text(
        null,
        bi(
          "In the early 1900s Japan built an empire in Korea, Taiwan and Manchuria. In 1939 Japanese and Manchukuo forces fought Soviet and Mongolian troops at Khalkhyn Gol in eastern Mongolia and were defeated; the battle made Marshal Zhukov famous and is remembered in both countries. Japan then expanded into China and South-East Asia, and in 1941 attacked the United States at Pearl Harbor.\n\nThe war in the Pacific caused enormous suffering across Asia. In August 1945 the US dropped atomic bombs on Hiroshima and Nagasaki, and Japan surrendered. Under a new constitution Japan became a peaceful democracy, and in the 1950s–1980s it rebuilt into the world's second-largest economy, home of Toyota, Sony and the bullet train (1964).",
          "1900-аад оны эхээр Япон Солонгос, Тайвань, Манжуурт эзэнт гүрэн байгуулжээ. 1939 онд Япон, Манжгогийн цэрэг Монголын зүүн хэсэгт Халх голд Зөвлөлт, Монголын цэрэгтэй тулалдаж ялагдсан; энэ тулалдаан маршал Жуковыг алдаршуулсан бөгөөд хоёр улсад дурсагддаг. Дараа нь Япон Хятад, Зүүн өмнөд Ази руу тэлж, 1941 онд Сувдан боомт дахь АНУ-ын баазад довтолжээ.\n\nНомхон далайн дайн Азийн даяар асар их зовлон авчирсан. 1945 оны 8-р сард АНУ Хирошима, Нагасакид атомын бөмбөг хаяж, Япон бууж өгсөн. Шинэ үндсэн хуулийн дагуу Япон энх тайванч ардчилсан улс болж, 1950–1980-аад онд Тоёота, Сони, сум галт тэрэг (1964)-ний эх орон болох дэлхийн хоёр дахь том эдийн засаг болтлоо сэргэсэн.",
        ),
      ),
    ],
    vocabulary: [w("せんそう", "сэнсоо", "war", "дайн"), w("へいわ", "хэйва", "peace", "энх тайван"), w("ひろしま", "хирошима", "Hiroshima", "Хирошима"), w("ノモンハン", "номонхан", "Khalkhyn Gol (Japanese name)", "Халх гол (япон нэр)")],
    quiz: quiz([
      q("jw1", bi("In Japan the 1939 battle of Khalkhyn Gol is called…", "Японд 1939 оны Халх голын тулалдааныг… гэдэг"), [bi("Nomonhan", "Номонхан"), bi("Edo", "Эдо"), bi("Meiji", "Мэйжи")], 0),
      q("jw2", bi("After 1945 Japan became…", "1945 оноос хойш Япон… болсон"), [bi("a peaceful democracy and economic power", "энх тайванч ардчилсан улс, эдийн засгийн гүрэн"), bi("a Mongolian province", "Монголын муж"), bi("a closed country again", "дахин хаалттай улс")], 0),
    ]),
  },
);

const todayJp: Lesson = lesson(
  "japan-and-mongolia-today",
  bi("Japan and Mongolia today", "Өнөөгийн Япон ба Монгол"),
  bi("Diplomatic ties since 1972, aid, sumo and a shared future.", "1972 оноос хойшх дипломат харилцаа, тусламж, сумо, хамтын ирээдүй."),
  {
    minutes: 9,
    blocks: [
      text(
        null,
        bi(
          "Japan today is a constitutional monarchy with an emperor as a symbol of the state, an ageing population and one of the world's largest economies. It is a world leader in technology, cars, anime and manga.\n\nJapan and Mongolia established diplomatic relations in 1972. After 1990 Japan became one of the largest donors to democratic Mongolia, funding schools, hospitals, roads and the new Chinggis Khaan International Airport, and the two countries call each other “strategic partners”. Thousands of Mongolian students and workers live in Japan, and Mongolian wrestlers have dominated sumo for twenty years.",
          "Өнөөгийн Япон бол эзэн хаан нь төрийн бэлгэ тэмдэг болсон үндсэн хуульт хаант засаглалтай, хүн ам нь хөгширч буй, дэлхийн хамгийн том эдийн засгийн нэг. Технологи, машин, аниме, мангагаар дэлхийд тэргүүлдэг.\n\nЯпон, Монгол 1972 онд дипломат харилцаа тогтоосон. 1990 оноос хойш Япон ардчилсан Монголд хамгийн их тусламж үзүүлэгчдийн нэг болж, сургууль, эмнэлэг, зам, Чингис хаан олон улсын шинэ нисэх буудлыг санхүүжүүлсэн бөгөөд хоёр улс бие биенээ «стратегийн түнш» гэдэг. Олон мянган монгол оюутан, ажилчин Японд амьдарч, монгол бөхчүүд хорин жил сумод ноёлж байна.",
        ),
      ),
      note(bi("Ready to start speaking? Continue with Japanese for Beginners — A1.", "Ярьж эхлэхэд бэлэн үү? «Япон хэлний анхан шат — A1» сургалтаар үргэлжлүүлээрэй.")),
    ],
    vocabulary: [w("ゆうこう", "юүкоо", "friendship", "найрамдал"), w("がいこう", "гайкоо", "diplomacy", "дипломат харилцаа"), w("アニメ", "анимэ", "anime", "аниме"), w("みらい", "мирай", "future", "ирээдүй")],
    quiz: quiz([
      q("jt1", bi("Japan and Mongolia established diplomatic relations in…", "Япон, Монгол… онд дипломат харилцаа тогтоосон"), [bi("1972", "1972"), bi("1921", "1921"), bi("2000", "2000")], 0),
      q("jt2", bi("Today the Japanese emperor is…", "Өнөөдөр Японы эзэн хаан…"), [bi("a symbol of the state", "төрийн бэлгэ тэмдэг"), bi("the head of the army", "армийн тэргүүн"), bi("elected every four years", "дөрвөн жил тутам сонгогддог")], 0),
    ]),
  },
);

export const japaneseHistory: Course = {
  slug: "japanese-history-introduction",
  category: "japanese",
  subject: "ja",
  level: "Intro",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("Japanese History: An Introduction", "Японы түүхийн танилцуулга"),
  subtitle: bi("From shrines and samurai to the Mongol invasions and modern Japan.", "Бунхан, самурайгаас Монголын довтолгоо, орчин үеийн Япон хүртэл."),
  description: bi(
    "Six short lessons on Japanese history: early Japan, Shintō and the emperor, samurai and shōguns, the Mongol invasions of 1274 and 1281, Edo peace and the Meiji revolution, war, Khalkhyn Gol and recovery, and Japan and Mongolia today.",
    "Японы түүхийн зургаан богино хичээл: эртний Япон, шинто ба эзэн хаан, самурай ба шёогүн, 1274, 1281 оны Монголын довтолгоо, Эдогийн амар амгалан ба Мэйжигийн хувьсгал, дайн, Халх гол, сэргэлт, өнөөгийн Япон ба Монгол.",
  ),
  image: "/images/japanese/himeji-castle.jpg",
  imageAlt: bi("Himeji Castle", "Химэжи цайз"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Explain the roles of the emperor, the shōgun and the samurai", "Эзэн хаан, шёогүн, самурайн үүргийг тайлбарлах"),
    bi("Describe the Mongol invasions of Japan from both sides", "Монголын Япон руу хийсэн довтолгоог хоёр талаас нь тайлбарлах"),
    bi("Place the main events of Japanese history on a timeline", "Японы түүхийн гол үйл явдлыг цаг хугацааны дагуу байршуулах"),
  ],
  price: { usd: 15, mnt: 52000 },
  modules: [
    { slug: "emperors-and-samurai", number: 1, title: bi("Emperors and Samurai", "Эзэн хаад ба самурай"), summary: bi("Early Japan, the samurai and the Mongol invasions.", "Эртний Япон, самурай, Монголын довтолгоо."), lessons: [earlyJp, samuraiJp, mongolInvasions] },
    { slug: "modern-japan", number: 2, title: bi("Modern Japan", "Орчин үеийн Япон"), summary: bi("Edo, Meiji, war and Japan today.", "Эдо, Мэйжи, дайн, өнөөгийн Япон."), lessons: [edoJp, warJp, todayJp] },
  ] satisfies Module[],
};
