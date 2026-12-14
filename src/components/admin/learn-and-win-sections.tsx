"use client";

import { useCallback, useEffect, useState } from "react";
import { Badge, Button, GlassCard, Input, Textarea, useToast } from "@/components/hub/ui";
import { ApiError, api } from "@/lib/api";

/**
 * Business Hub › Learn & Win: prizes, rules versions, judges, judging results, winners, entries and the
 * announcement list. The API enforces every rule (owner-only steps, campaign status, judge role, blind
 * judging); these sections only show what the API allows and explain what is blocked.
 */

export function message(err: unknown): string {
  if (err instanceof ApiError) return Object.values(err.fieldErrors)[0] ?? err.message;
  return String(err);
}

export const fmt = (iso: string | null | undefined) => (iso ? new Date(iso).toISOString().replace(".000Z", "Z") : "TBD");

export function Section({ title, children, note }: { title: string; children: React.ReactNode; note?: string }) {
  return (
    <GlassCard className="p-5 sm:p-6">
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      {note && <p className="mt-1 text-sm text-[var(--hub-text-3)]">{note}</p>}
      <div className="mt-4">{children}</div>
    </GlassCard>
  );
}

export function useList<T>(path: string): [T[], () => Promise<void>] {
  const [rows, setRows] = useState<T[]>([]);
  const toast = useToast();
  const reload = useCallback(async () => {
    try {
      setRows(await api<T[]>(path));
    } catch (e) {
      toast(message(e), "critical");
    }
  }, [path, toast]);
  useEffect(() => {
    api<T[]>(path).then(setRows, (e) => toast(message(e), "critical"));
  }, [path, toast]);
  return [rows, reload];
}

/** Runs an API call, reports failure as a toast, and returns whether it worked. */
function useAct() {
  const toast = useToast();
  return useCallback(async (fn: () => Promise<unknown>, ok?: string) => {
    try {
      await fn();
      if (ok) toast(ok, "good");
      return true;
    } catch (e) {
      toast(message(e), "critical");
      return false;
    }
  }, [toast]);
}

const ask = (question: string) => {
  const answer = window.prompt(question);
  return answer && answer.trim().length >= 3 ? answer.trim() : null;
};

// --- Prizes ---------------------------------------------------------------------------------------

interface Prize {
  id: number; position: number; titleEn: string; titleMn: string; descriptionEn: string; descriptionMn: string;
  inclusionsEn: string | null; inclusionsMn: string | null; exclusionsEn: string | null; exclusionsMn: string | null;
  estimatedValue: string | null; currency: string; fundingConfirmedAt: string | null; fundingConfirmedBy: string | null; internalNotes: string | null;
}

const PRIZE_FIELDS = [
  ["titleEn", "Title (English)", 1], ["titleMn", "Title (Mongolian)", 1], ["descriptionEn", "Description (English)", 3],
  ["descriptionMn", "Description (Mongolian)", 3], ["inclusionsEn", "Included (English)", 3], ["inclusionsMn", "Included (Mongolian)", 3],
  ["exclusionsEn", "Not included (English)", 3], ["exclusionsMn", "Not included (Mongolian)", 3],
  ["estimatedValue", "Estimated value (from a real quote)", 1], ["currency", "Currency", 1], ["internalNotes", "Internal notes (quote refs; never public)", 2],
] as const;

