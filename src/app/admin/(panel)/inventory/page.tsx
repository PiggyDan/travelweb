"use client";

import { Boxes } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Badge, DataTable, EmptyState, ErrorNote, FilterBar, GlassCard, LoadingRows, PageHeader, Segmented, StatusBadge, shortDate } from "@/components/hub/ui";
import { api } from "@/lib/api";
import type { CatalogStatus, Departure } from "@/types/hub";

export default function InventoryPage() {
  const [data, setData] = useState<{ catalog: CatalogStatus; departures: Departure[] } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [when, setWhen] = useState<"upcoming" | "all">("upcoming");
  const [today] = useState(() => new Date().toISOString().slice(0, 10));
  useEffect(() => {
    api<{ catalog: CatalogStatus; departures: Departure[] }>("/admin/inventory").then(setData, (e) => setError(e.message));
  }, []);
  const rows = useMemo(() => (data?.departures ?? []).filter((d) => when === "all" || d.start >= today), [data, when, today]);

  return (
    <div>
      <PageHeader eyebrow="Shop" title="Inventory" description="Scheduled departures and the seats the website shows as left, next to the open requests for each date." />
      {error && <ErrorNote message={error} />}
      <FilterBar>
        <Segmented label="Departures" value={when} onChange={setWhen} options={[{ value: "upcoming", label: "Upcoming" }, { value: "all", label: "All" }]} />
      </FilterBar>
      <GlassCard>
        {data === null ? (
          <LoadingRows />
        ) : (
          <DataTable
            caption="Departures"
            rows={rows}
            rowKey={(r) => `${r.tourSlug}-${r.start}`}
            empty={<EmptyState icon={Boxes} title="No departures" description="Departures are set on each tour in the website's content." />}
            columns={[
              { key: "tour", header: "Tour", cell: (r) => <span className="font-medium text-white">{r.tourTitle}</span> },
              { key: "dates", header: "Dates", cell: (r) => `${shortDate(r.start)}${r.end ? ` – ${shortDate(r.end)}` : ""}` },
              { key: "price", header: "Price", cell: (r) => r.price ?? "—", hideOnMobile: true },
              { key: "status", header: "Availability", cell: (r) => (r.status ? <StatusBadge status={r.status} /> : "—") },
              { key: "seats", header: "Seats left", cell: (r) => (r.seatsLeft === null ? <span className="text-[var(--hub-text-3)]">—</span> : r.seatsLeft <= 2 ? <Badge tone="warn">{r.seatsLeft}</Badge> : <span className="tabular-nums">{r.seatsLeft}</span>) },
              { key: "requests", header: "Open requests", cell: (r) => <span className="tabular-nums">{r.requests}</span> },
            ]}
          />
        )}
      </GlassCard>
    </div>
  );
}
