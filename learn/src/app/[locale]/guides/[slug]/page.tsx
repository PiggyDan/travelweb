import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CourseCard } from "@/components/course-card";
import { getCourse } from "@/content/catalog";
import { GUIDES, getGuide, guideLocales } from "@/content/guides";
import type { Course } from "@/content/types";
import { getDictionary } from "@/lib/dictionary";
import { href, t } from "@/lib/i18n";
import { resolveLocale } from "@/lib/params";
import { site } from "@/lib/site";
import { abs, alternates, breadcrumbLd, graph, ldJson, openGraph, ORGANIZATION_ID } from "@/lib/seo";

export function generateStaticParams() {
  return GUIDES.flatMap((g) => guideLocales(g).map((locale) => ({ locale, slug: g.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/guides/[slug]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const guide = getGuide((await params).slug);
  if (!guide || !guideLocales(guide).includes(locale)) return {};
  const title = t(guide.title, locale);
  const description = t(guide.description, locale);
  return {
    title,
    description,
    alternates: alternates(locale, `/guides/${guide.slug}`, guideLocales(guide)),
    openGraph: openGraph(locale, { type: "article", title, description, images: [{ url: guide.image }], publishedTime: guide.published }),
  };
}

export default async function GuidePage({ params }: PageProps<"/[locale]/guides/[slug]">) {
  const locale = await resolveLocale(params);
  const guide = getGuide((await params).slug);
  if (!guide || !guideLocales(guide).includes(locale)) notFound();
  const d = getDictionary(locale).guides;
  const courses = guide.courses.map(getCourse).filter((c): c is Course => Boolean(c));
  const jsonLd = graph(
    {
      "@type": "Article",
      headline: t(guide.title, locale),
      description: t(guide.description, locale),
      image: abs(guide.image),
      datePublished: guide.published,
      inLanguage: locale,
      mainEntityOfPage: abs(`/${locale}/guides/${guide.slug}`),
      author: { "@type": "Organization", name: "Steppeum Learn editorial team", url: site.url },
      publisher: { "@id": ORGANIZATION_ID, "@type": "EducationalOrganization", name: site.name, url: site.url, logo: abs("/steppeum-icon.png") },
      ...(guide.sources && { citation: guide.sources.map((x) => x.url) }),
    },
    breadcrumbLd([
      { name: d.title, path: `/${locale}/guides` },
      { name: t(guide.title, locale), path: `/${locale}/guides/${guide.slug}` },
    ]),
  );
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
        {guide.sources && (
          <div className="mt-10 border-t border-line pt-6 text-sm text-ink-3">
            <p className="font-semibold text-ink-2">{locale === "mn" ? "Эх сурвалж" : "Sources"}</p>
            <ul className="mt-2 space-y-1">
              {guide.sources.map((x) => (
                <li key={x.url}>
                  <a href={x.url} rel="noopener" className="underline underline-offset-4 hover:text-ink">
                    {x.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
        <p className="mt-8 text-sm text-ink-3">
          {locale === "mn" ? "Steppeum Learn-ийн редакц бичив" : "Written by the Steppeum Learn editorial team"} ·{" "}
          <time dateTime={guide.published}>{guide.published}</time>
        </p>
      </article>
      {courses.length > 0 && (
        <section className="container-page pb-20">
          <h2 className="font-display text-2xl text-ink">{d.startHere}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((c) => <CourseCard key={c.slug} course={c} locale={locale} />)}
          </div>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }} />
    </>
  );
}
