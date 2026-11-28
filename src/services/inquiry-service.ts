import { api, ApiError } from "@/lib/api";
import { submitBookingRequest } from "./booking-service";
import type { InquiryPayload, SubmissionResult, TripPlannerRequest, TripPlanResult } from "@/types/inquiry";

/**
 * Inquiry / planner submission service.
 *
 * Trip plans are saved by the FastAPI backend, which also opens a chat for
 * the traveller. Contact enquiries are saved as booking requests. The
 * newsletter is not wired to a mail provider yet, so it does NOT pretend to
 * subscribe anyone: it returns `unavailable` and the UI says so honestly.
 */

/** Contact-form enquiries are stored as `enquiry` booking requests, so staff see them in one queue. */
export async function submitInquiry(payload: InquiryPayload): Promise<SubmissionResult> {
  const details: Record<string, string> = {};
  if (payload.travelMonth) details.travelMonth = payload.travelMonth;
  const result = await submitBookingRequest({
    kind: "enquiry",
    itemSlug: payload.tourSlug,
    departureId: payload.departureId,
    adults: Math.max(1, payload.travelers || 1),
    children: 0,
    details,
    fullName: payload.fullName,
    email: payload.email,
    country: payload.country,
    message: payload.message,
    locale: payload.locale,
    currency: payload.currency,
    consent: payload.consent,
  });
  if (result.status === "accepted") return { status: "accepted", reference: result.reference };
  return { status: "unavailable", message: result.message };
}

export async function submitTripPlan(request: TripPlannerRequest): Promise<TripPlanResult> {
  try {
    const result = await api<{ reference: string; conversationId: number }>("/trip-plans", { body: request });
    return { status: "accepted", ...result };
  } catch (error) {
    if (error instanceof ApiError && error.status === 422) {
      return { status: "invalid", message: error.message, fieldErrors: error.fieldErrors };
    }
    return {
      status: "unavailable",
      message: error instanceof ApiError ? error.message : "Something went wrong. Please try again.",
    };
  }
}

export async function subscribeToNewsletter(email: string): Promise<SubmissionResult> {
  void email;
  return {
    status: "unavailable",
    message: "Our newsletter launches soon — thank you for your interest.",
  };
}
