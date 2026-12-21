import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { PRIVACY } from "@/content/legal";
import { LOCALES, t } from "@/lib/i18n";
import { resolveLocale } from "@/lib/params";
import { alternates, openGraph } from "@/lib/seo";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return {
    title: t(PRIVACY.title, locale),
    description: t(PRIVACY.summary, locale),
    alternates: alternates(locale, "/privacy"),
    openGraph: openGraph(locale),
  };
}

export default async function PrivacyPage({ params }: PageProps<"/[locale]/privacy">) {
  const locale = await resolveLocale(params);
  return <LegalPage doc={PRIVACY} locale={locale} other={{ path: "/terms", label: locale === "mn" ? "Үйлчилгээний нөхцөл" : "Terms of Use" }} />;
}
