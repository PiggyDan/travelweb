import type { Language, Locale } from "@/types/common";

/**
 * Locale configuration.
 *
 * URLs are always locale-prefixed (`/en/tours`). The architecture supports all
 * `LOCALES`; a locale goes live by flipping `enabled` in `LANGUAGES` once its
 * translations exist. Unknown or not-yet-enabled locales are redirected to the
 * default locale by `src/proxy.ts`.
 */

export const LANGUAGES: readonly Language[] = [
  { code: "en", label: "English", nativeLabel: "English", enabled: true },
  { code: "mn", label: "Mongolian", nativeLabel: "Монгол", enabled: true },
  { code: "ko", label: "Korean", nativeLabel: "한국어", enabled: true },
  { code: "ja", label: "Japanese", nativeLabel: "日本語", enabled: true },
  { code: "zh", label: "Chinese", nativeLabel: "中文", enabled: true },
  { code: "ru", label: "Russian", nativeLabel: "Русский", enabled: true },
];

export const LOCALES: readonly Locale[] = LANGUAGES.map((language) => language.code);

export const ENABLED_LOCALES: readonly Locale[] = LANGUAGES.filter((l) => l.enabled).map(
  (l) => l.code,
);

export const DEFAULT_LOCALE: Locale = "en";

/** Open Graph locale codes. */
export const OG_LOCALES: Record<Locale, string> = {
  en: "en_US",
  mn: "mn_MN",
  ko: "ko_KR",
  ja: "ja_JP",
  zh: "zh_CN",
  ru: "ru_RU",
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function isEnabledLocale(value: string): value is Locale {
  return (ENABLED_LOCALES as readonly string[]).includes(value);
}

/** Prefix an unlocalized path ("/tours") with a locale ("/en/tours"). */
export function localizePath(locale: Locale, path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const normalized = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${normalized}`;
}

/** BCP 47 tags used for Intl number and date formatting. */
export const INTL_LOCALES: Record<Locale, string> = {
  en: "en-GB",
  mn: "mn-MN",
  ko: "ko-KR",
  ja: "ja-JP",
  zh: "zh-CN",
  ru: "ru-RU",
};

/** Cookie remembering a visitor's explicit language choice (read by `src/proxy.ts`). */
export const LOCALE_COOKIE = "NEXT_LOCALE";

/** Swap the locale segment of a localized pathname ("/ja/tours/x" → "/ko/tours/x"). */
export function switchLocalePath(pathname: string, locale: Locale): string {
  const [, first = "", ...rest] = pathname.split("/");
  const tail = isLocale(first) ? rest : [first, ...rest].filter(Boolean);
  return `/${locale}${tail.length ? `/${tail.join("/")}` : ""}`;
}

/** Pick the best supported locale from an Accept-Language header. */
export function negotiateLocale(header: string | null): Locale {
  if (!header) return DEFAULT_LOCALE;
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag = "", q] = part.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const { tag } of ranked) {
    const base = tag.split("-")[0] ?? "";
    if (isEnabledLocale(base)) return base;
  }
  return DEFAULT_LOCALE;
}
