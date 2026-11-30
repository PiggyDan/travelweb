"use client";

import { AlertCircle, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ApiError, api } from "@/lib/api";
import { href } from "@/lib/i18n";
import { useLocale } from "./locale-provider";

function Notice({ tone, children }: { tone: "ok" | "bad"; children: React.ReactNode }) {
  const Icon = tone === "ok" ? CheckCircle2 : AlertCircle;
  const cls = tone === "ok" ? "border-good/30 bg-good/5 text-good" : "border-bad/30 bg-bad/5 text-bad";
  return (
    <p role={tone === "bad" ? "alert" : "status"} className={`flex gap-2.5 rounded-xl border px-4 py-3 text-sm ${cls}`}>
      <Icon className="mt-0.5 size-4 shrink-0" aria-hidden /> {children}
    </p>
  );
}

/** Ask for a reset link. The answer is the same whether or not the address has an account. */
export function ForgotPasswordForm() {
  const { locale, d } = useLocale();
  const [state, setState] = useState<"idle" | "busy" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    setState("busy");
    setError(null);
    try {
      await api("/api/learn/password/forgot", { method: "POST", json: { email, locale } });
      setState("sent");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : String(err));
      setState("idle");
    }
  }

  if (state === "sent") return <Notice tone="ok">{d.auth.forgotSent}</Notice>;
  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-ink">{d.auth.email}</span>
        <input className="field" type="email" name="email" autoComplete="email" required maxLength={254} autoFocus />
      </label>
      {error && <Notice tone="bad">{error}</Notice>}
      <button type="submit" className="btn btn-primary w-full" disabled={state === "busy"}>
        {state === "busy" ? d.auth.working : d.auth.forgotSubmit}
      </button>
    </form>
  );
}

/** Set a new password with the token from the emailed link. */
export function ResetPasswordForm({ token }: { token: string }) {
  const { locale, d } = useLocale();
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const password = new FormData(e.currentTarget).get("password");
    setState("busy");
    setError(null);
    try {
      await api("/api/learn/password/reset", { method: "POST", json: { token, newPassword: password } });
      setState("done");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : String(err));
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div className="space-y-5">
        <Notice tone="ok">{d.auth.resetDone}</Notice>
        <Link href={href(locale, "/login")} className="btn btn-primary w-full">
          {d.auth.submitSignIn}
        </Link>
      </div>
    );
  }
  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-ink">{d.auth.newPassword}</span>
        <input className="field" type="password" name="password" autoComplete="new-password" required minLength={10} maxLength={200} aria-describedby="pw-hint" autoFocus />
        <span id="pw-hint" className="mt-1.5 block text-xs text-ink-3">
          {d.auth.passwordHint}
        </span>
      </label>
      {error && <Notice tone="bad">{error}</Notice>}
      <button type="submit" className="btn btn-primary w-full" disabled={state === "busy"}>
        {state === "busy" ? d.auth.working : d.auth.resetSubmit}
      </button>
    </form>
  );
}
