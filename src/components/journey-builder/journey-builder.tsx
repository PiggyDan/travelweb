"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useTx } from "@/components/providers/preferences-provider";
import { LocaleLink } from "@/components/shared/locale-link";
import { buttonClasses } from "@/components/ui/button";
import { format } from "@/i18n/format";
import type { Tx } from "@/i18n/ui";
import { ApiError } from "@/lib/api";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { fetchJourneyPlaces, fetchJourneyPlan, fetchJourneyRentals, submitJourney } from "@/services/journey-service";
import type {
  JourneyRental,
  Accommodation,
  JourneyPlace,
  JourneyRequestBody,
  PlanLeg,
  PlanNotice,
  PlanResponse,
  PlanSuggestion,
  Stop,
  TravelChoice,
  TravelStyle,
  VehicleClass,
} from "@/types/journey";
import { JourneyMap } from "./journey-map";
import { rentalPhoto } from "@/data/rental-photos";
import { photoSourceUrl } from "@/data/place-photos";
import type { ImageAsset } from "@/types/common";

/**
 * The Journey Builder: the traveller picks places and nights in any order; the server checks how realistic
 * the plan is (travel times, seasons, road conditions, vehicle) and prices only what has a real supplier
 * rate. Everything else is "Request a quote". Submitting sends an enquiry: nothing is booked or paid.
 *
 * Interface text is English and translated with `tx` (src/i18n/ui/*.json). Notices from the server come
 * with their values in `params`, so they can be shown from the same templates in other languages.
 */

const STORAGE_KEY = "steppeum-journey-v1";
const REGIONS: Record<string, string> = { central: "Central", gobi: "Gobi", north: "North", west: "West", east: "East" };
/** How the traveller wants to travel. Self-drive is one choice; its vehicle comes from the Vehicle list. */
const STYLES: { value: TravelStyle; label: string; hint: string }[] = [
  { value: "private_driver", label: "Private driver", hint: "A local driver and vehicle" },
  { value: "driver_guide", label: "Driver and guide", hint: "Driver plus an English-speaking guide" },
  { value: "self_drive_4x4", label: "Self-drive", hint: "Rent a vehicle and drive yourself" },
];
const isSelfDrive = (s: TravelStyle) => s.startsWith("self_drive");
const OFFERED = new Set<TravelStyle>(["private_driver", "driver_guide", "self_drive_car", "self_drive_suv", "self_drive_4x4"]);
const VEHICLES: { value: VehicleClass | ""; label: string }[] = [
  { value: "", label: "Recommend for my route" },
  { value: "car", label: "Regular car" },
  { value: "suv", label: "SUV" },
  { value: "4x4", label: "4×4" },
];
const VEHICLE_NAME: Record<string, string> = { car: "regular car", suv: "SUV", "4x4": "4×4" };
const DAY_KIND: Record<string, string> = {
  arrival: "Arrive",
  stay: "Stay",
  travel: "Travel",
  travel_visit: "Short drive",
  en_route: "On the road",
  departure: "Depart",
};
const ACCESS: Record<string, string> = {
  paved: "Paved road",
  gravel: "Gravel road",
  track: "Dirt track",
  offroad: "Off-road",
  unknown: "Not yet checked",
};
const LINE_STATUS: Record<string, string> = { on_request: "Request a quote", estimate: "Estimate", quoted: "Supplier quote", confirmed: "Confirmed price" };
const LINE_LABEL: Record<string, string> = {
  vehicle_day: "Vehicle",
  fuel_litre: "Fuel",
  driver_day: "Driver",
  guide_day: "Guide",
  crew_night: "Crew accommodation and meals",
  accommodation_night: "Accommodation",
  meal_person_day: "Meals",
  activity_person: "Activity",
  permit_person: "Park or permit fee",
};
const NOTICE: Record<string, string> = {
  route_unknown: "We have no mapped road route between {from} and {to}. A planner will advise; it may need a different route or a domestic flight.",
  long_leg: "{from} → {to} is about {hours} hours of driving: {days} driving days with {nights} night(s) en route.",
  off_road_end: "{from} → {to}: the last part (about {km} km) is not on a mapped road.",
  seasonal_closure: "{from} → {to} is recorded as usually impassable in {months}.",
  hazardous: "{from} → {to} is marked hazardous.",
  difficult: "{from} → {to} is marked difficult terrain.",
  river_crossings: "{from} → {to}: {count} river crossing(s) recorded; levels change with rain and snowmelt.",
  driver_required: "{from} → {to} needs an experienced local driver; self-drive is not suitable.",
  remote: "{from} → {to} crosses remote country with limited mobile coverage; carry a satellite communicator and tell someone your plan.",
  fuel_gap: "{from} → {to}: about {km} km without a recorded fuel stop; carry extra fuel.",
  time_estimated: "Distances and driving times on {count} of {total} legs are estimates calculated from OpenStreetMap, not yet verified by our drivers. Real conditions can be much slower.",
  unverified_place: "Suggested from our research and not yet verified on the ground: {places}. These are not confirmed bookable experiences; a planner confirms what is possible.",
  conditions_unchecked: "Road conditions on {count} of {total} legs have not been checked by our team yet; your driver and planner will confirm the route.",
  short_stay: "{place}: we suggest at least {nights} night(s).",
  off_season: "{place} is usually visited in other months; check conditions with a planner.",
  winter: "Winter travel: we recommend a 4×4 with an experienced driver.",
  vehicle_unsuitable: "A {chosen} is not suitable for this route; we recommend at least a {required}.",
};
const SUGGESTION: Record<string, string> = {
  add_stop: "Break the drive at {place}.",
  nights: "Stay {nights} nights at {place}.",
  vehicle: "Choose a {required} instead.",
  style: "Travel with a private local driver for the difficult legs.",
  reorder: "Visiting in this order is about {km} km shorter.",
};
const DISCLAIMER =
  "This is an automatic plan to help you prepare, not a booking or a confirmed price. Travel times come from route calculations or our drivers' reports and can change with weather and road conditions; they are not a guarantee of safety or timing. A Steppeum planner checks every journey and confirms availability and the final price.";
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

let keySeq = 0;
const newKey = () => `s${Date.now().toString(36)}${(keySeq++).toString(36)}`;

interface Saved {
  stops: Stop[];
  travel: TravelChoice;
  startDate: string;
  adults: number;
  children: number;
}

const NO_LEGS: PlanLeg[] = [];

const DEFAULT: Saved = {
  stops: [{ key: "s0", slug: "ulaanbaatar", nights: 1 }],
  travel: { style: "private_driver", vehicleClass: null, driver: true, guide: false, accommodation: "standard", meals: true },
  startDate: "",
  adults: 2,
  children: 0,
};

/** A saved draft from an older version may hold a style that is not offered, or a past date: reset those. */
function restore(raw: string): Saved {
  const s = { ...DEFAULT, ...(JSON.parse(raw) as Saved) };
  if (!s.travel || !OFFERED.has(s.travel.style)) s.travel = { ...DEFAULT.travel, ...s.travel, style: "private_driver", driver: true, guide: false };
  if (s.startDate && s.startDate <= new Date().toISOString().slice(0, 10)) s.startDate = "";
  if (!Array.isArray(s.stops)) s.stops = DEFAULT.stops;
  return s;
}

