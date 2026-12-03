"use client";

import { CarFront } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { usePreferences, useTx } from "@/components/providers/preferences-provider";
import { CurrencyNote, Price } from "@/components/shared/price";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { useToday } from "@/lib/use-today";
import { submitBookingRequest } from "@/services/booking-service";
import { Field, Select, TextArea, TextInput } from "./field";

export interface RentalFormVehicle {
  slug: string;
  name: string;
  pricePerDayUsd: number;
  longRental?: { fromDays: number; pricePerDayUsd: number };
}

export interface RentalFormOption {
  slug: string;
  /** Shown to the customer (translated). */
  label: string;
  /** Sent to staff (English). */
  labelEn: string;
  priceUsd?: number;
  per?: "day" | "rental";
}

type Status = { kind: "idle" } | { kind: "pending" } | { kind: "error"; message: string } | { kind: "done"; reference: string };

/** Rental days between pick-up and return dates (at least one). */
function rentalDays(start: string, end: string): number {
  if (!start || !end) return 0;
  const ms = Date.parse(`${end}T00:00:00Z`) - Date.parse(`${start}T00:00:00Z`);
  return Number.isFinite(ms) && ms >= 0 ? Math.max(1, Math.round(ms / 86_400_000)) : 0;
}

const VEHICLE_TYPES = ["4x4 SUV", "Car", "Van or minibus", "No preference"];

/**
 * Ask for a self-drive vehicle. With no vehicles yet (early requests), the customer picks a vehicle type
 * instead, and staff contact them once booking opens. Saved as a `rental` booking request (staff see it under Orders, type
 * Rental); nothing is charged online. Staff confirm availability, the price and the deposit by email.
 */
