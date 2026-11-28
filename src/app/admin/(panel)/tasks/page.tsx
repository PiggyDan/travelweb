"use client";

import { CalendarClock, CheckSquare, LayoutGrid, List, MessageSquare, Plus } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";
import { useHub, useSignOutOnExpiry } from "@/components/admin/admin-shell";
import { KanbanColumn, PRIORITIES } from "@/components/hub/crm";
import {
  ActivityTimeline,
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
  PersonSelect,
  PriorityBadge,
  Segmented,
  Select,
  StatusBadge,
  Textarea,
  UserAvatar,
  label,
  relative,
  shortDate,
  useToast,
} from "@/components/hub/ui";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";
import type { Priority, Task, TaskDetail, TaskStatus } from "@/types/hub";

const STATUSES: TaskStatus[] = ["todo", "in_progress", "review", "completed"];
const STATUS_LABEL: Record<TaskStatus, string> = { todo: "To do", in_progress: "In progress", review: "Review", completed: "Completed" };

export default function TasksPage() {
  return (
    <Suspense>
      <Tasks />
    </Suspense>
  );
}

function Tasks() {
  const { can, me, refresh } = useHub();
  const toast = useToast();
  const params = useSearchParams();
  const onExpired = useSignOutOnExpiry();
  const manager = can("tasks.manage") || ["manager", "administrator", "owner"].includes(me.role);
  const [scope, setScope] = useState<"mine" | "team" | "all" | "created">("mine");
  const [due, setDue] = useState<string>(params.get("due") ?? "");
  const [priority, setPriority] = useState("");
  const [view, setView] = useState<"board" | "list">("board");
  const [rows, setRows] = useState<Task[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [openId, setOpenId] = useState<number | null>(params.get("task") ? Number(params.get("task")) : null);
  const [creating, setCreating] = useState(false);
  const [dragging, setDragging] = useState<Task | null>(null);

  const load = useCallback(() => {
    const p = new URLSearchParams({ scope });
    if (due) p.set("due", due);
    if (priority) p.set("priority", priority);
    api<Task[]>(`/admin/tasks?${p}`).then((r) => (setRows(r), setError(null)), (e) => (onExpired(e), setError(e.message)));
  }, [scope, due, priority, onExpired]);
  useEffect(load, [load]);

  async function moveTask(task: Task, status: TaskStatus) {
    if (task.status === status || !rows) return;
    const before = rows;
    setRows(rows.map((t) => (t.id === task.id ? { ...t, status } : t)));
    try {
      await api(`/admin/tasks/${task.id}`, { method: "PATCH", body: { status } });
      refresh();
      load();
    } catch (e) {
      setRows(before);
      toast(e instanceof Error ? e.message : "Could not move the task.", "critical");
    }
  }

  const scopes = [
    { value: "mine" as const, label: "My tasks" },
    ...(manager ? [{ value: "team" as const, label: "Team" }] : []),
    ...(can("tasks.manage") ? [{ value: "all" as const, label: "All" }] : []),
    { value: "created" as const, label: "Created by me" },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Work"
        title="Tasks"
        description="Assign work, set due dates and follow it through review to done."
        actions={can("tasks.create") && <Button variant="primary" onClick={() => setCreating(true)}><Plus aria-hidden className="size-4" /> New task</Button>}
      />
      <FilterBar>
        <Segmented label="Tasks" value={scope} onChange={setScope} options={scopes} />
        <Select aria-label="Due" value={due} onChange={(e) => setDue(e.target.value)} className="w-auto">
          <option value="">Any due date</option>
          <option value="overdue">Overdue</option>
          <option value="today">Due today</option>
          <option value="upcoming">Upcoming</option>
        </Select>
        <Select aria-label="Priority" value={priority} onChange={(e) => setPriority(e.target.value)} className="w-auto">
          <option value="">Any priority</option>
          {PRIORITIES.map((p) => <option key={p} value={p}>{label(p)}</option>)}
        </Select>
        <div className="ml-auto inline-flex rounded-xl border border-[var(--hub-border)] bg-black/20 p-1">
          <button type="button" aria-pressed={view === "board"} onClick={() => setView("board")} className={cn("inline-flex min-h-8 items-center gap-1.5 rounded-lg px-3 text-xs", view === "board" ? "bg-white/10 text-white" : "text-[var(--hub-text-2)]")}><LayoutGrid aria-hidden className="size-3.5" /> Board</button>
          <button type="button" aria-pressed={view === "list"} onClick={() => setView("list")} className={cn("inline-flex min-h-8 items-center gap-1.5 rounded-lg px-3 text-xs", view === "list" ? "bg-white/10 text-white" : "text-[var(--hub-text-2)]")}><List aria-hidden className="size-3.5" /> List</button>
        </div>
      </FilterBar>
      {error && <ErrorNote message={error} onRetry={load} />}
      {rows === null ? (
        <GlassCard><LoadingRows /></GlassCard>
      ) : rows.length === 0 ? (
        <GlassCard>
          <EmptyState icon={CheckSquare} title={due ? "No tasks match" : "Nothing on your plate"} description="Tasks assigned to you, or that you create, show up here." action={can("tasks.create") && <Button variant="primary" onClick={() => setCreating(true)}>Create a task</Button>} />
        </GlassCard>
      ) : view === "board" ? (
        <div className="hub-scroll -mx-4 flex gap-3 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          {STATUSES.map((status) => {
            const items = rows.filter((t) => t.status === status);
            return (
              <KanbanColumn key={status} title={STATUS_LABEL[status]} count={items.length} value={0} highlight={false} onDrop={() => (dragging && void moveTask(dragging, status), setDragging(null))}>
                {items.map((task) => <TaskCard key={task.id} task={task} onOpen={() => setOpenId(task.id)} onDragStart={() => setDragging(task)} />)}
                {items.length === 0 && <p className="py-6 text-center text-xs text-[var(--hub-text-3)]">No tasks</p>}
              </KanbanColumn>
            );
          })}
        </div>
      ) : (
        <GlassCard>
          <DataTable
            caption="Tasks"
            rows={rows}
            rowKey={(t) => t.id}
            onRowClick={(t) => setOpenId(t.id)}
            columns={[
              { key: "title", header: "Task", cell: (t) => <span className={cn("font-medium", t.status === "completed" ? "text-[var(--hub-text-3)] line-through" : "text-white")}>{t.title}</span> },
              { key: "status", header: "Status", cell: (t) => <StatusBadge status={t.status} /> },
              { key: "priority", header: "Priority", cell: (t) => <PriorityBadge priority={t.priority} />, hideOnMobile: true },
              { key: "assignee", header: "Assignee", cell: (t) => (t.assignee ? <span className="inline-flex items-center gap-2"><UserAvatar person={t.assignee} size={22} />{t.assignee.name}</span> : "—"), hideOnMobile: true },
              { key: "due", header: "Due", cell: (t) => <span className={t.overdue ? "font-medium text-red-300" : "text-[var(--hub-text-2)]"}>{t.dueAt ? shortDate(t.dueAt, true) : "—"}</span> },
            ]}
          />
        </GlassCard>
      )}
      {openId !== null && <TaskDrawer taskId={openId} onClose={() => setOpenId(null)} onChanged={() => (load(), refresh())} />}
      <TaskFormModal open={creating} onClose={() => setCreating(false)} onSaved={() => (load(), refresh())} />
    </div>
  );
}

