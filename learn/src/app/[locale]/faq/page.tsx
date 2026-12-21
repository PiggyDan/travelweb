import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import type { Locale } from "@/content/types";
import { LOCALES, formatPrice, href } from "@/lib/i18n";
import { resolveLocale } from "@/lib/params";
import { pricedBundles, pricedCourses } from "@/lib/prices";
import { alternates, faqLd, graph, ldJson, openGraph } from "@/lib/seo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

const COPY = {
  en: { title: "Questions and answers", lead: "What Steppeum Learn is, who runs it, what it costs and how the courses work.", eyebrow: "FAQ" },
  mn: { title: "Түгээмэл асуулт", lead: "Steppeum Learn гэж юу вэ, хэн эрхлэдэг, ямар үнэтэй, сургалт хэрхэн явагддаг.", eyebrow: "Асуулт, хариулт" },
};

export async function generateMetadata({ params }: PageProps<"/[locale]/faq">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return { title: COPY[locale].title, description: COPY[locale].lead, alternates: alternates(locale, "/faq"), openGraph: openGraph(locale) };
}

/** Every answer describes how the platform actually works today; prices come from the live price list. */
async function questions(locale: Locale) {
  const courses = await pricedCourses();
  const bundles = await pricedBundles();
  const level = courses.find((c) => c.slug === "mongolian-for-beginners-a1")?.price;
  const pack = bundles.find((b) => b.slug === "mongolian-all-levels")?.price;
  const lv = level ? formatPrice(level, "en").usd : null;
  const pk = pack ? formatPrice(pack, "en").usd : null;
  const total = courses.filter((c) => c.status === "published").length;
  const mn = locale === "mn";
  return [
    {
      q: mn ? "Steppeum Learn гэж юу вэ?" : "What is Steppeum Learn?",
      a: mn
        ? `Монгол хэл, монгол бичиг, Монголын түүх, соёл, урлагийг онлайнаар заадаг сургалтын платформ. Мөн монгол хэлтэй хүмүүст зориулсан англи, хятад, солонгос, орос, герман, япон, испани, франц хэлний A1–C2 сургалттай. Нийт ${total} сургалт.`
        : `An online learning platform for the Mongolian language (six levels, A1 to C2), the traditional Mongolian script, and Mongolian history, culture and arts, taught in English and Mongolian. It also offers A1–C2 courses in English, Chinese, Korean, Russian, German, Japanese, Spanish and French written for Mongolian speakers. ${total} courses in all.`,
    },
    {
      q: mn ? "Хэн эрхлэдэг вэ?" : "Who runs it?",
      a: mn
        ? "Монголд аялал зохион байгуулдаг Steppeum компани (steppeum.com). Сургалтыг Steppeum-ийн баг бичдэг."
        : "Steppeum, the Mongolia travel company behind steppeum.com. The courses are written by the Steppeum team.",
    },
    {
      q: mn ? "Ямар хэлийг, ямар хэлээр заадаг вэ?" : "Which languages can I learn, and in what language are they taught?",
      a: mn
        ? "Монгол хэлний сургалтуудыг англи, монгол хэлээр тайлбарладаг тул дэлхийн хаанаас ч суралцаж болно. Бусад найман хэлний сургалтыг монгол хэлтэй хүмүүст зориулсан бөгөөд тайлбар нь монгол, англи хоёр хэлээр."
        : "Mongolian courses are explained in English (with Mongolian alongside), for learners anywhere in the world. The courses in the eight other languages are written for Mongolian speakers, with every explanation available in Mongolian and English.",
    },
    {
      q: mn ? "Ямар үнэтэй вэ?" : "How much does it cost?",
      a: mn
        ? `Хэлний түвшин бүр ${lv ?? "тусдаа үнэтэй"}, нэг хэлний A1–C2 бүх түвшин багцаар ${pk ?? "хямд"}. Нэг удаа төлж, хугацаагүй үзнэ. Сарын төлбөр байхгүй. Бүх үнэ Үнийн хуудсанд бий.`
        : `Each language level costs ${lv ?? "a one-off fee"}, and all six levels of one language are ${pk ?? "cheaper"} as a pack. You pay once and keep lifetime access; there is no subscription. Every price is on the Pricing page.`,
    },
    {
      q: mn ? "Үнэгүй хичээл байгаа юу?" : "Are there free lessons?",
      a: mn
        ? "Тийм. A1 түвшний болон танилцуулга сургалтуудын эхний хичээлүүд бүртгэлгүйгээр үнэгүй. A2–C2 түвшинд үнэгүй хичээл байхгүй."
        : "Yes. The first lessons of every A1 course and of the introductory culture, history, script and arts courses are free to read without an account. Levels A2 to C2 have no free lessons.",
    },
    {
      q: mn ? "Сургалт хэрхэн явагддаг вэ?" : "How do the courses work?",
      a: mn
        ? "Онлайнаар, өөрийн хурдаар. Хичээл бүр тайлбар, үгсийн сан, жишээ өгүүлбэр, сорилтой. Шууд хичээл, багштай уулзалт байхгүй."
        : "Online and self-paced. Each lesson has explanations, vocabulary with a reading guide, example sentences and a quiz. There are no live classes or tutors.",
    },
    {
      q: mn ? "Дуу бичлэг бий юу?" : "Is there audio?",
      a: mn
        ? "Бусад хэлний сургалтад \"Сонсох\" товч төхөөрөмжийн дуу хоолойгоор уншина. Монгол хэлний дуу бичлэг хараахан байхгүй."
        : "In the courses for other languages, a Listen button reads words and examples aloud with your device's built-in voice. Recorded Mongolian audio is not available yet; Mongolian words have a Latin reading guide instead.",
    },
    {
      q: mn ? "Хэрхэн төлөх вэ? Буцаалт хийх үү?" : "How do I pay? Can I get a refund?",
      a: mn
        ? "Картаар төлбөл сургалт шууд нээгдэнэ. Банкны шилжүүлгээр төлбөл Steppeum-ийн баг төлбөрийг баталгаажуулсны дараа нээгдэнэ. Сургалт төлбөр төлсөн даруйд нээгддэг тул худалдан авалт буцаагдахгүй, цуцлагдахгүй."
        : "Pay by card and the course opens straight away, or pay by bank transfer and it opens once the Steppeum team confirms the payment. Because a course unlocks as soon as it is paid for, all sales are final: no cancellations or refunds.",
    },
    {
      q: mn ? "Гэрчилгээ олгох уу?" : "Do I get a certificate?",
      a: mn
        ? "Үгүй. A1–C2 нь сургалт бүрийн зорилтот түвшин; албан ёсны гэрчилгээ, CEFR баталгаажуулалт олгодоггүй."
        : "No. A1–C2 describes the level each course aims at. Steppeum Learn does not issue official certificates or CEFR accreditation.",
    },
    {
      q: mn ? "Хичээлийг хэн хянадаг вэ?" : "Are the courses reviewed by teachers?",
      a: mn
        ? "Мэргэжлийн багш хянаагүй хичээлийг \"Ноорог\" гэж тодорхой тэмдэглэдэг."
        : "Not all of them yet. Lessons that have not been checked by a qualified teacher are clearly labelled as drafts.",
    },
    {
      q: mn ? "Хэрхэн холбогдох вэ?" : "How can I contact you?",
      a: mn ? `${site.adminEmail} хаягаар имэйл бичнэ үү.` : `Email ${site.adminEmail}.`,
    },
  ];
}

export default async function FaqPage({ params }: PageProps<"/[locale]/faq">) {
  const locale = await resolveLocale(params);
  const c = COPY[locale];
  const faq = await questions(locale);
  return (
    <>
      <PageIntro eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
      <div className="container-page pb-20">
        <dl className="max-w-3xl divide-y divide-line border-y border-line">
          {faq.map((x) => (
            <div key={x.q} className="py-6">
              <dt className="font-display text-xl text-ink">{x.q}</dt>
              <dd className="mt-2 leading-relaxed text-ink-2">{x.a}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
          <Link href={href(locale, "/pricing")} className="text-accent hover:underline">{locale === "mn" ? "Үнэ →" : "Pricing →"}</Link>
          <Link href={href(locale, "/languages")} className="text-accent hover:underline">{locale === "mn" ? "Хэлнүүд →" : "All languages →"}</Link>
          <Link href={href(locale, "/about")} className="text-accent hover:underline">{locale === "mn" ? "Бидний тухай →" : "About →"}</Link>
        </p>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(graph(faqLd(faq))) }} />
    </>
  );
}
