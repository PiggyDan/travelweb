"use client";

import { Map as MapIcon, Plus } from "lucide-react";
import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { useHub } from "@/components/admin/admin-shell";
import {
  Badge,
  Button,
  DataTable,
  Drawer,
  EmptyState,
  ErrorNote,
  FilterBar,
  GlassCard,
  Input,
  LoadingRows,
  PageHeader,
  Segmented,
  Select,
  StatusBadge,
  Textarea,
  money,
  shortDate,
  useToast,
  type Column,
} from "@/components/hub/ui";
import { ApiError, api } from "@/lib/api";

/**
 * Business Hub › Journeys (custom Journey Builder).
 * Submitted journeys and their quotes, places, routes (driver verification and road conditions),
 * suppliers, vehicles, rates, availability and settings. The API enforces every permission:
 * journeys.* / suppliers.* / pricing.* (costs and margins are pricing.view only).
 */

const BASE = "/admin/journey";
type Row = Record<string, unknown> & { id: number };
type Tab = "journeys" | "places" | "routes" | "suppliers" | "vehicles" | "rates" | "availability" | "settings";
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const s = (v: unknown) => (v == null || v === "" ? "—" : String(v));

// --- generic field-driven editor ----------------------------------------------------------------------

type FieldDef = {
  name: string;
  label: string;
  type?: "text" | "number" | "textarea" | "select" | "checkbox" | "date" | "months";
  options?: { value: string; label: string }[];
  hint?: string;
  required?: boolean;
};

function FieldInput({ f, value, onChange }: { f: FieldDef; value: unknown; onChange: (v: unknown) => void }) {
  const id = `f-${f.name}`;
  const wrap = (control: ReactNode) => (
    <div className="space-y-1">
      <label htmlFor={id} className="text-xs font-medium text-[var(--hub-text-2)]">
        {f.label}
        {f.required && " *"}
      </label>
      {control}
      {f.hint && <p className="text-[0.7rem] text-[var(--hub-text-3)]">{f.hint}</p>}
    </div>
  );
  switch (f.type) {
    case "textarea":
      return wrap(<Textarea id={id} rows={3} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value || null)} />);
    case "select":
      return wrap(
        <Select id={id} value={value == null ? "" : String(value)} onChange={(e) => onChange(e.target.value === "" ? null : e.target.value)}>
          {!f.required && <option value="">—</option>}
          {f.options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </Select>,
      );
    case "checkbox":
      return (
        <label className="flex min-h-10 items-center gap-2 text-sm text-[var(--hub-text)]">
          <input type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} className="size-4" />
          {f.label}
        </label>
      );
    case "months": {
      const set = new Set((value as number[] | null) ?? []);
      return wrap(
        <div className="flex flex-wrap gap-1" id={id}>
          {MONTHS.map((m, i) => (
            <button key={m} type="button" aria-pressed={set.has(i + 1)}
              onClick={() => { const n = new Set(set); if (n.has(i + 1)) n.delete(i + 1); else n.add(i + 1); onChange([...n].sort((a, b) => a - b)); }}
              className={`min-h-8 rounded-lg px-2 text-xs ${set.has(i + 1) ? "bg-white/20 text-white" : "bg-white/[0.04] text-[var(--hub-text-3)]"}`}>
              {m}
            </button>
          ))}
        </div>,
      );
    }
    case "number":
      return wrap(<Input id={id} type="number" step="any" value={value == null ? "" : String(value)} onChange={(e) => onChange(e.target.value === "" ? null : Number(e.target.value))} />);
    case "date":
      return wrap(<Input id={id} type="date" value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value || null)} />);
    default:
      return wrap(<Input id={id} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value === "" ? null : e.target.value)} />);
  }
}

