import { ArrowRight, CalendarDays, Info } from "lucide-react";
import { LocaleLink } from "@/components/shared/locale-link";
import { getDictionary } from "@/i18n/server";
import { routes } from "@/lib/routes";
import { TourSection } from "./tour-section";

/**
 * Dates: there are no fixed departures (owner's decision, 2026-11-30). Customers pick their own
 * start date in the booking request, and staff confirm availability and the price by email.
 */
export async function TourDepartures({ tourSlug }: { tourSlug: string }) {
  const t = await getDictionary();
  return (
    <TourSection id="departures" eyebrow={t.tour.departures} title={t.tour.flexibleDatesTitle}>
      <div className="flex flex-col gap-6 rounded-[1.5rem] border border-sand-300/70 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <p className="flex max-w-xl gap-3 text-charcoal-600">
          <CalendarDays aria-hidden className="mt-1 size-5 shrink-0 text-copper-600" />
          {t.tour.flexibleDatesBody}
        </p>
        <LocaleLink
          href={routes.book({ kind: "tour", item: tourSlug })}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-sky-950 px-6 text-[0.6875rem] font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:bg-sky-900"
        >
          {t.booking.requestThis}
          <ArrowRight aria-hidden className="size-4" />
        </LocaleLink>
      </div>
      <p className="mt-6 flex max-w-2xl gap-3 text-sm leading-relaxed text-charcoal-500">
        <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-copper-600" />
        {t.booking.availabilityNote}
      </p>
    </TourSection>
  );
}
