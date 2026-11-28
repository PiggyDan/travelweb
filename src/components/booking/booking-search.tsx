"use client";

import { BedDouble, Car, Compass, Map as MapIcon, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { localizePath } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { monthToSeason } from "@/lib/seasons";
import { MonthSelect } from "@/components/forms/month-select";
import { useToday } from "@/lib/use-today";
import { cn } from "@/lib/utils";
import type { SelectOption } from "@/types/common";

type Tab = "tours" | "stays" | "experiences" | "transfers";

const TABS: { id: Tab; Icon: typeof Search }[] = [
  { id: "tours", Icon: MapIcon },
  { id: "stays", Icon: BedDouble },
  { id: "experiences", Icon: Compass },
  { id: "transfers", Icon: Car },
];

interface BookingSearchProps {
  destinations: SelectOption[];
  experiences: SelectOption[];
  tone?: "glass" | "solid";
  className?: string;
}

function FieldShell({ id, label, children, className }: { id: string; label: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("relative flex min-w-0 flex-col justify-center px-4 py-2.5", className)}>
      <label htmlFor={id} className="text-[0.625rem] font-semibold tracking-[0.18em] uppercase opacity-70">
        {label}
      </label>
      {children}
    </div>
  );
}

const control =
  "mt-0.5 w-full min-w-0 appearance-none bg-transparent text-[0.9375rem] font-medium outline-none [color-scheme:light] dark:[color-scheme:dark] focus-visible:underline";

/**
 * The booking search bar: one place to look for tours, stays, experiences and
 * airport transfers. It only navigates — results pages and request forms do
 * the rest — so nothing here can claim availability it doesn't know.
 */
