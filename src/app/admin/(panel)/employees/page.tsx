"use client";

import { Copy, Crown, KeyRound, Mail, ShieldAlert, UserPlus, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useHub, useSignOutOnExpiry } from "@/components/admin/admin-shell";
import {
  Badge,
  Button,
  DataTable,
  Drawer,
  EmptyState,
  ErrorNote,
  Field,
  FilterBar,
  GlassCard,
  Input,
  LoadingRows,
  Modal,
  PageHeader,
  Segmented,
  Select,
  StatusBadge,
  UserAvatar,
  label,
  relative,
  shortDate,
  useToast,
} from "@/components/hub/ui";
import { api, ApiError } from "@/lib/api";
import { cn } from "@/lib/utils";
import type { Invitation, LinkOut, RoleKey, RolesInfo, StaffDetail } from "@/types/hub";

export default function EmployeesPage() {
  const { can } = useHub();
  const onExpired = useSignOutOnExpiry();
  const [staff, setStaff] = useState<StaffDetail[] | null>(null);
  const [roles, setRoles] = useState<RolesInfo | null>(null);
  const [invites, setInvites] = useState<Invitation[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<"active" | "inactive" | "invites">("active");
  const [q, setQ] = useState("");
  const [openId, setOpenId] = useState<number | null>(null);
  const [inviting, setInviting] = useState(false);

  const load = useCallback(() => {
    api<StaffDetail[]>("/admin/staff").then((s) => (setStaff(s), setError(null)), (e) => (onExpired(e), setError(e.message)));
    api<RolesInfo>("/admin/roles").then(setRoles, () => {});
    api<Invitation[]>("/admin/invitations").then(setInvites, () => {});
  }, [onExpired]);
  useEffect(load, [load]);

  const rows = useMemo(
    () => (staff ?? []).filter((s) => (view === "active" ? s.status === "active" : s.status !== "active")).filter((s) => !q || `${s.name} ${s.email} ${s.department ?? ""} ${s.jobTitle ?? ""}`.toLowerCase().includes(q.toLowerCase())),
    [staff, view, q],
  );
  const open = staff?.find((s) => s.id === openId) ?? null;

  return (
    <div>
      <PageHeader
        eyebrow="Company"
        title="Employees"
        description="Accounts, roles and individual permissions. Every change is recorded in the activity log."
        actions={can("employees.create") && <Button variant="primary" onClick={() => setInviting(true)}><UserPlus aria-hidden className="size-4" /> Invite employee</Button>}
      />
      <FilterBar>
        <Segmented label="Show" value={view} onChange={setView} options={[{ value: "active", label: "Active", count: staff?.filter((s) => s.status === "active").length }, { value: "inactive", label: "Suspended & former" }, { value: "invites", label: "Invitations", count: invites.filter((i) => i.status === "pending").length }]} />
        {view !== "invites" && <Input aria-label="Search employees" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email, team…" className="w-full sm:w-64" />}
      </FilterBar>
      {error && <ErrorNote message={error} onRetry={load} />}
      <GlassCard>
        {staff === null ? (
          <LoadingRows />
        ) : view === "invites" ? (
          <InvitationsTable invites={invites} onChanged={load} />
        ) : (
          <DataTable
            caption="Employees"
            rows={rows}
            rowKey={(s) => s.id}
            onRowClick={(s) => setOpenId(s.id)}
            empty={<EmptyState icon={Users} title="No one here" />}
            columns={[
              { key: "name", header: "Employee", cell: (s) => <span className="flex items-center gap-3"><UserAvatar person={s} size={36} showPresence /><span className="min-w-0"><span className="flex items-center gap-1.5 font-medium text-white">{s.name}{s.role === "owner" && <Crown aria-label="Owner" className="size-3.5 text-[var(--hub-gold)]" />}</span><span className="block truncate text-xs text-[var(--hub-text-3)]">{s.email}</span></span></span> },
              { key: "role", header: "Role", cell: (s) => <Badge tone={s.role === "owner" ? "warn" : s.role === "administrator" ? "violet" : "accent"}>{s.roleLabel}</Badge> },
              { key: "team", header: "Department · title", cell: (s) => <span className="text-[var(--hub-text-2)]">{[s.department, s.jobTitle].filter(Boolean).join(" · ") || "—"}</span>, hideOnMobile: true },
              { key: "tasks", header: "Open tasks", cell: (s) => <span className="tabular-nums">{s.openTasks}</span>, hideOnMobile: true },
              { key: "seen", header: "Last active", cell: (s) => <span className="text-[var(--hub-text-3)]">{relative(s.lastActiveAt)}</span>, hideOnMobile: true },
              { key: "status", header: "Status", cell: (s) => <StatusBadge status={s.status} /> },
            ]}
          />
        )}
      </GlassCard>
      {open && roles && <StaffDrawer person={open} roles={roles} onClose={() => setOpenId(null)} onChanged={load} />}
      {roles && <InviteModal open={inviting} roles={roles} onClose={() => setInviting(false)} onDone={load} />}
    </div>
  );
}

function CopyLink({ link, note }: { link: LinkOut; note: string }) {
  const toast = useToast();
  return (
    <div className="space-y-3">
      <p className="text-sm text-[var(--hub-text-2)]">{note}</p>
      <div className="flex gap-2">
        <Input readOnly value={link.url} aria-label="Link" onFocus={(e) => e.target.select()} />
        <Button onClick={() => void navigator.clipboard.writeText(link.url).then(() => toast("Link copied"))}><Copy aria-hidden className="size-4" /> Copy</Button>
      </div>
      <p className="text-xs text-[var(--hub-text-3)]">Single use. Expires {shortDate(link.expiresAt, true)}. This link won&apos;t be shown again.</p>
    </div>
  );
}

function InviteModal({ open, onClose, roles, onDone }: { open: boolean; onClose: () => void; roles: RolesInfo; onDone: () => void }) {
  const [form, setForm] = useState({ name: "", email: "", role: "employee" as RoleKey, department: "", jobTitle: "" });
  const [link, setLink] = useState<LinkOut | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const close = () => (setLink(null), setError(null), setForm({ name: "", email: "", role: "employee", department: "", jobTitle: "" }), onClose());

  async function send() {
    setSaving(true);
    setError(null);
    try {
      setLink(await api<LinkOut>("/admin/invitations", { body: { ...form, department: form.department || null, jobTitle: form.jobTitle || null } }));
      onDone();
    } catch (e) {
      // Show the field the server objected to, not just a generic message.
      const fields = e instanceof ApiError ? Object.entries(e.fieldErrors).map(([k, v]) => `${label(k)}: ${v}`) : [];
      setError(fields.length ? fields.join(" ") : e instanceof Error ? e.message : "Could not create the invitation.");
    } finally {
      setSaving(false);
    }
  }
  const assignable = roles.roles.filter((r) => roles.assignable.includes(r.key));
  return (
    <Modal open={open} onClose={close} title="Invite an employee" footer={link ? <Button variant="primary" onClick={close}>Done</Button> : <><Button variant="ghost" onClick={close}>Cancel</Button><Button variant="primary" onClick={send} loading={saving} disabled={!form.name.trim() || !form.email.includes("@")}>Create invitation</Button></>}>
      {link ? (
        <CopyLink link={link} note={`Send this link to ${form.name} yourself (the Hub doesn't send email yet). They choose their own username and password; no default password is ever created.`} />
      ) : (
        <form className="grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={(e) => (e.preventDefault(), send())}>
          {error && <p role="alert" className="text-sm text-red-300 sm:col-span-2">{error}</p>}
          <Field label="Full name">{(id) => <Input id={id} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoFocus />}</Field>
          <Field label="Email">{(id) => <Input id={id} type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />}</Field>
          <Field label="Role" className="sm:col-span-2" hint={assignable.find((r) => r.key === form.role)?.description}>
            {(id) => <Select id={id} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as RoleKey })}>{assignable.map((r) => <option key={r.key} value={r.key}>{r.label}</option>)}</Select>}
          </Field>
          <Field label="Department">{(id) => <Input id={id} value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} placeholder="Sales, Operations…" />}</Field>
          <Field label="Job title">{(id) => <Input id={id} value={form.jobTitle} onChange={(e) => setForm({ ...form, jobTitle: e.target.value })} />}</Field>
        </form>
      )}
    </Modal>
  );
}

