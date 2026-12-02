import type { Course, Lesson, Module } from "../types";
import { bi, ex, image, lesson, note, q, quiz, text, w } from "./build";

/*
 * Korean Culture and Customs (paid) and Korean History: An Introduction (free).
 * DRAFT CONTENT for Mongolian speakers. Mostly about South Korea, where learners are likely to go.
 */

// ---------- Culture ----------

const koreaGlance: Lesson = lesson(
  "korea-at-a-glance",
  bi("Korea at a glance", "Солонгос товчхон"),
  bi("Two Koreas, Seoul, and Mongolians in Korea.", "Хоёр Солонгос, Сөүл, Солонгос дахь монголчууд."),
  {
    minutes: 10,
    free: true,
    blocks: [
      image("/images/korean/bukchon.jpg", bi("Traditional hanok houses in Seoul", "Сөүлийн уламжлалт ханок байшингууд"), bi("Bukchon Hanok Village, Seoul. Photo: Wikimedia Commons, CC0.", "Сөүлийн Бүкчон ханок тосгон. Зураг: Wikimedia Commons, CC0.")),
      text(
        null,
        bi(
          "The Korean Peninsula has been divided since 1945 into North Korea and South Korea. South Korea (대한민국) has about 51 million people; half live in and around the capital, Seoul, one of the world's most connected cities.\n\nSouth Korea is home to one of the largest Mongolian communities abroad: tens of thousands of Mongolians study and work there, and direct flights from Ulaanbaatar take about three and a half hours. Korean companies, dramas and K-pop are a big part of life in Mongolia too.",
          "Солонгосын хойг 1945 оноос хойш Хойд Солонгос, Өмнөд Солонгос гэж хуваагдсан. Өмнөд Солонгос (대한민국) 51 орчим сая хүн амтай; тал хувь нь нийслэл Сөүл болон түүний орчимд амьдардаг бөгөөд Сөүл бол дэлхийн хамгийн дижитал хотуудын нэг.\n\nӨмнөд Солонгост гадаад дахь хамгийн том монгол нийгэмлэгийн нэг бий: хэдэн арван мянган монгол хүн тэнд суралцаж, ажилладаг бөгөөд Улаанбаатараас шууд нислэгээр гурав хагас цаг орчим нисдэг. Солонгос компани, драм, K-pop Монголын амьдралын ч томоохон хэсэг болжээ.",
        ),
      ),
    ],
    vocabulary: [w("서울", "сөүл", "Seoul", "Сөүл"), w("한국 사람", "хангүг сарам", "Korean person", "солонгос хүн"), w("대한민국", "дэханмингуг", "Republic of Korea", "Бүгд Найрамдах Солонгос Улс")],
    quiz: quiz([
      q("kg1", bi("Since when has Korea been divided?", "Солонгос хэзээнээс хуваагдсан бэ?"), [bi("1945", "1945"), bi("1392", "1392"), bi("1988", "1988")], 0),
      q("kg2", bi("The capital of South Korea is…", "Өмнөд Солонгосын нийслэл…"), [bi("Seoul", "Сөүл"), bi("Busan", "Пусан"), bi("Pyongyang", "Пхеньян")], 0),
    ]),
  },
);

