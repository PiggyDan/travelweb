"use client";

import { usePathname, useRouter } from "next/navigation";
import type { Locale } from "@/content/types";
import { api } from "@/lib/api";
import { saveLocale } from "@/lib/save-locale";
import { getSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import { useLocale } from "./locale-provider";

const OPTIONS: { code: Locale; label: string; full: string }[] = [
  { code: "en", label: "EN", full: "English" },
  { code: "mn", label: "МН", full: "Монгол" },
];

/** Switches the URL's locale and remembers the choice (cookie, and the student profile when signed in). */
export function LanguageSwitcher() {
  const { locale, d } = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  function choose(next: Locale) {
    if (next === locale) return;
    saveLocale(next);
    if (getSession().status === "in") void api("/api/learn/me", { method: "PATCH", json: { locale: next } }).catch(() => undefined);
    const rest = pathname.replace(/^\/(en|mn)(?=\/|$)/, "");
    router.push(`/${next}${rest}${window.location.search}`);
  }

  return (
    <div role="group" aria-label={d.nav.switchLanguage} className="flex rounded-full border border-line-2 p-0.5">
      {OPTIONS.map((option) => (
        <button
          key={option.code}
          type="button"
          lang={option.code}
          aria-pressed={option.code === locale}
          aria-label={option.full}
          onClick={() => choose(option.code)}
          className={cn(
            "rounded-full px-2.5 py-1 text-[0.72rem] font-bold tracking-wide transition-colors",
            option.code === locale ? "bg-ink text-paper" : "text-ink-2 hover:text-ink",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
