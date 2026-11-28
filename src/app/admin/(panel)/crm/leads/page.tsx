"use client";

import { Briefcase, Plus, Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";
import { useHub, useSignOutOnExpiry } from "@/components/admin/admin-shell";
import { LEAD_STAGES, LeadDrawer, LeadFormModal, PRIORITIES } from "@/components/hub/crm";
import {
  Button,
  DataTable,
  EmptyState,
  ErrorNote,
  FilterBar,
  GlassCard,
  Input,
  LoadingRows,
  PageHeader,
  PriorityBadge,
  Select,
  StatusBadge,
  UserAvatar,
  label,
  money,
  relative,
  shortDate,
} from "@/components/hub/ui";
import { api } from "@/lib/api";
import type { Lead } from "@/types/hub";

export default function LeadsPage() {
  return (
    <Suspense>
      <Leads />
    </Suspense>
  );
}

function Leads() {
  const { can } = useHub();
  const params = useSearchParams();
  const onExpired = useSignOutOnExpiry();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [assigned, setAssigned] = useState("");
  const [sort, setSort] = useState("created");
  const [rows, setRows] = useState<Lead[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState<number | null>(params.get("lead") ? Number(params.get("lead")) : null);
  const [creating, setCreating] = useState(false);

  const load = useCallback(() => {
    const p = new URLSearchParams({ sort });
    if (q.trim()) p.set("q", q.trim());
    if (status) p.set("status", status);
    if (priority) p.set("priority", priority);
    if (assigned) p.set("assigned", assigned);
    api<Lead[]>(`/admin/crm/leads?${p}`).then((r) => (setRows(r), setError(null)), (e) => (onExpired(e), setError(e.message)));
  }, [q, status, priority, assigned, sort, onExpired]);
  useEffect(() => {
    const t = window.setTimeout(load, q ? 250 : 0);
    return () => window.clearTimeout(t);
  }, [load, q]);

  return (
    <div>
      <PageHeader
        eyebrow="CRM"
        title="Leads"
        description="Every prospective traveller, group and agency you're talking to."
        actions={can("leads.create") && <Button variant="primary" onClick={() => setCreating(true)}><Plus aria-hidden className="size-4" /> New lead</Button>}
      />
      <FilterBar>
        <label className="relative w-full sm:w-64">
          <span className="sr-only">Search leads</span>
          <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[var(--hub-text-3)]" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, company or email" className="pl-9" />
        </label>
        <Select aria-label="Stage" value={status} onChange={(e) => setStatus(e.target.value)} className="w-auto">
          <option value="">All stages</option>
          {LEAD_STAGES.map((s) => <option key={s} value={s}>{label(s)}</option>)}
        </Select>
        <Select aria-label="Priority" value={priority} onChange={(e) => setPriority(e.target.value)} className="w-auto">
          <option value="">Any priority</option>
          {PRIORITIES.map((p) => <option key={p} value={p}>{label(p)}</option>)}
        </Select>
        <Select aria-label="Assignment" value={assigned} onChange={(e) => setAssigned(e.target.value)} className="w-auto">
          <option value="">Everyone</option>
          <option value="me">Assigned to me</option>
          <option value="unassigned">Unassigned</option>
        </Select>
        <Select aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)} className="w-auto">
          <option value="created">Newest</option>
          <option value="updated">Recently updated</option>
          <option value="value">Highest value</option>
          <option value="follow_up">Next follow-up</option>
        </Select>
      </FilterBar>
      {error && <ErrorNote message={error} onRetry={load} />}
      <GlassCard>
        {rows === null ? (
          <LoadingRows />
        ) : (
          <DataTable
            caption="Leads"
            rows={rows}
            rowKey={(r) => r.id}
            onRowClick={(r) => setOpen(r.id)}
            empty={<EmptyState icon={Briefcase} title={q || status || assigned ? "No leads match these filters" : "No leads yet"} description="Leads you add, or that sales colleagues add, show up here." />}
            columns={[
              { key: "name", header: "Lead", cell: (r) => <><p className="font-medium text-white">{r.name}</p><p className="text-xs text-[var(--hub-text-3)]">{r.company ?? r.email ?? "—"}</p></> },
              { key: "status", header: "Stage", cell: (r) => <StatusBadge status={r.status} /> },
              { key: "priority", header: "Priority", cell: (r) => <PriorityBadge priority={r.priority} />, hideOnMobile: true },
              { key: "value", header: "Value", cell: (r) => <span className="tabular-nums">{money(r.estimatedValue)}</span>, className: "text-right" },
              { key: "owner", header: "Owner", cell: (r) => (r.assignee ? <span className="inline-flex items-center gap-2"><UserAvatar person={r.assignee} size={24} />{r.assignee.name}</span> : <span className="text-[var(--hub-text-3)]">Unassigned</span>), hideOnMobile: true },
              { key: "follow", header: "Follow-up", cell: (r) => (r.nextFollowUpAt ? shortDate(r.nextFollowUpAt) : "—"), hideOnMobile: true },
              { key: "updated", header: "Updated", cell: (r) => <span className="text-[var(--hub-text-3)]">{relative(r.updatedAt)}</span>, hideOnMobile: true },
            ]}
          />
        )}
      </GlassCard>
      <LeadDrawer leadId={open} onClose={() => setOpen(null)} onChanged={load} />
      <LeadFormModal open={creating} onClose={() => setCreating(false)} onSaved={load} />
    </div>
  );
}
