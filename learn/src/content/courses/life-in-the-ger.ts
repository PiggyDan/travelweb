import type { Course, Module } from "../types";
import { bi, image, lesson, note, q, quiz, text, youtube } from "./build";

/*
 * Life in the Ger: Customs and Etiquette.
 * DRAFT CONTENT for review. Customs vary between regions and families; the text describes the
 * widely shared ones and says so.
 */

const theGer = lesson(
  "the-ger",
  bi("The ger: a home that moves", "Гэр: нүүдэг орон байр"),
  bi("How a ger is built and how its space is arranged.", "Гэрийг хэрхэн барьдаг, дотоод орон зай нь хэрхэн хуваагддаг вэ."),
  {
    minutes: 10,
    free: true,
    blocks: [
      image("/images/ger-terelj.jpg", bi("A ger on the steppe in Terelj", "Тэрэлжийн тал дахь гэр")),
      text(
        bi("Built to move", "Нүүхэд зориулсан"),
        bi(
          "A ger is a round tent of wooden lattice walls (хана), roof poles (уни) and a crown ring at the top (тооно), held up by two central pillars (багана) and covered with layers of felt and canvas. A family can take it down and put it up again in a few hours, which is why it suits a life of moving between seasonal pastures.\n\nThe stove stands in the centre, under the crown, and its chimney rises through the toono.",
          "Гэр бол модон хана, уни, оройн тооно бүхий дугуй орон байр бөгөөд голын хоёр багана тулж, эсгий, даавуун бүрээсээр хучдаг. Айл түүнийг хэдхэн цагт буулгаж, дахин барьж чаддаг тул улирлын бэлчээр сэлгэн нүүдэг амьдралд тохирдог.\n\nГолд нь тоононы доор зуух байрлаж, яндан нь тооноор гардаг.",
        ),
      ),
      text(
        bi("Every place has a meaning", "Газар бүр утгатай"),
        bi(
          "The door traditionally faces south. The back of the ger, opposite the door (хоймор), is the place of honour: elders and respected guests sit there, near the family altar. As you enter, the left-hand (west) side is traditionally the men's side, where saddles and tools are kept, and the right-hand (east) side is the women's side, with the kitchen things.\n\nFamilies differ, but knowing this layout tells you where to sit and where not to wander.",
          "Гэрийн хаалга уламжлал ёсоор урагш хардаг. Хаалганы эсрэг талын гэрийн гүн буюу хоймор бол хүндэт газар: ахмад настан, хүндэт зочид гэрийн тахилын ширээний дэргэд тэнд суудаг. Орж ирэхэд зүүн гар тал (баруун тал) уламжлал ёсоор эрэгтэй талд эмээл, багаж хэрэгсэл хадгалж, баруун гар тал (зүүн тал) эмэгтэй талд гал тогооны хэрэглэл байдаг.\n\nАйл бүр өөр ч энэ зохион байгуулалтыг мэдвэл хаана суух, хаагуур явахгүй байхаа ойлгоно.",
        ),
      ),
    ],
    vocabulary: [
      { mn: "гэр", latin: "ger", en: "ger, home" },
      { mn: "тооно", latin: "toono", en: "crown ring at the top" },
      { mn: "багана", latin: "bagana", en: "the two central pillars" },
      { mn: "хоймор", latin: "khoimor", en: "the back of the ger, place of honour" },
    ],
    media: [
      youtube("WJa3ebrzfdE", bi("Traditional craftsmanship of the Mongol Ger and its customs (UNESCO)", "Монгол гэрийн уламжлалт урлал, ёс заншил (ЮНЕСКО)"), "UNESCO"),
    ],
    quiz: quiz([
      q("g1", bi("Which way does a ger door usually face?", "Гэрийн хаалга ихэвчлэн аль зүг рүү хардаг вэ?"), [bi("North", "Хойд"), bi("South", "Өмнөд"), bi("West", "Баруун")], 1),
      q("g2", bi("What is the хоймор?", "Хоймор гэж юу вэ?"), [bi("The place of honour at the back", "Гэрийн гүн дэх хүндэт газар"), bi("The door", "Хаалга"), bi("The stove", "Зуух")], 0),
    ]),
  },
);

