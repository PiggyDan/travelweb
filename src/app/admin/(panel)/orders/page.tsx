"use client";

import { ClipboardList, Search, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";
import { useHub, useSignOutOnExpiry } from "@/components/admin/admin-shell";
import {
  Badge,
  Button,
  DataTable,
  Drawer,
  EmptyState,
  ErrorNote,
  Field,
  FilterBar,
  GlassCard,
  Input,
  LoadingRows,
  PageHeader,
  PersonSelect,
  Segmented,
  Select,
  StatusBadge,
  Textarea,
  label,
  money,
  relative,
  shortDate,
  useToast,
} from "@/components/hub/ui";
import { api } from "@/lib/api";
import type { Order, OrderStatus } from "@/types/hub";

const STATUSES: OrderStatus[] = ["requested", "contacted", "confirmed", "declined", "cancelled"];

export default function OrdersPage() {
  return (
    <Suspense>
      <OrdersForKind />
    </Suspense>
  );
}

/** Re-mounts when the menu switches between "Orders" and "Art orders" (?kind=art). */
function OrdersForKind() {
  const kind = useSearchParams().get("kind") ?? "";
  return <Orders key={kind} />;
}

function Orders() {
  const { badges, refresh } = useHub();
  const params = useSearchParams();
  const onExpired = useSignOutOnExpiry();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [status, setStatus] = useState<string>(params.get("status") ?? "all");
  const [kind, setKind] = useState(params.get("kind") ?? "");
  const [attention, setAttention] = useState(params.get("attention") === "1");
  const [rows, setRows] = useState<Order[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [openId, setOpenId] = useState<number | null>(params.get("booking") ? Number(params.get("booking")) : null);

  const load = useCallback(() => {
    const p = new URLSearchParams();
    if (q.trim()) p.set("q", q.trim());
    if (status !== "all") p.set("status", status);
    if (kind) p.set("kind", kind);
    if (attention) p.set("attention", "true");
    api<Order[]>(`/admin/orders?${p}`).then((r) => (setRows(r), setError(null)), (e) => (onExpired(e), setError(e.message)));
  }, [q, status, kind, attention, onExpired]);
  useEffect(() => {
    const t = window.setTimeout(load, q ? 250 : 0);
    return () => window.clearTimeout(t);
  }, [load, q]);

  const open = rows?.find((r) => r.id === openId) ?? null;

  return (
    <div>
      <PageHeader
        eyebrow="Shop"
        title="Orders"
        description="Booking requests from the website. Nothing is reserved or charged until you confirm it."
        actions={<Link href="/admin/trip-plans" className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[var(--hub-border-strong)] bg-white/[0.04] px-4 text-sm text-[var(--hub-text)] hover:bg-white/[0.08]"><ClipboardList aria-hidden className="size-4" /> Trip plans {badges.tripPlans > 0 && <Badge tone="accent">{badges.tripPlans} new</Badge>}</Link>}
      />
      <FilterBar>
        <label className="relative w-full sm:w-64">
          <span className="sr-only">Search orders</span>
          <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[var(--hub-text-3)]" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Reference, name, email or item" className="pl-9" />
        </label>
        <Segmented label="Status" value={status} onChange={setStatus} options={[{ value: "all", label: "All" }, ...STATUSES.map((s) => ({ value: s, label: label(s) }))]} />
        <Select aria-label="Type" value={kind} onChange={(e) => setKind(e.target.value)} className="w-auto">
          <option value="">All types</option>
          {["tour", "stay", "transfer", "experience", "enquiry", "art", "rental"].map((k) => <option key={k} value={k}>{label(k)}</option>)}
        </Select>
        <label className="inline-flex items-center gap-2 text-xs text-[var(--hub-text-2)]">
          <input type="checkbox" checked={attention} onChange={(e) => setAttention(e.target.checked)} className="accent-[#5b7cfa]" />
          Waiting over 24h
        </label>
      </FilterBar>
      {error && <ErrorNote message={error} onRetry={load} />}
      <GlassCard>
        {rows === null ? (
          <LoadingRows />
        ) : (
          <DataTable
            caption="Orders"
            rows={rows}
            rowKey={(r) => r.id}
            onRowClick={(r) => setOpenId(r.id)}
            empty={<EmptyState icon={ShoppingBag} title="No orders match" description="Booking requests from the website's tour, stay, transfer and experience pages appear here." />}
            columns={[
              { key: "ref", header: "Order", cell: (r) => <><p className="font-medium text-white">{r.itemTitle ?? label(r.kind)}</p><p className="text-xs text-[var(--hub-text-3)]">{r.reference} · {label(r.kind)}</p></> },
              { key: "customer", header: "Customer", cell: (r) => <><p className="text-[var(--hub-text)]">{r.fullName}</p><p className="text-xs text-[var(--hub-text-3)]">{r.email}</p></>, hideOnMobile: true },
              { key: "dates", header: "Dates", cell: (r) => <span className="text-[var(--hub-text-2)]">{r.startDate ? shortDate(r.startDate) : "Flexible"}</span>, hideOnMobile: true },
              { key: "pax", header: "Guests", cell: (r) => <span className="tabular-nums">{r.adults + r.children}</span>, hideOnMobile: true },
              { key: "amount", header: "Paid", cell: (r) => <span className="tabular-nums">{r.currency ? money(r.paidAmount, r.currency) : "—"}</span>, hideOnMobile: true },
              { key: "status", header: "Status", cell: (r) => <span className="flex flex-wrap items-center gap-1.5"><StatusBadge status={r.status} />{r.needsAttention && <Badge tone="warn">24h+</Badge>}</span> },
              { key: "received", header: "Received", cell: (r) => <span className="text-[var(--hub-text-3)]">{relative(r.createdAt)}</span> },
            ]}
          />
        )}
      </GlassCard>
      {open && <OrderDrawer order={open} onClose={() => setOpenId(null)} onSaved={() => (load(), refresh())} />}
    </div>
  );
}

function OrderDrawer({ order, onClose, onSaved }: { order: Order; onClose: () => void; onSaved: () => void }) {
  const { can, people } = useHub();
  const toast = useToast();
  const [status, setStatus] = useState<OrderStatus>(order.status);
  const [notes, setNotes] = useState(order.adminNotes ?? "");
  const [assignee, setAssignee] = useState<number | null>(order.assignedTo);
  const [quoted, setQuoted] = useState(order.quotedAmount?.toString() ?? "");
  const [paid, setPaid] = useState(order.paidAmount?.toString() ?? "");
  const [saving, setSaving] = useState(false);
  const editable = can("orders.edit");
  const money_ = can("financial.edit");

  async function save() {
    setSaving(true);
    const body: Record<string, unknown> = {};
    if (status !== order.status) body.status = status;
    if (notes !== (order.adminNotes ?? "")) body.adminNotes = notes || null;
    if (assignee !== order.assignedTo) body.assignedTo = assignee;
    if (money_ && quoted !== (order.quotedAmount?.toString() ?? "")) body.quotedAmount = quoted ? Number(quoted) : null;
    if (money_ && paid !== (order.paidAmount?.toString() ?? "")) body.paidAmount = paid ? Number(paid) : null;
    try {
      await api(`/admin/orders/${order.id}`, { method: "PATCH", body });
      toast(`${order.reference} saved`);
      onSaved();
      onClose();
    } catch (e) {
      toast(e instanceof Error ? e.message : "Could not save.", "critical");
    } finally {
      setSaving(false);
    }
  }

  const details = Object.entries(order.details ?? {}).filter(([, v]) => v !== null && v !== "" && typeof v !== "object");
  return (
    <Drawer
      open
      onClose={onClose}
      title={order.itemTitle ?? label(order.kind)}
      subtitle={<span className="flex flex-wrap items-center gap-2"><StatusBadge status={order.status} /><span>{order.reference}</span><span>· received {relative(order.createdAt)}</span></span>}
      footer={editable && <><Button variant="ghost" onClick={onClose}>Close</Button><Button variant="primary" onClick={save} loading={saving}>Save</Button></>}
    >
      <div className="space-y-6 text-sm">
        <dl className="grid grid-cols-2 gap-4">
          {[
            ["Customer", order.fullName],
            ["Email", order.email],
            ["Phone", order.phone ?? "—"],
            ["Country", order.country ?? "—"],
            ["Dates", order.startDate ? `${shortDate(order.startDate)}${order.endDate ? ` – ${shortDate(order.endDate)}` : ""}` : "Flexible"],
            ["Guests", `${order.adults} adults${order.children ? `, ${order.children} children` : ""}`],
            ["Language", order.locale?.toUpperCase() ?? "—"],
            ["Type", label(order.kind)],
            ...details.map(([k, v]) => [label(k.replace(/([A-Z])/g, "_$1").toLowerCase()), String(v)]),
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs text-[var(--hub-text-3)]">{k}</dt>
              <dd className="mt-0.5 break-words text-[var(--hub-text)]">{v}</dd>
            </div>
          ))}
        </dl>
        {order.message && <p className="rounded-xl border border-[var(--hub-border)] bg-white/[0.02] p-3 whitespace-pre-line text-[var(--hub-text-2)]">“{order.message}”</p>}
        {editable ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Status" hint={can("orders.approve") ? undefined : "Confirming needs approval rights."}>
              {(id) => (
                <Select id={id} value={status} onChange={(e) => setStatus(e.target.value as OrderStatus)}>
                  {STATUSES.map((s) => <option key={s} value={s} disabled={s === "confirmed" && !can("orders.approve")}>{label(s)}</option>)}
                </Select>
              )}
            </Field>
            <Field label="Handled by">{(id) => <PersonSelect id={id} people={people} value={assignee} onChange={setAssignee} />}</Field>
            {can("financial.view") && (
              <>
                <Field label="Quoted (USD)" hint={money_ ? undefined : "View only"}>{(id) => <Input id={id} type="number" min={0} value={quoted} onChange={(e) => setQuoted(e.target.value)} disabled={!money_} />}</Field>
                <Field label="Paid (USD)" hint="Counts toward sales">{(id) => <Input id={id} type="number" min={0} value={paid} onChange={(e) => setPaid(e.target.value)} disabled={!money_} />}</Field>
              </>
            )}
            <Field label="Internal notes" className="sm:col-span-2">{(id) => <Textarea id={id} value={notes} onChange={(e) => setNotes(e.target.value)} />}</Field>
          </div>
        ) : (
          order.adminNotes && <p className="text-[var(--hub-text-2)]">{order.adminNotes}</p>
        )}
        <a href={`mailto:${order.email}?subject=${encodeURIComponent(`Your STEPPEUM request ${order.reference}`)}`} className="inline-flex text-sm text-[var(--hub-accent)] hover:underline">
          Email {order.fullName.split(" ")[0]}
        </a>
      </div>
    </Drawer>
  );
}
