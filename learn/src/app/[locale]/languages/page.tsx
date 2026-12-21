import type { Metadata } from "next";
import { CategoryTiles } from "@/components/category-tiles";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { CATEGORIES, LANGUAGE_SLUGS } from "@/content/categories";
import { getDictionary } from "@/lib/dictionary";
import { href, LOCALES } from "@/lib/i18n";
import { resolveLocale } from "@/lib/params";
import { alternates, openGraph } from "@/lib/seo";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/languages">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  return { title: d.languages.title, description: d.languages.lead, alternates: alternates(locale, "/languages"), openGraph: openGraph(locale) };
}

/** Every language we teach: Mongolian (for everyone) first, then the world languages for Mongolian speakers. */
export default async function LanguagesPage({ params }: PageProps<"/[locale]/languages">) {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  const languages = (["language", ...LANGUAGE_SLUGS] as const).map((slug) => CATEGORIES.find((c) => c.slug === slug)!);
  return (
    <>
      <PageIntro eyebrow={d.languages.eyebrow} title={d.languages.title} lead={d.languages.lead} />
      <div className="container-page pb-20">
        <CategoryTiles categories={languages} locale={locale} columns={4} />
        <p className="mt-10 text-ink-2">
          {d.guides.lead}{" "}
          <Link href={href(locale, "/guides")} className="font-semibold text-accent hover:underline">
            {d.guides.title} →
          </Link>
        </p>
      </div>
    </>
  );
}
