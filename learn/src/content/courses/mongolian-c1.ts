import { bi } from "./build";
import { levelCourse } from "./level-common";
import { mongolianC1Part1 } from "./mongolian-c1-part1";
import { mongolianC1Part2 } from "./mongolian-c1-part2";

/*
 * Mongolian — C1 (Advanced). DRAFT: ten modules written; must be checked by a qualified Mongolian teacher.
 */
export const mongolianC1 = levelCourse({
  slug: "mongolian-advanced-c1",
  category: "language",
  level: "C1",
  language: bi("Mongolian", "Монгол"),
  subtitle: bi(
    "Use Mongolian fluently for study and work: law, science, media, literature and formal writing.",
    "Сурлага, ажилдаа монгол хэлийг чөлөөтэй хэрэглэ: хууль, шинжлэх ухаан, хэвлэл, уран зохиол, албан бичиг.",
  ),
  description: bi(
    "Mongolian C1 takes you from confident to advanced use. Across ten modules you discuss language and identity, science and technology, law and rights, health and society, belief and values, the media, the economy and classical and modern literature, and you learn to write essays, official letters, CVs and abstracts. Grammar focuses on dense formal structures: nominalised clauses, abstract nouns, the academic passive, legal obligation and conditions, hedging and concession, and recognising classical forms from the Secret History. Every lesson is explained in English and Mongolian, with vocabulary, examples and quizzes, and the course ends with a writing task and a final assessment.",
    "Монгол хэлний C1 түвшин нь итгэлтэй хэрэглээнээс ахисан түвшинд хүргэнэ. Арван бүлэгт хэл ба өвөрмөц байдал, шинжлэх ухаан, хууль, эрх, эрүүл мэнд, шүтлэг, үнэт зүйл, хэвлэл мэдээлэл, эдийн засаг, сонгодог ба орчин үеийн уран зохиолын тухай ярилцаж, эссэ, албан бичиг, анкет, хураангуй бичиж сурна. Дүрэм нь нягт албан бүтцэд төвлөрнө: нэрлэсэн өгүүлбэр, хийсвэр нэр, шинжлэх ухааны үйлдэгдэх хэв, хуулийн үүрэг ба нөхцөл, магадлал, буулт, Нууц товчооны сонгодог хэлбэр. Хичээл бүр англи, монгол хэлээр тайлбарласан бөгөөд үгсийн сан, жишээ, тест, төгсгөлд бичгийн даалгавар, эцсийн шалгалттай.",
  ),
  outcomes: [
    bi("Move between colloquial, formal and literary Mongolian and pack ideas into formal nominal phrases.", "Ярианы, албан, уран зохиолын хэлний хооронд шилжиж, санааг албан нэрлэсэн хэллэгт багтаах."),
    bi("Read and discuss legal, scientific and economic texts and describe data precisely.", "Хууль, шинжлэх ухаан, эдийн засгийн бичвэр уншиж, тоо баримтыг нарийн тайлбарлах."),
    bi("Argue a position with hedging, concession and rhetorical devices.", "Магадлал, буулт, уран илтгэлийн аргаар байр сууриа нотлох."),
    bi("Read the Secret History, Natsagdorj and modern prose and write a review.", "Нууц товчоо, Нацагдорж, орчин үеийн зохиолыг уншиж, шүүмж бичих."),
    bi("Write essays, official letters, CVs and abstracts in correct formal style.", "Эссэ, албан бичиг, анкет, хураангуйг зөв албан хэв маягаар бичих."),
  ],
  image: "/images/erdene-zuu-temple.jpg",
  imageAlt: bi("Erdene Zuu monastery", "Эрдэнэ Зуу хийд"),
  // Owner's price (2026-12-07): $40 per Mongolian level; all levels together $150.
  price: { usd: 40, mnt: 138000 },
  modules: [...mongolianC1Part1, ...mongolianC1Part2],
});
