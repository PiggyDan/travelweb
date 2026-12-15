import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CampaignSubscribe } from "@/components/campaign-subscribe";
import { CAMPAIGN_SLUG, campaignTime, copy, fill } from "@/content/campaign-copy";
import { getBundle, getCourse } from "@/content/catalog";
import { backendGet } from "@/lib/backend";
import { href, t } from "@/lib/i18n";
import { resolveLocale } from "@/lib/params";

/**
 * STEPPEUM Learn & Win 2027: the public campaign page.
 * - DRAFT: the backend answers 404, so the page doesn't exist (except in a local preview).
 * - ANNOUNCEMENT_ONLY: coming soon, how qualifying is planned to work, and a double opt-in email list.
 * - Launched (ENROLLMENT_OPEN and later, reachable only with every launch gate approved): the official prizes,
 *   eligibility, key dates, rules link, entry call to action and, once verified and announced, the winners.
 */

interface PublicCampaign {
  status: string;
  timezone: string;
  enrollmentStart: string | null;
  enrollmentEnd: string | null;
  learningDeadline: string | null;
  videoDeadline: string | null;
  winnerAnnouncementAt: string | null;
  examPassPercent: number;
  videoMinSeconds: number;
  videoMaxSeconds: number;
}

interface Prize {
  position: number;
  titleEn: string; titleMn: string;
  descriptionEn: string; descriptionMn: string;
  inclusionsEn: string | null; inclusionsMn: string | null;
  exclusionsEn: string | null; exclusionsMn: string | null;
}

interface Official {
  prizes: Prize[];
  eligibleCountries: string[];
  eligibleCourses: string[];
  rulesVersion: string | null;
  winners: { position: number; firstName: string | null; countryCode: string }[];
}

const LAUNCHED = ["ENROLLMENT_OPEN", "ENROLLMENT_CLOSED", "LEARNING_IN_PROGRESS", "JUDGING", "WINNER_VERIFICATION", "COMPLETED"];

async function campaign() {
  return (await backendGet<PublicCampaign>(`/api/learn/campaign/${CAMPAIGN_SLUG}`)).data;
}

export async function generateMetadata({ params }: PageProps<"/[locale]/learn-and-win">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const data = await campaign();
  if (!data || data.status === "DRAFT") return { robots: { index: false } };
  const title = LAUNCHED.includes(data.status) ? t(copy.eyebrow, locale) : `${t(copy.eyebrow, locale)}: ${t(copy.comingSoon, locale)}`;
  return {
    title,
    description: t(LAUNCHED.includes(data.status) ? copy.leadLaunched : copy.lead, locale),
    alternates: { canonical: `/${locale}/learn-and-win`, languages: { en: "/en/learn-and-win", mn: "/mn/learn-and-win" } },
    openGraph: { title, description: t(LAUNCHED.includes(data.status) ? copy.leadLaunched : copy.lead, locale), images: ["/images/terelj-steppe.jpg"] },
  };
}

function Paragraphs({ text }: { text: string }) {
  return <>{text.split(/\n{2,}/).map((p, i) => <p key={i} className="mt-2 whitespace-pre-line">{p}</p>)}</>;
}