const respectKo: Lesson = lesson(
  "age-respect-and-politeness",
  bi("Age, respect and politeness", "Нас, хүндлэл, эелдэг байдал"),
  bi("Bowing, two hands, titles and why age matters.", "Мэхийх, хоёр гар, цол хэргэм, нас яагаад чухал вэ."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Age and position shape how Koreans speak and act, much as in Mongolia. People often ask your age early so they know which level of politeness to use. Use the polite -요 form with anyone who isn't a close friend, and call older people or bosses by title, not first name: 선생님 (teacher), 사장님 (company head).\n\nBow slightly when greeting. Give and receive things with both hands, or with the right hand while the left touches your arm. Don't start eating before the oldest person at the table; when an elder pours you a drink, hold the glass with two hands, and turn your head a little away from them when you drink.",
          "Монголд байдагтай адил нас, албан тушаал солонгосчуудын ярих, биеэ авч явах байдлыг тодорхойлдог. Ямар түвшний хүндэтгэлийн хэлбэр хэрэглэхээ мэдэхийн тулд ихэвчлэн насыг эрт асуудаг. Дотны найзаас бусад бүх хүнтэй -요 хэлбэрээр ярьж, ахмад хүн, даргаа нэрээр нь биш цолоор нь дуудаарай: 선생님 (багш), 사장님 (компанийн дарга).\n\nМэндлэхдээ бага зэрэг мэхийнэ. Юмыг хоёр гараар, эсвэл баруун гараар өгч, зүүн гараараа баруун гараа түшнэ. Ширээний хамгийн ахмад хүнээс өмнө хоол идэж эхлэхгүй; ахмад хүн ундаа хийж өгвөл аягаа хоёр гараар барьж, уухдаа толгойгоо бага зэрэг хажуу тийш эргүүлнэ.",
        ),
      ),
      note(bi("Since 2023, South Korea officially uses international age (counted from 0 at birth), but you'll still hear the traditional “Korean age” in conversation.", "2023 оноос Өмнөд Солонгос олон улсын насыг (төрөхдөө 0 настай) албан ёсоор хэрэглэх болсон ч ярианд уламжлалт «солонгос нас»-ыг сонссоор байна.")),
    ],
    vocabulary: [w("나이", "наи", "age", "нас"), w("선배", "сонбэ", "senior (at school or work)", "ахлах (сургууль, ажилд)"), w("후배", "хубэ", "junior", "дүү (сургууль, ажилд)"), w("존댓말", "жондэнмал", "polite speech", "хүндэтгэлийн хэл")],
    examples: [ex("나이가 어떻게 되세요?", "наига оттокэ двэсэё?", "Та хэдэн настай вэ? (хүндэтгэлтэй)")],
    quiz: quiz([
      q("rk1", bi("When an elder pours you a drink, you…", "Ахмад хүн ундаа хийж өгвөл…"), [bi("hold the glass with two hands", "аягаа хоёр гараар барина"), bi("leave the glass on the table", "аягаа ширээн дээр орхино"), bi("pour it back", "буцааж асгана")], 0),
      q("rk2", bi("Why do Koreans ask your age early?", "Солонгосчууд яагаад насыг эрт асуудаг вэ?"), [bi("To know how politely to speak", "Хэр хүндэтгэлтэй ярихаа мэдэхийн тулд"), bi("To sell you something", "Ямар нэг юм зарахын тулд"), bi("It's rude, they never do", "Бүдүүлэг тул хэзээ ч асуудаггүй")], 0),
    ]),
  },
);

const holidaysKo: Lesson = lesson(
  "seollal-and-chuseok",
  bi("Seollal and Chuseok", "Соллаль ба Чусок"),
  bi("Lunar New Year, the harvest festival, and Korea's other holidays.", "Билгийн тооллын шинэ жил, ургацын баяр, бусад баяр."),
  {
    minutes: 12,
    blocks: [
      image("/images/korean/hanbok.jpg", bi("Hanbok, traditional Korean clothes", "Ханбок, солонгос уламжлалт хувцас"), bi("Hanbok in a shop window in Seoul. Photo: Wikimedia Commons, public domain.", "Сөүлийн дэлгүүрийн цонхон дахь ханбок. Зураг: Wikimedia Commons, нийтийн өмч.")),
      text(
        null,
        bi(
          "설날 (Seollal), the Lunar New Year, will feel familiar: it's close to our Tsagaan Sar. Families gather, often in hanbok; children make a deep New Year bow (세배) to elders and receive money and blessings; everyone eats rice-cake soup (떡국), and with it, traditionally, a year of age.\n\n추석 (Chuseok), in autumn, is the harvest festival: families visit their hometowns and ancestors' graves and make half-moon rice cakes (송편). Both holidays last about three days, and the roads are packed.\n\nOther days: Children's Day (5 May), Hangul Day (9 October), and Christmas, a couples' holiday in Korea.",
          "설날 (Соллаль) буюу билгийн тооллын шинэ жил танд танил санагдана: манай Цагаан сартай ойролцоо. Гэр бүлүүд ихэвчлэн ханбок өмсөн цуглардаг; хүүхдүүд ахмадууддаа шинэ жилийн гүн ёсолгоо (세배) хийж, мөнгө, ерөөл авдаг; бүгд тогоон боовтой шөл (떡국) иддэг бөгөөд уламжлал ёсоор үүнтэй хамт нэг нас нэмэгддэг.\n\n추석 (Чусок) намар болдог ургацын баяр: гэр бүлүүд төрсөн нутаг, өвөг дээдсийнхээ булшинд очиж, хагас сар хэлбэртэй будааны боов (송편) хийдэг. Хоёр баяр гурав орчим хоног үргэлжилж, замууд хөл хөдөлгөөн ихтэй байдаг.\n\nБусад өдрүүд: Хүүхдийн баяр (5-р сарын 5), Хангылын өдөр (10-р сарын 9), Солонгост хосуудын баяр болдог Зул сар.",
        ),
      ),
    ],
    vocabulary: [w("설날", "соллаль", "Lunar New Year", "Цагаан сар"), w("추석", "чусог", "Chuseok (harvest festival)", "Чусок (ургацын баяр)"), w("한복", "ханбог", "hanbok", "ханбок"), w("새해 복 많이 받으세요", "сэхэ бог мани бадысэё", "Happy New Year", "Шинэ оны мэнд")],
    examples: [ex("새해 복 많이 받으세요!", "сэхэ бог мани бадысэё!", "Шинэ оны мэнд хүргэе! (Их буян хүртээрэй)")],
    quiz: quiz([
      q("hk1", bi("Seollal is most like which Mongolian holiday?", "Соллаль монголын аль баяртай хамгийн төстэй вэ?"), [bi("Tsagaan Sar", "Цагаан сар"), bi("Naadam", "Наадам"), bi("Independence Day", "Тусгаар тогтнолын өдөр")], 0),
      q("hk2", bi("What do people eat at Seollal?", "Соллалиар юу иддэг вэ?"), [bi("rice-cake soup (떡국)", "тогоон боовтой шөл (떡국)"), bi("mooncakes", "сарны боов"), bi("turkey", "цацагт хяруул")], 0),
    ]),
  },
);

