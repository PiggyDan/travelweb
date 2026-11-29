"use client";

import { AlertTriangle, CheckCircle2, Copy, FileText, GraduationCap, Search, ShieldCheck, XCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";
import { useHub, useSignOutOnExpiry } from "@/components/admin/admin-shell";
import {
  Badge,
  Button,
  DataTable,
  Drawer,
  EmptyState,
  FilterBar,
  GlassCard,
  Input,
  PageHeader,
  Segmented,
  Textarea,
  shortDate,
  useToast,
} from "@/components/hub/ui";
import { ApiError, api } from "@/lib/api";
import { usePoll } from "@/lib/use-poll";

/**
 * Business Hub › Education › Course payments (STEPPEUM Learn).
 * Manual bank-transfer verification: staff check the bank statement, then approve (which unlocks the
 * course) or reject. Every rule is enforced by the API (education.view / education.approve).
 */

type OrderStatus = "pending_payment" | "payment_submitted" | "under_verification" | "paid" | "rejected" | "cancelled";

interface OrderRow {
  id: number;
  reference: string;
  customer: { id: number; name: string; email: string };
  courseSlug: string;
  courseTitle: string;
  amount: string;
  currency: string;
  status: OrderStatus;
  createdAt: string;
  submittedAt: string | null;
  submissions: number;
  latestTransferReference: string | null;
  hasReceipt: boolean;
  hasDuplicates: boolean;
  decidedByName: string | null;
  decidedAt: string | null;
}

interface OrderDetail extends OrderRow {
  rejectionReason: string | null;
  cancelledBy: string | null;
  enrolled: boolean;
  otherOrdersSameCourse: string[];
  submissionList: {
    id: number;
    transferReference: string;
    payerName: string | null;
    paidOn: string | null;
    note: string | null;
    hasReceipt: boolean;
    receiptContentType: string | null;
    receiptSize: number | null;
    duplicateOf: string[];
    createdAt: string;
  }[];
  events: { id: number; kind: string; fromStatus: string | null; toStatus: string | null; body: string | null; internal: boolean; actorType: string; actorName: string | null; createdAt: string }[];
}

interface Summary {
  counts: Record<OrderStatus, number>;
  students: number;
  enrollments: number;
}

const STATUS_LABEL: Record<OrderStatus, string> = {
  pending_payment: "Pending payment",
  payment_submitted: "Payment submitted",
  under_verification: "Under verification",
  paid: "Paid",
  rejected: "Rejected",
  cancelled: "Cancelled",
};
const STATUS_TONE: Record<OrderStatus, "accent" | "cyan" | "warn" | "good" | "critical" | "neutral"> = {
  pending_payment: "neutral",
  payment_submitted: "warn",
  under_verification: "cyan",
  paid: "good",
  rejected: "critical",
  cancelled: "neutral",
};
const OPEN: OrderStatus[] = ["pending_payment", "payment_submitted", "under_verification"];

function amount(value: string, currency: string) {
  const n = Number(value);
  return currency === "MNT" ? `₮${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}` : n.toLocaleString("en-US", { style: "currency", currency });
}

function StatusPill({ status }: { status: OrderStatus }) {
  return (
    <Badge tone={STATUS_TONE[status]} dot>
      {STATUS_LABEL[status]}
    </Badge>
  );
}

export default function EducationPage() {
  return (
    <Suspense>
      <Payments />
    </Suspense>
  );
}

function Payments() {
  const params = useSearchParams();
  const onExpired = useSignOutOnExpiry();
  const [filter, setFilter] = useState<string>("open");
  const [q, setQ] = useState(params.get("order") ?? "");
  const [rows, setRows] = useState<OrderRow[] | null>(null);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [activeId, setActiveId] = useState<number | null>(null);

  const load = useCallback(() => {
    const p = new URLSearchParams({ status: q.trim() ? "all" : filter });
    if (q.trim()) p.set("q", q.trim());
    api<OrderRow[]>(`/hub/learn/orders?${p}`).then(setRows, onExpired);
    api<Summary>("/hub/learn/summary").then(setSummary, onExpired);
  }, [filter, q, onExpired]);
  useEffect(() => {
    const t = window.setTimeout(load, q ? 250 : 0);
    return () => window.clearTimeout(t);
  }, [load, q]);
  usePoll(load, 20000);

  const waiting = (summary?.counts.payment_submitted ?? 0) + (summary?.counts.under_verification ?? 0);

  return (
    <div>
      <PageHeader
        eyebrow="Education · Steppeum Learn"
        title="Course payments"
        description="Check each transfer against the bank statement before approving. Approving marks the order Paid and unlocks the course for the student; nothing unlocks a course without it."
      />

      <div className="mb-6 grid gap-3 sm:grid-cols-4">
        <Stat label="Waiting for verification" value={summary ? String(waiting) : "—"} highlight={waiting > 0} />
        <Stat label="Pending payment" value={summary ? String(summary.counts.pending_payment) : "—"} />
        <Stat label="Paid orders" value={summary ? String(summary.counts.paid) : "—"} />
        <Stat label="Students · enrollments" value={summary ? `${summary.students} · ${summary.enrollments}` : "—"} />
      </div>

      <FilterBar>
        <Segmented
          label="Status"
          value={filter}
          onChange={setFilter}
          options={[
            { value: "open", label: "Open" },
            { value: "payment_submitted", label: "Submitted", count: summary?.counts.payment_submitted },
            { value: "under_verification", label: "Verifying", count: summary?.counts.under_verification },
            { value: "paid", label: "Paid" },
            { value: "rejected", label: "Rejected" },
            { value: "cancelled", label: "Cancelled" },
            { value: "all", label: "All" },
          ]}
        />
        <div className="relative ml-auto w-full sm:w-72">
          <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[var(--hub-text-3)]" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Order ref, transfer ref, name, email" aria-label="Search orders" className="pl-9" />
        </div>
      </FilterBar>

      <GlassCard className="p-2 sm:p-3">
        {rows === null ? (
          <p className="p-6 text-sm text-[var(--hub-text-2)]">Loading…</p>
        ) : (
          <DataTable
            caption="Course orders"
            rows={rows}
            rowKey={(r) => r.id}
            onRowClick={(r) => setActiveId(r.id)}
            empty={<EmptyState icon={GraduationCap} title="No orders here" description="Orders appear when students place them on learn.steppeum.com." />}
            columns={[
              {
                key: "ref",
                header: "Order",
                cell: (r) => (
                  <span className="flex items-center gap-2">
                    <span className="font-mono text-white">{r.reference}</span>
                    {r.hasDuplicates && (
                      <span title="Possible duplicate submission">
                        <AlertTriangle aria-label="Possible duplicate" className="size-4 text-amber-300" />
                      </span>
                    )}
                  </span>
                ),
              },
              { key: "customer", header: "Customer", cell: (r) => <span><span className="block text-white">{r.customer.name}</span><span className="text-xs text-[var(--hub-text-3)]">{r.customer.email}</span></span> },
              { key: "course", header: "Course", cell: (r) => r.courseTitle, hideOnMobile: true },
              { key: "amount", header: "Amount", cell: (r) => <span className="tabular-nums">{amount(r.amount, r.currency)}</span> },
              { key: "transfer", header: "Transfer ref", cell: (r) => <span className="font-mono text-xs">{r.latestTransferReference ?? "—"}{r.hasReceipt ? " · receipt" : ""}</span>, hideOnMobile: true },
              { key: "status", header: "Status", cell: (r) => <StatusPill status={r.status} /> },
              { key: "at", header: "Placed", cell: (r) => shortDate(r.createdAt, true), hideOnMobile: true },
            ]}
          />
        )}
      </GlassCard>

      {activeId !== null && <OrderDrawer id={activeId} onClose={() => setActiveId(null)} onChanged={load} />}
    </div>
  );
}

function Stat({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <GlassCard className={highlight ? "p-4 ring-1 ring-amber-300/40" : "p-4"}>
      <p className="text-xs text-[var(--hub-text-3)]">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-white tabular-nums">{value}</p>
    </GlassCard>
  );
}

function OrderDrawer({ id, onClose, onChanged }: { id: number; onClose: () => void; onChanged: () => void }) {
  const { can } = useHub();
  const toast = useToast();
  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [reason, setReason] = useState("");
  const [confirming, setConfirming] = useState(false);
  const canApprove = can("education.approve");

  useEffect(() => {
    api<OrderDetail>(`/hub/learn/orders/${id}`).then(setOrder, (e: Error) => setError(e.message));
  }, [id]);

  async function act(action: string, body?: unknown) {
    setBusy(action);
    setError(null);
    try {
      const next = await api<OrderDetail>(`/hub/learn/orders/${id}/${action}`, { method: "POST", body: body ?? {} });
      setOrder(next);
      onChanged();
      setConfirming(false);
      setReason("");
      setNote("");
      toast(
        action === "approve" ? `${next.reference} approved: course unlocked for ${next.customer.name}` : action === "reject" ? `${next.reference} rejected` : action === "notes" ? "Note added" : "Updated",
        action === "reject" ? "info" : "good",
      );
    } catch (e) {
      const message = e instanceof ApiError ? e.message : String(e);
      setError(message);
      if (e instanceof ApiError && e.status === 409) api<OrderDetail>(`/hub/learn/orders/${id}`).then(setOrder, () => undefined);
    } finally {
      setBusy(null);
    }
  }

  const open = order ? OPEN.includes(order.status) : false;

  return (
    <Drawer
      open
      onClose={onClose}
      title={order ? order.reference : "Order"}
      subtitle={order ? <StatusPill status={order.status} /> : undefined}
      footer={
        order && open && canApprove ? (
          <>
            {order.status !== "under_verification" && (
              <Button onClick={() => act("verify")} loading={busy === "verify"}>
                <ShieldCheck className="size-4" aria-hidden /> Start verification
              </Button>
            )}
            {confirming ? (
              <Button variant="primary" onClick={() => act("approve", note.trim() ? { note: note.trim() } : {})} loading={busy === "approve"}>
                <CheckCircle2 className="size-4" aria-hidden /> Yes, the money is in the account
              </Button>
            ) : (
              <Button variant="primary" onClick={() => setConfirming(true)}>
                <CheckCircle2 className="size-4" aria-hidden /> Approve payment
              </Button>
            )}
          </>
        ) : undefined
      }
    >
      {error && <p role="alert" className="mb-4 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</p>}
      {!order ? (
        <p className="text-sm text-[var(--hub-text-2)]">Loading…</p>
      ) : (
        <div className="space-y-6 text-sm">
          {confirming && (
            <p className="rounded-xl border border-amber-300/30 bg-amber-400/10 px-4 py-3 text-amber-100">
              Approve only after you have seen <strong>{amount(order.amount, order.currency)}</strong> with reference <strong className="font-mono">{order.reference}</strong> arrive in the bank account. This unlocks the course immediately.{" "}
              <button type="button" className="underline" onClick={() => setConfirming(false)}>
                Cancel
              </button>
            </p>
          )}

          <dl className="grid grid-cols-[8rem_1fr] gap-x-4 gap-y-2">
            <dt className="text-[var(--hub-text-3)]">Customer</dt>
            <dd className="text-white">
              {order.customer.name}
              <span className="block text-xs text-[var(--hub-text-3)]">{order.customer.email}</span>
            </dd>
            <dt className="text-[var(--hub-text-3)]">Course</dt>
            <dd className="text-white">{order.courseTitle}</dd>
            <dt className="text-[var(--hub-text-3)]">Amount</dt>
            <dd className="font-semibold text-white tabular-nums">{amount(order.amount, order.currency)}</dd>
            <dt className="text-[var(--hub-text-3)]">Reference</dt>
            <dd>
              <CopyText value={order.reference} />
            </dd>
            <dt className="text-[var(--hub-text-3)]">Placed</dt>
            <dd>{shortDate(order.createdAt, true)}</dd>
            {order.submittedAt && (
              <>
                <dt className="text-[var(--hub-text-3)]">Submitted</dt>
                <dd>{shortDate(order.submittedAt, true)}</dd>
              </>
            )}
            {order.decidedByName && (
              <>
                <dt className="text-[var(--hub-text-3)]">{order.status === "rejected" ? "Rejected by" : "Approved by"}</dt>
                <dd className="text-white">
                  {order.decidedByName} · {shortDate(order.decidedAt, true)}
                </dd>
              </>
            )}
            {order.rejectionReason && (
              <>
                <dt className="text-[var(--hub-text-3)]">Reason</dt>
                <dd>{order.rejectionReason}</dd>
              </>
            )}
            <dt className="text-[var(--hub-text-3)]">Course access</dt>
            <dd>{order.enrolled ? <Badge tone="good">Enrolled</Badge> : <Badge tone="neutral">Not enrolled</Badge>}</dd>
          </dl>

          {order.otherOrdersSameCourse.length > 0 && (
            <p className="flex gap-2 rounded-xl border border-amber-300/25 bg-amber-400/10 px-4 py-3 text-amber-100">
              <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden /> This customer has other orders for this course: {order.otherOrdersSameCourse.join(", ")}
            </p>
          )}

          <section>
            <h3 className="mb-2 font-semibold text-white">Payment submissions</h3>
            {order.submissionList.length === 0 ? (
              <p className="text-[var(--hub-text-2)]">The customer hasn&apos;t sent payment details yet.</p>
            ) : (
              <ul className="space-y-3">
                {order.submissionList.map((s) => (
                  <li key={s.id} className="rounded-xl border border-[var(--hub-border)] bg-white/[0.03] p-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-white">{s.transferReference}</span>
                      <span className="ml-auto text-xs text-[var(--hub-text-3)]">{shortDate(s.createdAt, true)}</span>
                    </div>
                    <p className="mt-1 text-[var(--hub-text-2)]">
                      {[s.payerName && `Payer: ${s.payerName}`, s.paidOn && `Paid on ${s.paidOn}`].filter(Boolean).join(" · ") || "No payer name or date given"}
                    </p>
                    {s.note && <p className="mt-1 text-[var(--hub-text-2)]">“{s.note}”</p>}
                    {s.duplicateOf.length > 0 && (
                      <p className="mt-2 flex gap-2 text-amber-200">
                        <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden /> Same transfer reference or receipt file also used on: {s.duplicateOf.join(", ")}
                      </p>
                    )}
                    {s.hasReceipt && <Receipt id={s.id} contentType={s.receiptContentType} size={s.receiptSize} />}
                  </li>
                ))}
              </ul>
            )}
          </section>

          {open && canApprove && (
            <section>
              <h3 className="mb-2 font-semibold text-white">Reject payment</h3>
              <Textarea rows={2} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Reason shown to the customer, e.g. No transfer with this reference has arrived." maxLength={2000} />
              <div className="mt-2 flex gap-2">
                <Button variant="danger" size="sm" disabled={!reason.trim()} loading={busy === "reject"} onClick={() => act("reject", { reason: reason.trim() })}>
                  <XCircle className="size-4" aria-hidden /> Reject
                </Button>
                <Button size="sm" disabled={!reason.trim()} loading={busy === "cancel"} onClick={() => act("cancel", { reason: reason.trim() })}>
                  Cancel order
                </Button>
              </div>
            </section>
          )}

          <section>
            <h3 className="mb-2 font-semibold text-white">Internal note</h3>
            <Textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Visible to staff only" maxLength={2000} />
            <Button size="sm" className="mt-2" disabled={!note.trim()} loading={busy === "notes"} onClick={() => act("notes", { text: note.trim() })}>
              Add note
            </Button>
          </section>

          <section>
            <h3 className="mb-2 font-semibold text-white">History</h3>
            <ol className="space-y-2">
              {order.events.map((e) => (
                <li key={e.id} className="flex gap-3">
                  <span className="w-28 shrink-0 text-xs text-[var(--hub-text-3)]">{shortDate(e.createdAt, true)}</span>
                  <span className="text-[var(--hub-text-2)]">
                    {e.internal && <Badge tone="violet" className="mr-1.5">Internal</Badge>}
                    {e.toStatus && <span className="text-white">{STATUS_LABEL[e.toStatus as OrderStatus] ?? e.toStatus}</span>}
                    {e.toStatus && e.body ? " · " : ""}
                    {e.body}
                    <span className="text-xs text-[var(--hub-text-3)]"> · {e.actorName ?? e.actorType}</span>
                  </span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      )}
    </Drawer>
  );
}

function Receipt({ id, contentType, size }: { id: number; contentType: string | null; size: number | null }) {
  const src = `/api/hub/learn/receipts/${id}`;
  const kb = size ? `${Math.round(size / 1024)} KB` : "";
  if (contentType === "application/pdf") {
    return (
      <a href={src} className="mt-2 inline-flex items-center gap-2 text-[var(--hub-accent)] hover:underline">
        <FileText className="size-4" aria-hidden /> Download PDF receipt {kb && `(${kb})`}
      </a>
    );
  }
  return (
    <a href={src} target="_blank" rel="noopener" className="mt-2 block">
      {/* eslint-disable-next-line @next/next/no-img-element -- private, authenticated receipt; not for next/image */}
      <img src={src} alt="Payment receipt uploaded by the customer" className="max-h-80 rounded-lg border border-[var(--hub-border)] object-contain" />
      <span className="mt-1 block text-xs text-[var(--hub-text-3)]">Open full size {kb && `· ${kb}`}</span>
    </a>
  );
}

function CopyText({ value }: { value: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="font-mono text-white">{value}</span>
      <button type="button" aria-label={`Copy ${value}`} className="text-[var(--hub-text-3)] hover:text-white" onClick={() => void navigator.clipboard?.writeText(value)}>
        <Copy className="size-3.5" />
      </button>
    </span>
  );
}
