import type { Course, Module } from "../types";
import { bi, image, lesson, note, q, quiz, text } from "./build";

/*
 * Mongolian History: An Introduction. FREE course.
 * DRAFT CONTENT for review by a historian. Dates are those generally given in standard histories;
 * where sources differ (for example Temüjin's birth year) the text says "about".
 */

const steppeEmpires = lesson(
  "the-first-steppe-empires",
  bi("The first steppe empires", "Талын анхны эзэнт гүрнүүд"),
  bi("Xiongnu, Türks and Uyghurs: the peoples who ruled the steppe before the Mongols.", "Хүннү, Түрэг, Уйгур: монголчуудаас өмнө талыг захирсан ард түмэн."),
  {
    minutes: 12,
    free: true,
    blocks: [
      image("/images/riders-steppe.jpg", bi("Riders crossing the steppe", "Тал гатлах морьтнууд")),
      text(
        bi("A land made for horsemen", "Морьтны нутаг"),
        bi(
          "For thousands of years the grasslands of what is now Mongolia have been home to herders who moved with their animals. Mounted, mobile and skilled with the bow, these peoples formed some of the largest states the world has seen.",
          "Мянга мянган жилийн турш өнөөгийн Монголын тал нутагт малаа дагаж нүүдэг малчид амьдарсаар ирсэн. Морьтой, хөдөлгөөнтэй, нум сумд мэргэн эдгээр ард түмэн дэлхийн түүхэн дэх хамгийн том улсуудын заримыг байгуулжээ.",
        ),
      ),
      text(
        bi("Xiongnu, Türks and Uyghurs", "Хүннү, Түрэг, Уйгур"),
        bi(
          "The Xiongnu (Хүннү) built the first great steppe empire around 209 BC under Modu Chanyu, and rivalled Han China for centuries. Later the Türk khaganates (6th–8th centuries) ruled from the Orkhon Valley, where their stone inscriptions — among the oldest Turkic writing — still stand. The Uyghur Khaganate (744–840) followed, with its capital at Khar Balgas, also in the Orkhon Valley.\n\nThe Orkhon Valley kept drawing rulers: centuries later the Mongols built their capital, Kharkhorum, there too.",
          "Хүннү нар МЭӨ 209 оны орчим Модун шаньюйн удирдлагаар талын анхны их гүрнийг байгуулж, олон зууны турш Хань улстай өрсөлдсөн. Дараа нь Түрэгийн хаант улсууд (VI–VIII зуун) Орхоны хөндийгөөс захирч байсан бөгөөд түрэг бичгийн хамгийн эртний дурсгалын нэг болох тэдний хадны бичээс одоо ч бий. Түүний дараа Уйгурын хаант улс (744–840) Орхоны хөндий дэх Хар балгас нийслэлтэйгээр оршин тогтножээ.\n\nОрхоны хөндий хаадыг татсаар ирсэн: хэдэн зууны дараа монголчууд Хархорум нийслэлээ мөн энд байгуулсан.",
        ),
      ),
    ],
    quiz: quiz([
      q("s1", bi("Which people built the first great steppe empire?", "Талын анхны их гүрнийг аль ард түмэн байгуулсан бэ?"), [bi("The Xiongnu", "Хүннү"), bi("The Uyghurs", "Уйгур"), bi("The Manchus", "Манж")], 0),
      q("s2", bi("Which valley held the capitals of several steppe empires?", "Аль хөндийд талын хэд хэдэн гүрний нийслэл байсан бэ?"), [bi("The Orkhon Valley", "Орхоны хөндий"), bi("The Gobi", "Говь"), bi("Khuvsgul", "Хөвсгөл")], 0),
    ]),
  },
);

