import { partners } from "@/data/partners";
import type { Partner } from "@/types/marketplace";

/** Partner profiles. In Phase 2: `GET /partners` from the backend, populated by approved applications. */

export async function getPartners(): Promise<Partner[]> {
  return partners;
}

export async function getPartnerBySlug(slug: string): Promise<Partner | null> {
  return partners.find((partner) => partner.slug === slug) ?? null;
}