export function PrizesSection({ base, manage, owner }: { base: string; manage: boolean; owner: boolean }) {
  const [rows, reload] = useList<Prize>(`${base}/prizes`);
  const act = useAct();
  const [editing, setEditing] = useState<number | null>(null);
  const [form, setForm] = useState<Record<string, string>>({});
  const open = (position: number) => {
    const p = rows.find((r) => r.position === position);
    setForm(Object.fromEntries(PRIZE_FIELDS.map(([k]) => [k, p ? String(p[k] ?? "") : k === "currency" ? "USD" : ""])));
    setEditing(position);
  };
  const save = async () => {
    const body: Record<string, unknown> = {};
    for (const [k] of PRIZE_FIELDS) body[k] = form[k]?.trim() ? form[k].trim() : null;
    body.currency = (form.currency || "USD").trim().toUpperCase();
    if (await act(() => api(`${base}/prizes/${editing}`, { method: "PUT", body }), "Prize saved")) {
      setEditing(null);
      await reload();
    }
  };
  return (
    <Section title="Prizes" note="Three prizes. Enter only what a real supplier quote or owner decision supports. Editing a prize clears its funding confirmation. Only the owner confirms funding, and only with evidence. Nothing here is public until the campaign launches.">
      <ul className="divide-y divide-white/10">
        {[1, 2, 3].map((position) => {
          const p = rows.find((r) => r.position === position);
          return (
            <li key={position} className="py-3 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-white">Prize {position}: {p ? p.titleEn : <span className="text-[var(--hub-text-3)]">not defined</span>}</span>
                <span className="flex items-center gap-2">
                  {p && <Badge tone={p.fundingConfirmedAt ? "good" : "warn"}>{p.fundingConfirmedAt ? `Funding confirmed by ${p.fundingConfirmedBy}` : "Funding not confirmed"}</Badge>}
                  {p?.estimatedValue && <Badge>{p.estimatedValue} {p.currency}</Badge>}
                  {manage && <Button size="sm" variant="ghost" onClick={() => (editing === position ? setEditing(null) : open(position))}>{editing === position ? "Close" : p ? "Edit" : "Define"}</Button>}
                  {owner && p && !p.fundingConfirmedAt && (
                    <Button size="sm" onClick={() => {
                      const reason = ask("Evidence of funding (budget approval, supplier booking, account) — recorded in the audit log:");
                      if (reason) void act(() => api(`${base}/prizes/${position}/confirm-funding`, { body: { reason } }), "Funding confirmed").then(reload);
                    }}>Confirm funding</Button>
                  )}
                </span>
              </div>
              {editing === position && (
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {PRIZE_FIELDS.map(([k, label, rowsN]) => (
                    <label key={k} className="text-[var(--hub-text-2)]">{label}
                      {rowsN > 1 ? <Textarea rows={rowsN} value={form[k] ?? ""} onChange={(e) => setForm({ ...form, [k]: e.target.value })} />
                        : <Input value={form[k] ?? ""} onChange={(e) => setForm({ ...form, [k]: e.target.value })} />}
                    </label>
                  ))}
                  <Button variant="primary" onClick={save}>Save prize {position}</Button>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

// --- Rules ----------------------------------------------------------------------------------------

interface Rules { id: number; version: string; bodyEn: string; bodyMn: string; createdByName: string; createdAt: string }

export function RulesSection({ base, manage, current }: { base: string; manage: boolean; current: string | null }) {
  const [rows, reload] = useList<Rules>(`${base}/rules`);
  const act = useAct();
  const [view, setView] = useState<number | null>(null);
  const [form, setForm] = useState({ version: "", bodyEn: "", bodyMn: "" });
  const flagged = (text: string) => (text.match(/OWNER DECISION|LEGAL REVIEW REQUIRED|ЭЗНИЙ ШИЙДВЭР|ХУУЛЬЧИЙН ХЯНАЛТ/g) ?? []).length;
  return (
    <Section title="Official rules" note="Rules versions are insert-only and never edited. Set the campaign's rules version in Settings to the one approved; launch gates are tied to that version. Markers such as «OWNER DECISION» and «LEGAL REVIEW REQUIRED» must be resolved before approval.">
      <ul className="divide-y divide-white/10 text-sm">
        {rows.map((r) => (
          <li key={r.id} className="py-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-white">{r.version} · added by {r.createdByName} · {fmt(r.createdAt)}</span>
              <span className="flex items-center gap-2">
                {r.version === current && <Badge tone="accent">Campaign rules version</Badge>}
                {flagged(r.bodyEn + r.bodyMn) > 0 && <Badge tone="warn">{flagged(r.bodyEn + r.bodyMn)} open decisions</Badge>}
                <Button size="sm" variant="ghost" onClick={() => setView(view === r.id ? null : r.id)}>{view === r.id ? "Close" : "Read"}</Button>
              </span>
            </div>
            {view === r.id && (
              <div className="mt-3 grid gap-3 lg:grid-cols-2">
                <pre className="max-h-[32rem] overflow-y-auto whitespace-pre-wrap rounded-lg bg-black/30 p-3 text-xs text-[var(--hub-text-2)]">{r.bodyEn}</pre>
                <pre className="max-h-[32rem] overflow-y-auto whitespace-pre-wrap rounded-lg bg-black/30 p-3 text-xs text-[var(--hub-text-2)]">{r.bodyMn}</pre>
              </div>
            )}
          </li>
        ))}
        {rows.length === 0 && <p className="text-[var(--hub-text-3)]">No rules text stored.</p>}
      </ul>
      {manage && (
        <div className="mt-4 grid gap-2">
          <Input placeholder="New version, e.g. 2027-1" value={form.version} onChange={(e) => setForm({ ...form, version: e.target.value })} />
          <Textarea rows={6} placeholder="Full rules (English)" value={form.bodyEn} onChange={(e) => setForm({ ...form, bodyEn: e.target.value })} />
          <Textarea rows={6} placeholder="Full rules (Mongolian)" value={form.bodyMn} onChange={(e) => setForm({ ...form, bodyMn: e.target.value })} />
          <Button disabled={!form.version || form.bodyEn.length < 20 || form.bodyMn.length < 20}
            onClick={() => act(() => api(`${base}/rules`, { body: form }), "Rules version stored").then(async (ok) => { if (ok) { setForm({ version: "", bodyEn: "", bodyMn: "" }); await reload(); } })}>
            Store new version
          </Button>
        </div>
      )}
    </Section>
  );
}

// --- Judges ---------------------------------------------------------------------------------------

interface Judge { id: number; userId: number; name: string; role: string; coiDeclaredAt: string; coiNotes: string; appointedByName: string; appointedAt: string; removedAt: string | null; assigned: number; scored: number }
interface Person { id: number; name: string; role: string; roleLabel: string; status: string }

export function JudgesSection({ base, manage }: { base: string; manage: boolean }) {
  const [rows, reload] = useList<Judge>(`${base}/judges`);
  const [people] = useList<Person>("/hub/people");
  const act = useAct();
  const [form, setForm] = useState({ userId: "", role: "PANEL", coiDeclaredAt: "", coiNotes: "" });
  const candidates = people.filter((p) => p.role === "judge" && !rows.some((j) => j.userId === p.id && !j.removedAt));
  const active = rows.filter((j) => !j.removedAt);
  return (
    <Section title="Judges" note={`Planned panel: 3 judges + 1 reserve (now ${active.filter((j) => j.role === "PANEL").length} + ${active.filter((j) => j.role === "RESERVE").length}). Invite each judge under Employees with the "Campaign judge" role first; that role sees no customer data. Appoint only after they have signed the conflict-of-interest declaration.`}>
      <ul className="divide-y divide-white/10 text-sm">
        {rows.map((j) => (
          <li key={j.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
            <span className={j.removedAt ? "text-[var(--hub-text-3)] line-through" : "text-white"}>
              {j.name} · {j.role} · COI signed {fmt(j.coiDeclaredAt)} · {j.coiNotes} · scored {j.scored}/{j.assigned}
            </span>
            {manage && !j.removedAt && (
              <Button size="sm" variant="ghost" onClick={() => {
                const reason = ask("Why is this judge being removed? Their unscored videos go to the reserve.");
                if (reason) void act(() => api(`/hub/campaign/judges/${j.id}/remove`, { body: { reason } }), "Judge removed").then(reload);
              }}>Remove</Button>
            )}
          </li>
        ))}
        {rows.length === 0 && <p className="text-[var(--hub-text-3)]">No judges appointed.</p>}
      </ul>
      {manage && (
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <select className="rounded-lg border border-white/15 bg-black/20 px-3 py-2 text-sm text-white" value={form.userId} onChange={(e) => setForm({ ...form, userId: e.target.value })}>
            <option value="">{candidates.length ? "Choose a Campaign judge account" : "No accounts with the Campaign judge role"}</option>
            {candidates.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          <select className="rounded-lg border border-white/15 bg-black/20 px-3 py-2 text-sm text-white" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option value="PANEL">Panel judge</option>
            <option value="RESERVE">Reserve judge</option>
          </select>
          <Input placeholder="COI declaration signed at, e.g. 2027-01-10T10:00:00+08:00" value={form.coiDeclaredAt} onChange={(e) => setForm({ ...form, coiDeclaredAt: e.target.value })} />
          <Input placeholder="Where the signed declaration is kept, and anything declared" value={form.coiNotes} onChange={(e) => setForm({ ...form, coiNotes: e.target.value })} />
          <Button variant="primary" disabled={!form.userId || !form.coiDeclaredAt || form.coiNotes.trim().length < 3}
            onClick={() => act(() => api(`${base}/judges`, { body: { ...form, userId: Number(form.userId) } }), "Judge appointed").then(async (ok) => { if (ok) { setForm({ userId: "", role: "PANEL", coiDeclaredAt: "", coiNotes: "" }); await reload(); } })}>
            Appoint judge
          </Button>
        </div>
      )}
    </Section>
  );
}

// --- Judging results ------------------------------------------------------------------------------

interface Result { entryId: number; rank: number | null; final: string | null; languageAccuracy: string | null; pronunciation: string | null; tieBreak: string | null; scores: number; pending: number; tiedWith: number[] }
interface Results { complete: boolean; results: Result[]; unresolvedTies: number[][] }

export function JudgingSection({ base, status }: { base: string; status: string }) {
  const act = useAct();
  const [data, setData] = useState<Results | null>(null);
  const load = useCallback(async () => setData(await api<Results>(`${base}/results`)), [base]);
  const judging = status === "JUDGING";
  return (
    <Section title="Judging and results" note="Blind judging: judges see only the language level and the video, never names, emails or countries. Every qualified video goes to every panel judge. Ties are broken by language accuracy, then pronunciation, then a reserve judge's score.">
      <div className="flex flex-wrap gap-2">
        <Button disabled={!judging} onClick={() => act(() => api(`${base}/judging/assign`, { body: {} }), "Videos assigned").then(async (ok) => { if (ok) await load(); })}>Assign qualified videos to judges</Button>
        <Button variant="ghost" onClick={() => act(load)}>Show results</Button>
        {!judging && <span className="self-center text-xs text-[var(--hub-text-3)]">Assignment and tie-breaks are available in JUDGING.</span>}
      </div>
      {data && (
        <div className="mt-4 text-sm">
          <p className="text-[var(--hub-text-2)]">{data.complete ? "All scores are in." : "Scoring is not complete."}</p>
          {data.unresolvedTies.map((tie) => (
            <div key={tie.join("-")} className="mt-2 flex items-center gap-2 text-amber-200/90">
              Unresolved tie: entries {tie.join(", ")}
              {judging && <Button size="sm" onClick={() => act(() => api(`${base}/judging/tie-break`, { body: { entryIds: tie } }), "Sent to the reserve judge").then(async (ok) => { if (ok) await load(); })}>Send to reserve judge</Button>}
            </div>
          ))}
          <table className="mt-3 w-full text-left">
            <thead className="text-[var(--hub-text-3)]"><tr><th>Rank</th><th>Entry</th><th>Final</th><th>Language</th><th>Pronunciation</th><th>Tie-break</th><th>Scores</th></tr></thead>
            <tbody>
              {data.results.map((r) => (
                <tr key={r.entryId} className="border-t border-white/10 text-white">
                  <td>{r.rank ?? "—"}</td><td>#{r.entryId}</td><td>{r.final ?? "—"}</td><td>{r.languageAccuracy ?? "—"}</td>
                  <td>{r.pronunciation ?? "—"}</td><td>{r.tieBreak ?? "—"}</td><td>{r.scores} done / {r.pending} pending</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Section>
  );
}

// --- Winners --------------------------------------------------------------------------------------

interface Winner {
  id: number; entryId: number; rank: number; prizePosition: number | null; finalScore: string; status: string; studentName: string; studentEmail: string;
  countryCode: string; publicityConsent: boolean; contactedAt: string | null; responseDueAt: string | null; verifiedAt: string | null;
  verifiedByName: string | null; verificationNotes: string | null; fulfilmentStatus: string; fulfilmentNotes: string | null;
}

const NEXT_ACTIONS: Record<string, string[]> = {
  PROVISIONAL: ["contact", "decline", "forfeit"], CONTACTED: ["accept", "decline", "forfeit"],
  ACCEPTED: ["verify", "decline", "forfeit"], VERIFIED: ["forfeit"], RESERVE: [], DECLINED: [], FORFEITED: [],
};

export function WinnersSection({ base, status }: { base: string; status: string }) {
  const [rows, reload] = useList<Winner>(`${base}/winners`);
  const act = useAct();
  const verification = status === "WINNER_VERIFICATION";
  return (
    <Section title="Winners and prizes" note="Selected from the final ranking in WINNER_VERIFICATION: three provisional winners plus reserves. Contact sends the winner email with a reply deadline; verify only after checking identity, age, country, eligibility and the entry itself. A declined or forfeited prize passes to the next reserve. Prize arrangements are tracked per verified winner.">
      <Button disabled={!verification || rows.length > 0} onClick={() => act(() => api(`${base}/winners/select`, { body: {} }), "Winners selected").then(async (ok) => { if (ok) await reload(); })}>Select winners from the ranking</Button>
      <ul className="mt-4 divide-y divide-white/10 text-sm">
        {rows.map((w) => (
          <li key={w.id} className="py-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-white">
                Rank {w.rank} · {w.prizePosition ? `Prize ${w.prizePosition}` : "Reserve"} · {w.studentName} · {w.studentEmail} · {w.countryCode} · score {w.finalScore}
                {w.publicityConsent ? "" : " · no publicity consent"}
              </span>
              <span className="flex flex-wrap items-center gap-2">
                <Badge tone={w.status === "VERIFIED" ? "good" : ["DECLINED", "FORFEITED"].includes(w.status) ? "critical" : "warn"}>{w.status}</Badge>
                {verification && NEXT_ACTIONS[w.status]?.map((a) => (
                  <Button key={a} size="sm" variant={a === "forfeit" || a === "decline" ? "danger" : "ghost"} onClick={() => {
                    const notes = ask(`Notes for "${a}" (what was checked or said; recorded in the audit log):`);
                    if (notes) void act(() => api(`/hub/campaign/winners/${w.id}/action`, { body: { action: a, notes } }), "Recorded").then(reload);
                  }}>{a}</Button>
                ))}
              </span>
            </div>
            <p className="mt-1 text-xs text-[var(--hub-text-3)]">
              {w.contactedAt && `Contacted ${fmt(w.contactedAt)}, reply due ${fmt(w.responseDueAt)}. `}
              {w.verifiedAt && `Verified ${fmt(w.verifiedAt)} by ${w.verifiedByName}: ${w.verificationNotes}. `}
              {w.status === "VERIFIED" && `Prize: ${w.fulfilmentStatus}${w.fulfilmentNotes ? ` (${w.fulfilmentNotes})` : ""}`}
            </p>
            {w.status === "VERIFIED" && (
              <div className="mt-2 flex flex-wrap gap-2">
                {["ARRANGING", "BOOKED", "FULFILLED", "CANCELLED"].filter((s) => s !== w.fulfilmentStatus).map((s) => (
                  <Button key={s} size="sm" variant="ghost" onClick={() => {
                    const notes = ask(`Prize arrangement → ${s}. Notes (booking refs stay internal):`);
                    if (notes) void act(() => api(`/hub/campaign/winners/${w.id}/fulfilment`, { body: { status: s, notes } }), "Updated").then(reload);
                  }}>{s.toLowerCase()}</Button>
                ))}
              </div>
            )}
          </li>
        ))}
        {rows.length === 0 && <p className="mt-2 text-[var(--hub-text-3)]">No winners selected.</p>}
      </ul>
    </Section>
  );
}

// --- Entries --------------------------------------------------------------------------------------

interface EntryRow { id: number; studentName: string; studentEmail: string; countryCode: string; status: string; flagged: boolean; paymentDisputed: boolean; paymentVerifiedAt: string | null; examVerifiedAt: string | null; videoVerifiedAt: string | null }
interface EntryDetail extends EntryRow { tracker: { video?: { submissionId?: number } }; flagReason: string | null; disqualifiedReason: string | null }

export function EntriesSection({ base, manage }: { base: string; manage: boolean }) {
  const [q, setQ] = useState("");
  const [rows, reload] = useList<EntryRow>(`${base}/entries${q ? `?q=${encodeURIComponent(q)}` : ""}`);
  const act = useAct();
  const [open, setOpen] = useState<EntryDetail | null>(null);
  const show = async (id: number) => {
    await act(async () => setOpen(await api<EntryDetail>(`/hub/campaign/entries/${id}`)));
  };
  const entryAction = (id: number, path: string, body: Record<string, unknown>, ok: string) =>
    act(() => api(`/hub/campaign/entries/${id}/${path}`, { body }), ok).then(async (done) => {
      if (done) {
        await reload();
        await show(id);
      }
    });
  const watch = async (submissionId: number) => {
    await act(async () => {
      const { url } = await api<{ url: string }>(`/hub/campaign/submissions/${submissionId}/view-url`);
      window.open(url, "_blank", "noopener,noreferrer");
    });
  };
  return (
    <Section title="Entries" note="Eligibility is verified by the server: verified bank payment, passed exam, a checked video and the consents. Flag an entry to investigate it; disqualify only with a recorded reason. Viewing a video is recorded in the audit log.">
      <Input placeholder="Search name or email" value={q} onChange={(e) => setQ(e.target.value)} className="max-w-sm" />
      {rows.length === 0 ? <p className="mt-3 text-sm text-[var(--hub-text-3)]">No entries.</p> : (
        <ul className="mt-3 divide-y divide-white/10 text-sm">
          {rows.map((e) => (
            <li key={e.id} className="py-2">
              <div className="flex flex-wrap justify-between gap-2">
                <button className="text-left text-white hover:underline" onClick={() => (open?.id === e.id ? setOpen(null) : show(e.id))}>
                  #{e.id} · {e.studentName} · {e.studentEmail} · {e.countryCode}
                </button>
                <span className="flex gap-2">
                  <Badge tone={e.status === "QUALIFIED" ? "good" : e.status === "DISQUALIFIED" ? "critical" : "neutral"}>{e.status}</Badge>
                  <Badge tone={e.paymentVerifiedAt ? "good" : "neutral"}>payment</Badge>
                  <Badge tone={e.examVerifiedAt ? "good" : "neutral"}>exam</Badge>
                  <Badge tone={e.videoVerifiedAt ? "good" : "neutral"}>video</Badge>
                  {e.flagged && <Badge tone="warn">flagged</Badge>}
                  {e.paymentDisputed && <Badge tone="critical">disputed</Badge>}
                </span>
              </div>
              {open?.id === e.id && (
                <div className="mt-2 grid gap-2 rounded-lg border border-white/10 p-3">
                  {open.flagReason && <p className="text-amber-200/90">Flag: {open.flagReason}</p>}
                  {open.disqualifiedReason && <p className="text-red-300">Disqualified: {open.disqualifiedReason}</p>}
                  <pre className="max-h-64 overflow-auto whitespace-pre-wrap text-xs text-[var(--hub-text-2)]">{JSON.stringify(open.tracker, null, 2)}</pre>
                  <div className="flex flex-wrap gap-2">
                    {open.tracker.video?.submissionId && <Button size="sm" onClick={() => watch(open.tracker.video!.submissionId!)}>Watch video</Button>}
                    {manage && <Button size="sm" variant="ghost" onClick={() => { const reason = ask(open.flagged ? "Why clear the flag?" : "Why flag this entry?"); if (reason) void entryAction(e.id, "flag", { on: !open.flagged, reason }, "Saved"); }}>{open.flagged ? "Clear flag" : "Flag"}</Button>}
                    {manage && <Button size="sm" variant="ghost" onClick={() => { const reason = ask(open.paymentDisputed ? "Why is the dispute resolved?" : "Describe the payment dispute or chargeback:"); if (reason) void entryAction(e.id, "dispute", { on: !open.paymentDisputed, reason }, "Saved"); }}>{open.paymentDisputed ? "Resolve dispute" : "Mark payment disputed"}</Button>}
                    {manage && open.status !== "DISQUALIFIED" && <Button size="sm" variant="danger" onClick={() => { const reason = ask("Reason for disqualification (the rules clause and evidence):"); if (reason) void entryAction(e.id, "disqualify", { reason }, "Disqualified"); }}>Disqualify</Button>}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

// --- Announcement list ----------------------------------------------------------------------------

interface Subscribers { pending: number; confirmed: number; unsubscribed: number; sends: { kind: string; sentBy: string; at: string; recipients: number }[] }

export function AnnouncementsSection({ base, owner, status }: { base: string; owner: boolean; status: string }) {
  const act = useAct();
  const toast = useToast();
  const [data, setData] = useState<Subscribers | null>(null);
  const load = useCallback(async () => setData(await api<Subscribers>(`${base}/subscribers`)), [base]);
  useEffect(() => {
    api<Subscribers>(`${base}/subscribers`).then(setData, (e) => toast(message(e), "critical"));
  }, [base, toast]);
  const launched = data?.sends.some((s) => s.kind === "launch");
  return (
    <Section title="Announcement email list" note="Double opt-in only: people sign up on the public campaign page and confirm by email. The launch email goes once, only to confirmed subscribers, only while entries are open; every message carries an unsubscribe link. No other list is ever emailed.">
      {data && (
        <div className="flex flex-wrap gap-2">
          <Badge tone="good">Confirmed: {data.confirmed}</Badge>
          <Badge>Waiting for confirmation: {data.pending}</Badge>
          <Badge>Unsubscribed: {data.unsubscribed}</Badge>
        </div>
      )}
      {data?.sends.map((s) => <p key={s.kind} className="mt-2 text-sm text-[var(--hub-text-2)]">{s.kind} email sent {fmt(s.at)} by {s.sentBy} to {s.recipients} subscribers.</p>)}
      {owner && (
        <div className="mt-4 flex flex-wrap gap-2">
          <Button onClick={() => act(async () => {
            const r = await api<{ acceptedByMailService: boolean[] }>(`${base}/announce`, { body: { test: true } });
            toast(r.acceptedByMailService.every(Boolean) ? "Accepted by the mail service (EN + MN). Check your inbox to confirm delivery." : "The mail service did not accept the test. Check the mail settings.", r.acceptedByMailService.every(Boolean) ? "good" : "critical");
          })}>Send me a test (EN + MN)</Button>
          <Button variant="primary" disabled={status !== "ENROLLMENT_OPEN" || launched || !data?.confirmed} onClick={() => {
            if (window.confirm(`Send the launch email to ${data?.confirmed} confirmed subscribers? It can be sent only once.`)) {
              void act(() => api(`${base}/announce`, { body: { test: false } }), "Launch email queued").then(load);
            }
          }}>Send launch email</Button>
        </div>
      )}
    </Section>
  );
}
