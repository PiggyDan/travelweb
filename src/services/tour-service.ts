import { DURATION_LABELS, SEASON_LABELS, TOUR_TYPE_LABELS } from "@/lib/labels";
import { pageLocale, siteData } from "./localized-data";
import { catalogTour, catalogTourSummaries } from "./catalog-tours";
import { matchesTourFilters } from "@/lib/tour-filters";
import type { SelectOption, Season } from "@/types/common";
import type { DurationBucket, Tour, TourFilters, TourSummary, TourType } from "@/types/tour";
import { getDestinations } from "./destination-service";

/**
 * Tour service — the only module that touches tour data.
 *
 * Today it reads local mock data. In Phase 2 each function becomes a call to
 * the FastAPI backend (e.g. `GET /tours?type=group&season=summer`) and keeps
 * the same signature, so pages and components do not change.
 */

function toSummary(tour: Tour): TourSummary {
  return {
    id: tour.id,
    slug: tour.slug,
    title: tour.title,
    summary: tour.summary,
    type: tour.type,
    regionLabel: tour.regionLabel,
    destinationSlugs: tour.destinationSlugs,
    durationDays: tour.durationDays,
    priceFrom: tour.priceFrom,
    activityLevel: tour.activityLevel,
    seasons: tour.seasons,
    heroImage: tour.heroImage,
    groupSize: tour.groupSize,
  };
}

/** Built-in tours plus tours published from the Business Hub catalogue (built-in wins on a slug clash). */
async function allSummaries(): Promise<TourSummary[]> {
  const { tours } = await siteData();
  const builtIn = tours.map(toSummary);
  const taken = new Set(builtIn.map((tour) => tour.slug));
  const managed = (await catalogTourSummaries(await pageLocale())).filter((tour) => !taken.has(tour.slug));
  return [...builtIn, ...managed];
}

export async function getTours(filters: TourFilters = {}): Promise<TourSummary[]> {
  const { experiences } = await siteData();
  const experienceTours = filters.experience
    ? (experiences.find((experience) => experience.slug === filters.experience)?.tourSlugs ?? [])
    : undefined;
  return (await allSummaries()).filter((tour) => matchesTourFilters(tour, filters, experienceTours));
}

export async function getFeaturedTours(limit = 6): Promise<TourSummary[]> {
  const { tours } = await siteData();
  return tours
    .filter((tour) => tour.featured)
    .slice(0, limit)
    .map(toSummary);
}

export async function getTourBySlug(slug: string): Promise<Tour | null> {
  const { tours } = await siteData();
  return tours.find((tour) => tour.slug === slug) ?? (await catalogTour(slug, await pageLocale()));
}

/** Built-in tours only: prerendered at build. Hub-managed tours render on first visit, then stay cached. */
export async function getBuiltInTourSlugs(): Promise<string[]> {
  const { tours } = await siteData();
  return tours.map((tour) => tour.slug);
}

export async function getTourSlugs(): Promise<string[]> {
  return (await allSummaries()).map((tour) => tour.slug);
}

export async function getToursByDestination(destinationSlug: string): Promise<TourSummary[]> {
  return getTours({ destination: destinationSlug });
}

/** Tours sharing a destination with `tour`, falling back to other tours. */
export async function getRelatedTours(tour: Tour, limit = 3): Promise<TourSummary[]> {
  const others = (await allSummaries()).filter((candidate) => candidate.slug !== tour.slug);
  const overlapping = others.filter((candidate) =>
    candidate.destinationSlugs.some((slug) => tour.destinationSlugs.includes(slug)),
  );
  const rest = others.filter((candidate) => !overlapping.includes(candidate));
  return [...overlapping, ...rest].slice(0, limit);
}

export interface TourFilterOptions {
  experiences: SelectOption[];
  destinations: SelectOption[];
  durations: SelectOption<DurationBucket>[];
  types: SelectOption<TourType>[];
  seasons: SelectOption<Season>[];
}

export async function getTourFilterOptions(): Promise<TourFilterOptions> {
  const { experiences } = await siteData();
  const destinations = await getDestinations();
  return {
    experiences: experiences.map((e) => ({ value: e.slug, label: e.title })),
    destinations: destinations.map((d) => ({ value: d.slug, label: d.name })),
    durations: (Object.keys(DURATION_LABELS) as DurationBucket[]).map((value) => ({
      value,
      label: DURATION_LABELS[value],
    })),
    types: (Object.keys(TOUR_TYPE_LABELS) as TourType[]).map((value) => ({
      value,
      label: TOUR_TYPE_LABELS[value],
    })),
    seasons: (Object.keys(SEASON_LABELS) as Season[]).map((value) => ({
      value,
      label: SEASON_LABELS[value],
    })),
  };
}
