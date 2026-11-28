import { plural } from "@/i18n/format";
import { getDictionary } from "@/i18n/server";
import type { Accommodation } from "@/types/tour";
import { TourSection } from "./tour-section";

export async function TourAccommodation({ accommodations }: { accommodations: readonly Accommodation[] }) {
  const t = await getDictionary();
  return (
    <TourSection id="accommodation" eyebrow={t.tour.whereYouStay} title={t.tour.accommodation}>
      <ul className="grid gap-4 sm:grid-cols-2">
        {accommodations.map((stay) => (
          <li key={`${stay.kind}-${stay.name}`} className="rounded-[1.25rem] border border-sand-300/80 bg-felt-50 p-6">
            <div className="flex items-center justify-between gap-4">
              <span className="eyebrow text-steppe-600">{t.labels.accommodation[stay.kind]}</span>
              <span className="text-xs font-semibold text-charcoal-500">
                {plural(stay.nights, t.common.night, t.common.nights)}
              </span>
            </div>
            <h3 className="mt-3 font-display text-xl text-sky-950">{stay.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-charcoal-600">{stay.description}</p>
          </li>
        ))}
      </ul>
    </TourSection>
  );
}
