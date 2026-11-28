"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AuthCard } from "@/components/hub/auth-card";
import { Button, Field, Input } from "@/components/hub/ui";
import { api, ApiError } from "@/lib/api";

export default function ResetPasswordPage() {
  const { token } = useParams<{ token: string }>();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (password !== confirm) return setError("The passwords don't match.");
    setPending(true);
    setError(null);
    try {
      await api(`/admin/password-reset/${token}`, { body: { password } });
      setDone(true);
    } catch (e) {
      setError(e instanceof ApiError ? (e.fieldErrors.password ? "Use at least 10 characters." : e.message) : "Could not reset the password.");
    } finally {
      setPending(false);
    }
  }

  return (
    <AuthCard title={done ? "Password updated" : "Choose a new password"}>
      {done ? (
        <div className="space-y-4 text-center text-sm text-[var(--hub-text-2)]">
          <p>Your password was changed and any open sessions were signed out.</p>
          <Link href="/admin/login" className="text-[var(--hub-accent)] hover:underline">Sign in</Link>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <Field label="New password" hint="At least 10 characters">{(id) => <Input id={id} type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="new-password" autoFocus />}</Field>
          <Field label="Repeat new password">{(id) => <Input id={id} type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required autoComplete="new-password" />}</Field>
          {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
          <Button type="submit" variant="primary" size="lg" className="w-full" loading={pending}>Set password</Button>
        </form>
      )}
    </AuthCard>
  );
}