function requestBody(s: Saved): JourneyRequestBody {
  return {
    stops: s.stops.map(({ slug, nights }) => ({ slug, nights })),
    startDate: s.startDate || null,
    adults: s.adults,
    children: s.children,
    travel: { ...s.travel },
  };
}

/** Localised helpers shared by the panels: place names, nights, notices. */
interface Words {
  tx: Tx;
  mn: boolean;
  places: Map<string, JourneyPlace>;
  name: (slug: string | null | undefined) => string;
  nights: (n: number) => string;
}

function useWords(locale: string, bySlug: Map<string, JourneyPlace>, plan: PlanResponse | null): Words {
  const tx = useTx();
  const mn = locale === "mn";
  return useMemo(
    () => ({
      tx,
      mn,
      places: bySlug,
      name: (slug) => {
        if (!slug) return "";
        const p = bySlug.get(slug);
        return (mn ? p?.nameMn : null) || p?.name || plan?.names[slug] || slug;
      },
      nights: (n) => format(tx(n === 1 ? "{count} night" : "{count} nights"), { count: n }),
    }),
    [tx, mn, bySlug, plan],
  );
}

function placeName(p: JourneyPlace, mn: boolean) {
  return (mn && p.nameMn) || p.name;
}

function monthName(m: number, w: Words) {
  return w.mn ? format(w.tx("{month}-р сар"), { month: m }) : new Date(2000, m - 1, 1).toLocaleDateString("en-GB", { month: "short" });
}

/** The notice in the visitor's language when its template and values are known; otherwise the server's English. */
function noticeText(n: { code?: string; kind?: string; message: string; params?: PlanNotice["params"] }, w: Words, templates: Record<string, string>) {
  const key = n.code ?? n.kind ?? "";
  const template = templates[key];
  const p = n.params ?? {};
  if (!w.mn || !template || (key === "conditions_unchecked" && p.selfDrive)) return n.message;
  const values: Record<string, string | number> = {};
  for (const [k, v] of Object.entries(p)) {
    if (k === "from" || k === "to" || k === "place") values[k] = w.name(String(v));
    else if (k === "places" && Array.isArray(v)) values[k] = v.map((s) => w.name(String(s))).join(", ");
    else if (k === "months" && Array.isArray(v)) values[k] = v.map((m) => monthName(Number(m), w)).join(", ");
    else if ((k === "chosen" || k === "required") && typeof v === "string") values[k] = w.tx(VEHICLE_NAME[v] ?? v);
    else if (typeof v === "number" || typeof v === "string") values[k] = v;
  }
  // A free-text note written by our staff (e.g. a road closure detail) is kept as written.
  const note = typeof p.note === "string" && p.note ? ` ${p.note}` : "";
  return format(w.tx(template), values) + note;
}

