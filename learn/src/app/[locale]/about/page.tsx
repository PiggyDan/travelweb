import type { Metadata } from "next";
import Image from "next/image";
import { getDictionary } from "@/lib/dictionary";
import { resolveLocale } from "@/lib/params";
import { site } from "@/lib/site";
import { alternates, openGraph } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return {
    title: getDictionary(locale).about.title,
    description:
      locale === "mn"
        ? "Steppeum Learn бол Монголд аялал зохион байгуулдаг Steppeum-ийн онлайн сургалтын платформ: монгол хэл, соёл, мөн найман гадаад хэл."
        : "Steppeum Learn is the online learning platform of Steppeum, the Mongolia travel company: Mongolian language and culture for learners anywhere, and eight world languages for Mongolian speakers.",
    alternates: alternates(locale, "/about"),
    openGraph: openGraph(locale),
  };
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  return (
    <div className="container-page grid gap-12 py-14 md:py-20 lg:grid-cols-[1fr_1fr] lg:gap-20">
      <div>
        <p className="eyebrow">Steppeum Learn</p>
        <h1 className="display mt-3 text-4xl text-ink md:text-[3.4rem]">{d.about.title}</h1>
        <p className="mt-5 font-display text-2xl text-ink-3">{d.about.lead}</p>
        <div className="mt-10 space-y-5 text-lg leading-relaxed text-ink-2">
          {d.about.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-10 border-t border-line pt-6">
          <p className="eyebrow">{d.about.contact}</p>
          <a href={`mailto:${site.email}`} className="mt-2 inline-block text-lg text-accent hover:underline">
            {site.email}
          </a>
          <a href={`mailto:${site.adminEmail}`} className="mt-1 block text-lg text-accent hover:underline">
            {site.adminEmail}
          </a>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 self-start">
        <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-paper-2">
          <Image src="/images/boy-and-horses.jpg" alt={locale === "mn" ? "Морьдтой хүү" : "A boy with horses on the steppe"} fill preload sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        </div>
        <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-paper-2">
          <Image src="/images/lake-view.jpg" alt={locale === "mn" ? "Хөвсгөл нуур" : "Lake Khövsgöl"} fill sizes="20vw" className="object-cover" />
        </div>
        <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-paper-2">
          <Image src="/images/winter-steppe.jpg" alt={locale === "mn" ? "Өвлийн тал" : "The steppe in winter"} fill sizes="20vw" className="object-cover" />
        </div>
      </div>
    </div>
  );
}
