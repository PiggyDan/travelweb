"use client";

import { ArrowLeft, ExternalLink, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { use, useEffect, useState } from "react";
import { useHub } from "@/components/admin/admin-shell";
import { Badge, Button, ErrorNote, Field, GlassCard, Input, LoadingRows, PageHeader, Section, Select, Textarea, money, shortDate, useToast } from "@/components/hub/ui";
import { ApiError, api } from "@/lib/api";
import { PRICING_LABELS, type Bi, type BiList, type CatalogTour, type Departure, type ItineraryEntry, type Tier } from "../types";

type Lang = "en" | "mn";
const LANGS: { value: Lang; label: string }[] = [
  { value: "en", label: "English" },
  { value: "mn", label: "Монгол" },
];

function errorText(e: unknown, fallback: string): string {
  if (e instanceof ApiError) return e.message;
  return fallback;
}

/** One catalogue tour: content (EN/MN), prices and costs, departures, operator and publishing. */
export default function CatalogTourPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [tour, setTour] = useState<CatalogTour | null>(null);
  const [error, setError] = useState<string | null>(null);
  const load = () => api<CatalogTour>(`/admin/catalog/tours/${id}`).then(setTour, (e) => setError(e.message));
  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (error) return <ErrorNote message={error} onRetry={load} />;
  if (!tour) {
    return (
      <GlassCard>
        <LoadingRows />
      </GlassCard>
    );
  }
  return (
    <div>
      <Link href="/admin/catalog" className="mb-4 inline-flex items-center gap-2 text-sm text-[var(--hub-text-3)] hover:text-white">
        <ArrowLeft className="size-4" /> Tour catalogue
      </Link>
      <PageHeader eyebrow={`${tour.durationDays} days · ${tour.type} · ${tour.slug}`} title={tour.title.en ?? tour.slug} description={tour.summary.en} />
      <div className="space-y-8">
        <Publishing tour={tour} onChange={setTour} />
        <Prices key={JSON.stringify(tour.tiers)} tour={tour} onChange={setTour} />
        <Departures tour={tour} onChange={setTour} />
        <Content tour={tour} onChange={setTour} />
      </div>
    </div>
  );
}

// --- publishing & operator -----------------------------------------------------------------------

