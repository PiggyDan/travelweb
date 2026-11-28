"use client";

import { AlertOctagon, Headphones, Search, StickyNote, Tag } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";
import { AdminChat } from "@/components/admin/admin-chat";
import { useHub, useSignOutOnExpiry } from "@/components/admin/admin-shell";
import { PRIORITIES } from "@/components/hub/crm";
import {
  Badge,
  Button,
  EmptyState,
  FilterBar,
  GlassCard,
  Input,
  PersonSelect,
  PriorityBadge,
  Segmented,
  Select,
  StatusBadge,
  UserAvatar,
  label,
  relative,
  useToast,
} from "@/components/hub/ui";
import { PageHeader } from "@/components/hub/ui";
import { api } from "@/lib/api";
import { usePoll } from "@/lib/use-poll";
import { cn } from "@/lib/utils";
import type { Priority, SupportNote, SupportStatus, Ticket } from "@/types/hub";

const STATUSES: SupportStatus[] = ["new", "open", "waiting_staff", "waiting_customer", "resolved"];

export default function SupportPage() {
  return (
    <Suspense>
      <Support />
    </Suspense>
  );
}

function Support() {
  const params = useSearchParams();
  const onExpired = useSignOutOnExpiry();
  const [status, setStatus] = useState<string>("open_all");
  const [assigned, setAssigned] = useState("");
  const [priority, setPriority] = useState("");
  const [escalated, setEscalated] = useState(false);
  const [q, setQ] = useState("");
  const [tickets, setTickets] = useState<Ticket[] | null>(null);
  const [activeId, setActiveId] = useState<number | null>(params.get("c") ? Number(params.get("c")) : null);

  const load = useCallback(() => {
    const p = new URLSearchParams({ status });
    if (assigned) p.set("assigned", assigned);
    if (priority) p.set("priority", priority);
    if (escalated) p.set("escalated", "true");
    if (q.trim()) p.set("q", q.trim());
    api<Ticket[]>(`/admin/support/tickets?${p}`).then(setTickets, onExpired);
  }, [status, assigned, priority, escalated, q, onExpired]);
  useEffect(() => {
    const t = window.setTimeout(load, q ? 250 : 0);
    return () => window.clearTimeout(t);
  }, [load, q]);
  usePoll(load, 12000);

  const active = tickets?.find((t) => t.conversationId === activeId) ?? null;

  return (
    <div>
      <PageHeader eyebrow="Work" title="Customer Support" description="Website conversations with travellers. Replying takes over from the AI assistant; internal notes never reach the customer." />
      <FilterBar>
        <Segmented
          label="Status"
          value={status}
          onChange={setStatus}
          options={[{ value: "open_all", label: "All open" }, ...STATUSES.map((s) => ({ value: s, label: label(s.replace("waiting_", "waiting on ")) }))]}
        />
        <Select aria-label="Assignment" value={assigned} onChange={(e) => setAssigned(e.target.value)} className="w-auto">
          <option value="">Anyone</option>
          <option value="me">Assigned to me</option>
          <option value="unassigned">Unassigned</option>
        </Select>
        <Select aria-label="Priority" value={priority} onChange={(e) => setPriority(e.target.value)} className="w-auto">
          <option value="">Any priority</option>
          {PRIORITIES.map((p) => <option key={p} value={p}>{label(p)}</option>)}
        </Select>
        <label className="inline-flex items-center gap-2 text-xs text-[var(--hub-text-2)]">
          <input type="checkbox" checked={escalated} onChange={(e) => setEscalated(e.target.checked)} className="accent-[#5b7cfa]" /> Escalated
        </label>
        <label className="relative ml-auto w-full sm:w-60">
          <span className="sr-only">Search conversations</span>
          <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[var(--hub-text-3)]" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, email or message" className="pl-9" />
        </label>
      </FilterBar>
      <div className="grid h-[calc(100svh-17rem)] min-h-[34rem] grid-cols-1 gap-4 lg:grid-cols-[21rem_1fr]">
        <GlassCard className={cn("flex min-h-0 flex-col", active && "hidden lg:flex")}>
          <ul className="hub-scroll flex-1 overflow-y-auto p-2" aria-label="Conversations">
            {tickets === null && <li className="p-4 text-sm text-[var(--hub-text-3)]">Loading…</li>}
            {tickets?.length === 0 && <li><EmptyState icon={Headphones} title="Inbox zero" description="No conversations match these filters." /></li>}
            {tickets?.map((t) => (
              <li key={t.conversationId}>
                <button
                  type="button"
                  onClick={() => setActiveId(t.conversationId)}
                  aria-current={t.conversationId === activeId ? "true" : undefined}
                  className={cn("w-full rounded-xl px-3 py-3 text-left transition-colors", t.conversationId === activeId ? "bg-white/[0.08]" : "hover:bg-white/[0.04]")}
                >
                  <div className="flex items-center gap-2">
                    <span className={cn("flex-1 truncate text-sm", t.unreadCount ? "font-semibold text-white" : "text-[var(--hub-text)]")}>{t.customerName}</span>
                    {t.escalated && <AlertOctagon aria-label="Escalated" className="size-3.5 text-red-300" />}
                    <time className="text-[0.68rem] text-[var(--hub-text-3)]">{relative(t.lastMessageAt)}</time>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-[var(--hub-text-3)]">{t.lastMessage?.body ?? "No messages"}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    <StatusBadge status={t.status} />
                    {t.priority !== "normal" && <PriorityBadge priority={t.priority} />}
                    {t.unreadCount > 0 && <Badge tone="accent">{t.unreadCount} new</Badge>}
                    {t.aiEnabled && <Badge tone="violet">AI</Badge>}
                    {t.assignee && <span className="ml-auto"><UserAvatar person={t.assignee} size={20} /></span>}
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </GlassCard>
        {active ? (
          <TicketView key={active.conversationId} ticket={active} onBack={() => setActiveId(null)} onChanged={load} />
        ) : (
          <GlassCard className="hidden items-center justify-center lg:flex">
            <EmptyState icon={Headphones} title="Select a conversation" description="Pick a conversation to read it, reply, assign it or leave an internal note." />
          </GlassCard>
        )}
      </div>
    </div>
  );
}

function TicketView({ ticket, onBack, onChanged }: { ticket: Ticket; onBack: () => void; onChanged: () => void }) {
  const { people, can, me } = useHub();
  const toast = useToast();
  const [notes, setNotes] = useState<SupportNote[]>([]);
  const [note, setNote] = useState("");
  const [labelInput, setLabelInput] = useState("");
  const editable = can("support.edit");

  const loadNotes = useCallback(() => {
    api<SupportNote[]>(`/admin/support/tickets/${ticket.conversationId}/notes`).then(setNotes, () => {});
  }, [ticket.conversationId]);
  useEffect(loadNotes, [loadNotes]);

  async function update(body: Record<string, unknown>, message?: string) {
    try {
      await api(`/admin/support/tickets/${ticket.conversationId}`, { method: "PATCH", body });
      if (message) toast(message);
      onChanged();
    } catch (e) {
      toast(e instanceof Error ? e.message : "Could not update.", "critical");
    }
  }
  async function addNote() {
    if (!note.trim()) return;
    await api(`/admin/support/tickets/${ticket.conversationId}/notes`, { body: { body: note } });
    setNote("");
    loadNotes();
  }

  return (
    <div className="grid min-h-0 grid-cols-1 gap-4 xl:grid-cols-[1fr_18rem]">
      <GlassCard className="flex min-h-0 flex-col overflow-hidden">
        <header className="flex items-center gap-3 border-b border-[var(--hub-border)] px-4 py-3">
          <button type="button" onClick={onBack} className="text-sm text-[var(--hub-text-2)] lg:hidden">←</button>
          <div className="min-w-0 flex-1">
            <h2 className="truncate font-medium text-white">{ticket.customerName}</h2>
            <p className="truncate text-xs text-[var(--hub-text-3)]">{ticket.customerEmail}{ticket.tripReference ? ` · trip plan ${ticket.tripReference}` : ""}</p>
          </div>
          <StatusBadge status={ticket.status} />
        </header>
        <AdminChat conversationId={ticket.conversationId} onActivity={onChanged} className="min-h-0 flex-1" />
      </GlassCard>
      <GlassCard className="hub-scroll space-y-5 overflow-y-auto p-4 text-sm">
        <div>
          <p className="hub-label">Status</p>
          <Select aria-label="Status" value={ticket.status} disabled={!editable} onChange={(e) => update({ status: e.target.value }, `Marked ${label(e.target.value)}`)}>
            {STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}
          </Select>
        </div>
        <div>
          <p className="hub-label">Priority</p>
          <Select aria-label="Priority" value={ticket.priority} disabled={!editable} onChange={(e) => update({ priority: e.target.value as Priority })}>
            {PRIORITIES.map((p) => <option key={p} value={p}>{label(p)}</option>)}
          </Select>
        </div>
        <div>
          <p className="hub-label">Assigned to</p>
          <PersonSelect people={can("support.manage") ? people : people.filter((p) => p.id === me.id)} value={ticket.assigneeId} disabled={!editable} onChange={(id) => update({ assigneeId: id }, "Assignment updated")} />
        </div>
        <div>
          <p className="hub-label">Labels</p>
          <div className="mb-2 flex flex-wrap gap-1.5">
            {ticket.labels.map((l) => (
              <button key={l} type="button" disabled={!editable} onClick={() => update({ labels: ticket.labels.filter((x) => x !== l) })} className="rounded-full" title="Remove label">
                <Badge tone="cyan"><Tag aria-hidden className="size-3" />{l} ×</Badge>
              </button>
            ))}
            {ticket.labels.length === 0 && <span className="text-xs text-[var(--hub-text-3)]">No labels</span>}
          </div>
          {editable && (
            <form className="flex gap-2" onSubmit={(e) => (e.preventDefault(), labelInput.trim() && update({ labels: [...ticket.labels, labelInput.trim()] }), setLabelInput(""))}>
              <Input aria-label="Add label" value={labelInput} onChange={(e) => setLabelInput(e.target.value)} placeholder="visa, refund…" className="min-h-9" />
              <Button size="sm" type="submit">Add</Button>
            </form>
          )}
        </div>
        {editable && (
          <Button variant={ticket.escalated ? "secondary" : "danger"} className="w-full" onClick={() => update({ escalated: !ticket.escalated }, ticket.escalated ? "Escalation cleared" : "Escalated to support managers")}>
            <AlertOctagon aria-hidden className="size-4" /> {ticket.escalated ? "Clear escalation" : "Escalate"}
          </Button>
        )}
        <div>
          <p className="hub-label flex items-center gap-1.5"><StickyNote aria-hidden className="size-3" /> Internal notes</p>
          <ul className="mb-3 space-y-2">
            {notes.map((n) => (
              <li key={n.id} className="rounded-lg border border-amber-300/15 bg-amber-300/[0.05] p-2.5">
                <p className="whitespace-pre-wrap text-[var(--hub-text)]">{n.body}</p>
                <p className="mt-1 text-[0.68rem] text-[var(--hub-text-3)]">{n.author?.name} · {relative(n.createdAt)}</p>
              </li>
            ))}
            {notes.length === 0 && <li className="text-xs text-[var(--hub-text-3)]">Only staff can see notes.</li>}
          </ul>
          {editable && (
            <div className="flex gap-2">
              <Input aria-label="Internal note" value={note} onChange={(e) => setNote(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addNote()} placeholder="Note for colleagues…" className="min-h-9" />
              <Button size="sm" onClick={addNote} disabled={!note.trim()}>Add</Button>
            </div>
          )}
        </div>
      </GlassCard>
    </div>
  );
}
