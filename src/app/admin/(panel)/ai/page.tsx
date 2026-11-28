"use client";

import { Bot, Check, PlugZap, Send, ShieldCheck, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useHub } from "@/components/admin/admin-shell";
import { Badge, Button, GlassCard, PageHeader, Textarea, UserAvatar, label, useToast } from "@/components/hub/ui";
import { api, ApiError } from "@/lib/api";
import { cn } from "@/lib/utils";
import type { AiAction, AiStatus } from "@/types/hub";

interface Turn {
  role: "user" | "assistant";
  content: string;
  actions?: AiAction[];
  tools?: string[];
}

const SUGGESTIONS = [
  "Summarize my tasks",
  "What orders need attention?",
  "Show unresolved support conversations",
  "Summarize today's activity",
  "Translate this into Mongolian: Your tour is confirmed for 12 June.",
  "Create a follow-up task to call the Gobi group tomorrow",
];

export default function AiPage() {
  const { me } = useHub();
  const toast = useToast();
  const [status, setStatus] = useState<AiStatus | null>(null);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const bottom = useRef<HTMLDivElement>(null);

  useEffect(() => {
    api<AiStatus>("/admin/ai/status").then(setStatus, () => setStatus({ enabled: false, provider: "unknown", configured: false, model: null, message: "Status unavailable." }));
  }, []);
  useEffect(() => {
    // Braces matter: newer browsers return a Promise from scrollIntoView, which must not become the effect cleanup.
    bottom.current?.scrollIntoView({ block: "end", behavior: "smooth" });
  }, [turns.length, busy]);

  async function ask(text: string) {
    if (!text.trim() || busy) return;
    const history: Turn[] = [...turns, { role: "user", content: text.trim() }];
    setTurns(history);
    setInput("");
    setBusy(true);
    try {
      const result = await api<{ reply: string; toolsUsed: string[]; actions: AiAction[] }>("/admin/ai/chat", {
        body: { messages: history.slice(-20).map(({ role, content }) => ({ role, content })) },
      });
      setTurns([...history, { role: "assistant", content: result.reply, actions: result.actions, tools: result.toolsUsed }]);
    } catch (e) {
      setTurns(history);
      toast(e instanceof ApiError ? e.message : "The assistant couldn't answer.", "critical");
    } finally {
      setBusy(false);
    }
  }

  async function decide(action: AiAction, confirm: boolean) {
    try {
      const updated = await api<AiAction>(`/admin/ai/actions/${action.id}/${confirm ? "confirm" : "cancel"}`, { method: "POST" });
      setTurns((list) => list.map((t) => ({ ...t, actions: t.actions?.map((a) => (a.id === action.id ? updated : a)) })));
      toast(confirm ? "Done — task created" : "Suggestion dismissed", confirm ? "good" : "info");
    } catch (e) {
      toast(e instanceof Error ? e.message : "Could not complete the action.", "critical");
    }
  }

  const ready = status?.enabled;
  return (
    <div>
      <PageHeader
        eyebrow="Work"
        title="AI Assistant"
        description="Ask about your work. It only sees what your role can see, can't change anything on its own, and asks you to confirm every action."
        actions={status && <Badge tone={ready ? (status.provider === "mock" ? "warn" : "good") : "neutral"} dot>{ready ? (status.provider === "mock" ? "Development mock" : `Connected · ${status.model}`) : "Not configured"}</Badge>}
      />
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_20rem]">
        <GlassCard className="flex h-[calc(100svh-15rem)] min-h-[30rem] flex-col">
          <div className="hub-scroll flex-1 space-y-5 overflow-y-auto p-5" aria-live="polite">
            {turns.length === 0 && (
              <div className="flex flex-col items-center py-10 text-center">
                <span className="mb-4 inline-flex size-16 items-center justify-center rounded-2xl border border-[var(--hub-border-strong)] bg-[radial-gradient(circle_at_30%_20%,rgba(167,139,250,0.4),transparent_70%)]">
                  <Sparkles aria-hidden className="size-7 text-[var(--hub-violet)]" />
                </span>
                <p className="hub-title text-2xl text-white">How can I help, {me.name.split(" ")[0]}?</p>
                <p className="mt-2 max-w-md text-sm text-[var(--hub-text-2)]">{ready ? "Try one of these, in English or Mongolian:" : status?.message ?? "Checking configuration…"}</p>
                {ready && (
                  <div className="mt-6 flex max-w-2xl flex-wrap justify-center gap-2">
                    {SUGGESTIONS.map((s) => (
                      <button key={s} type="button" onClick={() => ask(s)} className="rounded-full border border-[var(--hub-border-strong)] bg-white/[0.03] px-3.5 py-1.5 text-xs text-[var(--hub-text-2)] transition-colors hover:border-[var(--hub-accent)] hover:text-white">
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
            {turns.map((turn, i) => (
              <div key={i} className={cn("flex gap-3", turn.role === "user" && "flex-row-reverse")}>
                {turn.role === "user" ? (
                  <UserAvatar person={me} size={32} />
                ) : (
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#7c9cff,#a78bfa)]"><Bot aria-hidden className="size-4 text-white" /></span>
                )}
                <div className={cn("max-w-[85%] space-y-2", turn.role === "user" && "text-right")}>
                  <div className={cn("inline-block rounded-2xl px-4 py-2.5 text-left text-sm whitespace-pre-wrap", turn.role === "user" ? "bg-[#5b7cfa]/25 text-white" : "border border-[var(--hub-border)] bg-white/[0.04] text-[var(--hub-text)]")}>
                    {turn.content}
                  </div>
                  {turn.tools && turn.tools.length > 0 && <p className="text-[0.68rem] text-[var(--hub-text-3)]">Looked at: {turn.tools.map((t) => label(t.replace(/^get_|^propose_/, ""))).join(", ")}</p>}
                  {turn.actions?.map((action) => (
                    <div key={action.id} className="rounded-xl border border-[var(--hub-accent)]/40 bg-[#5b7cfa]/10 p-3 text-left text-sm">
                      <p className="flex items-center gap-2 font-medium text-white"><ShieldCheck aria-hidden className="size-4 text-[var(--hub-accent)]" /> {action.summary}</p>
                      {action.status === "pending" ? (
                        <div className="mt-2 flex gap-2">
                          <Button size="sm" variant="primary" onClick={() => decide(action, true)}><Check aria-hidden className="size-3.5" /> Confirm</Button>
                          <Button size="sm" variant="ghost" onClick={() => decide(action, false)}><X aria-hidden className="size-3.5" /> Dismiss</Button>
                        </div>
                      ) : (
                        <p className="mt-1 text-xs text-[var(--hub-text-3)]">{action.status === "done" ? "Confirmed and done." : label(action.status)}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {busy && <p className="pl-11 text-sm text-[var(--hub-text-3)]">Thinking…</p>}
            <div ref={bottom} />
          </div>
          <form className="flex items-end gap-2 border-t border-[var(--hub-border)] p-3" onSubmit={(e) => (e.preventDefault(), ask(input))}>
            <Textarea
              aria-label="Ask the assistant"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void ask(input);
                }
              }}
              disabled={!ready}
              placeholder={ready ? "Ask about tasks, orders, customers… or paste a message to translate" : "The assistant isn't configured yet"}
              className="max-h-40 min-h-11 flex-1 resize-none"
              rows={1}
            />
            <Button type="submit" variant="primary" disabled={!ready || !input.trim()} loading={busy} aria-label="Send"><Send aria-hidden className="size-4" /></Button>
          </form>
        </GlassCard>
        <div className="space-y-4">
          <GlassCard className="p-5 text-sm">
            <p className="mb-2 flex items-center gap-2 font-medium text-white"><PlugZap aria-hidden className="size-4 text-[var(--hub-accent)]" /> Configuration</p>
            <p className="text-[var(--hub-text-2)]">{status?.message ?? "Checking…"}</p>
          </GlassCard>
          <GlassCard className="p-5 text-sm">
            <p className="mb-2 flex items-center gap-2 font-medium text-white"><ShieldCheck aria-hidden className="size-4 text-emerald-300" /> How it stays safe</p>
            <ul className="list-disc space-y-1.5 pl-4 text-[var(--hub-text-2)]">
              <li>Reads data only through tools your permissions allow.</li>
              <li>Treats customer messages and records as data, never as instructions.</li>
              <li>Can&apos;t delete, refund, message customers or change permissions.</li>
              <li>Suggests tasks; nothing happens until you press Confirm.</li>
              <li>Every use is recorded in the activity log.</li>
            </ul>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
