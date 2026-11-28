"use client";

import { Check, Globe } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { CurrencyNote } from "@/components/shared/price";
import { CURRENCY_NAMES, DISPLAY_CURRENCIES } from "@/lib/currency";
import { LANGUAGES, LOCALE_COOKIE, switchLocalePath } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/common";

function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
}

/** Language and currency lists. Used inside the header popover and the mobile menu. */
export function PreferencesPanel({ tone = "light", onChoose }: { tone?: "light" | "dark"; onChoose?: () => void }) {
  const { locale, currency, setCurrency, t } = usePreferences();
  const pathname = usePathname() ?? `/${locale}`;
  const router = useRouter();
  const dark = tone === "dark";
  const item = cn(
    "flex min-h-11 w-full items-center justify-between gap-3 rounded-xl px-3 text-left text-sm transition-colors",
    dark ? "hover:bg-white/10" : "hover:bg-sand-100",
  );

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <div>
        <p className={cn("eyebrow mb-2 px-3", dark ? "text-copper-300" : "text-copper-600")}>{t.prefs.language}</p>
        <ul>
          {LANGUAGES.map((language) => {
            const active = language.code === locale;
            return (
              <li key={language.code}>
                <a
                  href={switchLocalePath(pathname, language.code)}
                  hrefLang={language.code}
                  lang={language.code}
                  aria-current={active ? "true" : undefined}
                  onClick={(event) => {
                    rememberLocale(language.code);
                    // Keep filters and prefilled form values when switching language.
                    if (window.location.search) {
                      event.preventDefault();
                      router.push(`${event.currentTarget.pathname}${window.location.search}`);
                    }
                  }}
                  className={item}
                >
                  <span>
                    {language.nativeLabel}
                    {language.nativeLabel !== language.label && (
                      <span className={cn("ml-2 text-xs", dark ? "text-sky-300" : "text-charcoal-500")}>{language.label}</span>
                    )}
                  </span>
                  {active && <Check aria-hidden className={cn("size-4", dark ? "text-copper-300" : "text-copper-600")} />}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <div>
        <p className={cn("eyebrow mb-2 px-3", dark ? "text-copper-300" : "text-copper-600")}>{t.prefs.currency}</p>
        <ul>
          {DISPLAY_CURRENCIES.map((code) => {
            const active = code === currency;
            return (
              <li key={code}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setCurrency(code);
                    onChoose?.();
                  }}
                  className={item}
                >
                  <span>
                    <span className="font-semibold tracking-wide">{code}</span>
                    <span className={cn("ml-2 text-xs", dark ? "text-sky-300" : "text-charcoal-500")}>{CURRENCY_NAMES[code]}</span>
                  </span>
                  {active && <Check aria-hidden className={cn("size-4", dark ? "text-copper-300" : "text-copper-600")} />}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <CurrencyNote className={cn("px-3 leading-relaxed sm:col-span-2", dark ? "text-sky-300" : "text-charcoal-500")} />
    </div>
  );
}

/** Header trigger ("EN · USD") with a popover for language and currency. */
export function PreferencesMenu({ tone, placement = "bottom", className }: { tone: "light" | "dark"; placement?: "bottom" | "top"; className?: string }) {
  const { locale, currency, t } = usePreferences();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        // Starts with the visible text ("EN USD"), so voice-control users can say what they see.
        aria-label={`${locale.toUpperCase()} ${currency} — ${t.prefs.changeLanguage} / ${t.prefs.changeCurrency}`}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-xs font-semibold tracking-[0.14em] uppercase transition-colors",
          tone === "light" ? "hover:bg-white/10" : "hover:bg-sky-950/5",
        )}
      >
        <Globe aria-hidden className="size-4" strokeWidth={1.5} />
        <span>{locale}</span>
        <span aria-hidden className="opacity-40">
          ·
        </span>
        <span>{currency}</span>
      </button>

      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label={`${t.prefs.language} · ${t.prefs.currency}`}
          className={cn(
            "absolute right-0 z-50 w-[min(92vw,30rem)] rounded-3xl border border-sand-200 bg-felt-50 p-4 text-charcoal-900 shadow-2xl shadow-sky-950/20",
            placement === "bottom" ? "top-full mt-2" : "bottom-full mb-2",
          )}
        >
          <PreferencesPanel onChoose={() => setOpen(false)} />
        </div>
      )}
    </div>
  );
}
