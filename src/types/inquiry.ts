import type { TourType } from "./tour";

/**
 * Payloads the frontend POSTs to the backend. Trip plans are live (see
 * backend/app/schemas.py); inquiries and the newsletter are not wired yet.
 *
 * Booking, Payment and Customer models are intentionally not defined yet:
 * they belong to the backend contract and will be written against the
 * FastAPI OpenAPI schema when those flows are built.
 */

export interface InquiryPayload {
  fullName: string;
  email: string;
  country?: string;
  travelers: number;
  /** YYYY-MM */
  travelMonth?: string;
  tourSlug?: string;
  departureId?: string;
  message: string;
  consent: boolean;
  locale?: string;
  currency?: string;
}

export type ActivityPreference = "relaxed" | "balanced" | "active" | "expedition";

export type AccommodationStyle = "comfort" | "authentic" | "mixed" | "camping";

export type BudgetRange = "under-2000" | "2000-3500" | "3500-5000" | "5000-plus";

export interface TripPlannerContact {
  fullName: string;
  email: string;
  /** Phone or WhatsApp number. */
  phone?: string;
  country?: string;
  /** Anything else the traveller wants the planner to know. */
  message?: string;
}

export interface TripPlannerRequest extends TripPlannerContact {
  startDate?: string;
  endDate?: string;
  days: number;
  adults: number;
  children: number;
  interests: string[];
  destinations: string[];
  activityLevel: ActivityPreference;
  accommodationStyle: AccommodationStyle;
  budget: BudgetRange;
  tourType?: TourType;
}

export type SubmissionResult =
  | { status: "accepted"; reference: string }
  | { status: "unavailable"; message: string };

/** Problems with specific fields, reported back by the API. */
export type FieldErrors = Partial<Record<string, string>>;

export type TripPlanResult =
  | { status: "accepted"; reference: string; conversationId: number }
  | { status: "invalid"; message: string; fieldErrors: FieldErrors }
  | { status: "unavailable"; message: string };

/** What a booking request is for. Mirrors `BookingKind` in backend/app/models.py. */
export type BookingKind = "tour" | "stay" | "transfer" | "experience" | "enquiry" | "art" | "rental";

/**
 * POST /api/booking-requests. A request, not a reservation: the backend stores
 * it as `requested`, and staff confirm availability by email.
 */
export interface BookingRequestPayload {
  kind: BookingKind;
  itemSlug?: string;
  itemTitle?: string;
  departureId?: string;
  partnerSlug?: string;
  startDate?: string;
  endDate?: string;
  adults: number;
  children: number;
  details: Record<string, string>;
  fullName: string;
  email: string;
  phone?: string;
  country?: string;
  message?: string;
  locale?: string;
  currency?: string;
  consent: boolean;
}

export type PartnerCategory =
  | "guide"
  | "tour_operator"
  | "hotel"
  | "guest_house"
  | "ger_camp"
  | "driver"
  | "restaurant"
  | "activity";

/** POST /api/partner-applications. Reviewed by staff before anything is published. */
export interface PartnerApplicationPayload {
  businessName: string;
  category: PartnerCategory;
  region: string;
  contactName: string;
  email: string;
  phone?: string;
  website?: string;
  languages: string[];
  description: string;
  credentials?: string;
  consent: boolean;
}

export type RequestResult =
  | { status: "accepted"; reference: string }
  | { status: "invalid"; message: string; fieldErrors: FieldErrors }
  | { status: "unavailable"; message: string };