export default async function LearnAndWinPage({ params }: PageProps<"/[locale]/learn-and-win">) {
  const locale = await resolveLocale(params);
  const data = await campaign();
  if (!data) notFound();
  const launched = LAUNCHED.includes(data.status);
  const official = launched ? (await backendGet<Official>(`/api/learn/campaign/${CAMPAIGN_SLUG}/official`)).data : null;
  const open = data.status === "ENROLLMENT_OPEN";
  const mn = locale === "mn";
  const names = new Intl.DisplayNames([mn ? "mn" : "en"], { type: "region" });
  const when = (iso: string | null) => campaignTime(iso, data.timezone, locale) ?? t(copy.tbd, locale);
  const steps = [
    t(copy.how1, locale),
    t(copy.how2, locale),
    fill(t(copy.how3, locale), { pct: data.examPassPercent }),
    fill(t(copy.how4, locale), { min: data.videoMinSeconds, max: data.videoMaxSeconds }),
    t(copy.how5, locale),
  ];

  return (
    <div>
      {data.status === "DRAFT" && (
        <p role="status" className="bg-amber-200 px-4 py-2 text-center text-sm font-medium text-amber-950">{t(copy.draftPreview, locale)}</p>
      )}
      <section className="relative isolate overflow-hidden">
        <Image src="/images/terelj-steppe.jpg" alt={mn ? "Тэрэлжийн тал" : "The steppe at Terelj"} fill preload
          sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0e1a2b]/80 via-[#0e1a2b]/55 to-[#0e1a2b]/85" />
        <div className="container-page py-24 text-[#f6f1e7] md:py-36">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#d9c08b]">{t(copy.eyebrow, locale)}</p>
          <h1 className="display mt-4 max-w-3xl text-4xl md:text-6xl">{t(copy.headline, locale)}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#f6f1e7]/90">{t(launched ? copy.leadLaunched : copy.lead, locale)}</p>
          {open ? (
            <Link href={href(locale, "/dashboard/learn-and-win")} className="mt-8 inline-block rounded-full bg-[#d9c08b] px-6 py-3 font-medium text-[#0e1a2b]">
              {t(copy.enterCta, locale)} →
            </Link>
          ) : !launched && (
            <p className="mt-8 inline-block rounded-full border border-[#d9c08b]/60 px-4 py-1.5 text-sm text-[#d9c08b]">
              {t(copy.comingSoon, locale)} · {data.enrollmentStart ? `${t(copy.dateEnrollStart, locale)}: ${when(data.enrollmentStart)}` : t(copy.datesTbd, locale)}
            </p>
          )}
        </div>
      </section>

      <section className="container-page max-w-3xl py-14 md:py-20">
        {!launched && (
          <>
            <p className="text-lg leading-relaxed text-ink-2">{t(copy.notOpen, locale)}</p>
            <p className="mt-4 text-lg leading-relaxed text-ink-2">{t(copy.details, locale)}</p>
            <div className="mt-10 rounded-2xl border border-line p-6">
              <h2 className="font-display text-2xl text-ink">{t(copy.prizesTitle, locale)}</h2>
              <p className="mt-3 leading-relaxed text-ink-2">{t(copy.prizeTeaser, locale)}</p>
              <p className="mt-3 leading-relaxed text-ink-2">{t(copy.prizeIncludes, locale)}</p>
              <p className="mt-3 font-medium text-ink">{t(copy.rewardTeaser, locale)}</p>
            </div>
            {data.enrollmentStart && (
              <>
                <h2 className="display mt-12 text-3xl text-ink">{t(copy.plannedDates, locale)}</h2>
                <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                  {([[copy.dateEnrollStart, data.enrollmentStart], [copy.dateEnrollEnd, data.enrollmentEnd], [copy.dateVideo, data.videoDeadline],
                    [copy.dateWinners, data.winnerAnnouncementAt]] as const).map(([label, iso]) => (
                    <div key={label.en} className="rounded-xl bg-paper-2 p-4">
                      <dt className="text-sm text-ink-3">{t(label, locale)}</dt>
                      <dd className="mt-1 font-medium text-ink">{when(iso)}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
          </>
        )}

        <h2 className="display mt-12 text-3xl text-ink first:mt-0">{t(copy.howTitle, locale)}</h2>
        <ol className="mt-6 space-y-4">
          {steps.map((s, i) => (
            <li key={i} className="flex gap-4">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-ink font-medium text-paper">{i + 1}</span>
              <p className="pt-1 leading-relaxed text-ink-2">{s}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-ink-3">{t(copy.skillNote, locale)}</p>
        {!launched && <p className="mt-2 text-sm text-ink-3">{t(copy.howNote, locale)}</p>}

        {official && (
          <>
            <h2 className="display mt-14 text-3xl text-ink">{t(copy.keyDates, locale)}</h2>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              {([[copy.dateEnrollEnd, data.enrollmentEnd], [copy.dateLearning, data.learningDeadline],
                [copy.dateVideo, data.videoDeadline], [copy.dateWinners, data.winnerAnnouncementAt]] as const).map(([label, iso]) => (
                <div key={label.en} className="rounded-xl bg-paper-2 p-4">
                  <dt className="text-sm text-ink-3">{t(label, locale)}</dt>
                  <dd className="mt-1 font-medium text-ink">{when(iso)}</dd>
                </div>
              ))}
            </dl>

            {official.winners.length > 0 && (
              <>
                <h2 className="display mt-14 text-3xl text-ink">{t(copy.winnersTitle, locale)}</h2>
                <ul className="mt-4 space-y-2">
                  {official.winners.map((w) => (
                    <li key={w.position} className="rounded-xl border border-line p-4 text-ink">
                      {fill(t(copy.prizePosition, locale), { n: w.position })}: {w.firstName ?? t(copy.winnerAnon, locale)} · {names.of(w.countryCode) ?? w.countryCode}
                    </li>
                  ))}
                </ul>
              </>
            )}

            <h2 className="display mt-14 text-3xl text-ink">{t(copy.prizesTitle, locale)}</h2>
            <div className="mt-6 space-y-5">
              {official.prizes.map((p) => (
                <article key={p.position} className="rounded-2xl border border-line p-6">
                  <p className="text-sm uppercase tracking-wide text-accent">{fill(t(copy.prizePosition, locale), { n: p.position })}</p>
                  <h3 className="mt-1 font-display text-2xl text-ink">{mn ? p.titleMn : p.titleEn}</h3>
                  <div className="mt-2 text-ink-2"><Paragraphs text={mn ? p.descriptionMn : p.descriptionEn} /></div>
                  {(mn ? p.inclusionsMn : p.inclusionsEn) && (
                    <div className="mt-4 text-sm text-ink-2"><p className="font-medium text-ink">{t(copy.includes, locale)}</p><Paragraphs text={(mn ? p.inclusionsMn : p.inclusionsEn)!} /></div>
                  )}
                  {(mn ? p.exclusionsMn : p.exclusionsEn) && (
                    <div className="mt-4 text-sm text-ink-2"><p className="font-medium text-ink">{t(copy.excludes, locale)}</p><Paragraphs text={(mn ? p.exclusionsMn : p.exclusionsEn)!} /></div>
                  )}
                </article>
              ))}
            </div>

            <div className="mt-14 grid gap-8 sm:grid-cols-2">
              <div>
                <h2 className="font-display text-xl text-ink">{t(copy.eligibleCountries, locale)}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">
                  {official.eligibleCountries.map((c) => names.of(c) ?? c).sort((a, b) => a.localeCompare(b)).join(", ")}
                </p>
              </div>
              <div>
                <h2 className="font-display text-xl text-ink">{t(copy.eligibleCourses, locale)}</h2>
                <ul className="mt-2 space-y-1 text-sm">
                  {official.eligibleCourses.map((slug) => {
                    // Packs (e.g. "Chinese Languages", every level A1–C2) are bought on the pricing page, filtered to their language.
                    const bundle = getBundle(slug);
                    const course = bundle ? undefined : getCourse(slug);
                    const to = bundle ? `/pricing?lang=${slug.replace(/-all-levels$/, "")}` : `/courses/${slug}`;
                    const title = bundle ? t(bundle.title, locale) : course ? t(course.title, locale) : slug;
                    return <li key={slug}><Link className="text-accent hover:underline" href={href(locale, to)}>{title}</Link></li>;
                  })}
                </ul>
              </div>
            </div>
            <Link href={href(locale, "/learn-and-win/rules")} className="mt-10 inline-block rounded-full border border-ink px-5 py-2.5 text-ink hover:bg-paper-2">
              {t(copy.rulesLink, locale)} →
            </Link>
          </>
        )}

        {!launched && <div className="mt-14"><CampaignSubscribe /></div>}

        <Link href={href(locale, "/languages")} className="mt-10 block text-accent hover:underline">
          {t(copy.browse, locale)} →
        </Link>
      </section>
    </div>
  );
}