export function JourneyBuilder({ locale }: { locale: string }) {
  const [places, setPlaces] = useState<JourneyPlace[]>([]);
  const [placesError, setPlacesError] = useState<string | null>(null);
  const [state, setState] = useState<Saved>(DEFAULT);
  const [restored, setRestored] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [panel, setPanel] = useState<"places" | "journey">("places");
  const [mobileView, setMobileView] = useState<"map" | "panel">("panel");
  const [plan, setPlan] = useState<PlanResponse | null>(null);
  const [planError, setPlanError] = useState<string | null>(null);
  const [planning, setPlanning] = useState(false);
  // Phones start on the planner; the (heavy) WebGL map is only created once someone opens it.
  const [mapWanted, setMapWanted] = useState(false);
  const [playRequest, setPlayRequest] = useState(0);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- viewport size is only known in the browser
    if (window.matchMedia("(min-width: 1024px)").matches || mobileView === "map") setMapWanted(true);
  }, [mobileView]);

  const bySlug = useMemo(() => new Map(places.map((p) => [p.slug, p])), [places]);
  const w = useWords(locale, bySlug, plan);
  const { tx } = w;

  useEffect(() => {
    const ctrl = new AbortController();
    fetchJourneyPlaces(ctrl.signal)
      .then(setPlaces)
      .catch((e) => {
        if ((e as Error).name !== "AbortError") setPlacesError("Couldn't load places. Please refresh the page.");
      });
    return () => ctrl.abort();
  }, []);

  // Restore and keep the traveller's draft in this browser only.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from localStorage after hydration
      if (raw) setState(restore(raw));
    } catch {
      // ignore a corrupt draft
    }
    setRestored(true);
  }, []);
  useEffect(() => {
    if (restored) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, restored]);

  // Ask the server to plan and price, debounced.
  const body = useMemo(() => JSON.stringify(requestBody(state)), [state]);
  useEffect(() => {
    if (!restored || !places.length) return;
    const parsed = JSON.parse(body) as JourneyRequestBody;
    const valid = parsed.stops.filter((s) => bySlug.has(s.slug));
    if (!valid.length) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- clearing the plan when the journey is empty
      setPlan(null);
      return;
    }
    const ctrl = new AbortController();
    const timer = window.setTimeout(() => {
      setPlanning(true);
      fetchJourneyPlan({ ...parsed, stops: valid }, ctrl.signal)
        .then((r) => {
          setPlan(r);
          setPlanError(null);
        })
        .catch((e) => {
          if ((e as Error).name === "AbortError") return;
          setPlanError(e instanceof ApiError ? (Object.values(e.fieldErrors)[0] ?? e.message) : "Couldn't check the plan.");
        })
        .finally(() => setPlanning(false));
    }, 350);
    return () => {
      window.clearTimeout(timer);
      ctrl.abort();
    };
  }, [body, restored, places.length, bySlug]);

  const update = (patch: Partial<Saved>) => setState((s) => ({ ...s, ...patch }));
  const setStops = (fn: (stops: Stop[]) => Stop[]) => setState((s) => ({ ...s, stops: fn(s.stops) }));

  function addPlace(slug: string) {
    const p = bySlug.get(slug);
    setStops((stops) => [...stops, { key: newKey(), slug, nights: Math.max(1, p?.nightsMin ?? 1) }]);
    setPanel("journey");
  }

  function applySuggestion(s: PlanSuggestion) {
    switch (s.kind) {
      case "vehicle":
        if (!s.vehicleClass) return;
        setState((st) => ({ ...st, travel: { ...st.travel, vehicleClass: s.vehicleClass, vehicleId: null,
          ...(isSelfDrive(st.travel.style) ? { style: `self_drive_${s.vehicleClass}` as TravelStyle } : {}) } }));
        return;
      case "style":
        setState((st) => ({ ...st, travel: { ...st.travel, style: "private_driver", driver: true } }));
        return;
      case "nights":
        setStops((stops) => stops.map((x, i) => (i === s.stopIndex && s.nights != null ? { ...x, nights: s.nights } : x)));
        return;
      case "add_stop":
        if (s.placeSlug == null || s.afterIndex == null) return;
        setStops((stops) => [...stops.slice(0, s.afterIndex! + 1), { key: newKey(), slug: s.placeSlug!, nights: 1 }, ...stops.slice(s.afterIndex! + 1)]);
        return;
      case "reorder": {
        if (!s.order) return;
        setStops((stops) => {
          const pool = [...stops];
          const next = s.order!.map((slug) => pool.splice(pool.findIndex((p) => p.slug === slug), 1)[0]).filter(Boolean);
          return next.length === stops.length ? next : stops;
        });
        return;
      }
    }
  }

  const mapStops = useMemo(() => state.stops.filter((s) => bySlug.has(s.slug)), [state.stops, bySlug]);
  const selectedPlace = selected ? bySlug.get(selected) ?? null : null;
  const legs = plan?.plan.legs ?? NO_LEGS;

  // data-lenis-prevent: the site's smooth scrolling must not take the wheel from the panel or the map.
  return (
    <div data-lenis-prevent className="flex h-[calc(100svh-3.5rem)] flex-col sm:h-[calc(100svh-4rem)] lg:flex-row">
      {/* Mobile switch between map and panel */}
      <div className="flex shrink-0 gap-1 border-b border-sand-200 bg-felt-50 p-2 lg:hidden" role="tablist" aria-label={tx("View")}>
        {(["panel", "map"] as const).map((v) => (
          <button
            key={v}
            type="button"
            role="tab"
            aria-selected={mobileView === v}
            onClick={() => setMobileView(v)}
            className={cn(
              "min-h-11 flex-1 rounded-full text-xs font-semibold uppercase tracking-[0.16em]",
              mobileView === v ? "bg-sky-950 text-felt-100" : "text-sky-950",
            )}
          >
            {v === "map" ? tx("Map") : `${tx("Journey")}${state.stops.length ? ` (${state.stops.length})` : ""}`}
          </button>
        ))}
      </div>

      <div className={cn("relative min-h-0 flex-1", mobileView === "map" ? "block" : "hidden lg:block")}>
        {mapWanted && <JourneyMap
          places={places}
          stops={mapStops}
          legs={legs}
          name={w.name}
          nights={w.nights}
          playRequest={playRequest}
          // "Recommend for my route" shows what the planner recommends for it.
          vehicle={state.travel.vehicleClass ?? plan?.plan.requiredVehicle ?? "4x4"}
          rental={isSelfDrive(state.travel.style)}
          selected={selected}
          onSelect={(slug) => {
            setSelected(slug);
            setPanel("places");
          }}
          className="absolute inset-0"
        />}
        {selectedPlace && (
          <div className="absolute inset-x-3 bottom-3 z-10 max-h-[60%] overflow-y-auto overscroll-contain rounded-2xl bg-white shadow-xl lg:hidden">
            <PlaceDetail place={selectedPlace} w={w} onAdd={() => { addPlace(selectedPlace.slug); setMobileView("panel"); }} onClose={() => setSelected(null)} compact />
          </div>
        )}
      </div>

      <aside
        className={cn(
          "min-h-0 flex-col border-sand-200 bg-felt-50 lg:flex lg:w-[28rem] lg:border-l xl:w-[32rem]",
          mobileView === "panel" ? "flex flex-1 lg:flex-none" : "hidden",
        )}
        aria-label={tx("Journey planner")}
      >
        <div className="shrink-0 border-b border-sand-200 px-4 pt-3 pb-2.5">
          <h1 className="font-display text-xl leading-tight text-sky-950 sm:text-2xl">{tx("Build your own trip")}</h1>
          <p className="mt-1 text-xs leading-5 text-charcoal-600">
            {tx("Pick places and nights. We check the route and reply with a quote. Nothing is booked and no payment is taken.")}
          </p>
        </div>
        <div className="flex shrink-0 gap-1 border-b border-sand-200 p-2" role="tablist" aria-label={tx("Planner sections")}>
          {(["places", "journey"] as const).map((v) => (
            <button
              key={v}
              type="button"
              role="tab"
              aria-selected={panel === v}
              onClick={() => setPanel(v)}
              className={cn(
                "min-h-11 flex-1 rounded-full text-xs font-semibold uppercase tracking-[0.16em]",
                panel === v ? "bg-copper-600 text-white" : "text-sky-950 hover:bg-sand-100",
              )}
            >
              {v === "places" ? tx("Discover places") : `${tx("Your journey")}${state.stops.length ? ` (${state.stops.length})` : ""}`}
            </button>
          ))}
        </div>

        <div className="jb-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain">
          {panel === "places" ? (
            selectedPlace ? (
              <PlaceDetail place={selectedPlace} w={w} onAdd={() => addPlace(selectedPlace.slug)} onClose={() => setSelected(null)} />
            ) : (
              <PlaceList places={places} w={w} error={placesError} stops={state.stops} onSelect={setSelected} onAdd={addPlace} />
            )
          ) : (
            <JourneyPanel
              state={state}
              w={w}
              plan={plan}
              planning={planning}
              planError={planError}
              update={update}
              setStops={setStops}
              onSuggestion={applySuggestion}
              onFind={() => setPanel("places")}
              onWatch={() => {
                setSelected(null);
                setMobileView("map");
                setPlayRequest((n) => n + 1);
              }}
              locale={locale}
            />
          )}
        </div>
      </aside>
    </div>
  );
}

// --- Places -----------------------------------------------------------------------------------------------

function UnverifiedBadge({ w }: { w: Words }) {
  return (
    <span className="inline-flex items-center rounded-full bg-sand-200 px-2 py-0.5 text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-sand-700">
      {w.tx("Suggested · not yet verified")}
    </span>
  );
}