const arriving = lesson(
  "arriving-and-entering",
  bi("Arriving and entering", "Ирэх ба гэрт орох"),
  bi("“Hold the dog!”, the threshold and moving clockwise.", "«Нохой хорио!», босго ба нарны зүгээр явах."),
  {
    minutes: 10,
    blocks: [
      text(
        bi("Before you reach the door", "Хаалга руу очихоос өмнө"),
        bi(
          "Many herding families keep guard dogs. When you approach a ger, stop at a distance and call out “Нохой хорио!” (Nokhoi khorio — “hold the dog”). Someone will come out, calm the dog and invite you in. Don't walk straight up to the door unannounced.",
          "Олон малчин айл хотын нохой тэжээдэг. Гэрт ойртохдоо зайтай зогсоод «Нохой хорио!» гэж дуудаарай. Хэн нэгэн гарч ирж нохойг тайвшруулаад таныг урина. Мэдэгдэлгүйгээр шууд хаалга руу бүү очоорой.",
        ),
      ),
      text(
        bi("Crossing the threshold", "Босго алхах"),
        bi(
          "Step over the threshold (босго), never on it — standing on the threshold is considered very bad luck. Inside, move clockwise, in the direction the sun travels: go left, towards the west side, and around. Don't walk between the two central pillars, and don't lean on them.\n\nWait to be shown where to sit. A guest is usually seated on the west side or towards the back.",
          "Босгыг алхаарай, хэзээ ч дээр нь бүү гишгээрэй — босгон дээр зогсох нь маш муу ёр гэж үздэг. Дотор нарны зүгээр — нар явдаг чиглэлээр — зүүн гар тийш, баруун тал руу эргэж явна. Хоёр баганын дундуур бүү гараарай, түшиж ч болохгүй.\n\nХаана суухыг заатал хүлээгээрэй. Зочныг ихэвчлэн баруун талд эсвэл хоймор руу суулгадаг.",
        ),
      ),
    ],
    vocabulary: [
      { mn: "Нохой хорио!", latin: "Nokhoi khorio!", en: "Hold the dog!" },
      { mn: "босго", latin: "bosgo", en: "threshold" },
      { mn: "Сайн байна уу?", latin: "Sain baina uu?", en: "Hello, how are you?" },
    ],
    quiz: quiz([
      q("a1", bi("What do you call out as you approach a ger?", "Гэрт ойртохдоо юу гэж дуудах вэ?"), [bi("Нохой хорио!", "Нохой хорио!"), bi("Баяртай!", "Баяртай!"), bi("Баярлалаа!", "Баярлалаа!")], 0),
      q("a2", bi("What must you never do with the threshold?", "Босгыг юу хийж болохгүй вэ?"), [bi("Step on it", "Дээр нь гишгэх"), bi("Step over it", "Алхах"), bi("Look at it", "Харах")], 0),
      q("a3", bi("Which way do you move inside a ger?", "Гэрт аль чиглэлд явах вэ?"), [bi("Clockwise", "Нарны зүгээр"), bi("Anticlockwise", "Нарны эсрэг"), bi("Straight to the back", "Шууд хоймор руу")], 0),
    ]),
  },
);

const hospitality = lesson(
  "tea-food-and-hospitality",
  bi("Tea, food and hospitality", "Цай, хоол, зочломтгой ёс"),
  bi("Milk tea, the right hand and the snuff bottle.", "Сүүтэй цай, баруун гар, хөөрөг."),
  {
    minutes: 12,
    blocks: [
      text(
        bi("The first bowl of tea", "Анхны аяга цай"),
        bi(
          "Almost every visit begins with a bowl of salty milk tea (сүүтэй цай), often with dairy foods such as dried curds (ааруул) or cream (өрөм). Accept the bowl with your right hand, or with both hands, and support your right elbow with your left hand as a sign of respect. Take at least a sip — refusing outright is impolite. If you don't want more, leave some in the bowl rather than turning it down.\n\nIn summer you may be offered airag, fermented mare's milk. A small taste is a gracious answer if you're unsure.",
          "Бараг бүх айлчлал давстай сүүтэй цайгаар, ихэвчлэн ааруул, өрөм зэрэг цагаан идээтэй эхэлдэг. Аягыг баруун гараараа эсвэл хоёр гараараа авч, хүндэтгэлийн шинжээр зүүн гараараа баруун тохойгоо тулаарай. Ядаж нэг балгаарай — шууд татгалзах нь эелдэг бус. Дахиж уухыг хүсэхгүй бол татгалзахын оронд аяганд жаахан үлдээгээрэй.\n\nЗун айраг буюу исгэсэн гүүний сүүгээр дайлж магадгүй. Эргэлзэж байвал бага зэрэг амсах нь эелдэг хариу болно.",
        ),
      ),
      text(
        bi("The snuff bottle", "Хөөрөг"),
        bi(
          "Older men often greet each other by exchanging snuff bottles (хөөрөг). If one is offered to you, take it in your right hand, open it slightly, smell it or take a pinch, close it and hand it back the same way. You don't need to use the snuff — the exchange itself is the greeting.",
          "Ахмад эрчүүд ихэвчлэн хөөрөг солилцож мэндэлдэг. Танд хөөрөг барьвал баруун гараараа аваад, бага зэрэг онгойлгож үнэрлэх эсвэл чимх аваад, таглаад, мөн адил буцааж өгөөрэй. Хөөргөө заавал татах шаардлагагүй — солилцох нь өөрөө мэндчилгээ юм.",
        ),
      ),
    ],
    vocabulary: [
      { mn: "сүүтэй цай", latin: "süütei tsai", en: "milk tea" },
      { mn: "айраг", latin: "airag", en: "fermented mare's milk" },
      { mn: "хөөрөг", latin: "khöörög", en: "snuff bottle" },
      { mn: "Баярлалаа", latin: "Bayarlalaa", en: "Thank you" },
    ],
    quiz: quiz([
      q("t1", bi("Which hand do you use to accept tea?", "Цайг аль гараараа авах вэ?"), [bi("The right hand", "Баруун гараараа"), bi("The left hand", "Зүүн гараараа"), bi("Either, it doesn't matter", "Аль ч хамаагүй")], 0),
      q("t2", bi("What should you do if you don't want more tea?", "Дахиж цай уухыг хүсэхгүй бол яах вэ?"), [bi("Leave a little in the bowl", "Аяганд жаахан үлдээх"), bi("Turn the bowl upside down", "Аягыг хөмрөх"), bi("Refuse firmly", "Хатуу татгалзах")], 0),
    ]),
  },
);