const tableKo: Lesson = lesson(
  "korean-food-and-table-manners",
  bi("Food and table manners", "Хоол ба ширээний ёс"),
  bi("Rice, kimchi and side dishes; spoons, chopsticks and elders.", "Будаа, кимчи, хачир; халбага, савх, ахмадууд."),
  {
    minutes: 11,
    blocks: [
      image("/images/korean/bibimbap.jpg", bi("Bibimbap with side dishes", "Хачиртай бибимбап"), bi("Bibimbap with radish kimchi. Photo: Wikimedia Commons, CC0.", "Улаан луувангийн кимчитэй бибимбап. Зураг: Wikimedia Commons, CC0.")),
      text(
        null,
        bi(
          "A Korean meal is rice, soup and many shared side dishes (반찬, banchan), which are refilled for free. Kimchi, fermented spicy cabbage, is on almost every table. Popular dishes: bibimbap, bulgogi (grilled beef), samgyeopsal (pork belly you grill at the table) and many kinds of noodles.\n\nKoreans eat rice with a spoon and use chopsticks for side dishes. Don't lift your rice bowl to your mouth, and as in China, don't stand chopsticks in rice. Wait for the eldest to start, and try not to leave before them.",
          "Солонгос зоог нь будаа, шөл, олон төрлийн хуваалцдаг хачир (반찬, банчан)-аас бүрддэг бөгөөд хачрыг үнэгүй нэмж өгдөг. Исгэсэн халуун ногоотой байцаа буюу кимчи бараг бүх ширээн дээр байдаг. Алдартай хоол: бибимбап, пулгоги (шарсан үхрийн мах), самгёпсаль (ширээн дээр шардаг гахайн өөх мах), олон төрлийн гоймон.\n\nСолонгосчууд будааг халбагаар, хачрыг савхаар иддэг. Будааны аягаа ам руугаа өргөхгүй, Хятадынх шиг савхаа будаанд босоо хатгахгүй. Хамгийн ахмад хүн эхлэхийг хүлээж, түүнээс өмнө босохгүй байхыг хичээгээрэй.",
        ),
      ),
    ],
    vocabulary: [w("반찬", "банчан", "side dishes", "хачир"), w("불고기", "пулгоги", "bulgogi (grilled beef)", "пулгоги (шарсан үхрийн мах)"), w("숟가락", "суткараг", "spoon", "халбага"), w("젓가락", "жоткараг", "chopsticks", "савх")],
    quiz: quiz([
      q("tk5", bi("Koreans eat rice with…", "Солонгосчууд будааг… иддэг"), [bi("a spoon", "халбагаар"), bi("their hands", "гараараа"), bi("a fork", "сэрээгээр")], 0),
      q("tk6", bi("Side dishes (반찬) are usually…", "Хачир (반찬)-ыг ихэвчлэн…"), [bi("shared and refilled for free", "хуваалцаж, үнэгүй нэмж өгдөг"), bi("very expensive", "маш үнэтэй"), bi("eaten last", "хамгийн сүүлд иддэг")], 0),
    ]),
  },
);

