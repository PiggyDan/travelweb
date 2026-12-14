import "server-only";
import { images } from "@/data/images";
import type { ImageAsset, Locale } from "@/types/common";
import type { Tour, TourSummary } from "@/types/tour";

/**
 * Tours managed in the Business Hub (backend `GET /api/catalog/tours`). Only published tours with a confirmed
 * operator come back, in English or Mongolian (other languages get English). Cached for 60 seconds; if the
 * backend can't be reached the site simply shows its built-in tours.
 */
const BACKEND = (process.env.BACKEND_URL ?? "http://127.0.0.1:8000").replace(/\/+$/, "");
const FALLBACK_IMAGE = images.centralSteppeClouds;

type Raw = Omit<Tour, "heroImage" | "gallery"> & { heroImage: string | null; gallery?: string[] };

function image(key: string | null | undefined): ImageAsset {
  return (key && (images as Record<string, ImageAsset>)[key]) || FALLBACK_IMAGE;
}

function lang(locale: Locale): "en" | "mn" {
  return locale === "mn" ? "mn" : "en";
}

async function get<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${BACKEND}${path}`, { next: { revalidate: 60 }, signal: AbortSignal.timeout(4000) });
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
}

export async function catalogTourSummaries(locale: Locale): Promise<TourSummary[]> {
  const rows = (await get<Raw[]>(`/api/catalog/tours?locale=${lang(locale)}`)) ?? [];
  return rows.map((t) => ({ ...t, heroImage: image(t.heroImage) }) as TourSummary);
}

/**
 * One tour, or null only when the backend says it doesn't exist (404). Any other failure throws, so a page being
 * revalidated keeps its last good version instead of caching a "not found" while the backend is briefly down.
 */
export async function catalogTour(slug: string, locale: Locale): Promise<Tour | null> {
  if (!/^[a-z0-9-]{2,80}$/.test(slug)) return null;
  const res = await fetch(`${BACKEND}/api/catalog/tours/${slug}?locale=${lang(locale)}`, {
    next: { revalidate: 60 },
    signal: AbortSignal.timeout(8000),
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Tour catalogue unavailable (${res.status})`);
  const t = (await res.json()) as Raw;
  return { ...t, heroImage: image(t.heroImage), gallery: (t.gallery ?? []).map(image), faqs: t.faqs ?? [] } as Tour;
}
