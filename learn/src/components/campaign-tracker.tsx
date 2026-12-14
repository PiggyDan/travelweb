"use client";

import { CheckCircle2, Circle, Clock, XCircle } from "lucide-react";
import { useState } from "react";
import { CAMPAIGN_SLUG, campaignTime, copy, fill, stateLabel } from "@/content/campaign-copy";
import { ApiError, api } from "@/lib/api";
import { t } from "@/lib/i18n";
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
      exams: { courseSlug: string; state: State; attemptsUsed: number; maxAttempts: number | null; bestScore: number | null; maxScore: number | null }[];
    };
    video: Step;
    consents: Step;
    progressCourses: string[];
  };
}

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

export function CampaignTracker({ initial, progress }: { initial: Tracker; progress: { title: string; done: number; total: number }[] }) {
  const { locale } = useLocale();
  const [data, setData] = useState(initial);
  const c = data.campaign;
  const when = (iso: string | null) => campaignTime(iso, c.timezone, locale) ?? t(copy.tbd, locale);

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
            </Row>
            <Row title={t(copy.stepProgress, locale)} step={{ state: progress.length ? "in_progress" : "not_started", detail: t(copy.progressNote, locale) }}>
              {progress.map((p) => (
                <p key={p.title} className="mt-1 text-sm text-ink-2">{p.title}: {p.total ? Math.round((p.done / p.total) * 100) : 0}% ({p.done}/{p.total})</p>
              ))}
            </Row>
            <Row title={fill(t(copy.stepExam, locale), { pct: c.examPassPercent })} step={data.entry.exam}>
              {data.entry.exam.exams.map((e) => (
                <p key={e.courseSlug} className="mt-1 text-sm text-ink-2">
                  {e.courseSlug} · {fill(t(copy.attempts, locale), { used: e.attemptsUsed, max: e.maxAttempts ?? "?" })}
                  {e.bestScore !== null && ` · ${fill(t(copy.best, locale), { score: e.bestScore, max: e.maxScore ?? "?" })}`}
                </p>
              ))}
              <p className="mt-1 text-xs text-ink-3">{t(copy.deadline, locale)}: {when(c.learningDeadline)}</p>
            </Row>
            <Row title={fill(t(copy.stepVideo, locale), { min: c.videoMinSeconds, max: c.videoMaxSeconds })} step={data.entry.video}>
              <p className="mt-1 text-xs text-ink-3">{t(copy.deadline, locale)}: {when(c.videoDeadline)}</p>
            </Row>
            <Row title={t(copy.stepConsents, locale)} step={data.entry.consents} />
          </ul>
          <p className="mt-4 text-sm text-ink-3">{t(copy.examComingSoon, locale)}</p>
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
