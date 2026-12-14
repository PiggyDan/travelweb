"use client";

import { Gavel } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Section, fmt, message } from "@/components/admin/learn-and-win-sections";
import { Badge, Button, EmptyState, GlassCard, Input, PageHeader, Textarea, useToast } from "@/components/hub/ui";
import { api } from "@/lib/api";

/**
 * Business Hub › Judging: a Campaign judge's own blind assignments. The API returns only this judge's
 * tasks and never a participant's name, email or country; the video link is short-lived and its viewing
 * is audited. Scores are 0–100 per criterion; a judge with a conflict recuses and the reserve takes over.
 */

interface Task {
  id: number; campaignSlug: string; status: string; tieBreak: boolean; courses: string[];
  durationSeconds: string | null; score: Record<string, number | string | null> | null; judgingEnd: string | null;
}

const CRITERIA = [
  ["languageAccuracy", "Language accuracy (for the level studied)"],
  ["pronunciation", "Pronunciation"],
  ["creativity", "Creativity"],
  ["culturalCuriosity", "Cultural curiosity"],
] as const;

export default function JudgingPage() {
  const toast = useToast();
  const [tasks, setTasks] = useState<Task[] | null>(null);
  const load = useCallback(async () => setTasks(await api<Task[]>("/hub/campaign/judge/tasks")), []);
  useEffect(() => {
    api<Task[]>("/hub/campaign/judge/tasks").then(setTasks, (e) => {
      toast(message(e), "critical");
      setTasks([]);
    });
  }, [toast]);

  return (
    <>
      <PageHeader eyebrow="Learn & Win" title="Judging"
        description="Score each video on its own merits against the language level shown. You never see who made it. If you recognise the participant or have any other conflict, recuse yourself." />
      {tasks === null ? <p className="text-[var(--hub-text-3)]">Loading…</p> : tasks.length === 0 ? (
        <GlassCard><EmptyState icon={Gavel} title="No videos assigned" description="Videos are assigned when judging starts." /></GlassCard>
      ) : (
        <div className="grid gap-6">
          {tasks.map((t, i) => <TaskCard key={t.id} n={i + 1} task={t} onChange={load} />)}
        </div>
      )}
    </>
  );
}

function TaskCard({ n, task, onChange }: { n: number; task: Task; onChange: () => Promise<void> }) {
  const toast = useToast();
  const [video, setVideo] = useState<string | null>(null);
  const [form, setForm] = useState<Record<string, string>>({});
  const [comment, setComment] = useState("");
  const done = task.status !== "ASSIGNED";
  const run = async (fn: () => Promise<unknown>, ok: string) => {
    try {
      await fn();
      toast(ok, "good");
      await onChange();
    } catch (e) {
      toast(message(e), "critical");
    }
  };
  const valid = CRITERIA.every(([k]) => form[k] !== undefined && /^\d{1,3}$/.test(form[k]) && Number(form[k]) <= 100);
  return (
    <Section title={`Video ${n}${task.tieBreak ? " (tie-break)" : ""}`}
      note={`Level: ${task.courses.join(", ") || "—"} · ${task.durationSeconds ? `${Math.round(Number(task.durationSeconds))} s` : ""} · judging ends ${fmt(task.judgingEnd)}`}>
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone={task.status === "SCORED" ? "good" : task.status === "RECUSED" ? "warn" : "neutral"}>{task.status}</Badge>
        {!done && (
          <Button size="sm" onClick={async () => {
            try {
              setVideo((await api<{ url: string }>(`/hub/campaign/judge/tasks/${task.id}/video`)).url);
            } catch (e) {
              toast(message(e), "critical");
            }
          }}>Load video</Button>
        )}
      </div>
      {video && <video src={video} controls preload="metadata" className="mt-3 max-h-[60vh] w-full rounded-lg bg-black" />}
      {task.score && (
        <p className="mt-3 text-sm text-[var(--hub-text-2)]">
          Your score: {CRITERIA.map(([k, label]) => `${label.split(" (")[0]} ${task.score?.[k] ?? task.score?.[k.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`)] ?? "—"}`).join(" · ")}
        </p>
      )}
      {!done && (
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {CRITERIA.map(([k, label]) => (
            <label key={k} className="text-sm text-[var(--hub-text-2)]">{label} (0–100)
              <Input type="number" min={0} max={100} value={form[k] ?? ""} onChange={(e) => setForm({ ...form, [k]: e.target.value })} />
            </label>
          ))}
          <Textarea rows={2} placeholder="Comment (optional, internal)" value={comment} onChange={(e) => setComment(e.target.value)} className="sm:col-span-2" />
          <div className="flex flex-wrap gap-2 sm:col-span-2">
            <Button variant="primary" disabled={!valid} onClick={() => {
              if (!window.confirm("Submit this score? It can't be changed afterwards.")) return;
              void run(() => api(`/hub/campaign/judge/tasks/${task.id}/score`, {
                body: { ...Object.fromEntries(CRITERIA.map(([k]) => [k, Number(form[k])])), comment: comment.trim() || null },
              }), "Score submitted");
            }}>Submit score</Button>
            <Button variant="ghost" onClick={() => {
              const reason = window.prompt("Why are you recusing yourself? (e.g. I know this participant)");
              if (reason && reason.trim().length >= 3) void run(() => api(`/hub/campaign/judge/tasks/${task.id}/recuse`, { body: { reason } }), "Recused; the reserve judge takes over");
            }}>Recuse (conflict of interest)</Button>
          </div>
        </div>
      )}
    </Section>
  );
}