const lifeKo: Lesson = lesson(
  "study-work-and-daily-life-in-korea",
  bi("Study, work and daily life", "Сурлага, ажил, өдөр тутам"),
  bi("“Ppalli-ppalli”, recycling, the subway and working in Korea.", "«Ппалли-ппалли», хог ангилах, метро, Солонгост ажиллах."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "빨리빨리 (ppalli-ppalli, “quickly, quickly”) describes Korean life: fast internet, fast delivery of almost anything, late-night convenience stores and long working hours. At work, hierarchy matters: greet seniors first, and after-work dinners with colleagues (회식) are common.\n\nRubbish is sorted carefully: food waste, recyclables and general rubbish in special paid bags, with fines for mistakes. Learn your building's rules on day one.\n\nTo study or work, you'll need the right visa; universities often ask for a TOPIK certificate. Use only official channels for jobs: the Employment Permit System (EPS) is the government programme for workers from Mongolia.",
          "빨리빨리 (ппалли-ппалли, «хурдан, хурдан») нь солонгос амьдралыг илэрхийлдэг: хурдан интернэт, бараг бүх зүйлийн хурдан хүргэлт, шөнийн цагаар ажилладаг дэлгүүр, урт ажлын цаг. Ажил дээр шат дараалал чухал: ахлах хүмүүстэй түрүүлж мэндэлж, хамт олноороо ажлын дараа оройн хоол (회식) идэх нь түгээмэл.\n\nХогоо маш нарийн ангилдаг: хүнсний хог, дахин боловсруулах хог, энгийн хогийг тусгай төлбөртэй уутанд хийж, алдвал торгууль төлнө. Байрныхаа дүрмийг эхний өдрөөс сураарай.\n\nСуралцах, ажиллахын тулд зохих виз хэрэгтэй; их сургуулиуд ихэвчлэн TOPIK гэрчилгээ шаарддаг. Ажлын байрыг зөвхөн албан ёсны сувгаар хайгаарай: Хөдөлмөрийн зөвшөөрлийн систем (EPS) бол Монголоос ажилчин авдаг засгийн газрын хөтөлбөр.",
        ),
      ),
      note(bi("Korea's emergency numbers: 112 police, 119 fire and ambulance. 1345 is a help line for foreigners, with Mongolian interpreters.", "Солонгосын яаралтай тусламжийн дугаар: 112 цагдаа, 119 гал, түргэн тусламж. 1345 бол гадаадын иргэдэд зориулсан, монгол хэлмэрчтэй лавлах утас.")),
    ],
    vocabulary: [w("빨리빨리", "ппалли ппалли", "quickly, quickly", "хурдан хурдан"), w("회사", "хвэса", "company", "компани"), w("편의점", "пёнижом", "convenience store", "24 цагийн дэлгүүр"), w("쓰레기", "ссырэги", "rubbish", "хог")],
    quiz: quiz([
      q("lk1", bi("빨리빨리 means…", "빨리빨리 гэдэг нь…"), [bi("quickly, quickly", "хурдан хурдан"), bi("slowly", "удаан"), bi("thank you", "баярлалаа")], 0),
      q("lk2", bi("The help line for foreigners in Korea is…", "Солонгос дахь гадаадын иргэдийн лавлах утас…"), [bi("1345", "1345"), bi("911", "911"), bi("999", "999")], 0),
    ]),
  },
);

export const koreanCulture: Course = {
  slug: "korean-culture-and-customs",
  category: "korean",
  subject: "ko",
  level: "Intro",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("Korean Culture and Customs", "Солонгосын соёл, ёс заншил"),
  subtitle: bi("Age and respect, holidays, food and daily life in Korea.", "Нас ба хүндлэл, баяр, хоол, Солонгосын өдөр тутмын амьдрал."),
  description: bi(
    "What to know before you study, work or travel in Korea: the two Koreas and Seoul, why age and politeness matter, Seollal and Chuseok, table manners, and daily life from recycling rules to work culture. Short, practical lessons with the words you'll need.",
    "Солонгост суралцах, ажиллах, аялахаас өмнө мэдэх зүйлс: хоёр Солонгос ба Сөүл, нас, хүндэтгэл яагаад чухал вэ, Соллаль ба Чусок, ширээний ёс, хог ангилах дүрмээс ажлын соёл хүртэлх өдөр тутмын амьдрал. Хэрэгтэй үгтэй богино, практик хичээлүүд.",
  ),
  image: "/images/korean/bibimbap.jpg",
  imageAlt: bi("Bibimbap with side dishes", "Хачиртай бибимбап"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Show respect the Korean way, with the right words and gestures", "Зөв үг, дохио зангаагаар солонгос маягаар хүндлэл үзүүлэх"),
    bi("Know Seollal, Chuseok and other holidays", "Соллаль, Чусок болон бусад баярыг мэдэх"),
    bi("Eat and drink with good manners", "Ширээний ёсыг сахиж идэж, уух"),
    bi("Be ready for daily life, study and work in Korea", "Солонгост амьдрах, суралцах, ажиллахад бэлэн байх"),
  ],
  price: { usd: 15, mnt: 52000 },
  modules: [
    { slug: "people-and-manners", number: 1, title: bi("People and Manners", "Хүмүүс ба ёс зүй"), summary: bi("Korea today, age and respect.", "Өнөөгийн Солонгос, нас ба хүндлэл."), lessons: [koreaGlance, respectKo] },
    { slug: "celebrations-and-daily-life", number: 2, title: bi("Celebrations and Daily Life", "Баяр ёслол ба өдөр тутам"), summary: bi("Holidays, food and life in Korea.", "Баяр, хоол, Солонгос дахь амьдрал."), lessons: [holidaysKo, tableKo, lifeKo] },
  ] satisfies Module[],
};

