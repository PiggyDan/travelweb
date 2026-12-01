"use client";

import { ShoppingBag } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";
import { useHub } from "@/components/admin/admin-shell";
import { Button, DataTable, Drawer, EmptyState, ErrorNote, Field, FilterBar, GlassCard, Input, LoadingRows, PageHeader, Segmented, StatusBadge, Textarea, money, relative, shortDate, useToast } from "@/components/hub/ui";
import { ApiError, api } from "@/lib/api";
import type { ShopOrder, ShopOrderStatus } from "@/lib/shop";

interface AdminOrder extends ShopOrder {
  id: number;
  email: string;
  phone: string | null;
  addressLine1: string;
  addressLine2: string | null;
  city: string;
  region: string | null;
  postcode: string | null;
  notes: string | null;
  staffNote: string | null;
  paidAt: string | null;
  shippedAt: string | null;
  nextStatuses: ShopOrderStatus[];
}

const ACTION: Record<ShopOrderStatus, string> = {
  pending_payment: "Awaiting payment",
  paid: "Mark as paid",
  in_production: "Start making",
  shipped: "Mark as shipped",
  delivered: "Mark as delivered",
  cancelled: "Cancel order",
};

export default function StoreOrdersPage() {
  return (
    <Suspense>
      <StoreOrders />
    </Suspense>
  );
}

