"use client";

import { CheckCircle2, Circle, Clock, XCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { CAMPAIGN_SLUG, campaignTime, copy, fill, stateLabel } from "@/content/campaign-copy";
import { ApiError, api } from "@/lib/api";
import { href, t } from "@/lib/i18n";
import { useLocale } from "./locale-provider";

type State = "not_started" | "in_progress" | "completed" | "under_review" | "rejected" | "expired";

interface Step {
  state: State;
  detail: string | null;
}

export interface Tracker {
  campaign: {
    status: string;
    timezone: string;
    enrollmentEnd: string | null;
    learningDeadline: string | null;
    videoDeadline: string | null;
    examPassPercent: number;
    videoMinSeconds: number;
    videoMaxSeconds: number;
  };
  canEnter: boolean;
  eligibleCountries: string[];
  entry: null | {
    entryStatus: string;
    qualified: boolean;
    payment: Step;
    exam: Step & {
      exams: { courseSlug: string; state: State; available?: boolean; attemptsUsed: number; maxAttempts: number | null; bestScore: number | null; maxScore: number | null }[];
    };
    video: Step;
    consents: Step;
    progressCourses: string[];
    eligibleBundles?: string[];
  };
}

// The backend decides; these only decide which buttons to show.
const ACTIVE = ["ENROLLMENT_OPEN", "ENROLLMENT_CLOSED", "LEARNING_IN_PROGRESS"];

const ICON: Record<State, typeof Circle> = {
  not_started: Circle, in_progress: Clock, under_review: Clock, completed: CheckCircle2, rejected: XCircle, expired: XCircle,
};

function Row({ title, step, children }: { title: string; step: Step; children?: React.ReactNode }) {
  const { locale } = useLocale();
  const Icon = ICON[step.state];
  return (
    <li className="flex gap-4 border-t border-line py-5 first:border-t-0">
      <Icon aria-hidden className={step.state === "completed" ? "mt-0.5 size-5 text-accent" : "mt-0.5 size-5 text-ink-3"} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-medium text-ink">{title}</p>
          <p className="text-sm text-ink-3">{t(stateLabel[step.state], locale)}</p>
        </div>
        {step.detail && <p className="mt-1 text-sm text-ink-2">{step.detail}</p>}
        {children}
      </div>
    </li>
  );
}

export function CampaignTracker({ initial, progress, packs = [] }: {
  initial: Tracker; progress: { title: string; done: number; total: number }[]; packs?: { slug: string; title: string; price: string }[];
}) {
  const { locale } = useLocale();
  const [data, setData] = useState(initial);
  const c = data.campaign;
  const when = (iso: string | null) => campaignTime(iso, c.timezone, locale) ?? t(copy.tbd, locale);
  const active = ACTIVE.includes(c.status);
  const paid = data.entry?.payment.state === "completed";
  const refresh = async () => setData(await api<Tracker>(`/api/learn/campaign/${CAMPAIGN_SLUG}/me`));

  return (
    <div className="max-w-3xl">
      {c.status === "DRAFT" && (
        <p role="status" className="mb-6 rounded-xl bg-amber-200 px-4 py-2 text-sm font-medium text-amber-950">{t(copy.draftPreview, locale)}</p>
      )}
      <h1 className="display text-3xl text-ink">{t(copy.trackerTitle, locale)}</h1>
      <p className="mt-3 text-ink-2">{t(copy.trackerIntro, locale)}</p>
      <p className="mt-2 text-sm text-ink-3">{t(copy.campaignStatus, locale)}: {c.status}</p>

      {!data.entry ? (
        data.canEnter ? <EntryForm countries={data.eligibleCountries} onDone={setData} /> : (
          <p className="mt-8 rounded-2xl bg-paper-2 p-5 text-ink-2">
            {t(copy.notEntered, locale)} {t(copy.entriesClosed, locale)}
          </p>
        )
      ) : (
        <>
          <p className="mt-6 font-medium text-ink">{data.entry.qualified ? t(copy.qualified, locale) : t(copy.notQualified, locale)}</p>
          <ul className="mt-4 rounded-2xl border border-line px-5">
            <Row title={t(copy.stepPurchase, locale)} step={data.entry.payment}>
              <p className="mt-1 text-xs text-ink-3">{t(copy.deadline, locale)}: {when(c.enrollmentEnd)}</p>
              {paid ? (
                <Link href={href(locale, "/my-learning")} className="btn btn-primary mt-3 inline-flex">{t(copy.startClasses, locale)}</Link>
              ) : data.entry.payment.state === "under_review" ? (
                <Link href={href(locale, "/orders")} className="mt-3 inline-block text-sm text-accent hover:underline">{t(copy.seeOrders, locale)} →</Link>
              ) : c.status === "ENROLLMENT_OPEN" && packs.length > 0 && (
                <div className="mt-3">
                  <div className="flex flex-wrap gap-2">
                    {packs.map((p) => (
                      <Link key={p.slug} href={href(locale, `/checkout/${p.slug}`)} className="btn btn-primary">
                        {fill(t(copy.buyPack, locale), { pack: p.title, price: p.price })}
                      </Link>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-ink-3">{t(copy.buyNote, locale)}</p>
                </div>
              )}
            </Row>
            <Row title={t(copy.stepProgress, locale)} step={{ state: progress.length ? "in_progress" : "not_started", detail: t(copy.progressNote, locale) }}>
              {progress.map((p) => (
                <p key={p.title} className="mt-1 text-sm text-ink-2">{p.title}: {p.total ? Math.round((p.done / p.total) * 100) : 0}% ({p.done}/{p.total})</p>
              ))}
            </Row>
            <Row title={fill(t(copy.stepExam, locale), { pct: c.examPassPercent })} step={data.entry.exam}>
              {data.entry.exam.exams.map((e) => (
                <div key={e.courseSlug} className="mt-1 text-sm text-ink-2">
                  {e.courseSlug} · {fill(t(copy.attempts, locale), { used: e.attemptsUsed, max: e.maxAttempts ?? "?" })}
                  {e.bestScore !== null && ` · ${fill(t(copy.best, locale), { score: e.bestScore, max: e.maxScore ?? "?" })}`}
                  {active && paid && e.state !== "completed" && e.available === false && (
                    <p className="mt-1 text-sm text-ink-3">{t(copy.examNotReady, locale)}</p>
                  )}
                  {active && paid && e.state !== "completed" && e.available !== false && (e.maxAttempts === null || e.attemptsUsed < e.maxAttempts) && (
                    <ExamSitting courseSlug={e.courseSlug} timeZone={c.timezone} onDone={refresh} />
                  )}
                </div>
              ))}
              <p className="mt-1 text-xs text-ink-3">{t(copy.deadline, locale)}: {when(c.learningDeadline)}</p>
            </Row>
            <Row title={fill(t(copy.stepVideo, locale), { min: c.videoMinSeconds, max: c.videoMaxSeconds })} step={data.entry.video}>
              <p className="mt-1 text-xs text-ink-3">{t(copy.deadline, locale)}: {when(c.videoDeadline)}</p>
              {active && (paid ? <VideoUpload onDone={setData} /> : <p className="mt-2 text-sm text-ink-3">{t(copy.videoNeedsPurchase, locale)}</p>)}
            </Row>
            <Row title={t(copy.stepConsents, locale)} step={data.entry.consents} />
          </ul>
          {!active && <p className="mt-4 text-sm text-ink-3">{t(copy.examComingSoon, locale)}</p>}
        </>
      )}
    </div>
  );
}

function EntryForm({ countries, onDone }: { countries: string[]; onDone: (t: Tracker) => void }) {
  const { locale } = useLocale();
  const [country, setCountry] = useState("");
  const [dob, setDob] = useState("");
  const [consents, setConsents] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const names = new Intl.DisplayNames([locale === "mn" ? "mn" : "en"], { type: "region" });
  const toggle = (k: string) => setConsents((cur) => (cur.includes(k) ? cur.filter((x) => x !== k) : [...cur, k]));
  const boxes: [string, keyof typeof copy][] = [
    ["participation", "consentParticipation"], ["rules", "consentRules"], ["privacy", "consentPrivacy"],
    ["video_review", "consentVideo"], ["publicity", "consentPublicity"],
  ];

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      onDone(await api<Tracker>(`/api/learn/campaign/${CAMPAIGN_SLUG}/entry`, {
        method: "POST", json: { countryCode: country, dateOfBirth: dob, consents },
      }));
    } catch (err) {
      setError(err instanceof ApiError ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-8 space-y-5 rounded-2xl border border-line p-6">
      <h2 className="font-display text-xl text-ink">{t(copy.enterTitle, locale)}</h2>
      <label className="block">
        <span className="text-sm text-ink-2">{t(copy.country, locale)}</span>
        <select required value={country} onChange={(e) => setCountry(e.target.value)} className="mt-1 block w-full rounded-lg border border-line bg-paper px-3 py-2">
          <option value="" />
          {countries.map((code) => <option key={code} value={code}>{names.of(code) ?? code}</option>)}
        </select>
      </label>
      <label className="block">
        <span className="text-sm text-ink-2">{t(copy.dob, locale)}</span>
        <input required type="date" value={dob} onChange={(e) => setDob(e.target.value)} className="mt-1 block w-full rounded-lg border border-line bg-paper px-3 py-2" />
      </label>
      <fieldset className="space-y-2">
        {boxes.map(([key, label]) => (
          <label key={key} className="flex gap-3 text-sm text-ink-2">
            <input type="checkbox" checked={consents.includes(key)} onChange={() => toggle(key)} required={key !== "publicity"} className="mt-1" />
            <span>{t(copy[label], locale)}</span>
          </label>
        ))}
      </fieldset>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <button disabled={busy} className="rounded-full bg-ink px-5 py-2.5 text-paper disabled:opacity-60">{t(copy.enter, locale)}</button>
    </form>
  );
}

interface Attempt {
  id: number;
  courseSlug: string;
  status: string;
  expiresAt: string;
  questions: { id: number; prompt: string; options: string[] }[] | null;
  score: number | null;
  maxScore: number | null;
  passed: boolean | null;
}

function ExamSitting({ courseSlug, timeZone, onDone }: { courseSlug: string; timeZone: string; onDone: () => Promise<void> }) {
  const { locale } = useLocale();
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const base = `/api/learn/campaign/${CAMPAIGN_SLUG}`;

  async function run(fn: () => Promise<void>) {
    setBusy(true);
    setError(null);
    try {
      await fn();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }

  const start = () => run(async () => {
    setAttempt(await api<Attempt>(`${base}/exams/${encodeURIComponent(courseSlug)}/attempts`, { method: "POST" }));
    setAnswers({});
  });

  const submit = () => {
    if (!attempt) return;
    if (!window.confirm(t(copy.examConfirm, locale))) return;
    void run(async () => {
      setAttempt(await api<Attempt>(`${base}/attempts/${attempt.id}/submit`, { method: "POST", json: { answers } }));
      await onDone();
    });
  };

  if (!attempt) {
    return (
      <div className="mt-2 block">
        <button type="button" onClick={start} disabled={busy} className="rounded-full bg-ink px-4 py-1.5 text-sm text-paper disabled:opacity-60">
          {t(copy.startExam, locale)}
        </button>
        {error && <div role="alert" className="mt-1 block text-red-700">{error}</div>}
      </div>
    );
  }

  if (attempt.status !== "open" || !attempt.questions) {
    return (
      <div className="mt-2 block rounded-xl bg-paper-2 p-4">
        <div className="block font-medium text-ink">
          {attempt.score !== null && fill(t(copy.examResult, locale), { score: attempt.score, max: attempt.maxScore ?? "?" })}
          {" · "}{t(attempt.passed ? copy.examPassed : copy.examFailed, locale)}
        </div>
        <button type="button" onClick={() => setAttempt(null)} className="mt-2 text-accent hover:underline">{t(copy.close, locale)}</button>
      </div>
    );
  }

  const unanswered = attempt.questions.filter((q) => answers[String(q.id)] === undefined).length;
  return (
    <div className="mt-3 block rounded-2xl border border-line p-5">
      <div className="block text-sm text-ink-3">
        {fill(t(copy.examTimeLeft, locale), { time: campaignTime(attempt.expiresAt, timeZone, locale) ?? "" })}
      </div>
      <ol className="mt-4 space-y-6">
        {attempt.questions.map((q, n) => (
          <li key={q.id}>
            <fieldset>
              <legend className="font-medium text-ink">{n + 1}. {q.prompt}</legend>
              <div className="mt-2 block space-y-1.5">
                {q.options.map((opt, i) => (
                  <label key={i} className="flex gap-3 text-ink-2">
                    <input type="radio" name={`q${q.id}`} checked={answers[String(q.id)] === i}
                      onChange={() => setAnswers((cur) => ({ ...cur, [String(q.id)]: i }))} className="mt-1" />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </li>
        ))}
      </ol>
      {unanswered > 0 && <div className="mt-4 block text-sm text-ink-3">{fill(t(copy.examUnanswered, locale), { n: unanswered })}</div>}
      {error && <div role="alert" className="mt-2 block text-red-700">{error}</div>}
      <button type="button" onClick={submit} disabled={busy} className="mt-4 rounded-full bg-ink px-5 py-2.5 text-paper disabled:opacity-60">
        {t(copy.examSubmit, locale)}
      </button>
    </div>
  );
}

interface UploadTicket {
  submissionId: number;
  uploadUrl: string;
  headers: Record<string, string>;
}

/** Signed, direct-to-storage upload: the file never passes through our servers, then the backend checks it. */
function putWithProgress(url: string, file: File, headers: Record<string, string>, onProgress: (pct: number) => void) {
  return new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", url);
    for (const [k, v] of Object.entries(headers)) xhr.setRequestHeader(k, v);
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(Math.round((e.loaded / e.total) * 100));
    xhr.onload = () => (xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error(`Upload failed (${xhr.status}).`)));
    xhr.onerror = () => reject(new Error("Upload failed. Please check your connection and try again."));
    xhr.send(file);
  });
}

function VideoUpload({ onDone }: { onDone: (t: Tracker) => void }) {
  const { locale } = useLocale();
  const [file, setFile] = useState<File | null>(null);
  const [phase, setPhase] = useState<"idle" | "uploading" | "checking" | "done">("idle");
  const [pct, setPct] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const base = `/api/learn/campaign/${CAMPAIGN_SLUG}`;

  async function upload(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;
    setError(null);
    setPct(0);
    setPhase("uploading");
    try {
      const contentType = file.type || (file.name.toLowerCase().endsWith(".mov") ? "video/quicktime" : "video/mp4");
      const ticket = await api<UploadTicket>(`${base}/video/upload-url`, {
        method: "POST", json: { filename: file.name, contentType, size: file.size },
      });
      await putWithProgress(ticket.uploadUrl, file, ticket.headers, setPct);
      setPhase("checking");
      onDone(await api<Tracker>(`${base}/video/${ticket.submissionId}/complete`, { method: "POST" }));
      setPhase("done");
      setFile(null);
    } catch (err) {
      setError(err instanceof ApiError || err instanceof Error ? err.message : String(err));
      setPhase("idle");
    }
  }

  return (
    <form onSubmit={upload} className="mt-3 space-y-3">
      <p className="text-sm text-ink-3">{t(copy.videoPrivate, locale)}</p>
      <label className="block text-sm text-ink-2">
        <span>{t(copy.videoChoose, locale)}</span>
        <input type="file" accept="video/mp4,video/quicktime,.mp4,.mov" disabled={phase === "uploading" || phase === "checking"}
          onChange={(e) => { setFile(e.target.files?.[0] ?? null); setPhase("idle"); }} className="mt-1 block w-full text-sm" />
      </label>
      {phase === "uploading" && <p role="status" className="text-sm text-ink-2">{fill(t(copy.videoUploading, locale), { pct })}</p>}
      {phase === "checking" && <p role="status" className="text-sm text-ink-2">{t(copy.videoChecking, locale)}</p>}
      {phase === "done" && <p role="status" className="text-sm text-accent">{t(copy.videoDone, locale)}</p>}
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <button disabled={!file || phase === "uploading" || phase === "checking"} className="rounded-full bg-ink px-4 py-1.5 text-sm text-paper disabled:opacity-60">
        {t(copy.videoUpload, locale)}
      </button>
    </form>
  );
}
