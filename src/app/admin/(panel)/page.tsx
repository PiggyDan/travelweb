"use client";

import { BadgeDollarSign, Briefcase, CalendarClock, ClipboardList, Headphones, Inbox, ShoppingBag, UserPlus } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useHub, useSignOutOnExpiry } from "@/components/admin/admin-shell";
import { TimeSeriesChart } from "@/components/hub/charts";
import { DateRangeFilter, rangeQuery, useDateRange } from "@/components/hub/date-range";
import {
  ActivityTimeline,
  DashboardStatCard,
  EmptyState,
  ErrorNote,
  GlassCard,
  PageHeader,
  Section,
  Skeleton,
  StatusBadge,
  UserAvatar,
  label,
  money,
  relative,
} from "@/components/hub/ui";
import { api } from "@/lib/api";
import type { Overview } from "@/types/hub";

const STAT_META: Record<string, { label: string; icon: typeof ShoppingBag; href?: string; format?: (v: number) => string; accent: string; hint?: string }> = {
  sales: { label: "Total sales", icon: BadgeDollarSign, href: "/admin/reports", format: (v) => money(v), accent: "var(--hub-series-2)" },
  orders: { label: "Orders", icon: ShoppingBag, href: "/admin/orders", accent: "var(--hub-series-1)" },
  new_customers: { label: "New customers", icon: UserPlus, href: "/admin/crm/customers", accent: "var(--hub-series-3)" },
  active_leads: { label: "Active leads", icon: Briefcase, href: "/admin/crm/pipeline", accent: "var(--hub-cyan)", hint: "Open in the pipeline" },
  pending_orders: { label: "Pending orders", icon: Inbox, href: "/admin/orders?status=requested", accent: "var(--hub-warn)", hint: "Not yet confirmed" },
  new_trip_plans: { label: "New trip plans", icon: ClipboardList, href: "/admin/trip-plans", accent: "var(--hub-violet)", hint: "Waiting for a planner" },
  open_support: { label: "Open support", icon: Headphones, href: "/admin/support", accent: "var(--hub-series-1)", hint: "Not resolved" },
  tasks_due_today: { label: "Tasks due today", icon: CalendarClock, href: "/admin/tasks?due=today", accent: "var(--hub-gold)" },
  tasks_overdue: { label: "Overdue tasks", icon: CalendarClock, href: "/admin/tasks?due=overdue", accent: "var(--hub-critical)" },
};

const HEADLINE = ["sales", "orders", "new_customers", "active_leads"];

