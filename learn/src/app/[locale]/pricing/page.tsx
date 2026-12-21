import { Check, Landmark } from "lucide-react";
import type { Metadata } from "next";
import { LanguageCourses, LanguageFilter, PackCard, bundleLanguage, groupByLanguage, packSaving } from "@/components/pricing";
import { getDictionary } from "@/lib/dictionary";
import { t } from "@/lib/i18n";
import { resolveLocale } from "@/lib/params";
import { pricedBundles, pricedCourses } from "@/lib/prices";
import { alternates, openGraph } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/pricing">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return {
    title: locale === "mn" ? "Үнэ: сургалт, багц" : "Pricing: Courses and Packs",
    description:
      locale === "mn"
        ? "Сургалт бүрийн үнэ, хэл бүрийн A1–C2 багц. Нэг удаа төлж хугацаагүй үзнэ. Картаар эсвэл банкны шилжүүлгээр."
        : "Prices for every Steppeum Learn course and pack: pay once per language level or buy all six levels of a language as a pack. Lifetime access, card or bank transfer.",
    alternates: alternates(locale, "/pricing"),
    openGraph: openGraph(locale),
  };
}

export default async function PricingPage({ params, searchParams }: PageProps<"/[locale]/pricing">) {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  const [courses, allBundles, query] = await Promise.all([pricedCourses(), pricedBundles(), searchParams]);

  // Everything shown comes from the catalogue: published courses with a price, and packs whose courses are all on sale.
  const paid = courses.filter((c) => c.status === "published" && c.price);
  const groups = groupByLanguage(paid);
  const titleOf = (key: string) => groups.find((g) => g.key === key)?.title;
  const bundles = allBundles.filter(
    (b) => b.courses.length === b.includes.length && b.courses.every((c) => c.status === "published" && c.price) && titleOf(bundleLanguage(b)),
  );

  // The language picked in the filter (?lang=…); every language by default.
  const wanted = typeof query.lang === "string" ? query.lang : "all";
  const active = groups.some((g) => g.key === wanted) ? wanted : "all";
  const shownGroups = active === "all" ? groups : groups.filter((g) => g.key === active);
  const shownBundles = active === "all" ? bundles : bundles.filter((b) => bundleLanguage(b) === active);

  // "Best value": the shown pack that saves the largest share, only when there is a choice to make.
  const best =
    shownBundles.length > 1
      ? shownBundles
          .map((b) => ({ slug: b.slug, share: packSaving(b, locale)?.share ?? 0 }))
          .reduce((a, b) => (b.share > a.share ? b : a), { slug: "", share: 0 }).slug
      : "";

  return (
    <div className="container-page pt-14 pb-20 md:pt-20">
      <header className="max-w-3xl">
        <p className="eyebrow">{d.pricing.eyebrow}</p>
        <h1 className="display mt-3 text-4xl text-ink md:text-[3.4rem]">{d.pricing.title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">{d.pricing.lead}</p>
      </header>

      <div className="mt-10 border-t border-line pt-8">
        <LanguageFilter groups={groups} active={active} locale={locale} d={d} />
      </div>

      {shownBundles.length > 0 && (
        <section aria-labelledby="packs" className="mt-14">
          <p className="eyebrow">{d.pricing.packsTitle}</p>
          <h2 id="packs" className="display mt-3 text-3xl text-ink md:text-4xl">
            {d.pricing.packsHeading}
          </h2>
          <p className="mt-3 max-w-2xl text-ink-2">{d.pricing.packsLead}</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {shownBundles.map((bundle) => (
              <PackCard
                key={bundle.slug}
                bundle={bundle}
                language={t(titleOf(bundleLanguage(bundle))!, locale)}
                highlight={bundle.slug === best}
                locale={locale}
                d={d}
              />
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="single" className="mt-16 border-t border-line pt-14">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">{d.pricing.singleTitle}</p>
            <h2 id="single" className="display mt-3 text-3xl text-ink md:text-4xl">
              {d.pricing.singleHeading}
            </h2>
            <p className="mt-3 text-ink-2">{d.pricing.singleLead}</p>
          </div>
          <p className="flex items-center gap-2 text-sm text-ink-2">
            <Check className="size-4 text-good" aria-hidden /> {d.course.oneTime}
          </p>
        </div>
        <div className={`mt-8 grid gap-6 ${shownGroups.length > 1 ? "lg:grid-cols-2" : ""}`}>
          {shownGroups.map((group) => (
            <LanguageCourses key={group.key} group={group} wide={shownGroups.length === 1} locale={locale} d={d} />
          ))}
        </div>
      </section>

      <section aria-labelledby="included" className="mt-16 border-t border-line pt-14">
        <p className="eyebrow">{d.pricing.includedEyebrow}</p>
        <h2 id="included" className="display mt-3 text-3xl text-ink md:text-4xl">
          {d.pricing.includedTitle}
        </h2>
        <ul className="mt-8 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {d.pricing.included.map((item) => (
            <li key={item} className="flex gap-3 text-ink-2">
              <Check className="mt-1 size-4 shrink-0 text-good" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16 flex gap-5 rounded-2xl border border-line bg-paper-2/60 p-6 md:p-8">
        <Landmark className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
        <div>
          <h2 className="text-lg font-semibold text-ink">{d.pricing.payment}</h2>
          <p className="mt-2 max-w-3xl leading-relaxed text-ink-2">{d.pricing.paymentBody}</p>
          <p className="mt-2 max-w-3xl text-sm text-ink-3">{d.pricing.rateNote}</p>
        </div>
      </section>
    </div>
  );
}
