import type { ImageAsset, Season } from "./common";

export interface Destination {
  id: string;
  slug: string;
  name: string;
  /** Administrative or geographic region, e.g. "South Gobi Province". */
  region: string;
  tagline: string;
  /** Short description for cards and meta descriptions. */
  summary: string;
  /** Long-form description paragraphs for the detail page. */
  description: string[];
  image: ImageAsset;
  gallery: ImageAsset[];
  highlights: string[];
  bestSeasons: Season[];
  /** Human-readable best months, e.g. "June – September". */
  bestMonths: string;
  idealDuration: string;
  featured: boolean;
}

export type DestinationSummary = Pick<
  Destination,
  "id" | "slug" | "name" | "region" | "tagline" | "summary" | "image" | "bestSeasons"
>;

/**
 * Practical travel facts for a destination page. Kept separate from the
 * editorial `Destination` so the two can come from different backend tables.
 */
export interface DestinationGuide {
  slug: string;
  /** Approximate road distance from Ulaanbaatar to a named reference point. */
  distance: { km: number; to: string };
  gettingThere: string[];
  practical: { label: string; value: string }[];
  /** Experience slugs (see data/experiences.ts) available in this region. */
  experienceSlugs: string[];
  /** Accent colour for this destination's page (eyebrows, map pin, numbers). */
  accent: string;
}
