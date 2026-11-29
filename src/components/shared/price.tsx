"use client";

import { usePreferences, useTx } from "@/components/providers/preferences-provider";
import { format } from "@/i18n/format";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface PriceProps {
  /** Amount in US dollars — the currency every price is set and charged in. */
  usd: number;
  className?: string;
  /** Show the USD figure underneath a converted price. */
  showBase?: boolean;
}

/**
 * A price in the visitor's display currency. Converted figures are rounded,
 * prefixed "≈" and carry the USD amount and the rate's source in a tooltip.
 */
export function Price({ usd, className, showBase = false }: PriceProps) {
  const { price, t, rates, intlLocale } = usePreferences();
  const { primary, usd: usdLabel, converted } = price(usd);

  if (!converted) return <span className={className}>{primary}</span>;

  const note =
    rates.status === "ready"
      ? format(t.prefs.currencyNote, {
          source: rates.data.source,
          date: formatDate(rates.data.updatedAt.slice(0, 10), { day: "numeric", month: "short", year: "numeric" }, intlLocale),
        })
      : "";

  return (
    <span className={cn("inline-flex flex-col", className)} title={note}>
      <span>
        <span aria-hidden>≈ </span>
        <span className="sr-only">{t.prefs.approx} </span>
        {primary}
      </span>
      {showBase && <span className="font-sans text-xs font-normal tracking-normal opacity-70">{usdLabel}</span>}
    </span>
  );
}

/** The fine print under converted prices: source, date and "charged in USD". */
export function CurrencyNote({ className }: { className?: string }) {
  const tx = useTx();
  const { currency, rates, t, intlLocale } = usePreferences();
  if (currency === "USD") return null;
  if (rates.status === "unavailable") return <p className={cn("text-xs", className)}>{t.prefs.currencyUnavailable}</p>;
  if (rates.status !== "ready") return null;
  return (
    <p className={cn("text-xs", className)}>
      {format(t.prefs.currencyNote, {
        source: rates.data.source,
        date: formatDate(rates.data.updatedAt.slice(0, 10), { day: "numeric", month: "short", year: "numeric" }, intlLocale),
      })}{" "}
      <a href={rates.data.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
        {tx("Rates by Exchange Rate API")}
      </a>
    </p>
  );
}
