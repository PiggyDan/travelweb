import { CalendarDays, Check, Users } from "lucide-react";
import { CurrencyNote, Price } from "@/components/shared/price";
import { ButtonLink } from "@/components/ui/button";
import { plural } from "@/i18n/format";
import { getDictionary } from "@/i18n/server";
import { routes } from "@/lib/routes";
import type { Tour } from "@/types/tour";

/** Desktop sticky booking panel: price, "choose your own dates", and one obvious next step. */
export async function BookingPanel({ tour }: { tour: Tour }) {
  const t = await getDictionary();

  return (
    <aside aria-label={t.booking.requestTitle} className="rounded-[1.75rem] bg-sky-950 p-8 text-felt-50 shadow-2xl shadow-sky-950/20">
      {tour.priceFrom ? (
        <>
          <p className="eyebrow text-copper-300">{t.common.from}</p>
          <p className="mt-2 flex items-baseline gap-2 font-display text-5xl font-light">
            <Price usd={tour.priceFrom.amount} showBase />
            <span className="font-sans text-sm font-normal text-sky-200">{t.common.perPerson}</span>
          </p>
        </>
      ) : (
        <p className="font-display text-4xl font-light">{t.tour.catalog.requestQuote}</p>
      )}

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

      <p className="mt-6 flex items-start gap-2 border-t border-white/15 pt-6 text-sm text-sky-200">
        <CalendarDays aria-hidden className="mt-0.5 size-4 shrink-0 text-copper-300" />
        {t.tour.flexibleDatesTitle}
      </p>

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
