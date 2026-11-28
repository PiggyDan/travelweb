import "server-only";
import { locale as rootLocale } from "next/root-params";
import { DEFAULT_LOCALE, isEnabledLocale } from "@/lib/i18n";
import type { Locale } from "@/types/common";
import { dictionaries } from "./dictionaries";
import type { Dictionary } from "./dictionaries/en";

/**
 * Server-side translations. Pages pass their validated locale; deeply nested
 * Server Components can omit it and the `[locale]` root param is read instead.
 */
export async function getDictionary(locale?: Locale): Promise<Dictionary> {
  return dictionaries[locale ?? (await currentLocale())];
}

export async function currentLocale(): Promise<Locale> {
  const value = await rootLocale();
  return value && isEnabledLocale(value) ? value : DEFAULT_LOCALE;
}
