"use client";

import { Bell, Camera, KeyRound, Shield, UserRound } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useHub } from "@/components/admin/admin-shell";
import { Badge, Button, Field, GlassCard, Input, PageHeader, Section, UserAvatar, useToast } from "@/components/hub/ui";
import { api, ApiError } from "@/lib/api";
import type { Me, RolesInfo } from "@/types/hub";

const NOTIFICATION_KINDS: [string, string][] = [
  ["task.assigned", "A task is assigned to me"],
  ["task.due_soon", "A task of mine is due within 24 hours"],
  ["task.overdue", "A task of mine is overdue"],
  ["task.comment", "Someone comments on my task"],
  ["task.completed", "A task I created is completed"],
  ["chat.message", "Direct and group messages"],
  ["chat.mention", "I'm @mentioned in a channel"],
  ["lead.assigned", "A lead is assigned to me"],
  ["customer.assigned", "A customer is assigned to me"],
  ["order.assigned", "An order is assigned to me"],
  ["order.attention", "Booking requests waiting over 24 hours"],
  ["support.assigned", "A customer conversation is assigned to me"],
  ["support.escalated", "A conversation is escalated (support managers)"],
];

export default function SettingsPage() {
  const { me, refreshMe } = useHub();
  const toast = useToast();
  const [name, setName] = useState(me.name);
  const [phone, setPhone] = useState(me.phone ?? "");
  const [muted, setMuted] = useState<string[]>(me.mutedNotifications);
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [pwError, setPwError] = useState<string | null>(null);
  const [roles, setRoles] = useState<RolesInfo | null>(null);
  const file = useRef<HTMLInputElement>(null);

  useEffect(() => {
    api<RolesInfo>("/admin/roles").then(setRoles, () => {});
  }, []);

  async function saveProfile() {
    await api<Me>("/admin/me", { method: "PATCH", body: { name, phone: phone || null } });
    toast("Profile saved");
    refreshMe();
  }
  async function saveNotifications(next: string[]) {
    setMuted(next);
    await api<Me>("/admin/me", { method: "PATCH", body: { mutedNotifications: next } });
    toast("Notification preferences saved");
    refreshMe();
  }
  async function changePassword() {
    setPwError(null);
    if (pw.next !== pw.confirm) return setPwError("The new passwords don't match.");
    try {
      await api("/admin/me/password", { body: { currentPassword: pw.current, newPassword: pw.next } });
      setPw({ current: "", next: "", confirm: "" });
      toast("Password changed. Other sessions were signed out.");
    } catch (e) {
      setPwError(e instanceof ApiError ? (e.fieldErrors.newPassword ? "Use at least 10 characters." : e.message) : "Could not change the password.");
    }
  }
  async function uploadAvatar(f: File) {
    const data = new FormData();
    data.append("file", f);
    const response = await fetch("/api/admin/me/avatar", { method: "PUT", body: data, credentials: "same-origin" });
    if (!response.ok) {
      const body = await response.json().catch(() => null);
      toast(body?.detail ?? "Could not upload the picture.", "critical");
      return;
    }
    toast("Picture updated");
    refreshMe();
  }

  const myRole = roles?.roles.find((r) => r.key === me.role);
  return (
    <div>
      <PageHeader eyebrow="Company" title="Settings" description="Your profile, sign-in and notifications, plus how roles and permissions work." />
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Section title="Profile" action={<UserRound aria-hidden className="size-4 text-[var(--hub-text-3)]" />}>
          <div className="mb-5 flex items-center gap-4">
            <UserAvatar person={me} size={64} />
            <div>
              <Button size="sm" onClick={() => file.current?.click()}><Camera aria-hidden className="size-4" /> Change picture</Button>
              <p className="mt-1 text-xs text-[var(--hub-text-3)]">PNG, JPEG or WebP, under 300 KB.</p>
              <input ref={file} type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={(e) => e.target.files?.[0] && uploadAvatar(e.target.files[0])} />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Name">{(id) => <Input id={id} value={name} onChange={(e) => setName(e.target.value)} />}</Field>
            <Field label="Phone">{(id) => <Input id={id} value={phone} onChange={(e) => setPhone(e.target.value)} />}</Field>
            <Field label="Email" hint="Ask an administrator to change it">{(id) => <Input id={id} value={me.email} disabled />}</Field>
            <Field label="Username">{(id) => <Input id={id} value={me.username ?? "—"} disabled />}</Field>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="flex flex-wrap gap-2">
              <Badge tone={me.isOwner ? "warn" : "accent"}>{me.isOwner ? "Owner" : me.roleLabel}</Badge>
              {me.department && <Badge>{me.department}</Badge>}
            </span>
            <Button variant="primary" onClick={saveProfile} disabled={!name.trim()}>Save profile</Button>
          </div>
        </Section>

        <Section title="Password" action={<KeyRound aria-hidden className="size-4 text-[var(--hub-text-3)]" />}>
          <form className="grid grid-cols-1 gap-4" onSubmit={(e) => (e.preventDefault(), changePassword())}>
            {pwError && <p role="alert" className="text-sm text-red-300">{pwError}</p>}
            <Field label="Current password">{(id) => <Input id={id} type="password" autoComplete="current-password" value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} />}</Field>
            <Field label="New password" hint="At least 10 characters. A few random words work well.">{(id) => <Input id={id} type="password" autoComplete="new-password" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} />}</Field>
            <Field label="Repeat new password">{(id) => <Input id={id} type="password" autoComplete="new-password" value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} />}</Field>
            <div className="flex justify-end"><Button type="submit" variant="primary" disabled={!pw.current || pw.next.length < 10}>Change password</Button></div>
          </form>
        </Section>

        <Section title="Notifications" action={<Bell aria-hidden className="size-4 text-[var(--hub-text-3)]" />} className="xl:col-span-2">
          <div id="notifications" className="grid grid-cols-1 gap-x-8 gap-y-2 md:grid-cols-2">
            {NOTIFICATION_KINDS.map(([kind, text]) => (
              <label key={kind} className="flex items-center justify-between gap-4 rounded-lg px-2 py-2 hover:bg-white/[0.03]">
                <span className="text-sm text-[var(--hub-text)]">{text}</span>
                <input type="checkbox" checked={!muted.includes(kind)} onChange={(e) => void saveNotifications(e.target.checked ? muted.filter((k) => k !== kind) : [...muted, kind])} className="size-4 accent-[#5b7cfa]" />
              </label>
            ))}
          </div>
        </Section>

        <Section title="Roles & permissions" action={<Shield aria-hidden className="size-4 text-[var(--hub-text-3)]" />} className="xl:col-span-2">
          <p className="mb-4 text-sm text-[var(--hub-text-2)]">
            Each role grants a default set of permissions; administrators can grant or revoke individual permissions per person in Employees. The server checks every request, so hiding a button is never the only protection.
          </p>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {roles?.roles.map((r) => (
              <GlassCard key={r.key} className={r.key === myRole?.key ? "border-[var(--hub-accent)] p-4" : "p-4"}>
                <div className="flex items-center justify-between">
                  <p className="font-medium text-white">{r.label}</p>
                  {r.key === myRole?.key && <Badge tone="accent">You</Badge>}
                </div>
                <p className="mt-1 text-xs text-[var(--hub-text-2)]">{r.description}</p>
                <p className="mt-3 text-[0.68rem] text-[var(--hub-text-3)]">{r.permissions.length} permissions</p>
              </GlassCard>
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}