// ---------- History ----------

const threeKingdoms: Lesson = lesson(
  "gojoseon-and-the-three-kingdoms",
  bi("Gojoseon and the Three Kingdoms", "Гожусон ба Гурван улс"),
  bi("Korea's founding legend and the kingdoms of Goguryeo, Baekje and Silla.", "Солонгосын үүслийн домог, Гогурё, Бэкже, Шилла улс."),
  {
    minutes: 10,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "Korean legend says the first kingdom, Gojoseon, was founded by Dangun in 2333 BC; 3 October, National Foundation Day, celebrates it.\n\nFrom around the first century BC, three kingdoms competed for the peninsula: Goguryeo in the north (its land reached deep into today's China), Baekje in the southwest and Silla in the southeast. Buddhism, writing in Chinese characters and fine crafts spread in this time. Silla, allied with Tang China, defeated its rivals and united most of the peninsula in 668.",
          "Солонгосын домогт өгүүлснээр анхны улс Гожусоныг МЭӨ 2333 онд Дангун байгуулсан; 10-р сарын 3-ны Улс үндэслэсний өдрөөр үүнийг тэмдэглэдэг.\n\nМЭӨ I зуун орчмоос хойгийн төлөө гурван улс өрсөлдөж байв: хойд зүгт Гогурё (нутаг нь өнөөгийн Хятадын гүнд хүрч байсан), баруун өмнөд хэсэгт Бэкже, зүүн өмнөд хэсэгт Шилла. Энэ үед Бурхны шашин, хятад ханзаар бичих бичиг, нарийн урлал дэлгэрсэн. Тан улстай холбоотон болсон Шилла өрсөлдөгчдөө ялж, 668 онд хойгийн ихэнхийг нэгтгэжээ.",
        ),
      ),
    ],
    vocabulary: [w("고구려", "гогурё", "Goguryeo", "Гогурё"), w("신라", "шилла", "Silla", "Шилла"), w("역사", "ёгса", "history", "түүх")],
    quiz: quiz([
      q("tk7", bi("Which kingdom united most of Korea in 668?", "668 онд аль улс Солонгосын ихэнхийг нэгтгэсэн бэ?"), [bi("Silla", "Шилла"), bi("Goguryeo", "Гогурё"), bi("Baekje", "Бэкже")], 0),
      q("tk8", bi("Korea's legendary founder is…", "Солонгосын домогт үндэслэгч…"), [bi("Dangun", "Дангун"), bi("Sejong", "Сэжун"), bi("Khubilai", "Хубилай")], 0),
    ]),
  },
);

const goryeo: Lesson = lesson(
  "goryeo-and-the-mongols",
  bi("Goryeo and the Mongols", "Гурё ба Монголчууд"),
  bi("The kingdom that gave Korea its name, and a century of Mongol ties.", "Солонгосын нэрийг өгсөн улс ба Монголтой зуун жилийн холбоо."),
  {
    minutes: 11,
    free: true,
    blocks: [
      image("/images/korean/donggwoldo.jpg", bi("A Joseon-era painting of royal palaces", "Жусон улсын үеийн ордны зураг"), bi("Donggwoldo, a 19th-century painting of Changdeokgung and Changgyeonggung palaces. Public domain.", "Чандогүн, Чангёнгүн ордныг дүрсэлсэн XIX зууны «Донгволдо» зураг. Нийтийн өмч.")),
      text(
        null,
        bi(
          "Goryeo (918–1392) gave Korea its name in other languages. It was famous for celadon pottery and for the Tripitaka Koreana, Buddhist scriptures carved on more than 80,000 wooden blocks, kept to this day at Haeinsa temple.\n\nFrom 1231 the Mongols invaded Goryeo several times. After decades of war, Goryeo became closely tied to the Yuan: Korean kings married Mongol princesses, and Mongol clothes and customs spread at court, while Korean fashions became popular in the Yuan capital. Korean still has words from this time. Mongolians call Korea Солонгос, and many believe the name comes from the солонго, the rainbow.",
          "Гурё улс (918–1392) Солонгост гадаад хэл дээрх нэрээ (Korea) өгсөн. Ногоон паалантай шаазан, мөн 80000 гаруй модон бар дээр сийлсэн Бурхны шашны судар «Трипитака Кореана»-гаараа алдартай бөгөөд уг барууд өдгөө Хэинса хийдэд хадгалагдаж байна.\n\n1231 оноос Монголчууд Гурёд хэд хэдэн удаа довтолсон. Олон арван жилийн дайны дараа Гурё Юань улстай нягт холбогдсон: солонгос хаад монгол гүнжтэй гэрлэж, ордонд монгол хувцас, ёс заншил дэлгэрч, харин Юань улсын нийслэлд солонгос загвар моодонд оржээ. Солонгос хэлэнд энэ үеийн үгс одоо ч бий. Монголчууд Солонгосыг Солонгос гэдэг бөгөөд энэ нэр солонгоос гаралтай гэж олон хүн үздэг.",
        ),
      ),
    ],
    vocabulary: [w("고려", "гурё", "Goryeo", "Гурё"), w("청자", "чонжа", "celadon", "ногоон паалантай шаазан"), w("몽골", "монгол", "Mongolia, Mongols", "Монгол")],
    quiz: quiz([
      q("gm1", bi("The name “Korea” comes from…", "«Korea» гэдэг нэр… -аас гаралтай"), [bi("Goryeo", "Гурё"), bi("Silla", "Шилла"), bi("Seoul", "Сөүл")], 0),
      q("gm2", bi("Under the Yuan, Korean kings often married…", "Юань улсын үед солонгос хаад ихэвчлэн… гэрлэдэг байв"), [bi("Mongol princesses", "монгол гүнжтэй"), bi("Japanese princesses", "япон гүнжтэй"), bi("no one", "хэнтэй ч")], 0),
    ]),
  },
);

