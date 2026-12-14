"use client";

import Link from "next/link";
import { useState } from "react";
import { CAMPAIGN_SLUG, copy } from "@/content/campaign-copy";
import { ApiError, api } from "@/lib/api";
import { href, t } from "@/lib/i18n";
import { useLocale } from "./locale-provider";

export function CampaignSubscription({ token, unsubscribe }: { token: string; unsubscribe: boolean }) {
  const { locale } = useLocale();
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState<string | null>(token.length >= 20 ? null : t(copy.badLink, locale));

  async function act() {
    setState("busy");
    setError(null);
    try {
      await api(`/api/learn/campaign/${CAMPAIGN_SLUG}/subscribe/${unsubscribe ? "unsubscribe" : "confirm"}`, { method: "POST", json: { token } });
      setState("done");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : String(err));
      setState("idle");
    }
  }

  return (
    <div className="container-page max-w-xl py-20">
      <p className="text-sm uppercase tracking-[0.2em] text-accent">{t(copy.eyebrow, locale)}</p>
      <h1 className="display mt-3 text-3xl text-ink">{t(unsubscribe ? copy.unsubscribeTitle : copy.confirmTitle, locale)}</h1>
      {state === "done" ? (
        <p role="status" className="mt-6 text-lg text-ink">{t(unsubscribe ? copy.unsubscribed : copy.confirmed, locale)}</p>
      ) : (
        <>
          {error && <p role="alert" className="mt-6 text-red-700">{error}</p>}
          {token.length >= 20 && (
            <button onClick={act} disabled={state === "busy"} className="mt-6 rounded-full bg-ink px-5 py-2.5 text-paper disabled:opacity-60">
              {t(unsubscribe ? copy.unsubscribeButton : copy.confirmButton, locale)}
            </button>
          )}
        </>
      )}
      <Link href={href(locale, "/learn-and-win")} className="mt-10 block text-accent hover:underline">← {t(copy.backToCampaign, locale)}</Link>
    </div>
  );
}
