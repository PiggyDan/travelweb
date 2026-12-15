import "server-only";

/**
 * The Learn & Win campaign, as the backend's public endpoint reports it. The home page shows the
 * campaign only while entries are actually open (status ENROLLMENT_OPEN and before the close), so the
 * banner disappears by itself when entries close. If the backend can't be reached, nothing is shown.
 */
const BACKEND = (process.env.BACKEND_URL ?? "http://127.0.0.1:8000").replace(/\/+$/, "");
export const CAMPAIGN_SLUG = "learn-and-win-2027";

export interface OpenCampaign {
  /** When entries close (ISO, UTC). */
  enrollmentEnd: string;
}

export async function getOpenCampaign(): Promise<OpenCampaign | null> {
  try {
    const res = await fetch(`${BACKEND}/api/learn/campaign/${CAMPAIGN_SLUG}`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { status?: string; enrollmentEnd?: string | null };
    if (data.status !== "ENROLLMENT_OPEN" || !data.enrollmentEnd) return null;
    if (new Date(data.enrollmentEnd).getTime() <= Date.now()) return null;
    return { enrollmentEnd: data.enrollmentEnd };
  } catch {
    return null;
  }
}
