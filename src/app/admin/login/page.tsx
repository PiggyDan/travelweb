"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AuthCard } from "@/components/hub/auth-card";
import { Button, Field, Input } from "@/components/hub/ui";
import { api, ApiError } from "@/lib/api";

interface LoginResult {
  id?: number;
  twoFactorRequired?: boolean;
  challenge?: string;
  emailHint?: string;
}

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  // Set once the password is accepted and a sign-in code has been emailed.
  const [step, setStep] = useState<{ challenge: string; emailHint?: string } | null>(null);

  function signedIn() {
    router.replace("/admin");
    router.refresh();
  }

  async function submitPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setPending(true);
    setError(null);
    try {
      const result = await api<LoginResult>("/admin/login", { body: { email: data.get("email"), password: data.get("password") } });
      if (result.twoFactorRequired && result.challenge) {
        setStep({ challenge: result.challenge, emailHint: result.emailHint });
        setPending(false);
        return;
      }
      signedIn();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Sign-in failed. Please try again.");
      setPending(false);
    }
  }

  async function submitCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!step) return;
    const code = String(new FormData(event.currentTarget).get("code") ?? "").replace(/\D/g, "");
    setPending(true);
    setError(null);
    try {
      await api("/admin/login/verify", { body: { challenge: step.challenge, code } });
      signedIn();
    } catch (err) {
      if (err instanceof ApiError && err.status === 410) {
        setStep(null);
      }
      setError(err instanceof ApiError ? err.message : "Sign-in failed. Please try again.");
      setPending(false);
    }
  }

  if (step) {
    return (
      <AuthCard title="Check your email">
        <form onSubmit={submitCode} className="space-y-5">
          <p className="text-sm text-[var(--hub-text-2)]">
            We sent a 6-digit sign-in code to {step.emailHint ?? "your email"}. It expires in 10 minutes.
          </p>
          <Field label="Sign-in code">
            {(id) => (
              <Input
                id={id}
                name="code"
                required
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="\d{6}"
                maxLength={6}
                placeholder="123456"
                autoFocus
              />
            )}
          </Field>
          {error && (
            <p role="alert" className="text-sm font-medium text-red-300">
              {error}
            </p>
          )}
          <Button type="submit" variant="primary" size="lg" loading={pending} className="w-full">
            {pending ? "Checking…" : "Sign in"}
          </Button>
          <button
            type="button"
            onClick={() => {
              setStep(null);
              setError(null);
            }}
            className="w-full text-center text-sm text-[var(--hub-text-3)] hover:text-[var(--hub-text)]"
          >
            Use a different account or get a new code
          </button>
        </form>
      </AuthCard>
    );
  }

  return (
    <AuthCard title="Staff sign-in">
      <form onSubmit={submitPassword} className="space-y-5">
        <Field label="Email or username">{(id) => <Input id={id} name="email" required autoComplete="username" autoCapitalize="none" spellCheck={false} autoFocus />}</Field>
        <Field label="Password">{(id) => <Input id={id} name="password" type="password" required autoComplete="current-password" />}</Field>
        {error && (
          <p role="alert" className="text-sm font-medium text-red-300">
            {error}
          </p>
        )}
        <Button type="submit" variant="primary" size="lg" loading={pending} className="w-full">
          {pending ? "Signing in…" : "Sign in"}
        </Button>
      </form>
    </AuthCard>
  );
}