export function TaskCard({ task, onOpen, onDragStart }: { task: Task; onOpen: () => void; onDragStart: () => void }) {
  return (
    <article
      draggable
      onDragStart={onDragStart}
      onClick={onOpen}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onOpen())}
      tabIndex={0}
      className="glass glass-interactive cursor-pointer p-3.5"
    >
      <div className="flex items-start justify-between gap-2">
        <p className={cn("text-sm font-medium", task.status === "completed" ? "text-[var(--hub-text-3)] line-through" : "text-white")}>{task.title}</p>
        {task.priority !== "normal" && <PriorityBadge priority={task.priority} />}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2 text-[0.7rem]">
        <span className={cn("inline-flex items-center gap-1", task.overdue ? "font-medium text-red-300" : "text-[var(--hub-text-3)]")}>
          {task.dueAt && <><CalendarClock aria-hidden className="size-3" />{task.overdue ? "Overdue · " : ""}{shortDate(task.dueAt)}</>}
        </span>
        <span className="inline-flex items-center gap-2 text-[var(--hub-text-3)]">
          {task.comments > 0 && <span className="inline-flex items-center gap-0.5"><MessageSquare aria-hidden className="size-3" />{task.comments}</span>}
          {task.assignee && <UserAvatar person={task.assignee} size={22} />}
        </span>
      </div>
    </article>
  );
}