const avoid = lesson(
  "things-to-avoid",
  bi("Things to avoid", "Цээрлэх зүйлс"),
  bi("Fire, feet, hats and other everyday taboos.", "Гал, хөл, малгай болон өдөр тутмын бусад цээр."),
  {
    minutes: 10,
    blocks: [
      text(
        bi("Respect the fire", "Галыг хүндэтлэх"),
        bi(
          "The hearth is the heart of the home. Never throw rubbish into the stove, never pour water or milk on the fire, and never point a knife or other sharp object towards it. Don't point your feet at the fire, the altar or other people — sit with your feet tucked or pointing towards the door.",
          "Гал голомт бол гэрийн зүрх. Зууханд хог хэзээ ч бүү хаяарай, гал руу ус, сүү бүү асгаарай, хутга зэрэг иртэй зүйлийг гал руу бүү чиглүүлээрэй. Хөлөө гал, тахилын ширээ, хүмүүс рүү бүү жийгээрэй — хөлөө нугалж эсвэл хаалга руу чиглүүлж суугаарай.",
        ),
      ),
      text(
        bi("Small things that matter", "Чухал жижиг зүйлс"),
        bi(
          "Don't whistle inside a ger. Don't touch other people's hats, and never step over one — a hat is treated with great respect. If you accidentally touch someone's foot with yours, shake their hand straight away: it is a quick, friendly way of saying “no quarrel between us”. Ask before taking photographs of people or of the altar.",
          "Гэрт исгэрч болохгүй. Бусдын малгайд бүү хүрээрэй, дээгүүр нь хэзээ ч бүү алхаарай — малгайг их хүндэлдэг. Санамсаргүй хүний хөлд хөлөөрөө хүрвэл тэр даруй гар барина: энэ нь «бидний хооронд хэрүүл байхгүй» гэсэн найрсаг заншил. Хүн эсвэл тахилын ширээний зураг авахаасаа өмнө асуугаарай.",
        ),
      ),
    ],
    quiz: quiz([
      q("x1", bi("What should you never put into the stove?", "Зууханд юу хэзээ ч хийж болохгүй вэ?"), [bi("Rubbish", "Хог"), bi("Wood the family adds", "Айлын нэмдэг түлээ"), bi("Nothing — anything goes", "Юу ч хамаагүй")], 0),
      q("x2", bi("You accidentally touch someone's foot with yours. What do you do?", "Санамсаргүй хүний хөлд хүрвэл яах вэ?"), [bi("Shake their hand", "Гар барих"), bi("Apologise and leave", "Уучлал гуйгаад гарах"), bi("Ignore it", "Тоохгүй байх")], 0),
      q("x3", bi("Where should your feet point when you sit?", "Суухдаа хөлөө хаашаа чиглүүлэх вэ?"), [bi("Towards the fire", "Гал руу"), bi("Towards the door, or tucked in", "Хаалга руу, эсвэл нугалж"), bi("Towards the altar", "Тахилын ширээ рүү")], 1),
    ]),
  },
);

