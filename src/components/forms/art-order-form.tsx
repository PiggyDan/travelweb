"use client";

import { Palette } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { usePreferences, useTx } from "@/components/providers/preferences-provider";
import { Button } from "@/components/ui/button";
import { artSizes } from "@/data/art-scenes";
import { siteConfig } from "@/lib/site-config";
import { submitBookingRequest } from "@/services/booking-service";
import { Field, Select, TextArea, TextInput } from "./field";

type Status = { kind: "idle" } | { kind: "pending" } | { kind: "error"; message: string } | { kind: "done"; reference: string };

/**
 * Request a quote for a painting made to order. Saved as an `art` booking request (staff see it
 * under Shop → Art orders); nothing is charged. Staff reply with price, shipping and delivery time,
 * and the customer pays by bank transfer only once they agree.
 */
export function ArtOrderForm({ scenes, defaultScene }: { scenes: { slug: string; title: string; titleEn: string }[]; defaultScene?: string }) {
  const tx = useTx();
  const uid = useId();
  const { locale, currency } = usePreferences();
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [scene, setScene] = useState(defaultScene && scenes.some((s) => s.slug === defaultScene) ? defaultScene : "");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const chosen = scenes.find((s) => s.slug === scene);
    setStatus({ kind: "pending" });
    const result = await submitBookingRequest({
      kind: "art",
      itemSlug: chosen?.slug,
      itemTitle: chosen ? `Painting: ${chosen.titleEn}` : "Painting: own idea",
      adults: 1,
      children: 0,
      details: { size: String(data.get("size") ?? "") },
      fullName: String(data.get("fullName") ?? ""),
      email: String(data.get("email") ?? ""),
      country: String(data.get("country") ?? "") || undefined,
      message: String(data.get("message") ?? "") || undefined,
      locale,
      currency,
      consent: data.get("consent") === "on",
    });
    setStatus(result.status === "accepted" ? { kind: "done", reference: result.reference } : { kind: "error", message: result.message });
  }

  if (status.kind === "done") {
    return (
      <div role="status" className="rounded-[1.5rem] bg-sky-950 p-8 text-felt-50 sm:p-10">
        <Palette aria-hidden className="size-8 text-copper-300" strokeWidth={1.25} />
        <h3 className="mt-5 font-display text-3xl font-light">{tx("Thank you, your request is in.")}</h3>
        <p className="mt-4 text-sky-100">
          {tx("Your reference is")} <strong className="text-white">{status.reference}</strong>.{" "}
          {tx("We'll reply by email with the price, shipping and delivery time. Nothing is charged until you agree.")}
        </p>
        <p className="mt-6 text-sky-100">
          {tx("Questions?")}{" "}
          <a href={`mailto:${siteConfig.contact.email}`} className="font-semibold text-white underline underline-offset-4">
            {siteConfig.contact.email}
          </a>
        </p>
        <Button variant="outline-light" className="mt-8" onClick={() => setStatus({ kind: "idle" })}>
          {tx("Request another painting")}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2" aria-describedby={`${uid}-required`}>
      <p id={`${uid}-required`} className="text-sm text-charcoal-500 sm:col-span-2">
        {tx("Fields marked")} <span className="text-copper-600">*</span> {tx("are required.")}
      </p>
      <Field id={`${uid}-scene`} label={tx("Scene")} required className="sm:col-span-2">
        <Select id={`${uid}-scene`} name="scene" value={scene} onChange={(e) => setScene(e.target.value)}>
          <option value="">{tx("My own idea (describe it below)")}</option>
          {scenes.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.title}
            </option>
          ))}
        </Select>
      </Field>
      <Field id={`${uid}-size`} label={tx("Size")} required>
        <Select id={`${uid}-size`} name="size" defaultValue={artSizes[1]} required>
          {artSizes.map((size) => (
            <option key={size} value={size}>
              {tx(size)}
            </option>
          ))}
        </Select>
      </Field>
      <Field id={`${uid}-country`} label={tx("Country of delivery")} required>
        <TextInput id={`${uid}-country`} name="country" required autoComplete="country-name" />
      </Field>
      <Field id={`${uid}-name`} label={tx("Full name")} required>
        <TextInput id={`${uid}-name`} name="fullName" required autoComplete="name" />
      </Field>
      <Field id={`${uid}-email`} label={tx("Email")} required>
        <TextInput id={`${uid}-email`} name="email" type="email" required autoComplete="email" />
      </Field>
      <Field id={`${uid}-message`} label={tx("Notes for the artist")} required={!scene} className="sm:col-span-2">
        <TextArea
          id={`${uid}-message`}
          name="message"
          required={!scene}
          rows={4}
          placeholder={tx("Anything to add or change: colours, a family ger, a name in Mongolian script…")}
        />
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
          {status.kind === "pending" ? tx("Sending…") : tx("Request a quote")}
        </Button>
      </div>
    </form>
  );
}
