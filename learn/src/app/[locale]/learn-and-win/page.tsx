import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CAMPAIGN_SLUG, copy } from "@/content/campaign-copy";
import { backendGet } from "@/lib/backend";
import { href, t } from "@/lib/i18n";
import { resolveLocale } from "@/lib/params";

/**
 * STEPPEUM Learn & Win 2027: the public "coming soon" page.
 * The backend returns 404 while the campaign is in DRAFT, so this page doesn't exist until the owner
 * approves the announcement-wording gate and moves the campaign to ANNOUNCEMENT_ONLY. It never
 * accepts entries and makes no prize, partner or date claims.
 */

interface PublicCampaign {
  status: string;
}

async function campaign() {
  return (await backendGet<PublicCampaign>(`/api/learn/campaign/${CAMPAIGN_SLUG}`)).data;
}

export async function generateMetadata({ params }: PageProps<"/[locale]/learn-and-win">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const data = await campaign();
  if (!data || data.status === "DRAFT") return { robots: { index: false } };
  const title = `${t(copy.eyebrow, locale)}: ${t(copy.comingSoon, locale)}`;
  return {
    title,
    description: t(copy.lead, locale),
    alternates: { canonical: `/${locale}/learn-and-win`, languages: { en: "/en/learn-and-win", mn: "/mn/learn-and-win" } },
    openGraph: { title, description: t(copy.lead, locale), images: ["/images/terelj-steppe.jpg"] },
  };
}

export default async function LearnAndWinPage({ params }: PageProps<"/[locale]/learn-and-win">) {
  const locale = await resolveLocale(params);
  const data = await campaign();
  if (!data) notFound();
  return (
    <div>
      {data.status === "DRAFT" && (
        <p role="status" className="bg-amber-200 px-4 py-2 text-center text-sm font-medium text-amber-950">{t(copy.draftPreview, locale)}</p>
      )}
      <section className="relative isolate overflow-hidden">
        <Image src="/images/terelj-steppe.jpg" alt={locale === "mn" ? "Тэрэлжийн тал" : "The steppe at Terelj"} fill preload
          sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0e1a2b]/80 via-[#0e1a2b]/55 to-[#0e1a2b]/85" />
        <div className="container-page py-24 text-[#f6f1e7] md:py-36">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#d9c08b]">{t(copy.eyebrow, locale)}</p>
          <h1 className="display mt-4 max-w-3xl text-4xl md:text-6xl">{t(copy.headline, locale)}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#f6f1e7]/90">{t(copy.lead, locale)}</p>
          <p className="mt-8 inline-block rounded-full border border-[#d9c08b]/60 px-4 py-1.5 text-sm text-[#d9c08b]">
            {t(copy.comingSoon, locale)} · {t(copy.datesTbd, locale)}
          </p>
        </div>
      </section>
      <section className="container-page max-w-3xl py-14 md:py-20">
        <p className="text-lg leading-relaxed text-ink-2">{t(copy.notOpen, locale)}</p>
        <p className="mt-4 text-lg leading-relaxed text-ink-2">{t(copy.details, locale)}</p>
        <Link href={href(locale, "/languages")} className="mt-8 inline-block text-accent hover:underline">
          {t(copy.browse, locale)} →
        </Link>
      </section>
    </div>
  );
}
