"use client";

import { CircleAlert, MailCheck } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { Field, Select, TextArea, TextInput } from "@/components/forms/field";
import { useT, useTx } from "@/components/providers/preferences-provider";
import { Button } from "@/components/ui/button";
import { format } from "@/i18n/format";
import { siteConfig } from "@/lib/site-config";
import { submitPartnerApplication } from "@/services/booking-service";
import type { FieldErrors, PartnerCategory } from "@/types/inquiry";

const CATEGORIES: PartnerCategory[] = ["guide", "tour_operator", "ger_camp", "guest_house", "hotel", "driver", "restaurant", "activity"];
const LANGUAGES = ["Mongolian", "English", "Japanese", "Korean", "Chinese", "Russian", "German", "French", "Kazakh"];

/** Application to list a business on the platform. Saved for staff review; nothing is published automatically. */
export function PartnerApplicationForm() {
  const tx = useTx();
  const t = useT();
  const p = t.partners;
  const uid = useId();
  const [languages, setLanguages] = useState<string[]>(["Mongolian"]);
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState<{ ok: true; text: string } | { ok: false; text: string } | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (name: string) => String(data.get(name) ?? "").trim() || undefined;
    setPending(true);
    const email = text("email") ?? "";
    const result = await submitPartnerApplication({
      businessName: text("businessName") ?? "",
      category: (text("category") ?? "guide") as PartnerCategory,
      region: text("region") ?? "",
      contactName: text("contactName") ?? "",
      email,
      phone: text("phone"),
      website: text("website"),
      languages,
      description: text("description") ?? "",
      credentials: text("credentials"),
      consent: data.get("consent") === "on",
    });
    setPending(false);
    if (result.status === "invalid") {
      setFieldErrors(result.fieldErrors);
      return;
    }
    setFieldErrors({});
    setDone(
      result.status === "accepted"
        ? { ok: true, text: format(p.form.success, { reference: result.reference, email }) }
        : { ok: false, text: format(t.booking.unavailable.body, { message: result.message, email: siteConfig.contact.email }) },
    );
  }

  if (done) {
    return (
      <div role="status" className="rounded-[2rem] bg-sky-950 p-8 text-felt-50 sm:p-12">
        {done.ok ? <MailCheck aria-hidden className="size-9 text-copper-300" strokeWidth={1.25} /> : <CircleAlert aria-hidden className="size-9 text-copper-300" strokeWidth={1.25} />}
        <p className="mt-6 max-w-xl font-display text-2xl leading-snug font-light">{done.text}</p>
        <Button variant="outline-light" className="mt-8" onClick={() => setDone(null)}>
          {t.common.back}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2">
      <Field id={`${uid}-business`} label={p.form.businessName} required hint={fieldErrors.businessName}>
        <TextInput id={`${uid}-business`} name="businessName" required minLength={2} autoComplete="organization" />
      </Field>
      <Field id={`${uid}-category`} label={p.form.category} required>
        <Select id={`${uid}-category`} name="category" required defaultValue="guide">
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {p.categories[category]}
            </option>
          ))}
        </Select>
      </Field>
      <Field id={`${uid}-region`} label={p.form.region} required hint={fieldErrors.region}>
        <TextInput id={`${uid}-region`} name="region" required minLength={2} placeholder={tx("Ulaanbaatar, Khuvsgul…")} />
      </Field>
      <Field id={`${uid}-contact`} label={p.form.contactName} required hint={fieldErrors.contactName}>
        <TextInput id={`${uid}-contact`} name="contactName" required autoComplete="name" />
      </Field>
      <Field id={`${uid}-email`} label={p.form.email} required hint={fieldErrors.email}>
        <TextInput id={`${uid}-email`} name="email" type="email" required autoComplete="email" />
      </Field>
      <Field id={`${uid}-phone`} label={p.form.phone}>
        <TextInput id={`${uid}-phone`} name="phone" type="tel" autoComplete="tel" />
      </Field>
      <Field id={`${uid}-website`} label={p.form.website} className="sm:col-span-2">
        <TextInput id={`${uid}-website`} name="website" type="url" placeholder="https://" />
      </Field>
      <fieldset className="sm:col-span-2">
        <legend className="mb-3 text-sm font-semibold text-sky-950">{p.form.languages}</legend>
        <div className="flex flex-wrap gap-2">
          {LANGUAGES.map((language) => {
            const on = languages.includes(language);
            return (
              <button
                key={language}
                type="button"
                aria-pressed={on}
                onClick={() => setLanguages((list) => (on ? list.filter((l) => l !== language) : [...list, language]))}
                className={
                  on
                    ? "min-h-10 rounded-full border border-sky-950 bg-sky-950 px-4 text-sm text-felt-50 dark:border-felt-100 dark:bg-felt-100 dark:text-sky-950"
                    : "min-h-10 rounded-full border border-sand-300 px-4 text-sm text-charcoal-700 hover:border-sand-500"
                }
              >
                {tx(language)}
              </button>
            );
          })}
        </div>
      </fieldset>
      <Field id={`${uid}-description`} label={p.form.description} required hint={fieldErrors.description ?? p.form.descriptionHint} className="sm:col-span-2">
        <TextArea id={`${uid}-description`} name="description" required minLength={20} maxLength={4000} />
      </Field>
      <Field id={`${uid}-credentials`} label={p.form.credentials} className="sm:col-span-2">
        <TextInput id={`${uid}-credentials`} name="credentials" maxLength={4000} />
      </Field>
      <div className="flex items-start gap-3 sm:col-span-2">
        <input id={`${uid}-consent`} name="consent" type="checkbox" required className="mt-1 size-5 shrink-0 cursor-pointer accent-sky-950" />
        <label htmlFor={`${uid}-consent`} className="text-sm text-charcoal-600">
          {p.form.consent}
        </label>
      </div>
      {fieldErrors._form && (
        <p role="alert" className="text-sm text-copper-700 sm:col-span-2">
          {fieldErrors._form}
        </p>
      )}
      <div className="sm:col-span-2">
        <Button type="submit" variant="dark" disabled={pending} className="w-full sm:w-auto">
          {pending ? t.booking.form.sending : p.form.submit}
        </Button>
      </div>
    </form>
  );
}
