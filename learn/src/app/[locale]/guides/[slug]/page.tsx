import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CourseCard } from "@/components/course-card";
import { getCourse } from "@/content/catalog";
import { GUIDES, getGuide } from "@/content/guides";
import type { Course } from "@/content/types";
import { getDictionary } from "@/lib/dictionary";
import { href, LOCALES, t } from "@/lib/i18n";
import { resolveLocale } from "@/lib/params";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => GUIDES.map((g) => ({ locale, slug: g.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/guides/[slug]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const guide = getGuide((await params).slug);
  if (!guide) return {};
  const title = t(guide.title, locale);
  const description = t(guide.description, locale);
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/guides/${guide.slug}`,
      languages: Object.fromEntries(LOCALES.map((l) => [l, `/${l}/guides/${guide.slug}`])),
    },
    openGraph: { type: "article", title, description, images: [guide.image], publishedTime: guide.published },
  };
}

export default async function GuidePage({ params }: PageProps<"/[locale]/guides/[slug]">) {
  const locale = await resolveLocale(params);
  const guide = getGuide((await params).slug);
  if (!guide) notFound();
  const d = getDictionary(locale).guides;
  const courses = guide.courses.map(getCourse).filter((c): c is Course => Boolean(c));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: t(guide.title, locale),
    description: t(guide.description, locale),
    image: `${site.url}${guide.image}`,
    datePublished: guide.published,
    inLanguage: locale,
    mainEntityOfPage: `${site.url}/${locale}/guides/${guide.slug}`,
    author: { "@type": "Organization", name: "STEPPEUM", url: site.mainSite },
    publisher: { "@type": "Organization", name: site.name, url: site.url, logo: `${site.url}/steppeum-icon.png` },
  };
  return (
    <>
      <article className="container-page max-w-3xl pt-12 pb-10 md:pt-16">
        <Link href={href(locale, "/guides")} className="eyebrow hover:text-ink">← {d.title}</Link>
        <h1 className="display mt-4 text-3xl text-ink md:text-5xl">{t(guide.title, locale)}</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-2">{t(guide.description, locale)}</p>
        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[1.5rem] bg-paper-2">
          <Image src={guide.image} alt={t(guide.imageAlt, locale)} fill preload sizes="(min-width: 768px) 48rem, 100vw" className="object-cover" />
        </div>
        <div className="mt-10 space-y-5 text-lg leading-relaxed text-ink-2">
          {guide.body.map((block, i) =>
            "h" in block ? (
              <h2 key={i} className="pt-4 font-display text-2xl text-ink">{t(block.h, locale)}</h2>
            ) : "p" in block ? (
              <p key={i}>{t(block.p, locale)}</p>
            ) : (
              <ul key={i} className="list-disc space-y-2 pl-6">
                {block.list.map((item, j) => <li key={j}>{t(item, locale)}</li>)}
              </ul>
            ),
          )}
        </div>
      </article>
      {courses.length > 0 && (
        <section className="container-page pb-20">
          <h2 className="font-display text-2xl text-ink">{d.startHere}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((c) => <CourseCard key={c.slug} course={c} locale={locale} />)}
          </div>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\u003c") }} />
    </>
  );
}
