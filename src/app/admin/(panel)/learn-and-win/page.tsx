"use client";

import { Trophy } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useHub } from "@/components/admin/admin-shell";
import { Badge, Button, EmptyState, GlassCard, Input, PageHeader, Textarea, useToast } from "@/components/hub/ui";
import { ApiError, api } from "@/lib/api";

/**
 * Business Hub › Learn & Win campaign administration.
 * The API enforces every rule (campaign.view / campaign.manage; status changes, gate approvals, exam
 * approvals and budget are owner-only; enrollment also needs CAMPAIGN_ENROLLMENT_ACTIVATION on the
 * server). This page only shows what the API allows and why something is blocked.
 */

const SLUG = "learn-and-win-2027";
const DATE_FIELDS = [
  ["announcementStart", "Announcement start"], ["enrollmentStart", "Enrollment opens"], ["enrollmentEnd", "Enrollment closes"],
  ["learningDeadline", "Learning deadline"], ["videoDeadline", "Video deadline"], ["judgingStart", "Judging starts"],
  ["judgingEnd", "Judging ends"], ["winnerAnnouncementAt", "Winner announcement"], ["rulesEffectiveAt", "Rules effective"],
] as const;

interface CampaignRow {
  id: number; slug: string; name: string; status: string; timezone: string; budgetLimit: string | null; budgetCurrency: string;
  rulesVersion: string | null; minAge: number; examPassPercent: number; videoMinSeconds: number; videoMaxSeconds: number;
  videoMaxBytes: number; [key: string]: unknown;
}
interface Gate { gate: string; label: string; approved: boolean; stale: boolean; approvedByName: string | null; approvedAt: string | null; notes: string | null; evidenceRef: string | null; rulesVersion: string | null }
interface Detail { campaign: CampaignRow; gates: Gate[]; blockers: Record<string, string[]>; allowedTransitions: string[]; storageConfigured: boolean; activationSwitch: boolean; counts: Record<string, number> }
interface Country { countryCode: string; eligible: boolean; note: string | null }
interface Bundle { courseSlug: string; title: string; includes: string[]; multiLevel: boolean; configured: boolean; enabled: boolean; examCourseSlugs: string[]; examsApproved: boolean }
interface Exam { id: number; courseSlug: string; title: string; status: string; questionCount: number; timeLimitMinutes: number; passPercent: number; maxAttempts: number; version: number; reviewerName: string | null; activeQuestions: number; problems: string[] }
interface Question { id: number; prompt: string; options: string[]; correctIndex: number; points: number; active: boolean }
interface ExamDetail extends Exam { questions: Question[] }
interface Verification { id: number; orderReference: string; receivedAt: string; verifiedAt: string; bankTransactionRef: string; amount: string; currency: string; notes: string; verifiedByName: string; voidedAt: string | null; voidReason: string | null }
interface EntryRow { id: number; studentName: string; studentEmail: string; countryCode: string; status: string; flagged: boolean; paymentDisputed: boolean; paymentVerifiedAt: string | null; examVerifiedAt: string | null; videoVerifiedAt: string | null }
interface AuditRow { id: number; actorName: string | null; action: string; summary: string; createdAt: string }

function message(err: unknown): string {
  if (err instanceof ApiError) return Object.values(err.fieldErrors)[0] ?? err.message;
  return String(err);
}

const fmt = (iso: string | null | undefined) => (iso ? new Date(iso).toISOString().replace(".000Z", "Z") : "TBD");

function Section({ title, children, note }: { title: string; children: React.ReactNode; note?: string }) {
  return (
    <GlassCard className="p-5 sm:p-6">
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      {note && <p className="mt-1 text-sm text-[var(--hub-text-3)]">{note}</p>}
      <div className="mt-4">{children}</div>
    </GlassCard>
  );
}

async function fetchDetail(): Promise<Detail | null> {
  const list = await api<CampaignRow[]>("/hub/campaign");
  const row = list.find((c) => c.slug === SLUG);
  return row ? await api<Detail>(`/hub/campaign/${row.id}`) : null;
}

