import { api, ApiError } from "@/lib/api";
import type { JourneyPlace, JourneyRental, JourneyRequestBody, PlanResponse } from "@/types/journey";

/** Journey Builder API (backend: app/routers/journey.py). */

export function fetchJourneyPlaces(signal?: AbortSignal) {
  return api<JourneyPlace[]>("/journey/places", { signal });
}

export function fetchJourneyRentals(signal?: AbortSignal) {
  return api<JourneyRental[]>("/journey/rentals", { signal });
}

export function fetchJourneyPlan(body: JourneyRequestBody, signal?: AbortSignal) {
  return api<PlanResponse>("/journey/plan", { body, signal });
}

export interface JourneyContact {
  fullName: string;
  email: string;
  phone?: string;
  country?: string;
  message?: string;
  locale?: string;
}

export type JourneySubmitResult =
  | { status: "accepted"; reference: string; conversationId: number }
  | { status: "invalid"; message: string; fieldErrors: Partial<Record<string, string>> }
  | { status: "unavailable"; message: string };

export async function submitJourney(body: JourneyRequestBody, contact: JourneyContact): Promise<JourneySubmitResult> {
  try {
    const result = await api<{ reference: string; conversationId: number }>("/journey/submit", {
      body: { ...body, ...contact },
    });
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
