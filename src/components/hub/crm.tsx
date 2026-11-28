"use client";

import { CalendarClock, Mail, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { useHub } from "@/components/admin/admin-shell";
import { api, ApiError } from "@/lib/api";
import { cn } from "@/lib/utils";
import type { Customer, Lead, LeadDetail, LeadStatus, Priority } from "@/types/hub";
import {
  ActivityTimeline,
  Badge,
  Button,
  Drawer,
  Field,
  Input,
  Modal,
  PersonSelect,
  PriorityBadge,
  Select,
  StatusBadge,
  Textarea,
  UserAvatar,
  label,
  money,
  relative,
  shortDate,
  useToast,
} from "./ui";

export const LEAD_STAGES: LeadStatus[] = ["new", "contacted", "qualified", "proposal", "negotiation", "won", "lost"];
export const PRIORITIES: Priority[] = ["low", "normal", "high", "urgent"];

const toLocalInput = (iso: string | null) => (iso ? new Date(iso).toISOString().slice(0, 16) : "");
const fromLocalInput = (value: string) => (value ? new Date(value).toISOString() : null);

// --- Cards ---------------------------------------------------------------------------------------

export function CRMLeadCard({ lead, onOpen, now, draggable = false, onDragStart }: { lead: Lead; onOpen: () => void; now: number; draggable?: boolean; onDragStart?: (e: React.DragEvent) => void }) {
  const followUpDue = lead.nextFollowUpAt && new Date(lead.nextFollowUpAt).getTime() < now + 86_400_000;
  return (
    <article
      draggable={draggable}
      onDragStart={onDragStart}
      className={cn("glass glass-interactive cursor-pointer p-3.5", draggable && "active:cursor-grabbing")}
      onClick={onOpen}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onOpen())}
      tabIndex={0}
      aria-label={`${lead.name}, ${label(lead.status)}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-white">{lead.name}</p>
          {lead.company && <p className="truncate text-xs text-[var(--hub-text-3)]">{lead.company}</p>}
        </div>
        {lead.priority !== "normal" && <PriorityBadge priority={lead.priority} />}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="text-sm font-semibold text-[var(--hub-text)] tabular-nums">{lead.estimatedValue ? money(lead.estimatedValue) : <span className="text-[var(--hub-text-3)]">No value</span>}</span>
        {lead.assignee ? <UserAvatar person={lead.assignee} size={24} /> : <span className="text-[0.68rem] text-[var(--hub-text-3)]">Unassigned</span>}
      </div>
      {lead.nextFollowUpAt && (
        <p className={cn("mt-2 inline-flex items-center gap-1 text-[0.7rem]", followUpDue ? "text-amber-200" : "text-[var(--hub-text-3)]")}>
          <CalendarClock aria-hidden className="size-3" /> Follow up {relative(lead.nextFollowUpAt)}
        </p>
      )}
    </article>
  );
}

export function KanbanColumn({ title, count, value, children, onDrop, highlight }: { title: string; count: number; value: number; children: React.ReactNode; onDrop: () => void; highlight: boolean }) {
  return (
    <section
      aria-label={`${title}: ${count} leads`}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        onDrop();
      }}
      className={cn("flex w-72 shrink-0 flex-col rounded-[var(--hub-radius)] border border-[var(--hub-border)] bg-white/[0.02] transition-colors", highlight && "border-[var(--hub-accent)] bg-[#5b7cfa]/[0.06]")}
    >
      <header className="flex items-center justify-between px-3.5 pt-3.5 pb-2">
        <h3 className="text-xs font-semibold tracking-[0.08em] text-[var(--hub-text-2)] uppercase">
          {title} <span className="ml-1 text-[var(--hub-text-3)]">{count}</span>
        </h3>
        <span className="text-xs text-[var(--hub-text-3)] tabular-nums">{value ? money(value) : ""}</span>
      </header>
      <div className="hub-scroll flex min-h-24 flex-1 flex-col gap-2.5 overflow-y-auto px-2.5 pb-3">{children}</div>
    </section>
  );
}

// --- Lead form -----------------------------------------------------------------------------------

export function LeadFormModal({ open, onClose, onSaved, lead }: { open: boolean; onClose: () => void; onSaved: (lead: Lead) => void; lead?: Lead | null }) {
  const { people, me, can } = useHub();
  const toast = useToast();
  const initial = (l?: Lead | null) => ({
      name: l?.name ?? "",
      company: l?.company ?? "",
      email: l?.email ?? "",
      phone: l?.phone ?? "",
      source: l?.source ?? "",
      status: l?.status ?? ("new" as LeadStatus),
      priority: l?.priority ?? ("normal" as Priority),
      assignedTo: l ? l.assignedTo : me.id,
      estimatedValue: l?.estimatedValue?.toString() ?? "",
      notes: l?.notes ?? "",
      nextFollowUpAt: toLocalInput(l?.nextFollowUpAt ?? null),
    });

  const [form, setForm] = useState(() => initial(lead));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [lastKey, setLastKey] = useState(`${open}:${lead?.id}`);
  if (`${open}:${lead?.id}` !== lastKey) {
    setLastKey(`${open}:${lead?.id}`);
    setForm(initial(lead));
    setErrors({});
  }

  async function save() {
    setSaving(true);
    setErrors({});
    const body = {
      ...form,
      company: form.company || null,
      email: form.email || null,
      phone: form.phone || null,
      source: form.source || null,
      notes: form.notes || null,
      estimatedValue: form.estimatedValue ? Number(form.estimatedValue) : null,
      nextFollowUpAt: fromLocalInput(form.nextFollowUpAt),
    };
    try {
      const saved = lead
        ? await api<Lead>(`/admin/crm/leads/${lead.id}`, { method: "PATCH", body })
        : await api<Lead>("/admin/crm/leads", { body });
      toast(lead ? "Lead updated" : "Lead created");
      onSaved(saved);
      onClose();
    } catch (error) {
      if (error instanceof ApiError) {
        setErrors({ ...error.fieldErrors, _form: Object.keys(error.fieldErrors).length ? "" : error.message });
      }
    } finally {
      setSaving(false);
    }
  }

  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => setForm((f) => ({ ...f, [key]: value }));
  const canReassign = can("leads.manage");

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={lead ? `Edit ${lead.name}` : "New lead"}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={save} loading={saving} disabled={!form.name.trim()}>
            {lead ? "Save changes" : "Create lead"}
          </Button>
        </>
      }
    >
      <form className="grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={(e) => (e.preventDefault(), save())}>
        {errors._form && <p role="alert" className="text-sm text-red-300 sm:col-span-2">{errors._form}</p>}
        <Field label="Name" error={errors.name} className="sm:col-span-2">{(id) => <Input id={id} value={form.name} onChange={(e) => set("name", e.target.value)} autoFocus required />}</Field>
        <Field label="Company">{(id) => <Input id={id} value={form.company} onChange={(e) => set("company", e.target.value)} />}</Field>
        <Field label="Source" hint="e.g. Website, Referral, Fair">{(id) => <Input id={id} value={form.source} onChange={(e) => set("source", e.target.value)} />}</Field>
        <Field label="Email" error={errors.email}>{(id) => <Input id={id} type="email" value={form.email} onChange={(e) => set("email", e.target.value)} />}</Field>
        <Field label="Phone">{(id) => <Input id={id} value={form.phone} onChange={(e) => set("phone", e.target.value)} />}</Field>
        <Field label="Stage">{(id) => <Select id={id} value={form.status} onChange={(e) => set("status", e.target.value as LeadStatus)}>{LEAD_STAGES.map((s) => <option key={s} value={s}>{label(s)}</option>)}</Select>}</Field>
        <Field label="Priority">{(id) => <Select id={id} value={form.priority} onChange={(e) => set("priority", e.target.value as Priority)}>{PRIORITIES.map((p) => <option key={p} value={p}>{label(p)}</option>)}</Select>}</Field>
        <Field label="Estimated value (USD)" error={errors.estimatedValue}>{(id) => <Input id={id} type="number" min={0} step="1" value={form.estimatedValue} onChange={(e) => set("estimatedValue", e.target.value)} />}</Field>
        <Field label="Next follow-up">{(id) => <Input id={id} type="datetime-local" value={form.nextFollowUpAt} onChange={(e) => set("nextFollowUpAt", e.target.value)} />}</Field>
        <Field label="Assigned to" hint={canReassign ? undefined : "Only managers can assign leads to other people."} className="sm:col-span-2">
          {(id) => <PersonSelect id={id} people={canReassign ? people : people.filter((p) => p.id === me.id)} value={form.assignedTo} onChange={(v) => set("assignedTo", v)} />}
        </Field>
        <Field label="Notes" className="sm:col-span-2">{(id) => <Textarea id={id} value={form.notes} onChange={(e) => set("notes", e.target.value)} />}</Field>
      </form>
    </Modal>
  );
}

// --- Lead drawer ---------------------------------------------------------------------------------

export function LeadDrawer({ leadId, onClose, onChanged }: { leadId: number | null; onClose: () => void; onChanged: () => void }) {
  const { can } = useHub();
  const toast = useToast();
  const [lead, setLead] = useState<LeadDetail | null>(null);
  const [editing, setEditing] = useState(false);
  const [note, setNote] = useState("");
  const [kind, setKind] = useState<"note" | "call" | "email" | "meeting">("note");

  useEffect(() => {
    if (leadId === null) return;
    let live = true;
    api<LeadDetail>(`/admin/crm/leads/${leadId}`).then((l) => live && setLead(l), () => live && setLead(null));
    return () => {
      live = false;
    };
  }, [leadId]);

  async function reload() {
    if (leadId !== null) setLead(await api<LeadDetail>(`/admin/crm/leads/${leadId}`));
    onChanged();
  }

  async function addNote() {
    if (!lead || !note.trim()) return;
    try {
      await api(`/admin/crm/leads/${lead.id}/activities`, { body: { kind, body: note } });
      setNote("");
      await reload();
    } catch (error) {
      toast(error instanceof Error ? error.message : "Could not add the note.", "critical");
    }
  }

  async function remove() {
    if (!lead || !window.confirm(`Delete lead “${lead.name}”? It's removed from the pipeline; the audit log keeps a record.`)) return;
    await api(`/admin/crm/leads/${lead.id}`, { method: "DELETE" });
    toast("Lead deleted");
    onChanged();
    onClose();
  }

  if (leadId === null) return null;
  return (
    <>
      <Drawer
        open
        onClose={onClose}
        title={lead?.name ?? "Lead"}
        subtitle={lead && <span className="flex flex-wrap items-center gap-2"><StatusBadge status={lead.status} /><PriorityBadge priority={lead.priority} />{lead.company && <span>{lead.company}</span>}</span>}
        footer={
          lead && (
            <>
              {can("leads.delete") && <Button variant="danger" onClick={remove}>Delete</Button>}
              {lead.canEdit && <Button variant="primary" onClick={() => setEditing(true)}>Edit lead</Button>}
            </>
          )
        }
      >
        {!lead ? (
          <p className="text-sm text-[var(--hub-text-3)]">Loading…</p>
        ) : (
          <div className="space-y-6">
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <Info label="Estimated value" value={lead.estimatedValue ? money(lead.estimatedValue) : "—"} />
              <Info label="Assigned to" value={lead.assignee?.name ?? "Unassigned"} />
              <Info label="Source" value={lead.source ?? "—"} />
              <Info label="Created" value={shortDate(lead.createdAt)} />
              <Info label="Last contacted" value={lead.lastContactedAt ? relative(lead.lastContactedAt) : "—"} />
              <Info label="Next follow-up" value={lead.nextFollowUpAt ? shortDate(lead.nextFollowUpAt, true) : "—"} />
            </dl>
            <div className="flex flex-wrap gap-2">
              {lead.email && <a href={`mailto:${lead.email}`} className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--hub-border)] px-3 py-1.5 text-xs text-[var(--hub-text-2)] hover:text-white"><Mail aria-hidden className="size-3.5" />{lead.email}</a>}
              {lead.phone && <a href={`tel:${lead.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--hub-border)] px-3 py-1.5 text-xs text-[var(--hub-text-2)] hover:text-white"><Phone aria-hidden className="size-3.5" />{lead.phone}</a>}
              {lead.customerId && <Badge tone="good">Customer #{lead.customerId}</Badge>}
            </div>
            {lead.notes && <p className="rounded-xl border border-[var(--hub-border)] bg-white/[0.02] p-3 text-sm whitespace-pre-line text-[var(--hub-text-2)]">{lead.notes}</p>}
            {lead.canEdit && (
              <div className="space-y-2">
                <p className="hub-label">Log activity</p>
                <div className="flex gap-2">
                  <Select aria-label="Activity type" value={kind} onChange={(e) => setKind(e.target.value as typeof kind)} className="w-32 shrink-0">
                    <option value="note">Note</option>
                    <option value="call">Call</option>
                    <option value="email">Email</option>
                    <option value="meeting">Meeting</option>
                  </Select>
                  <Input aria-label="Activity details" value={note} onChange={(e) => setNote(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addNote()} placeholder="What happened?" />
                  <Button onClick={addNote} disabled={!note.trim()}>Add</Button>
                </div>
              </div>
            )}
            <div>
              <p className="hub-label mb-3">History</p>
              <ActivityTimeline items={lead.activities.map((a) => ({ id: a.id, title: label(a.kind), detail: a.body, at: a.createdAt, actor: a.actor }))} />
            </div>
          </div>
        )}
      </Drawer>
      <LeadFormModal open={editing} onClose={() => setEditing(false)} lead={lead} onSaved={() => void reload()} />
    </>
  );
}

function Info({ label: text, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-[var(--hub-text-3)]">{text}</dt>
      <dd className="mt-0.5 text-[var(--hub-text)]">{value}</dd>
    </div>
  );
}

// --- Customer form -------------------------------------------------------------------------------

export function CustomerFormModal({ open, onClose, onSaved, customer }: { open: boolean; onClose: () => void; onSaved: (c: Customer) => void; customer?: Customer | null }) {
  const { people } = useHub();
  const toast = useToast();
  const blank = { name: "", email: "", phone: "", company: "", country: "", tags: "", notes: "", assignedTo: null as number | null };
  const fromCustomer = (c?: Customer | null) => (c ? { name: c.name, email: c.email ?? "", phone: c.phone ?? "", company: c.company ?? "", country: c.country ?? "", tags: c.tags.join(", "), notes: c.notes ?? "", assignedTo: c.assignedTo } : blank);
  const [form, setForm] = useState(() => fromCustomer(customer));
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [lastKey, setLastKey] = useState(`${open}:${customer?.id}`);
  if (`${open}:${customer?.id}` !== lastKey) {
    setLastKey(`${open}:${customer?.id}`);
    setForm(fromCustomer(customer));
    setError(null);
  }
  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm((f) => ({ ...f, [k]: v }));

  async function save() {
    setSaving(true);
    setError(null);
    const body = {
      name: form.name,
      email: form.email || null,
      phone: form.phone || null,
      company: form.company || null,
      country: form.country || null,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      notes: form.notes || null,
      assignedTo: form.assignedTo,
    };
    try {
      const saved = customer ? await api<Customer>(`/admin/crm/customers/${customer.id}`, { method: "PATCH", body }) : await api<Customer>("/admin/crm/customers", { body });
      toast(customer ? "Customer updated" : "Customer added");
      onSaved(saved);
      onClose();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not save.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={customer ? `Edit ${customer.name}` : "Add customer"}
      footer={<><Button variant="ghost" onClick={onClose}>Cancel</Button><Button variant="primary" onClick={save} loading={saving} disabled={!form.name.trim()}>{customer ? "Save" : "Add customer"}</Button></>}
    >
      <form className="grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={(e) => (e.preventDefault(), save())}>
        {error && <p role="alert" className="text-sm text-red-300 sm:col-span-2">{error}</p>}
        <Field label="Name" className="sm:col-span-2">{(id) => <Input id={id} value={form.name} onChange={(e) => set("name", e.target.value)} autoFocus />}</Field>
        <Field label="Email">{(id) => <Input id={id} type="email" value={form.email} onChange={(e) => set("email", e.target.value)} />}</Field>
        <Field label="Phone">{(id) => <Input id={id} value={form.phone} onChange={(e) => set("phone", e.target.value)} />}</Field>
        <Field label="Company">{(id) => <Input id={id} value={form.company} onChange={(e) => set("company", e.target.value)} />}</Field>
        <Field label="Country">{(id) => <Input id={id} value={form.country} onChange={(e) => set("country", e.target.value)} />}</Field>
        <Field label="Tags" hint="Comma separated, e.g. VIP, repeat" className="sm:col-span-2">{(id) => <Input id={id} value={form.tags} onChange={(e) => set("tags", e.target.value)} />}</Field>
        <Field label="Account owner" className="sm:col-span-2">{(id) => <PersonSelect id={id} people={people} value={form.assignedTo} onChange={(v) => set("assignedTo", v)} />}</Field>
        <Field label="Notes" className="sm:col-span-2">{(id) => <Textarea id={id} value={form.notes} onChange={(e) => set("notes", e.target.value)} />}</Field>
      </form>
    </Modal>
  );
}