const joseon: Lesson = lesson(
  "joseon-and-king-sejong",
  bi("Joseon and King Sejong", "Жусон ба Сэжун хаан"),
  bi("Five centuries of Joseon and the invention of Hangul.", "Жусон улсын таван зуун жил ба хангылын бүтээл."),
  {
    minutes: 10,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "The Joseon dynasty (1392–1897) ruled for five centuries from Seoul, with Confucian ideas shaping family, schools and government. Its greatest king, Sejong (reigned 1418–1450), supported science and in 1443 created Hangul; it was published in 1446. His face is on the 10,000-won note.\n\nJoseon survived Japanese invasions in the 1590s, led at sea by Admiral Yi Sun-sin and his “turtle ships”, and later closed itself to the outside world, earning the name “the Hermit Kingdom”.",
          "Жусон улс (1392–1897) Сөүлээс таван зууны турш засаглаж, Күнзийн үзэл гэр бүл, сургууль, төрийн тогтолцоонд нөлөөлж байв. Түүний хамгийн агуу хаан Сэжун (1418–1450 онд хаан ширээнд) шинжлэх ухааныг дэмжиж, 1443 онд хангылыг зохиож, 1446 онд нийтэд зарласан. Түүний хөрөг 10000 воны дэвсгэрт дээр бий.\n\nЖусон 1590-ээд онд Японы түрэмгийллийг адмирал И Сүнсин болон түүний «яст мэлхий хөлөг онгоц»-ны тусламжтай даван туулж, хожим гадаад ертөнцөөс өөрийгөө хаасан тул «Ганцаардмал хаант улс» гэж нэрлэгджээ.",
        ),
      ),
    ],
    vocabulary: [w("조선", "жусон", "Joseon", "Жусон"), w("세종대왕", "сэжун дэван", "King Sejong the Great", "Их Сэжун хаан"), w("한글", "хангыл", "Hangul", "хангыл")],
    quiz: quiz([
      q("js1", bi("Hangul was created in…", "Хангыл… онд бүтээгдсэн"), [bi("1443", "1443"), bi("1945", "1945"), bi("668", "668")], 0),
      q("js2", bi("Whose face is on the 10,000-won note?", "10000 воны дэвсгэрт дээр хэний хөрөг байдаг вэ?"), [bi("King Sejong", "Сэжун хаан"), bi("Dangun", "Дангун"), bi("Admiral Yi", "Адмирал И")], 0),
    ]),
  },
);

