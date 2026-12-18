import type { Course } from "../types";
import { bi } from "./build";
import { varyAnswers } from "./french-common";
import { frenchA2Part1 } from "./french-a2-part1";
import { frenchA2Part2 } from "./french-a2-part2";
import { frenchA2Part3 } from "./french-a2-part3";
import { frenchA2Part4 } from "./french-a2-part4";
import { frenchA2Part5 } from "./french-a2-part5";

/*
 * French — Elementary A2. Ten modules of five lessons, for Mongolian speakers who have finished A1. DRAFT CONTENT,
 * not yet reviewed by a qualified French teacher. Standard French of France is the model.
 */

const modules = varyAnswers([...frenchA2Part1, ...frenchA2Part2, ...frenchA2Part3, ...frenchA2Part4, ...frenchA2Part5]).map((m) => ({
  ...m,
  lessons: m.lessons.map((l) => ({
    ...l,
    free: false,
    ...(l.slug === "a2-assessment" && l.quiz ? { quiz: { ...l.quiz, title: bi("A2 assessment", "A2 шалгалт"), passPercent: 70 } } : {}),
  })),
}));

export const frenchA2: Course = {
  slug: "french-elementary-a2",
  category: "french",
  subject: "fr",
  level: "A2",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("French — Elementary A2", "Франц хэлний суурь шат — A2"),
  subtitle: bi("The past, plans, daily routines, shopping, food, travel and health.", "Өнгөрсөн цаг, төлөвлөгөө, өдөр тутам, дэлгүүр, хоол, аялал, эрүүл мэнд."),
  description: bi(
    "The second level of French for Mongolian speakers, with explanations in English and Mongolian. Tell stories in the passé composé with avoir and être, talk about plans with the near future, describe your routine with reflexive verbs, compare, and replace nouns with le, la, lui, leur, y and en. Book a table, buy clothes, take the train, see a doctor, describe your family and talk about work, studies and hobbies, with listening and reading practice and an A2 assessment at the end. Fifty lessons in ten modules.",
    "Монгол хэлтэй хүмүүст зориулсан франц хэлний хоёрдугаар түвшин, тайлбар нь англи, монгол хэлээр. avoir, être-тэй passé composé-ээр болсон явдлыг ярьж, ойрын ирээдүйгээр төлөвлөгөөгөө хэлж, өөртөө чиглэсэн үйл үгээр өдөр тутмаа тайлбарлаж, харьцуулж, нэр үгийг le, la, lui, leur, y, en-ээр орлуулж сурна. Ширээ захиалах, хувцас авах, галт тэргээр явах, эмчид үзүүлэх, гэр бүлээ тайлбарлах, ажил, сургууль, хоббигоо ярих; сонсгол, уншлагын дасгал, төгсгөлд нь A2 шалгалттай. Арван модульд тавин хичээл.",
  ),
  image: "/images/french/art-renoir-moulin.jpg",
  imageAlt: bi("Renoir, Bal du moulin de la Galette (1876), Musée d'Orsay", "Ренуар, «Галеттын тээрмийн бүжиг» (1876), Орсэ музей"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Tell what happened using the passé composé with avoir and être", "avoir, être-тэй passé composé-ээр болсон явдлыг ярих"),
    bi("Talk about plans, routines and preferences", "Төлөвлөгөө, өдөр тутам, дуртай зүйлээ ярих"),
    bi("Use object pronouns, y and en, comparatives and superlatives", "Тусагдахууны төлөөний үг, y, en, харьцуулах зэргийг хэрэглэх"),
    bi("Shop, eat out, travel by train and deal with a doctor or pharmacy in France", "Францад дэлгүүр хэсэх, ресторанд хооллох, галт тэргээр аялах, эмч, эмийн сантай харилцах"),
  ],
  price: { usd: 25, mnt: 87000 },
  modules,
};
