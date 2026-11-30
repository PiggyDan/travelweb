import "server-only";

/**
 * Prices staff set in the Business Hub (Shop → Prices), from the backend's public `GET /api/prices`.
 * Cached for 60 seconds, so a change shows on the site within about a minute. If the backend can't
 * be reached, the built-in prices in src/data are used.
 */
const BACKEND = (process.env.BACKEND_URL ?? "http://127.0.0.1:8000").replace(/\/+$/, "");

export async function tourPriceOverrides(): Promise<Record<string, number>> {
  try {
    const res = await fetch(`${BACKEND}/api/prices`, { next: { revalidate: 60 }, signal: AbortSignal.timeout(4000) });
    if (!res.ok) return {};
    const data = (await res.json()) as { tours?: Record<string, number> };
    return data.tours ?? {};
  } catch {
    return {};
  }
}
