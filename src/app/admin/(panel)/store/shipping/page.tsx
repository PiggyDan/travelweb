"use client";

import { useEffect, useState } from "react";
import { useHub } from "@/components/admin/admin-shell";
import { Button, ErrorNote, Field, GlassCard, Input, LoadingRows, PageHeader, useToast } from "@/components/hub/ui";
import { ApiError, api } from "@/lib/api";
import type { ShippingInfo } from "@/lib/shop";

const ZONES: { key: keyof ShippingInfo["rates"]; label: string; hint: string }[] = [
  { key: "mongolia", label: "Mongolia", hint: "Delivery inside Mongolia." },
  { key: "asia", label: "Asia", hint: "China, Japan, Korea, and the rest of Asia and the Middle East." },
  { key: "world", label: "Rest of the world", hint: "Europe, the Americas, Africa, Oceania." },
];

/** Store → Shipping: one flat rate per order for each region. Empty = we don't ship there. */
export default function StoreShippingPage() {
  const { can } = useHub();
  const toast = useToast();
  const [values, setValues] = useState<Record<string, string> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api<ShippingInfo>("/admin/store/shipping").then(
      (s) => setValues(Object.fromEntries(ZONES.map((z) => [z.key, s.rates[z.key] ? String(Number(s.rates[z.key])) : ""]))),
      (e) => setError(e.message),
    );
  }, []);

  async function save() {
    if (!values) return;
    setBusy(true);
    try {
      await api("/admin/store/shipping", { method: "PUT", body: Object.fromEntries(ZONES.map((z) => [z.key, values[z.key] || null])) });
      toast("Shipping rates saved");
    } catch (e) {
      toast(e instanceof ApiError ? e.message : "Couldn't save.", "critical");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="max-w-2xl">
      <PageHeader eyebrow="Store" title="Shipping" description="A flat shipping price per order, by region, in US dollars. Leave a region empty if you don't ship there yet; customers there can't check out." />
      {error && <ErrorNote message={error} />}
      <GlassCard className="p-5">
        {values === null ? (
          <LoadingRows rows={3} />
        ) : (
          <fieldset disabled={!can("products.edit") || busy} className="space-y-4">
            {ZONES.map((z) => (
              <Field key={z.key} label={`${z.label} ($)`} hint={z.hint}>
                {(id) => <Input id={id} inputMode="decimal" value={values[z.key]} onChange={(e) => setValues({ ...values, [z.key]: e.target.value.replace(/[^0-9.]/g, "") })} placeholder="Not shipping here" className="w-40" />}
              </Field>
            ))}
            {can("products.edit") && (
              <Button variant="primary" loading={busy} onClick={() => void save()}>
                Save rates
              </Button>
            )}
          </fieldset>
        )}
      </GlassCard>
    </div>
  );
}
