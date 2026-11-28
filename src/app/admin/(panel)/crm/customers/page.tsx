"use client";

import { Plus, Search, Users } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";
import { useHub, useSignOutOnExpiry } from "@/components/admin/admin-shell";
import { CustomerFormModal } from "@/components/hub/crm";
import { Badge, Button, DataTable, EmptyState, ErrorNote, FilterBar, GlassCard, Input, LoadingRows, PageHeader, Segmented, UserAvatar, label, relative } from "@/components/hub/ui";
import { api } from "@/lib/api";
import type { Customer } from "@/types/hub";

export default function CustomersPage() {
  return (
    <Suspense>
      <Customers />
    </Suspense>
  );
}

function Customers() {
  const { can } = useHub();
  const router = useRouter();
  const params = useSearchParams();
  const onExpired = useSignOutOnExpiry();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [scope, setScope] = useState<"all" | "me" | "unassigned">("all");
  const [rows, setRows] = useState<Customer[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  const load = useCallback(() => {
    const p = new URLSearchParams();
    if (q.trim()) p.set("q", q.trim());
    if (scope !== "all") p.set("assigned", scope);
    api<Customer[]>(`/admin/crm/customers?${p}`).then((r) => (setRows(r), setError(null)), (e) => (onExpired(e), setError(e.message)));
  }, [q, scope, onExpired]);
  useEffect(() => {
    const t = window.setTimeout(load, q ? 250 : 0);
    return () => window.clearTimeout(t);
  }, [load, q]);

  return (
    <div>
      <PageHeader
        eyebrow="CRM"
        title="Customers"
        description="One profile per person, built automatically from bookings, trip plans and website chats (matched by email)."
        actions={can("customers.create") && <Button variant="primary" onClick={() => setCreating(true)}><Plus aria-hidden className="size-4" /> Add customer</Button>}
      />
      <FilterBar>
        <label className="relative w-full sm:w-72">
          <span className="sr-only">Search customers</span>
          <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[var(--hub-text-3)]" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, email, phone or company" className="pl-9" />
        </label>
        <Segmented label="Account owner" value={scope} onChange={setScope} options={[{ value: "all", label: "All" }, { value: "me", label: "Mine" }, { value: "unassigned", label: "Unassigned" }]} />
      </FilterBar>
      {error && <ErrorNote message={error} onRetry={load} />}
      <GlassCard>
        {rows === null ? (
          <LoadingRows />
        ) : (
          <DataTable
            caption="Customers"
            rows={rows}
            rowKey={(r) => r.id}
            onRowClick={(r) => router.push(`/admin/crm/customers/${r.id}`)}
            empty={<EmptyState icon={Users} title={q ? "No customers match" : "No customers yet"} description="Customers appear here as soon as someone books, plans a trip or chats on the website." />}
            columns={[
              { key: "name", header: "Customer", cell: (r) => <span className="flex items-center gap-3"><UserAvatar person={{ id: r.id, name: r.name, avatarUrl: null }} size={32} /><span className="min-w-0"><span className="block truncate font-medium text-white">{r.name}</span><span className="block truncate text-xs text-[var(--hub-text-3)]">{r.email ?? r.phone ?? "—"}</span></span></span> },
              { key: "tags", header: "Tags", cell: (r) => <span className="flex flex-wrap gap-1">{r.tags.length ? r.tags.map((t) => <Badge key={t} tone="violet">{t}</Badge>) : <span className="text-[var(--hub-text-3)]">—</span>}</span>, hideOnMobile: true },
              { key: "activity", header: "Bookings · Plans · Chats", cell: (r) => <span className="text-[var(--hub-text-2)] tabular-nums">{r.bookings} · {r.tripPlans} · {r.conversations}</span>, hideOnMobile: true },
              { key: "owner", header: "Owner", cell: (r) => r.assignee?.name ?? <span className="text-[var(--hub-text-3)]">—</span>, hideOnMobile: true },
              { key: "source", header: "Source", cell: (r) => <span className="text-[var(--hub-text-2)]">{label(r.source)}</span>, hideOnMobile: true },
              { key: "last", header: "Last activity", cell: (r) => <span className="text-[var(--hub-text-3)]">{relative(r.lastActivityAt ?? r.createdAt)}</span> },
            ]}
          />
        )}
      </GlassCard>
      <CustomerFormModal open={creating} onClose={() => setCreating(false)} onSaved={(c) => router.push(`/admin/crm/customers/${c.id}`)} />
    </div>
  );
}