export default function LearnAndWinAdmin() {
  const { me, can } = useHub();
  const toast = useToast();
  const [detail, setDetail] = useState<Detail | null | undefined>(undefined);
  const owner = me.isOwner;
  const manage = can("campaign.manage");

  const load = useCallback(async () => setDetail(await fetchDetail()), []);
  useEffect(() => {
    fetchDetail().then(setDetail, (e) => toast(message(e), "critical"));
  }, [toast]);

  const run = async (fn: () => Promise<unknown>, ok?: string) => {
    try {
      await fn();
      if (ok) toast(ok, "good");
      await load();
    } catch (e) {
      toast(message(e), "critical");
    }
  };

  if (detail === undefined) return <p className="text-[var(--hub-text-3)]">Loading…</p>;
  if (detail === null) {
    return (
      <>
        <PageHeader eyebrow="Education" title="Learn & Win" />
        <GlassCard>
          <EmptyState icon={Trophy} title="No campaign record yet"
            description="Creating it stores one DRAFT record with every date TBD and no budget. Nothing becomes public."
            action={manage ? <Button variant="primary" onClick={() => run(() => api("/hub/campaign", { body: { slug: SLUG, name: "STEPPEUM LEARN & WIN 2027" } }), "Created (DRAFT)")}>Create DRAFT campaign</Button> : undefined} />
        </GlassCard>
      </>
    );
  }
  const c = detail.campaign;
  const base = `/hub/campaign/${c.id}`;

  return (
    <>
      <PageHeader eyebrow="Education" title={c.name}
        description="Status, launch gates, eligible courses, exams and payment reconciliation. Enrollment stays closed until every gate is approved by the owner and the server's activation switch is on." />
      <div className="grid gap-6">
        <Section title="Status">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={c.status === "DRAFT" ? "neutral" : c.status === "SUSPENDED" ? "critical" : "accent"} dot>{c.status}</Badge>
            <Badge tone={detail.activationSwitch ? "warn" : "neutral"}>Activation switch: {detail.activationSwitch ? "ON" : "off"}</Badge>
            <Badge tone={detail.storageConfigured ? "good" : "neutral"}>Video storage: {detail.storageConfigured ? "configured" : "not configured"}</Badge>
            {Object.entries(detail.counts).map(([k, n]) => <Badge key={k}>{k}: {n}</Badge>)}
          </div>
          <div className="mt-5 grid gap-4">
            {detail.allowedTransitions.map((to) => (
              <Transition key={to} to={to} blockers={detail.blockers[to] ?? []} allowed={to === "SUSPENDED" ? manage : owner}
                onGo={(reason) => run(() => api(`${base}/status`, { body: { to, reason } }), `Moved to ${to}`)} />
            ))}
          </div>
        </Section>

        <Section title="Launch gates" note="Each approval records who, when, notes, evidence and the rules version. Only the owner can approve. Record an approval only when it really happened.">
          <ul className="divide-y divide-white/10">
            {detail.gates.map((g) => <GateRow key={g.gate} gate={g} owner={owner}
              onApprove={(notes, evidenceRef) => run(() => api(`${base}/gates/${g.gate}/approve`, { body: { notes, evidenceRef: evidenceRef || null } }), "Approval recorded")}
              onRevoke={(reason) => run(() => api(`${base}/gates/${g.gate}/revoke`, { body: { reason } }), "Approval revoked")} />)}
          </ul>
        </Section>

        <SettingsSection detail={detail} manage={manage} owner={owner} onSave={(body) => run(() => api(base, { method: "PATCH", body }), "Saved")} />
        <CountriesSection base={base} manage={manage} />
        <BundlesSection base={base} manage={manage} />
        <ExamsSection base={base} manage={manage} owner={owner} />
        {can("education.approve") && <ReconciliationSection base={base} manage={manage} />}
        <EntriesSection base={base} />
        {can("audit.view") && <AuditSection base={base} />}
      </div>
    </>
  );
}