function InvitationsTable({ invites, onChanged }: { invites: Invitation[]; onChanged: () => void }) {
  const { can } = useHub();
  return (
    <DataTable
      caption="Invitations"
      rows={invites}
      rowKey={(i) => i.id}
      empty={<EmptyState icon={Mail} title="No invitations" />}
      columns={[
        { key: "who", header: "Invited", cell: (i) => <><p className="font-medium text-white">{i.name}</p><p className="text-xs text-[var(--hub-text-3)]">{i.email}</p></> },
        { key: "role", header: "Role", cell: (i) => label(i.role ?? "employee") },
        { key: "sent", header: "Created", cell: (i) => relative(i.createdAt), hideOnMobile: true },
        { key: "exp", header: "Expires", cell: (i) => shortDate(i.expiresAt), hideOnMobile: true },
        { key: "status", header: "Status", cell: (i) => <StatusBadge status={i.status} /> },
        { key: "x", header: "", cell: (i) => i.status === "pending" && can("employees.create") ? <Button size="sm" variant="ghost" onClick={async () => (await api(`/admin/invitations/${i.id}`, { method: "DELETE" }), onChanged())}>Revoke</Button> : null },
      ]}
    />
  );
}

function StaffDrawer({ person, roles, onClose, onChanged }: { person: StaffDetail; roles: RolesInfo; onClose: () => void; onChanged: () => void }) {
  const { can, me } = useHub();
  const toast = useToast();
  const [form, setForm] = useState({ name: person.name, username: person.username ?? "", jobTitle: person.jobTitle ?? "", department: person.department ?? "", phone: person.phone ?? "", role: person.role });
  const [resetLink, setResetLink] = useState<LinkOut | null>(null);
  const [transfer, setTransfer] = useState(false);
  const manage = person.canManage;
  const assignable = roles.roles.filter((r) => roles.assignable.includes(r.key) || r.key === person.role);

  async function save() {
    try {
      await api(`/admin/staff/${person.id}`, { method: "PATCH", body: { ...form, username: form.username || null, jobTitle: form.jobTitle || null, department: form.department || null, phone: form.phone || null, role: form.role === person.role ? undefined : form.role } });
      toast("Saved");
      onChanged();
    } catch (e) {
      toast(e instanceof Error ? e.message : "Could not save.", "critical");
    }
  }
  async function setStatus(status: "active" | "suspended" | "deactivated") {
    const verb = { active: "Reactivate", suspended: "Suspend", deactivated: "Deactivate" }[status];
    if (!window.confirm(`${verb} ${person.name}? ${status !== "active" ? "They're signed out immediately." : ""}`)) return;
    try {
      await api(`/admin/staff/${person.id}/status`, { body: { status } });
      toast(`${person.name}: ${label(status)}`);
      onChanged();
    } catch (e) {
      toast(e instanceof Error ? e.message : "Could not change status.", "critical");
    }
  }
  async function makeReset() {
    try {
      setResetLink(await api<LinkOut>(`/admin/staff/${person.id}/password-reset`, { method: "POST" }));
    } catch (e) {
      toast(e instanceof Error ? e.message : "Could not create a reset link.", "critical");
    }
  }

  return (
    <Drawer
      open
      onClose={onClose}
      title={person.name}
      subtitle={<span className="flex flex-wrap items-center gap-2"><Badge tone="accent">{person.roleLabel}</Badge><StatusBadge status={person.status} /><span>joined {shortDate(person.createdAt)}</span></span>}
      footer={manage && can("employees.edit") && <Button variant="primary" onClick={save}>Save profile</Button>}
    >
      <div className="space-y-6 text-sm">
        <div className="flex items-center gap-4">
          <UserAvatar person={person} size={60} showPresence />
          <div>
            <p className="text-[var(--hub-text-2)]">{person.email}</p>
            <p className="text-xs text-[var(--hub-text-3)]">Last sign-in {relative(person.lastLoginAt)} · active {relative(person.lastActiveAt)}</p>
          </div>
        </div>
        {!manage && (
          <p className="flex items-start gap-2 rounded-xl border border-[var(--hub-border)] bg-white/[0.02] p-3 text-xs text-[var(--hub-text-2)]">
            <ShieldAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-amber-200" />
            {person.role === "owner" ? "The owner's account can only be changed by the owner." : person.id === me.id ? "Change your own details in Settings." : "You can only manage people below your own role."}
          </p>
        )}
        <fieldset disabled={!manage || !can("employees.edit")} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Name">{(id) => <Input id={id} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />}</Field>
          <Field label="Username" hint="Lowercase; used for sign-in and @mentions">{(id) => <Input id={id} value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value.toLowerCase() })} />}</Field>
          <Field label="Job title">{(id) => <Input id={id} value={form.jobTitle} onChange={(e) => setForm({ ...form, jobTitle: e.target.value })} />}</Field>
          <Field label="Department">{(id) => <Input id={id} value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} />}</Field>
          <Field label="Phone">{(id) => <Input id={id} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />}</Field>
          <Field label="Role" hint={can("employees.manage") ? undefined : "Changing roles needs employees.manage"}>
            {(id) => <Select id={id} value={form.role} disabled={!can("employees.manage")} onChange={(e) => setForm({ ...form, role: e.target.value as RoleKey })}>{assignable.map((r) => <option key={r.key} value={r.key}>{r.label}</option>)}</Select>}
          </Field>
        </fieldset>

        {manage && (
          <div className="flex flex-wrap gap-2">
            {can("employees.manage") && person.status !== "active" && <Button onClick={() => setStatus("active")}>Reactivate</Button>}
            {can("employees.manage") && person.status === "active" && <Button variant="danger" onClick={() => setStatus("suspended")}>Suspend</Button>}
            {can("employees.manage") && person.status !== "deactivated" && <Button variant="ghost" onClick={() => setStatus("deactivated")}>Deactivate</Button>}
            {can("users.manage") && <Button onClick={makeReset}><KeyRound aria-hidden className="size-4" /> Password reset link</Button>}
          </div>
        )}
        {resetLink && <CopyLink link={resetLink} note={`Give this link to ${person.name}. When they use it, every session they have open is signed out.`} />}

        <PermissionEditor person={person} roles={roles} editable={manage && can("employees.manage")} onSaved={onChanged} />

        {me.isOwner && person.id !== me.id && person.status === "active" && (
          <div className="rounded-xl border border-amber-300/20 bg-amber-300/[0.04] p-4">
            <p className="flex items-center gap-2 font-medium text-white"><Crown aria-hidden className="size-4 text-[var(--hub-gold)]" /> Transfer ownership</p>
            <p className="mt-1 text-xs text-[var(--hub-text-2)]">{person.name} becomes the owner with full control. You become an administrator.</p>
            <Button size="sm" className="mt-3" variant="secondary" onClick={() => setTransfer(true)}>Transfer to {person.name.split(" ")[0]}…</Button>
          </div>
        )}
      </div>
      {transfer && <TransferModal person={person} onClose={() => setTransfer(false)} />}
    </Drawer>
  );
}

