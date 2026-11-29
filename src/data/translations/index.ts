import type { Locale } from "@/types/common";
import ja from "./ja.json";
import ko from "./ko.json";
import mn from "./mn.json";
import ru from "./ru.json";
import zh from "./zh.json";

/**
 * Translations of the site's editorial content (tours, destinations, journal, …).
 *
 * Each catalog maps an English source string, exactly as written in `src/data`, to its
 * translation. Content is translated by swapping strings, so the data files stay the single
 * source of truth: a string that is edited in English simply shows in English until its
 * translation is updated (nothing breaks, it just falls back).
 *
 * Fields that are identifiers, not prose (ids, slugs, dates, enum values, people's names,
 * photo credits), are never translated.
 */
const catalogs: Partial<Record<Locale, Record<string, string>>> = { mn, ja, ko, zh, ru };

const NOT_PROSE = new Set([
  "id", "slug", "src", "href", "category", "season", "seasons", "type", "kind", "status", "startDate", "endDate",
  "publishedAt", "updatedAt", "travelMonth", "currency", "activityLevel", "meals", "tourSlug", "tourSlugs",
  "destinationSlugs", "relatedTourSlug", "authorName", "credit", "bestSeasons", "icon", "key", "url", "email",
  "phone", "coordinates", "lat", "lng", "experienceSlugs", "accent",
]);

function translate(value: unknown, catalog: Record<string, string>, seen: WeakMap<object, unknown>): unknown {
  if (typeof value === "string") return catalog[value] ?? value;
  if (!value || typeof value !== "object") return value;
  const cached = seen.get(value);
  if (cached) return cached;
  if (Array.isArray(value)) {
    const out: unknown[] = [];
    seen.set(value, out);
    for (const item of value) out.push(translate(item, catalog, seen));
    return out;
  }
  const out: Record<string, unknown> = {};
  seen.set(value, out);
  for (const [key, item] of Object.entries(value)) out[key] = NOT_PROSE.has(key) ? item : translate(item, catalog, seen);
  return out;
}

/** `value` with its prose in `locale`; English (and unknown strings) are returned as they are. */
export function translateContent<T>(value: T, locale: Locale): T {
  const catalog = catalogs[locale];
  if (!catalog || locale === "en") return value;
  return translate(value, catalog, new WeakMap()) as T;
}
