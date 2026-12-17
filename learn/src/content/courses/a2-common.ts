import type { Bi, CategorySlug, Course, Lesson, Module, Price, Subject } from "../types";
import { bi } from "./build";

/**
 * Shared shape of the A2 courses for Mongolian speakers (English, Chinese, Korean, Russian, German, Japanese,
 * Spanish). Module 1 (the past) is written per language; modules 2–10 are the same topics in every
 * language and are "planned" until written. Every A2 course is unpublished ("in-development") with no
 * price until a teacher has reviewed it.
 */

export function planned(slug: string, title: Bi, summary: Bi, minutes = 15): Lesson {
  return { slug, title, summary, minutes, free: false, status: "planned", blocks: [], vocabulary: [], examples: [], media: [], resources: [] };
}

export const mod = (number: number, slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number, title, summary, lessons });

type Outline = [slug: string, title: Bi, summary: Bi, lessons: [slug: string, title: Bi, summary: Bi][]];

const OUTLINE: Outline[] = [
  ["plans-and-the-future", bi("Plans and the future", "Төлөвлөгөө ба ирээдүй"), bi("Say what you will do, want to do and are planning.", "Хийх, хийх хүсэлтэй, төлөвлөж буй зүйлээ хэлэх."), [
    ["the-future", bi("The future", "Ирээдүй цаг"), bi("Talk about tomorrow and next year.", "Маргааш, ирэх жилийн тухай ярих.")],
    ["i-would-like", bi("I'd like to…", "Би …-маар байна"), bi("Say politely what you want.", "Хүслээ эелдгээр хэлэх.")],
    ["making-plans", bi("Making plans", "Төлөвлөгөө гаргах"), bi("Holidays, weekends and trips.", "Амралт, амралтын өдөр, аялал.")],
    ["can-and-may", bi("Can and may", "Чадах ба болох"), bi("Ability and permission.", "Чадвар ба зөвшөөрөл.")],
    ["conversation-meeting-a-friend", bi("Conversation: meeting a friend", "Яриа: найзтайгаа уулзах"), bi("Invite, agree a time, accept or decline.", "Урих, цаг тохирох, зөвшөөрөх, татгалзах.")],
  ]],
  ["shopping-and-comparing", bi("Shopping and comparing", "Дэлгүүр хэсэх, харьцуулах"), bi("Clothes, sizes, comparisons and paying.", "Хувцас, хэмжээ, харьцуулалт, төлбөр."), [
    ["clothes-and-sizes", bi("Clothes and sizes", "Хувцас ба хэмжээ"), bi("Ask for a size and colour.", "Хэмжээ, өнгө асуух.")],
    ["comparing", bi("Bigger, cheaper, better", "Том, хямд, сайн"), bi("Comparatives and superlatives.", "Харьцуулах, давуулах зэрэг.")],
    ["at-the-shop", bi("At the shop", "Дэлгүүрт"), bi("Asking, trying on and returning.", "Асуух, өмсөж үзэх, буцаах.")],
    ["paying", bi("Paying", "Төлбөр төлөх"), bi("Cards, cash, change and receipts.", "Карт, бэлэн мөнгө, хариулт, баримт.")],
    ["conversation-buying-a-present", bi("Conversation: buying a present", "Яриа: бэлэг авах"), bi("Put it all together.", "Бүгдийг хэрэглэх.")],
  ]],
  ["health-and-the-body", bi("Health and the body", "Эрүүл мэнд ба бие"), bi("The body, saying what hurts, the pharmacy and the doctor.", "Бие, өвдөж буй газар, эмийн сан, эмч."), [
    ["the-body", bi("The body", "Хүний бие"), bi("Words for the body and face.", "Бие, нүүрний үгс.")],
    ["what-hurts", bi("What hurts?", "Хаана өвдөж байна?"), bi("Say how you feel.", "Биеийн байдлаа хэлэх.")],
    ["at-the-pharmacy", bi("At the pharmacy", "Эмийн санд"), bi("Ask for medicine.", "Эм асуух.")],
    ["at-the-doctor", bi("At the doctor", "Эмчид"), bi("Symptoms and advice.", "Шинж тэмдэг, зөвлөгөө.")],
    ["emergencies", bi("Emergencies", "Яаралтай тусламж"), bi("Ask for help.", "Тусламж хүсэх.")],
  ]],
  ["travel-and-transport", bi("Travel and transport", "Аялал ба тээвэр"), bi("Tickets, stations, directions and hotels.", "Тасалбар, буудал, чиглэл, зочид буудал."), [
    ["getting-around", bi("Getting around", "Хотод зорчих"), bi("Bus, metro, taxi and train.", "Автобус, метро, такси, галт тэрэг.")],
    ["buying-a-ticket", bi("Buying a ticket", "Тасалбар авах"), bi("Times, platforms and prices.", "Цаг, тавцан, үнэ.")],
    ["asking-the-way", bi("Asking the way", "Зам асуух"), bi("Left, right, straight on.", "Зүүн, баруун, чигээрээ.")],
    ["at-the-hotel", bi("At the hotel", "Зочид буудалд"), bi("Check in, problems and check out.", "Бүртгүүлэх, асуудал, гарах.")],
    ["conversation-a-weekend-trip", bi("Conversation: a weekend trip", "Яриа: амралтын өдрийн аялал"), bi("Plan and talk about a trip.", "Аяллаа төлөвлөж ярих.")],
  ]],
  ["home-and-daily-life", bi("Home and daily life", "Гэр орон, өдөр тутам"), bi("Rooms, chores, routines and neighbours.", "Өрөө, гэрийн ажил, дэглэм, хөрш."), [
    ["my-home", bi("My home", "Миний гэр"), bi("Rooms and furniture.", "Өрөө ба тавилга.")],
    ["housework", bi("Housework", "Гэрийн ажил"), bi("Chores and who does what.", "Гэрийн ажил, хэн юу хийх.")],
    ["daily-routine", bi("My daily routine", "Миний өдөр"), bi("From morning to night.", "Өглөөнөөс орой хүртэл.")],
    ["renting-a-flat", bi("Renting a flat", "Байр түрээслэх"), bi("Ads, rent and bills.", "Зар, түрээс, төлбөр.")],
    ["conversation-visiting-friends", bi("Conversation: visiting friends", "Яриа: найзынд зочлох"), bi("Being a guest.", "Зочлох ёс.")],
  ]],
  ["work-and-study", bi("Work and study", "Ажил ба сургууль"), bi("Jobs, the workplace, studying and experience.", "Мэргэжил, ажлын байр, суралцах, туршлага."), [
    ["jobs", bi("Jobs", "Мэргэжил"), bi("Say what you do.", "Юу хийдгээ хэлэх.")],
    ["at-work", bi("At work", "Ажил дээр"), bi("Meetings, emails and colleagues.", "Хурал, имэйл, хамт олон.")],
    ["studying", bi("School and university", "Сургууль, их сургууль"), bi("Subjects and exams.", "Хичээл, шалгалт.")],
    ["have-you-ever", bi("Have you ever…?", "Та …-ж байсан уу?"), bi("Talking about experience.", "Туршлагаа ярих.")],
    ["conversation-a-short-interview", bi("Conversation: a short interview", "Яриа: товч ярилцлага"), bi("Introduce your work and studies.", "Ажил, сургуулиа танилцуулах.")],
  ]],
  ["free-time", bi("Free time and hobbies", "Чөлөөт цаг, хобби"), bi("Sport, music, films, likes and dislikes.", "Спорт, хөгжим, кино, дуртай, дургүй зүйл."), [
    ["hobbies", bi("Hobbies", "Хобби"), bi("What you like doing.", "Юу хийх дуртай вэ.")],
    ["sport", bi("Sport", "Спорт"), bi("Playing and watching sport.", "Спорт хийх, үзэх.")],
    ["films-and-music", bi("Films and music", "Кино ба хөгжим"), bi("Give your opinion.", "Санал бодлоо хэлэх.")],
    ["how-often", bi("How often?", "Хэр олон удаа?"), bi("Always, often, sometimes, never.", "Үргэлж, байнга, заримдаа, хэзээ ч.")],
    ["conversation-a-free-evening", bi("Conversation: a free evening", "Яриа: чөлөөт орой"), bi("Decide what to do together.", "Хамт юу хийхээ шийдэх.")],
  ]],
  ["celebrations-and-traditions", bi("Celebrations and traditions", "Баяр ёслол, уламжлал"), bi("Holidays, birthdays, invitations and wishes.", "Баяр, төрсөн өдөр, урилга, ерөөл."), [
    ["holidays", bi("Holidays of the year", "Жилийн баярууд"), bi("The big celebrations of the country.", "Тухайн орны томоохон баярууд.")],
    ["birthdays", bi("Birthdays and congratulations", "Төрсөн өдөр, баяр хүргэх"), bi("Wish someone well.", "Сайн сайхныг ерөөх.")],
    ["invitations", bi("Invitations", "Урилга"), bi("Invite, accept and decline.", "Урих, зөвшөөрөх, татгалзах.")],
    ["food-for-celebrations", bi("Food for celebrations", "Баярын хоол"), bi("Traditional dishes.", "Уламжлалт хоол.")],
    ["conversation-at-a-party", bi("Conversation: at a party", "Яриа: үдэшлэгт"), bi("Small talk and thanks.", "Энгийн яриа, талархал.")],
  ]],
  ["a2-review-and-assessment", bi("Review and A2 assessment", "Давтлага ба A2 шалгалт"), bi("Review the level and take the A2 assessment.", "Түвшнээ давтаж, A2 шалгалт өгөх."), [
    ["review-grammar", bi("Review: grammar", "Давтлага: дүрэм"), bi("All the grammar of A2.", "A2-ын бүх дүрэм.")],
    ["review-vocabulary", bi("Review: vocabulary", "Давтлага: үгсийн сан"), bi("The key words of the level.", "Түвшний гол үгс.")],
    ["listening-practice", bi("Listening practice", "Сонсгол"), bi("Short dialogues with questions.", "Богино яриа, асуулттай.")],
    ["reading-practice", bi("Reading practice", "Уншлага"), bi("Short texts with questions.", "Богино бичвэр, асуулттай.")],
    ["a2-assessment", bi("A2 assessment", "A2 шалгалт"), bi("The final test of the level.", "Түвшний төгсгөлийн шалгалт.")],
  ]],
];

