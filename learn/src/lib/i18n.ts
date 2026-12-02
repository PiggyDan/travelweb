import type { Bi, Locale } from "@/content/types";

export const LOCALES: readonly Locale[] = ["en", "mn"];
export const DEFAULT_LOCALE: Locale = "en";
/** Set by the language switcher; read by `src/proxy.ts`. Saved to the student profile once accounts launch. */
export const LOCALE_COOKIE = "sl_locale";

export function isLocale(value: string | undefined): value is Locale {
  return value === "en" || value === "mn";
}

export function negotiateLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return DEFAULT_LOCALE;
  for (const part of acceptLanguage.split(",")) {
    const tag = part.split(";")[0]?.trim().toLowerCase() ?? "";
    if (tag.startsWith("mn")) return "mn";
    if (tag.startsWith("en")) return "en";
  }
  return DEFAULT_LOCALE;
}

/** Pick the string for a locale. */
export function t(value: Bi, locale: Locale): string {
  return value[locale] || value.en;
}

export function href(locale: Locale, path = "/"): string {
  return `/${locale}${path === "/" ? "" : path}`;
}

/** Courses are sold in US dollars only (bank transfer to the USD account), in every language. */
/**
 * A price for display. On the Mongolian site it's the course's fixed tögrög price (set by the owner,
 * the same amount the backend charges in MNT, no exchange rate), with US dollars where none is set.
 */
export function formatPrice(price: { usd: number; mnt?: number }, locale?: Locale) {
  const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(price.usd);
  const primary = locale === "mn" && price.mnt ? `${new Intl.NumberFormat("en-US").format(price.mnt)}₮` : usd;
  return { primary, usd };
}