const toLocal = (iso: string | null) => (iso ? new Date(new Date(iso).getTime() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16) : "");

export function TaskFormModal({ open, onClose, onSaved, task }: { open: boolean; onClose: () => void; onSaved: () => void; task?: Task | null }) {
  const { people, me } = useHub();
  const toast = useToast();
  const make = (t?: Task | null) => ({
    title: t?.title ?? "",
    description: t?.description ?? "",
    priority: t?.priority ?? ("normal" as Priority),
    dueAt: toLocal(t?.dueAt ?? null),
    assigneeId: t ? t.assigneeId : me.id,
    status: t?.status ?? ("todo" as TaskStatus),
  });
  const [form, setForm] = useState(() => make(task));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [key, setKey] = useState(`${open}:${task?.id}`);
  if (`${open}:${task?.id}` !== key) {
    setKey(`${open}:${task?.id}`);
    setForm(make(task));
    setError(null);
  }
  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm((f) => ({ ...f, [k]: v }));

  async function save() {
    setSaving(true);
    setError(null);
    const body = { ...form, description: form.description || null, dueAt: form.dueAt ? new Date(form.dueAt).toISOString() : null };
    try {
      if (task) await api(`/admin/tasks/${task.id}`, { method: "PATCH", body });
      else await api("/admin/tasks", { body });
      toast(task ? "Task updated" : "Task created");
      onSaved();
      onClose();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not save.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose} title={task ? "Edit task" : "New task"} footer={<><Button variant="ghost" onClick={onClose}>Cancel</Button><Button variant="primary" onClick={save} loading={saving} disabled={!form.title.trim()}>{task ? "Save" : "Create task"}</Button></>}>
      <form className="grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={(e) => (e.preventDefault(), save())}>
        {error && <p role="alert" className="text-sm text-red-300 sm:col-span-2">{error}</p>}
        <Field label="Title" className="sm:col-span-2">{(id) => <Input id={id} value={form.title} onChange={(e) => set("title", e.target.value)} autoFocus />}</Field>
        <Field label="Assignee">{(id) => <PersonSelect id={id} people={people} value={form.assigneeId} onChange={(v) => set("assigneeId", v)} />}</Field>
        <Field label="Due">{(id) => <Input id={id} type="datetime-local" value={form.dueAt} onChange={(e) => set("dueAt", e.target.value)} />}</Field>
        <Field label="Priority">{(id) => <Select id={id} value={form.priority} onChange={(e) => set("priority", e.target.value as Priority)}>{PRIORITIES.map((p) => <option key={p} value={p}>{label(p)}</option>)}</Select>}</Field>
        <Field label="Status">{(id) => <Select id={id} value={form.status} onChange={(e) => set("status", e.target.value as TaskStatus)}>{STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}</Select>}</Field>
        <Field label="Description" className="sm:col-span-2">{(id) => <Textarea id={id} value={form.description} onChange={(e) => set("description", e.target.value)} />}</Field>
      </form>
    </Modal>
  );
}