const gifts = lesson(
  "gifts-and-goodbyes",
  bi("Gifts and goodbyes", "Бэлэг ба салах ёс"),
  bi("What to bring, the blue hadag, and leaving well.", "Юу авчрах, хөх хадаг, сайхан салах ёс."),
  {
    minutes: 8,
    blocks: [
      text(
        null,
        bi(
          "Guests usually bring a small gift: sweets, biscuits, tea, fruit, or something practical from home. Hand it over with your right hand. On formal occasions gifts are offered on a silk scarf called a хадаг, most often blue, the colour of the eternal sky.\n\nWhen you leave, there is no need for a long goodbye. Thank your hosts (“Баярлалаа”), step over the threshold again on the way out, and remember that you will often be invited to come back.",
          "Зочид ихэвчлэн жижиг бэлэг авчирдаг: чихэр, жигнэмэг, цай, жимс, эсвэл гэрээсээ хэрэгтэй зүйл. Баруун гараараа өгөөрэй. Ёслолын үед бэлгийг ихэвчлэн мөнх тэнгэрийн өнгө болох хөх хадаг дээр тавьж барьдаг.\n\nГарахдаа урт салах ёс шаардлагагүй. Гэрийн эздэд «Баярлалаа» гэж талархаад, гарахдаа дахин босгыг алхаарай, таныг дахин ирээрэй гэж урих нь олонтаа.",
        ),
      ),
      note(
        bi(
          "Customs differ between regions and families. When in doubt, watch what your hosts do and follow their lead — a respectful guest is always forgiven small mistakes.",
          "Ёс заншил нутаг, айл бүрт өөр. Эргэлзвэл гэрийн эзэд юу хийж байгааг ажиглаад дагаарай — хүндэтгэлтэй зочны жижиг алдааг үргэлж уучилдаг.",
        ),
      ),
    ],
    vocabulary: [
      { mn: "хадаг", latin: "khadag", en: "ceremonial silk scarf" },
      { mn: "бэлэг", latin: "beleg", en: "gift" },
      { mn: "Баяртай", latin: "Bayartai", en: "Goodbye" },
    ],
    quiz: quiz([
      q("f1", bi("What colour is the хадаг most often?", "Хадаг ихэвчлэн ямар өнгөтэй вэ?"), [bi("Blue", "Хөх"), bi("Red", "Улаан"), bi("Black", "Хар")], 0),
      q("f2", bi("Which hand do you use to give a gift?", "Бэлгийг аль гараараа өгөх вэ?"), [bi("The right hand", "Баруун гараараа"), bi("The left hand", "Зүүн гараараа")], 0),
    ]),
  },
);

const modules: Module[] = [
  {
    slug: "inside-the-ger",
    number: 1,
    title: bi("Inside the ger", "Гэрийн дотор"),
    summary: bi("The home itself and how to enter it.", "Гэр өөрөө ба түүнд хэрхэн орох вэ."),
    lessons: [theGer, arriving],
  },
  {
    slug: "being-a-good-guest",
    number: 2,
    title: bi("Being a good guest", "Сайн зочин байх"),
    summary: bi("Tea, taboos, gifts and goodbyes.", "Цай, цээр, бэлэг, салах ёс."),
    lessons: [hospitality, avoid, gifts],
  },
];

export const lifeInTheGer: Course = {
  slug: "life-in-the-ger",
  category: "culture",
  level: "Intro",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("Life in the Ger: Customs and Etiquette", "Гэрийн ёс заншил"),
  subtitle: bi("What to do, and what not to do, as a guest in a Mongolian home.", "Монгол айлд зочлохдоо баримтлах ёс жаяг."),
  description: bi(
    "Everything a visitor needs before staying with a Mongolian family: how a ger is arranged, how to arrive and enter, tea and hospitality, the everyday taboos, and how to give gifts and say goodbye. Short, practical and easy to remember.",
    "Монгол айлд зочлохоос өмнө мэдэх ёстой бүхэн: гэрийн зохион байгуулалт, хэрхэн ирж орох, цай ба зочломтгой ёс, өдөр тутмын цээр, бэлэг өгөх, салах ёс. Богино, практик, санахад хялбар.",
  ),
  image: "/images/ger-terelj.jpg",
  imageAlt: bi("A ger on the steppe", "Тал дахь гэр"),
  teachingLanguages: ["en", "mn"],
  instructor: null,
  outcomes: [
    bi("Name the parts of a ger and know where guests sit", "Гэрийн хэсгүүдийг нэрлэж, зочин хаана суухыг мэдэх"),
    bi("Arrive, enter and move inside a ger the respectful way", "Гэрт хүндэтгэлтэйгээр ирж, орж, дотор явах"),
    bi("Accept tea, food and the snuff bottle correctly", "Цай, хоол, хөөргийг зөв хүлээн авах"),
    bi("Avoid the common taboos, and give gifts and say goodbye well", "Түгээмэл цээрээс зайлсхийж, бэлэг өгч, сайхан салах ёс гүйцэтгэх"),
  ],
  price: { usd: 15, mnt: 52000 },
  modules,
};