/** Modules 2–10 of an A2 course, all planned. */
export function plannedA2Modules(): Module[] {
  return OUTLINE.map(([slug, title, summary, lessons], i) =>
    mod(i + 2, slug, title, summary, lessons.map(([s, t, sm]) => planned(s, t, sm, s === "a2-assessment" ? 30 : 15))),
  );
}

/** An unpublished A2 course for Mongolian speakers. */
export function a2Course(o: {
  slug: string;
  category: CategorySlug;
  subject: Subject;
  language: Bi;
  subtitle: Bi;
  image: string;
  imageAlt: Bi;
  firstModule: Module;
  /** Modules 2–10 once written; until then the planned outline. */
  rest?: Module[];
  /** Set once the owner prices the level: the course is then published and sold. */
  price?: Price;
}): Course {
  return {
    slug: o.slug,
    category: o.category,
    subject: o.subject,
    level: "A2",
    status: o.price ? "published" : "in-development",
    review: "draft",
    featured: false,
    title: bi(`${o.language.en} — Elementary A2`, `${o.language.mn} хэлний суурь шат — A2`),
    subtitle: o.subtitle,
    description: bi(
      `The next step after A1, explained in Mongolian. Ten modules: the past, plans and the future, shopping, health, travel, home, work and study, free time and celebrations, finishing with an A2 assessment.`,
      `A1-ийн дараагийн алхам, монгол тайлбартай. Арван бүлэг: өнгөрсөн цаг, төлөвлөгөө, дэлгүүр, эрүүл мэнд, аялал, гэр орон, ажил ба сургууль, чөлөөт цаг, баяр ёслол, төгсгөлд нь A2 шалгалт.`,
    ),
    image: o.image,
    imageAlt: o.imageAlt,
    teachingLanguages: ["mn", "en"],
    instructor: null,
    outcomes: [
      bi("Talk about what you did in the past", "Өнгөрсөнд хийсэн зүйлээ ярих"),
      bi("Say what you will do, want and are planning", "Хийх, хүсэх, төлөвлөж буй зүйлээ хэлэх"),
      bi("Shop, travel and see a doctor", "Дэлгүүр хэсэх, аялах, эмчид үзүүлэх"),
      bi("Hold short everyday conversations", "Өдөр тутмын богино яриа өрнүүлэх"),
    ],
    price: o.price ?? null,
    // New levels have no free lesson: everything unlocks after payment (owner decision 2026-12-04).
    modules: [{ ...o.firstModule, number: 1 }, ...(o.rest ?? plannedA2Modules())].map((m) => ({ ...m, lessons: m.lessons.map((l) => ({ ...l, free: false })) })),
  };
}
