import { locale as rootLocale } from "next/root-params";
import { blogPosts } from "@/data/blog";
import { brandPillars, featuredStory } from "@/data/brand";
import { destinationGuides } from "@/data/destination-guides";
import { destinations } from "@/data/destinations";
import { experiences } from "@/data/experiences";
import { faqGroups } from "@/data/faqs";
import { festivals } from "@/data/festivals";
import { galleryImages } from "@/data/gallery";
import { guestHouse } from "@/data/guest-house";
import { images } from "@/data/images";
import { legalDocuments } from "@/data/legal";
import { partners } from "@/data/partners";
import { seasonGuides } from "@/data/seasons";
import { testimonials } from "@/data/testimonials";
import { tours } from "@/data/tours";
import { travelInfoSections } from "@/data/travel-info";
import { translateContent } from "@/data/translations";
import { tourPriceOverrides } from "./price-overrides";
import { DEFAULT_LOCALE, isEnabledLocale } from "@/lib/i18n";
import type { Locale } from "@/types/common";

const source = {
  blogPosts, brandPillars, featuredStory, destinationGuides, destinations, experiences, faqGroups, festivals,
  galleryImages, guestHouse, images, legalDocuments, partners, seasonGuides, testimonials, tours, travelInfoSections,
};

export type SiteData = typeof source;

const byLocale = new Map<Locale, SiteData>();

/**
 * The language of the page being rendered. Outside `[locale]` (sitemap, `catalog.json`, the
 * admin) there is no locale param, and route handlers can't read root params at all: those get
 * English, which is what they need.
 */
export async function pageLocale(): Promise<Locale> {
  try {
    const value = await rootLocale();
    return value && isEnabledLocale(value) ? value : DEFAULT_LOCALE;
  } catch {
    return DEFAULT_LOCALE;
  }
}

/** All site content in the language of the current page (translated once per language). */
export async function siteData(locale?: Locale): Promise<SiteData> {
  const lang = locale ?? (await pageLocale());
  let data = byLocale.get(lang);
  if (!data) {
    data = translateContent(source, lang);
    byLocale.set(lang, data);
  }
  // Tour prices set by staff in the Business Hub replace the built-in "from" prices.
  const prices = await tourPriceOverrides();
  if (Object.keys(prices).length === 0) return data;
  return {
    ...data,
    tours: data.tours.map((tour) =>
      prices[tour.slug] ? { ...tour, priceFrom: { currency: "USD" as const, amount: prices[tour.slug] } } : tour,
    ),
  };
}