const chinggis = lesson(
  "chinggis-khaan",
  bi("Chinggis Khaan and the Mongol Empire", "Чингис хаан ба Их Монгол Улс"),
  bi("From the boy Temüjin to the founder of the largest land empire in history.", "Тэмүжин хүүгээс түүхэн дэх хамгийн том хуурай газрын эзэнт гүрнийг үндэслэгч хүртэл."),
  {
    minutes: 15,
    free: true,
    blocks: [
      text(
        bi("Temüjin", "Тэмүжин"),
        bi(
          "Temüjin was born in about 1162 near the Onon river in today's Khentii province. His father was poisoned when he was a boy, and his family lived through years of hardship. Through alliances, loyalty and skill in war he united the Mongol and neighbouring tribes.\n\nIn 1206 a great assembly (хуралдай) proclaimed him Chinggis Khaan, ruler of the Great Mongol State (Их Монгол Улс).",
          "Тэмүжин 1162 оны орчим өнөөгийн Хэнтий аймгийн нутаг Онон голын хөвөөнд төржээ. Бага байхад нь эцгийг нь хорлон алж, гэр бүл нь олон жил зовлон туулсан. Холбоотон, үнэнч байдал, дайны ур чадвараараа тэрээр монгол болон хөрш овог аймгуудыг нэгтгэсэн.\n\n1206 онд Их хуралдай түүнийг Их Монгол Улсын эзэн Чингис хаан хэмээн өргөмжилжээ.",
        ),
      ),
      text(
        bi("How the empire was run", "Эзэнт гүрнийг хэрхэн удирдаж байсан бэ"),
        bi(
          "Chinggis Khaan organised his people into units of tens, hundreds and thousands, promoted commanders by merit, and issued a body of law known as the Great Yasa. A relay of postal stations (өртөө) carried messages across vast distances, and merchants travelled the Silk Road under Mongol protection.\n\nHe died in 1227. His son Ögedei made Kharkhorum the imperial capital, and under his grandsons the empire stretched from Korea to Eastern Europe.",
          "Чингис хаан ард олноо арав, зуу, мянгатаар зохион байгуулж, жанждыг гавьяагаар нь дэвшүүлж, Их засаг хэмээх хуулийг гаргасан. Өртөөний харилцаа алс зайд мэдээ хүргэж, худалдаачид монголын хамгаалалт дор Торгоны замаар аялдаг байв.\n\nТэрээр 1227 онд таалал төгсөв. Хүү Өгөдэй нь Хархорумыг эзэнт гүрний нийслэл болгож, ач нарын үед эзэнт гүрэн Солонгосоос Зүүн Европ хүртэл үргэлжилжээ.",
        ),
      ),
      note(
        bi(
          "Chinggis Khaan is honoured in Mongolia as the father of the nation. His image is on the banknotes, and the main airport carries his name.",
          "Чингис хааныг Монголд үндэстний эцэг хэмээн хүндэтгэдэг. Түүний хөрөг мөнгөн тэмдэгт дээр бий бөгөөд төв нисэх буудал түүний нэрээр нэрлэгддэг.",
        ),
      ),
    ],
    quiz: quiz([
      q("c1", bi("In which year was Temüjin proclaimed Chinggis Khaan?", "Тэмүжинг хэдэн онд Чингис хаан хэмээн өргөмжилсөн бэ?"), [bi("1162", "1162"), bi("1206", "1206"), bi("1227", "1227")], 1),
      q("c2", bi("What were the өртөө?", "Өртөө гэж юу байсан бэ?"), [bi("Postal relay stations", "Шуудан харилцааны буудлууд"), bi("Tax offices", "Татварын газар"), bi("Temples", "Сүм хийд")], 0),
      q("c3", bi("Who made Kharkhorum the imperial capital?", "Хархорумыг эзэнт гүрний нийслэл болгосон хэн бэ?"), [bi("Ögedei", "Өгөдэй"), bi("Kublai", "Хубилай"), bi("Modu Chanyu", "Модун шаньюй")], 0),
    ]),
  },
);

