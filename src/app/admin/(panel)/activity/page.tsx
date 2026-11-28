"use client";

import { Activity, Lock } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useHub } from "@/components/admin/admin-shell";
import { Badge, Button, DataTable, EmptyState, ErrorNote, FilterBar, GlassCard, Input, LoadingRows, PageHeader, PersonSelect, Select, shortDate } from "@/components/hub/ui";
import { api } from "@/lib/api";
import type { AuditEntry } from "@/types/hub";

const ACTIONS = [
  ["", "All actions"],
  ["auth.", "Sign-ins"],
  ["staff.", "Staff & permissions"],
  ["lead.", "Leads"],
  ["customer.", "Customers"],
  ["order.", "Orders"],
  ["task.", "Tasks"],
  ["support.", "Support"],
  ["chat.", "Chat moderation"],
  ["ai.", "AI assistant"],
];
const PAGE = 100;

export default function ActivityPage() {
  const { can, people } = useHub();
  const full = can("audit.view");
  const [rows, setRows] = useState<AuditEntry[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [action, setAction] = useState("");
  const [actor, setActor] = useState<number | null>(null);
  const [q, setQ] = useState("");
  const [offset, setOffset] = useState(0);

  const load = useCallback(() => {
    const p = new URLSearchParams({ limit: String(PAGE), offset: String(offset) });
    if (action) p.set("action", action);
    if (actor) p.set("actor", String(actor));
    if (q.trim()) p.set("q", q.trim());
    api<AuditEntry[]>(`/admin/audit?${p}`).then((r) => (setRows(r), setError(null)), (e) => setError(e.message));
  }, [action, actor, q, offset]);
  useEffect(() => {
    const t = window.setTimeout(load, q ? 250 : 0);
    return () => window.clearTimeout(t);
  }, [load, q]);

  return (
    <div>
      <PageHeader
        eyebrow="Company"
        title="Activity Log"
        description={full ? "Every sign-in, permission change and business action across the Hub. Entries can't be edited or deleted by anyone." : "Your own recorded actions. Entries can't be edited or deleted."}
        actions={<Badge tone="good"><Lock aria-hidden className="size-3" /> Append-only</Badge>}
      />
      <FilterBar>
        <Select aria-label="Action" value={action} onChange={(e) => (setAction(e.target.value), setOffset(0))} className="w-auto">
          {ACTIONS.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
        </Select>
        {full && <div className="w-56"><PersonSelect people={people} value={actor} onChange={(v) => (setActor(v), setOffset(0))} noneLabel="Everyone" /></div>}
        <Input aria-label="Search" value={q} onChange={(e) => (setQ(e.target.value), setOffset(0))} placeholder="Search descriptions…" className="w-full sm:w-64" />
      </FilterBar>
      {error && <ErrorNote message={error} onRetry={load} />}
      <GlassCard>
        {rows === null ? (
          <LoadingRows rows={8} />
        ) : (
          <DataTable
            caption="Activity log"
            rows={rows}
            rowKey={(r) => r.id}
            empty={<EmptyState icon={Activity} title="No activity recorded" />}
            columns={[
              { key: "when", header: "When", cell: (r) => <span className="whitespace-nowrap text-[var(--hub-text-2)]">{shortDate(r.createdAt, true)}</span> },
              { key: "what", header: "What happened", cell: (r) => <span className="text-[var(--hub-text)]">{r.summary}</span> },
              { key: "action", header: "Action", cell: (r) => <code className="rounded bg-white/[0.05] px-1.5 py-0.5 text-[0.7rem] text-[var(--hub-text-2)]">{r.action}</code>, hideOnMobile: true },
              ...(full ? [{ key: "ip", header: "IP", cell: (r: AuditEntry) => <span className="text-xs text-[var(--hub-text-3)]">{r.ip ?? "—"}</span>, hideOnMobile: true }] : []),
            ]}
          />
        )}
      </GlassCard>
      {rows && (rows.length === PAGE || offset > 0) && (
        <div className="mt-4 flex justify-end gap-2">
          <Button size="sm" disabled={offset === 0} onClick={() => setOffset(Math.max(0, offset - PAGE))}>Newer</Button>
          <Button size="sm" disabled={rows.length < PAGE} onClick={() => setOffset(offset + PAGE)}>Older</Button>
        </div>
      )}
    </div>
  );
}
