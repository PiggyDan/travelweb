"use client";

import { Tag } from "lucide-react";
import { useEffect, useState } from "react";
import { Badge, Button, EmptyState, ErrorNote, GlassCard, Input, LoadingRows, PageHeader, Section, relative, useToast } from "@/components/hub/ui";
import { ApiError, api } from "@/lib/api";

interface PriceRow {
  kind: "tour" | "course";
  slug: string;
  title: string;
  amountUsd: number | null;
  custom: boolean;
  updatedBy: string | null;
  updatedAt: string | null;
}

interface PricesData {
  canEdit: boolean;
  catalogAvailable: boolean;
  tours: PriceRow[];
  courses: PriceRow[];
}

/**
 * Shop → Prices. Tour "from" prices (steppeum.com) and course prices (learn.steppeum.com).
 * Only Owner, Administrator and Manager (`products.edit`) can change them; the server enforces it.
 */
export default function PricesPage() {
  const [data, setData] = useState<PricesData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const load = () => api<PricesData>("/admin/prices").then(setData, (e) => setError(e.message));
  useEffect(() => {
    void load();
  }, []);

  const saved = (row: PriceRow) =>
    setData((d) => d && { ...d, [row.kind === "tour" ? "tours" : "courses"]: d[row.kind === "tour" ? "tours" : "courses"].map((r) => (r.slug === row.slug ? row : r)) });

  return (
    <div>
      <PageHeader
        eyebrow="Shop"
        title="Prices"
        description="Tour “from” prices on steppeum.com and course prices on learn.steppeum.com, in US dollars. Changes show on the websites within about a minute. Orders already placed keep their price."
      />
      {error && <ErrorNote message={error} onRetry={load} />}
      {data === null ? (
        <GlassCard>
          <LoadingRows />
        </GlassCard>
      ) : (
        <div className="space-y-8">
          {!data.canEdit && (
            <p className="text-sm text-[var(--hub-text-3)]">You can see prices. Only the Owner, Administrators and Managers can change them.</p>
          )}
          <Section title="Tours (per person, from)">
            <GlassCard>
              {data.tours.length === 0 ? (
                <EmptyState icon={Tag} title="Tours unavailable" description={data.catalogAvailable ? "No tours found." : "The tour list couldn't be loaded from the website. Try again in a minute."} />
              ) : (
                <PriceList rows={data.tours} canEdit={data.canEdit} onSaved={saved} min={50} max={50000} />
              )}
            </GlassCard>
          </Section>
          <Section title="Courses (STEPPEUM Learn)">
            <GlassCard>
              <PriceList rows={data.courses} canEdit={data.canEdit} onSaved={saved} min={1} max={1000} note="Card payments (Polar) are updated at the same time." />
            </GlassCard>
          </Section>
        </div>
      )}
    </div>
  );
}

function PriceList({ rows, canEdit, onSaved, min, max, note }: { rows: PriceRow[]; canEdit: boolean; onSaved: (row: PriceRow) => void; min: number; max: number; note?: string }) {
  return (
    <div>
      <ul className="divide-y divide-[var(--hub-border)]">
        {rows.map((row) => (
          <PriceItem key={row.slug} row={row} canEdit={canEdit} onSaved={onSaved} min={min} max={max} />
        ))}
      </ul>
      {note && <p className="px-4 py-3 text-xs text-[var(--hub-text-3)]">{note}</p>}
    </div>
  );
}

function PriceItem({ row, canEdit, onSaved, min, max }: { row: PriceRow; canEdit: boolean; onSaved: (row: PriceRow) => void; min: number; max: number }) {
  const toast = useToast();
  const [value, setValue] = useState(row.amountUsd?.toString() ?? "");
  const [busy, setBusy] = useState(false);
  const amount = Number(value);
  const valid = Number.isInteger(amount) && amount >= min && amount <= max;
  const changed = valid && amount !== row.amountUsd;

  const save = async () => {
    if (!changed) return;
    setBusy(true);
    try {
      const updated = await api<PriceRow>(`/admin/prices/${row.kind}/${row.slug}`, { method: "PUT", body: { amountUsd: amount } });
      onSaved(updated);
      toast(`${row.title}: now $${amount.toLocaleString("en-US")}`);
    } catch (e) {
      toast(e instanceof ApiError ? e.message : "The price couldn't be saved.", "critical");
    } finally {
      setBusy(false);
    }
  };

  return (
    <li className="flex flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3">
      <div className="min-w-0 flex-1">
        <p className="font-medium text-white">{row.title}</p>
        <p className="mt-0.5 text-xs text-[var(--hub-text-3)]">
          {row.custom ? (
            <>
              <Badge tone="accent">Changed</Badge> by {row.updatedBy ?? "staff"} {relative(row.updatedAt)}
            </>
          ) : (
            "Website's original price"
          )}
        </p>
      </div>
      {canEdit ? (
        <form
          className="flex items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            void save();
          }}
        >
          <label className="sr-only" htmlFor={`price-${row.kind}-${row.slug}`}>
            Price of {row.title} in US dollars
          </label>
          <span className="text-sm text-[var(--hub-text-3)]">$</span>
          <Input
            id={`price-${row.kind}-${row.slug}`}
            inputMode="numeric"
            value={value}
            onChange={(e) => setValue(e.target.value.replace(/[^0-9]/g, ""))}
            aria-invalid={value !== "" && !valid}
            className="w-28 text-right tabular-nums"
          />
          <Button type="submit" variant="primary" size="sm" loading={busy} disabled={!changed}>
            Save
          </Button>
        </form>
      ) : (
        <span className="font-semibold text-white tabular-nums">{row.amountUsd === null ? "—" : `$${row.amountUsd.toLocaleString("en-US")}`}</span>
      )}
      {canEdit && value !== "" && !valid && (
        <p className="w-full text-right text-xs text-red-300">
          Whole dollars between ${min.toLocaleString("en-US")} and ${max.toLocaleString("en-US")}.
        </p>
      )}
    </li>
  );
}
