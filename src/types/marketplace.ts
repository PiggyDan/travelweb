import type { ImageAsset, Money } from "./common";
import type { PartnerCategory } from "./inquiry";

/**
 * Marketplace domain model.
 *
 * Today the platform has one partner — Steppeum Tour itself — and every
 * listing is delivered in-house. These shapes are the contract for opening it
 * to local businesses: a partner applies (`PartnerApplication`, live in the
 * backend), staff verify and approve it, and only then is a `Partner` profile
 * with `Listing`s published. Pricing, availability and commission fields are
 * defined here so the admin and API can be built against them; none of them
 * is shown to travellers until real data exists.
 */

export type ListingKind = "tour" | "stay" | "transfer" | "experience" | "guide" | "dining";

export interface Partner {
  slug: string;
  name: string;
  categories: PartnerCategory[];
  /** Where the partner is based / operates. */
  baseLocation: string;
  regions: string[];
  languages: string[];
  /** ISO year the business started, when known and verified. */
  foundedYear?: number;
  summary: string;
  story: string[];
  image: ImageAsset;
  /** What staff have verified (licence, insurance, …). Only verified facts are listed. */
  verified: string[];
  contact: { email: string; phone?: string };
  /** Slugs of tours this partner operates. */
  tourSlugs: string[];
  /** Placeholder copy that must be confirmed before launch. */
  isPlaceholder?: boolean;
}

/** A bookable service published by a partner. Not yet exposed to travellers. */
export interface Listing {
  id: string;
  partnerSlug: string;
  kind: ListingKind;
  title: string;
  priceFrom?: Money;
  /** How availability is managed: fixed departures, a calendar, or request-only. */
  availability: "departures" | "calendar" | "on-request";
  /** Platform commission as a fraction of the booking value, agreed per partner. */
  commissionRate?: number;
  status: "draft" | "in-review" | "published" | "paused";
}