function Publishing({ tour, onChange }: { tour: CatalogTour; onChange: (t: CatalogTour) => void }) {
  const { me, can } = useHub();
  const toast = useToast();
  const [operator, setOperator] = useState(tour.operatorName ?? "Steppeum");
  const [note, setNote] = useState("");
  const [problems, setProblems] = useState<string[]>([]);

  const setStatus = async (status: CatalogTour["status"]) => {
    try {
      onChange(await api<CatalogTour>(`/admin/catalog/tours/${tour.id}/status`, { method: "POST", body: { status } }));
      setProblems([]);
      toast(`Tour is now ${status}`);
    } catch (e) {
      if (e instanceof ApiError && e.status === 409) {
        setProblems(tour.publishProblems);
        toast("This tour can't be published yet: see the list above the buttons.", "critical");
      } else {
        toast(errorText(e, "Couldn't change the status."), "critical");
      }
    }
  };
  const confirmOperator = async (confirmed: boolean) => {
    if (note.trim().length < 3) {
      toast("Add a short note: how do you know who runs this trip?", "critical");
      return;
    }
    try {
      onChange(await api<CatalogTour>(`/admin/catalog/tours/${tour.id}/operator`, { method: "POST", body: { confirmed, operatorName: operator, note } }));
      setNote("");
      toast(confirmed ? "Operator confirmed" : "Operator unconfirmed");
    } catch (e) {
      toast(errorText(e, "Couldn't save the operator."), "critical");
    }
  };
  const shown = problems.length ? problems : tour.publishProblems;

  return (
    <Section title="Publishing">
      <GlassCard className="space-y-5 p-5">
        <div className="flex flex-wrap items-center gap-3">
          <Badge tone={tour.status === "published" ? "good" : tour.status === "archived" ? "neutral" : "warn"}>{tour.status}</Badge>
          {tour.operatorConfirmed ? <Badge tone="good">Operator: {tour.operatorName}</Badge> : <Badge tone="critical">Operator not confirmed</Badge>}
          {tour.status === "published" && (
            <a href={`/en/tours/${tour.slug}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm text-[var(--hub-accent)]">
              View on site <ExternalLink className="size-3.5" />
            </a>
          )}
        </div>
        {tour.operatorNote && <p className="text-sm text-[var(--hub-text-3)]">Operator note: {tour.operatorNote}</p>}
        {shown.length > 0 && (
          <div className="rounded-xl border border-[var(--hub-border)] p-4">
            <p className="text-sm font-medium text-white">Before it can be published</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--hub-text-2)]">
              {shown.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        )}
        {can("products.edit") && (
          <div className="flex flex-wrap gap-2">
            {tour.status !== "published" && (
              <Button variant="primary" onClick={() => setStatus("published")}>
                Publish
              </Button>
            )}
            {tour.status !== "draft" && <Button onClick={() => setStatus("draft")}>Back to draft</Button>}
            {tour.status !== "archived" && <Button onClick={() => setStatus("archived")}>Archive</Button>}
          </div>
        )}
        {me.isOwner && (
          <div className="grid gap-3 border-t border-[var(--hub-border)] pt-5 sm:grid-cols-[1fr_2fr_auto]">
            <Field label="Operator" hint="Who really runs the trip on the ground">
              {(fid) => <Input id={fid} value={operator} onChange={(e) => setOperator(e.target.value)} />}
            </Field>
            <Field label="Note (required)" hint="e.g. our own vehicles and guides; or the signed partner agreement">
              {(fid) => <Input id={fid} value={note} onChange={(e) => setNote(e.target.value)} />}
            </Field>
            <div className="flex items-end gap-2">
              <Button variant="primary" onClick={() => confirmOperator(true)}>
                Confirm
              </Button>
              {tour.operatorConfirmed && <Button onClick={() => confirmOperator(false)}>Unconfirm</Button>}
            </div>
          </div>
        )}
      </GlassCard>
    </Section>
  );
}

// --- prices ----------------------------------------------------------------------------------------

function Prices({ tour, onChange }: { tour: CatalogTour; onChange: (t: CatalogTour) => void }) {
  const { can } = useHub();
  const toast = useToast();
  const costs = can("financial.view");
  const costEdit = can("financial.edit");
  const [tiers, setTiers] = useState<Tier[]>(tour.tiers);

  const update = (i: number, patch: Partial<Tier>) => setTiers((ts) => ts.map((t, j) => (j === i ? { ...t, ...patch } : t)));
  const num = (v: string) => (v.trim() === "" ? null : Number(v));
  const save = async () => {
    try {
      onChange(await api<CatalogTour>(`/admin/catalog/tours/${tour.id}/tiers`, { method: "PUT", body: tiers.map((t) => ({ ...t, id: undefined, draft: undefined })) }));
      toast("Prices saved");
    } catch (e) {
      toast(errorText(e, "Couldn't save the prices."), "critical");
    }
  };
  const apply = async (tierId: number) => {
    try {
      onChange(await api<CatalogTour>(`/admin/catalog/tours/${tour.id}/tiers/${tierId}/apply-recommended`, { method: "POST" }));
      toast("Recommended price applied");
    } catch (e) {
      toast(errorText(e, "No recommendation available."), "critical");
    }
  };
  const markReference = async (refId: number, comparable: boolean) => {
    const note = window.prompt(comparable ? "Why is this a fair comparison? (same route, nights, inclusions, accommodation)" : "Why is it not comparable?");
    if (!note || note.trim().length < 3) return;
    try {
      onChange(await api<CatalogTour>(`/admin/catalog/references/${refId}`, { method: "PATCH", body: { comparable, comparabilityNote: note } }));
    } catch (e) {
      toast(errorText(e, "Couldn't update the reference."), "critical");
    }
  };

  return (
    <Section title="Prices per person">
      <GlassCard className="space-y-5 p-5">
        <p className="text-sm text-[var(--hub-text-3)]">
          Leave a selling price empty to show “On request”. {costs ? "Costs must say where they come from (supplier quote, invoice…). They are never shown to customers." : ""}
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="text-left text-xs text-[var(--hub-text-3)]">
              <tr>
                <th className="py-2 pr-3 font-medium">Travellers</th>
                <th className="py-2 pr-3 font-medium">Selling price (USD)</th>
                {costs && <th className="py-2 pr-3 font-medium">Cost per person (USD)</th>}
                {costs && <th className="py-2 pr-3 font-medium">Cost source</th>}
                {costs && <th className="py-2 pr-3 font-medium">Research draft</th>}
                <th />
              </tr>
            </thead>
            <tbody>
              {tiers.map((t, i) => (
                <tr key={i} className="border-t border-[var(--hub-border)]">
                  <td className="py-2 pr-3">
                    <span className="flex items-center gap-1">
                      <Input aria-label="From travellers" className="w-16" inputMode="numeric" value={t.paxMin} onChange={(e) => update(i, { paxMin: Number(e.target.value) || 1 })} />–
                      <Input aria-label="To travellers" className="w-16" inputMode="numeric" value={t.paxMax} onChange={(e) => update(i, { paxMax: Number(e.target.value) || 1 })} />
                    </span>
                  </td>
                  <td className="py-2 pr-3">
                    <Input aria-label="Selling price" inputMode="decimal" placeholder="On request" value={t.sellUsd ?? ""} onChange={(e) => update(i, { sellUsd: num(e.target.value) })} />
                  </td>
                  {costs && (
                    <td className="py-2 pr-3">
                      <Input aria-label="Cost" inputMode="decimal" placeholder="Unknown" disabled={!costEdit} value={t.costUsd ?? ""} onChange={(e) => update(i, { costUsd: num(e.target.value) })} />
                    </td>
                  )}
                  {costs && (
                    <td className="py-2 pr-3">
                      <Input aria-label="Cost source" disabled={!costEdit} value={t.costSource ?? ""} onChange={(e) => update(i, { costSource: e.target.value || null })} />
                    </td>
                  )}
                  {costs && (
                    <td className="py-2 pr-3 text-xs">
                      {t.draft ? (
                        <span className="block">
                          <span className="font-medium text-white">{money(t.draft.priceUsd)}</span> <Badge tone="warn">Draft — not approved</Badge>
                          <span className="mt-1 block text-[var(--hub-text-3)]">
                            {t.draft.percentVsReference}% vs {money(t.draft.referenceUsd)} ({t.draft.referenceTour}, read {shortDate(t.draft.referenceCheckedAt)}) · profit {t.draft.profitability}
                          </span>
                        </span>
                      ) : (
                        <span className="text-[var(--hub-text-3)]">Unmatched</span>
                      )}
                    </td>
                  )}
                  <td className="py-2">
                    <button type="button" aria-label="Remove tier" className="p-2 text-[var(--hub-text-3)] hover:text-white" onClick={() => setTiers((ts) => ts.filter((_, j) => j !== i))}>
                      <Trash2 className="size-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {can("products.edit") && (
          <div className="flex gap-2">
            <Button onClick={() => setTiers((ts) => [...ts, { paxMin: 1, paxMax: 1, monthFrom: null, monthTo: null, sellUsd: null }])}>
              <Plus className="size-4" /> Add tier
            </Button>
            <Button variant="primary" onClick={save}>
              Save prices
            </Button>
          </div>
        )}

        {costs && tour.analysis.length > 0 && (
          <div className="border-t border-[var(--hub-border)] pt-5">
            <p className="mb-3 text-sm font-medium text-white">Pricing check (target 3–5% below a comparable price, never below the sustainable minimum)</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm">
                <thead className="text-left text-xs text-[var(--hub-text-3)]">
                  <tr>
                    {["Travellers", "Reference", "−3% / −5%", "Cost", "Min. sustainable", "Recommended", "Current", "Margin", "Status", ""].map((h) => (
                      <th key={h} className="py-2 pr-3 font-medium">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tour.analysis.map((a) => (
                    <tr key={a.tierId} className="border-t border-[var(--hub-border)] align-top">
                      <td className="py-2 pr-3">
                        {a.pax_min}–{a.pax_max}
                      </td>
                      <td className="py-2 pr-3">
                        {a.reference_usd !== null ? money(a.reference_usd) : a.referenceUnconfirmedUsd ? <span className="text-[var(--hub-text-3)]">{money(a.referenceUnconfirmedUsd)} (unchecked)</span> : "—"}
                      </td>
                      <td className="py-2 pr-3">{a.target_3_usd !== null ? `${money(a.target_3_usd)} / ${money(a.target_5_usd)}` : "—"}</td>
                      <td className="py-2 pr-3">{a.cost_usd !== null ? money(a.cost_usd) : "Unknown"}</td>
                      <td className="py-2 pr-3">{a.min_sustainable_usd !== null ? money(a.min_sustainable_usd) : "—"}</td>
                      <td className="py-2 pr-3">{a.recommended_usd !== null ? money(a.recommended_usd) : "—"}</td>
                      <td className="py-2 pr-3">
                        {a.sell_usd !== null ? money(a.sell_usd) : "On request"}
                        {a.sell_vs_reference_percent !== null && <span className="block text-xs text-[var(--hub-text-3)]">{a.sell_vs_reference_percent > 0 ? "+" : ""}{a.sell_vs_reference_percent}% vs reference</span>}
                      </td>
                      <td className="py-2 pr-3">{a.margin_percent !== null ? `${a.margin_percent}%` : "—"}</td>
                      <td className="py-2 pr-3">
                        <Badge tone={PRICING_LABELS[a.status]?.tone ?? "neutral"}>{PRICING_LABELS[a.status]?.label ?? a.status}</Badge>
                        <span className="mt-1 block max-w-56 text-xs text-[var(--hub-text-3)]">{a.note}</span>
                      </td>
                      <td className="py-2">
                        {costEdit && a.recommended_usd !== null && a.recommended_usd !== a.sell_usd && (
                          <Button size="sm" onClick={() => apply(a.tierId)}>
                            Use {money(a.recommended_usd)}
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {costs && tour.references.length > 0 && (
          <div className="border-t border-[var(--hub-border)] pt-5">
            <p className="mb-1 text-sm font-medium text-white">Competitor references</p>
            <p className="mb-3 text-xs text-[var(--hub-text-3)]">
              Advertised prices recorded for comparison only. A reference counts only once someone has checked it really is a like-for-like trip.
            </p>
            <ul className="divide-y divide-[var(--hub-border)]">
              {tour.references.map((r) => (
                <li key={r.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-2 text-sm">
                  <span className="min-w-0 flex-1">
                    <a href={r.url} target="_blank" rel="noreferrer" className="text-white hover:text-[var(--hub-accent)]">
                      {r.competitor}: {r.competitorTour}
                    </a>
                    <span className="block text-xs text-[var(--hub-text-3)]">
                      {r.paxMin}–{r.paxMax} travellers · {money(r.priceUsd)} · checked {shortDate(r.checkedAt)}
                      {r.comparabilityNote ? ` · ${r.comparabilityNote}` : ""}
                    </span>
                  </span>
                  <Badge tone={r.comparable ? "good" : "neutral"}>{r.comparable ? "Comparable" : "Not checked"}</Badge>
                  {costEdit && (
                    <Button size="sm" onClick={() => markReference(r.id, !r.comparable)}>
                      {r.comparable ? "Mark not comparable" : "Mark comparable"}
                    </Button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </GlassCard>
    </Section>
  );
}

// --- departures ------------------------------------------------------------------------------------

function Departures({ tour, onChange }: { tour: CatalogTour; onChange: (t: CatalogTour) => void }) {
  const { can } = useHub();
  const toast = useToast();
  const [start, setStart] = useState("");
  const [capacity, setCapacity] = useState("");
  const [price, setPrice] = useState("");
  const editable = can("products.edit");

  const add = async () => {
    try {
      onChange(
        await api<CatalogTour>(`/admin/catalog/tours/${tour.id}/departures`, {
          method: "POST",
          body: { startDate: start, capacity: capacity ? Number(capacity) : null, priceUsd: price ? Number(price) : null },
        }),
      );
      setStart("");
      setCapacity("");
      setPrice("");
      toast("Departure added");
    } catch (e) {
      toast(errorText(e, "Couldn't add the departure."), "critical");
    }
  };
  const setState = async (d: Departure, state: Departure["state"]) => {
    try {
      onChange(await api<CatalogTour>(`/admin/catalog/departures/${d.id}`, { method: "PATCH", body: { state } }));
    } catch (e) {
      toast(errorText(e, "Couldn't update the departure."), "critical");
    }
  };
  const remove = async (d: Departure) => {
    if (!window.confirm(`Remove the departure on ${d.startDate}?`)) return;
    try {
      onChange(await api<CatalogTour>(`/admin/catalog/departures/${d.id}`, { method: "DELETE" }));
    } catch (e) {
      toast(errorText(e, "Couldn't remove the departure."), "critical");
    }
  };

  return (
    <Section title="Departures">
      <GlassCard className="space-y-4 p-5">
        <p className="text-sm text-[var(--hub-text-3)]">
          Open future departures are listed on the tour page. Without any, customers pick their own dates. Add only dates you can really run.
        </p>
        {tour.departures.length > 0 && (
          <ul className="divide-y divide-[var(--hub-border)]">
            {tour.departures.map((d) => (
              <li key={d.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-2 text-sm">
                <span className="min-w-0 flex-1 text-white">
                  {shortDate(d.startDate)} → {shortDate(d.endDate)}
                  <span className="block text-xs text-[var(--hub-text-3)]">
                    {d.capacity ? `${d.capacity} places` : "No capacity set"} · {d.priceUsd !== null ? money(d.priceUsd) : "Tour price"}
                  </span>
                </span>
                {editable ? (
                  <Select aria-label="Departure state" value={d.state} onChange={(e) => setState(d, e.target.value as Departure["state"])}>
                    <option value="open">Open</option>
                    <option value="closed">Closed</option>
                    <option value="cancelled">Cancelled</option>
                  </Select>
                ) : (
                  <Badge>{d.state}</Badge>
                )}
                {editable && (
                  <button type="button" aria-label="Remove departure" className="p-2 text-[var(--hub-text-3)] hover:text-white" onClick={() => remove(d)}>
                    <Trash2 className="size-4" />
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
        {editable && (
          <div className="grid gap-3 sm:grid-cols-[1fr_1fr_1fr_auto]">
            <Field label="Start date">{(fid) => <Input id={fid} type="date" value={start} onChange={(e) => setStart(e.target.value)} />}</Field>
            <Field label="Places (optional)">{(fid) => <Input id={fid} inputMode="numeric" value={capacity} onChange={(e) => setCapacity(e.target.value)} />}</Field>
            <Field label="Price per person (optional)">{(fid) => <Input id={fid} inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value)} />}</Field>
            <div className="flex items-end">
              <Button variant="primary" onClick={add} disabled={!start}>
                Add departure
              </Button>
            </div>
          </div>
        )}
      </GlassCard>
    </Section>
  );
}

// --- content ---------------------------------------------------------------------------------------

const TEXT_FIELDS = [
  ["title", "Title"],
  ["tagline", "Tagline"],
  ["summary", "Summary"],
  ["region", "Region label"],
] as const;
const LIST_FIELDS = [
  ["overview", "Overview (one paragraph per line)"],
  ["highlights", "Highlights (one per line)"],
  ["included", "Included (one per line)"],
  ["excluded", "Not included (one per line)"],
  ["transport", "Transport (one per line)"],
] as const;

function Content({ tour, onChange }: { tour: CatalogTour; onChange: (t: CatalogTour) => void }) {
  const { can } = useHub();
  const toast = useToast();
  const editable = can("products.edit");
  const [lang, setLang] = useState<Lang>("en");
  const [draft, setDraft] = useState(() => ({
    title: tour.title,
    tagline: tour.tagline,
    summary: tour.summary,
    region: tour.region,
    overview: tour.overview,
    highlights: tour.highlights,
    included: tour.included,
    excluded: tour.excluded,
    transport: tour.transport,
    itinerary: tour.itinerary,
    heroImage: tour.heroImage ?? "",
    featured: tour.featured,
    groupMin: tour.groupMin,
    groupMax: tour.groupMax,
    months: tour.months.join(", "),
  }));

  const setText = (key: (typeof TEXT_FIELDS)[number][0], value: string) => setDraft((d) => ({ ...d, [key]: { ...(d[key] as Bi), [lang]: value } }));
  const setList = (key: (typeof LIST_FIELDS)[number][0], value: string) =>
    setDraft((d) => ({ ...d, [key]: { ...(d[key] as BiList), [lang]: value.split("\n").map((s) => s.trim()).filter(Boolean) } }));
  const setDay = (i: number, key: "title" | "description" | "overnight", value: string) =>
    setDraft((d) => ({ ...d, itinerary: d.itinerary.map((day, j) => (j === i ? { ...day, [key]: { ...day[key], [lang]: value } } : day)) }));

  const save = async () => {
    const months = draft.months
      .split(",")
      .map((m) => Number(m.trim()))
      .filter((m) => m >= 1 && m <= 12);
    try {
      const { heroImage, ...rest } = draft;
      onChange(await api<CatalogTour>(`/admin/catalog/tours/${tour.id}`, { method: "PATCH", body: { ...rest, months, ...(heroImage ? { heroImage } : {}) } }));
      toast("Tour saved");
    } catch (e) {
      toast(errorText(e, "Couldn't save the tour."), "critical");
    }
  };

  return (
    <Section
      title="Content"
      action={
        <div role="tablist" aria-label="Language" className="flex gap-1">
          {LANGS.map((l) => (
            <Button key={l.value} size="sm" variant={lang === l.value ? "primary" : "ghost"} onClick={() => setLang(l.value)} role="tab" aria-selected={lang === l.value}>
              {l.label}
            </Button>
          ))}
        </div>
      }
    >
      <GlassCard className="space-y-5 p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          {TEXT_FIELDS.map(([key, text]) => (
            <Field key={key} label={`${text} (${lang})`}>
              {(fid) =>
                key === "summary" ? (
                  <Textarea id={fid} rows={3} disabled={!editable} value={(draft[key] as Bi)[lang] ?? ""} onChange={(e) => setText(key, e.target.value)} />
                ) : (
                  <Input id={fid} disabled={!editable} value={(draft[key] as Bi)[lang] ?? ""} onChange={(e) => setText(key, e.target.value)} />
                )
              }
            </Field>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-4">
          <Field label="Hero image key" hint="A key from the site image library">
            {(fid) => <Input id={fid} disabled={!editable} value={draft.heroImage} onChange={(e) => setDraft({ ...draft, heroImage: e.target.value })} />}
          </Field>
          <Field label="Months (1–12, comma separated)">
            {(fid) => <Input id={fid} disabled={!editable} value={draft.months} onChange={(e) => setDraft({ ...draft, months: e.target.value })} />}
          </Field>
          <Field label="Group size min / max">
            {(fid) => (
              <span className="flex gap-2">
                <Input id={fid} inputMode="numeric" disabled={!editable} value={draft.groupMin} onChange={(e) => setDraft({ ...draft, groupMin: Number(e.target.value) || 1 })} />
                <Input aria-label="Group size max" inputMode="numeric" disabled={!editable} value={draft.groupMax} onChange={(e) => setDraft({ ...draft, groupMax: Number(e.target.value) || 1 })} />
              </span>
            )}
          </Field>
          <label className="flex items-end gap-2 pb-2 text-sm text-[var(--hub-text-2)]">
            <input type="checkbox" disabled={!editable} checked={draft.featured} onChange={(e) => setDraft({ ...draft, featured: e.target.checked })} /> Featured
          </label>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {LIST_FIELDS.map(([key, text]) => (
            <Field key={key} label={`${text} (${lang})`}>
              {(fid) => (
                <Textarea id={fid} rows={5} disabled={!editable} value={((draft[key] as BiList)[lang] ?? []).join("\n")} onChange={(e) => setList(key, e.target.value)} />
              )}
            </Field>
          ))}
        </div>
        <div>
          <p className="mb-3 text-sm font-medium text-white">Itinerary ({draft.itinerary.length} of {tour.durationDays} days)</p>
          <ol className="space-y-3">
            {draft.itinerary.map((day: ItineraryEntry, i) => (
              <li key={day.day} className="rounded-xl border border-[var(--hub-border)] p-4">
                <p className="mb-2 text-xs font-semibold text-[var(--hub-text-3)]">Day {day.day}</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Input aria-label={`Day ${day.day} title`} disabled={!editable} value={day.title[lang] ?? ""} onChange={(e) => setDay(i, "title", e.target.value)} />
                  <Input aria-label={`Day ${day.day} overnight`} placeholder="Overnight" disabled={!editable} value={day.overnight?.[lang] ?? ""} onChange={(e) => setDay(i, "overnight", e.target.value)} />
                  <Textarea aria-label={`Day ${day.day} description`} className="sm:col-span-2" rows={3} disabled={!editable} value={day.description[lang] ?? ""} onChange={(e) => setDay(i, "description", e.target.value)} />
                </div>
              </li>
            ))}
          </ol>
        </div>
        {editable && (
          <Button variant="primary" onClick={save}>
            Save content
          </Button>
        )}
      </GlassCard>
    </Section>
  );
}