const divisionWar: Lesson = lesson(
  "colonial-rule-division-and-war",
  bi("Colonial rule, division and war", "Колоничлол, хуваагдал, дайн"),
  bi("1910, 1945 and the Korean War.", "1910, 1945 ба Солонгосын дайн."),
  {
    minutes: 10,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "Japan annexed Korea in 1910 and ruled it harshly until 1945; Koreans were pressed to use Japanese names and language, and many resisted, as in the independence movement of 1 March 1919.\n\nWhen Japan was defeated in 1945, the Soviet Union and the United States divided the peninsula at the 38th parallel. In 1948 two states were founded, and in 1950 the North invaded the South. The Korean War killed millions and ended in 1953 with an armistice, not a peace treaty. The border, the DMZ, still divides families today.",
          "Япон 1910 онд Солонгосыг өөртөө нэгтгэж, 1945 он хүртэл хатуу засаглалаар захирсан; солонгосчуудыг япон нэр, хэл хэрэглэхийг шахаж байсан бөгөөд 1919 оны 3-р сарын 1-ний тусгаар тогтнолын хөдөлгөөн зэргээр олон хүн эсэргүүцэж байв.\n\n1945 онд Япон ялагдахад Зөвлөлт Холбоот Улс, АНУ хойгийг 38-р өргөрөгөөр хуваасан. 1948 онд хоёр улс байгуулагдаж, 1950 онд Хойд нь Өмнөд рүү довтолжээ. Солонгосын дайнд сая сая хүн амь үрэгдэж, 1953 онд энхийн гэрээ биш, гал зогсоох хэлэлцээрээр төгсгөл болсон. Хил буюу DMZ өнөөдөр ч гэр бүлүүдийг тусгаарласаар байна.",
        ),
      ),
    ],
    vocabulary: [w("전쟁", "жонжэн", "war", "дайн"), w("독립", "дониб", "independence", "тусгаар тогтнол"), w("분단", "бундан", "division", "хуваагдал")],
    quiz: quiz([
      q("dw1", bi("The Korean War ended in 1953 with…", "Солонгосын дайн 1953 онд… -ээр төгссөн"), [bi("an armistice, not a peace treaty", "энхийн гэрээ биш, гал зогсоох хэлэлцээр"), bi("Korean reunification", "Солонгос нэгдсэнээр"), bi("Japanese rule", "Японы засаглалаар")], 0),
      q("dw2", bi("Japan ruled Korea from…", "Япон Солонгосыг… захирсан"), [bi("1910 to 1945", "1910–1945 онд"), bi("1392 to 1897", "1392–1897 онд"), bi("1950 to 1953", "1950–1953 онд")], 0),
    ]),
  },
);

const miracle: Lesson = lesson(
  "miracle-on-the-han-river",
  bi("The Miracle on the Han River", "Хан мөрний гайхамшиг"),
  bi("From poverty to a rich democracy in two generations.", "Хоёр үеийн дотор ядуурлаас баян ардчилсан улс хүртэл."),
  {
    minutes: 10,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "In the 1950s South Korea was one of the poorest countries in the world. Through hard work, education and exports, led by companies like Samsung, Hyundai and LG, it became one of the richest within two generations: the “Miracle on the Han River”.\n\nThe road to democracy was hard: after years of military rule, mass protests in 1987 won free presidential elections. The 1988 Seoul Olympics showed the new Korea to the world, and in the 2000s the “Korean wave” (한류) of dramas, films and K-pop spread its culture everywhere.",
          "1950-иад онд Өмнөд Солонгос дэлхийн хамгийн ядуу орнуудын нэг байлаа. Шаргуу хөдөлмөр, боловсрол, Samsung, Hyundai, LG зэрэг компаниудын тэргүүлсэн экспортын ачаар хоёр үеийн дотор хамгийн баян орнуудын нэг болсон нь «Хан мөрний гайхамшиг» юм.\n\nАрдчилал руу хүрэх зам хүнд байсан: олон жилийн цэргийн засаглалын дараа 1987 оны олон нийтийн жагсаалын үр дүнд ерөнхийлөгчийн чөлөөт сонгууль явагдсан. 1988 оны Сөүлийн олимп шинэ Солонгосыг дэлхийд таниулж, 2000-аад онд драм, кино, K-pop бүхий «солонгос давалгаа» (한류) соёлыг нь хаа сайгүй түгээжээ.",
        ),
      ),
    ],
    vocabulary: [w("한강", "ханган", "the Han River", "Хан мөрөн"), w("민주주의", "минжужуи", "democracy", "ардчилал"), w("한류", "халлю", "the Korean wave", "солонгос давалгаа")],
    quiz: quiz([
      q("mh1", bi("Free presidential elections were won by protests in…", "Ерөнхийлөгчийн чөлөөт сонгуулийг… оны жагсаал авчирсан"), [bi("1987", "1987"), bi("1945", "1945"), bi("2023", "2023")], 0),
      q("mh2", bi("The Seoul Olympics were held in…", "Сөүлийн олимп… онд болсон"), [bi("1988", "1988"), bi("1950", "1950"), bi("2008", "2008")], 0),
    ]),
  },
);

