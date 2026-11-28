import { Activity, CalendarDays, MapPin, Tag, Users } from "lucide-react";
import { Price } from "@/components/shared/price";
import { format, plural } from "@/i18n/format";
import { getDictionary } from "@/i18n/server";
import type { Tour } from "@/types/tour";

/** Key facts shown in the tour hero. */
export async function TourFacts({ tour }: { tour: Tour }) {
  const t = await getDictionary();
  const facts = [
    { label: t.destination.location, value: tour.regionLabel, Icon: MapPin },
    { label: t.tour.duration, value: plural(tour.durationDays, t.common.day, t.common.days), Icon: CalendarDays },
    { label: t.tour.priceFrom, value: <Price usd={tour.priceFrom.amount} />, Icon: Tag },
    {
      label: t.tour.groupSize,
      value: `${tour.groupSize.min}–${tour.groupSize.max} · ${t.journey.planner.styles[tour.type]}`,
      Icon: Users,
    },
    { label: t.tour.activity, value: t.labels.activity[tour.activityLevel], Icon: Activity },
  ];

  return (
    <>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/20 pt-8 sm:grid-cols-3 lg:grid-cols-5">
        {facts.map(({ label, value, Icon }) => (
          <div key={label}>
            <dt className="flex items-center gap-2 text-[0.6875rem] font-semibold tracking-[0.18em] text-sky-200 uppercase">
              <Icon aria-hidden className="size-3.5 text-copper-300" />
              {label}
            </dt>
            <dd className="mt-2 font-display text-lg text-white sm:text-xl">{value}</dd>
          </div>
        ))}
      </dl>
      {/* Outside the list: a <dl> may only hold term/description groups. */}
      <p className="sr-only">{format(t.tour.departuresCount, { count: tour.departures.length })}</p>
    </>
  );
}
