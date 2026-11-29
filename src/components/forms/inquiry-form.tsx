"use client";

import { Mail } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { usePreferences, useTx } from "@/components/providers/preferences-provider";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { submitInquiry } from "@/services/inquiry-service";
import type { SelectOption } from "@/types/common";
import type { InquiryPayload } from "@/types/inquiry";
import { Field, Select, TextArea, TextInput } from "./field";

interface InquiryFormProps {
  tours: SelectOption[];
  defaultTourSlug?: string;
  departureLabel?: string;
  defaultMessage?: string;
}

type Status = { kind: "idle" } | { kind: "pending" } | { kind: "done"; message: string };

export function InquiryForm({ tours, defaultTourSlug, departureLabel, defaultMessage }: InquiryFormProps) {
  const tx = useTx();
  const uid = useId();
  const { locale, currency } = usePreferences();
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const payload: InquiryPayload = {
      fullName: String(data.get("fullName") ?? ""),
      email: String(data.get("email") ?? ""),
      country: String(data.get("country") ?? "") || undefined,
      travelers: Number(data.get("travelers") ?? 2),
      travelMonth: String(data.get("travelMonth") ?? "") || undefined,
      tourSlug: String(data.get("tourSlug") ?? "") || undefined,
      message: String(data.get("message") ?? ""),
      consent: data.get("consent") === "on",
      locale,
      currency,
    };
    setStatus({ kind: "pending" });
    const result = await submitInquiry(payload);
    setStatus({
      kind: "done",
      message:
        result.status === "accepted"
          ? `${tx("Your reference is")} ${result.reference}. ${tx("A planner will reply by email — nothing has been booked or charged.")}`
          : result.message,
    });
  }

  if (status.kind === "done") {
    return (
      <div role="status" className="rounded-[1.5rem] bg-sky-950 p-8 text-felt-50 sm:p-10">
        <Mail aria-hidden className="size-8 text-copper-300" strokeWidth={1.25} />
        <h2 className="mt-5 font-display text-3xl font-light">{tx("Thank you for reaching out.")}</h2>
        <p className="mt-4 text-sky-100">{status.message}</p>
        <p className="mt-6 text-sky-100">
          {tx("Write to us at")}{" "}
          <a href={`mailto:${siteConfig.contact.email}`} className="font-semibold text-white underline underline-offset-4">
            {siteConfig.contact.email}
          </a>{" "}
          {tx("and a planner will reply personally.")}
        </p>
        <Button variant="outline-light" className="mt-8" onClick={() => setStatus({ kind: "idle" })}>
          {tx("Back to the form")}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2" aria-describedby={`${uid}-required`}>
      <p id={`${uid}-required`} className="text-sm text-charcoal-500 sm:col-span-2">
        {tx("Fields marked")}{" "}<span className="text-copper-600">*</span>{" "}{tx("are required.")}
      </p>
      <Field id={`${uid}-name`} label={tx("Full name")} required>
        <TextInput id={`${uid}-name`} name="fullName" required autoComplete="name" />
      </Field>
      <Field id={`${uid}-email`} label={tx("Email")} required>
        <TextInput id={`${uid}-email`} name="email" type="email" required autoComplete="email" />
      </Field>
      <Field id={`${uid}-country`} label={tx("Country of residence")}>
        <TextInput id={`${uid}-country`} name="country" autoComplete="country-name" />
      </Field>
      <Field id={`${uid}-travelers`} label={tx("Travellers")}>
        <TextInput id={`${uid}-travelers`} name="travelers" type="number" min={1} max={30} defaultValue={2} />
      </Field>
      <Field id={`${uid}-tour`} label={tx("Journey of interest")} hint={departureLabel ? `${tx("Departure:")} ${departureLabel}` : undefined}>
        <Select id={`${uid}-tour`} name="tourSlug" defaultValue={defaultTourSlug ?? ""}>
          <option value="">{tx("Not sure yet / custom journey")}</option>
          {tours.map((tour) => (
            <option key={tour.value} value={tour.value}>
              {tour.label}
            </option>
          ))}
        </Select>
      </Field>
      <Field id={`${uid}-month`} label={tx("Preferred month")}>
        <TextInput id={`${uid}-month`} name="travelMonth" type="month" />
      </Field>
      <Field id={`${uid}-message`} label={tx("Tell us about your trip")} required className="sm:col-span-2">
        <TextArea
          id={`${uid}-message`}
          name="message"
          defaultValue={defaultMessage}
          required
          placeholder={tx("Who is travelling, what you'd love to see, any questions…")}
        />
      </Field>
      <div className="flex items-start gap-3 sm:col-span-2">
        <input
          id={`${uid}-consent`}
          name="consent"
          type="checkbox"
          required
          className="mt-1 size-5 shrink-0 cursor-pointer accent-sky-950"
        />
        <label htmlFor={`${uid}-consent`} className="text-sm text-charcoal-600">
          {tx("I agree that Steppeum Tour may use these details to reply to my enquiry.")}
        </label>
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" variant="dark" disabled={status.kind === "pending"} className="w-full sm:w-auto">
          {status.kind === "pending" ? tx("Sending…") : tx("Send enquiry")}
        </Button>
      </div>
    </form>
  );
}
