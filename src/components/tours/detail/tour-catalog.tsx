import { ArrowRight, CalendarDays, Info, Users } from "lucide-react";
import { LocaleLink } from "@/components/shared/locale-link";
import { Price } from "@/components/shared/price";
import { format } from "@/i18n/format";
import { getDictionary } from "@/i18n/server";
import { INTL_LOCALES } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { formatDateRange } from "@/lib/utils";
import type { Locale } from "@/types/common";
import type { Tour } from "@/types/tour";
import { TourSection } from "./tour-section";

/** Sections shown only for tours managed in the Business Hub catalogue. */

/** A clear "draft" notice. Drafts only reach the pages on a local preview run (CATALOG_LOCAL_PREVIEW). */
export async function TourDraftNotice({ tour }: { tour: Tour }) {
  if (!tour.draft) return null;
  const t = await getDictionary();
  return (
    <div role="note" className="mb-10 flex gap-3 rounded-[1.25rem] border border-copper-300 bg-copper-50 p-5 text-sm text-charcoal-700">
      <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-copper-600" />
      <p>
        <span className="font-semibold text-sky-950">{t.tour.catalog.draftTitle}.</span> {t.tour.catalog.draftBody}
      </p>
    </div>
  );
}

/** Per-person price by group size. Tiers without a set price say "On request"; nothing is estimated. */
export async function TourPriceTiers({ tour }: { tour: Tour }) {
  const tiers = tour.priceTiers ?? [];
  // No published price at all ("Request a quote"): a table of empty group sizes would only suggest a pricing basis.
  if (tiers.every((tier) => tier.price === null)) return null;
  const t = await getDictionary();
  const label = (min: number, max: number) =>
    min === max
      ? format(min === 1 ? t.tour.catalog.travellersOne : t.tour.catalog.travellersExact, { min })
      : format(t.tour.catalog.travellers, { min, max });
  return (
    <TourSection id="prices" eyebrow={t.tour.catalog.pricesTitle} title={t.tour.catalog.pricesTitle}>
      <p className="-mt-4 mb-6 max-w-2xl text-charcoal-600">{t.tour.catalog.pricesBody}</p>
      <ul className="divide-y divide-sand-300/70 overflow-hidden rounded-[1.25rem] border border-sand-300/80">
        {tiers.map((tier) => (
          <li key={`${tier.paxMin}-${tier.paxMax}`} className="flex min-h-14 items-center justify-between gap-4 bg-felt-50 px-5 py-3">
            <span className="flex items-center gap-3 text-charcoal-700">
              <Users aria-hidden className="size-4 text-copper-600" />
              {label(tier.paxMin, tier.paxMax)}
            </span>
            {tier.price !== null ? (
              <Price usd={tier.price} className="font-display text-xl text-sky-950" />
            ) : (
              <span className="text-sm font-semibold text-charcoal-500">{t.tour.catalog.requestQuote}</span>
            )}
          </li>
        ))}
      </ul>
    </TourSection>
  );
}

/** Dated departures set by staff in the Hub. Without any, the usual "travel when it suits you" section shows. */
export async function TourScheduledDepartures({ tour, locale }: { tour: Tour; locale: Locale }) {
  const t = await getDictionary();
  return (
    <TourSection id="departures" eyebrow={t.tour.departures} title={t.tour.catalog.departuresTitle}>
      <p className="-mt-4 mb-6 max-w-2xl text-charcoal-600">{t.tour.catalog.departuresBody}</p>
      <ul className="space-y-3">
        {tour.departures.map((d) => (
          <li
            key={d.id}
            className="flex flex-col gap-3 rounded-[1.25rem] border border-sand-300/80 bg-felt-50 p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <span className="flex items-center gap-3 font-medium text-sky-950">
              <CalendarDays aria-hidden className="size-5 text-copper-600" />
              {formatDateRange(d.startDate, d.endDate, INTL_LOCALES[locale])}
            </span>
            <span className="flex items-center gap-5">
              {d.price ? (
                <Price usd={d.price.amount} className="text-charcoal-700" />
              ) : (
                <span className="text-sm text-charcoal-500">{t.tour.catalog.requestQuote}</span>
              )}
              <LocaleLink
                href={routes.book({ kind: "tour", item: tour.slug, departure: d.id })}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-sky-950 px-5 text-[0.6875rem] font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:bg-sky-900"
              >
                {t.tour.catalog.requestDate}
                <ArrowRight aria-hidden className="size-4" />
              </LocaleLink>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-6 flex max-w-2xl gap-3 text-sm leading-relaxed text-charcoal-500">
        <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-copper-600" />
        {t.booking.availabilityNote}
      </p>
    </TourSection>
  );
}
