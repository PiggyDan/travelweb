import { api, ApiError } from "@/lib/api";
import type { BookingRequestPayload, PartnerApplicationPayload, RequestResult } from "@/types/inquiry";

/**
 * Booking requests and partner applications, saved by the FastAPI backend
 * (backend/app/routers/marketplace.py). Both only ever come back as received:
 * nothing is reserved or charged here, and the UI never says otherwise.
 */

async function post(path: string, body: unknown): Promise<RequestResult> {
  try {
    const result = await api<{ reference: string }>(path, { body });
    return { status: "accepted", reference: result.reference };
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

export function submitBookingRequest(payload: BookingRequestPayload): Promise<RequestResult> {
  return post("/booking-requests", payload);
}

export function submitPartnerApplication(payload: PartnerApplicationPayload): Promise<RequestResult> {
  return post("/partner-applications", payload);
}
