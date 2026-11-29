import type { Locale } from "@/types/common";
import ja from "./ja.json";
import ko from "./ko.json";
import mn from "./mn.json";
import ru from "./ru.json";
import zh from "./zh.json";

/**
 * Interface text written inline in pages and components, translated by its English wording:
 * `tx("Plan my journey")`. Text with no entry stays English, so nothing breaks when copy
 * changes. Structured strings (menus, forms shared across pages) belong in the dictionaries;
 * this catalog is for one-off page copy.
 */
const catalogs: Partial<Record<Locale, Record<string, string>>> = { mn, ja, ko, zh, ru };

export type Tx = (english: string) => string;

const english: Tx = (text) => text;

export function uiCatalog(locale: Locale): Record<string, string> {
  return catalogs[locale] ?? {};
}

export function makeTx(catalog: Record<string, string>): Tx {
  return Object.keys(catalog).length ? (text) => catalog[text] ?? text : english;
}