function TaskDrawer({ taskId, onClose, onChanged }: { taskId: number; onClose: () => void; onChanged: () => void }) {
  const { can } = useHub();
  const toast = useToast();
  const [task, setTask] = useState<TaskDetail | null>(null);
  const [comment, setComment] = useState("");
  const [editing, setEditing] = useState(false);
  const reload = useCallback(() => api<TaskDetail>(`/admin/tasks/${taskId}`).then(setTask, () => setTask(null)), [taskId]);
  useEffect(() => {
    void reload();
  }, [reload]);

  async function setStatus(status: TaskStatus) {
    try {
      await api(`/admin/tasks/${taskId}`, { method: "PATCH", body: { status } });
      await reload();
      onChanged();
    } catch (e) {
      toast(e instanceof Error ? e.message : "Could not update.", "critical");
    }
  }
  async function addComment() {
    if (!comment.trim()) return;
    await api(`/admin/tasks/${taskId}/comments`, { body: { body: comment } });
    setComment("");
    await reload();
    onChanged();
  }
  async function remove() {
    if (!task || !window.confirm(`Delete “${task.title}”?`)) return;
    try {
      await api(`/admin/tasks/${taskId}`, { method: "DELETE" });
      toast("Task deleted");
      onChanged();
      onClose();
    } catch (e) {
      toast(e instanceof Error ? e.message : "Could not delete.", "critical");
    }
  }

  return (
    <>
      <Drawer
        open
        onClose={onClose}
        title={task?.title ?? "Task"}
        subtitle={task && <span className="flex flex-wrap items-center gap-2"><StatusBadge status={task.status} /><PriorityBadge priority={task.priority} />{task.overdue && <span className="text-red-300">Overdue</span>}</span>}
        footer={task && <>{can("tasks.delete") && task.canEdit && <Button variant="danger" onClick={remove}>Delete</Button>}{task.canEdit && <Button onClick={() => setEditing(true)}>Edit</Button>}</>}
      >
        {!task ? (
          <p className="text-sm text-[var(--hub-text-3)]">Loading…</p>
        ) : (
          <div className="space-y-6 text-sm">
            <Segmented label="Status" value={task.status} onChange={(s) => void setStatus(s)} options={STATUSES.map((s) => ({ value: s, label: STATUS_LABEL[s] }))} />
            <dl className="grid grid-cols-2 gap-4">
              <div><dt className="text-xs text-[var(--hub-text-3)]">Assignee</dt><dd className="mt-0.5 text-[var(--hub-text)]">{task.assignee?.name ?? "Unassigned"}</dd></div>
              <div><dt className="text-xs text-[var(--hub-text-3)]">Created by</dt><dd className="mt-0.5 text-[var(--hub-text)]">{task.creator?.name ?? "—"}</dd></div>
              <div><dt className="text-xs text-[var(--hub-text-3)]">Due</dt><dd className="mt-0.5 text-[var(--hub-text)]">{task.dueAt ? shortDate(task.dueAt, true) : "No due date"}</dd></div>
              <div><dt className="text-xs text-[var(--hub-text-3)]">Created</dt><dd className="mt-0.5 text-[var(--hub-text)]">{relative(task.createdAt)}</dd></div>
            </dl>
            {task.description && <p className="rounded-xl border border-[var(--hub-border)] bg-white/[0.02] p-3 whitespace-pre-line text-[var(--hub-text-2)]">{task.description}</p>}
            <div>
              <p className="hub-label mb-3">Comments</p>
              <ActivityTimeline items={task.commentList.map((c) => ({ id: c.id, title: c.author?.name ?? "Someone", detail: c.body, at: c.createdAt }))} />
              <div className="mt-4 flex gap-2">
                <Input aria-label="Comment" value={comment} onChange={(e) => setComment(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addComment()} placeholder="Write a comment… use @username to mention" />
                <Button onClick={addComment} disabled={!comment.trim()}>Send</Button>
              </div>
            </div>
            <p className="text-xs text-[var(--hub-text-3)]">File attachments aren&apos;t available yet: the deployment has no file storage. Link to shared files in a comment instead.</p>
          </div>
        )}
      </Drawer>
      {task && <TaskFormModal open={editing} onClose={() => setEditing(false)} task={task} onSaved={() => (void reload(), onChanged())} />}
    </>
  );
}
