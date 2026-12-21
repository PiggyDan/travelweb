import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { TERMS } from "@/content/legal";
import { LOCALES, t } from "@/lib/i18n";
import { resolveLocale } from "@/lib/params";
import { alternates, openGraph } from "@/lib/seo";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/terms">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return {
    title: t(TERMS.title, locale),
    description: t(TERMS.summary, locale),
    alternates: alternates(locale, "/terms"),
    openGraph: openGraph(locale),
  };
}

export default async function TermsPage({ params }: PageProps<"/[locale]/terms">) {
  const locale = await resolveLocale(params);
  return <LegalPage doc={TERMS} locale={locale} other={{ path: "/privacy", label: locale === "mn" ? "Нууцлалын бодлого" : "Privacy Policy" }} />;
}
