"use client";

import { ArrowLeft, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useHub } from "@/components/admin/admin-shell";
import { CustomerFormModal } from "@/components/hub/crm";
import { Badge, Button, ErrorNote, GlassCard, Input, PageHeader, Section, Select, Skeleton, StatusBadge, UserAvatar, label, relative, shortDate, useToast } from "@/components/hub/ui";
import { api } from "@/lib/api";
import type { CustomerDetail } from "@/types/hub";

const KIND_LABEL: Record<string, string> = { booking: "Booking", trip_plan: "Trip plan", conversation: "Chat", activity: "Note", lead: "Lead", task: "Task" };

export default function CustomerProfilePage() {
  const { id } = useParams<{ id: string }>();
  const { can } = useHub();
  const router = useRouter();
  const toast = useToast();
  const [customer, setCustomer] = useState<CustomerDetail | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [note, setNote] = useState("");
  const [kind, setKind] = useState("note");

  const load = useCallback(() => {
    api<CustomerDetail>(`/admin/crm/customers/${id}`).then((c) => (setCustomer(c), setError(null)), (e) => setError(e.message));
  }, [id]);
  useEffect(load, [load]);

  async function addNote() {
    if (!note.trim()) return;
    try {
      await api(`/admin/crm/customers/${id}/activities`, { body: { kind, body: note } });
      setNote("");
      load();
    } catch (e) {
      toast(e instanceof Error ? e.message : "Could not add the note.", "critical");
    }
  }

  async function remove() {
    if (!customer || !window.confirm(`Delete ${customer.name}? Their bookings and chats stay; only this CRM profile is removed.`)) return;
    await api(`/admin/crm/customers/${id}`, { method: "DELETE" });
    toast("Customer deleted");
    router.push("/admin/crm/customers");
  }

  if (error) return <ErrorNote message={error} onRetry={load} />;
  if (!customer) return <Skeleton className="h-96 rounded-[var(--hub-radius)]" />;

  return (
    <div>
      <Link href="/admin/crm/customers" className="mb-4 inline-flex items-center gap-1.5 text-sm text-[var(--hub-text-2)] hover:text-white">
        <ArrowLeft aria-hidden className="size-4" /> Customers
      </Link>
      <PageHeader
        eyebrow={`Customer · ${label(customer.source)}`}
        title={customer.name}
        description={customer.company ?? undefined}
        actions={
          <>
            {can("customers.delete") && <Button variant="danger" onClick={remove}>Delete</Button>}
            {can("customers.edit") && <Button variant="primary" onClick={() => setEditing(true)}>Edit</Button>}
          </>
        }
      />
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="space-y-4">
          <GlassCard className="p-5">
            <div className="flex items-center gap-4">
              <UserAvatar person={{ id: customer.id, name: customer.name, avatarUrl: null }} size={56} />
              <div className="min-w-0">
                <p className="truncate text-lg font-medium text-white">{customer.name}</p>
                <p className="text-xs text-[var(--hub-text-3)]">Customer since {shortDate(customer.createdAt)}</p>
              </div>
            </div>
            <div className="mt-5 space-y-2 text-sm">
              {customer.email && <a href={`mailto:${customer.email}`} className="flex items-center gap-2 text-[var(--hub-text-2)] hover:text-white"><Mail aria-hidden className="size-4" />{customer.email}</a>}
              {customer.phone && <a href={`tel:${customer.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 text-[var(--hub-text-2)] hover:text-white"><Phone aria-hidden className="size-4" />{customer.phone}</a>}
              {customer.country && <p className="text-[var(--hub-text-2)]">{customer.country}</p>}
            </div>
            {customer.tags.length > 0 && <div className="mt-4 flex flex-wrap gap-1.5">{customer.tags.map((t) => <Badge key={t} tone="violet">{t}</Badge>)}</div>}
            <dl className="mt-5 grid grid-cols-3 gap-2 text-center">
              {[["Bookings", customer.bookings], ["Trip plans", customer.tripPlans], ["Chats", customer.conversations]].map(([t, v]) => (
                <div key={t} className="rounded-xl border border-[var(--hub-border)] bg-white/[0.02] py-3">
                  <dd className="text-xl font-semibold text-white tabular-nums">{v}</dd>
                  <dt className="text-[0.68rem] text-[var(--hub-text-3)]">{t}</dt>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs text-[var(--hub-text-3)]">Account owner: <span className="text-[var(--hub-text-2)]">{customer.assignee?.name ?? "Unassigned"}</span></p>
          </GlassCard>
          {customer.notes && (
            <Section title="Notes">
              <p className="text-sm whitespace-pre-line text-[var(--hub-text-2)]">{customer.notes}</p>
            </Section>
          )}
          {customer.leads.length > 0 && (
            <Section title="Deals">
              <ul className="space-y-2">
                {customer.leads.map((l) => (
                  <li key={l.id}>
                    <Link href={`/admin/crm/leads?lead=${l.id}`} className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 hover:bg-white/[0.04]">
                      <span className="truncate text-sm text-white">{l.name}</span>
                      <StatusBadge status={l.status} />
                    </Link>
                  </li>
                ))}
              </ul>
            </Section>
          )}
        </div>
        <Section title="Timeline" className="xl:col-span-2">
          {can("customers.edit") && (
            <div className="mb-5 flex gap-2">
              <Select aria-label="Activity type" value={kind} onChange={(e) => setKind(e.target.value)} className="w-32 shrink-0">
                <option value="note">Note</option>
                <option value="call">Call</option>
                <option value="email">Email</option>
                <option value="meeting">Meeting</option>
              </Select>
              <Input aria-label="Note" value={note} onChange={(e) => setNote(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addNote()} placeholder="Add a note, call or meeting…" />
              <Button onClick={addNote} disabled={!note.trim()}>Add</Button>
            </div>
          )}
          {customer.timeline.length === 0 ? (
            <p className="text-sm text-[var(--hub-text-3)]">No activity yet.</p>
          ) : (
            <ol className="relative space-y-3 pl-6 before:absolute before:top-1 before:bottom-1 before:left-[0.4rem] before:w-px before:bg-[var(--hub-border-strong)]">
              {customer.timeline.map((item) => {
                const body = (
                  <div className="rounded-xl border border-[var(--hub-border)] bg-white/[0.02] p-3 transition-colors hover:bg-white/[0.04]">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="neutral">{KIND_LABEL[item.kind] ?? item.kind}</Badge>
                      <span className="text-sm font-medium text-white">{item.title}</span>
                      {item.status && item.kind !== "activity" && <StatusBadge status={item.status} />}
                      <time className="ml-auto text-xs text-[var(--hub-text-3)]" dateTime={item.at}>{relative(item.at)}</time>
                    </div>
                    {item.detail && <p className="mt-1 text-sm whitespace-pre-line text-[var(--hub-text-2)]">{item.detail}</p>}
                    {item.kind === "activity" && item.status && <p className="mt-1 text-xs text-[var(--hub-text-3)]">by {item.status}</p>}
                  </div>
                );
                return (
                  <li key={`${item.kind}-${item.id}`} className="relative">
                    <span aria-hidden className="absolute top-4 -left-[1.15rem] size-2 rounded-full bg-[var(--hub-accent)] ring-4 ring-[#0d1220]" />
                    {item.link ? <Link href={item.link}>{body}</Link> : body}
                  </li>
                );
              })}
            </ol>
          )}
        </Section>
      </div>
      <CustomerFormModal open={editing} onClose={() => setEditing(false)} customer={customer} onSaved={load} />
    </div>
  );
}