export function RentalRequestForm({
  vehicles,
  pickup,
  extras,
  minAge,
  defaultVehicle,
}: {
  vehicles: RentalFormVehicle[];
  pickup: RentalFormOption[];
  extras: RentalFormOption[];
  minAge: number;
  defaultVehicle?: string;
}) {
  const tx = useTx();
  const uid = useId();
  const { locale, currency } = usePreferences();
  const today = useToday() || undefined;
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [vehicleSlug, setVehicleSlug] = useState(
    defaultVehicle && vehicles.some((v) => v.slug === defaultVehicle) ? defaultVehicle : (vehicles[0]?.slug ?? ""),
  );
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [place, setPlace] = useState(pickup[0]?.slug ?? "");
  const [chosen, setChosen] = useState<string[]>([]);

  const early = vehicles.length === 0;
  const vehicle = vehicles.find((v) => v.slug === vehicleSlug);
  const days = rentalDays(start, end);
  const perDay = vehicle ? (vehicle.longRental && days >= vehicle.longRental.fromDays ? vehicle.longRental.pricePerDayUsd : vehicle.pricePerDayUsd) : 0;
  const optionCost = (o: RentalFormOption | undefined) => (o?.priceUsd ? o.priceUsd * (o.per === "day" ? days : 1) : 0);
  const estimate =
    vehicle && days
      ? perDay * days + optionCost(pickup.find((p) => p.slug === place)) + extras.filter((e) => chosen.includes(e.slug)).reduce((sum, e) => sum + optionCost(e), 0)
      : undefined;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (name: string) => String(data.get(name) ?? "").trim() || undefined;
    const details: Record<string, string> = {};
    const where = pickup.find((p) => p.slug === place);
    if (where) details.pickup = where.labelEn;
    const picked = extras.filter((e) => chosen.includes(e.slug)).map((e) => e.labelEn);
    if (picked.length) details.extras = picked.join(", ").slice(0, 200);
    const licence = text("licence");
    if (licence) details.licence = licence.slice(0, 200);
    const age = text("age");
    if (age) details.driverAge = age;
    if (estimate !== undefined) details.estimateUsd = String(estimate);
    const wanted = text("vehicleType");
    if (early && wanted) details.vehicleType = wanted;

    setStatus({ kind: "pending" });
    const result = await submitBookingRequest({
      kind: "rental",
      itemSlug: early ? "self-drive" : vehicle?.slug,
      itemTitle: early ? "Rental: early request" : vehicle ? `Rental: ${vehicle.name}` : undefined,
      partnerSlug: "jk-mechanic",
      startDate: start || undefined,
      endDate: end || undefined,
      adults: Number(text("people")) || 1,
      children: 0,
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
    setStatus(result.status === "accepted" ? { kind: "done", reference: result.reference } : { kind: "error", message: result.message });
  }

  if (status.kind === "done") {
    return (
      <div role="status" className="rounded-[1.5rem] bg-sky-950 p-8 text-felt-50 sm:p-10">
        <CarFront aria-hidden className="size-8 text-copper-300" strokeWidth={1.25} />
        <h3 className="mt-5 font-display text-3xl font-light">{tx("Thank you, your request is in.")}</h3>
        <p className="mt-4 text-sky-100">
          {tx("Your reference is")} <strong className="text-white">{status.reference}</strong>.{" "}
          {early
            ? tx("We'll contact you by email as soon as self-drive booking opens. Nothing is charged.")
            : tx("We'll check the vehicle is free and reply by email with the price and the deposit. Nothing is charged until you agree.")}
        </p>
        <p className="mt-6 text-sky-100">
          {tx("Questions?")}{" "}
          <a href={`mailto:${siteConfig.contact.email}`} className="font-semibold text-white underline underline-offset-4">
            {siteConfig.contact.email}
          </a>
        </p>
        <Button variant="outline-light" className="mt-8" onClick={() => setStatus({ kind: "idle" })}>
          {tx("Request another vehicle")}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2" aria-describedby={`${uid}-required`}>
      <p id={`${uid}-required`} className="text-sm text-charcoal-500 sm:col-span-2">
        {tx("Fields marked")} <span className="text-copper-600">*</span> {tx("are required.")}
      </p>
      {early ? (
        <Field id={`${uid}-vehicle`} label={tx("Vehicle you'd like")} required className="sm:col-span-2">
          <Select id={`${uid}-vehicle`} name="vehicleType" defaultValue={VEHICLE_TYPES[0]} required>
            {VEHICLE_TYPES.map((v) => (
              <option key={v} value={v}>
                {tx(v)}
              </option>
            ))}
          </Select>
        </Field>
      ) : (
        <Field id={`${uid}-vehicle`} label={tx("Vehicle")} required className="sm:col-span-2">
          <Select id={`${uid}-vehicle`} name="vehicle" value={vehicleSlug} onChange={(e) => setVehicleSlug(e.target.value)} required>
            {vehicles.map((v) => (
              <option key={v.slug} value={v.slug}>
                {v.name}
              </option>
            ))}
          </Select>
        </Field>
      )}
      <Field id={`${uid}-start`} label={tx("Pick-up date")} required>
        <TextInput id={`${uid}-start`} type="date" min={today} value={start} onChange={(e) => setStart(e.target.value)} required />
      </Field>
      <Field id={`${uid}-end`} label={tx("Return date")} required>
        <TextInput id={`${uid}-end`} type="date" min={start || today} value={end} onChange={(e) => setEnd(e.target.value)} required />
      </Field>
      {pickup.length > 0 && (
        <Field id={`${uid}-place`} label={tx("Pick-up and return")} required>
          <Select id={`${uid}-place`} name="place" value={place} onChange={(e) => setPlace(e.target.value)} required>
            {pickup.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.label}
              </option>
            ))}
          </Select>
        </Field>
      )}
      <Field id={`${uid}-people`} label={tx("People travelling")}>
        <TextInput id={`${uid}-people`} name="people" type="number" min={1} max={12} defaultValue={2} />
      </Field>

      {extras.length > 0 && (
        <fieldset className="sm:col-span-2">
          <legend className="mb-3 text-sm font-semibold text-sky-950">{tx("Extras")}</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {extras.map((e) => (
              <label key={e.slug} className="flex cursor-pointer items-center gap-3 rounded-xl border border-sand-300 bg-white px-4 py-3 text-sm has-checked:border-sky-950">
                <input
                  type="checkbox"
                  checked={chosen.includes(e.slug)}
                  onChange={(ev) => setChosen((c) => (ev.target.checked ? [...c, e.slug] : c.filter((s) => s !== e.slug)))}
                  className="size-4 accent-sky-950"
                />
                <span className="flex-1 text-sky-950">{e.label}</span>
                {e.priceUsd ? (
                  <span className="text-xs text-charcoal-500">
                    <Price usd={e.priceUsd} />
                    {e.per === "day" ? ` / ${tx("day")}` : ""}
                  </span>
                ) : null}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {estimate !== undefined && (
        <div className="rounded-2xl bg-sand-100 p-5 sm:col-span-2">
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-sm font-semibold text-sky-950">
              {tx("Estimate")} · {days} {days === 1 ? tx("day") : tx("days")}
            </p>
            <Price usd={estimate} showBase className="text-right font-display text-3xl text-sky-950" />
          </div>
          <p className="mt-2 text-xs leading-relaxed text-charcoal-500">
            {tx("The final price and the deposit are confirmed by email. Nothing is charged online.")}
          </p>
          <CurrencyNote className="mt-1 text-charcoal-500" />
        </div>
      )}

      <Field id={`${uid}-age`} label={tx("Driver's age")} required>
        <TextInput id={`${uid}-age`} name="age" type="number" min={minAge} max={99} required />
      </Field>
      <Field id={`${uid}-licence`} label={tx("Driving licence (country)")} required>
        <TextInput id={`${uid}-licence`} name="licence" required maxLength={120} />
      </Field>
      <Field id={`${uid}-name`} label={tx("Full name")} required>
        <TextInput id={`${uid}-name`} name="fullName" required autoComplete="name" />
      </Field>
      <Field id={`${uid}-email`} label={tx("Email")} required>
        <TextInput id={`${uid}-email`} name="email" type="email" required autoComplete="email" />
      </Field>
      <Field id={`${uid}-phone`} label={tx("Phone or WhatsApp")}>
        <TextInput id={`${uid}-phone`} name="phone" type="tel" autoComplete="tel" />
      </Field>
      <Field id={`${uid}-country`} label={tx("Country")}>
        <TextInput id={`${uid}-country`} name="country" autoComplete="country-name" />
      </Field>
      <Field id={`${uid}-message`} label={tx("Your route and questions")} className="sm:col-span-2">
        <TextArea id={`${uid}-message`} name="message" rows={4} maxLength={4000} placeholder={tx("Where you plan to drive, flight times, anything we should know…")} />
      </Field>
      <div className="flex items-start gap-3 sm:col-span-2">
        <input id={`${uid}-consent`} name="consent" type="checkbox" required className="mt-1 size-5 shrink-0 cursor-pointer accent-sky-950" />
        <label htmlFor={`${uid}-consent`} className="text-sm text-charcoal-600">
          {tx("I agree that Steppeum may use these details to reply to my request.")}
        </label>
      </div>
      {status.kind === "error" && (
        <p role="alert" className="text-sm text-red-700 sm:col-span-2">
          {status.message}
        </p>
      )}
      <div className="sm:col-span-2">
        <Button type="submit" variant="dark" disabled={status.kind === "pending"} className="w-full sm:w-auto">
          {status.kind === "pending" ? tx("Sending…") : early ? tx("Send my dates") : tx("Request this vehicle")}
        </Button>
      </div>
    </form>
  );
}
