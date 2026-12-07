import { bi } from "./build";
import { englishC2Part1 } from "./english-c2-part1";
import { englishC2Part2 } from "./english-c2-part2";
import { englishC2Part3 } from "./english-c2-part3";
import { levelCourse } from "./level-common";

/* English — C2 (Mastery), for Mongolian speakers. Ten modules; to be checked by an English teacher. */
export const englishC2 = levelCourse({
  slug: "english-mastery-c2",
  category: "english",
  subject: "en",
  level: "C2",
  language: bi("English", "Англи"),
  subtitle: bi("Master nuance, style and persuasion, and find your own voice in English", "Утгын нарийн өнгө, хэв маяг, итгүүлэх урлагийг эзэмшиж, англи хэлээр өөрийн дуу хоолойг ол"),
  description: bi(
    "The highest level of the course for Mongolian speakers. Across ten modules you explore nuance and register, ethics, history, politics, climate, leadership, humour, the arts and rhetoric, and you master the finest points of English: connotation and collocation, irony and understatement, clefts, fine modality, hypothetical past forms, complex noun phrases, advanced passives, calibrated hedging, sentence architecture, rhetorical figures, stress and intonation. You write debates, policy briefs, criticism, speeches and a literature review, learn to edit your own work and to mediate between Mongolian and English, and finish with a final assessment. Every lesson has explanations in English and Mongolian, vocabulary with pronunciation, examples and a quiz.",
    "Монгол хэлтэй суралцагчдад зориулсан хамгийн дээд түвшин. Арван бүлэгт та утгын нарийн өнгө ба хэв маяг, ёс зүй, түүх, улс төр, уур амьсгал, манлайлал, хошигнол, урлаг, уран илтгэлийг судалж, англи хэлний хамгийн нарийн талуудыг эзэмшинэ: далд утга, хоршоо үг, ёжлол, дутуу илэрхийлэл, онцлох өгүүлбэр, модаль утгын нарийн өнгө, өнгөрсөн таамаглал, нийлмэл нэр үгийн хэллэг, ахисан идэвхгүй хэв, тохируулсан болгоомжлол, өгүүлбэрийн бүтээц, уран илтгэлийн дүрслэл, өргөлт ба аялга. Мэтгэлцээн, бодлогын зөвлөмж, шүүмж, илтгэл, ном зүйн тойм бичиж, бүтээлээ засварлах, монгол ба англи хэлний хооронд зуучлахад суралцаж, эцсийн шалгалтаар төгсөнө. Хичээл бүр англи, монгол тайлбар, дуудлагатай үгсийн сан, жишээ, шалгалттай.",
  ),
  outcomes: [
    bi("Control connotation, collocation, irony and register with precision", "Далд утга, хоршоо үг, ёжлол, хэв маягийг нарийн удирдах"),
    bi("Argue, debate and analyse political and historical texts critically", "Улс төр, түүхийн бичвэрийг шүүмжлэлтэйгээр маргаж, мэтгэлцэж, задлан шинжлэх"),
    bi("Write criticism, policy briefs, speeches and literature reviews", "Шүүмж, бодлогын зөвлөмж, илтгэл, ном зүйн тойм бичих"),
    bi("Use rhetoric, stress and intonation to persuade", "Уран илтгэл, өргөлт, аялгаар итгүүлэх"),
    bi("Edit your own writing and mediate between Mongolian and English", "Өөрийн бичвэрийг засварлаж, монгол, англи хэлний хооронд зуучлах"),
  ],
  image: "/images/english/london-thames.jpg",
  imageAlt: bi("The Thames in London", "Лондон дахь Темза гол"),
  // Owner's price (2026-12-07): $30 per English level; all levels together $150.
  price: { usd: 30, mnt: 104000 },
  modules: [...englishC2Part1, ...englishC2Part2, ...englishC2Part3],
});
