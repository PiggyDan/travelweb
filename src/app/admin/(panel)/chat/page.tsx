"use client";

import { Hash, Lock, MessageSquarePlus, MessagesSquare, Pencil, Reply, Search, Send, Trash2, Users, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useHub, useSignOutOnExpiry } from "@/components/admin/admin-shell";
import { Button, EmptyState, Field, GlassCard, IconButton, Input, Modal, PageHeader, Textarea, UserAvatar, relative, shortDate, useToast } from "@/components/hub/ui";
import { api } from "@/lib/api";
import { usePoll } from "@/lib/use-poll";
import { cn } from "@/lib/utils";
import type { Channel, Person, TeamMessage } from "@/types/hub";

export default function ChatPage() {
  return (
    <Suspense>
      <Chat />
    </Suspense>
  );
}

function Chat() {
  const { me, people, can, refresh } = useHub();
  const params = useSearchParams();
  const onExpired = useSignOutOnExpiry();
  const [channels, setChannels] = useState<Channel[] | null>(null);
  const [activeId, setActiveId] = useState<number | null>(params.get("c") ? Number(params.get("c")) : null);
  const [newOpen, setNewOpen] = useState(false);
  const [searching, setSearching] = useState(false);

  const loadChannels = useCallback(() => {
    api<Channel[]>("/admin/team/channels").then(
      (list) => {
        setChannels(list);
        setActiveId((current) => current ?? list[0]?.id ?? null);
      },
      onExpired,
    );
  }, [onExpired]);
  useEffect(loadChannels, [loadChannels]);
  usePoll(loadChannels, 10000);

  const active = channels?.find((c) => c.id === activeId) ?? null;
  const groups = [
    { label: "Channels", items: channels?.filter((c) => c.kind === "channel") ?? [] },
    { label: "Groups", items: channels?.filter((c) => c.kind === "group") ?? [] },
    { label: "Direct messages", items: channels?.filter((c) => c.kind === "direct") ?? [] },
  ];

  async function openDirect(person: Person) {
    const channel = await api<Channel>("/admin/team/direct", { body: { userId: person.id } });
    setNewOpen(false);
    setActiveId(channel.id);
    loadChannels();
  }

  return (
    <div>
      <PageHeader eyebrow="Work" title="Team Chat" description="Private conversations for the STEPPEUM team. Nothing here is visible outside the Hub." />
      <div className="grid h-[calc(100svh-14rem)] min-h-[32rem] grid-cols-1 gap-4 md:grid-cols-[17rem_1fr]">
        <GlassCard className={cn("flex min-h-0 flex-col", active && "hidden md:flex")}>
          <div className="flex items-center gap-2 border-b border-[var(--hub-border)] p-3">
            <Button size="sm" variant="secondary" className="flex-1" onClick={() => setSearching(true)}><Search aria-hidden className="size-3.5" /> Search</Button>
            {can("chats.create") && <IconButton label="New conversation" onClick={() => setNewOpen(true)}><MessageSquarePlus className="size-4" /></IconButton>}
          </div>
          <nav aria-label="Conversations" className="hub-scroll flex-1 space-y-4 overflow-y-auto p-2">
            {channels === null && <p className="p-3 text-sm text-[var(--hub-text-3)]">Loading…</p>}
            {groups.map((group) =>
              group.items.length === 0 ? null : (
                <div key={group.label}>
                  <p className="px-2 pb-1 text-[0.62rem] font-semibold tracking-[0.16em] text-[var(--hub-text-3)] uppercase">{group.label}</p>
                  <ul className="space-y-0.5">
                    {group.items.map((c) => {
                      const other = c.kind === "direct" ? c.members.find((m) => m.id !== me.id) : null;
                      return (
                        <li key={c.id}>
                          <button
                            type="button"
                            onClick={() => setActiveId(c.id)}
                            aria-current={c.id === activeId ? "page" : undefined}
                            className={cn("flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left text-sm", c.id === activeId ? "bg-white/[0.08] text-white" : "text-[var(--hub-text-2)] hover:bg-white/[0.04]")}
                          >
                            {other ? <UserAvatar person={other} size={22} showPresence /> : c.kind === "group" ? <Users aria-hidden className="size-4 text-[var(--hub-text-3)]" /> : c.isPrivate ? <Lock aria-hidden className="size-4 text-[var(--hub-text-3)]" /> : <Hash aria-hidden className="size-4 text-[var(--hub-text-3)]" />}
                            <span className={cn("flex-1 truncate", c.unread > 0 && "font-semibold text-white")}>{c.name}</span>
                            {c.unread > 0 && <span className="rounded-full bg-[var(--hub-accent-strong)] px-1.5 text-[0.65rem] leading-[1.1rem] font-semibold text-white">{c.unread}</span>}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ),
            )}
          </nav>
        </GlassCard>
        {active ? (
          <ChannelView key={active.id} channel={active} onBack={() => setActiveId(null)} onRead={() => (loadChannels(), refresh())} />
        ) : (
          <GlassCard className="hidden items-center justify-center md:flex">
            <EmptyState icon={MessagesSquare} title="Pick a conversation" description="Channels are open to the whole team; groups and direct messages are private to their members." />
          </GlassCard>
        )}
      </div>
      <NewConversation open={newOpen} onClose={() => setNewOpen(false)} people={people.filter((p) => p.id !== me.id)} onDirect={openDirect} onGroup={(id) => (setNewOpen(false), setActiveId(id), loadChannels())} />
      <SearchMessages open={searching} onClose={() => setSearching(false)} channels={channels ?? []} onPick={(id) => (setSearching(false), setActiveId(id))} />
    </div>
  );
}

function ChannelView({ channel, onBack, onRead }: { channel: Channel; onBack: () => void; onRead: () => void }) {
  const { me, can } = useHub();
  const toast = useToast();
  const [messages, setMessages] = useState<TeamMessage[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [thread, setThread] = useState<TeamMessage | null>(null);
  const [editing, setEditing] = useState<TeamMessage | null>(null);
  const bottom = useRef<HTMLDivElement>(null);
  const lastId = messages.at(-1)?.id ?? 0;

  // Kept in a ref: the parent passes a new callback each render, and the load effect must not re-run for it.
  const onReadRef = useRef(onRead);
  useEffect(() => {
    onReadRef.current = onRead;
  });
  const markRead = useCallback(() => {
    api(`/admin/team/channels/${channel.id}/read`, { method: "POST" }).then(() => onReadRef.current(), () => {});
  }, [channel.id]);

  useEffect(() => {
    api<TeamMessage[]>(`/admin/team/channels/${channel.id}/messages`).then((list) => {
      setMessages(list);
      setLoaded(true);
      markRead();
    });
  }, [channel.id, markRead]);

  const poll = useCallback(() => {
    api<TeamMessage[]>(`/admin/team/channels/${channel.id}/messages?after=${lastId}`).then((fresh) => {
      if (fresh.length) {
        setMessages((current) => [...current, ...fresh.filter((m) => !current.some((c) => c.id === m.id))]);
        markRead();
      }
    }, () => {});
  }, [channel.id, lastId, markRead]);
  usePoll(poll, 4000);

  useEffect(() => {
    // Braces matter: newer browsers return a Promise from scrollIntoView, which must not become the effect cleanup.
    bottom.current?.scrollIntoView({ block: "end" });
  }, [messages.length]);

  async function send() {
    if (!body.trim()) return;
    setSending(true);
    try {
      const message = await api<TeamMessage>(`/admin/team/channels/${channel.id}/messages`, { body: { body } });
      setMessages((m) => [...m, message]);
      setBody("");
    } catch (e) {
      toast(e instanceof Error ? e.message : "Could not send.", "critical");
    } finally {
      setSending(false);
    }
  }

  async function saveEdit(text: string) {
    if (!editing) return;
    const updated = await api<TeamMessage>(`/admin/team/messages/${editing.id}`, { method: "PATCH", body: { body: text } });
    setMessages((list) => list.map((m) => (m.id === updated.id ? updated : m)));
    setEditing(null);
  }

  async function remove(message: TeamMessage) {
    if (!window.confirm("Delete this message?")) return;
    await api(`/admin/team/messages/${message.id}`, { method: "DELETE" });
    setMessages((list) => list.map((m) => (m.id === message.id ? { ...m, deleted: true, body: "" } : m)));
  }

  const grouped = useMemo(() => messages.map((m, i) => ({ m, first: i === 0 || messages[i - 1]!.author?.id !== m.author?.id || new Date(m.createdAt).getTime() - new Date(messages[i - 1]!.createdAt).getTime() > 5 * 60_000 })), [messages]);

  return (
    <GlassCard className="flex min-h-0 flex-col">
      <header className="flex items-center gap-3 border-b border-[var(--hub-border)] px-4 py-3">
        <button type="button" onClick={onBack} className="text-sm text-[var(--hub-text-2)] md:hidden">←</button>
        <div className="min-w-0 flex-1">
          <h2 className="truncate font-medium text-white">{channel.kind === "channel" ? `# ${channel.name}` : channel.name}</h2>
          <p className="truncate text-xs text-[var(--hub-text-3)]">{channel.description ?? (channel.members.length ? channel.members.map((p) => p.name).join(", ") : "")}</p>
        </div>
        {channel.isPrivate && <Lock aria-label="Private" className="size-4 text-[var(--hub-text-3)]" />}
      </header>
      <div className="hub-scroll flex-1 overflow-y-auto px-4 py-4" aria-live="polite">
        {loaded && messages.length === 0 && <EmptyState icon={MessagesSquare} title="No messages yet" description="Say hello to get the conversation going." />}
        <ul className="space-y-0.5">
          {grouped.map(({ m, first }) => (
            <li key={m.id} className={cn("group relative flex gap-3 rounded-lg px-2 py-1 hover:bg-white/[0.025]", first && "mt-3")}>
              <span className="w-9 shrink-0">{first && m.author && <UserAvatar person={m.author} size={34} />}</span>
              <div className="min-w-0 flex-1">
                {first && (
                  <p className="text-sm">
                    <span className="font-semibold text-white">{m.author?.name ?? "Former colleague"}</span>
                    <time className="ml-2 text-xs text-[var(--hub-text-3)]" dateTime={m.createdAt} title={shortDate(m.createdAt, true)}>{relative(m.createdAt)}</time>
                  </p>
                )}
                {editing?.id === m.id ? (
                  <EditBox initial={m.body} onCancel={() => setEditing(null)} onSave={saveEdit} />
                ) : (
                  <p className={cn("text-sm break-words whitespace-pre-wrap", m.deleted ? "text-[var(--hub-text-3)] italic" : "text-[var(--hub-text)]")}>
                    {m.deleted ? "Message deleted" : <Mentions text={m.body} />}
                    {m.editedAt && !m.deleted && <span className="ml-1 text-[0.68rem] text-[var(--hub-text-3)]">(edited)</span>}
                  </p>
                )}
                {m.replies > 0 && <button type="button" onClick={() => setThread(m)} className="mt-1 text-xs text-[var(--hub-accent)] hover:underline">{m.replies} repl{m.replies === 1 ? "y" : "ies"}</button>}
              </div>
              {!m.deleted && (
                <div className="absolute top-0 right-2 hidden gap-0.5 rounded-lg border border-[var(--hub-border)] bg-[#111827] p-0.5 group-hover:flex group-focus-within:flex">
                  <IconButton label="Reply in thread" className="size-7" onClick={() => setThread(m)}><Reply className="size-3.5" /></IconButton>
                  {m.author?.id === me.id && <IconButton label="Edit" className="size-7" onClick={() => setEditing(m)}><Pencil className="size-3.5" /></IconButton>}
                  {(m.author?.id === me.id || can("chats.manage")) && <IconButton label="Delete" className="size-7" onClick={() => remove(m)}><Trash2 className="size-3.5" /></IconButton>}
                </div>
              )}
            </li>
          ))}
        </ul>
        <div ref={bottom} />
      </div>
      {can("chats.create") && (
        <form className="flex items-end gap-2 border-t border-[var(--hub-border)] p-3" onSubmit={(e) => (e.preventDefault(), send())}>
          <Textarea
            aria-label={`Message ${channel.name}`}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                void send();
              }
            }}
            placeholder={`Message ${channel.kind === "channel" ? "#" : ""}${channel.name} · @username to mention`}
            className="max-h-40 min-h-11 flex-1 resize-none"
            rows={1}
          />
          <Button type="submit" variant="primary" loading={sending} disabled={!body.trim()} aria-label="Send"><Send aria-hidden className="size-4" /></Button>
        </form>
      )}
      {thread && <ThreadModal channel={channel} parent={thread} onClose={() => setThread(null)} />}
    </GlassCard>
  );
}

function Mentions({ text }: { text: string }) {
  return (
    <>
      {text.split(/(@[a-z0-9._-]{3,40})/gi).map((part, i) => (part.startsWith("@") ? <span key={i} className="rounded bg-[#5b7cfa]/20 px-1 text-[#c3d0ff]">{part}</span> : part))}
    </>
  );
}

function EditBox({ initial, onSave, onCancel }: { initial: string; onSave: (text: string) => void; onCancel: () => void }) {
  const [text, setText] = useState(initial);
  return (
    <div className="mt-1 space-y-2">
      <Textarea aria-label="Edit message" value={text} onChange={(e) => setText(e.target.value)} autoFocus className="min-h-16" />
      <div className="flex gap-2">
        <Button size="sm" variant="primary" onClick={() => onSave(text)} disabled={!text.trim()}>Save</Button>
        <Button size="sm" variant="ghost" onClick={onCancel}>Cancel</Button>
      </div>
    </div>
  );
}

function ThreadModal({ channel, parent, onClose }: { channel: Channel; parent: TeamMessage; onClose: () => void }) {
  const [replies, setReplies] = useState<TeamMessage[]>([]);
  const [body, setBody] = useState("");
  const load = useCallback(() => {
    api<TeamMessage[]>(`/admin/team/channels/${channel.id}/messages?thread=${parent.id}`).then(setReplies, () => {});
  }, [channel.id, parent.id]);
  useEffect(load, [load]);
  usePoll(load, 5000);
  async function send() {
    if (!body.trim()) return;
    await api(`/admin/team/channels/${channel.id}/messages`, { body: { body, parentId: parent.id } });
    setBody("");
    load();
  }
  return (
    <Modal open onClose={onClose} title="Thread">
      <div className="space-y-4">
        <div className="rounded-xl border border-[var(--hub-border)] bg-white/[0.03] p-3 text-sm">
          <p className="font-semibold text-white">{parent.author?.name}</p>
          <p className="mt-1 whitespace-pre-wrap text-[var(--hub-text)]">{parent.body}</p>
        </div>
        <ul className="space-y-3">
          {replies.map((r) => (
            <li key={r.id} className="flex gap-3 text-sm">
              {r.author && <UserAvatar person={r.author} size={28} />}
              <div><p className="font-medium text-white">{r.author?.name} <span className="text-xs font-normal text-[var(--hub-text-3)]">{relative(r.createdAt)}</span></p><p className="whitespace-pre-wrap text-[var(--hub-text)]">{r.deleted ? "Message deleted" : r.body}</p></div>
            </li>
          ))}
        </ul>
        <div className="flex gap-2">
          <Input aria-label="Reply" value={body} onChange={(e) => setBody(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Reply…" />
          <Button variant="primary" onClick={send} disabled={!body.trim()}>Reply</Button>
        </div>
      </div>
    </Modal>
  );
}

function NewConversation({ open, onClose, people, onDirect, onGroup }: { open: boolean; onClose: () => void; people: Person[]; onDirect: (p: Person) => void; onGroup: (id: number) => void }) {
  const [mode, setMode] = useState<"direct" | "group">("direct");
  const [name, setName] = useState("");
  const [picked, setPicked] = useState<number[]>([]);
  const [filter, setFilter] = useState("");
  const shown = people.filter((p) => p.name.toLowerCase().includes(filter.toLowerCase()));
  async function createGroup() {
    const channel = await api<Channel>("/admin/team/groups", { body: { name, memberIds: picked } });
    setName("");
    setPicked([]);
    onGroup(channel.id);
  }
  return (
    <Modal open={open} onClose={onClose} title="New conversation" footer={mode === "group" && <Button variant="primary" onClick={createGroup} disabled={!name.trim() || picked.length === 0}>Create group</Button>}>
      <div className="mb-4 flex gap-2">
        <Button size="sm" variant={mode === "direct" ? "primary" : "secondary"} onClick={() => setMode("direct")}>Direct message</Button>
        <Button size="sm" variant={mode === "group" ? "primary" : "secondary"} onClick={() => setMode("group")}>Private group</Button>
      </div>
      {mode === "group" && <Field label="Group name" className="mb-4">{(id) => <Input id={id} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Naadam 2027 planning" />}</Field>}
      <Input aria-label="Find a colleague" value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Find a colleague…" className="mb-3" />
      <ul className="hub-scroll max-h-72 space-y-1 overflow-y-auto">
        {shown.map((p) => (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => (mode === "direct" ? onDirect(p) : setPicked((list) => (list.includes(p.id) ? list.filter((i) => i !== p.id) : [...list, p.id])))}
              aria-pressed={mode === "group" ? picked.includes(p.id) : undefined}
              className={cn("flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-sm hover:bg-white/[0.05]", picked.includes(p.id) && mode === "group" && "bg-[#5b7cfa]/15")}
            >
              <UserAvatar person={p} size={30} showPresence />
              <span className="min-w-0 flex-1"><span className="block truncate text-white">{p.name}</span><span className="block truncate text-xs text-[var(--hub-text-3)]">{[p.jobTitle, p.department].filter(Boolean).join(" · ") || p.roleLabel}</span></span>
              {mode === "group" && picked.includes(p.id) && <X aria-hidden className="size-4 text-[var(--hub-accent)]" />}
            </button>
          </li>
        ))}
      </ul>
    </Modal>
  );
}

function SearchMessages({ open, onClose, channels, onPick }: { open: boolean; onClose: () => void; channels: Channel[]; onPick: (id: number) => void }) {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<TeamMessage[] | null>(null);
  useEffect(() => {
    if (q.trim().length < 2) return;
    const t = window.setTimeout(() => api<TeamMessage[]>(`/admin/team/search?q=${encodeURIComponent(q.trim())}`).then(setResults, () => setResults([])), 250);
    return () => window.clearTimeout(t);
  }, [q]);
  return (
    <Modal open={open} onClose={onClose} title="Search messages">
      <Input aria-label="Search messages" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search conversations you can see…" autoFocus />
      <ul className="mt-4 space-y-2">
        {q.trim().length >= 2 && results?.length === 0 && <li className="text-sm text-[var(--hub-text-3)]">No messages found.</li>}
        {q.trim().length >= 2 &&
          results?.map((m) => (
            <li key={m.id}>
              <button type="button" onClick={() => onPick(m.channelId)} className="w-full rounded-xl border border-[var(--hub-border)] p-3 text-left text-sm hover:bg-white/[0.04]">
                <p className="text-xs text-[var(--hub-text-3)]">{channels.find((c) => c.id === m.channelId)?.name ?? "Conversation"} · {m.author?.name} · {relative(m.createdAt)}</p>
                <p className="mt-1 line-clamp-2 text-[var(--hub-text)]">{m.body}</p>
              </button>
            </li>
          ))}
      </ul>
    </Modal>
  );
}
