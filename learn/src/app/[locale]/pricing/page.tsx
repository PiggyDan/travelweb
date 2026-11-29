import { Check, Landmark } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { COURSES } from "@/content/catalog";
import { getDictionary } from "@/lib/dictionary";
import { formatPrice, href, t } from "@/lib/i18n";
import { resolveLocale } from "@/lib/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/pricing">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return { title: getDictionary(locale).nav.pricing, alternates: { canonical: `/${locale}/pricing` } };
}

export default async function PricingPage({ params }: PageProps<"/[locale]/pricing">) {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  const paid = COURSES.filter((c) => c.status === "published" && c.price);

  return (
    <>
      <PageIntro title={d.pricing.title} lead={d.pricing.lead} />
      <div className="container-page">
        <div className="grid gap-5 lg:grid-cols-3">
          <Plan title={d.pricing.freeTitle} price={d.pricing.freePrice} body={d.pricing.freeBody} cta={{ label: d.nav.free, to: href(locale, "/free-lessons") }} />
          <div className="flex flex-col rounded-2xl border-2 border-ink bg-card p-7">
            <h2 className="text-lg font-semibold text-ink">{d.pricing.courseTitle}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">{d.pricing.courseBody}</p>
            <ul className="mt-6 space-y-3 border-t border-line pt-5">
              {paid.map((course) => {
                const price = formatPrice(course.price!, locale);
                return (
                  <li key={course.slug} className="flex items-baseline justify-between gap-4">
                    <Link href={href(locale, `/courses/${course.slug}`)} className="text-sm text-ink hover:underline">
                      {t(course.title, locale)}
                    </Link>
                    <span className="text-right">
                      <span className="block font-display text-2xl text-ink">{price.primary}</span>
                      <span className="block text-xs text-ink-3">{price.secondary}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
            <ul className="mt-6 space-y-2 text-sm text-ink-2">
              <li className="flex gap-2">
                <Check className="mt-0.5 size-4 text-good" aria-hidden /> {d.course.oneTime}
              </li>
            </ul>
          </div>
          <Plan title={d.pricing.memberTitle} price={d.pricing.soon} body={d.pricing.memberBody} muted />
        </div>

        <section className="mt-12 flex gap-5 rounded-2xl border border-line bg-paper-2/60 p-6 md:p-8">
          <Landmark className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
          <div>
            <h2 className="text-lg font-semibold text-ink">{d.pricing.payment}</h2>
            <p className="mt-2 max-w-3xl leading-relaxed text-ink-2">{d.pricing.paymentBody}</p>
          </div>
        </section>
      </div>
    </>
  );
}

function Plan({ title, price, body, cta, muted }: { title: string; price: string; body: string; cta?: { label: string; to: string }; muted?: boolean }) {
  return (
    <div className={`flex flex-col rounded-2xl border border-line bg-card p-7 ${muted ? "opacity-80" : ""}`}>
      <h2 className="text-lg font-semibold text-ink">{title}</h2>
      <p className="mt-4 font-display text-4xl text-ink">{price}</p>
      <p className="mt-3 text-sm leading-relaxed text-ink-2">{body}</p>
      {cta && (
        <div className="mt-auto pt-6">
          <Link href={cta.to} className="btn btn-secondary w-full">
            {cta.label}
          </Link>
        </div>
      )}
    </div>
  );
}
