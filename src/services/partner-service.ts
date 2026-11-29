import type { Partner } from "@/types/marketplace";
import { siteData } from "./localized-data";

/** Partner profiles. In Phase 2: `GET /partners` from the backend, populated by approved applications. */

export async function getPartners(): Promise<Partner[]> {
  const { partners } = await siteData();
  return partners;
}

export async function getPartnerBySlug(slug: string): Promise<Partner | null> {
  const { partners } = await siteData();
  return partners.find((partner) => partner.slug === slug) ?? null;
}
