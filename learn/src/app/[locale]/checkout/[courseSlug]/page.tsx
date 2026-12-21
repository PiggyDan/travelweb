import { CheckCircle2, CreditCard, Info, Landmark, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CardCheckout, CheckoutForm } from "@/components/order-ui";
import { backendGet, getMe } from "@/lib/backend";
import { getDictionary } from "@/lib/dictionary";
import { formatPrice, href, t } from "@/lib/i18n";
import { formatAmount } from "@/lib/money";
import { resolveLocale } from "@/lib/params";
import { pricedBundle, pricedCourse } from "@/lib/prices";

export const metadata: Metadata = { robots: { index: false } };

interface PaymentOptions {
  courseSlug: string;
  options: { currency: string; amount: string; available: boolean }[];
  card: boolean;
}

/**
 * Enrollment for a paid course: by card through Polar (unlocked automatically once Polar confirms the
 * payment to our server), or by manual bank transfer confirmed by staff in the Business Hub.
 * Nothing on this page charges money or unlocks a course by itself. All sales are final.
 */
export default async function CheckoutPage({ params }: PageProps<"/[locale]/checkout/[courseSlug]">) {
  const locale = await resolveLocale(params);
  const slug = (await params).courseSlug;
  const [single, bundle] = await Promise.all([pricedCourse(slug), pricedBundle(slug)]);
  // What is being bought: one course, or a bundle (which unlocks each of its courses).
  const course =
    bundle
      ? { slug: bundle.slug, title: bundle.title, image: bundle.image, price: bundle.price, includes: bundle.includes, page: "/my-learning" }
      : single && single.status === "published" && single.price
        ? { slug: single.slug, title: single.title, image: single.image, price: single.price, includes: [single.slug], page: `/courses/${single.slug}` }
        : notFound();
  const d = getDictionary(locale);
  const price = formatPrice(course.price, locale);
  const [me, options] = await Promise.all([getMe(), backendGet<PaymentOptions>(`/api/learn/courses/${course.slug}/payment-options`)]);
  const enrolled = course.includes.every((s) => me?.enrollments.includes(s));
  const here = href(locale, `/checkout/${course.slug}`);

  // MNT first for Mongolian visitors, USD first otherwise.
  const rank = locale === "mn" ? ["MNT", "USD"] : ["USD", "MNT"];
  const opts = [...(options.data?.options ?? [])].sort((a, b) => rank.indexOf(a.currency) - rank.indexOf(b.currency));
  const card = Boolean(options.data?.card) && !enrolled;

  return (
    <div className="container-page grid max-w-5xl gap-10 py-14 md:grid-cols-[1fr_20rem] md:py-20">
      <div>
        <p className="eyebrow">{d.checkout.title}</p>
        <h1 className="display mt-3 text-4xl text-ink">{t(course.title, locale)}</h1>

        {card && (
          <section className="mt-10 rounded-2xl border-2 border-ink bg-card p-6">
            <h2 className="flex items-center gap-2 font-semibold text-ink">
              <CreditCard className="size-4 text-accent" aria-hidden /> {d.checkout.cardTitle}
            </h2>
            <p className="mt-2 mb-5 text-sm text-ink-2">{d.checkout.cardBody}</p>
            {me ? (
              <CardCheckout courseSlug={course.slug} priceLabel={price.usd} />
            ) : (
              <div className="flex flex-wrap gap-3">
                <Link href={`${href(locale, "/register")}?next=${encodeURIComponent(here)}`} className="btn btn-primary">
                  {d.auth.submitRegister}
                </Link>
                <Link href={`${href(locale, "/login")}?next=${encodeURIComponent(here)}`} className="btn btn-secondary">
                  {d.auth.submitSignIn}
                </Link>
              </div>
            )}
          </section>
        )}

        {card && <h2 className="mt-10 text-sm font-semibold tracking-wide text-ink-3 uppercase">{d.checkout.orBank}</h2>}
        <section className={card ? "mt-4 rounded-2xl border border-line bg-card p-6" : "mt-10 rounded-2xl border border-line bg-card p-6"}>
          <h2 className="flex items-center gap-2 font-semibold text-ink">
            <Landmark className="size-4 text-accent" aria-hidden /> {d.checkout.manual}
          </h2>
          <p className="mt-2 text-sm text-ink-2">{d.checkout.manualBody}</p>
          <ol className="mt-6 space-y-4">
            {d.checkout.steps.map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-paper-2 text-sm font-semibold text-ink">{i + 1}</span>
                <span className="pt-0.5 text-ink-2">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-6 rounded-2xl border border-line bg-card p-6">
          {enrolled ? (
            <div>
              <p className="flex items-center gap-2 font-semibold text-good">
                <CheckCircle2 className="size-5" aria-hidden /> {d.checkout.alreadyEnrolled}
              </p>
              <Link href={href(locale, course.page)} className="btn btn-primary mt-5">
                {d.checkout.goToCourse}
              </Link>
            </div>
          ) : me ? (
            <CheckoutForm
              courseSlug={course.slug}
              orderPath={href(locale, "/orders")}
              options={opts.filter((o) => o.available).map((o) => ({
                ...o,
                label: o.currency === "USD" ? d.checkout.usdOption : d.checkout.mntOption,
                display: formatAmount(o.amount, o.currency),
              }))}
            />
          ) : (
            <div>
              <p className="flex items-start gap-2.5 text-sm text-ink-2">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden /> {d.checkout.signInFirst}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href={`${href(locale, "/register")}?next=${encodeURIComponent(here)}`} className="btn btn-primary">
                  {d.auth.submitRegister}
                </Link>
                <Link href={`${href(locale, "/login")}?next=${encodeURIComponent(here)}`} className="btn btn-secondary">
                  {d.auth.submitSignIn}
                </Link>
              </div>
            </div>
          )}
        </section>
        <p className="mt-6 text-sm text-ink-3">{d.checkout.feesNote}</p>
        <p className="mt-3 flex gap-2 text-sm text-ink-2">
          <Info className="mt-0.5 size-4 shrink-0 text-ochre" aria-hidden />
          <span>
            <strong className="text-ink">{d.checkout.finalSaleTitle}.</strong> {d.checkout.finalSaleBody}{" "}
            <Link href={href(locale, "/terms")} className="text-accent hover:underline">
              {locale === "mn" ? "Үйлчилгээний нөхцөл" : "Terms of Use"}
            </Link>
          </span>
        </p>
      </div>

      <aside className="self-start rounded-2xl border border-line bg-card p-5">
        <p className="text-sm font-semibold text-ink">{d.checkout.summary}</p>
        <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-xl bg-paper-2">
          <Image src={course.image} alt="" fill sizes="20rem" className="object-cover" />
        </div>
        <p className="mt-4 text-sm text-ink">{t(course.title, locale)}</p>
        {bundle && (
          <ul className="mt-3 space-y-1.5 text-xs text-ink-2">
            {bundle.courses.map((c) => (
              <li key={c.slug} className="flex gap-1.5">
                <CheckCircle2 className="mt-px size-3.5 shrink-0 text-good" aria-hidden /> {t(c.title, locale)}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-4 flex items-baseline justify-between border-t border-line pt-4">
          <span className="text-sm text-ink-3">{d.course.price}</span>
          <span className="text-right">
            <span className="block font-display text-2xl text-ink">{price.primary}</span>
            {locale === "mn" && price.primary !== price.usd && <span className="block text-sm text-ink-3">{price.usd}</span>}
          </span>
        </div>
        <p className="mt-3 text-xs text-ink-3">{d.checkout.rateNote}</p>
      </aside>
    </div>
  );
}