function Transition({ to, blockers, allowed, onGo }: { to: string; blockers: string[]; allowed: boolean; onGo: (reason: string) => void }) {
  const [reason, setReason] = useState("");
  return (
    <div className="rounded-xl border border-white/10 p-4">
      <p className="font-medium text-white">→ {to}</p>
      {blockers.length > 0 ? (
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-amber-200/90">{blockers.map((b) => <li key={b}>{b}</li>)}</ul>
      ) : (
        <p className="mt-1 text-sm text-emerald-200/90">No blockers.</p>
      )}
      {allowed && blockers.length === 0 && (
        <div className="mt-3 flex gap-2">
          <Input placeholder="Reason (recorded in the audit log)" value={reason} onChange={(e) => setReason(e.target.value)} />
          <Button variant={to === "SUSPENDED" ? "danger" : "primary"} disabled={reason.trim().length < 3} onClick={() => onGo(reason)}>Confirm</Button>
        </div>
      )}
    </div>
  );
}

function GateRow({ gate, owner, onApprove, onRevoke }: { gate: Gate; owner: boolean; onApprove: (n: string, e: string) => void; onRevoke: (r: string) => void }) {
  const [open, setOpen] = useState(false);
  const [notes, setNotes] = useState("");
  const [evidence, setEvidence] = useState("");
  return (
    <li className="py-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-white">{gate.label}</p>
        <div className="flex items-center gap-2">
          <Badge tone={gate.approved ? "good" : gate.stale ? "warn" : "neutral"}>{gate.approved ? "Approved" : gate.stale ? "Stale (old rules version)" : "Not approved"}</Badge>
          {owner && <Button size="sm" variant="ghost" onClick={() => setOpen(!open)}>{open ? "Close" : gate.approvedByName ? "Manage" : "Record approval"}</Button>}
        </div>
      </div>
      {gate.approvedByName && (
        <p className="mt-1 text-xs text-[var(--hub-text-3)]">
          {gate.approvedByName} · {fmt(gate.approvedAt)} · rules {gate.rulesVersion ?? "—"} · {gate.notes}{gate.evidenceRef ? ` · ${gate.evidenceRef}` : ""}
        </p>
      )}
      {open && (
        <div className="mt-3 grid gap-2">
          <Textarea rows={2} placeholder="Who approved it and on what basis (required)" value={notes} onChange={(e) => setNotes(e.target.value)} />
          <Input placeholder="Evidence reference (document, email, memo)" value={evidence} onChange={(e) => setEvidence(e.target.value)} />
          <div className="flex gap-2">
            <Button size="sm" variant="primary" disabled={notes.trim().length < 3} onClick={() => onApprove(notes, evidence)}>Record approval</Button>
            {gate.approvedByName && <Button size="sm" variant="danger" disabled={notes.trim().length < 3} onClick={() => onRevoke(notes)}>Revoke (notes = reason)</Button>}
          </div>
        </div>
      )}
    </li>
  );
}

