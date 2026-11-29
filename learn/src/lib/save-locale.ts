import type { Locale } from "@/content/types";
import { LOCALE_COOKIE } from "./i18n";

/** Remember the visitor's language for a year (read by src/proxy.ts on locale-less URLs). */
export function saveLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
}
