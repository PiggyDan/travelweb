/** Journey Builder wire types (camelCase from the FastAPI backend, app/routers/journey.py). */

export type TravelStyle = "self_drive_car" | "self_drive_suv" | "self_drive_4x4" | "private_driver" | "driver_guide" | "custom";
export type VehicleClass = "car" | "suv" | "4x4";
export type Accommodation = "camping" | "standard" | "comfort" | "none";

export interface JourneyPlace {
  slug: string;
  name: string;
  nameMn: string | null;
  kind: string;
  aimag: string | null;
  region: string | null;
  lat: number;
  lon: number;
  summary: string | null;
  description: string | null;
  nightsMin: number | null;
  nightsMax: number | null;
  bestMonths: number[];
  access: string;
  accessNotes: string | null;
  seasonNotes: string | null;
  photoSrc: string | null;
  photoAlt: string | null;
  photoCredit: string | null;
  destinationSlug: string | null;
  isGateway: boolean;
  lesserKnown: boolean;
  verification: "verified" | "unverified";
  bookable: boolean;
}

export interface Stop {
  /** Client-side id so the same place can appear twice (e.g. start and end in Ulaanbaatar). */
  key: string;
  slug: string;
  nights: number;
}

/** A self-drive rental vehicle with its estimated price per day (backend: GET /api/journey/rentals). */
export interface JourneyRental {
  id: number;
  name: string;
  vehicleClass: VehicleClass;
  seats: number;
  pricePerDay: number | null;
}

export interface TravelChoice {
  style: TravelStyle;
  vehicleClass: VehicleClass | null;
  /** Self-drive: the rental vehicle chosen (null: the cheapest that seats the group). */
  vehicleId?: number | null;
  driver: boolean;
  guide: boolean;
  accommodation: Accommodation;
  meals: boolean;
}

export interface PlanNotice {
  code: string;
  severity: "info" | "warning" | "critical";
  message: string;
  stopIndex: number | null;
  legIndex: number | null;
  /** Values behind the English message (place slugs, numbers), for showing it in other languages. */
  params?: Record<string, string | number | boolean | (string | number)[]>;
}

export interface PlanSuggestion {
  kind: "reorder" | "add_stop" | "vehicle" | "style" | "nights";
  message: string;
  order: string[] | null;
  afterIndex: number | null;
  placeSlug: string | null;
  vehicleClass: VehicleClass | null;
  style: TravelStyle | null;
  stopIndex: number | null;
  nights: number | null;
  params?: Record<string, string | number | boolean | (string | number)[]>;
}

export interface PlanLeg {
  index: number;
  fromSlug: string;
  toSlug: string;
  distanceKm: number | null;
  hours: number | null;
  basis: "verified" | "calculated" | "unknown";
  verifiedAt: string | null;
  drivingDays: number;
  surface: string;
  difficulty: string;
  riverCrossings: number | null;
  closedMonths: number[];
  minVehicle: VehicleClass | null;
  experiencedDriverRequired: boolean;
  remote: boolean;
  fuelGapKm: number | null;
  geometry: [number, number][] | null;
}

export interface PlanDay {
  day: number;
  date: string | null;
  kind: "arrival" | "stay" | "travel" | "travel_visit" | "en_route" | "departure";
  placeSlug: string | null;
  fromSlug: string | null;
  toSlug: string | null;
  driveHours: number | null;
  legIndex: number | null;
}

export interface EstimateLine {
  category: string;
  description: string;
  quantity: number;
  unit: string;
  status: "on_request" | "estimate" | "quoted" | "confirmed";
  price: number | null;
  devData: boolean;
}

export interface CustomerEstimate {
  currency: string;
  lines: EstimateLine[];
  total: number;
  perPerson: number | null;
  complete: boolean;
  onRequestLines: number;
  devData: boolean;
  estimated: boolean;
  validUntil: string | null;
  notes: string[];
}

export interface PlanResponse {
  travel: { style: TravelStyle; vehicleClass: VehicleClass | null; driver: boolean; guide: boolean; selfDrive: boolean };
  plan: {
    days: PlanDay[];
    legs: PlanLeg[];
    totalDays: number;
    totalNights: number;
    totalKm: number | null;
    totalDriveHours: number | null;
    unknownLegs: number;
    requiredVehicle: VehicleClass;
    notices: PlanNotice[];
    suggestions: PlanSuggestion[];
  };
  names: Record<string, string>;
  estimate: CustomerEstimate;
  disclaimer: string;
}

export interface JourneyRequestBody {
  stops: { slug: string; nights: number }[];
  startDate: string | null;
  adults: number;
  children: number;
  travel: {
    style: TravelStyle;
    vehicleClass: VehicleClass | null;
    driver: boolean;
    guide: boolean;
    accommodation: Accommodation;
    meals: boolean;
  };
}