function EditDrawer({ open, title, subtitle, fields, initial, onClose, onSave, extra }: {
  open: boolean;
  title: string;
  subtitle?: ReactNode;
  fields: FieldDef[];
  initial: Record<string, unknown>;
  onClose: () => void;
  onSave: (values: Record<string, unknown>) => Promise<void>;
  extra?: ReactNode;
}) {
  const [values, setValues] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset the form when a different record opens
    setValues(initial);
    setError(null);
  }, [initial]);
  async function save() {
    setBusy(true);
    setError(null);
    try {
      const changed = Object.fromEntries(fields.map((f) => f.name).filter((k) => JSON.stringify(values[k]) !== JSON.stringify(initial[k])).map((k) => [k, values[k]]));
      await onSave(changed);
      onClose();
    } catch (e) {
      setError(e instanceof ApiError ? Object.values(e.fieldErrors)[0] ?? e.message : "Couldn't save.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <Drawer open={open} onClose={onClose} title={title} subtitle={subtitle}
      footer={<div className="flex justify-end gap-2"><Button variant="ghost" onClick={onClose}>Cancel</Button><Button variant="primary" onClick={save} disabled={busy}>{busy ? "Saving…" : "Save"}</Button></div>}>
      <div className="space-y-4">
        {extra}
        {fields.map((f) => <FieldInput key={f.name} f={f} value={values[f.name]} onChange={(v) => setValues((cur) => ({ ...cur, [f.name]: v }))} />)}
        {error && <p className="text-sm text-red-300" role="alert">{error}</p>}
      </div>
    </Drawer>
  );
}

function useList<T>(path: string | null) {
  const [rows, setRows] = useState<T[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const load = useCallback(() => {
    if (!path) return;
    api<T[]>(path).then((r) => { setRows(r); setError(null); }).catch((e) => setError(e instanceof ApiError ? e.message : "Couldn't load."));
  }, [path]);
  useEffect(() => load(), [load]);
  return { rows, error, reload: load };
}

function Listing<T extends Row>({ path, caption, columns, fields, title, canEdit, createLabel, defaults, toForm, beforeSave, filter }: {
  path: string;
  caption: string;
  columns: Column<T>[];
  fields: FieldDef[];
  title: (row: T | null) => string;
  canEdit: boolean;
  createLabel?: string;
  defaults?: Record<string, unknown>;
  toForm?: (row: T) => Record<string, unknown>;
  beforeSave?: (values: Record<string, unknown>, row: T | null) => Record<string, unknown>;
  filter?: (row: T) => boolean;
}) {
  const { rows, error, reload } = useList<T>(`${BASE}${path}`);
  const toast = useToast();
  const [editing, setEditing] = useState<T | null | "new">(null);
  const initial = useMemo(
    () => (editing === "new" ? { ...(defaults ?? {}) } : editing ? (toForm ? toForm(editing) : { ...editing }) : {}),
    [editing, defaults, toForm],
  );
  if (error) return <ErrorNote message={error} onRetry={reload} />;
  if (!rows) return <LoadingRows />;
  const shown = filter ? rows.filter(filter) : rows;
  return (
    <>
      {canEdit && createLabel && (
        <FilterBar><Button variant="primary" onClick={() => setEditing("new")}><Plus className="size-4" aria-hidden />{createLabel}</Button></FilterBar>
      )}
      <GlassCard>
        <DataTable rows={shown} columns={columns} rowKey={(r) => r.id} caption={caption} onRowClick={canEdit ? (r) => setEditing(r) : undefined}
          empty={<EmptyState icon={MapIcon} title="Nothing here yet" />} />
      </GlassCard>
      <EditDrawer open={editing !== null} title={title(editing === "new" ? null : editing)} fields={fields} initial={initial}
        onClose={() => setEditing(null)}
        onSave={async (values) => {
          const row = editing === "new" ? null : editing;
          const body = beforeSave ? beforeSave(values, row) : values;
          if (row) await api(`${BASE}${path}/${row.id}`, { method: "PATCH", body });
          else await api(`${BASE}${path}`, { body: { ...(defaults ?? {}), ...body } });
          toast("Saved");
          reload();
        }} />
    </>
  );
}

// --- the page -------------------------------------------------------------------------------------------

export default function JourneysAdminPage() {
  const { can } = useHub();
  const tabs = ([
    { value: "journeys", label: "Journeys", show: can("journeys.view") },
    { value: "places", label: "Places", show: can("journeys.view") },
    { value: "routes", label: "Routes", show: can("journeys.view") },
    { value: "suppliers", label: "Suppliers", show: can("suppliers.view") },
    { value: "vehicles", label: "Vehicles", show: can("suppliers.view") },
    { value: "rates", label: "Rates", show: can("pricing.view") },
    { value: "availability", label: "Availability", show: can("suppliers.view") },
    { value: "settings", label: "Settings", show: can("journeys.view") },
  ] as const).filter((t) => t.show);
  const [tab, setTab] = useState<Tab>("journeys");
  return (
    <>
      <PageHeader eyebrow="Operations" title="Journeys"
        description="Custom journeys from the Journey Builder, and the places, routes, suppliers and prices behind them. Anything marked DEV is development data, not a real supplier or price." />
      <div className="mb-5"><Segmented label="Journey sections" value={tab} onChange={setTab} options={tabs.map(({ value, label }) => ({ value, label }))} /></div>
      {tab === "journeys" && <JourneysTab />}
      {tab === "places" && <PlacesTab />}
      {tab === "routes" && <RoutesTab />}
      {tab === "suppliers" && <SuppliersTab />}
      {tab === "vehicles" && <VehiclesTab />}
      {tab === "rates" && <RatesTab />}
      {tab === "availability" && <AvailabilityTab />}
      {tab === "settings" && <SettingsTab />}
    </>
  );
}

const Dev = ({ on }: { on: unknown }) => (on ? <Badge tone="critical">DEV</Badge> : null);

// --- Journeys ---

function JourneysTab() {
  const { can } = useHub();
  const { rows, error, reload } = useList<Row>(`${BASE}/journeys`);
  const [open, setOpen] = useState<number | null>(null);
  if (error) return <ErrorNote message={error} onRetry={reload} />;
  if (!rows) return <LoadingRows />;
  return (
    <>
      <GlassCard>
        <DataTable rows={rows} rowKey={(r) => r.id} caption="Submitted journeys" onRowClick={(r) => setOpen(r.id)}
          empty={<EmptyState icon={MapIcon} title="No journeys yet" description="Journeys sent from the Journey Builder appear here (and in Trip plans)." />}
          columns={[
            { key: "ref", header: "Reference", cell: (r) => <span className="font-mono text-xs">{s(r.reference)}</span> },
            { key: "name", header: "Traveller", cell: (r) => <>{s(r.fullName)}<span className="block text-xs text-[var(--hub-text-3)]">{s(r.email)}</span></> },
            { key: "start", header: "Start", cell: (r) => shortDate(r.startDate as string) || "Flexible", hideOnMobile: true },
            { key: "days", header: "Days", cell: (r) => s(r.days) },
            { key: "party", header: "Party", cell: (r) => `${r.adults}+${r.children}`, hideOnMobile: true },
            { key: "status", header: "Status", cell: (r) => <StatusBadge status={String(r.status)} /> },
            { key: "at", header: "Received", cell: (r) => shortDate(r.createdAt as string, true), hideOnMobile: true },
          ]} />
      </GlassCard>
      {open != null && <JourneyDrawer id={open} onClose={() => { setOpen(null); reload(); }} canEdit={can("journeys.edit")} canPrice={can("pricing.manage")} />}
    </>
  );
}

type Line = { id: number; description: string; quantity: number; unit: string; sellUsd: number | null; costUsd?: number | null; status: string; isDevData: boolean; note: string | null; expiresAt: string | null };

function JourneyDrawer({ id, onClose, canEdit, canPrice }: { id: number; onClose: () => void; canEdit: boolean; canPrice: boolean }) {
  const [j, setJ] = useState<Record<string, unknown> | null>(null);
  const [notes, setNotes] = useState("");
  const toast = useToast();
  useEffect(() => {
    api<Record<string, unknown>>(`${BASE}/journeys/${id}`).then((r) => { setJ(r); setNotes((r.adminNotes as string) ?? ""); });
  }, [id]);
  async function patch(body: Record<string, unknown>) {
    const r = await api<Record<string, unknown>>(`${BASE}/journeys/${id}`, { method: "PATCH", body });
    setJ(r);
    toast("Saved");
  }
  async function patchLine(line: Line, body: Record<string, unknown>) {
    try {
      const r = await api<Record<string, unknown>>(`${BASE}/journeys/${id}/lines/${line.id}`, { method: "PATCH", body });
      setJ(r);
    } catch (e) {
      toast(e instanceof ApiError ? e.message : "Couldn't save", "critical");
    }
  }
  const lines = (j?.lines as Line[] | undefined) ?? [];
  const stops = (j?.stops as { name: string; nights: number }[] | undefined) ?? [];
  const plan = j?.plan as { plan?: { notices?: { severity: string; message: string }[]; totalKm?: number } } | undefined;
  return (
    <Drawer open onClose={onClose} title={j ? `Journey ${j.reference}` : "Journey"} subtitle={j ? `${j.fullName} · ${j.email}` : undefined}>
      {!j ? <LoadingRows /> : (
        <div className="space-y-5 text-sm">
          {Boolean(j.hasDevData) && <p className="rounded-lg bg-red-500/15 p-3 text-xs text-red-200">This quote contains DEV placeholder figures. Replace them with real supplier prices before sending.</p>}
          <div className="grid grid-cols-2 gap-3">
            <div><p className="text-xs text-[var(--hub-text-3)]">Start</p><p>{shortDate(j.startDate as string) || "Flexible"}</p></div>
            <div><p className="text-xs text-[var(--hub-text-3)]">Days · party</p><p>{s(j.days)} days · {String(j.adults)} adults, {String(j.children)} children</p></div>
            <div><p className="text-xs text-[var(--hub-text-3)]">Travel</p><p>{s((j.travel as Record<string, unknown>)?.style)}</p></div>
            <div><p className="text-xs text-[var(--hub-text-3)]">Phone · country</p><p>{s(j.phone)} · {s(j.country)}</p></div>
          </div>
          <div>
            <p className="mb-1 text-xs text-[var(--hub-text-3)]">Route</p>
            <p>{stops.map((x) => `${x.name} (${x.nights})`).join(" → ")}</p>
            {plan?.plan?.totalKm != null && <p className="text-xs text-[var(--hub-text-3)]">≈ {Math.round(plan.plan.totalKm)} km calculated</p>}
          </div>
          {j.message ? <div><p className="mb-1 text-xs text-[var(--hub-text-3)]">Message</p><p className="whitespace-pre-wrap">{String(j.message)}</p></div> : null}
          <div>
            <p className="mb-1 text-xs text-[var(--hub-text-3)]">Warnings the traveller saw</p>
            <ul className="space-y-1 text-xs">{plan?.plan?.notices?.map((n, i) => <li key={i}><Badge tone={n.severity === "critical" ? "critical" : n.severity === "warning" ? "warn" : "neutral"}>{n.severity}</Badge> {n.message}</li>)}</ul>
          </div>
          <div>
            <p className="mb-2 text-xs text-[var(--hub-text-3)]">Quote lines {canPrice ? "(edit cost/sell/status)" : ""}</p>
            <ul className="space-y-2">
              {lines.map((ln) => (
                <li key={ln.id} className="rounded-lg border border-[var(--hub-border)] p-2.5">
                  <div className="flex items-center gap-2">
                    <span className="flex-1">{ln.description} <span className="text-xs text-[var(--hub-text-3)]">{ln.quantity} × {ln.unit}</span></span>
                    <Dev on={ln.isDevData} />
                    <StatusBadge status={ln.status} />
                  </div>
                  {canPrice ? (
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      <Input aria-label="Cost USD" type="number" step="0.01" defaultValue={ln.costUsd ?? ""} placeholder="Cost $" onBlur={(e) => e.target.value !== String(ln.costUsd ?? "") && patchLine(ln, { costUsd: e.target.value === "" ? null : e.target.value })} />
                      <Input aria-label="Sell USD" type="number" step="0.01" defaultValue={ln.sellUsd ?? ""} placeholder="Sell $" onBlur={(e) => e.target.value !== String(ln.sellUsd ?? "") && patchLine(ln, { sellUsd: e.target.value === "" ? null : e.target.value })} />
                      <Select aria-label="Line status" value={ln.status} onChange={(e) => patchLine(ln, { status: e.target.value })}>
                        {["on_request", "estimate", "quoted", "confirmed"].map((x) => <option key={x} value={x}>{x.replace("_", " ")}</option>)}
                      </Select>
                    </div>
                  ) : (
                    <p className="mt-1 text-xs">{ln.sellUsd != null ? money(ln.sellUsd) : "On request"}</p>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-right">Sell total <strong>{money(j.sellTotal as number)}</strong>
              {j.costTotal != null && <> · cost {money(j.costTotal as number)} · margin {money(j.marginTotal as number)}</>}
              {Number(j.onRequestLines) > 0 && <span className="block text-xs text-[var(--hub-text-3)]">{String(j.onRequestLines)} line(s) on request</span>}
            </p>
          </div>
          {canEdit && (
            <div className="space-y-3 border-t border-[var(--hub-border)] pt-4">
              <div className="grid grid-cols-2 gap-3">
                <Select aria-label="Status" value={String(j.status)} onChange={(e) => patch({ status: e.target.value })}>
                  {["submitted", "reviewing", "quoted", "confirmed", "booked", "cancelled"].map((x) => <option key={x} value={x}>{x}</option>)}
                </Select>
                <Input aria-label="Quote valid until" type="date" defaultValue={(j.quoteValidUntil as string) ?? ""} onBlur={(e) => patch({ quoteValidUntil: e.target.value || null })} />
              </div>
              <Textarea aria-label="Internal notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Internal notes" />
              <Button variant="secondary" onClick={() => patch({ adminNotes: notes || null })}>Save notes</Button>
            </div>
          )}
        </div>
      )}
    </Drawer>
  );
}

// --- Places ---

const PLACE_FIELDS: FieldDef[] = [
  { name: "name", label: "Name", required: true },
  { name: "nameMn", label: "Name (Mongolian)" },
  { name: "kind", label: "Kind", type: "select", required: true, options: ["city", "town", "lake", "mountain", "valley", "desert", "park", "cultural", "landmark", "other"].map((v) => ({ value: v, label: v })) },
  { name: "aimag", label: "Aimag" },
  { name: "region", label: "Region", type: "select", options: ["central", "gobi", "north", "west", "east"].map((v) => ({ value: v, label: v })) },
  { name: "lat", label: "Latitude", type: "number", required: true },
  { name: "lon", label: "Longitude", type: "number", required: true },
  { name: "coordSource", label: "Coordinate source", hint: "Where the coordinates come from (survey, GPS visit, OSM…)" },
  { name: "summary", label: "Summary", type: "textarea" },
  { name: "description", label: "Description", type: "textarea" },
  { name: "nightsMin", label: "Suggested nights (min)", type: "number" },
  { name: "nightsMax", label: "Suggested nights (max)", type: "number" },
  { name: "bestMonths", label: "Usually visited in", type: "months" },
  { name: "access", label: "Access", type: "select", required: true, options: ["paved", "gravel", "track", "offroad", "unknown"].map((v) => ({ value: v, label: v })) },
  { name: "accessNotes", label: "Access notes", type: "textarea" },
  { name: "seasonNotes", label: "Season notes", type: "textarea" },
  { name: "photoSrc", label: "Photo path", hint: "/images/… (an existing site photo)" },
  { name: "photoAlt", label: "Photo description" },
  { name: "photoCredit", label: "Photo credit" },
  { name: "verification", label: "Verification", type: "select", required: true, options: [{ value: "unverified", label: "Unverified (research draft)" }, { value: "verified", label: "Verified by our team" }] },
  { name: "bookable", label: "Bookable (only once verified and a supplier is in place)", type: "checkbox" },
  { name: "lesserKnown", label: "Lesser-known", type: "checkbox" },
  { name: "published", label: "Shown in the Journey Builder", type: "checkbox" },
  { name: "internalNotes", label: "Internal notes", type: "textarea" },
];

function PlacesTab() {
  const { can } = useHub();
  return (
    <Listing<Row> path="/places" caption="Places" canEdit={can("journeys.manage")} createLabel="Add place"
      defaults={{ kind: "other", access: "unknown", verification: "unverified", published: true, bestMonths: [] }}
      title={(r) => (r ? String(r.name) : "New place")}
      fields={[{ name: "slug", label: "Slug (new places only)", hint: "lowercase-with-dashes; can't change later" }, ...PLACE_FIELDS]}
      beforeSave={(v, row) => { if (row) { const { slug: _slug, ...rest } = v; void _slug; return rest; } return v; }}
      columns={[
        { key: "name", header: "Place", cell: (r) => <>{s(r.name)}<span className="block text-xs text-[var(--hub-text-3)]">{s(r.aimag)}</span></> },
        { key: "region", header: "Region", cell: (r) => s(r.region), hideOnMobile: true },
        { key: "ver", header: "Verification", cell: (r) => <Badge tone={r.verification === "verified" ? "good" : "warn"}>{String(r.verification)}</Badge> },
        { key: "book", header: "Bookable", cell: (r) => (r.bookable ? "Yes" : "No"), hideOnMobile: true },
        { key: "pub", header: "Shown", cell: (r) => (r.published ? "Yes" : "Hidden"), hideOnMobile: true },
        { key: "src", header: "Coordinates from", cell: (r) => <span className="text-xs text-[var(--hub-text-3)]">{s(r.coordSource)}</span>, hideOnMobile: true },
      ]} />
  );
}

// --- Routes ---

function RoutesTab() {
  const { can } = useHub();
  const places = useList<Row>(`${BASE}/places`);
  const [place, setPlace] = useState("ulaanbaatar");
  return (
    <>
      <FilterBar>
        <label className="text-xs text-[var(--hub-text-2)]" htmlFor="route-place">Routes from</label>
        <Select id="route-place" value={place} onChange={(e) => setPlace(e.target.value)} className="max-w-xs">
          {places.rows?.map((p) => <option key={String(p.slug)} value={String(p.slug)}>{String(p.name)}</option>)}
        </Select>
      </FilterBar>
      <p className="mb-3 text-xs text-[var(--hub-text-3)]">
        Calculated figures come from OSRM on OpenStreetMap and are estimates only. Enter what our drivers report, and road
        conditions, to override them. Verified figures always win.
      </p>
      <Listing<Row> key={place} path={`/legs?place=${encodeURIComponent(place)}`} caption="Routes" canEdit={can("journeys.manage")}
        title={(r) => (r ? `${r.a} ↔ ${r.b}` : "")}
        toForm={(r) => ({ ...r })}
        fields={[
          { name: "verifiedDistanceKm", label: "Driver-verified distance (km)", type: "number" },
          { name: "verifiedDurationMin", label: "Driver-verified driving time (minutes)", type: "number" },
          { name: "verificationNote", label: "Verification note (who, when, vehicle)", type: "textarea" },
          { name: "surface", label: "Surface", type: "select", required: true, options: ["paved", "gravel", "track", "mixed", "unknown"].map((v) => ({ value: v, label: v })) },
          { name: "difficulty", label: "Difficulty", type: "select", required: true, options: ["normal", "difficult", "hazardous", "unknown"].map((v) => ({ value: v, label: v })) },
          { name: "difficultyNote", label: "Difficulty note", type: "textarea" },
          { name: "riverCrossings", label: "River crossings", type: "number" },
          { name: "closedMonths", label: "Usually impassable in", type: "months" },
          { name: "seasonalNote", label: "Seasonal note", type: "textarea" },
          { name: "minVehicle", label: "Minimum vehicle", type: "select", options: [{ value: "car", label: "Car" }, { value: "suv", label: "SUV" }, { value: "4x4", label: "4×4" }] },
          { name: "experiencedDriverRequired", label: "Needs an experienced local driver (no self-drive)", type: "checkbox" },
          { name: "fuelGapKm", label: "Longest stretch without fuel (km)", type: "number" },
          { name: "remote", label: "Remote (little or no mobile coverage)", type: "checkbox" },
          { name: "conditionsSource", label: "Source of these conditions" },
        ]}
        columns={[
          { key: "pair", header: "Route", cell: (r) => `${r.a} ↔ ${r.b}` },
          { key: "calc", header: "Calculated", cell: (r) => (r.calcDistanceKm != null ? `${Math.round(Number(r.calcDistanceKm))} km · ${(Number(r.calcDurationMin) / 60).toFixed(1)} h` : "—") },
          { key: "snap", header: "Off-road ends", cell: (r) => (Number(r.calcSnapKm) > 5 ? <Badge tone="warn">{Number(r.calcSnapKm).toFixed(1)} km</Badge> : "—"), hideOnMobile: true },
          { key: "ver", header: "Verified", cell: (r) => (r.verifiedDurationMin != null ? <Badge tone="good">{(Number(r.verifiedDurationMin) / 60).toFixed(1)} h · {s(r.verifiedBy)}</Badge> : "—") },
          { key: "cond", header: "Conditions", cell: (r) => `${r.surface} / ${r.difficulty}`, hideOnMobile: true },
        ]} />
    </>
  );
}

// --- Suppliers, vehicles, availability ---

const SUPPLIER_KINDS = ["vehicle_rental", "driver", "guide", "accommodation", "activity", "transport", "permit", "fuel", "other"];

function SuppliersTab() {
  const { can } = useHub();
  return (
    <Listing<Row> path="/suppliers" caption="Suppliers" canEdit={can("suppliers.manage")} createLabel="Add supplier"
      defaults={{ kind: "vehicle_rental" }} title={(r) => (r ? String(r.name) : "New supplier")}
      fields={[
        { name: "name", label: "Name", required: true },
        { name: "kind", label: "Kind", type: "select", required: true, options: SUPPLIER_KINDS.map((v) => ({ value: v, label: v.replace("_", " ") })) },
        { name: "contactName", label: "Contact person" },
        { name: "phone", label: "Phone" },
        { name: "email", label: "Email" },
        { name: "region", label: "Region / base" },
        { name: "notes", label: "Notes", type: "textarea" },
        { name: "active", label: "Active", type: "checkbox" },
      ]}
      columns={[
        { key: "name", header: "Supplier", cell: (r) => <span className="flex items-center gap-2">{s(r.name)} <Dev on={r.isDevData} /></span> },
        { key: "kind", header: "Kind", cell: (r) => String(r.kind).replace("_", " ") },
        { key: "contact", header: "Contact", cell: (r) => [r.contactName, r.phone, r.email].filter(Boolean).join(" · ") || "—", hideOnMobile: true },
        { key: "active", header: "Active", cell: (r) => (r.active ? "Yes" : "No"), hideOnMobile: true },
      ]} />
  );
}

function useSupplierOptions() {
  const { rows } = useList<Row>(`${BASE}/suppliers`);
  return useMemo(() => (rows ?? []).map((r) => ({ value: String(r.id), label: `${r.name}` })), [rows]);
}

function VehiclesTab() {
  const { can } = useHub();
  const suppliers = useSupplierOptions();
  const name = (id: unknown) => suppliers.find((x) => x.value === String(id))?.label ?? `#${id}`;
  return (
    <Listing<Row> path="/vehicles" caption="Vehicles" canEdit={can("suppliers.manage")} createLabel="Add vehicle"
      defaults={{ vehicleClass: "4x4", withDriver: true }} title={(r) => (r ? String(r.name) : "New vehicle")}
      toForm={(r) => ({ ...r, supplierId: String(r.supplierId) })}
      beforeSave={(v) => ("supplierId" in v ? { ...v, supplierId: Number(v.supplierId) } : v)}
      fields={[
        { name: "supplierId", label: "Supplier", type: "select", required: true, options: suppliers },
        { name: "name", label: "Vehicle (model)", required: true },
        { name: "vehicleClass", label: "Class", type: "select", required: true, options: [{ value: "car", label: "Car" }, { value: "suv", label: "SUV" }, { value: "4x4", label: "4×4" }] },
        { name: "seats", label: "Seats (including driver)", type: "number", required: true },
        { name: "fuelLPer100km", label: "Fuel use (L/100 km)", type: "number" },
        { name: "rangeKm", label: "Range on a full tank (km)", type: "number" },
        { name: "selfDriveAllowed", label: "Can be rented self-drive", type: "checkbox" },
        { name: "withDriver", label: "Available with a driver", type: "checkbox" },
        { name: "year", label: "Year", type: "number" },
        { name: "notes", label: "Notes", type: "textarea" },
        { name: "active", label: "Active", type: "checkbox" },
      ]}
      columns={[
        { key: "name", header: "Vehicle", cell: (r) => <span className="flex items-center gap-2">{s(r.name)} <Dev on={r.isDevData} /></span> },
        { key: "sup", header: "Supplier", cell: (r) => name(r.supplierId) },
        { key: "cls", header: "Class", cell: (r) => s(r.vehicleClass) },
        { key: "seats", header: "Seats", cell: (r) => s(r.seats), hideOnMobile: true },
        { key: "mode", header: "Offered", cell: (r) => [r.selfDriveAllowed && "self-drive", r.withDriver && "with driver"].filter(Boolean).join(", ") || "—", hideOnMobile: true },
      ]} />
  );
}

function AvailabilityTab() {
  const { can } = useHub();
  const suppliers = useSupplierOptions();
  const name = (id: unknown) => suppliers.find((x) => x.value === String(id))?.label ?? `#${id}`;
  return (
    <Listing<Row> path="/availability" caption="Supplier availability" canEdit={can("suppliers.manage")} createLabel="Add availability"
      defaults={{ status: "unavailable" }} title={() => "Availability"}
      beforeSave={(v) => ("supplierId" in v ? { ...v, supplierId: Number(v.supplierId) } : v)}
      fields={[
        { name: "supplierId", label: "Supplier", type: "select", required: true, options: suppliers },
        { name: "dateFrom", label: "From", type: "date", required: true },
        { name: "dateTo", label: "To", type: "date", required: true },
        { name: "status", label: "Status", type: "select", required: true, options: ["available", "tentative", "unavailable"].map((v) => ({ value: v, label: v })) },
        { name: "note", label: "Note" },
      ]}
      columns={[
        { key: "sup", header: "Supplier", cell: (r) => name(r.supplierId) },
        { key: "dates", header: "Dates", cell: (r) => `${shortDate(r.dateFrom as string)} – ${shortDate(r.dateTo as string)}` },
        { key: "status", header: "Status", cell: (r) => <Badge tone={r.status === "unavailable" ? "critical" : r.status === "tentative" ? "warn" : "good"}>{String(r.status)}</Badge> },
        { key: "note", header: "Note", cell: (r) => s(r.note), hideOnMobile: true },
      ]} />
  );
}

// --- Rates ---

const CATEGORIES = ["vehicle_day", "driver_day", "guide_day", "crew_night", "accommodation_night", "meal_person_day", "activity_person", "permit_person", "fuel_litre", "other_group"];

function RatesTab() {
  const { can } = useHub();
  const suppliers = useSupplierOptions();
  const name = (id: unknown) => suppliers.find((x) => x.value === String(id))?.label ?? `#${id}`;
  const [cat, setCat] = useState("");
  return (
    <>
      <p className="mb-3 text-xs text-[var(--hub-text-3)]">
        Item code: a vehicle class (car, suv, 4x4), a place slug, an accommodation level (level:standard), en-route, an
        activity code, or * for anything. The most specific valid rate wins; then confirmed › quoted › estimate; then the most
        recently verified. Customer price = the sell price if set, otherwise cost + margin.
      </p>
      <FilterBar>
        <Select aria-label="Category" value={cat} onChange={(e) => setCat(e.target.value)} className="max-w-xs">
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c.replaceAll("_", " ")}</option>)}
        </Select>
      </FilterBar>
      <Listing<Row> path="/rates" caption="Rates" canEdit={can("pricing.manage")} createLabel="Add rate"
        filter={(r) => !cat || r.category === cat}
        defaults={{ category: "vehicle_day", itemCode: "4x4", currency: "USD", status: "quoted" }}
        title={(r) => (r ? String(r.description) : "New rate")}
        toForm={(r) => ({ ...r, supplierId: String(r.supplierId), costAmount: r.costAmount, sellAmount: r.sellAmount })}
        beforeSave={(v) => {
          const out = { ...v };
          if ("supplierId" in out) out.supplierId = Number(out.supplierId);
          for (const k of ["costAmount", "sellAmount"]) if (k in out && out[k] != null) out[k] = String(out[k]);
          return out;
        }}
        fields={[
          { name: "supplierId", label: "Supplier", type: "select", required: true, options: suppliers },
          { name: "category", label: "Category", type: "select", required: true, options: CATEGORIES.map((v) => ({ value: v, label: v.replaceAll("_", " ") })) },
          { name: "itemCode", label: "Item code", required: true },
          { name: "description", label: "Description", required: true },
          { name: "costAmount", label: "Supplier cost (per unit)", type: "number", required: true },
          { name: "currency", label: "Currency", type: "select", required: true, options: ["USD", "MNT", "EUR", "CNY", "RUB", "KRW", "JPY"].map((v) => ({ value: v, label: v })) },
          { name: "sellAmount", label: "Customer price (optional, overrides margin)", type: "number" },
          { name: "marginPercent", label: "Margin % (optional, overrides the category margin)", type: "number" },
          { name: "monthFrom", label: "Season from month (1–12)", type: "number", hint: "Leave both empty for all year; may wrap, e.g. 11 → 3" },
          { name: "monthTo", label: "Season to month (1–12)", type: "number" },
          { name: "groupMin", label: "Group size from", type: "number" },
          { name: "groupMax", label: "Group size to", type: "number" },
          { name: "validFrom", label: "Valid from", type: "date" },
          { name: "validUntil", label: "Quotation expires", type: "date" },
          { name: "verifiedAt", label: "Price last verified with supplier", type: "date" },
          { name: "status", label: "Status", type: "select", required: true, options: [{ value: "estimate", label: "Estimate (not from supplier)" }, { value: "quoted", label: "Supplier quotation" }, { value: "confirmed", label: "Confirmed by supplier" }] },
          { name: "quoteReference", label: "Quotation reference" },
          { name: "notes", label: "Notes", type: "textarea" },
          { name: "active", label: "Active", type: "checkbox" },
        ]}
        columns={[
          { key: "desc", header: "Rate", cell: (r) => <span className="flex flex-wrap items-center gap-2">{s(r.description)} <Dev on={r.isDevData} />{Boolean(r.expired) && <Badge tone="critical">expired</Badge>}</span> },
          { key: "sup", header: "Supplier", cell: (r) => name(r.supplierId), hideOnMobile: true },
          { key: "item", header: "Item", cell: (r) => <span className="font-mono text-xs">{String(r.category)} · {String(r.itemCode)}</span>, hideOnMobile: true },
          { key: "cost", header: "Cost", cell: (r) => `${Number(r.costAmount).toLocaleString()} ${r.currency}` },
          { key: "sell", header: "Sell / margin", cell: (r) => (r.sellAmount != null ? `${Number(r.sellAmount).toLocaleString()} ${r.currency}` : r.marginPercent != null ? `+${r.marginPercent}%` : "default margin"), hideOnMobile: true },
          { key: "when", header: "Season · group", cell: (r) => `${r.monthFrom ? `${MONTHS[Number(r.monthFrom) - 1]}–${MONTHS[Number(r.monthTo) - 1]}` : "all year"} · ${r.groupMin ?? 1}–${r.groupMax ?? "∞"}`, hideOnMobile: true },
          { key: "valid", header: "Expires", cell: (r) => shortDate(r.validUntil as string) || "—", hideOnMobile: true },
          { key: "status", header: "Status", cell: (r) => <StatusBadge status={String(r.status)} /> },
        ]} />
    </>
  );
}

// --- Settings ---

function SettingsTab() {
  const { can, me } = useHub();
  const toast = useToast();
  const [data, setData] = useState<Record<string, unknown> | null>(null);
  const [planning, setPlanning] = useState("");
  const [pricing, setPricing] = useState("");
  const [error, setError] = useState<string | null>(null);
  const load = useCallback(() => {
    api<Record<string, unknown>>(`${BASE}/settings`).then((d) => {
      setData(d);
      setPlanning(JSON.stringify(d.planning, null, 2));
      setPricing(JSON.stringify(d.pricing ?? { defaultMarginPercent: null, categoryMargins: {}, fxPerUsd: {}, quoteValidDays: 14 }, null, 2));
    }).catch((e) => setError(e instanceof ApiError ? e.message : "Couldn't load."));
  }, []);
  useEffect(() => load(), [load]);
  async function save(key: "planning" | "pricing", text: string) {
    try {
      await api(`${BASE}/settings/${key}`, { method: "PUT", body: JSON.parse(text) });
      toast("Saved");
      load();
    } catch (e) {
      toast(e instanceof ApiError ? Object.values(e.fieldErrors)[0] ?? e.message : "Check the JSON", "critical");
    }
  }
  async function loadOwnerRates() {
    if (!window.confirm("Load the owner's standard prices (vehicles, guide, fuel, hotel, ger camp, meals)? This also removes DEV sample data. It runs once and never overwrites rates you have edited.")) return;
    const r = await api<{ loaded: boolean }>(`${BASE}/owner-rates/load`, { method: "POST" });
    toast(r.loaded ? "Standard prices loaded: the Journey Builder now shows estimates" : "Standard prices were already loaded");
    load();
  }
  async function purge() {
    if (!window.confirm("Remove all DEV suppliers, vehicles, rates, availability and settings? Real data is kept.")) return;
    const r = await api<Record<string, number>>(`${BASE}/dev-data/purge`, { method: "POST" });
    toast(`Removed: ${Object.entries(r).map(([k, v]) => `${v} ${k.replace("jb_", "")}`).join(", ")}`);
    load();
  }
  if (error) return <ErrorNote message={error} onRetry={load} />;
  if (!data) return <LoadingRows />;
  const fx = data.fx as { MNT: { rate: number; source: string } | null } | undefined;
  const isOwner = me.isOwner;
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <GlassCard className="p-5">
        <h2 className="mb-2 text-sm font-semibold text-white">Planning rules</h2>
        <p className="mb-3 text-xs text-[var(--hub-text-3)]">Driving hours per day, when to suggest a stopover, how to scale calculated times (calcTimeFactor), winter months and vehicle ranges.</p>
        <Textarea aria-label="Planning rules JSON" rows={14} value={planning} onChange={(e) => setPlanning(e.target.value)} className="font-mono text-xs" />
        {can("journeys.manage") && <Button className="mt-3" variant="primary" onClick={() => save("planning", planning)}>Save planning rules</Button>}
      </GlassCard>
      {"pricing" in data && (
        <GlassCard className="p-5">
          <h2 className="mb-2 flex items-center gap-2 text-sm font-semibold text-white">Pricing {Boolean(data.pricingIsDevData) && <Badge tone="critical">DEV</Badge>}</h2>
          <p className="mb-3 text-xs text-[var(--hub-text-3)]">
            Default and per-category margins (%), optional exchange-rate overrides, and how long an automatic estimate is valid.
            MNT now: {fx?.MNT ? `${fx.MNT.rate} per USD (${fx.MNT.source})` : "no rate: MNT rates are priced on request"}.
          </p>
          <Textarea aria-label="Pricing settings JSON" rows={14} value={pricing} onChange={(e) => setPricing(e.target.value)} className="font-mono text-xs" />
          {can("pricing.manage") && <Button className="mt-3" variant="primary" onClick={() => save("pricing", pricing)}>Save pricing settings</Button>}
        </GlassCard>
      )}
      {isOwner && (
        <GlassCard className="p-5 lg:col-span-2">
          <h2 className="mb-2 text-sm font-semibold text-white">Standard prices</h2>
          <p className="mb-3 text-xs text-[var(--hub-text-3)]">
            Land Cruiser $150/day (1–3 travellers), Delica/Starex $120/day (4+), driver included; fuel 4,500 MNT/L; guide $225/day;
            Ulaanbaatar hotel 350,000 MNT/room; ger camp 200,000 MNT/person; meals 60,000 MNT/person/day. Loaded once; edit them afterwards under Rates.
          </p>
          <Button variant="primary" onClick={loadOwnerRates}>Load standard prices</Button>
        </GlassCard>
      )}
      {isOwner && (
        <GlassCard className="p-5 lg:col-span-2">
          <h2 className="mb-2 text-sm font-semibold text-white">Development data</h2>
          <p className="mb-3 text-xs text-[var(--hub-text-3)]">Removes every record flagged DEV (sample suppliers, vehicles, rates, availability and settings). Places, routes and real suppliers such as JK Mechanic are kept.</p>
          <Button variant="danger" onClick={purge}>Remove development data</Button>
        </GlassCard>
      )}
    </div>
  );
}
