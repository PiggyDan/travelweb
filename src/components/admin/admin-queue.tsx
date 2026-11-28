"use client";

import { ChevronDown } from "lucide-react";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { useAdmin, useSignOutOnExpiry } from "@/components/admin/admin-shell";
import { formatWhen } from "@/components/admin/status";
import { api } from "@/lib/api";
import { usePoll } from "@/lib/use-poll";
import { cn } from "@/lib/utils";

interface QueueRow {
  id: number;
  reference: string;
  status: string;
  adminNotes: string | null;
  createdAt: string;
}

interface AdminQueueProps<Row extends QueueRow> {
  title: string;
  description: string;
  /** API path, e.g. "/admin/booking-requests". */
  endpoint: string;
  statuses: readonly string[];
  /** The status that counts as "new" (highlighted). */
  fresh: string;
  summary: (row: Row) => ReactNode;
  detail: (row: Row) => ReactNode;
}

/**
 * A staff work queue: filter by status, expand a row, change its status and
 * keep notes. Used for booking requests and partner applications.
 */
export function AdminQueue<Row extends QueueRow>({ title, description, endpoint, statuses, fresh, summary, detail }: AdminQueueProps<Row>) {
  const onExpired = useSignOutOnExpiry();
  const { refreshSummary } = useAdmin();
  const [filter, setFilter] = useState<string>("all");
  const [rows, setRows] = useState<Row[] | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setRows(await api<Row[]>(`${endpoint}${filter === "all" ? "" : `?status=${filter}`}`));
      setError(null);
    } catch (err) {
      onExpired(err);
      setError(err instanceof Error ? err.message : "Could not load.");
    }
  }, [endpoint, filter, onExpired]);

  useEffect(() => {
    const timer = window.setTimeout(load, 0);
    return () => window.clearTimeout(timer);
  }, [load]);
  usePoll(load, 20000);

  async function update(row: Row, changes: { status?: string; adminNotes?: string }) {
    try {
      const next = await api<Row>(`${endpoint}/${row.id}`, { method: "PATCH", body: changes });
      setRows((list) => list?.map((r) => (r.id === row.id ? next : r)) ?? null);
      refreshSummary();
    } catch (err) {
      onExpired(err);
      setError(err instanceof Error ? err.message : "Could not save.");
    }
  }

  return (
    <div className="p-5 sm:p-8 lg:p-10">
      <h1 className="font-display text-4xl font-light text-white">{title}</h1>
      <p className="mt-1 text-sm text-[var(--hub-text-2)]">{description}</p>

      <div role="tablist" aria-label="Filter by status" className="mt-6 flex flex-wrap gap-2">
        {["all", ...statuses].map((value) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={filter === value}
            onClick={() => setFilter(value)}
            className={cn(
              "min-h-9 rounded-full px-4 text-xs font-semibold capitalize",
              filter === value ? "bg-[var(--hub-accent-strong)] text-white" : "bg-white/[0.04] text-[var(--hub-text)] ring-1 ring-white/10 hover:ring-white/10",
            )}
          >
            {value}
          </button>
        ))}
      </div>

      {error && <p className="mt-6 text-sm text-[var(--hub-gold)]">{error}</p>}
      {rows === null ? (
        <p className="mt-10 text-sm text-[var(--hub-text-2)]">Loading…</p>
      ) : rows.length === 0 ? (
        <p className="mt-10 text-sm text-[var(--hub-text-2)]">Nothing here yet.</p>
      ) : (
        <ul className="mt-6 divide-y divide-white/10 overflow-hidden rounded-2xl bg-white/[0.04] ring-1 ring-white/10">
          {rows.map((row) => (
            <li key={row.id}>
              <button
                type="button"
                aria-expanded={open === row.id}
                onClick={() => setOpen((id) => (id === row.id ? null : row.id))}
                className="flex w-full items-center gap-4 px-5 py-4 text-left hover:bg-white/[0.05]"
              >
                <span className={cn("size-2 shrink-0 rounded-full", row.status === fresh ? "bg-[var(--hub-accent-strong)]" : "bg-transparent")} />
                <span className="min-w-0 flex-1">{summary(row)}</span>
                <span className="hidden text-xs text-[var(--hub-text-2)] sm:block">{formatWhen(row.createdAt)}</span>
                <span className="rounded-full bg-white/[0.04] px-2.5 py-0.5 text-xs font-semibold text-[var(--hub-text)] capitalize">{row.status}</span>
                <ChevronDown aria-hidden className={cn("size-4 text-[var(--hub-text-3)] transition-transform", open === row.id && "rotate-180")} />
              </button>
              {open === row.id && (
                <div className="grid gap-6 border-t border-[var(--hub-border)] bg-white/[0.03] px-5 py-6 lg:grid-cols-[1fr_20rem]">
                  <div className="text-sm text-[var(--hub-text)]">{detail(row)}</div>
                  <RowActions row={row} statuses={statuses} onSave={(changes) => update(row, changes)} />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function RowActions({ row, statuses, onSave }: { row: QueueRow; statuses: readonly string[]; onSave: (changes: { status?: string; adminNotes?: string }) => void }) {
  const [notes, setNotes] = useState(row.adminNotes ?? "");
  return (
    <div className="space-y-4">
      <label className="block text-xs font-semibold tracking-[0.14em] text-[var(--hub-text-2)] uppercase">
        Status
        <select
          value={row.status}
          onChange={(event) => onSave({ status: event.target.value })}
          className="mt-2 block min-h-10 w-full rounded-xl border border-[var(--hub-border-strong)] bg-white/[0.04] px-3 text-sm text-[var(--hub-text)] capitalize normal-case"
        >
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-xs font-semibold tracking-[0.14em] text-[var(--hub-text-2)] uppercase">
        Notes (staff only)
        <textarea
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          className="mt-2 block min-h-28 w-full rounded-xl border border-[var(--hub-border-strong)] bg-white/[0.04] p-3 text-sm text-[var(--hub-text)] normal-case"
        />
      </label>
      <button
        type="button"
        onClick={() => onSave({ adminNotes: notes })}
        className="min-h-10 rounded-full bg-[var(--hub-accent-strong)] px-5 text-xs font-semibold tracking-[0.14em] text-white uppercase"
      >
        Save notes
      </button>
    </div>
  );
}
