import type { FaqItem, ImageAsset, Money, Season } from "./common";

export type TourType = "private" | "group" | "custom";

export type ActivityLevel = "easy" | "moderate" | "active" | "challenging";

export type Meal = "breakfast" | "lunch" | "dinner";

export type AccommodationKind = "guest-house" | "hotel" | "ger-camp" | "nomad-family" | "tent";

export type DepartureStatus = "available" | "limited" | "full" | "on-request";

/** Tours are grouped into duration buckets for filtering. */
export type DurationBucket = "short" | "medium" | "long";

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  /** Where the night is spent, e.g. "Ger camp near Khongoryn Els". */
  overnight: string;
  meals: Meal[];
  /** Approximate driving or riding distance, if meaningful. */
  distanceKm?: number;
}

export interface Accommodation {
  kind: AccommodationKind;
  name: string;
  nights: number;
  description: string;
}

/** A scheduled departure of a tour. Maps to the future `tour_dates` table. */
export interface TourDate {
  id: string;
  /** ISO date, YYYY-MM-DD. */
  startDate: string;
  /** ISO date, YYYY-MM-DD. */
  endDate: string;
  price: Money;
  status: DepartureStatus;
  seatsLeft?: number;
}

export interface GroupSize {
  min: number;
  max: number;
}

export interface Tour {
  id: string;
  slug: string;
  title: string;
  /** One-line hook shown in the hero. */
  tagline: string;
  /** Short description for cards and meta descriptions. */
  summary: string;
  /** Long-form overview paragraphs. */
  overview: string[];
  type: TourType;
  /** Human-readable region label, e.g. "Gobi Desert & Central Mongolia". */
  regionLabel: string;
  destinationSlugs: string[];
  durationDays: number;
  /** null = price on request (no selling price set yet). */
  priceFrom: Money | null;
  activityLevel: ActivityLevel;
  seasons: Season[];
  groupSize: GroupSize;
  heroImage: ImageAsset;
  gallery: ImageAsset[];
  highlights: string[];
  itinerary: ItineraryDay[];
  accommodations: Accommodation[];
  included: string[];
  excluded: string[];
  departures: TourDate[];
  faqs: FaqItem[];
  featured: boolean;
  /** Catalogue tours (Business Hub) only. */
  transport?: string[];
  priceTiers?: { paxMin: number; paxMax: number; price: number | null }[];
  /** Hub-managed tours only: the confirmed operator, or null while unconfirmed. Built-in tours leave it out. */
  operator?: string | null;
  /** Local preview only: an unpublished draft. Never true on the live site. */
  draft?: boolean;
}

/** The lightweight shape returned by list endpoints and used by cards. */
export type TourSummary = Pick<
  Tour,
  | "id"
  | "slug"
  | "title"
  | "summary"
  | "type"
  | "regionLabel"
  | "destinationSlugs"
  | "durationDays"
  | "priceFrom"
  | "activityLevel"
  | "seasons"
  | "heroImage"
  | "groupSize"
>;

export interface TourFilters {
  destination?: string;
  duration?: DurationBucket;
  type?: TourType;
  season?: Season;
  /** Experience slug; matches the tours that experience lists. */
  experience?: string;
  /** Party size; hides tours whose group size can't take it. */
  travellers?: number;
  /** Free-text search across title, region and summary. */
  query?: string;
}
