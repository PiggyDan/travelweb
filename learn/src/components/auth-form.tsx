"use client";

import { AlertCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ApiError, api } from "@/lib/api";
import { href } from "@/lib/i18n";
import { setSignedIn, type Me } from "@/lib/session";
import { useLocale } from "./locale-provider";

/** Sign-in / registration. The browser checks the obvious things; the server validates everything. */
export function AuthForm({ mode, next }: { mode: "login" | "register"; next?: string }) {
  const { locale, d } = useLocale();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const register = mode === "register";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setBusy(true);
    setError(null);
    try {
      const me = await api<Me>(register ? "/api/learn/register" : "/api/learn/login", {
        method: "POST",
        json: register
          ? { name: form.get("name"), email: form.get("email"), password: form.get("password"), locale: form.get("language") }
          : { email: form.get("email"), password: form.get("password") },
      });
      setSignedIn(me);
      router.push(next ?? href(locale, "/dashboard"));
      router.refresh();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : String(err));
      setBusy(false);
    }
  }

  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      {register && (
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink">{d.auth.name}</span>
          <input className="field" name="name" autoComplete="name" required maxLength={120} />
        </label>
      )}
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-ink">{d.auth.email}</span>
        <input className="field" type="email" name="email" autoComplete="email" required maxLength={254} />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-ink">{d.auth.password}</span>
        <input className="field" type="password" name="password" autoComplete={register ? "new-password" : "current-password"} required minLength={register ? 10 : 1} maxLength={200} aria-describedby={register ? "pw-hint" : undefined} />
        {register && (
          <span id="pw-hint" className="mt-1.5 block text-xs text-ink-3">
            {d.auth.passwordHint}
          </span>
        )}
      </label>
      {!register && (
        <p className="-mt-2 text-right text-sm">
          <Link href={href(locale, "/forgot-password")} className="text-ink-3 hover:text-accent hover:underline">
            {d.auth.forgot}
          </Link>
        </p>
      )}
      {register && (
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink">{d.auth.language}</span>
          <select className="field" name="language" defaultValue={locale}>
            <option value="en">English</option>
            <option value="mn">Монгол</option>
          </select>
        </label>
      )}
      {error && (
        <p role="alert" className="flex gap-2.5 rounded-xl border border-bad/30 bg-bad/5 px-4 py-3 text-sm text-bad">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden /> {error}
        </p>
      )}
      <button type="submit" className="btn btn-primary w-full" disabled={busy}>
        {busy ? d.auth.working : register ? d.auth.submitRegister : d.auth.submitSignIn}
      </button>
    </form>
  );
}