function TransferModal({ person, onClose }: { person: StaffDetail; onClose: () => void }) {
  const router = useRouter();
  const { refreshMe } = useHub();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  async function go() {
    try {
      await api(`/admin/staff/${person.id}/transfer-ownership`, { body: { password } });
      refreshMe(); // your role and permissions just changed
      router.replace("/admin");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not transfer.");
    }
  }
  return (
    <Modal open onClose={onClose} title="Confirm ownership transfer" size="sm" footer={<><Button variant="ghost" onClick={onClose}>Cancel</Button><Button variant="danger" onClick={go} disabled={!password}>Transfer ownership</Button></>}>
      <p className="mb-4 text-sm text-[var(--hub-text-2)]">Enter your password to make {person.name} the owner of STEPPEUM Business Hub.</p>
      {error && <p role="alert" className="mb-3 text-sm text-red-300">{error}</p>}
      <Field label="Your password">{(id) => <Input id={id} type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} autoFocus />}</Field>
    </Modal>
  );
}

type Override = "default" | "grant" | "revoke";

export function PermissionEditor({ person, roles, editable, onSaved }: { person: StaffDetail; roles: RolesInfo; editable: boolean; onSaved: () => void }) {
  const { can } = useHub();
  const toast = useToast();
  const role = roles.roles.find((r) => r.key === person.role);
  const initial = useMemo(() => {
    const map: Record<string, Override> = {};
    person.grants.forEach((p) => (map[p] = "grant"));
    person.revokes.forEach((p) => (map[p] = "revoke"));
    return map;
  }, [person]);
  const [overrides, setOverrides] = useState(initial);
  const [saving, setSaving] = useState(false);
  const dirty = JSON.stringify(overrides) !== JSON.stringify(initial);

  function cycle(permission: string) {
    if (!editable || !can(permission)) return;
    const inRole = role?.permissions.includes(permission) ?? false;
    setOverrides((current) => {
      const next = { ...current };
      const state = current[permission] ?? "default";
      // Cycle: role default → the opposite of the default → back to default.
      next[permission] = state === "default" ? (inRole ? "revoke" : "grant") : "default";
      if (next[permission] === "default") delete next[permission];
      return next;
    });
  }

  async function save() {
    setSaving(true);
    try {
      await api(`/admin/staff/${person.id}/permissions`, {
        method: "PUT",
        body: { grants: Object.keys(overrides).filter((p) => overrides[p] === "grant"), revokes: Object.keys(overrides).filter((p) => overrides[p] === "revoke") },
      });
      toast("Permissions updated");
      onSaved();
    } catch (e) {
      toast(e instanceof Error ? e.message : "Could not save permissions.", "critical");
    } finally {
      setSaving(false);
    }
  }

  if (person.role === "owner") return <p className="text-xs text-[var(--hub-text-3)]">The owner always holds every permission.</p>;
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <p className="hub-label mb-0">Permissions</p>
        <span className="flex items-center gap-3 text-[0.68rem] text-[var(--hub-text-3)]">
          <span className="inline-flex items-center gap-1"><span className="size-2 rounded-sm bg-[var(--hub-accent)]" /> from role</span>
          <span className="inline-flex items-center gap-1"><span className="size-2 rounded-sm bg-emerald-400" /> granted</span>
          <span className="inline-flex items-center gap-1"><span className="size-2 rounded-sm bg-red-400" /> revoked</span>
        </span>
      </div>
      <div className="space-y-2">
        {Object.entries(roles.catalog).map(([category, actions]) => (
          <div key={category} className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[var(--hub-border)] bg-white/[0.015] px-3 py-2">
            <span className="w-24 shrink-0 text-xs font-medium text-[var(--hub-text-2)] capitalize">{category}</span>
            {actions.map((action) => {
              const permission = `${category}.${action}`;
              const state = overrides[permission] ?? "default";
              const inRole = role?.permissions.includes(permission) ?? false;
              const effective = state === "grant" || (state === "default" && inRole);
              const lockable = editable && can(permission);
              return (
                <button
                  key={permission}
                  type="button"
                  onClick={() => cycle(permission)}
                  disabled={!lockable}
                  aria-pressed={effective}
                  title={`${permission}: ${state === "default" ? (inRole ? "from role" : "not included") : state === "grant" ? "granted individually" : "revoked individually"}${!lockable && editable ? " (you don't hold this yourself)" : ""}`}
                  className={cn(
                    "rounded-md px-2 py-1 text-[0.7rem] font-medium ring-1 ring-inset transition-colors disabled:cursor-not-allowed",
                    state === "grant" ? "bg-emerald-400/15 text-emerald-200 ring-emerald-300/30" : state === "revoke" ? "bg-red-400/12 text-red-200 line-through ring-red-300/30" : inRole ? "bg-[#5b7cfa]/15 text-[#c3d0ff] ring-[#7c9cff]/25" : "text-[var(--hub-text-3)] ring-white/10",
                    lockable && "hover:ring-white/30",
                  )}
                >
                  {action}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      {editable && (
        <div className="mt-3 flex items-center justify-between gap-2">
          <p className="text-xs text-[var(--hub-text-3)]">Click to override the role default. You can only change permissions you hold yourself.</p>
          <Button size="sm" variant="primary" onClick={save} disabled={!dirty} loading={saving}>Save permissions</Button>
        </div>
      )}
    </div>
  );
}
