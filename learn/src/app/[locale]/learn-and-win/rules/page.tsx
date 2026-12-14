import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CAMPAIGN_SLUG, campaignTime, copy, fill } from "@/content/campaign-copy";
import { backendGet } from "@/lib/backend";
import { href, t } from "@/lib/i18n";
import { resolveLocale } from "@/lib/params";

/** The approved official rules. The API serves them only once the campaign has launched; before that this is a 404. */

interface Rules {
  version: string;
  effectiveAt: string | null;
  bodyEn: string;
  bodyMn: string;
}

async function rules() {
  return (await backendGet<Rules>(`/api/learn/campaign/${CAMPAIGN_SLUG}/rules`)).data;
}

export async function generateMetadata({ params }: PageProps<"/[locale]/learn-and-win/rules">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return {
    title: `${t(copy.eyebrow, locale)}: ${t(copy.rulesTitle, locale)}`,
    alternates: { canonical: `/${locale}/learn-and-win/rules`, languages: { en: "/en/learn-and-win/rules", mn: "/mn/learn-and-win/rules" } },
  };
}

export default async function RulesPage({ params }: PageProps<"/[locale]/learn-and-win/rules">) {
  const locale = await resolveLocale(params);
  const data = await rules();
  if (!data) notFound();
  const body = locale === "mn" ? data.bodyMn : data.bodyEn;
  return (
    <article className="container-page max-w-3xl py-14 md:py-20">
      <p className="text-sm uppercase tracking-[0.2em] text-accent">{t(copy.eyebrow, locale)}</p>
      <h1 className="display mt-3 text-4xl text-ink">{t(copy.rulesTitle, locale)}</h1>
      <p className="mt-3 text-sm text-ink-3">
        {fill(t(copy.rulesVersion, locale), { v: data.version })}
        {data.effectiveAt && ` · ${t(copy.effective, locale)}: ${campaignTime(data.effectiveAt, "Asia/Ulaanbaatar", locale)}`}
      </p>
      <div className="mt-10 whitespace-pre-line leading-relaxed text-ink-2">{body}</div>
      <Link href={href(locale, "/learn-and-win")} className="mt-12 inline-block text-accent hover:underline">← {t(copy.backToCampaign, locale)}</Link>
    </article>
  );
}
