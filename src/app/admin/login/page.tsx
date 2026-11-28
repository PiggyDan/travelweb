"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AuthCard } from "@/components/hub/auth-card";
import { Button, Field, Input } from "@/components/hub/ui";
import { api, ApiError } from "@/lib/api";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setPending(true);
    setError(null);
    try {
      await api("/admin/login", { body: { email: data.get("email"), password: data.get("password") } });
      router.replace("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Sign-in failed. Please try again.");
      setPending(false);
    }
  }

  return (
    <AuthCard title="Staff sign-in">
      <form onSubmit={submit} className="space-y-5">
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