function SettingsSection({ detail, manage, owner, onSave }: { detail: Detail; manage: boolean; owner: boolean; onSave: (b: Record<string, unknown>) => void }) {
  const c = detail.campaign;
  const [form, setForm] = useState<Record<string, string>>({});
  const val = (k: string, fallback: unknown) => form[k] ?? (fallback == null ? "" : String(fallback));
  const save = () => {
    const body: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(form)) {
      const isDate = DATE_FIELDS.some(([f]) => f === k);
      if (isDate || k === "budgetLimit" || k === "rulesVersion") body[k] = v.trim() === "" ? null : v.trim();
      else if (["minAge", "examPassPercent", "videoMinSeconds", "videoMaxSeconds"].includes(k)) body[k] = Number(v);
      else body[k] = v;
    }
    onSave(body);
    setForm({});
  };
  return (
    <Section title="Settings" note={`Dates are stored in UTC and shown to participants in ${c.timezone}. Enter them with an offset, e.g. 2027-02-01T00:00:00+08:00. Empty = TBD. The budget is a planning ceiling only (owner).`}>
      <div className="grid gap-3 sm:grid-cols-2">
        {DATE_FIELDS.map(([k, label]) => (
          <label key={k} className="text-sm text-[var(--hub-text-2)]">{label}
            <Input disabled={!manage} value={val(k, c[k])} placeholder="TBD" onChange={(e) => setForm({ ...form, [k]: e.target.value })} />
          </label>
        ))}
        <label className="text-sm text-[var(--hub-text-2)]">Rules version
          <Input disabled={!manage} value={val("rulesVersion", c.rulesVersion)} placeholder="not set" onChange={(e) => setForm({ ...form, rulesVersion: e.target.value })} />
        </label>
        <label className="text-sm text-[var(--hub-text-2)]">Proposed budget ceiling ({c.budgetCurrency})
          <Input disabled={!owner} value={val("budgetLimit", c.budgetLimit)} placeholder="not set" onChange={(e) => setForm({ ...form, budgetLimit: e.target.value })} />
        </label>
        <label className="text-sm text-[var(--hub-text-2)]">Minimum age
          <Input disabled={!manage} type="number" value={val("minAge", c.minAge)} onChange={(e) => setForm({ ...form, minAge: e.target.value })} />
        </label>
        <label className="text-sm text-[var(--hub-text-2)]">Exam pass mark % (min 80)
          <Input disabled={!manage} type="number" value={val("examPassPercent", c.examPassPercent)} onChange={(e) => setForm({ ...form, examPassPercent: e.target.value })} />
        </label>
        <label className="text-sm text-[var(--hub-text-2)]">Video min seconds
          <Input disabled={!manage} type="number" value={val("videoMinSeconds", c.videoMinSeconds)} onChange={(e) => setForm({ ...form, videoMinSeconds: e.target.value })} />
        </label>
        <label className="text-sm text-[var(--hub-text-2)]">Video max seconds
          <Input disabled={!manage} type="number" value={val("videoMaxSeconds", c.videoMaxSeconds)} onChange={(e) => setForm({ ...form, videoMaxSeconds: e.target.value })} />
        </label>
      </div>
      {manage && <Button className="mt-4" variant="primary" disabled={Object.keys(form).length === 0} onClick={save}>Save settings</Button>}
    </Section>
  );
}

function useList<T>(path: string): [T[], () => Promise<void>] {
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

function CountriesSection({ base, manage }: { base: string; manage: boolean }) {
  const [rows, reload] = useList<Country>(`${base}/countries`);
  const toast = useToast();
  const [code, setCode] = useState("");
  const set = async (cc: string, eligible: boolean) => {
    try {
      await api(`${base}/countries/${cc}`, { method: "PUT", body: { eligible } });
      setCode("");
      await reload();
    } catch (e) {
      toast(message(e), "critical");
    }
  };
  return (
    <Section title="Countries" note="Unlisted countries cannot enter. Mark a country eligible only after the legal country review.">
      <div className="flex flex-wrap gap-2">
        {rows.map((r) => (
          <button key={r.countryCode} disabled={!manage} onClick={() => set(r.countryCode, !r.eligible)}>
            <Badge tone={r.eligible ? "good" : "critical"}>{r.countryCode} {r.eligible ? "eligible" : "excluded"}</Badge>
          </button>
        ))}
        {rows.length === 0 && <p className="text-sm text-[var(--hub-text-3)]">No countries configured.</p>}
      </div>
      {manage && (
        <div className="mt-3 flex max-w-sm gap-2">
          <Input placeholder="ISO code, e.g. DE" maxLength={2} value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} />
          <Button disabled={code.length !== 2} onClick={() => set(code, false)}>Add (excluded)</Button>
        </div>
      )}
    </Section>
  );
}

