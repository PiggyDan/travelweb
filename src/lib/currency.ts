import type { Locale } from "@/types/common";

/**
 * Display currencies.
 *
 * Every price on the site is authored, quoted and charged in US dollars. Other
 * currencies are shown only as an approximate conversion, and only when real
 * reference rates were fetched (see `src/app/api/fx/route.ts`). There is no
 * built-in fallback table: without rates, prices stay in USD.
 */
export const DISPLAY_CURRENCIES = ["USD", "EUR", "GBP", "JPY", "KRW", "CNY", "MNT"] as const;

export type DisplayCurrency = (typeof DISPLAY_CURRENCIES)[number];

export const BASE_CURRENCY: DisplayCurrency = "USD";

export const CURRENCY_NAMES: Record<DisplayCurrency, string> = {
  USD: "US dollar",
  EUR: "Euro",
  GBP: "British pound",
  JPY: "Japanese yen",
  KRW: "South Korean won",
  CNY: "Chinese yuan",
  MNT: "Mongolian tögrög",
};

/** A sensible first guess per language. The visitor's own choice always wins. */
export const DEFAULT_CURRENCY_BY_LOCALE: Record<Locale, DisplayCurrency> = {
  en: "USD",
  mn: "MNT",
  ja: "JPY",
  ko: "KRW",
  zh: "CNY",
  ru: "USD",
};

export const CURRENCY_STORAGE_KEY = "dt_currency";

export function isDisplayCurrency(value: unknown): value is DisplayCurrency {
  return typeof value === "string" && (DISPLAY_CURRENCIES as readonly string[]).includes(value);
}

/** Reference rates, as served by `/api/fx`. */
export interface FxRates {
  base: "USD";
  rates: Partial<Record<DisplayCurrency, number>>;
  /** ISO timestamp of the provider's last update. */
  updatedAt: string;
  source: string;
  sourceUrl: string;
}

/**
 * Round a converted amount so it never reads as more precise than it is:
 * conversions are indicative, so 296,412 ¥ becomes 296,000 ¥.
 */
export function roundIndicative(amount: number): number {
  if (amount < 100) return Math.round(amount);
  const magnitude = 10 ** Math.max(0, Math.floor(Math.log10(amount)) - 2);
  return Math.round(amount / magnitude) * magnitude;
}

export function formatMoney(amount: number, currency: string, intlLocale: string): string {
  return new Intl.NumberFormat(intlLocale, {
    style: "currency",
    currency,
    // USD is what is charged: show its cents when a price has them ($1,930.30); other currencies are indicative.
    ...(currency === "USD" && amount % 1 !== 0 ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : { maximumFractionDigits: 0 }),
    currencyDisplay: currency === "USD" && !intlLocale.startsWith("en") ? "code" : "symbol",
  }).format(amount);
}