const empireDivides = lesson(
  "the-empire-divides",
  bi("The empire divides", "Эзэнт гүрэн задрах нь"),
  bi("Four great khanates, the Yuan dynasty and the return to the steppe.", "Дөрвөн их улс, Юань гүрэн ба тал руугаа буцсан нь."),
  {
    minutes: 12,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "By the 1260s the empire had grown too large for one ruler and divided into four great khanates: the Golden Horde in the west, the Chagatai Khanate in Central Asia, the Ilkhanate in Persia, and the Yuan dynasty in China and Mongolia, founded by Kublai Khaan in 1271.\n\nIn 1368 the Yuan lost China to the Ming and the Mongol court withdrew to the steppe. Historians call the period that followed the Northern Yuan: a time of rival khans, and of attempts — like that of Queen Mandukhai and Dayan Khaan around 1500 — to unite the Mongols again.",
          "1260-аад он гэхэд эзэнт гүрэн нэг эзэнд хэт томдож, дөрвөн их улсад хуваагджээ: баруунд Алтан Орд, Төв Азид Цагаадайн улс, Персэд Ил хаант улс, Хятад, Монголд 1271 онд Хубилай хааны байгуулсан Юань улс.\n\n1368 онд Юань улс Хятадыг Мин улсад алдаж, Монголын ордон тал нутаг руугаа буцжээ. Түүнээс хойших үеийг түүхчид Умард Юань гэдэг: өрсөлдөгч хаадын, мөн 1500 оны орчим Мандухай хатан, Даян хаан нарын адил монголчуудыг дахин нэгтгэх оролдлогын үе.",
        ),
      ),
    ],
    quiz: quiz([
      q("e1", bi("Who founded the Yuan dynasty?", "Юань улсыг хэн байгуулсан бэ?"), [bi("Kublai Khaan", "Хубилай хаан"), bi("Ögedei", "Өгөдэй"), bi("Dayan Khaan", "Даян хаан")], 0),
      q("e2", bi("When did the Yuan lose China?", "Юань улс Хятадыг хэзээ алдсан бэ?"), [bi("1271", "1271"), bi("1368", "1368"), bi("1691", "1691")], 1),
    ]),
  },
);

const buddhismQing = lesson(
  "buddhism-and-qing-rule",
  bi("Buddhism and Qing rule", "Бурхны шашин ба Манжийн ноёрхол"),
  bi("Monasteries, Zanabazar and two centuries under the Qing.", "Сүм хийд, Занабазар, Манжийн дор өнгөрсөн хоёр зуун."),
  {
    minutes: 12,
    free: true,
    blocks: [
      image("/images/erdene-zuu-temple.jpg", bi("Erdene Zuu, founded in 1585", "1585 онд байгуулсан Эрдэнэ зуу")),
      text(
        null,
        bi(
          "In 1578 Altan Khaan met the Tibetan lama Sönam Gyatso and gave him the title Dalai Lama; Tibetan Buddhism spread quickly among the Mongols. Erdene Zuu, the first great monastery in Khalkha, was founded in 1585 beside the ruins of Kharkhorum.\n\nZanabazar (1635–1723), the first Bogd Gegeen, was a religious leader, a sculptor whose bronze Buddhas are national treasures, and the creator of the Soyombo script.\n\nIn 1691 the Khalkha Mongol nobles accepted the rule of the Manchu Qing dynasty. Mongolia stayed under the Qing for more than two centuries.",
          "1578 онд Алтан хаан Төвдийн лам Соднамжамцтай уулзаж, түүнд Далай лам цол олгосноор Төвдийн Бурхны шашин монголчуудын дунд хурдан дэлгэрсэн. Халхын анхны том хийд Эрдэнэ зууг 1585 онд Хархорумын туурийн дэргэд байгуулжээ.\n\nАнхны Богд гэгээн Занабазар (1635–1723) шашны тэргүүн, хүрэл бурхад нь үндэсний өв болсон уран баримлач, Соёмбо үсгийг бүтээгч байв.\n\n1691 онд Халхын ноёд Манж Чин улсын эрхшээлийг хүлээн зөвшөөрсөн. Монгол хоёр зуу гаруй жил Манжийн дор байлаа.",
        ),
      ),
    ],
    quiz: quiz([
      q("b1", bi("Which monastery was founded in 1585?", "1585 онд аль хийдийг байгуулсан бэ?"), [bi("Erdene Zuu", "Эрдэнэ зуу"), bi("Gandan", "Гандан"), bi("Amarbayasgalant", "Амарбаясгалант")], 0),
      q("b2", bi("Zanabazar was famous as a religious leader and…", "Занабазар шашны тэргүүнээс гадна юугаараа алдартай вэ?"), [bi("a sculptor", "уран баримлач"), bi("a general", "жанжин"), bi("a merchant", "худалдаачин")], 0),
    ]),
  },
);

