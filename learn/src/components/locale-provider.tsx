"use client";

import { createContext, useContext } from "react";
import type { Locale } from "@/content/types";
import type { Dictionary } from "@/lib/dictionary";

const LocaleContext = createContext<{ locale: Locale; d: Dictionary } | null>(null);

export function LocaleProvider({ locale, dictionary, children }: { locale: Locale; dictionary: Dictionary; children: React.ReactNode }) {
  return <LocaleContext.Provider value={{ locale, d: dictionary }}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const value = useContext(LocaleContext);
  if (!value) throw new Error("useLocale must be used inside LocaleProvider");
  return value;
}
