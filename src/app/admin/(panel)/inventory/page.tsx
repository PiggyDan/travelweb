"use client";

import { CalendarDays } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { DataTable, EmptyState, ErrorNote, FilterBar, GlassCard, LoadingRows, PageHeader, Segmented, StatusBadge, shortDate } from "@/components/hub/ui";
import { api } from "@/lib/api";
import type { RequestedDate } from "@/types/hub";

/**
 * Tours have no fixed departures: customers choose their own dates (owner's decision, 2026-11-30).
 * This page lists the dates customers have asked for on open tour requests, soonest first.
 */
export default function InventoryPage() {
  const [data, setData] = useState<RequestedDate[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [when, setWhen] = useState<"upcoming" | "all">("upcoming");
  const [today] = useState(() => new Date().toISOString().slice(0, 10));
  useEffect(() => {
    api<{ requests: RequestedDate[] }>("/admin/inventory").then((r) => setData(r.requests), (e) => setError(e.message));
  }, []);
  const rows = useMemo(() => (data ?? []).filter((r) => when === "all" || !r.start || r.start >= today), [data, when, today]);

  return (
    <div>
      <PageHeader
        eyebrow="Shop"
        title="Inventory"
        description="Customers choose their own tour dates. These are the dates asked for on open requests (requested, contacted or confirmed), soonest first."
      />
      {error && <ErrorNote message={error} />}
      <FilterBar>
        <Segmented label="Dates" value={when} onChange={setWhen} options={[{ value: "upcoming", label: "Upcoming" }, { value: "all", label: "All" }]} />
      </FilterBar>
      <GlassCard>
        {data === null ? (
          <LoadingRows />
        ) : (
          <DataTable
            caption="Requested tour dates"
            rows={rows}
            rowKey={(r) => r.reference}
            empty={<EmptyState icon={CalendarDays} title="No requested dates" description="When a customer requests a tour with their dates, it appears here." />}
            columns={[
              { key: "tour", header: "Tour", cell: (r) => <span className="font-medium text-white">{r.tourTitle ?? r.tourSlug ?? "—"}</span> },
              { key: "dates", header: "Requested dates", cell: (r) => (r.start ? `${shortDate(r.start)}${r.end ? ` – ${shortDate(r.end)}` : ""}` : <span className="text-[var(--hub-text-3)]">Not given</span>) },
              { key: "travellers", header: "Travellers", cell: (r) => <span className="tabular-nums">{r.travellers}</span> },
              { key: "status", header: "Status", cell: (r) => <StatusBadge status={r.status} /> },
              { key: "reference", header: "Reference", cell: (r) => <span className="font-mono text-xs">{r.reference}</span>, hideOnMobile: true },
            ]}
          />
        )}
      </GlassCard>
    </div>
  );
}
