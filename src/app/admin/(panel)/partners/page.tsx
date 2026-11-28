"use client";

import type { ReactNode } from "react";
import { AdminQueue } from "@/components/admin/admin-queue";
import type { AdminPartnerApplication } from "@/types/chat";

const STATUSES = ["new", "reviewing", "approved", "declined"] as const;

/**
 * Applications from local businesses. Approving one records the decision;
 * publishing a profile is still done by hand in src/data/partners.ts until the
 * listing tools are built.
 */
export default function PartnerApplicationsPage() {
  return (
    <AdminQueue<AdminPartnerApplication>
      title="Partner applications"
      description="Local businesses asking to list on the platform. Verify them by phone and, where possible, in person before approving."
      endpoint="/admin/partner-applications"
      statuses={STATUSES}
      fresh="new"
      summary={(row) => (
        <>
          <span className="block truncate font-semibold text-white">
            {row.businessName} · {row.category.replace("_", " ")}
          </span>
          <span className="block truncate text-xs text-[var(--hub-text-2)]">
            {row.reference} · {row.contactName} · {row.region}
          </span>
        </>
      )}
      detail={(row) => (
        <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
          <Item label="Contact" value={row.contactName} />
          <Item label="Email" value={<a href={`mailto:${row.email}`} className="underline">{row.email}</a>} />
          <Item label="Phone" value={row.phone} />
          <Item label="Website" value={row.website} />
          <Item label="Region" value={row.region} />
          <Item label="Languages" value={row.languages.join(", ")} />
          <div className="sm:col-span-2">
            <Item label="Services" value={<span className="whitespace-pre-wrap">{row.description}</span>} />
          </div>
          <div className="sm:col-span-2">
            <Item label="Credentials (unverified)" value={row.credentials} />
          </div>
        </dl>
      )}
    />
  );
}

function Item({ label, value }: { label: string; value: ReactNode }) {
  if (value === null || value === undefined || value === "") return null;
  return (
    <div>
      <dt className="text-xs font-semibold tracking-[0.14em] text-[var(--hub-text-2)] uppercase">{label}</dt>
      <dd className="mt-1">{value}</dd>
    </div>
  );
}