export function BookingSearch({ destinations, experiences, tone = "glass", className }: BookingSearchProps) {
  const { t, locale } = usePreferences();
  const s = t.search;
  const router = useRouter();
  const uid = useId();
  const [tab, setTab] = useState<Tab>("tours");
  const [destination, setDestination] = useState("");
  const [month, setMonth] = useState("");
  const [date, setDate] = useState("");
  const [travellers, setTravellers] = useState(2);
  const [nights, setNights] = useState(2);
  const [experience, setExperience] = useState("");
  const [route, setRoute] = useState("airport-city");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = new URLSearchParams();
    let path: string = routes.tours;
    if (tab === "tours") {
      if (destination) query.set("destination", destination);
      if (month) query.set("season", monthToSeason(month));
      query.set("travellers", String(travellers));
    } else if (tab === "experiences") {
      if (experience) query.set("experience", experience);
      if (month) query.set("season", monthToSeason(month));
    } else if (tab === "stays") {
      path = routes.stays;
      if (date) query.set("date", date);
      query.set("nights", String(nights));
      query.set("guests", String(travellers));
    } else {
      path = routes.transfers;
      query.set("route", route);
      if (date) query.set("date", date);
      query.set("passengers", String(travellers));
    }
    const search = query.toString();
    router.push(localizePath(locale, search ? `${path}?${search}` : path));
  }

  const glass = tone === "glass";
  const today = useToday() || undefined;

  return (
    <div className={cn("w-full", className)}>
      <div role="tablist" aria-label={s.label} className="mb-2 flex gap-1 overflow-x-auto [scrollbar-width:none]">
        {TABS.map(({ id, Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`${uid}-tab-${id}`}
            aria-selected={tab === id}
            aria-controls={`${uid}-panel`}
            onClick={() => setTab(id)}
            className={cn(
              "inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full px-3 text-xs font-semibold tracking-[0.08em] uppercase transition-colors sm:px-4 sm:tracking-[0.12em]",
              glass
                ? tab === id
                  ? "bg-felt-50 text-sky-950"
                  : "text-white/85 hover:bg-white/10"
                : tab === id
                  ? "bg-sky-950 text-felt-50 dark:bg-felt-100 dark:text-sky-950"
                  : "text-charcoal-600 hover:bg-sky-950/5",
            )}
          >
            <Icon aria-hidden className="hidden size-3.5 sm:block" strokeWidth={1.75} />
            {s.tabs[id]}
          </button>
        ))}
      </div>

      <form
        id={`${uid}-panel`}
        role="tabpanel"
        aria-labelledby={`${uid}-tab-${tab}`}
        onSubmit={submit}
        className={cn(
          "grid grid-cols-2 overflow-hidden rounded-[1.5rem] sm:flex sm:items-stretch sm:rounded-full",
          glass
            ? "bg-felt-50/95 text-sky-950 shadow-2xl shadow-sky-950/30 backdrop-blur-md"
            : "bg-felt-50 text-sky-950 ring-1 ring-sand-200",
          "[&>*:not(:last-child)]:border-sand-200 [&>*:not(:last-child)]:sm:border-r",
        )}
      >
        {tab === "tours" && (
          <>
            <FieldShell id={`${uid}-where`} label={s.where} className="col-span-2 border-b border-sand-200 sm:flex-[1.4] sm:border-b-0">
              <select id={`${uid}-where`} value={destination} onChange={(e) => setDestination(e.target.value)} className={control}>
                <option value="">{s.anywhere}</option>
                {destinations.map((d) => (
                  <option key={d.value} value={d.value}>
                    {d.label}
                  </option>
                ))}
              </select>
            </FieldShell>
            <FieldShell id={`${uid}-when`} label={s.when} className="border-r border-sand-200 sm:flex-1">
              <MonthSelect id={`${uid}-when`} value={month} onChange={setMonth} anyLabel={s.anytime} className={control} />
            </FieldShell>
            <TravellersField id={`${uid}-who`} label={s.who} value={travellers} onChange={setTravellers} />
          </>
        )}

        {tab === "experiences" && (
          <>
            <FieldShell id={`${uid}-exp`} label={s.interest} className="col-span-2 border-b border-sand-200 sm:flex-[1.4] sm:border-b-0">
              <select id={`${uid}-exp`} value={experience} onChange={(e) => setExperience(e.target.value)} className={control}>
                <option value="">{s.anyInterest}</option>
                {experiences.map((x) => (
                  <option key={x.value} value={x.value}>
                    {x.label}
                  </option>
                ))}
              </select>
            </FieldShell>
            <FieldShell id={`${uid}-exp-when`} label={s.when} className="col-span-2 sm:flex-1">
              <MonthSelect id={`${uid}-exp-when`} value={month} onChange={setMonth} anyLabel={s.anytime} className={control} />
            </FieldShell>
          </>
        )}

        {tab === "stays" && (
          <>
            <FieldShell id={`${uid}-in`} label={s.arrival} className="col-span-2 border-b border-sand-200 sm:flex-[1.2] sm:border-b-0">
              <input id={`${uid}-in`} type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className={control} />
            </FieldShell>
            <FieldShell id={`${uid}-nights`} label={s.nights} className="border-r border-sand-200 sm:flex-1">
              <select id={`${uid}-nights`} value={nights} onChange={(e) => setNights(Number(e.target.value))} className={control}>
                {Array.from({ length: 14 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </FieldShell>
            <TravellersField id={`${uid}-guests`} label={s.who} value={travellers} onChange={setTravellers} />
          </>
        )}

        {tab === "transfers" && (
          <>
            <FieldShell id={`${uid}-route`} label={s.route} className="col-span-2 border-b border-sand-200 sm:flex-[1.4] sm:border-b-0">
              <select id={`${uid}-route`} value={route} onChange={(e) => setRoute(e.target.value)} className={control}>
                <option value="airport-city">{s.routeAirportCity}</option>
                <option value="city-airport">{s.routeCityAirport}</option>
                <option value="city-terelj">{s.routeCityTerelj}</option>
              </select>
            </FieldShell>
            <FieldShell id={`${uid}-tdate`} label={s.arrival} className="border-r border-sand-200 sm:flex-1">
              <input id={`${uid}-tdate`} type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className={control} />
            </FieldShell>
            <TravellersField id={`${uid}-pax`} label={s.who} value={travellers} onChange={setTravellers} />
          </>
        )}

        <div className="col-span-2 p-2 sm:col-span-1 sm:flex sm:items-center">
          <button
            type="submit"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-copper-600 px-6 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:bg-copper-700 sm:w-auto"
          >
            <Search aria-hidden className="size-4" strokeWidth={2} />
            {tab === "transfers" ? s.submitTransfer : tab === "stays" ? s.submitStay : s.submit}
          </button>
        </div>
      </form>
    </div>
  );
}

function TravellersField({ id, label, value, onChange }: { id: string; label: string; value: number; onChange: (value: number) => void }) {
  return (
    <FieldShell id={id} label={label} className="sm:w-32 sm:flex-none">
      <select id={id} value={value} onChange={(e) => onChange(Number(e.target.value))} className={control}>
        {Array.from({ length: 16 }, (_, i) => i + 1).map((n) => (
          <option key={n} value={n}>
            {n}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}
