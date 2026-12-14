import { ArrowUpRight, Car, FileText, Plane, ShieldCheck } from "lucide-react";
import { LocaleLink } from "@/components/shared/locale-link";
import { format } from "@/i18n/format";
import { getDictionary, getTx } from "@/i18n/server";
import { routes } from "@/lib/routes";
import type { Tour } from "@/types/tour";
import { TourSection } from "./tour-section";

/** Overland distance and whether domestic flights appear, both read from the itinerary itself. */
function transportFacts(tour: Tour) {
  const km = tour.itinerary.reduce((sum, day) => sum + (day.distanceKm ?? 0), 0);
  const flights = tour.itinerary.some((day) => /\b(fly|flight|flights)\b/i.test(`${day.title} ${day.description}`));
  return { km: Math.round(km / 10) * 10, flights };
}

export async function TourTransport({ tour }: { tour: Tour }) {
  const t = await getDictionary();
  if (tour.transport?.length) {
    return (
      <TourSection id="transport" eyebrow={t.tour.transport} title={t.tour.gettingAround}>
        <ul className="grid gap-4 sm:grid-cols-2">
          {tour.transport.map((line) => (
            <li key={line} className="flex gap-4 rounded-[1.25rem] border border-sand-300/80 bg-felt-50 p-6">
              {/\b(fly|flight|flights)\b|нисэх|онгоц/i.test(line) ? (
                <Plane aria-hidden className="size-5 shrink-0 text-copper-600" strokeWidth={1.5} />
              ) : (
                <Car aria-hidden className="size-5 shrink-0 text-copper-600" strokeWidth={1.5} />
              )}
              <p className="leading-relaxed text-charcoal-700">{line}</p>
            </li>
          ))}
        </ul>
      </TourSection>
    );
  }
  const { km, flights } = transportFacts(tour);
  return (
    <TourSection id="transport" eyebrow={t.tour.transport} title={t.tour.gettingAround}>
      <ul className="grid gap-4 sm:grid-cols-2">
        <li className="rounded-[1.25rem] border border-sand-300/80 bg-felt-50 p-6">
          <Car aria-hidden className="size-5 text-copper-600" strokeWidth={1.5} />
          <p className="mt-4 font-display text-xl text-sky-950">{km > 0 ? format(t.tour.totalDistance, { km }) : t.tour.transport}</p>
          <p className="mt-2 text-sm leading-relaxed text-charcoal-600">{t.tour.transportBody}</p>
        </li>
        {flights && (
          <li className="rounded-[1.25rem] border border-sand-300/80 bg-felt-50 p-6">
            <Plane aria-hidden className="size-5 text-copper-600" strokeWidth={1.5} />
            <p className="mt-4 font-display text-xl text-sky-950">{t.tour.flightsIncluded}</p>
          </li>
        )}
      </ul>
    </TourSection>
  );
}

/**
 * Built-in tours are run by Steppeum Tour. Hub-managed tours carry their own operator, which the owner confirms;
 * until then the section says so instead of naming anyone.
 */
export async function TourOperator({ tour }: { tour?: Tour } = {}) {
  const tx = await getTx();
  const t = await getDictionary();
  if (tour && tour.operator !== undefined) {
    return (
      <TourSection id="operator" eyebrow={t.tour.operator} title={t.tour.whoRunsIt}>
        <div className="rounded-[1.5rem] bg-sand-100 p-6 sm:p-8">
          <p className="font-display text-2xl text-sky-950">{tour.operator ?? t.tour.catalog.operatorPending}</p>
          <p className="mt-3 max-w-xl leading-relaxed text-charcoal-600">{t.tour.catalog.operatorBody}</p>
        </div>
      </TourSection>
    );
  }
  return (
    <TourSection id="operator" eyebrow={t.tour.operator} title={t.tour.whoRunsIt}>
      <div className="flex flex-col gap-6 rounded-[1.5rem] bg-sand-100 p-6 sm:flex-row sm:items-start sm:p-8">
        <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-2xl bg-copper-600 font-display text-2xl text-white">S</span>
        <div>
          <p className="font-display text-2xl text-sky-950">{tx("Steppeum Tour")}</p>
          <p className="mt-3 max-w-xl leading-relaxed text-charcoal-600">{t.tour.operatorBody}</p>
          <LocaleLink
            href={routes.partner("steppeum-tour")}
            className="mt-5 inline-flex items-center gap-2 text-[0.6875rem] font-semibold tracking-[0.18em] text-sky-950 uppercase hover:text-copper-600"
          >
            {t.tour.viewOperator}
            <ArrowUpRight aria-hidden className="size-4" />
          </LocaleLink>
        </div>
      </div>
    </TourSection>
  );
}

export async function TourTerms() {
  const t = await getDictionary();
  return (
    <TourSection id="terms" eyebrow={t.tour.cancellation} title={t.tour.beforeYouBook}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-[1.25rem] border border-sand-300/80 bg-felt-50 p-6">
          <ShieldCheck aria-hidden className="size-5 text-copper-600" strokeWidth={1.5} />
          <p className="mt-4 leading-relaxed text-charcoal-700">{t.tour.cancellationBody}</p>
          <p className="mt-4 text-xs font-semibold text-copper-700">{t.tour.draftTerms}</p>
        </div>
        <div className="rounded-[1.25rem] border border-sand-300/80 bg-felt-50 p-6">
          <FileText aria-hidden className="size-5 text-copper-600" strokeWidth={1.5} />
          <ol className="mt-4 space-y-3 text-sm text-charcoal-700">
            {t.booking.steps.map((step, index) => (
              <li key={step.title}>
                <span className="font-semibold text-sky-950">
                  {index + 1}. {step.title}
                </span>{" "}
                {step.body}
              </li>
            ))}
          </ol>
          <LocaleLink href={routes.bookingTerms} className="mt-5 inline-flex items-center gap-2 text-[0.6875rem] font-semibold tracking-[0.18em] text-sky-950 uppercase hover:text-copper-600">
            {t.tour.readTerms}
            <ArrowUpRight aria-hidden className="size-4" />
          </LocaleLink>
        </div>
      </div>
    </TourSection>
  );
}
