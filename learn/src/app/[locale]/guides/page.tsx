import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { guidesIn } from "@/content/guides";
import { alternates, openGraph } from "@/lib/seo";
import { getDictionary } from "@/lib/dictionary";
import { href, LOCALES, t } from "@/lib/i18n";
import { resolveLocale } from "@/lib/params";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/guides">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale).guides;
  return { title: d.title, description: d.lead, alternates: alternates(locale, "/guides"), openGraph: openGraph(locale) };
}

/** Free how-to articles: the pages people find through search. */
export default async function GuidesPage({ params }: PageProps<"/[locale]/guides">) {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale).guides;
  return (
    <>
      <PageIntro eyebrow={d.eyebrow} title={d.title} lead={d.lead} />
      <div className="container-page grid gap-8 pb-20 sm:grid-cols-2 lg:grid-cols-3">
        {guidesIn(locale).map((g) => (
          <Link key={g.slug} href={href(locale, `/guides/${g.slug}`)} className="group block">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[1.25rem] bg-paper-2">
              <Image src={g.image} alt={t(g.imageAlt, locale)} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
            </div>
            <h2 className="mt-4 font-display text-xl leading-snug text-ink group-hover:text-accent">{t(g.title, locale)}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">{t(g.description, locale)}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
