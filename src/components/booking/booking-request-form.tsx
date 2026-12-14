"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CircleAlert, MailCheck, Minus, Plus } from "lucide-react";
import { useId, useRef, useState, type FormEvent } from "react";
import { Field, Select, TextArea, TextInput } from "@/components/forms/field";
import { usePreferences } from "@/components/providers/preferences-provider";
import { CurrencyNote, Price } from "@/components/shared/price";
import { Button } from "@/components/ui/button";
import { format } from "@/i18n/format";
import { siteConfig } from "@/lib/site-config";
import { useToday } from "@/lib/use-today";
import { formatDateRange } from "@/lib/utils";
import { submitBookingRequest } from "@/services/booking-service";
import type { BookingKind, FieldErrors } from "@/types/inquiry";

export interface BookableDeparture {
  id: string;
  startDate: string;
  endDate: string;
  priceUsd?: number;
  bookable: boolean;
}

export interface BookableItem {
  slug: string;
  title: string;
  partnerSlug?: string;
  /** Price from, per person, in USD — only for items with a published price. */
  priceFromUsd?: number;
  /** Per-person price by group size (Hub-managed tours). When present, the estimate uses the matching tier. */
  priceTiers?: { paxMin: number; paxMax: number; price: number | null }[];
  durationDays?: number;
  maxGroup?: number;
}

export interface StayRoom {
  id: string;
  name: string;
  sleeps: number;
}

interface BookingRequestFormProps {
  kind: Exclude<BookingKind, "enquiry" | "art" | "rental">;
  item?: BookableItem;
  departures?: BookableDeparture[];
  rooms?: StayRoom[];
  defaults?: { departureId?: string; date?: string; adults?: number; route?: string; nights?: number };
}

type Outcome = { kind: "accepted"; reference: string; email: string } | { kind: "unavailable"; message: string };

