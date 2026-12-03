import type { ImageAsset } from "@/types/common";

/**
 * Self-drive rental, run with JK Mechanic Shop (Garage 84, Gachuurt, Ulaanbaatar), the family garage
 * that services every vehicle.
 *
 * EMPTY ON PURPOSE. Fill RENTAL_VEHICLES and RENTAL_TERMS only with JK Mechanic's real details:
 * real vehicles, real photos of them (put them in /public/images/rental/), real prices and rules.
 * Never stock photos or invented numbers. Until both are filled, the rental section, the vehicle pages
 * and their sitemap entries don't exist on the live site.
 *
 * Text here is in English; the page translates it through the tx() catalogs (src/i18n/ui/*.json), so
 * add a translation there for every new sentence.
 */

export type VehicleKind = "suv" | "pickup" | "van" | "car" | "motorbike";

export interface RentalVehicle {
  slug: string;
  /** Make and model, e.g. "Toyota Land Cruiser 80". */
  name: string;
  year?: number;
  kind: VehicleKind;
  seats: number;
  fourByFour: boolean;
  fuel: "petrol" | "diesel" | "hybrid" | "electric";
  transmission: "manual" | "automatic";
  /** Price per day in whole US dollars. */
  pricePerDayUsd: number;
  /** Lower price per day for longer rentals, if any: { fromDays: 7, pricePerDayUsd: 70 }. */
  longRental?: { fromDays: number; pricePerDayUsd: number };
  /** Refundable deposit in US dollars. */
  depositUsd?: number;
  /** Real photos of this vehicle. The first is the cover. */
  photos: ImageAsset[];
  /** Short points: "Roof rack", "Two spare tyres", "Fridge"… */
  features: string[];
}

export interface RentalOption {
  slug: string;
  label: string;
  /** Price in US dollars; leave out when it's free or quoted on request. */
  priceUsd?: number;
  /** Per day (extras) or once (delivery). */
  per?: "day" | "rental";
}

export interface RentalTerms {
  minAge: number;
  /** Which licences are accepted, e.g. "A national licence plus an International Driving Permit". */
  licence: string;
  /** Where the vehicles may go. */
  area: string;
  /** Daily kilometre limit, or "Unlimited". */
  mileage: string;
  /** What the insurance covers and what the driver pays after damage. */
  insurance: string;
  /** What happens after a breakdown, also far from the city. */
  breakdown: string;
  /** Where the vehicle can be collected and returned. The first is the default. */
  pickup: RentalOption[];
  /** Optional extras: tent, cooker, GPS, child seat, a driver… */
  extras: RentalOption[];
  /** Anything else to know (fuel policy, cleaning, cross-border…). */
  notes: string[];
}

export const RENTAL_VEHICLES: RentalVehicle[] = [];

export const RENTAL_TERMS: RentalTerms | null = null;

/** Sample data for a local preview of the layout (RENTAL_PREVIEW=1). Never shown on the live site. */
const PREVIEW_VEHICLES: RentalVehicle[] = [
  {
    slug: "sample-4x4",
    name: "Sample 4x4 (preview only)",
    year: 2020,
    kind: "suv",
    seats: 5,
    fourByFour: true,
    fuel: "diesel",
    transmission: "manual",
    pricePerDayUsd: 1,
    depositUsd: 1,
    photos: [{ src: "/images/central/khustai-clouds.jpg", alt: "Preview image", width: 1920, height: 1080 }],
    features: ["Preview feature"],
  },
];

const PREVIEW_TERMS: RentalTerms = {
  minAge: 1,
  licence: "Preview text",
  area: "Preview text",
  mileage: "Preview text",
  insurance: "Preview text",
  breakdown: "Preview text",
  pickup: [{ slug: "garage", label: "Preview pick-up" }],
  extras: [{ slug: "extra", label: "Preview extra", priceUsd: 1, per: "day" }],
  notes: ["Preview note"],
};

const preview = process.env.RENTAL_PREVIEW === "1" && process.env.VERCEL !== "1";

/** The rental offer, or null while there is no real data (then nothing about rentals is shown). */
export function getRental(): { vehicles: RentalVehicle[]; terms: RentalTerms } | null {
  if (RENTAL_VEHICLES.length > 0 && RENTAL_TERMS) return { vehicles: RENTAL_VEHICLES, terms: RENTAL_TERMS };
  if (preview) return { vehicles: PREVIEW_VEHICLES, terms: PREVIEW_TERMS };
  return null;
}