const twentiethCentury = lesson(
  "independence-and-the-twentieth-century",
  bi("Independence and the 20th century", "Тусгаар тогтнол ба XX зуун"),
  bi("1911, 1921 and seventy years of the People's Republic.", "1911, 1921 он ба Бүгд Найрамдах Ард Улсын далан жил."),
  {
    minutes: 12,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "When the Qing dynasty collapsed, Mongolia declared independence in 1911 under the Bogd Khaan. In 1921 a revolution led by Damdin Sükhbaatar and the Mongolian People's Party, with Soviet support, set the country on a new course, and in 1924 the Mongolian People's Republic was proclaimed.\n\nFor almost seventy years Mongolia was a socialist state closely tied to the Soviet Union. The 1930s brought harsh repression, in which many thousands of people — including a great many Buddhist monks — were killed and most monasteries destroyed. Later decades brought schools, hospitals and industry. Mongolia joined the United Nations in 1961.",
          "Манж Чин улс мөхөхөд Монгол 1911 онд Богд хааны удирдлагаар тусгаар тогтнолоо тунхагласан. 1921 онд Дамдины Сүхбаатар болон Монгол Ардын Нам Зөвлөлтийн дэмжлэгтэйгээр хувьсгал хийж, улс орон шинэ замд орж, 1924 онд Бүгд Найрамдах Монгол Ард Улсыг тунхаглажээ.\n\nБараг далан жил Монгол Зөвлөлт Холбоотой нягт холбоотой социалист улс байв. 1930-аад онд хатуу хэлмэгдүүлэлт болж, олон мянган хүн, тэр дундаа маш олон лам хувраг амь үрэгдэж, ихэнх сүм хийд сүйдсэн. Дараагийн арван жилүүдэд сургууль, эмнэлэг, үйлдвэр бий болсон. Монгол 1961 онд НҮБ-д элссэн.",
        ),
      ),
    ],
    quiz: quiz([
      q("t1", bi("In which year did Mongolia declare independence from the Qing?", "Монгол хэдэн онд Манжаас тусгаар тогтнолоо тунхагласан бэ?"), [bi("1911", "1911"), bi("1921", "1921"), bi("1961", "1961")], 0),
      q("t2", bi("When did Mongolia join the United Nations?", "Монгол НҮБ-д хэзээ элссэн бэ?"), [bi("1924", "1924"), bi("1961", "1961"), bi("1990", "1990")], 1),
    ]),
  },
);

