"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { AuthCard } from "@/components/hub/auth-card";
import { Button, Field, Input } from "@/components/hub/ui";
import { api, ApiError } from "@/lib/api";

export default function AcceptInvitationPage() {
  const { token } = useParams<{ token: string }>();
  const router = useRouter();
  const [invite, setInvite] = useState<{ name: string | null; email: string | null; roleLabel: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", username: "", password: "", confirm: "" });
  const [pending, setPending] = useState(false);

  useEffect(() => {
    api<{ name: string | null; email: string | null; roleLabel: string }>(`/admin/invitations/by-token/${token}`).then(
      (i) => (setInvite(i), setForm((f) => ({ ...f, name: i.name ?? "" }))),
      (e) => setError(e instanceof ApiError ? e.message : "This invitation can't be opened."),
    );
  }, [token]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (form.password !== form.confirm) return setError("The passwords don't match.");
    setPending(true);
    setError(null);
    try {
      await api(`/admin/invitations/by-token/${token}/accept`, { body: { name: form.name, username: form.username, password: form.password } });
      router.replace("/admin");
    } catch (e) {
      setError(e instanceof ApiError ? (e.fieldErrors.username ? "Usernames are 3–40 lowercase letters, numbers, dots, dashes or underscores." : e.fieldErrors.password ? "Use at least 10 characters." : e.message) : "Could not create your account.");
      setPending(false);
    }
  }

  return (
    <AuthCard title="Join the team" subtitle={invite ? <>You&apos;re invited as <strong className="text-white">{invite.roleLabel}</strong> ({invite.email}).</> : undefined}>
      {!invite ? (
        <p role="alert" className="text-center text-sm text-red-300">{error ?? "Checking your invitation…"}</p>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <Field label="Your name">{(id) => <Input id={id} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />}</Field>
          <Field label="Username" hint="For sign-in and @mentions">{(id) => <Input id={id} value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value.toLowerCase() })} required autoCapitalize="none" autoComplete="username" />}</Field>
          <Field label="Password" hint="At least 10 characters">{(id) => <Input id={id} type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required autoComplete="new-password" />}</Field>
          <Field label="Repeat password">{(id) => <Input id={id} type="password" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} required autoComplete="new-password" />}</Field>
          {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
          <Button type="submit" variant="primary" size="lg" className="w-full" loading={pending}>Create my account</Button>
        </form>
      )}
    </AuthCard>
  );
}
