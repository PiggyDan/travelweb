import { CalendarDays, Check, Users } from "lucide-react";
import { CurrencyNote, Price } from "@/components/shared/price";
import { ButtonLink } from "@/components/ui/button";
import { format, plural } from "@/i18n/format";
import { currentLocale, getDictionary } from "@/i18n/server";
import { INTL_LOCALES } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { formatDateRange } from "@/lib/utils";
import type { Tour } from "@/types/tour";

/** Desktop sticky booking panel: price, the next proposed dates, and one obvious next step. */
export async function BookingPanel({ tour }: { tour: Tour }) {
  const t = await getDictionary();
  const intl = INTL_LOCALES[await currentLocale()];
  const upcoming = tour.departures.filter((d) => d.status !== "full").slice(0, 3);

  return (
    <aside aria-label={t.booking.requestTitle} className="rounded-[1.75rem] bg-sky-950 p-8 text-felt-50 shadow-2xl shadow-sky-950/20">
      <p className="eyebrow text-copper-300">{t.common.from}</p>
      <p className="mt-2 flex items-baseline gap-2 font-display text-5xl font-light">
        <Price usd={tour.priceFrom.amount} showBase />
        <span className="font-sans text-sm font-normal text-sky-200">{t.common.perPerson}</span>
      </p>

      <dl className="mt-8 space-y-4 border-t border-white/15 pt-6 text-sm">
        <div className="flex items-center justify-between gap-4">
          <dt className="flex items-center gap-2 text-sky-200">
            <CalendarDays aria-hidden className="size-4 text-copper-300" />
            {t.tour.duration}
          </dt>
          <dd>{plural(tour.durationDays, t.common.day, t.common.days)}</dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="flex items-center gap-2 text-sky-200">
            <Users aria-hidden className="size-4 text-copper-300" />
            {t.tour.groupSize}
          </dt>
          <dd>
            {tour.groupSize.min}–{tour.groupSize.max}
          </dd>
        </div>
      </dl>

      {upcoming.length > 0 && (
        <div className="mt-6 border-t border-white/15 pt-6">
          <p className="text-xs font-semibold tracking-[0.18em] text-sky-200 uppercase">{t.booking.proposedDates}</p>
          <ul className="mt-3 space-y-2 text-sm">
            {upcoming.map((departure) => (
              <li key={departure.id} className="flex justify-between gap-4">
                <span>{formatDateRange(departure.startDate, departure.endDate, intl)}</span>
                <Price usd={departure.price.amount} className="text-sky-200" />
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-sky-300">{format(t.tour.departuresCount, { count: tour.departures.length })} · {t.booking.status.available}</p>
        </div>
      )}

      <div className="mt-8 space-y-3">
        <ButtonLink href={routes.book({ kind: "tour", item: tour.slug })} variant="light" className="w-full">
          {t.booking.requestThis}
        </ButtonLink>
        <ButtonLink href={routes.tourInquiry(tour.slug)} variant="outline-light" className="w-full">
          {t.booking.askQuestion}
        </ButtonLink>
      </div>

      <ul className="mt-8 space-y-2 text-xs text-sky-200">
        {t.booking.reassurance.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <Check aria-hidden className="size-3.5 text-copper-300" />
            {item}
          </li>
        ))}
      </ul>
      <CurrencyNote className="mt-4 leading-relaxed text-sky-300" />
    </aside>
  );
}
