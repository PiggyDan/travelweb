"use client";

import type { ReactNode } from "react";
import { AdminQueue } from "@/components/admin/admin-queue";
import { formatDate } from "@/lib/utils";
import type { AdminBookingRequest } from "@/types/chat";

const STATUSES = ["requested", "contacted", "confirmed", "declined", "cancelled"] as const;

const KIND_LABELS: Record<AdminBookingRequest["kind"], string> = {
  tour: "Tour",
  stay: "Stay",
  transfer: "Transfer",
  experience: "Experience",
  enquiry: "Enquiry",
};

/** Booking requests and contact enquiries from the website. Nothing is reserved until staff confirm it with the traveller. */
export default function BookingRequestsPage() {
  return (
    <AdminQueue<AdminBookingRequest>
      title="Booking requests"
      description="Tour, stay, transfer and experience requests, plus contact enquiries. Confirm availability with the traveller by email, then set the status."
      endpoint="/admin/booking-requests"
      statuses={STATUSES}
      fresh="requested"
      summary={(row) => (
        <>
          <span className="block truncate font-semibold text-sky-950">
            {row.fullName} · {KIND_LABELS[row.kind]}
            {row.itemTitle ? ` — ${row.itemTitle}` : ""}
          </span>
          <span className="block truncate text-xs text-charcoal-500">
            {row.reference} · {row.email}
            {row.startDate ? ` · ${formatDate(row.startDate)}` : ""} · {row.adults + row.children} pax
          </span>
        </>
      )}
      detail={(row) => (
        <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
          <Item label="Reference" value={row.reference} />
          <Item label="Email" value={<a href={`mailto:${row.email}?subject=${encodeURIComponent(`Your request ${row.reference}`)}`} className="underline">{row.email}</a>} />
          <Item label="Phone" value={row.phone} />
          <Item label="Country" value={row.country} />
          <Item label="Item" value={row.itemTitle ?? row.itemSlug} />
          <Item label="Departure" value={row.departureId} />
          <Item label="Dates" value={row.startDate ? `${formatDate(row.startDate)}${row.endDate ? ` – ${formatDate(row.endDate)}` : ""}` : null} />
          <Item label="Travellers" value={`${row.adults} adults, ${row.children} children`} />
          <Item label="Language / currency" value={[row.locale, row.currency].filter(Boolean).join(" · ") || null} />
          {Object.entries(row.details).map(([key, value]) => (
            <Item key={key} label={key} value={value} />
          ))}
          {row.message && (
            <div className="sm:col-span-2">
              <dt className="text-xs font-semibold tracking-[0.14em] text-charcoal-500 uppercase">Message</dt>
              <dd className="mt-1 whitespace-pre-wrap">{row.message}</dd>
            </div>
          )}
        </dl>
      )}
    />
  );
}

function Item({ label, value }: { label: string; value: ReactNode }) {
  if (value === null || value === undefined || value === "") return null;
  return (
    <div>
      <dt className="text-xs font-semibold tracking-[0.14em] text-charcoal-500 uppercase">{label}</dt>
      <dd className="mt-1">{value}</dd>
    </div>
  );
}
