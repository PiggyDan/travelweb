"use client";

import { BadgeDollarSign, CheckSquare, Percent, ShoppingBag, TrendingUp } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useHub } from "@/components/admin/admin-shell";
import { BarList, TimeSeriesChart } from "@/components/hub/charts";
import { DateRangeFilter, rangeQuery, useDateRange } from "@/components/hub/date-range";
import { DashboardStatCard, ErrorNote, PageHeader, Section, Skeleton, money } from "@/components/hub/ui";
import { api } from "@/lib/api";
import type { Reports } from "@/types/hub";

export default function ReportsPage() {
  const { can } = useHub();
  const [range, setRange] = useDateRange("90d");
  const [data, setData] = useState<Reports | null>(null);
  const [error, setError] = useState<string | null>(null);
  const load = useCallback(() => {
    api<Reports>(`/admin/reports?${rangeQuery(range)}`).then((d) => (setData(d), setError(null)), (e) => setError(e.message));
  }, [range]);
  useEffect(load, [load]);

  const orders = data?.ordersSeries.reduce((s, p) => s + p.value, 0) ?? 0;
  return (
    <div>
      <PageHeader eyebrow="Company" title="Reports" description="Figures from recorded data only: booking requests, amounts staff marked as paid, the CRM pipeline, tasks and support." actions={<DateRangeFilter value={range} onChange={setRange} />} />
      {error && <ErrorNote message={error} onRetry={load} />}
      {data === null ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">{Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-32 rounded-[var(--hub-radius)]" />)}</div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {data.salesTotal !== null && <DashboardStatCard label="Sales (paid)" value={data.salesTotal} icon={BadgeDollarSign} format={(v) => money(v)} accent="var(--hub-series-2)" hint={`${money(data.quotedTotal)} quoted`} />}
            <DashboardStatCard label="Booking requests" value={orders} icon={ShoppingBag} hint="Received in period" />
            <DashboardStatCard label="Lead win rate" value={data.leadWinRate !== null ? Math.round(data.leadWinRate * 100) : 0} icon={Percent} format={(v) => (data.leadWinRate !== null ? `${v}%` : "—")} accent="var(--hub-series-3)" hint="Won ÷ (won + lost), all time" />
            <DashboardStatCard label="Tasks completed" value={data.tasksCompleted} icon={CheckSquare} accent="var(--hub-gold)" hint={`${data.tasksCreated} created`} />
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
            <Section title="Booking requests per day">
              <TimeSeriesChart points={data.ordersSeries} title="Requests" kind="bars" />
            </Section>
            {data.salesSeries && can("financial.view") && (
              <Section title="Sales per day">
                <TimeSeriesChart points={data.salesSeries} title="Sales" format={(v) => money(v)} color="var(--hub-series-2)" />
              </Section>
            )}
            <Section title="Requests by status"><BarList items={data.ordersByStatus} /></Section>
            <Section title="Requests by type"><BarList items={data.ordersByKind} color="var(--hub-series-3)" /></Section>
            <Section title="Most requested">
              <BarList items={data.topProducts} color="var(--hub-series-2)" empty="No requests for specific tours in this period." />
            </Section>
            <Section title="Leads by stage" action={data.pipelineValue !== null && <span className="inline-flex items-center gap-1 text-xs text-[var(--hub-text-3)]"><TrendingUp aria-hidden className="size-3.5" />{money(data.pipelineValue)} open</span>}>
              <BarList items={data.leadsByStage} color="var(--hub-series-3)" empty="No leads yet." />
            </Section>
            <Section title="Support conversations by status"><BarList items={data.supportByStatus} empty="No conversations yet." /></Section>
          </div>
        </>
      )}
    </div>
  );
}