function addDays(iso: string, days: number): string {
  const [y, m, d] = iso.split("-").map(Number) as [number, number, number];
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

/**
 * Booking request form. It sends a request to our team — it never reserves,
 * charges or confirms anything — and the confirmation screen says exactly that.
 */
export function BookingRequestForm({ kind, item, departures = [], rooms = [], defaults = {} }: BookingRequestFormProps) {
  const { t, locale, currency, intlLocale } = usePreferences();
  const f = t.booking.form;
  const uid = useId();
  const today = useToday() || undefined;
  const top = useRef<HTMLDivElement>(null);

  const bookable = departures.filter((d) => d.bookable);
  const [departureId, setDepartureId] = useState(
    defaults.departureId && bookable.some((d) => d.id === defaults.departureId) ? defaults.departureId : "",
  );
  const [startDate, setStartDate] = useState(defaults.date ?? "");
  const [endDate, setEndDate] = useState(defaults.date && defaults.nights ? addDays(defaults.date, defaults.nights) : "");
  const [adults, setAdults] = useState(Math.min(defaults.adults ?? 2, item?.maxGroup ?? 16));
  const [children, setChildren] = useState(0);
  const [pending, setPending] = useState(false);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);

  const departure = bookable.find((d) => d.id === departureId);
  const party = adults + children;
  const tier = item?.priceTiers?.find((x) => party >= x.paxMin && party <= x.paxMax);
  // Tiered tours: only the tier for this group size gives an honest estimate; none (or "on request") means no estimate.
  const perPerson = departure?.priceUsd ?? (item?.priceTiers ? (tier?.price ?? undefined) : item?.priceFromUsd);
  const maxAdults = item?.maxGroup ?? 16;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (name: string) => String(data.get(name) ?? "").trim() || undefined;

    const details: Record<string, string> = {};
    for (const key of ["route", "flightNumber", "arrivalTime", "luggage", "room"]) {
      const value = text(key);
      if (value) details[key] = value;
    }

    const start = departure?.startDate ?? (startDate || undefined);
    const end = departure?.endDate ?? (endDate || (start && item?.durationDays ? addDays(start, item.durationDays - 1) : undefined));

    setPending(true);
    const result = await submitBookingRequest({
      kind,
      itemSlug: item?.slug,
      itemTitle: item?.title,
      departureId: departure?.id,
      partnerSlug: item?.partnerSlug,
      startDate: start,
      endDate: end,
      adults,
      children,
      details,
      fullName: text("fullName") ?? "",
      email: text("email") ?? "",
      phone: text("phone"),
      country: text("country"),
      message: text("message"),
      locale,
      currency,
      consent: data.get("consent") === "on",
    });
    setPending(false);

    if (result.status === "invalid") {
      setFieldErrors(result.fieldErrors);
      setFormError(result.fieldErrors._form ?? result.message);
      return;
    }
    setFieldErrors({});
    setFormError(null);
    setOutcome(
      result.status === "accepted"
        ? { kind: "accepted", reference: result.reference, email: text("email") ?? "" }
        : { kind: "unavailable", message: result.message },
    );
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <div ref={top} aria-hidden className="scroll-mt-28" />
      <AnimatePresence mode="wait" initial={false}>
        {outcome ? (
          <motion.div
            key="outcome"
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-[2rem] bg-sky-950 p-8 text-felt-50 sm:p-12"
          >
            {outcome.kind === "accepted" ? (
              <>
                <MailCheck aria-hidden className="size-9 text-copper-300" strokeWidth={1.25} />
                <h2 className="mt-6 font-display text-4xl font-light sm:text-5xl">{t.booking.success.title}</h2>
                <p className="mt-5 max-w-xl leading-relaxed text-sky-100">
                  {format(t.booking.success.body, { reference: outcome.reference, email: outcome.email })}
                </p>
                <p className="mt-8 inline-flex rounded-full border border-white/20 px-5 py-2 font-mono text-sm tracking-[0.2em]">
                  {outcome.reference}
                </p>
              </>
            ) : (
              <>
                <CircleAlert aria-hidden className="size-9 text-copper-300" strokeWidth={1.25} />
                <h2 className="mt-6 font-display text-4xl font-light">{t.booking.unavailable.title}</h2>
                <p className="mt-5 max-w-xl leading-relaxed text-sky-100">
                  {format(t.booking.unavailable.body, { message: outcome.message, email: siteConfig.contact.email })}
                </p>
              </>
            )}
            <Button variant="outline-light" className="mt-10" onClick={() => setOutcome(null)}>
              {t.booking.success.again}
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={false}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            noValidate={false}
            className="space-y-12"
            aria-describedby={`${uid}-required`}
          >
            <fieldset className="grid gap-6 sm:grid-cols-2">
              <legend className="eyebrow mb-6 text-copper-600">{t.booking.summary}</legend>

              {kind === "tour" && bookable.length > 0 && (
                <div className="sm:col-span-2">
                  <p className="mb-3 text-sm font-semibold text-sky-950">{t.booking.selectDeparture}</p>
                  <div role="radiogroup" aria-label={t.booking.selectDeparture} className="grid gap-2 sm:grid-cols-2">
                    {bookable.map((d) => (
                      <label
                        key={d.id}
                        className="flex min-h-14 cursor-pointer items-center justify-between gap-4 rounded-xl border border-sand-300 bg-white px-4 text-sm transition-colors has-checked:border-sky-950 has-checked:ring-1 has-checked:ring-sky-950 hover:border-sand-500"
                      >
                        <span className="flex items-center gap-3">
                          <input type="radio" name="departure" value={d.id} checked={departureId === d.id} onChange={() => setDepartureId(d.id)} className="accent-sky-950" />
                          <span className="font-medium text-sky-950">{formatDateRange(d.startDate, d.endDate, intlLocale)}</span>
                        </span>
                        {d.priceUsd !== undefined && <Price usd={d.priceUsd} className="text-charcoal-600" />}
                      </label>
                    ))}
                    <label className="flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border border-sand-300 bg-white px-4 text-sm transition-colors has-checked:border-sky-950 has-checked:ring-1 has-checked:ring-sky-950 hover:border-sand-500">
                      <input type="radio" name="departure" value="" checked={departureId === ""} onChange={() => setDepartureId("")} className="accent-sky-950" />
                      <span className="font-medium text-sky-950">{t.booking.noFixedDates}</span>
                    </label>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-charcoal-500">{t.booking.availabilityNote}</p>
                </div>
              )}

              {(kind !== "tour" || !departure) && (
                <Field id={`${uid}-start`} label={kind === "stay" ? f.checkIn : kind === "transfer" ? f.startDate : kind === "tour" ? t.booking.yourDates : f.startDate} required>
                  <TextInput id={`${uid}-start`} type="date" min={today} value={startDate} onChange={(e) => setStartDate(e.target.value)} required />
                </Field>
              )}

              {kind === "stay" && (
                <Field id={`${uid}-end`} label={f.checkOut} required>
                  <TextInput id={`${uid}-end`} type="date" min={startDate || today} value={endDate} onChange={(e) => setEndDate(e.target.value)} required />
                </Field>
              )}

              {kind === "stay" && rooms.length > 0 && (
                <Field id={`${uid}-room`} label={f.room}>
                  <Select id={`${uid}-room`} name="room" defaultValue="">
                    <option value="">—</option>
                    {rooms.map((room) => (
                      <option key={room.id} value={room.name}>
                        {room.name} · {room.sleeps}
                      </option>
                    ))}
                  </Select>
                </Field>
              )}

              {kind === "transfer" && (
                <>
                  <Field id={`${uid}-route`} label={t.search.route} required>
                    <Select id={`${uid}-route`} name="route" defaultValue={defaults.route ?? "airport-city"} required>
                      <option value="airport-city">{t.search.routeAirportCity}</option>
                      <option value="city-airport">{t.search.routeCityAirport}</option>
                      <option value="city-terelj">{t.search.routeCityTerelj}</option>
                    </Select>
                  </Field>
                  <Field id={`${uid}-time`} label={f.arrivalTime}>
                    <TextInput id={`${uid}-time`} name="arrivalTime" type="time" />
                  </Field>
                  <Field id={`${uid}-flight`} label={f.flightNumber}>
                    <TextInput id={`${uid}-flight`} name="flightNumber" maxLength={12} placeholder="OM 302" autoCapitalize="characters" />
                  </Field>
                  <Field id={`${uid}-bags`} label={f.luggage}>
                    <TextInput id={`${uid}-bags`} name="luggage" type="number" min={0} max={20} defaultValue={2} />
                  </Field>
                </>
              )}

              <div className="flex flex-wrap gap-8 sm:col-span-2">
                <Stepper id={`${uid}-adults`} label={kind === "transfer" ? f.passengers : t.booking.adults} value={adults} min={1} max={maxAdults} onChange={setAdults} />
                {kind !== "transfer" && <Stepper id={`${uid}-children`} label={t.booking.children} value={children} min={0} max={10} onChange={setChildren} />}
              </div>

              {perPerson !== undefined && (
                <div className="rounded-2xl bg-sand-100 p-5 sm:col-span-2">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="text-sm font-semibold text-sky-950">{t.booking.estimate}</p>
                    <Price usd={perPerson * (adults + children)} showBase className="text-right font-display text-3xl text-sky-950" />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal-500">{t.booking.estimateNote}</p>
                  <CurrencyNote className="mt-1 text-charcoal-500" />
                </div>
              )}
            </fieldset>

            <fieldset className="grid gap-6 sm:grid-cols-2">
              <legend className="eyebrow mb-6 text-copper-600">{f.title}</legend>
              <p id={`${uid}-required`} className="text-sm text-charcoal-500 sm:col-span-2">
                {f.required}
              </p>
              <Field id={`${uid}-name`} label={f.fullName} required hint={fieldErrors.fullName}>
                <TextInput id={`${uid}-name`} name="fullName" required autoComplete="name" />
              </Field>
              <Field id={`${uid}-email`} label={f.email} required hint={fieldErrors.email}>
                <TextInput id={`${uid}-email`} name="email" type="email" required autoComplete="email" />
              </Field>
              <Field id={`${uid}-phone`} label={f.phone}>
                <TextInput id={`${uid}-phone`} name="phone" type="tel" autoComplete="tel" />
              </Field>
              <Field id={`${uid}-country`} label={f.country}>
                <TextInput id={`${uid}-country`} name="country" autoComplete="country-name" />
              </Field>
              <Field id={`${uid}-message`} label={f.message} className="sm:col-span-2">
                <TextArea id={`${uid}-message`} name="message" placeholder={f.messagePlaceholder} maxLength={4000} />
              </Field>
              <div className="flex items-start gap-3 sm:col-span-2">
                <input id={`${uid}-consent`} name="consent" type="checkbox" required className="mt-1 size-5 shrink-0 cursor-pointer accent-sky-950" />
                <label htmlFor={`${uid}-consent`} className="text-sm text-charcoal-600">
                  {f.consent}
                </label>
              </div>
            </fieldset>

            {formError && (
              <p role="alert" className="rounded-xl bg-copper-600/10 px-4 py-3 text-sm text-copper-700">
                {formError}
              </p>
            )}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button type="submit" variant="dark" disabled={pending} className="w-full sm:w-auto">
                {pending ? f.sending : f.submit}
              </Button>
              <p className="text-xs text-charcoal-500">{t.booking.reassurance[0]}</p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </>
  );
}

function Stepper({ id, label, value, min, max, onChange }: { id: string; label: string; value: number; min: number; max: number; onChange: (value: number) => void }) {
  return (
    <div>
      <p id={id} className="mb-2 text-sm font-semibold text-sky-950">
        {label}
      </p>
      <div role="group" aria-labelledby={id} className="inline-flex items-center rounded-full border border-sand-300 bg-white">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`${label} −1`}
          className="inline-flex size-12 items-center justify-center rounded-full text-sky-950 hover:bg-sand-100 disabled:text-charcoal-400"
        >
          <Minus aria-hidden className="size-4" />
        </button>
        <output aria-live="polite" className="w-10 text-center font-display text-xl text-sky-950">
          {value}
        </output>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`${label} +1`}
          className="inline-flex size-12 items-center justify-center rounded-full text-sky-950 hover:bg-sand-100 disabled:text-charcoal-400"
        >
          <Plus aria-hidden className="size-4" />
        </button>
      </div>
    </div>
  );
}