const koreaMongolia: Lesson = lesson(
  "korea-and-mongolia-today",
  bi("Korea and Mongolia today", "Өнөөгийн Солонгос ба Монгол"),
  bi("Diplomatic ties since 1990, and a living bridge of people.", "1990 оноос хойшх дипломат харилцаа, хүмүүсийн амьд гүүр."),
  {
    minutes: 9,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "Mongolia and South Korea established diplomatic relations in 1990, as Mongolia turned to democracy; Mongolia had recognised North Korea since 1948 and keeps relations with both.\n\nSince then, ties have grown fast: Korean is one of the most studied foreign languages in Mongolia, tens of thousands of Mongolians live in Korea, and Korean cafés, shops and dramas fill Ulaanbaatar. Many Koreans also visit Mongolia for its open steppe and night skies. Learning Korean opens this bridge to you.",
          "Монгол Улс ардчилал руу шилжих үед 1990 онд Өмнөд Солонгостой дипломат харилцаа тогтоосон; Монгол 1948 оноос Хойд Солонгосыг хүлээн зөвшөөрсөн бөгөөд хоёулантай нь харилцаатай.\n\nТэр цагаас хойш харилцаа хурдацтай хөгжсөн: солонгос хэл Монголд хамгийн их суралцдаг гадаад хэлний нэг болж, хэдэн арван мянган монгол хүн Солонгост амьдарч, солонгос кафе, дэлгүүр, драм Улаанбаатарыг дүүргэсэн. Олон солонгос хүн ч Монголын уудам тал, оддын тэнгэрийг үзэхээр ирдэг. Солонгос хэл сурснаар энэ гүүр танд нээгдэнэ.",
        ),
      ),
      note(bi("Ready to start speaking? Continue with Korean for Beginners — A1.", "Ярьж эхлэхэд бэлэн үү? «Солонгос хэлний анхан шат — A1» сургалтаар үргэлжлүүлээрэй.")),
    ],
    vocabulary: [w("관계", "гвангё", "relations", "харилцаа"), w("친구", "чингу", "friend", "найз"), w("유학", "юхаг", "studying abroad", "гадаадад суралцах")],
    quiz: quiz([
      q("km1", bi("Mongolia and South Korea established relations in…", "Монгол, Өмнөд Солонгос… онд харилцаа тогтоосон"), [bi("1990", "1990"), bi("1950", "1950"), bi("2010", "2010")], 0),
      q("km2", bi("Does Mongolia have relations with North Korea too?", "Монгол Хойд Солонгостой бас харилцаатай юу?"), [bi("Yes, since 1948", "Тийм, 1948 оноос"), bi("No, never", "Үгүй, хэзээ ч")], 0),
    ]),
  },
);

export const koreanHistory: Course = {
  slug: "korean-history-introduction",
  category: "korean",
  subject: "ko",
  level: "Intro",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("Korean History: An Introduction", "Солонгосын түүхийн танилцуулга"),
  subtitle: bi("From the Three Kingdoms to K-pop, and Korea's ties with Mongolia. Free.", "Гурван улсаас K-pop хүртэл, Солонгос ба Монголын холбоо. Үнэгүй."),
  description: bi(
    "Six short lessons on Korean history: the Three Kingdoms, Goryeo and its century of ties with the Mongols, Joseon and the invention of Hangul, colonial rule, division and war, the Miracle on the Han River, and Korea and Mongolia today. Every lesson is free.",
    "Солонгосын түүхийн зургаан богино хичээл: Гурван улс, Гурё ба түүний Монголтой зуун жилийн холбоо, Жусон ба хангылын бүтээл, колоничлол, хуваагдал ба дайн, Хан мөрний гайхамшиг, өнөөгийн Солонгос ба Монгол. Бүх хичээл үнэгүй.",
  ),
  image: "/images/korean/donggwoldo.jpg",
  imageAlt: bi("A Joseon-era painting of royal palaces", "Жусон улсын үеийн ордны зураг"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Place Korea's main kingdoms on a timeline", "Солонгосын гол улсуудыг цаг хугацааны дагуу байршуулах"),
    bi("Explain the historic links between Korea and the Mongols", "Солонгос ба Монголын түүхэн холбоог тайлбарлах"),
    bi("Describe how modern South Korea came to be", "Орчин үеийн Өмнөд Солонгос хэрхэн бүрэлдсэнийг тайлбарлах"),
  ],
  price: null,
  modules: [
    { slug: "kingdoms", number: 1, title: bi("Kingdoms", "Хаант улсууд"), summary: bi("The Three Kingdoms, Goryeo and Joseon.", "Гурван улс, Гурё, Жусон."), lessons: [threeKingdoms, goryeo, joseon] },
    { slug: "modern-korea", number: 2, title: bi("Modern Korea", "Орчин үеийн Солонгос"), summary: bi("War, recovery and Korea and Mongolia today.", "Дайн, сэргэлт, өнөөгийн Солонгос ба Монгол."), lessons: [divisionWar, miracle, koreaMongolia] },
  ] satisfies Module[],
};
