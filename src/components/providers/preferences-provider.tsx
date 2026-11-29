"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { makeTx, type Tx } from "@/i18n/ui";
import {
  BASE_CURRENCY,
  CURRENCY_STORAGE_KEY,
  DEFAULT_CURRENCY_BY_LOCALE,
  formatMoney,
  isDisplayCurrency,
  roundIndicative,
  type DisplayCurrency,
  type FxRates,
} from "@/lib/currency";
import { INTL_LOCALES } from "@/lib/i18n";
import type { Locale } from "@/types/common";

type RatesState = { status: "idle" | "loading" | "unavailable" } | { status: "ready"; data: FxRates };

interface Preferences {
  locale: Locale;
  intlLocale: string;
  t: Dictionary;
  /** Translates inline English copy (see `i18n/ui`). */
  tx: Tx;
  currency: DisplayCurrency;
  setCurrency: (currency: DisplayCurrency) => void;
  rates: RatesState;
  /**
   * Format a USD amount for display. Returns the converted figure (marked
   * approximate) when the visitor picked another currency and real rates are
   * loaded; otherwise the USD price.
   */
  price: (usd: number) => { primary: string; usd: string; converted: boolean };
}

const PreferencesContext = createContext<Preferences | null>(null);

let ratesRequest: Promise<FxRates | null> | null = null;

function loadRates(): Promise<FxRates | null> {
  ratesRequest ??= fetch("/api/fx")
    .then((response) => (response.ok ? (response.json() as Promise<FxRates>) : null))
    .catch(() => null);
  return ratesRequest;
}

/** Language dictionary, display currency and reference rates for client components. */
export function PreferencesProvider({
  locale,
  dictionary,
  ui,
  children,
}: {
  locale: Locale;
  dictionary: Dictionary;
  /** Inline-copy catalog for this locale (see `i18n/ui`). */
  ui: Record<string, string>;
  children: ReactNode;
}) {
  const [currency, setCurrencyState] = useState<DisplayCurrency>(DEFAULT_CURRENCY_BY_LOCALE[locale]);
  const [rates, setRates] = useState<RatesState>({ status: "idle" });

  // The saved choice is only readable after hydration.
  useEffect(() => {
    const saved = window.localStorage.getItem(CURRENCY_STORAGE_KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing from storage once on mount
    if (isDisplayCurrency(saved)) setCurrencyState(saved);
  }, []);

  useEffect(() => {
    if (currency === BASE_CURRENCY || rates.status !== "idle") return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- start of an async load
    setRates({ status: "loading" });
    void loadRates().then((data) => setRates(data ? { status: "ready", data } : { status: "unavailable" }));
  }, [currency, rates.status]);

  const setCurrency = useCallback((next: DisplayCurrency) => {
    setCurrencyState(next);
    window.localStorage.setItem(CURRENCY_STORAGE_KEY, next);
  }, []);

  const value = useMemo<Preferences>(() => {
    const intlLocale = INTL_LOCALES[locale];
    return {
      locale,
      intlLocale,
      t: dictionary,
      tx: makeTx(ui),
      currency,
      setCurrency,
      rates,
      price: (usd: number) => {
        const usdLabel = formatMoney(usd, "USD", intlLocale);
        const rate = rates.status === "ready" ? rates.data.rates[currency] : undefined;
        if (currency === BASE_CURRENCY || !rate) return { primary: usdLabel, usd: usdLabel, converted: false };
        return { primary: formatMoney(roundIndicative(usd * rate), currency, intlLocale), usd: usdLabel, converted: true };
      },
    };
  }, [locale, dictionary, ui, currency, setCurrency, rates]);

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences(): Preferences {
  const value = useContext(PreferencesContext);
  if (!value) throw new Error("usePreferences must be used inside <PreferencesProvider>");
  return value;
}

/** Translator for inline copy in client components: `const tx = useTx(); tx("Send enquiry")`. */
export function useTx(): Tx {
  // Outside the public site (the admin hub reuses the chat thread) there is no provider: English.
  return useContext(PreferencesContext)?.tx ?? englishTx;
}

const englishTx: Tx = (text) => text;

/** Shorthand for the active dictionary. */
export function useT(): Dictionary {
  return usePreferences().t;
}
