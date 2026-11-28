"use client";

import { KanbanSquare, Plus, Search } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useHub, useSignOutOnExpiry } from "@/components/admin/admin-shell";
import { CRMLeadCard, KanbanColumn, LEAD_STAGES, LeadDrawer, LeadFormModal } from "@/components/hub/crm";
import { Button, EmptyState, ErrorNote, FilterBar, GlassCard, Input, PageHeader, Segmented, Skeleton, label, money, useToast } from "@/components/hub/ui";
import { api } from "@/lib/api";
import type { Lead, LeadStatus, Pipeline } from "@/types/hub";

export default function PipelinePage() {
  const { can } = useHub();
  const toast = useToast();
  const onExpired = useSignOutOnExpiry();
  const [data, setData] = useState<Pipeline | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [scope, setScope] = useState<"all" | "me" | "unassigned">("all");
  const [dragging, setDragging] = useState<Lead | null>(null);
  const [over, setOver] = useState<LeadStatus | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [creating, setCreating] = useState(false);
  const [now] = useState(() => Date.now());

  const load = useCallback(() => {
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (scope !== "all") params.set("assigned", scope);
    api<Pipeline>(`/admin/crm/pipeline?${params}`).then((d) => (setData(d), setError(null)), (e) => (onExpired(e), setError(e.message)));
  }, [q, scope, onExpired]);
  useEffect(() => {
    const t = window.setTimeout(load, q ? 250 : 0);
    return () => window.clearTimeout(t);
  }, [load, q]);

  async function move(lead: Lead, status: LeadStatus) {
    if (lead.status === status || !data) return;
    if (!lead.canEdit) {
      toast("You can only move leads assigned to you.", "critical");
      return;
    }
    // Optimistic: move the card now, roll back if the server says no.
    const before = data;
    const others = data.leads.filter((l) => l.status === status);
    const position = others.length ? Math.min(...others.map((l) => l.position)) - 1 : 0;
    setData({ ...data, leads: data.leads.map((l) => (l.id === lead.id ? { ...l, status, position } : l)) });
    try {
      await api(`/admin/crm/leads/${lead.id}`, { method: "PATCH", body: { status, position } });
      toast(`${lead.name} → ${label(status)}`);
      load();
    } catch (e) {
      setData(before);
      toast(e instanceof Error ? e.message : "Could not move the lead.", "critical");
    }
  }

  const columns = LEAD_STAGES.map((status) => {
    const leads = (data?.leads ?? []).filter((l) => l.status === status).sort((a, b) => a.position - b.position);
    return { status, leads, value: leads.reduce((sum, l) => sum + (l.estimatedValue ?? 0), 0) };
  });
  const openValue = columns.filter((c) => c.status !== "won" && c.status !== "lost").reduce((s, c) => s + c.value, 0);

  return (
    <div>
      <PageHeader
        eyebrow="CRM"
        title="Pipeline"
        description={data ? `${data.leads.length} leads · ${money(openValue)} open pipeline value. Drag cards between stages.` : "Drag leads between stages."}
        actions={can("leads.create") && <Button variant="primary" onClick={() => setCreating(true)}><Plus aria-hidden className="size-4" /> New lead</Button>}
      />
      <FilterBar>
        <label className="relative w-full sm:w-72">
          <span className="sr-only">Search leads</span>
          <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[var(--hub-text-3)]" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, company or email" className="pl-9" />
        </label>
        <Segmented label="Assignment" value={scope} onChange={setScope} options={[{ value: "all", label: "Everyone" }, { value: "me", label: "Mine" }, { value: "unassigned", label: "Unassigned" }]} />
      </FilterBar>
      {error && <ErrorNote message={error} onRetry={load} />}
      {data === null ? (
        <div className="flex gap-4 overflow-hidden">{Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-96 w-72 shrink-0 rounded-[var(--hub-radius)]" />)}</div>
      ) : data.leads.length === 0 && !q && scope === "all" ? (
        <GlassCard>
          <EmptyState icon={KanbanSquare} title="Your pipeline is empty" description="Add your first lead to start tracking deals from first contact to won." action={can("leads.create") && <Button variant="primary" onClick={() => setCreating(true)}>Add a lead</Button>} />
        </GlassCard>
      ) : (
        <div className="hub-scroll -mx-4 flex gap-3 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8" style={{ minHeight: "calc(100svh - 16rem)" }}>
          {columns.map((col) => (
            <KanbanColumn
              key={col.status}
              title={label(col.status)}
              count={col.leads.length}
              value={col.value}
              highlight={over === col.status && dragging?.status !== col.status}
              onDrop={() => {
                if (dragging) void move(dragging, col.status);
                setDragging(null);
                setOver(null);
              }}
            >
              <div onDragEnter={() => setOver(col.status)} className="flex flex-1 flex-col gap-2.5">
                {col.leads.map((lead) => (
                  <CRMLeadCard key={lead.id} lead={lead} now={now} onOpen={() => setOpen(lead.id)} draggable={lead.canEdit} onDragStart={(e) => (e.dataTransfer.setData("text/plain", String(lead.id)), setDragging(lead))} />
                ))}
                {col.leads.length === 0 && <p className="py-6 text-center text-xs text-[var(--hub-text-3)]">Drop leads here</p>}
              </div>
            </KanbanColumn>
          ))}
        </div>
      )}
      <p className="mt-2 text-xs text-[var(--hub-text-3)]">Keyboard: open a card and change its stage from the edit form.</p>
      <LeadDrawer leadId={open} onClose={() => setOpen(null)} onChanged={load} />
      <LeadFormModal open={creating} onClose={() => setCreating(false)} onSaved={load} />
    </div>
  );
}
