"use client";

import { Map as MapIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useHub } from "@/components/admin/admin-shell";
import { Badge, Button, DataTable, EmptyState, ErrorNote, Field, GlassCard, Input, LoadingRows, PageHeader, Section, money, useToast } from "@/components/hub/ui";
import { ApiError, api } from "@/lib/api";
import { PRICING_LABELS, type CatalogRow, type CatalogSettings } from "./types";

/**
 * Shop → Tour catalogue. Tours managed in the Hub: content in English and Mongolian, per-group-size prices,
 * costs, competitor references, dated departures. A tour reaches steppeum.com only when it is published and
 * the owner has confirmed who operates it. Costs and margins need the financial permissions.
 */
export default function CatalogPage() {
  const { can } = useHub();
  const [rows, setRows] = useState<CatalogRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const load = () => api<CatalogRow[]>("/admin/catalog/tours").then(setRows, (e) => setError(e.message));
  useEffect(() => {
    void load();
  }, []);

  const published = rows?.filter((r) => r.status === "published").length ?? 0;

  return (
    <div>
      <PageHeader
        eyebrow="Shop"
        title="Tour catalogue"
        description="Tours you manage here appear on steppeum.com once they are published and the owner has confirmed who operates them. Drafts never show on the live site."
      />
      {error && <ErrorNote message={error} onRetry={load} />}
      <div className="space-y-8">
        <Section title={rows ? `Tours (${rows.length}, ${published} published)` : "Tours"}>
          <GlassCard>
            {rows === null ? (
              <LoadingRows />
            ) : rows.length === 0 ? (
              <EmptyState icon={MapIcon} title="No catalogue tours yet" description="Load the starter drafts on the server with: python -m app.tour_catalog.seed" />
            ) : (
              <DataTable
                rows={rows}
                rowKey={(r) => r.id}
                caption="Catalogue tours"
                columns={[
                  {
                    key: "title",
                    header: "Tour",
                    cell: (r) => (
                      <Link href={`/admin/catalog/${r.id}`} className="font-medium text-white hover:text-[var(--hub-accent)]">
                        {r.title.en}
                        <span className="block text-xs font-normal text-[var(--hub-text-3)]">
                          {r.durationDays} days · {r.type} · {r.slug}
                        </span>
                      </Link>
                    ),
                  },
                  {
                    key: "status",
                    header: "Status",
                    cell: (r) => (
                      <span className="flex flex-wrap gap-1.5">
                        <Badge tone={r.status === "published" ? "good" : r.status === "archived" ? "neutral" : "warn"}>{r.status}</Badge>
                        {!r.operatorConfirmed && <Badge tone="critical">operator unconfirmed</Badge>}
                      </span>
                    ),
                  },
                  { key: "price", header: "From", cell: (r) => (r.priceFromUsd === null ? "On request" : money(r.priceFromUsd)) },
                  {
                    key: "pricing",
                    header: "Pricing check",
                    cell: (r) =>
                      r.pricing.length === 0 ? (
                        <span className="text-xs text-[var(--hub-text-3)]">{can("financial.view") ? "No tiers" : "—"}</span>
                      ) : (
                        <span className="flex flex-wrap gap-1.5">
                          {r.pricing.map((p) => (
                            <Badge key={p} tone={PRICING_LABELS[p]?.tone ?? "neutral"}>
                              {PRICING_LABELS[p]?.label ?? p}
                            </Badge>
                          ))}
                        </span>
                      ),
                  },
                  { key: "deps", header: "Departures", cell: (r) => r.departures },
                  { key: "problems", header: "To publish", cell: (r) => (r.publishProblems ? `${r.publishProblems} to fix` : "Ready") },
                ]}
              />
            )}
          </GlassCard>
        </Section>
        {can("financial.view") && <PricingSettings />}
      </div>
    </div>
  );
}

function PricingSettings() {
  const { can } = useHub();
  const toast = useToast();
  const [s, setS] = useState<CatalogSettings | null>(null);
  const [form, setForm] = useState({ paymentFeePercent: "", taxPercent: "", minMarginPercent: "" });
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    api<CatalogSettings>("/admin/catalog/settings").then((v) => {
      setS(v);
      setForm({
        paymentFeePercent: v.paymentFeePercent?.toString() ?? "",
        taxPercent: v.taxPercent?.toString() ?? "",
        minMarginPercent: v.minMarginPercent?.toString() ?? "",
      });
    });
  }, []);
  const num = (v: string) => (v.trim() === "" ? null : Number(v));
  const save = async () => {
    setBusy(true);
    try {
      const v = await api<CatalogSettings>("/admin/catalog/settings", {
        method: "PUT",
        body: { paymentFeePercent: num(form.paymentFeePercent), taxPercent: num(form.taxPercent), minMarginPercent: num(form.minMarginPercent) },
      });
      setS(v);
      toast("Pricing settings saved");
    } catch (e) {
      toast(e instanceof ApiError ? e.message : "Couldn't save the settings.", "critical");
    } finally {
      setBusy(false);
    }
  };
  const editable = can("financial.edit");
  return (
    <Section title="Pricing settings">
      <GlassCard className="p-5">
        <p className="mb-4 max-w-3xl text-sm text-[var(--hub-text-3)]">
          Used to work out the lowest sustainable price: cost ÷ (1 − payment fee − tax − minimum margin). Enter your real figures. Until all three are set, no
          price is recommended. {s && !s.complete && <Badge tone="warn">Not set yet</Badge>}
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          {(
            [
              ["paymentFeePercent", "Payment fee %", "Card / bank charges on a sale"],
              ["taxPercent", "Tax %", "Tax due on the sale price"],
              ["minMarginPercent", "Minimum margin %", "The lowest profit you accept"],
            ] as const
          ).map(([key, text, hint]) => (
            <Field key={key} label={text} hint={hint}>
              {(id) => (
                <Input id={id} inputMode="decimal" value={form[key]} disabled={!editable} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
              )}
            </Field>
          ))}
        </div>
        {editable && (
          <Button className="mt-4" onClick={save} disabled={busy}>
            Save settings
          </Button>
        )}
      </GlassCard>
    </Section>
  );
}