function BundlesSection({ base, manage }: { base: string; manage: boolean }) {
  const [rows, reload] = useList<Bundle>(`${base}/bundles`);
  const toast = useToast();
  const [show, setShow] = useState(false);
  const levels = (b: Bundle) => b.includes.filter((s) => /-(a1|a2|b1|b2|c1|c2)(-|$)/.test(s));
  const set = async (b: Bundle, enabled: boolean, exam: string) => {
    try {
      await api(`${base}/bundles/${b.courseSlug}`, { method: "PUT", body: { enabled, examCourseSlugs: [exam] } });
      await reload();
    } catch (e) {
      toast(message(e), "critical");
    }
  };
  const visible = rows.filter((b) => !b.multiLevel && levels(b).length === 1 && (show || b.configured));
  return (
    <Section title="Eligible courses and bundles" note="Nothing is eligible by default. Single levels and starter packs only. A bundle can be enabled only when its exam is approved.">
      <Button size="sm" variant="ghost" onClick={() => setShow(!show)}>{show ? "Show configured only" : "Show all candidates"}</Button>
      <ul className="mt-3 divide-y divide-white/10">
        {visible.map((b) => (
          <li key={b.courseSlug} className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm">
            <span className="text-white">{b.title} <span className="text-[var(--hub-text-3)]">({b.courseSlug}; exam: {levels(b)[0]})</span></span>
            <span className="flex items-center gap-2">
              <Badge tone={b.enabled ? "good" : "neutral"}>{b.enabled ? "Eligible" : "Not eligible"}</Badge>
              {b.configured && <Badge tone={b.examsApproved ? "good" : "warn"}>{b.examsApproved ? "Exam approved" : "Exam not approved"}</Badge>}
              {manage && <Button size="sm" onClick={() => set(b, !b.enabled, levels(b)[0])}>{b.enabled ? "Disable" : b.configured ? "Enable" : "Add (disabled)"}</Button>}
              {manage && !b.configured && <Button size="sm" variant="ghost" onClick={() => set(b, false, levels(b)[0])}>Configure</Button>}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function ExamsSection({ base, manage, owner }: { base: string; manage: boolean; owner: boolean }) {
  const [rows, reload] = useList<Exam>(`${base}/exams`);
  const toast = useToast();
  const [course, setCourse] = useState("");
  const [openId, setOpenId] = useState<number | null>(null);
  const create = async () => {
    try {
      await api(`${base}/exams`, { body: { courseSlug: course.trim(), title: `Final exam: ${course.trim()}` } });
      setCourse("");
      await reload();
    } catch (e) {
      toast(message(e), "critical");
    }
  };
  return (
    <Section title="Final exams" note="Questions are stored and graded on the server; students never receive the answers. Each exam must be reviewed by a qualified language reviewer and approved by the owner. Do not publish machine-generated questions without review.">
      <ul className="divide-y divide-white/10">
        {rows.map((e) => (
          <li key={e.id} className="py-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="text-white">{e.courseSlug} · v{e.version} · {e.activeQuestions} active / draws {e.questionCount} · pass {e.passPercent}% · {e.maxAttempts} attempts · {e.timeLimitMinutes} min</span>
              <span className="flex items-center gap-2">
                <Badge tone={e.status === "APPROVED" ? "good" : e.status === "IN_REVIEW" ? "warn" : "neutral"}>{e.status}</Badge>
                {manage && <Button size="sm" variant="ghost" onClick={() => setOpenId(openId === e.id ? null : e.id)}>{openId === e.id ? "Close" : "Open"}</Button>}
              </span>
            </div>
            {e.problems.length > 0 && <p className="mt-1 text-xs text-amber-200/90">{e.problems.join(" ")}</p>}
            {openId === e.id && <ExamEditor id={e.id} owner={owner} onChange={reload} />}
          </li>
        ))}
        {rows.length === 0 && <p className="text-sm text-[var(--hub-text-3)]">No exams yet.</p>}
      </ul>
      {manage && (
        <div className="mt-3 flex max-w-lg gap-2">
          <Input placeholder="Course slug, e.g. korean-elementary-a2" value={course} onChange={(e) => setCourse(e.target.value)} />
          <Button disabled={!course.trim()} onClick={create}>Create exam (draft)</Button>
        </div>
      )}
    </Section>
  );
}

function ExamEditor({ id, owner, onChange }: { id: number; owner: boolean; onChange: () => Promise<void> }) {
  const toast = useToast();
  const [exam, setExam] = useState<ExamDetail | null>(null);
  const [prompt, setPrompt] = useState("");
  const [options, setOptions] = useState("");
  const [correct, setCorrect] = useState(0);
  const [reviewer, setReviewer] = useState("");
  const [notes, setNotes] = useState("");
  const load = useCallback(async () => setExam(await api<ExamDetail>(`/hub/campaign/exams/${id}`)), [id]);
  useEffect(() => {
    api<ExamDetail>(`/hub/campaign/exams/${id}`).then(setExam, (e) => toast(message(e), "critical"));
  }, [id, toast]);
  const act = async (path: string, body?: unknown, method?: string) => {
    try {
      await api(`/hub/campaign/exams/${id}${path}`, { body: body ?? {}, method });
      await load();
      await onChange();
    } catch (e) {
      toast(message(e), "critical");
    }
  };
  if (!exam) return null;
  const draft = exam.status === "DRAFT";
  return (
    <div className="mt-3 grid gap-3 rounded-xl border border-white/10 p-4">
      {draft && (
        <div className="flex flex-wrap gap-2 text-sm">
          {(["questionCount", "timeLimitMinutes", "passPercent", "maxAttempts"] as const).map((k) => (
            <label key={k} className="text-[var(--hub-text-2)]">{k}
              <Input type="number" defaultValue={exam[k]} onBlur={(e) => Number(e.target.value) !== exam[k] && act("", { [k]: Number(e.target.value) }, "PATCH")} />
            </label>
          ))}
        </div>
      )}
      <ol className="list-decimal space-y-2 pl-5 text-sm">
        {exam.questions.map((q) => (
          <li key={q.id} className={q.active ? "text-white" : "text-[var(--hub-text-3)] line-through"}>
            {q.prompt} — {q.options.map((o, i) => <span key={i} className={i === q.correctIndex ? "text-emerald-200" : ""}>{i ? " / " : ""}{o}</span>)}
            {draft && <Button size="sm" variant="ghost" onClick={() => act(`/questions/${q.id}`, { ...q, active: !q.active }, "PUT")}>{q.active ? "Deactivate" : "Activate"}</Button>}
          </li>
        ))}
      </ol>
      {draft && (
        <div className="grid gap-2">
          <Textarea rows={2} placeholder="Question" value={prompt} onChange={(e) => setPrompt(e.target.value)} />
          <Textarea rows={3} placeholder="Options, one per line (2–6)" value={options} onChange={(e) => setOptions(e.target.value)} />
          <label className="text-sm text-[var(--hub-text-2)]">Correct option number (1 = first line)
            <Input type="number" min={1} value={correct + 1} onChange={(e) => setCorrect(Number(e.target.value) - 1)} />
          </label>
          <div className="flex gap-2">
            <Button disabled={!prompt.trim()} onClick={() => act("/questions", { prompt, options: options.split("\n").map((o) => o.trim()).filter(Boolean), correctIndex: correct }).then(() => (setPrompt(""), setOptions("")))}>Add question</Button>
            <Button variant="primary" onClick={() => act("/submit-review")}>Send for review (locks it)</Button>
          </div>
        </div>
      )}
      {exam.status === "IN_REVIEW" && owner && (
        <div className="grid gap-2">
          <Input placeholder="Qualified reviewer's name" value={reviewer} onChange={(e) => setReviewer(e.target.value)} />
          <Textarea rows={2} placeholder="Review notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
          <Button variant="primary" disabled={!reviewer.trim() || notes.trim().length < 3} onClick={() => act("/approve", { reviewerName: reviewer, notes })}>Approve exam</Button>
        </div>
      )}
      {!draft && (
        <Button variant="ghost" onClick={() => {
          const reason = window.prompt("Why reopen this exam as a draft? (Bundles that use it are disabled.)");
          if (reason && reason.trim().length >= 3) void act("/reopen", { reason });
        }}>Reopen as draft</Button>
      )}
    </div>
  );
}

function ReconciliationSection({ base, manage }: { base: string; manage: boolean }) {
  const [rows, reload] = useList<Verification>(`${base}/payment-verifications`);
  const toast = useToast();
  const [form, setForm] = useState({ orderReference: "", receivedAt: "", bankTransactionRef: "", notes: "" });
  const save = async () => {
    try {
      await api(`${base}/payment-verifications`, { body: form });
      setForm({ orderReference: "", receivedAt: "", bankTransactionRef: "", notes: "" });
      await reload();
    } catch (e) {
      toast(message(e), "critical");
    }
  };
  const voidIt = async (id: number) => {
    const reason = window.prompt("Reason for voiding this verification?");
    if (!reason || reason.trim().length < 3) return;
    try {
      await api(`/hub/campaign/payment-verifications/${id}/void`, { body: { reason } });
      await reload();
    } catch (e) {
      toast(message(e), "critical");
    }
  };
  return (
    <Section title="Bank-transfer reconciliation" note="Record the time the BANK received the money, from the statement, with its offset. That time (not today's date) decides eligibility. One record per order; each bank transaction can be used once. The order must already be approved under Course payments.">
      {manage && (
        <div className="grid gap-2 sm:grid-cols-2">
          <Input placeholder="Order reference, e.g. SL-7KQ2PD" value={form.orderReference} onChange={(e) => setForm({ ...form, orderReference: e.target.value })} />
          <Input placeholder="Bank received at, e.g. 2027-02-03T14:20:00+08:00" value={form.receivedAt} onChange={(e) => setForm({ ...form, receivedAt: e.target.value })} />
          <Input placeholder="Bank transaction reference" value={form.bankTransactionRef} onChange={(e) => setForm({ ...form, bankTransactionRef: e.target.value })} />
          <Input placeholder="Supporting notes (statement, page, line)" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          <Button variant="primary" onClick={save}>Record verification</Button>
        </div>
      )}
      <ul className="mt-4 divide-y divide-white/10 text-sm">
        {rows.map((v) => (
          <li key={v.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
            <span className={v.voidedAt ? "text-[var(--hub-text-3)] line-through" : "text-white"}>
              {v.orderReference} · received {fmt(v.receivedAt)} · verified {fmt(v.verifiedAt)} by {v.verifiedByName} · {v.bankTransactionRef} · {v.amount} {v.currency}
            </span>
            {!v.voidedAt && manage && <Button size="sm" variant="ghost" onClick={() => voidIt(v.id)}>Void</Button>}
          </li>
        ))}
      </ul>
    </Section>
  );
}

function EntriesSection({ base }: { base: string }) {
  const [rows] = useList<EntryRow>(`${base}/entries`);
  return (
    <Section title="Entries">
      {rows.length === 0 ? <p className="text-sm text-[var(--hub-text-3)]">No entries.</p> : (
        <ul className="divide-y divide-white/10 text-sm">
          {rows.map((e) => (
            <li key={e.id} className="flex flex-wrap justify-between gap-2 py-2">
              <span className="text-white">{e.studentName} · {e.studentEmail} · {e.countryCode}</span>
              <span className="flex gap-2">
                <Badge tone={e.status === "QUALIFIED" ? "good" : e.status === "DISQUALIFIED" ? "critical" : "neutral"}>{e.status}</Badge>
                <Badge tone={e.paymentVerifiedAt ? "good" : "neutral"}>payment</Badge>
                <Badge tone={e.examVerifiedAt ? "good" : "neutral"}>exam</Badge>
                <Badge tone={e.videoVerifiedAt ? "good" : "neutral"}>video</Badge>
                {e.flagged && <Badge tone="warn">flagged</Badge>}
                {e.paymentDisputed && <Badge tone="critical">disputed</Badge>}
              </span>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

function AuditSection({ base }: { base: string }) {
  const [rows] = useList<AuditRow>(`${base}/audit`);
  return (
    <Section title="Campaign audit log" note="Append-only. Every campaign change is recorded here.">
      <ul className="max-h-80 divide-y divide-white/10 overflow-y-auto text-sm">
        {rows.map((a) => (
          <li key={a.id} className="py-2 text-[var(--hub-text-2)]">{fmt(a.createdAt)} · {a.actorName ?? "system"} · {a.summary}</li>
        ))}
      </ul>
    </Section>
  );
}