const democracy = lesson(
  "democratic-mongolia",
  bi("Democratic Mongolia", "Ардчилсан Монгол"),
  bi("The peaceful revolution of 1990 and the country today.", "1990 оны тайван хувьсгал ба өнөөгийн Монгол."),
  {
    minutes: 10,
    free: true,
    blocks: [
      image("/images/city-view.jpg", bi("Ulaanbaatar today", "Өнөөгийн Улаанбаатар")),
      text(
        null,
        bi(
          "In the winter of 1989–1990, young Mongolians gathered in Sükhbaatar Square calling for democracy. The movement stayed peaceful, the ruling party gave up its monopoly on power, and the first multi-party elections were held in 1990. A new constitution in 1992 made Mongolia a parliamentary democracy, with the State Great Khural as its parliament.\n\nToday Mongolia is home to about three and a half million people, nearly half of them in Ulaanbaatar, while herding families still keep the nomadic way of life alive across the countryside.",
          "1989–1990 оны өвөл залуу монголчууд Сүхбаатарын талбайд цуглаж ардчиллыг шаардсан. Хөдөлгөөн тайван хэвээр үлдэж, эрх баригч нам эрх мэдлийн монополиос татгалзаж, 1990 онд анхны олон намын сонгууль болсон. 1992 оны шинэ Үндсэн хуулиар Монгол Улс Улсын Их Хурал парламенттай парламентын ардчилсан улс болсон.\n\nӨнөөдөр Монголд гурван сая хагас орчим хүн амьдардгийн бараг тал нь Улаанбаатарт, харин малчин айлууд хөдөө нүүдэлчин амьдралаа үргэлжлүүлсээр байна.",
        ),
      ),
      note(
        bi(
          "Want to go further? Steppeum Learn's courses on the script and on life in the ger build on this history.",
          "Цааш суралцах уу? Steppeum Learn-ийн монгол бичиг, гэрийн ёс заншлын сургалтууд энэ түүхийг үргэлжлүүлнэ.",
        ),
      ),
    ],
    quiz: quiz([
      q("d1", bi("When were Mongolia's first multi-party elections?", "Монголын анхны олон намын сонгууль хэзээ болсон бэ?"), [bi("1990", "1990"), bi("1992", "1992"), bi("1961", "1961")], 0),
      q("d2", bi("What is Mongolia's parliament called?", "Монголын парламентыг юу гэж нэрлэдэг вэ?"), [bi("The State Great Khural", "Улсын Их Хурал"), bi("The Kurultai", "Хуралдай"), bi("The Yasa", "Их засаг")], 0),
    ]),
  },
);

const modules: Module[] = [
  {
    slug: "steppe-and-empire",
    number: 1,
    title: bi("Steppe and empire", "Тал нутаг ба эзэнт гүрэн"),
    summary: bi("From the Xiongnu to the Mongol Empire and its division.", "Хүннүгээс Их Монгол Улс, түүний задрал хүртэл."),
    lessons: [steppeEmpires, chinggis, empireDivides],
  },
  {
    slug: "towards-modern-mongolia",
    number: 2,
    title: bi("Towards modern Mongolia", "Орчин үеийн Монгол руу"),
    summary: bi("Buddhism, Qing rule, independence and democracy.", "Бурхны шашин, Манжийн ноёрхол, тусгаар тогтнол, ардчилал."),
    lessons: [buddhismQing, twentiethCentury, democracy],
  },
];

export const historyIntroduction: Course = {
  slug: "mongolian-history-introduction",
  category: "history",
  level: "Intro",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("Mongolian History: An Introduction", "Монголын түүхийн танилцуулга"),
  subtitle: bi("A clear overview of Mongolian history, from the early steppe peoples to the present. Free.", "Эртний нүүдэлчдээс өнөөг хүртэлх Монголын түүхийн тойм. Үнэгүй."),
  description: bi(
    "Six short lessons take you through more than two thousand years: the first steppe empires, Chinggis Khaan and the Mongol Empire, the khanates and the Yuan, Buddhism and Qing rule, independence and the twentieth century, and democratic Mongolia today. Every lesson is free.",
    "Зургаан богино хичээлээр хоёр мянга гаруй жилийг туулна: талын анхны гүрнүүд, Чингис хаан ба Их Монгол Улс, их улсууд ба Юань, Бурхны шашин ба Манжийн ноёрхол, тусгаар тогтнол ба XX зуун, өнөөгийн ардчилсан Монгол. Бүх хичээл үнэгүй.",
  ),
  image: "/images/eagle-hunter.jpg",
  imageAlt: bi("An eagle hunter in the Altai", "Алтайн бүргэдчин"),
  teachingLanguages: ["en", "mn"],
  instructor: null,
  outcomes: [
    bi("Place the major steppe empires on a timeline", "Талын томоохон гүрнүүдийг цаг хугацааны дагуу байршуулах"),
    bi("Explain how Chinggis Khaan built and ran the Mongol Empire", "Чингис хаан Их Монгол Улсыг хэрхэн байгуулж, удирдсаныг тайлбарлах"),
    bi("Describe Mongolia's path from Qing rule to independence and democracy", "Манжийн ноёрхлоос тусгаар тогтнол, ардчилал хүртэлх замыг тайлбарлах"),
  ],
  price: null,
  modules,
};
