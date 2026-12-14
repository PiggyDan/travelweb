export type Bi = { en?: string; mn?: string };
export type BiList = { en?: string[]; mn?: string[] };
export type BadgeTone = "neutral" | "accent" | "good" | "warn" | "serious" | "critical" | "violet" | "cyan";

export interface CatalogRow {
  id: number;
  slug: string;
  title: Bi;
  status: "draft" | "published" | "archived";
  operatorConfirmed: boolean;
  type: "private" | "group";
  durationDays: number;
  priceFromUsd: number | null;
  pricing: string[];
  publishProblems: number;
  departures: number;
}

export interface CatalogSettings {
  paymentFeePercent: number | null;
  taxPercent: number | null;
  minMarginPercent: number | null;
  complete: boolean;
}

export interface ItineraryEntry {
  day: number;
  title: Bi;
  description: Bi;
  overnight: Bi;
  meals?: string[];
}

export interface Tier {
  id?: number;
  paxMin: number;
  paxMax: number;
  monthFrom: number | null;
  monthTo: number | null;
  sellUsd: number | null;
  costUsd?: number | null;
  costSource?: string | null;
  costVerifiedAt?: string | null;
  /** Research draft (financial permission only). Never shown to customers, never the selling price. */
  draft?: {
    priceUsd: number;
    status: string;
    setAt: string | null;
    referenceUsd: number | null;
    referenceUrl: string | null;
    referenceTour: string | null;
    referenceCheckedAt: string | null;
    percentVsReference: number | null;
    profitability: string;
  } | null;
}

export interface Reference {
  id: number;
  competitor: string;
  competitorTour: string;
  url: string;
  paxMin: number;
  paxMax: number;
  priceUsd: number;
  comparable: boolean;
  comparabilityNote: string | null;
  checkedAt: string;
}

/** The pricing analysis (keys as the API sends them). */
export interface Analysis {
  tierId: number;
  pax_min: number;
  pax_max: number;
  reference_usd: number | null;
  referenceUnconfirmedUsd?: number;
  target_3_usd: number | null;
  target_5_usd: number | null;
  cost_usd: number | null;
  min_sustainable_usd: number | null;
  recommended_usd: number | null;
  sell_usd: number | null;
  sell_vs_reference_percent: number | null;
  margin_percent: number | null;
  status: string;
  note: string;
}

export interface Departure {
  id: number;
  startDate: string;
  endDate: string;
  state: "open" | "closed" | "cancelled";
  capacity: number | null;
  priceUsd: number | null;
  note: string | null;
}

export interface CatalogTour {
  id: number;
  slug: string;
  status: "draft" | "published" | "archived";
  operatorConfirmed: boolean;
  operatorName: string | null;
  operatorNote: string | null;
  type: "private" | "group";
  durationDays: number;
  activityLevel: string;
  months: number[];
  groupMin: number;
  groupMax: number;
  destinationSlugs: string[];
  heroImage: string | null;
  gallery: string[];
  featured: boolean;
  title: Bi;
  tagline: Bi;
  summary: Bi;
  region: Bi;
  overview: BiList;
  highlights: BiList;
  included: BiList;
  excluded: BiList;
  transport: BiList;
  itinerary: ItineraryEntry[];
  tiers: Tier[];
  references: Reference[];
  departures: Departure[];
  analysis: Analysis[];
  publishProblems: string[];
}

export const PRICING_LABELS: Record<string, { label: string; tone: BadgeTone }> = {
  no_reference: { label: "No reference", tone: "neutral" },
  reference_unconfirmed: { label: "Reference not checked", tone: "warn" },
  cost_unknown: { label: "Cost unknown", tone: "warn" },
  within_target: { label: "3–5% below", tone: "good" },
  above_target_only: { label: "Below, not 3%", tone: "cyan" },
  cannot_undercut: { label: "Can't undercut", tone: "critical" },
};