function StoreOrders() {
  const params = useSearchParams();
  const [status, setStatus] = useState<string>("all");
  const [q, setQ] = useState("");
  const [rows, setRows] = useState<AdminOrder[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [openRef, setOpenRef] = useState<string | null>(params.get("order"));

  const load = useCallback(() => {
    const p = new URLSearchParams();
    if (status !== "all") p.set("status", status);
    if (q.trim()) p.set("q", q.trim());
    api<AdminOrder[]>(`/admin/store/orders?${p}`).then(setRows, (e) => setError(e.message));
  }, [status, q]);
  useEffect(() => {
    const t = setTimeout(load, 200);
    return () => clearTimeout(t);
  }, [load]);

  const open = rows?.find((o) => o.reference === openRef) ?? null;

  return (
    <div>
      <PageHeader eyebrow="Store" title="Orders" description="Store orders from art.steppeum.com and shop.steppeum.com. Mark an order paid only after the money is in the bank account." />
      {error && <ErrorNote message={error} onRetry={load} />}
      <FilterBar>
        <Input aria-label="Search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Reference, name or email" className="w-64" />
        <Segmented
          label="Status"
          value={status}
          onChange={setStatus}
          options={[
            { value: "all", label: "All" },
            { value: "pending_payment", label: "Awaiting payment" },
            { value: "paid", label: "Paid" },
            { value: "in_production", label: "Being made" },
            { value: "shipped", label: "Shipped" },
            { value: "delivered", label: "Delivered" },
            { value: "cancelled", label: "Cancelled" },
          ]}
        />
      </FilterBar>
      <GlassCard>
        {rows === null ? (
          <LoadingRows />
        ) : (
          <DataTable
            caption="Store orders"
            rows={rows}
            rowKey={(o) => o.reference}
            onRowClick={(o) => setOpenRef(o.reference)}
            empty={<EmptyState icon={ShoppingBag} title="No store orders yet" description="Orders placed on the stores appear here." />}
            columns={[
              { key: "ref", header: "Order", cell: (o) => <><p className="font-mono font-medium text-white">{o.reference}</p><p className="text-xs text-[var(--hub-text-3)]">{o.items.length} item{o.items.length === 1 ? "" : "s"}</p></> },
              { key: "customer", header: "Customer", cell: (o) => <><p className="text-white">{o.fullName}</p><p className="text-xs text-[var(--hub-text-3)]">{o.email} · {o.country}</p></> },
              { key: "total", header: "Total", cell: (o) => money(Number(o.totalUsd)) },
              { key: "status", header: "Status", cell: (o) => <StatusBadge status={o.status} /> },
              { key: "when", header: "Placed", hideOnMobile: true, cell: (o) => relative(o.createdAt) },
            ]}
          />
        )}
      </GlassCard>
      {open && <OrderDrawer order={open} onClose={() => setOpenRef(null)} onChanged={(o) => setRows((r) => r && r.map((x) => (x.id === o.id ? o : x)))} />}
    </div>
  );
}

function OrderDrawer({ order, onClose, onChanged }: { order: AdminOrder; onClose: () => void; onChanged: (o: AdminOrder) => void }) {
  const { can } = useHub();
  const toast = useToast();
  const [tracking, setTracking] = useState(order.tracking ?? "");
  const [note, setNote] = useState(order.staffNote ?? "");
  const [busy, setBusy] = useState(false);

  async function move(next: ShopOrderStatus) {
    if (next === "cancelled" && !confirm(`Cancel ${order.reference}? Reserved stock goes back on sale.`)) return;
    if (next === "paid" && !confirm(`Is ${money(Number(order.totalUsd))} for ${order.reference} really in the bank account?`)) return;
    setBusy(true);
    try {
      const updated = await api<AdminOrder>(`/admin/store/orders/${order.id}/status`, {
        method: "POST",
        body: { status: next, tracking: tracking || null, staffNote: note || null },
      });
      onChanged(updated);
      toast(`${order.reference}: ${ACTION[next].toLowerCase()}`);
    } catch (e) {
      toast(e instanceof ApiError ? e.message : "Couldn't update the order.", "critical");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Drawer
      open
      onClose={onClose}
      title={order.reference}
      subtitle={<StatusBadge status={order.status} />}
      footer={
        can("orders.edit") && order.nextStatuses.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {order.nextStatuses.map((s) => (
              <Button key={s} variant={s === "cancelled" ? "danger" : "primary"} loading={busy} onClick={() => void move(s)}>
                {ACTION[s]}
              </Button>
            ))}
          </div>
        ) : undefined
      }
    >
      <div className="space-y-6 text-sm">
        <section>
          <h3 className="hub-label">Items</h3>
          <ul className="mt-2 space-y-1">
            {order.items.map((i, n) => (
              <li key={n} className="flex justify-between gap-3 text-white">
                <span>
                  {i.title} <span className="text-[var(--hub-text-3)]">· {i.variantLabel} × {i.quantity} · {i.store === "art" ? "Art" : "Crafts"}</span>
                </span>
                <span>{money(Number(i.unitPriceUsd) * i.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-3 space-y-1 border-t border-[var(--hub-border)] pt-2 text-[var(--hub-text-2)]">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{money(Number(order.subtotalUsd))}</dd></div>
            <div className="flex justify-between"><dt>Shipping</dt><dd>{money(Number(order.shippingUsd))}</dd></div>
            <div className="flex justify-between font-semibold text-white"><dt>Total</dt><dd>{money(Number(order.totalUsd))}</dd></div>
          </dl>
        </section>
        <section>
          <h3 className="hub-label">Ship to</h3>
          <p className="mt-2 leading-relaxed whitespace-pre-line text-white">
            {[order.fullName, order.addressLine1, order.addressLine2, [order.postcode, order.city].filter(Boolean).join(" "), order.region, order.country].filter(Boolean).join("\n")}
          </p>
          <p className="mt-2 text-[var(--hub-text-2)]">
            <a href={`mailto:${order.email}?subject=${encodeURIComponent(`Your STEPPEUM order ${order.reference}`)}`} className="text-[var(--hub-accent)] hover:underline">{order.email}</a>
            {order.phone ? ` · ${order.phone}` : ""}
          </p>
        </section>
        {order.notes && (
          <section>
            <h3 className="hub-label">Customer notes</h3>
            <p className="mt-2 whitespace-pre-line text-white">{order.notes}</p>
          </section>
        )}
        <section className="space-y-3">
          <Field label="Tracking number" hint="Sent to the customer when you mark the order shipped.">
            {(id) => <Input id={id} value={tracking} onChange={(e) => setTracking(e.target.value)} placeholder="e.g. EE123456789MN" disabled={!can("orders.edit")} />}
          </Field>
          <Field label="Staff note (internal)">
            {(id) => <Textarea id={id} rows={3} value={note} onChange={(e) => setNote(e.target.value)} disabled={!can("orders.edit")} />}
          </Field>
        </section>
        <p className="text-xs text-[var(--hub-text-3)]">
          Placed {shortDate(order.createdAt, true)}
          {order.paidAt ? ` · paid ${shortDate(order.paidAt, true)}` : ""}
          {order.shippedAt ? ` · shipped ${shortDate(order.shippedAt, true)}` : ""}
        </p>
      </div>
    </Drawer>
  );
}