function PlaceList({ places, w, error, stops, onSelect, onAdd }: {
  places: JourneyPlace[];
  w: Words;
  error: string | null;
  stops: Stop[];
  onSelect: (slug: string) => void;
  onAdd: (slug: string) => void;
}) {
  const { tx } = w;
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<string>("");
  const [hidden, setHidden] = useState(false);
  const searchId = useId();
  const inJourney = new Set(stops.map((s) => s.slug));
  const q = query.trim().toLowerCase();
  const shown = places.filter(
    (p) =>
      (!region || p.region === region) &&
      (!hidden || p.lesserKnown) &&
      (!q || `${p.name} ${p.nameMn ?? ""} ${p.aimag ?? ""} ${p.summary ?? ""}`.toLowerCase().includes(q)),
  );

  if (error) return <p className="p-5 text-sm text-red-700" role="alert">{tx(error)}</p>;
  return (
    <div className="p-4">
      <label htmlFor={searchId} className="sr-only">{tx("Search places")}</label>
      <input
        id={searchId}
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={tx("Search places, provinces…")}
        className="min-h-11 w-full rounded-full border border-sand-300 bg-white px-4 text-sm"
      />
      <div className="mt-3 flex flex-wrap gap-1.5" aria-label={tx("Filter by region")}>
        {["", ...Object.keys(REGIONS)].map((r) => (
          <button
            key={r || "all"}
            type="button"
            aria-pressed={region === r}
            onClick={() => setRegion(r)}
            className={cn(
              "min-h-9 rounded-full border px-3 text-xs font-medium",
              region === r ? "border-sky-950 bg-sky-950 text-felt-100" : "border-sand-300 text-sky-950 hover:bg-sand-100",
            )}
          >
            {r ? tx(REGIONS[r]) : tx("All")}
          </button>
        ))}
        <button
          type="button"
          aria-pressed={hidden}
          onClick={() => setHidden((v) => !v)}
          className={cn(
            "min-h-9 rounded-full border px-3 text-xs font-medium",
            hidden ? "border-copper-600 bg-copper-600 text-white" : "border-sand-300 text-sky-950 hover:bg-sand-100",
          )}
        >
          {tx("Lesser-known")}
        </button>
      </div>
      <p className="mt-3 text-xs text-charcoal-600">
        {places.length ? format(tx("{shown} of {total} places."), { shown: shown.length, total: places.length }) : tx("Loading places…")}{" "}
        {tx("Places are suggestions from our research; a planner confirms what's possible for your dates.")}
      </p>
      <ul className="mt-3 divide-y divide-sand-200">
        {shown.map((p) => (
          <li key={p.slug} className="flex items-center gap-3 py-2.5">
            <button type="button" onClick={() => onSelect(p.slug)} className="min-w-0 flex-1 text-left">
              <span className="block truncate text-sm font-semibold text-sky-950">{placeName(p, w.mn)}</span>
              <span className="block truncate text-xs text-charcoal-600">
                {[p.aimag, p.region && tx(REGIONS[p.region])].filter(Boolean).join(" · ")}
                {p.lesserKnown ? ` · ${tx("lesser-known")}` : ""}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onAdd(p.slug)}
              className="min-h-9 shrink-0 rounded-full border border-copper-600 px-3 text-xs font-semibold text-copper-700 hover:bg-copper-600 hover:text-white"
              aria-label={format(tx("Add {place} to your journey"), { place: placeName(p, w.mn) })}
            >
              {inJourney.has(p.slug) ? tx("Add again") : tx("Add")}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PlaceDetail({ place, w, onAdd, onClose, compact = false }: { place: JourneyPlace; w: Words; onAdd: () => void; onClose: () => void; compact?: boolean }) {
  const { tx } = w;
  const nights =
    place.nightsMin != null && place.nightsMax != null
      ? place.nightsMin === place.nightsMax
        ? w.nights(place.nightsMax)
        : format(tx("{min}–{max} nights"), { min: place.nightsMin, max: place.nightsMax })
      : null;
  const photoSource = photoSourceUrl(place.photoSrc);
  // Descriptions are written in English for now; they are marked as English for screen readers.
  const textLang = w.mn ? "en" : undefined;
  return (
    <article className="relative">
      {place.photoSrc && !compact && (
        <div className="relative aspect-[16/9] w-full bg-sand-200">
          <Image src={place.photoSrc} alt={place.photoAlt ?? ""} fill sizes="(max-width: 1024px) 100vw, 32rem" className="object-cover" />
        </div>
      )}
      <div className="p-5">
        <button type="button" onClick={onClose} className="mb-2 min-h-9 text-xs font-semibold uppercase tracking-[0.14em] text-sky-700 hover:underline">
          ← {tx("All places")}
        </button>
        <div className="flex flex-wrap items-center gap-2">
          {place.verification !== "verified" && <UnverifiedBadge w={w} />}
          {place.lesserKnown && (
            <span className="rounded-full bg-steppe-100 px-2 py-0.5 text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-steppe-700">{tx("Lesser-known")}</span>
          )}
        </div>
        <h2 className="mt-2 font-display text-2xl text-sky-950">{placeName(place, w.mn)}</h2>
        {w.mn
          ? place.nameMn && place.nameMn !== place.name && <p className="text-sm text-charcoal-600" lang="en">{place.name}</p>
          : place.nameMn && <p className="text-sm text-charcoal-600" lang="mn">{place.nameMn}</p>}
        <p className="mt-1 text-xs text-charcoal-600">{[place.aimag, place.region && tx(REGIONS[place.region])].filter(Boolean).join(" · ")}</p>
        {place.summary && <p className="mt-3 text-sm font-medium text-charcoal-800" lang={textLang}>{place.summary}</p>}
        {place.description && !compact && <p className="mt-2 text-sm leading-6 text-charcoal-700" lang={textLang}>{place.description}</p>}
        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
          {nights && (<><dt className="text-charcoal-500">{tx("Suggested stay")}</dt><dd className="text-charcoal-800">{nights}</dd></>)}
          {place.bestMonths.length > 0 && place.bestMonths.length < 12 && (
            <><dt className="text-charcoal-500">{tx("Usually visited")}</dt><dd className="text-charcoal-800">{monthName(place.bestMonths[0], w)}–{monthName(place.bestMonths.at(-1)!, w)}</dd></>
          )}
          <dt className="text-charcoal-500">{tx("Access")}</dt>
          <dd className="text-charcoal-800">{tx(ACCESS[place.access] ?? place.access)}</dd>
        </dl>
        {(place.seasonNotes || place.accessNotes) && !compact && (
          <ul className="mt-3 space-y-1 text-xs text-charcoal-700">
            {place.seasonNotes && <li>{tx("Season")}: <span lang={textLang}>{place.seasonNotes}</span></li>}
            {place.accessNotes && <li>{tx("Access")}: <span lang={textLang}>{place.accessNotes}</span></li>}
          </ul>
        )}
        <button type="button" onClick={onAdd} className={buttonClasses("copper", "md", "mt-5 w-full")}>
          {tx("Add to my journey")}
        </button>
        <p className="mt-3 text-[0.6875rem] leading-5 text-charcoal-500">
          {tx("A suggested place, not a confirmed bookable experience. Details are from our research and haven't all been checked on the ground yet.")}
          {place.photoCredit && !compact && (
            <>
              {" "}{tx("Photo")}:{" "}
              {photoSource ? (
                <a href={photoSource} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-sky-950">{place.photoCredit}</a>
              ) : place.photoCredit}.
            </>
          )}
        </p>
      </div>
    </article>
  );
}

// --- Journey ----------------------------------------------------------------------------------------------

function JourneyPanel(props: {
  state: Saved;
  w: Words;
  plan: PlanResponse | null;
  planning: boolean;
  planError: string | null;
  update: (p: Partial<Saved>) => void;
  setStops: (fn: (s: Stop[]) => Stop[]) => void;
  onSuggestion: (s: PlanSuggestion) => void;
  onFind: () => void;
  onWatch: () => void;
  locale: string;
}) {
  const { state, w, plan, planning, planError, update, setStops, onSuggestion, onFind, onWatch, locale } = props;
  const { tx } = w;
  const general = plan?.plan.notices.filter((n) => n.legIndex == null && n.stopIndex == null) ?? [];
  return (
    <div className="space-y-6 p-4 pb-24">
      <Section title={tx("Your route")}>
        <StopList stops={state.stops} w={w} plan={plan} setStops={setStops} />
        <button type="button" onClick={onFind} className={buttonClasses("outline-dark", "md", "mt-3 w-full")}>
          + {tx("Add a place")}
        </button>
        {((plan?.plan.legs.some((l) => l.geometry) && state.stops.length > 1) || (isSelfDrive(state.travel.style) && state.stops.length > 0)) && (
          <button type="button" onClick={onWatch} className={buttonClasses("copper", "md", "mt-2 w-full")}>
            <Play className="size-4" fill="currentColor" strokeWidth={0} aria-hidden="true" /> {tx("Watch the drive")}
          </button>
        )}
      </Section>

      <TravelSettings state={state} w={w} update={update} />

      <div aria-live="polite" className="space-y-6">
        {planError && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-800" role="alert">{tx(planError)}</p>}
        {planning && <p className="text-xs text-charcoal-500">{tx("Checking your route…")}</p>}
        {plan && (
          <>
            <Summary plan={plan} w={w} />
            {(general.length > 0 || plan.plan.suggestions.length > 0) && (
              <Section title={tx("Things to know")}>
                <Notices notices={general} w={w} />
                <Suggestions plan={plan} w={w} onApply={onSuggestion} />
              </Section>
            )}
            <Days plan={plan} w={w} />
            <Estimate plan={plan} w={w} />
            <p className="text-[0.6875rem] leading-5 text-charcoal-500">{tx(DISCLAIMER)}</p>
          </>
        )}
      </div>

      {plan && <SubmitForm state={state} w={w} locale={locale} />}
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="mb-3 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-copper-700">{title}</h3>
      {children}
    </section>
  );
}

function StopList({ stops, w, plan, setStops }: { stops: Stop[]; w: Words; plan: PlanResponse | null; setStops: (fn: (s: Stop[]) => Stop[]) => void }) {
  const { tx } = w;
  const drag = useRef<number | null>(null);
  const [over, setOver] = useState<number | null>(null);
  const move = (from: number, to: number) =>
    setStops((s) => {
      if (to < 0 || to >= s.length || from === to) return s;
      const next = [...s];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      return next;
    });
  if (!stops.length) return <p className="text-sm text-charcoal-600">{tx("Add your first place to start.")}</p>;
  return (
    <ol className="space-y-2">
      {stops.map((s, i) => {
        const p = w.places.get(s.slug);
        const label = w.name(s.slug);
        const leg = plan?.plan.legs[i];
        const stopNotices = plan?.plan.notices.filter((n) => n.stopIndex === i) ?? [];
        const legNotices = plan?.plan.notices.filter((n) => n.legIndex === i) ?? [];
        return (
          <li key={s.key}>
            <div
              draggable
              onDragStart={() => (drag.current = i)}
              onDragOver={(e) => {
                e.preventDefault();
                setOver(i);
              }}
              onDragLeave={() => setOver(null)}
              onDrop={() => {
                if (drag.current != null) move(drag.current, i);
                drag.current = null;
                setOver(null);
              }}
              className={cn("rounded-xl border bg-white p-3", over === i ? "border-copper-500" : "border-sand-200")}
            >
              <div className="flex items-center gap-3">
                <span className="grid size-7 shrink-0 cursor-grab place-items-center rounded-full bg-copper-600 text-xs font-bold text-white" aria-hidden="true">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-sky-950">{label}</p>
                  {p && p.verification !== "verified" && <p className="text-[0.625rem] uppercase tracking-[0.12em] text-sand-700">{tx("Not yet verified")}</p>}
                </div>
                <div className="flex items-center gap-1" role="group" aria-label={format(tx("Nights at {place}"), { place: label })}>
                  <button type="button" className="grid size-9 place-items-center rounded-full border border-sand-300 text-lg leading-none disabled:opacity-40"
                    onClick={() => setStops((st) => st.map((x) => (x.key === s.key ? { ...x, nights: Math.max(0, x.nights - 1) } : x)))}
                    disabled={s.nights <= 0} aria-label={tx("One night fewer")}>−</button>
                  <span className="w-16 text-center text-xs" aria-live="polite">{s.nights === 0 ? tx("pass by") : w.nights(s.nights)}</span>
                  <button type="button" className="grid size-9 place-items-center rounded-full border border-sand-300 text-lg leading-none disabled:opacity-40"
                    onClick={() => setStops((st) => st.map((x) => (x.key === s.key ? { ...x, nights: Math.min(30, x.nights + 1) } : x)))}
                    disabled={s.nights >= 30} aria-label={tx("One more night")}>+</button>
                </div>
              </div>
              <div className="mt-2 flex justify-end gap-1">
                <button type="button" onClick={() => move(i, i - 1)} disabled={i === 0} className="min-h-8 rounded-full px-2 text-xs text-sky-800 hover:bg-sand-100 disabled:opacity-30" aria-label={format(tx("Move {place} earlier"), { place: label })}>↑ {tx("Earlier")}</button>
                <button type="button" onClick={() => move(i, i + 1)} disabled={i === stops.length - 1} className="min-h-8 rounded-full px-2 text-xs text-sky-800 hover:bg-sand-100 disabled:opacity-30" aria-label={format(tx("Move {place} later"), { place: label })}>↓ {tx("Later")}</button>
                <button type="button" onClick={() => setStops((st) => st.filter((x) => x.key !== s.key))} className="min-h-8 rounded-full px-2 text-xs text-red-700 hover:bg-red-50" aria-label={format(tx("Remove {place}"), { place: label })}>{tx("Remove")}</button>
              </div>
              {stopNotices.length > 0 && <Notices notices={stopNotices} w={w} compact />}
            </div>
            {leg && i < stops.length - 1 && (
              <div className="ml-3 border-l-2 border-dashed border-sand-300 py-2 pl-5 text-xs text-charcoal-700">
                <LegLine leg={leg} w={w} />
                {legNotices.length > 0 && <Notices notices={legNotices} w={w} compact />}
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

function LegLine({ leg, w }: { leg: PlanResponse["plan"]["legs"][number]; w: Words }) {
  const { tx } = w;
  if (leg.basis === "unknown") return <p className="font-medium text-red-800">{tx("No known road route: a planner will advise.")}</p>;
  const hours =
    leg.hours != null
      ? leg.hours < 1
        ? format(tx("{minutes} min"), { minutes: Math.round(leg.hours * 60) })
        : format(tx("about {hours} h"), { hours: Math.round(leg.hours * 10) / 10 })
      : "";
  return (
    <p>
      <span className="font-semibold">{leg.distanceKm != null ? `${Math.round(leg.distanceKm)} km` : ""}</span>
      {hours && `, ${format(tx("{time} driving"), { time: hours })}`}
      {leg.drivingDays > 1 && `, ${format(tx("over {days} days"), { days: leg.drivingDays })}`}
      <span className={cn("ml-2 rounded-full px-1.5 py-0.5 text-[0.625rem] font-semibold uppercase tracking-[0.1em]",
        leg.basis === "verified" ? "bg-steppe-100 text-steppe-700" : "bg-sand-100 text-sand-700")}>
        {leg.basis === "verified" ? tx("Verified by our drivers") : tx("Calculated estimate")}
      </span>
    </p>
  );
}

const SEVERITY = {
  critical: { cls: "border-red-300 bg-red-50 text-red-900", label: "Important" },
  warning: { cls: "border-amber-300 bg-amber-50 text-amber-900", label: "Check" },
  info: { cls: "border-sky-200 bg-sky-50 text-sky-900", label: "Note" },
} as const;

function Notices({ notices, w, compact = false }: { notices: PlanNotice[]; w: Words; compact?: boolean }) {
  if (!notices.length) return null;
  const order = { critical: 0, warning: 1, info: 2 } as const;
  return (
    <ul className={cn("space-y-1.5", compact ? "mt-2" : "")}>
      {[...notices].sort((a, b) => order[a.severity] - order[b.severity]).map((n, i) => (
        <li key={`${n.code}-${i}`} className={cn("rounded-lg border px-2.5 py-1.5 text-xs leading-5", SEVERITY[n.severity].cls)}>
          <span className="font-semibold">{w.tx(SEVERITY[n.severity].label)}: </span>
          {noticeText(n, w, NOTICE)}
        </li>
      ))}
    </ul>
  );
}

function Suggestions({ plan, w, onApply }: { plan: PlanResponse; w: Words; onApply: (s: PlanSuggestion) => void }) {
  if (!plan.plan.suggestions.length) return null;
  return (
    <ul className="mt-3 space-y-2">
      {plan.plan.suggestions.map((s, i) => (
        <li key={`${s.kind}-${i}`} className="flex items-center gap-3 rounded-lg border border-copper-300 bg-white px-3 py-2 text-xs">
          <span className="flex-1">
            <span className="font-semibold text-copper-700">{w.tx("Suggestion")}: </span>
            {noticeText(s, w, SUGGESTION)}
            {s.kind === "reorder" && s.order && <span className="block text-charcoal-500">{s.order.map((x) => w.name(x)).join(" → ")}</span>}
          </span>
          <button type="button" onClick={() => onApply(s)} className="min-h-9 shrink-0 rounded-full bg-copper-600 px-3 font-semibold text-white hover:bg-copper-700">
            {w.tx("Apply")}
          </button>
        </li>
      ))}
    </ul>
  );
}

/** One self-drive rental in the picker: a photo of the same model, its name, seats and the price per day. */
function RentalCard({ name, checked, onSelect, title, detail, photo }: {
  name: string; checked: boolean; onSelect: () => void; title: string; detail?: string; photo?: ImageAsset | null;
}) {
  return (
    <label className={cn("flex cursor-pointer flex-col overflow-hidden rounded-lg border bg-white text-xs",
      checked ? "border-copper-600 ring-1 ring-copper-600" : "border-sand-300")}>
      <span className="relative block aspect-[16/10] bg-sand-100">
        {photo ? (
          <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 200px, 50vw" className="object-cover" />
        ) : (
          <span aria-hidden className="flex h-full items-center justify-center text-3xl text-copper-600">✦</span>
        )}
      </span>
      <span className="flex gap-1.5 p-2">
        <input type="radio" name={name} checked={checked} onChange={onSelect} className="mt-0.5 shrink-0 accent-copper-600" />
        <span className="min-w-0">
          <span className="block font-semibold leading-tight text-sky-950">{title}</span>
          {detail && <span className="mt-0.5 block text-charcoal-600">{detail}</span>}
        </span>
      </span>
    </label>
  );
}

function TravelSettings({ state, w, update }: { state: Saved; w: Words; update: (p: Partial<Saved>) => void }) {
  const { tx } = w;
  const ids = { date: useId(), adults: useId(), children: useId(), vehicle: useId(), stay: useId() };
  const t = state.travel;
  const setTravel = (patch: Partial<TravelChoice>) => update({ travel: { ...t, ...patch } });
  const selfDrive = isSelfDrive(t.style);
  const [rentals, setRentals] = useState<JourneyRental[]>([]);
  useEffect(() => {
    const ctl = new AbortController();
    fetchJourneyRentals(ctl.signal).then(setRentals, () => setRentals([]));
    return () => ctl.abort();
  }, []);
  const [tomorrow] = useState(() => new Date(Date.now() + 86400000).toISOString().slice(0, 10));
  return (
    <Section title={tx("Dates, travellers and travel style")}>
      <div className="grid grid-cols-3 gap-3">
        <div className="col-span-3 sm:col-span-1">
          <label htmlFor={ids.date} className="block text-xs text-charcoal-600">{tx("Start date")}</label>
          <input id={ids.date} type="date" min={tomorrow} value={state.startDate}
            onChange={(e) => update({ startDate: e.target.value && e.target.value >= tomorrow ? e.target.value : "" })}
            className="mt-1 min-h-11 w-full rounded-lg border border-sand-300 bg-white px-2 text-sm" />
        </div>
        <div>
          <label htmlFor={ids.adults} className="block text-xs text-charcoal-600">{tx("Adults")}</label>
          <input id={ids.adults} type="number" min={1} max={30} value={state.adults}
            onChange={(e) => update({ adults: Math.min(30, Math.max(1, Number(e.target.value) || 1)) })}
            className="mt-1 min-h-11 w-full rounded-lg border border-sand-300 bg-white px-2 text-sm" />
        </div>
        <div>
          <label htmlFor={ids.children} className="block text-xs text-charcoal-600">{tx("Children")}</label>
          <input id={ids.children} type="number" min={0} max={20} value={state.children}
            onChange={(e) => update({ children: Math.min(20, Math.max(0, Number(e.target.value) || 0)) })}
            className="mt-1 min-h-11 w-full rounded-lg border border-sand-300 bg-white px-2 text-sm" />
        </div>
      </div>
      <fieldset className="mt-4">
        <legend className="text-xs text-charcoal-600">{tx("How do you want to travel?")}</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-3">
          {STYLES.map((s) => {
            const self = isSelfDrive(s.value);
            const on = self ? isSelfDrive(t.style) : t.style === s.value;
            return (
            <label key={s.value} className={cn("flex cursor-pointer gap-2 rounded-lg border p-2.5 text-xs",
              on ? "border-copper-600 bg-white ring-1 ring-copper-600" : "border-sand-300 bg-white/60")}>
              <input type="radio" name="travel-style" value={s.value} checked={on}
                onChange={() => self
                  ? setTravel({ style: "self_drive_4x4", vehicleClass: "4x4", vehicleId: null, driver: false, guide: false })
                  : setTravel({ style: s.value, vehicleId: null, driver: true, guide: s.value === "driver_guide" })}
                className="mt-0.5 accent-copper-600" />
              <span><span className="block font-semibold text-sky-950">{tx(s.label)}</span><span className="text-charcoal-600">{tx(s.hint)}</span></span>
            </label>
            );
          })}
        </div>
        <p className="mt-2 text-[0.6875rem] leading-5 text-charcoal-500">
          {selfDrive && <>{tx("Rental prices are per day, the most a vehicle costs; a planner confirms the price for your dates. Fuel is added from the route distance.")}{" "}</>}
          {tx("Prefer a set itinerary with a guide?")}{" "}
          <LocaleLink href={routes.tours} className="font-semibold text-sky-800 underline">{tx("See our guided tours")}</LocaleLink>
        </p>
      </fieldset>
      {selfDrive && rentals.length > 0 ? (
        <fieldset className="mt-3">
          <legend className="text-xs text-charcoal-600">{tx("Vehicle")}</legend>
          <div className="mt-1 grid grid-cols-2 gap-2">
            <RentalCard name="travel-rental" checked={t.vehicleId == null}
              onSelect={() => setTravel({ vehicleId: null, vehicleClass: "4x4", style: "self_drive_4x4" })}
              title={tx("Choose for me (best price for my group)")} />
            {rentals.map((r) => (
              <RentalCard key={r.id} name="travel-rental" checked={t.vehicleId === r.id} photo={rentalPhoto(r.name)}
                onSelect={() => setTravel({ vehicleId: r.id, vehicleClass: r.vehicleClass, style: `self_drive_${r.vehicleClass}` as TravelStyle })}
                title={r.name}
                detail={`${format(tx("{n} seats"), { n: r.seats })}${r.pricePerDay != null ? ` · ${format(tx("up to {price}/day"), { price: usd.format(r.pricePerDay) })}` : ""}`} />
            ))}
          </div>
          <p className="mt-1.5 text-[0.6875rem] leading-5 text-charcoal-500">{tx("Photos show the same model, not our vehicle.")}</p>
        </fieldset>
      ) : (
      <div className="mt-3">
        <label htmlFor={ids.vehicle} className="block text-xs text-charcoal-600">{tx("Vehicle")}</label>
          <select id={ids.vehicle} value={t.vehicleClass ?? ""} onChange={(e) => {
              const v = (e.target.value || null) as VehicleClass | null;
              // Self-drive needs a definite vehicle: "recommend" means a 4×4.
              setTravel(selfDrive ? { vehicleClass: v ?? "4x4", style: `self_drive_${v ?? "4x4"}` as TravelStyle } : { vehicleClass: v });
            }}
            className="mt-1 min-h-11 w-full rounded-lg border border-sand-300 bg-white px-2 text-sm">
            {VEHICLES.map((v) => <option key={v.value} value={v.value}>{tx(v.label)}</option>)}
          </select>
      </div>
      )}
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div>
          <label htmlFor={ids.stay} className="block text-xs text-charcoal-600">{tx("Accommodation")}</label>
          <select id={ids.stay} value={t.accommodation} onChange={(e) => setTravel({ accommodation: e.target.value as Accommodation })}
            className="mt-1 min-h-11 w-full rounded-lg border border-sand-300 bg-white px-2 text-sm">
            <option value="standard">{tx("Included: hotel in Ulaanbaatar, ger camps elsewhere")}</option>
            <option value="none">{tx("Not included: I'll arrange my own")}</option>
            <option value="comfort">{tx("Comfort (priced by a planner)")}</option>
            <option value="camping">{tx("Camping (priced by a planner)")}</option>
          </select>
        </div>
        <label className="flex min-h-11 items-end gap-2 pb-2 text-sm">
          <input type="checkbox" checked={t.meals} onChange={(e) => setTravel({ meals: e.target.checked })} className="size-4 accent-copper-600" />
          {tx("Include meals")}
        </label>
      </div>
    </Section>
  );
}

function Summary({ plan, w }: { plan: PlanResponse; w: Words }) {
  const { tx } = w;
  const p = plan.plan;
  const stats = [
    { label: tx("Days"), value: p.totalDays },
    { label: tx("Nights"), value: p.totalNights },
    { label: tx("Driving"), value: p.totalKm != null ? `${Math.round(p.totalKm).toLocaleString("en-US")} km` : "—" },
    { label: tx("At the wheel"), value: p.totalDriveHours != null ? `≈ ${Math.round(p.totalDriveHours)} ${tx("h")}` : "—" },
  ];
  return (
    <dl className="grid grid-cols-4 gap-2 rounded-2xl bg-sky-950 p-4 text-felt-100">
      {stats.map((s) => (
        <div key={s.label}>
          <dt className="text-[0.625rem] uppercase tracking-[0.14em] text-sky-200">{s.label}</dt>
          <dd className="mt-1 font-display text-xl">{s.value}</dd>
        </div>
      ))}
      {p.unknownLegs > 0 && (
        <p className="col-span-4 text-xs text-copper-300">{format(tx("{count} leg(s) have no known route and aren't in the totals."), { count: p.unknownLegs })}</p>
      )}
    </dl>
  );
}

function Days({ plan, w }: { plan: PlanResponse; w: Words }) {
  const { tx } = w;
  const byDay = new Map<number, PlanResponse["plan"]["days"]>();
  for (const d of plan.plan.days) byDay.set(d.day, [...(byDay.get(d.day) ?? []), d]);
  return (
    <Section title={tx("Day by day")}>
      <ol className="space-y-1.5">
        {[...byDay.entries()].map(([day, parts]) => {
          const date = parts[0].date
            ? w.mn
              ? parts[0].date
              : new Date(`${parts[0].date}T00:00:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })
            : null;
          const last = parts.at(-1)!;
          return (
            <li key={day} className="flex gap-3 rounded-lg bg-white px-3 py-2 text-xs">
              <span className="w-16 shrink-0 font-semibold text-sky-950">{format(tx("Day {day}"), { day })}</span>
              <span className="flex-1 text-charcoal-700">
                {parts.map((d, i) => (
                  <span key={i} className="block">
                    <span className="font-medium">{tx(DAY_KIND[d.kind])}</span>
                    {d.kind === "stay" || d.kind === "arrival" ? `: ${w.name(d.placeSlug)}` : ""}
                    {d.fromSlug && d.toSlug ? `: ${w.name(d.fromSlug)} → ${w.name(d.toSlug)}` : d.kind === "departure" ? `: ${format(tx("from {place}"), { place: w.name(d.fromSlug) })}` : ""}
                    {d.driveHours != null ? ` (≈ ${Math.round(d.driveHours * 10) / 10} ${tx("h")})` : ""}
                  </span>
                ))}
                {last.kind === "en_route" && <span className="block text-charcoal-500">{tx("Night on the way (to be arranged)")}</span>}
              </span>
              {date && <span className="shrink-0 text-charcoal-500">{date}</span>}
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

/** "Accommodation: Terelj (standard)" → the line in the visitor's language, with the place name. */
function lineLabel(line: PlanResponse["estimate"]["lines"][number], w: Words) {
  if (!w.mn) return line.description;
  const label = w.tx(LINE_LABEL[line.category] ?? line.category);
  const named = line.description.match(/^(?:Accommodation|Park or permit fee): (.+?)(?: \((?:camping|standard|comfort)\))?$/);
  if (named) {
    const place = [...w.places.values()].find((p) => p.name === named[1]);
    return `${label}: ${place ? placeName(place, true) : named[1]}`;
  }
  return label;
}

/**
 * The price. A total is shown only when every item has a real selling price from a supplier rate; it is then
 * labelled an estimate (or confirmed, if every line is). Otherwise the traveller is asked to request a quote:
 * no partial total that could be mistaken for the price of the trip.
 */
function Estimate({ plan, w }: { plan: PlanResponse; w: Words }) {
  const { tx } = w;
  const e = plan.estimate;
  const priced = e.complete && e.total > 0;
  const allConfirmed = priced && e.lines.every((l) => l.status === "confirmed");
  // Self-drive: rental prices vary, so the vehicle (and its fuel) is quoted by a planner. Everything else
  // that has a price is shown as a clearly labelled partial estimate.
  // Anything without a price yet (self-drive rental, comfort lodging...) is listed as added by a planner;
  // everything else still shows as a clearly labelled estimate.
  const quoted = e.lines.filter((l) => l.price == null);
  const partial = !priced && e.total > 0 && quoted.length > 0;
  return (
    <Section title={tx("Price")}>
      {e.devData && (
        <p className="mb-3 rounded-lg border-2 border-dashed border-red-400 bg-red-50 p-3 text-xs font-semibold text-red-800" role="note">
          DEVELOPMENT DATA: these figures are placeholders for testing, not real prices.
        </p>
      )}
      {priced ? (
        <div className="rounded-xl bg-sand-100 px-4 py-3">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[0.625rem] uppercase tracking-[0.14em] text-charcoal-600">{allConfirmed ? tx("Total") : tx("Estimated total")}</p>
              {e.perPerson != null && <p className="text-xs text-charcoal-600">≈ {usd.format(e.perPerson)} {tx("per person")}</p>}
            </div>
            <p className="font-display text-2xl text-sky-950">{usd.format(e.total)}</p>
          </div>
          <p className="mt-2 text-xs text-charcoal-600">
            {allConfirmed
              ? tx("Prices from our suppliers' current rates. Availability is confirmed by a planner before anything is booked.")
              : tx("An automatic estimate, not a confirmed price. A planner confirms availability and the final price.")}
          </p>
        </div>
      ) : partial ? (
        <div className="rounded-xl bg-sand-100 px-4 py-3">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-[0.625rem] uppercase tracking-[0.14em] text-charcoal-600">{tx("Estimated total so far")}</p>
              {e.perPerson != null && <p className="text-xs text-charcoal-600">≈ {usd.format(e.perPerson)} {tx("per person")}</p>}
            </div>
            <p className="font-display text-2xl text-sky-950">{usd.format(e.total)}</p>
          </div>
          <p className="mt-2 text-xs font-semibold text-charcoal-700">{tx("A planner adds:")}</p>
          <ul className="mt-1 list-disc pl-4 text-xs text-charcoal-600">
            {quoted.map((l, i) => <li key={i}>{lineLabel(l, w)}</li>)}
          </ul>
          <p className="mt-2 text-xs text-charcoal-600">
            {plan.travel.selfDrive
              ? tx("Rental prices vary by vehicle and dates, so a planner quotes them for you. Everything else is an automatic estimate.")
              : tx("An automatic estimate, not a confirmed price. A planner confirms availability and the final price.")}
          </p>
        </div>
      ) : (
        <div className="rounded-xl border border-copper-300 bg-white px-4 py-4">
          <p className="font-display text-2xl text-sky-950">{tx("Request a quote")}</p>
          <p className="mt-1 text-xs leading-5 text-charcoal-700">
            {tx("We don't show an automatic price for this journey: drivers, vehicles and camps are priced by a planner for your dates and group. Send your journey below and we reply with a quote.")}
          </p>
        </div>
      )}
      <details className="mt-3 rounded-xl bg-white text-xs">
        <summary className="min-h-10 cursor-pointer px-3 py-2.5 font-semibold text-sky-950">{tx("What the price covers")}</summary>
        <ul className="divide-y divide-sand-200">
          {e.lines.map((l, i) => (
            <li key={i} className="flex items-center gap-3 px-3 py-2">
              <span className="flex-1">
                <span className="block text-charcoal-800">{lineLabel(l, w)}</span>
                <span className="text-charcoal-500">{tx(LINE_STATUS[l.status])}</span>
              </span>
              <span className="shrink-0 font-semibold text-sky-950">{l.price == null ? "—" : l.price === 0 ? tx("Included") : usd.format(l.price)}</span>
            </li>
          ))}
        </ul>
      </details>
      {e.notes.map((n, i) => <p key={i} className="mt-2 text-xs text-charcoal-600">{tx(n)}</p>)}
      <p className="mt-3 text-xs text-charcoal-600">
        {tx("Prefer a set price now? Our tours have published prices per group size.")}{" "}
        <LocaleLink href={routes.tours} className="font-semibold text-sky-800 underline">{tx("See tours and prices")}</LocaleLink>
      </p>
    </Section>
  );
}

function SubmitForm({ state, w, locale }: { state: Saved; w: Words; locale: string }) {
  const { tx } = w;
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState<string>("");
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [reference, setReference] = useState("");
  const [sentTo, setSentTo] = useState("");
  const ids = { name: useId(), email: useId(), phone: useId(), country: useId(), msg: useId() };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const fullName = String(form.get("fullName") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const local: Record<string, string> = {};
    if (!fullName) local.fullName = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) local.email = "Please enter a valid email address.";
    if (Object.keys(local).length) {
      setErrors(local);
      setStatus("error");
      setMessage("Please check the highlighted fields.");
      return;
    }
    setErrors({});
    setStatus("sending");
    const result = await submitJourney(requestBody(state), {
      fullName,
      email,
      phone: String(form.get("phone") ?? "").trim() || undefined,
      country: String(form.get("country") ?? "").trim() || undefined,
      message: String(form.get("message") ?? "").trim() || undefined,
      locale,
    });
    if (result.status === "accepted") {
      setReference(result.reference);
      setSentTo(email);
      setStatus("done");
    } else {
      setStatus("error");
      setMessage(result.message);
      setErrors(result.status === "invalid" ? result.fieldErrors : {});
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-2xl bg-steppe-100 p-5 text-sm text-steppe-800" role="status">
        <p className="font-semibold">{format(tx("Thank you: we received your journey request {reference}."), { reference })}</p>
        <p className="mt-2">
          {format(tx("We are sending a confirmation to {email}. A planner will check the route, availability and price and reply by email or in the chat (bottom right)."), { email: sentTo })}
        </p>
        <p className="mt-2 font-medium">{tx("This is an enquiry, not a reservation: nothing has been booked and no payment has been taken.")}</p>
      </div>
    );
  }
  const field = "mt-1 min-h-11 w-full rounded-lg border border-sand-300 bg-white px-3 text-sm";
  const err = (key: string) => errors[key] && <p className="mt-1 text-xs text-red-700">{tx(errors[key]!)}</p>;
  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-sand-200 bg-white p-4" noValidate>
      <h3 className="font-display text-xl text-sky-950">{tx("Send this journey to a planner")}</h3>
      <p className="mt-1 text-xs leading-5 text-charcoal-600">
        {tx("Sending is an enquiry, not a reservation. No payment now: a planner confirms the route, availability and price before anything is booked.")}
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div><label htmlFor={ids.name} className="text-xs text-charcoal-600">{tx("Full name")} *</label><input id={ids.name} name="fullName" required maxLength={120} autoComplete="name" className={field} aria-invalid={Boolean(errors.fullName)} />{err("fullName")}</div>
        <div><label htmlFor={ids.email} className="text-xs text-charcoal-600">{tx("Email")} *</label><input id={ids.email} name="email" type="email" required maxLength={254} autoComplete="email" className={field} aria-invalid={Boolean(errors.email)} />{err("email")}</div>
        <div><label htmlFor={ids.phone} className="text-xs text-charcoal-600">{tx("Phone")}</label><input id={ids.phone} name="phone" maxLength={40} autoComplete="tel" className={field} />{err("phone")}</div>
        <div><label htmlFor={ids.country} className="text-xs text-charcoal-600">{tx("Country")}</label><input id={ids.country} name="country" maxLength={80} autoComplete="country-name" className={field} />{err("country")}</div>
      </div>
      <div className="mt-3"><label htmlFor={ids.msg} className="text-xs text-charcoal-600">{tx("Anything else we should know?")}</label><textarea id={ids.msg} name="message" rows={3} maxLength={4000} className={cn(field, "py-2")} />{err("message")}</div>
      {status === "error" && <p className="mt-3 text-sm text-red-700" role="alert">{tx(message)}</p>}
      <button type="submit" disabled={status === "sending" || !state.stops.length} className={buttonClasses("copper", "md", "mt-4 w-full")}>
        {status === "sending" ? tx("Sending…") : tx("Request a quote")}
      </button>
      <p className="mt-2 text-[0.6875rem] text-charcoal-500">
        {tx("We use your details only to plan this journey. See our")}{" "}
        <LocaleLink href={routes.privacy} className="underline">{tx("privacy policy")}</LocaleLink>.
      </p>
    </form>
  );
}
