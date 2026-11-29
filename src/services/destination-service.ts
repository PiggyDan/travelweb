import { destinationCoordinates } from "@/data/destination-coordinates";
import { siteData } from "./localized-data";
import type { Destination, DestinationGuide, DestinationSummary } from "@/types/destination";

/**
 * Destination service — the only module that touches destination data.
 * Swap the bodies for FastAPI calls (`GET /destinations`) in Phase 2.
 */

function toSummary(destination: Destination): DestinationSummary {
  return {
    id: destination.id,
    slug: destination.slug,
    name: destination.name,
    region: destination.region,
    tagline: destination.tagline,
    summary: destination.summary,
    image: destination.image,
    bestSeasons: destination.bestSeasons,
  };
}

export async function getDestinations(): Promise<DestinationSummary[]> {
  const { destinations } = await siteData();
  return destinations.map(toSummary);
}

export async function getFeaturedDestinations(): Promise<DestinationSummary[]> {
  const { destinations } = await siteData();
  return destinations.filter((d) => d.featured).map(toSummary);
}

export async function getDestinationBySlug(slug: string): Promise<Destination | null> {
  const { destinations } = await siteData();
  return destinations.find((d) => d.slug === slug) ?? null;
}

export async function getDestinationSlugs(): Promise<string[]> {
  const { destinations } = await siteData();
  return destinations.map((d) => d.slug);
}

export async function getDestinationGuide(slug: string): Promise<DestinationGuide | null> {
  const { destinationGuides } = await siteData();
  return destinationGuides.find((guide) => guide.slug === slug) ?? null;
}

/** Map pin for a destination (a representative site within the region). */
export async function getDestinationPin(slug: string): Promise<{ lat: number; lon: number; site: string } | null> {
  return destinationCoordinates[slug] ?? null;
}

export async function getDestinationPins(): Promise<{ slug: string; lat: number; lon: number }[]> {
  return Object.entries(destinationCoordinates).map(([slug, pin]) => ({ slug, lat: pin.lat, lon: pin.lon }));
}
