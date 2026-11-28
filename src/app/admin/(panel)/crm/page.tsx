"use client";

import { Briefcase, KanbanSquare, Percent, TrendingUp, Users } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useHub } from "@/components/admin/admin-shell";
import { BarList } from "@/components/hub/charts";
import { DashboardStatCard, ErrorNote, GlassCard, PageHeader, Section, Skeleton, StatusBadge, money, relative } from "@/components/hub/ui";
import { api } from "@/lib/api";
import type { Lead, Pipeline } from "@/types/hub";

export default function CrmOverviewPage() {
  const { can } = useHub();
  const [pipeline, setPipeline] = useState<Pipeline | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!can("leads.view")) return;
    api<Pipeline>("/admin/crm/pipeline").then(setPipeline, (e) => setError(e.message));
  }, [can]);

  const open = pipeline?.columns.filter((c) => !["won", "lost"].includes(c.status)) ?? [];
  const won = pipeline?.columns.find((c) => c.status === "won");
  const lost = pipeline?.columns.find((c) => c.status === "lost");
  const decided = (won?.count ?? 0) + (lost?.count ?? 0);
  const followUps: Lead[] = (pipeline?.leads ?? []).filter((l) => l.nextFollowUpAt && !["won", "lost"].includes(l.status)).sort((a, b) => a.nextFollowUpAt!.localeCompare(b.nextFollowUpAt!)).slice(0, 8);

  return (
    <div>
      <PageHeader eyebrow="CRM" title="Customer relationships" description="Your sales pipeline at a glance, with the follow-ups that need you next." />
      {error && <ErrorNote message={error} />}
      <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { href: "/admin/crm/leads", icon: Briefcase, title: "Leads", text: "Search, filter and work every lead", show: can("leads.view") },
          { href: "/admin/crm/pipeline", icon: KanbanSquare, title: "Pipeline", text: "Drag deals from first contact to won", show: can("leads.view") },
          { href: "/admin/crm/customers", icon: Users, title: "Customers", text: "Profiles with bookings, plans and chats", show: can("customers.view") },
        ].filter((c) => c.show).map((c) => (
          <Link key={c.href} href={c.href}>
            <GlassCard interactive className="flex items-center gap-4 p-5">
              <span className="inline-flex size-11 items-center justify-center rounded-xl border border-white/10 bg-[radial-gradient(circle_at_30%_20%,rgba(124,156,255,0.3),transparent_70%)]">
                <c.icon aria-hidden className="size-5 text-[var(--hub-accent)]" />
              </span>
              <span>
                <span className="block font-medium text-white">{c.title}</span>
                <span className="block text-xs text-[var(--hub-text-3)]">{c.text}</span>
              </span>
            </GlassCard>
          </Link>
        ))}
      </div>
      {can("leads.view") && (
        pipeline === null ? (
          <Skeleton className="h-64 rounded-[var(--hub-radius)]" />
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <DashboardStatCard label="Open leads" value={open.reduce((s, c) => s + c.count, 0)} icon={Briefcase} hint="New → negotiation" />
              <DashboardStatCard label="Open pipeline value" value={open.reduce((s, c) => s + c.value, 0)} icon={TrendingUp} format={(v) => money(v)} accent="var(--hub-series-2)" hint="Sum of estimated values" />
              <DashboardStatCard label="Win rate" value={decided ? Math.round(((won?.count ?? 0) / decided) * 100) : 0} icon={Percent} format={(v) => (decided ? `${v}%` : "—")} accent="var(--hub-series-3)" hint={decided ? `${won?.count ?? 0} won of ${decided} decided` : "No decided leads yet"} />
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
              <Section title="Leads by stage">
                <BarList items={pipeline.columns.map((c) => ({ label: c.status, value: c.count }))} empty="No leads yet." />
              </Section>
              <Section title="Upcoming follow-ups">
                {followUps.length === 0 ? (
                  <p className="text-sm text-[var(--hub-text-3)]">No follow-ups scheduled. Set a follow-up date on a lead to see it here.</p>
                ) : (
                  <ul className="divide-y divide-white/[0.06]">
                    {followUps.map((l) => (
                      <li key={l.id}>
                        <Link href={`/admin/crm/leads?lead=${l.id}`} className="flex items-center justify-between gap-3 py-2.5 hover:bg-white/[0.02]">
                          <span className="min-w-0">
                            <span className="block truncate text-sm text-white">{l.name}</span>
                            <span className="block text-xs text-[var(--hub-text-3)]">{relative(l.nextFollowUpAt)} · {l.assignee?.name ?? "Unassigned"}</span>
                          </span>
                          <StatusBadge status={l.status} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </Section>
            </div>
          </>
        )
      )}
    </div>
  );
}