export default function OverviewPage() {
  const { me } = useHub();
  const onExpired = useSignOutOnExpiry();
  const [range, setRange] = useDateRange("30d");
  const [data, setData] = useState<Overview | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    api<Overview>(`/admin/overview?${rangeQuery(range)}`).then(
      (d) => (setData(d), setError(null)),
      (e) => (onExpired(e), setError(e instanceof Error ? e.message : "Could not load the dashboard.")),
    );
  }, [range, onExpired]);
  useEffect(load, [load]);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const stats = (data?.stats ?? []).filter((s) => STAT_META[s.key]);
  const headline = stats.filter((s) => HEADLINE.includes(s.key));
  const attention = stats.filter((s) => !HEADLINE.includes(s.key));

  return (
    <div>
      <PageHeader
        eyebrow="Overview"
        title={`${greeting}, ${me.name.split(" ")[0]}`}
        description="Live figures from STEPPEUM's bookings, CRM, support and team. Each figure shows only data you're allowed to see."
        actions={<DateRangeFilter value={range} onChange={setRange} />}
      />
      {error && <ErrorNote message={error} onRetry={load} />}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {data === null
          ? Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-[8.5rem] rounded-[var(--hub-radius)]" />)
          : headline.map((s) => {
              const meta = STAT_META[s.key]!;
              return <DashboardStatCard key={s.key} label={meta.label} value={s.value} previous={s.previous} icon={meta.icon} href={meta.href} format={meta.format} accent={meta.accent} hint={meta.hint} />;
            })}
      </div>

      {attention.length > 0 && (
        <GlassCard className="mt-4 p-2">
          <p className="px-3 pt-2 pb-1 text-[0.65rem] font-semibold tracking-[0.16em] text-[var(--hub-text-3)] uppercase">Needs attention</p>
          <ul className="grid grid-cols-2 gap-1 sm:grid-cols-3 xl:grid-cols-5">
            {attention.map((s) => {
              const meta = STAT_META[s.key]!;
              const Icon = meta.icon;
              return (
                <li key={s.key}>
                  <Link href={meta.href ?? "#"} className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/[0.05]">
                    <span className="inline-flex size-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
                      <Icon aria-hidden className="size-4" style={{ color: meta.accent }} />
                    </span>
                    <span className="min-w-0">
                      <span className={`block text-xl font-semibold tabular-nums ${s.value > 0 ? "text-white" : "text-[var(--hub-text-3)]"}`}>{s.value}</span>
                      <span className="block truncate text-xs text-[var(--hub-text-2)]">{meta.label}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </GlassCard>
      )}

      {data && (data.salesSeries || data.ordersSeries) && (
        <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
          {data.salesSeries && (
            <Section title="Sales" action={<span className="text-xs text-[var(--hub-text-3)]">Recorded payments</span>}>
              {data.salesSeries.some((p) => p.value > 0) ? (
                <TimeSeriesChart points={data.salesSeries} title="Sales" format={(v) => money(v)} color="var(--hub-series-2)" />
              ) : (
                <EmptyState icon={BadgeDollarSign} title="No payments recorded in this period" description="Sales come from amounts staff record as paid on orders. Nothing is estimated." />
              )}
            </Section>
          )}
          {data.ordersSeries && (
            <Section title="Orders" action={<span className="text-xs text-[var(--hub-text-3)]">Booking requests received</span>}>
              {data.ordersSeries.some((p) => p.value > 0) ? (
                <TimeSeriesChart points={data.ordersSeries} title="Orders" kind="bars" color="var(--hub-series-1)" />
              ) : (
                <EmptyState icon={ShoppingBag} title="No booking requests in this period" />
              )}
            </Section>
          )}
        </div>
      )}

      {data && (
        <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
          {data.recentOrders && (
            <Section title="Recent orders" action={<Link href="/admin/orders" className="text-xs text-[var(--hub-accent)] hover:underline">View all</Link>} className="xl:col-span-2">
              {data.recentOrders.length === 0 ? (
                <EmptyState icon={ShoppingBag} title="No orders yet" description="Booking requests from the website appear here." />
              ) : (
                <ul className="divide-y divide-white/[0.06]">
                  {data.recentOrders.map((o) => (
                    <li key={o.id}>
                      <Link href={`/admin/orders?booking=${o.id}`} className="flex items-center gap-3 py-3 hover:bg-white/[0.02]">
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium text-white">{o.itemTitle ?? label(o.kind)}</span>
                          <span className="block truncate text-xs text-[var(--hub-text-3)]">
                            {o.reference} · {o.fullName} · {relative(o.createdAt)}
                          </span>
                        </span>
                        {o.needsAttention && <span className="text-xs font-medium text-amber-200">Waiting 24h+</span>}
                        <StatusBadge status={o.status} />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </Section>
          )}
          {data.recentCustomers && (
            <Section title="Recent customers" action={<Link href="/admin/crm/customers" className="text-xs text-[var(--hub-accent)] hover:underline">View all</Link>}>
              {data.recentCustomers.length === 0 ? (
                <EmptyState icon={UserPlus} title="No customers yet" />
              ) : (
                <ul className="space-y-3">
                  {data.recentCustomers.map((c) => (
                    <li key={c.id}>
                      <Link href={`/admin/crm/customers/${c.id}`} className="flex items-center gap-3 rounded-lg hover:bg-white/[0.03]">
                        <UserAvatar person={{ id: c.id, name: c.name, avatarUrl: null }} size={34} />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm text-white">{c.name}</span>
                          <span className="block truncate text-xs text-[var(--hub-text-3)]">{c.email ?? "No email"}</span>
                        </span>
                        <span className="text-[0.68rem] text-[var(--hub-text-3)]">{label(c.source)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </Section>
          )}
        </div>
      )}

      {data && (
        <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
          <Section title={me.permissions.includes("audit.view") ? "Team activity" : "Your recent activity"} action={<Link href="/admin/activity" className="text-xs text-[var(--hub-accent)] hover:underline">Activity log</Link>} className="xl:col-span-2">
            <ActivityTimeline items={data.activity.map((a) => ({ id: a.id, title: a.summary, at: a.createdAt }))} />
          </Section>
          {data.team && (
            <Section title="Most active this period">
              {data.team.length === 0 ? (
                <p className="text-sm text-[var(--hub-text-3)]">No recorded activity in this period.</p>
              ) : (
                <ul className="space-y-3">
                  {data.team.map(({ person, actions }) => (
                    <li key={person.id} className="flex items-center gap-3">
                      <UserAvatar person={person} size={32} showPresence />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm text-white">{person.name}</span>
                        <span className="block truncate text-xs text-[var(--hub-text-3)]">{person.roleLabel}</span>
                      </span>
                      <span className="text-sm font-semibold text-[var(--hub-text)] tabular-nums">{actions}</span>
                    </li>
                  ))}
                </ul>
              )}
            </Section>
          )}
        </div>
      )}
      {data && stats.length === 0 && (
        <GlassCard className="mt-4">
          <EmptyState icon={CalendarClock} title="Nothing to show for your role yet" description="Your tasks and team chat are in the sidebar." />
        </GlassCard>
      )}
    </div>
  );
}
