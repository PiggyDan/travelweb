import { ArrowRight, Info } from "lucide-react";
import { LocaleLink } from "@/components/shared/locale-link";
import { Price } from "@/components/shared/price";
import { format } from "@/i18n/format";
import { currentLocale, getDictionary } from "@/i18n/server";
import { INTL_LOCALES } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { formatDateRange } from "@/lib/utils";
import type { TourDate, TourType } from "@/types/tour";
import { TourSection } from "./tour-section";

interface TourDeparturesProps {
  tourSlug: string;
  tourType: TourType;
  departures: readonly TourDate[];
}

/**
 * Proposed dates. Each one opens the booking request with that date selected;
 * availability is confirmed by staff, so no seat counts or scarcity labels.
 */
export async function TourDepartures({ tourSlug, tourType, departures }: TourDeparturesProps) {
  const t = await getDictionary();
  const intl = INTL_LOCALES[await currentLocale()];
  const flexible = tourType !== "group";
  return (
    <TourSection id="departures" eyebrow={t.tour.departures} title={flexible ? t.tour.flexibleDatesTitle : t.tour.groupDatesTitle}>
      {flexible && <p className="mb-8 max-w-2xl text-charcoal-600">{t.tour.flexibleDatesBody}</p>}
      <ul className="divide-y divide-sand-300/70 border-y border-sand-300/70">
        {departures.map((departure) => {
          const dates = formatDateRange(departure.startDate, departure.endDate, intl);
          const bookable = departure.status !== "full";
          return (
            <li key={departure.id} className="grid gap-4 py-5 sm:grid-cols-[1fr_auto_auto] sm:items-center sm:gap-8">
              <div>
                <p className="font-display text-xl text-sky-950">{dates}</p>
                <p className="mt-1 text-xs font-semibold tracking-[0.14em] text-steppe-600 uppercase">{t.booking.status[departure.status]}</p>
              </div>
              <p className="text-sm text-charcoal-500">
                <Price usd={departure.price.amount} className="font-display text-xl text-sky-950" /> {t.tour.perPersonShort}
              </p>
              {bookable ? (
                <LocaleLink
                  href={routes.book({ kind: "tour", item: tourSlug, departure: departure.id })}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-sky-950/30 px-5 text-[0.6875rem] font-semibold tracking-[0.18em] text-sky-950 uppercase transition-colors hover:border-sky-950 hover:bg-sky-950/5"
                >
                  {t.tour.request}
                  <span className="sr-only"> {format(t.tour.requestDate, { dates })}</span>
                  <ArrowRight aria-hidden className="size-4" />
                </LocaleLink>
              ) : (
                <span className="text-xs text-charcoal-500">{t.tour.notBookable}</span>
              )}
            </li>
          );
        })}
      </ul>
      <p className="mt-6 flex max-w-2xl gap-3 text-sm leading-relaxed text-charcoal-500">
        <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-copper-600" />
        {t.booking.availabilityNote}
      </p>
    </TourSection>
  );
}
