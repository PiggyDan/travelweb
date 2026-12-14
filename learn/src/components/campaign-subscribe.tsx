"use client";

import { useState } from "react";
import { CAMPAIGN_SLUG, copy } from "@/content/campaign-copy";
import { ApiError, api } from "@/lib/api";
import { t } from "@/lib/i18n";
import { useLocale } from "./locale-provider";

/** Double opt-in: nothing but one confirmation email is sent until the visitor clicks its link. */
export function CampaignSubscribe() {
  const { locale } = useLocale();
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<"idle" | "busy" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!consent) return;
    setState("busy");
    setError(null);
    try {
      await api(`/api/learn/campaign/${CAMPAIGN_SLUG}/subscribe`, { method: "POST", json: { email, locale, consent: true } });
      setState("sent");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : String(err));
      setState("idle");
    }
  }

  if (state === "sent") {
    return <p role="status" className="rounded-2xl bg-paper-2 p-5 text-ink">{t(copy.subscribeSent, locale)}</p>;
  }
  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl border border-line p-6">
      <h2 className="font-display text-2xl text-ink">{t(copy.subscribeTitle, locale)}</h2>
      <p className="text-ink-2">{t(copy.subscribeLead, locale)}</p>
      <label className="block">
        <span className="text-sm text-ink-2">{t(copy.email, locale)}</span>
        <input required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)}
          className="mt-1 block w-full rounded-lg border border-line bg-paper px-3 py-2" />
      </label>
      <label className="flex gap-3 text-sm text-ink-2">
        <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1" />
        <span>{t(copy.subscribeConsent, locale)}</span>
      </label>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <button disabled={state === "busy" || !consent} className="rounded-full bg-ink px-5 py-2.5 text-paper disabled:opacity-60">
        {t(copy.subscribe, locale)}
      </button>
    </form>
  );
}
