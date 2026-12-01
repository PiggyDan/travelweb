"use client";

/**
 * STEPPEUM Business Hub component kit. Every hub page builds from these, so spacing, radius,
 * glass, typography and states stay consistent. Styling tokens live in src/app/admin/hub.css.
 */

import { AlertTriangle, ArrowDownRight, ArrowUpRight, Check, Info, Loader2, X } from "lucide-react";
import Link from "next/link";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/utils";
import type { Person, Priority } from "@/types/hub";

// --- Formatting ----------------------------------------------------------------------------------

export function money(value: number | null | undefined, currency = "USD"): string {
  if (value === null || value === undefined) return "—";
  return new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: value % 1 ? 2 : 0 }).format(value);
}

export function compact(value: number): string {
  return new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(value);
}

export function shortDate(iso: string | null | undefined, withTime = false): string {
  if (!iso) return "—";
  const date = new Date(iso);
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: date.getFullYear() === new Date().getFullYear() ? undefined : "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  });
}

export function relative(iso: string | null | undefined): string {
  if (!iso) return "never";
  const seconds = Math.round((new Date(iso).getTime() - Date.now()) / 1000);
  const abs = Math.abs(seconds);
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  if (abs < 60) return rtf.format(Math.round(seconds), "second");
  if (abs < 3600) return rtf.format(Math.round(seconds / 60), "minute");
  if (abs < 86400) return rtf.format(Math.round(seconds / 3600), "hour");
  if (abs < 86400 * 30) return rtf.format(Math.round(seconds / 86400), "day");
  return shortDate(iso);
}

export function label(value: string): string {
  return value.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());
}

// --- Surfaces & layout ---------------------------------------------------------------------------

export function GlassCard({
  children,
  className,
  strong = false,
  interactive = false,
  as: As = "div",
}: {
  children: ReactNode;
  className?: string;
  strong?: boolean;
  interactive?: boolean;
  as?: "div" | "section" | "article" | "li";
}) {
  return <As className={cn("glass", strong && "glass-strong", interactive && "glass-interactive", className)}>{children}</As>;
}

export function PageHeader({
  title,
  description,
  eyebrow,
  actions,
}: {
  title: string;
  description?: ReactNode;
  eyebrow?: string;
  actions?: ReactNode;
}) {
  return (
    <header className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        {eyebrow && <p className="mb-2 text-[0.7rem] font-semibold tracking-[0.18em] text-[var(--hub-accent)] uppercase">{eyebrow}</p>}
        <h1 className="hub-title text-3xl text-white sm:text-4xl">{title}</h1>
        {description && <p className="mt-2 max-w-2xl text-sm text-[var(--hub-text-2)]">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}

export function Section({ title, action, children, className }: { title: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <GlassCard as="section" className={cn("p-5", className)}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold tracking-wide text-white">{title}</h2>
        {action}
      </div>
      {children}
    </GlassCard>
  );
}

// --- Buttons -------------------------------------------------------------------------------------

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-[background-color,border-color,color,transform] duration-200 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]";
const buttonVariants: Record<ButtonVariant, string> = {
  primary:
    "bg-[linear-gradient(135deg,#6d8bff,#5b6cf0)] text-white shadow-[0_8px_24px_-10px_rgba(91,124,250,0.8),inset_0_1px_0_rgba(255,255,255,0.2)] hover:brightness-110",
  secondary: "border border-[var(--hub-border-strong)] bg-white/[0.04] text-[var(--hub-text)] hover:bg-white/[0.08]",
  ghost: "text-[var(--hub-text-2)] hover:bg-white/[0.06] hover:text-white",
  danger: "border border-red-400/30 bg-red-500/10 text-red-200 hover:bg-red-500/20",
};
const buttonSizes = { sm: "min-h-8 px-3 text-xs", md: "min-h-10 px-4 text-sm", lg: "min-h-12 px-5 text-sm" };

export function Button({
  variant = "secondary",
  size = "md",
  loading = false,
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; size?: keyof typeof buttonSizes; loading?: boolean }) {
  return (
    <button type="button" {...props} disabled={props.disabled || loading} className={cn(buttonBase, buttonVariants[variant], buttonSizes[size], className)}>
      {loading && <Loader2 aria-hidden className="size-4 animate-spin" />}
      {children}
    </button>
  );
}

export function ButtonLink({ href, variant = "secondary", size = "md", className, children }: { href: string; variant?: ButtonVariant; size?: keyof typeof buttonSizes; className?: string; children: ReactNode }) {
  return (
    <Link href={href} className={cn(buttonBase, buttonVariants[variant], buttonSizes[size], className)}>
      {children}
    </Link>
  );
}

export function IconButton({ label: text, className, children, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={text}
      title={text}
      {...props}
      className={cn("inline-flex size-10 items-center justify-center rounded-xl text-[var(--hub-text-2)] transition-colors hover:bg-white/[0.07] hover:text-white", className)}
    >
      {children}
    </button>
  );
}

// --- Forms ---------------------------------------------------------------------------------------

export function Field({ label: text, hint, error, children, className }: { label: string; hint?: string; error?: string; children: (id: string) => ReactNode; className?: string }) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="hub-label">
        {text}
      </label>
      {children(id)}
      {error ? <p className="mt-1 text-xs text-red-300">{error}</p> : hint ? <p className="mt-1 text-xs text-[var(--hub-text-3)]">{hint}</p> : null}
    </div>
  );
}

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn("hub-input", className)} />;
}

export function Textarea({ className, rows = 4, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  // Height comes from `rows` (not a min-height class) so compact composers can pass rows={1}.
  return <textarea rows={rows} {...props} className={cn("hub-input resize-y", className)} />;
}

export function Select({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select {...props} className={cn("hub-input", className)}>
      {children}
    </select>
  );
}

export function PersonSelect({ people, value, onChange, id, allowNone = true, noneLabel = "Unassigned", disabled }: {
  people: Person[];
  value: number | null;
  onChange: (id: number | null) => void;
  id?: string;
  allowNone?: boolean;
  noneLabel?: string;
  disabled?: boolean;
}) {
  return (
    <Select id={id} value={value ?? ""} disabled={disabled} onChange={(e) => onChange(e.target.value ? Number(e.target.value) : null)}>
      {allowNone && <option value="">{noneLabel}</option>}
      {people.map((p) => (
        <option key={p.id} value={p.id}>
          {p.name}
          {p.department ? ` · ${p.department}` : ""}
        </option>
      ))}
    </Select>
  );
}

// --- Badges & avatars ----------------------------------------------------------------------------

type Tone = "neutral" | "accent" | "good" | "warn" | "serious" | "critical" | "violet" | "cyan";
const tones: Record<Tone, string> = {
  neutral: "bg-white/[0.06] text-[var(--hub-text-2)] ring-white/10",
  accent: "bg-[#5b7cfa]/15 text-[#b8c7ff] ring-[#7c9cff]/25",
  good: "bg-emerald-400/12 text-emerald-200 ring-emerald-300/25",
  warn: "bg-amber-400/12 text-amber-200 ring-amber-300/25",
  serious: "bg-orange-400/12 text-orange-200 ring-orange-300/25",
  critical: "bg-red-400/12 text-red-200 ring-red-300/25",
  violet: "bg-violet-400/12 text-violet-200 ring-violet-300/25",
  cyan: "bg-cyan-400/12 text-cyan-200 ring-cyan-300/25",
};

export function Badge({ tone = "neutral", children, className, dot = false }: { tone?: Tone; children: ReactNode; className?: string; dot?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.7rem] font-semibold whitespace-nowrap ring-1 ring-inset", tones[tone], className)}>
      {dot && <span aria-hidden className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

const STATUS_TONES: Record<string, Tone> = {
  new: "accent", requested: "accent", todo: "neutral", open: "cyan", contacted: "cyan", in_progress: "cyan", qualified: "violet",
  proposal: "violet", review: "violet", negotiation: "warn", waiting_customer: "neutral", waiting_staff: "warn", quoted: "violet",
  won: "good", confirmed: "good", booked: "good", completed: "good", resolved: "good", approved: "good", active: "good",
  lost: "critical", declined: "critical", cancelled: "neutral", closed: "neutral", suspended: "warn", deactivated: "neutral",
  reviewing: "cyan", pending: "accent", accepted: "good", revoked: "neutral", expired: "neutral",
  pending_payment: "accent", paid: "good", in_production: "cyan", shipped: "violet", delivered: "good", draft: "neutral", archived: "neutral",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <Badge tone={STATUS_TONES[status] ?? "neutral"} dot>
      {label(status)}
    </Badge>
  );
}

const PRIORITY_TONES: Record<Priority, Tone> = { low: "neutral", normal: "accent", high: "serious", urgent: "critical" };

export function PriorityBadge({ priority }: { priority: Priority }) {
  return <Badge tone={PRIORITY_TONES[priority]}>{label(priority)}</Badge>;
}

const AVATAR_GRADIENTS = [
  "from-[#5b7cfa] to-[#9887ef]",
  "from-[#00a888] to-[#338ced]",
  "from-[#9887ef] to-[#e24d8b]",
  "from-[#338ced] to-[#4fd1e0]",
  "from-[#d28e05] to-[#e76624]",
];

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function UserAvatar({ person, size = 32, showPresence = false }: { person: Pick<Person, "id" | "name" | "avatarUrl"> & { lastActiveAt?: string | null }; size?: number; showPresence?: boolean }) {
  // "Now" is fixed when the avatar mounts; presence is refreshed whenever the data is re-fetched.
  const [mountedAt] = useState(() => Date.now());
  const online = showPresence && person.lastActiveAt && mountedAt - new Date(person.lastActiveAt).getTime() < 5 * 60_000;
  return (
    <span className="relative inline-flex shrink-0" style={{ width: size, height: size }}>
      {person.avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element -- private, session-protected image from our API
        <img src={person.avatarUrl} alt="" className="size-full rounded-full object-cover ring-1 ring-white/15" />
      ) : (
        <span
          aria-hidden
          className={cn("inline-flex size-full items-center justify-center rounded-full bg-gradient-to-br font-semibold text-white ring-1 ring-white/15", AVATAR_GRADIENTS[person.id % AVATAR_GRADIENTS.length])}
          style={{ fontSize: Math.max(10, size * 0.38) }}
        >
          {initials(person.name)}
        </span>
      )}
      {showPresence && (
        <span
          title={online ? "Online" : "Away"}
          className={cn("absolute right-0 bottom-0 size-2.5 rounded-full ring-2 ring-[#0d1220]", online ? "bg-emerald-400" : "bg-slate-500")}
        />
      )}
      <span className="sr-only">{person.name}</span>
    </span>
  );
}

// --- States --------------------------------------------------------------------------------------

export function EmptyState({ icon: Icon, title, description, action }: { icon: React.ComponentType<{ className?: string }>; title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
      <span className="mb-4 inline-flex size-14 items-center justify-center rounded-2xl border border-[var(--hub-border-strong)] bg-[radial-gradient(circle_at_30%_20%,rgba(124,156,255,0.25),transparent_70%)]">
        <Icon className="size-6 text-[var(--hub-accent)]" />
      </span>
      <p className="font-medium text-white">{title}</p>
      {description && <p className="mt-1 max-w-sm text-sm text-[var(--hub-text-2)]">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn("hub-skeleton", className)} />;
}

export function LoadingRows({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-3 p-4" role="status" aria-label="Loading">
      {Array.from({ length: rows }, (_, i) => (
        <Skeleton key={i} className="h-10" />
      ))}
    </div>
  );
}

export function ErrorNote({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="flex items-start gap-3 rounded-xl border border-red-400/25 bg-red-500/10 p-4 text-sm text-red-100">
      <AlertTriangle aria-hidden className="mt-0.5 size-4 shrink-0" />
      <p className="flex-1">{message}</p>
      {onRetry && (
        <Button size="sm" variant="ghost" onClick={onRetry}>
          Retry
        </Button>
      )}
    </div>
  );
}

// --- Dashboard stat card -------------------------------------------------------------------------

export function DashboardStatCard({ label: text, value, previous, icon: Icon, hint, format = (v) => compact(v), accent = "var(--hub-accent)", href }: {
  label: string;
  value: number;
  previous?: number | null;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  hint?: string;
  format?: (value: number) => string;
  accent?: string;
  href?: string;
}) {
  const delta = previous !== undefined && previous !== null && previous > 0 ? (value - previous) / previous : null;
  const body = (
    <GlassCard interactive={Boolean(href)} className="relative h-full overflow-hidden p-5">
      <div aria-hidden className="pointer-events-none absolute -top-12 -right-10 size-36 rounded-full opacity-25 blur-2xl" style={{ background: accent }} />
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-[var(--hub-text-2)]">{text}</p>
        <span className="inline-flex size-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
          <Icon className="size-4" style={{ color: accent }} />
        </span>
      </div>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-white tabular-nums">{format(value)}</p>
      <div className="mt-1 flex items-center gap-2 text-xs text-[var(--hub-text-3)]">
        {delta !== null && (
          <span className={cn("inline-flex items-center gap-0.5 font-semibold", delta >= 0 ? "text-emerald-300" : "text-red-300")}>
            {delta >= 0 ? <ArrowUpRight aria-hidden className="size-3.5" /> : <ArrowDownRight aria-hidden className="size-3.5" />}
            {Math.abs(Math.round(delta * 100))}%
            <span className="sr-only">{delta >= 0 ? "up" : "down"} vs previous period</span>
          </span>
        )}
        <span>{hint ?? (delta !== null ? "vs previous period" : " ")}</span>
      </div>
    </GlassCard>
  );
  return href ? (
    <Link href={href} className="block rounded-[var(--hub-radius)]">
      {body}
    </Link>
  ) : (
    body
  );
}

// --- Tabs / segmented ----------------------------------------------------------------------------

export function Segmented<T extends string>({ value, onChange, options, label: text }: { value: T; onChange: (value: T) => void; options: { value: T; label: string; count?: number }[]; label: string }) {
  return (
    <div role="tablist" aria-label={text} className="inline-flex flex-wrap gap-1 rounded-xl border border-[var(--hub-border)] bg-black/20 p-1">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="tab"
          aria-selected={value === option.value}
          onClick={() => onChange(option.value)}
          className={cn(
            "inline-flex min-h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors",
            value === option.value ? "bg-white/[0.1] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]" : "text-[var(--hub-text-2)] hover:text-white",
          )}
        >
          {option.label}
          {option.count !== undefined && option.count > 0 && <span className="rounded-full bg-white/10 px-1.5 text-[0.65rem]">{option.count}</span>}
        </button>
      ))}
    </div>
  );
}

export function FilterBar({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mb-4 flex flex-wrap items-center gap-2", className)}>{children}</div>;
}

// --- Data table ----------------------------------------------------------------------------------

export interface Column<T> {
  key: string;
  header: string;
  cell: (row: T) => ReactNode;
  className?: string;
  /** Hide on small screens. */
  hideOnMobile?: boolean;
}

export function DataTable<T>({ rows, columns, rowKey, onRowClick, empty, caption }: {
  rows: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string | number;
  onRowClick?: (row: T) => void;
  empty?: ReactNode;
  caption: string;
}) {
  if (rows.length === 0) return <>{empty}</>;
  return (
    <div className="hub-scroll overflow-x-auto">
      <table className="w-full min-w-[36rem] border-separate border-spacing-0 text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {columns.map((c) => (
              <th
                key={c.key}
                scope="col"
                className={cn("border-b border-[var(--hub-border)] px-4 py-3 text-[0.68rem] font-semibold tracking-[0.08em] text-[var(--hub-text-3)] uppercase", c.hideOnMobile && "hidden md:table-cell", c.className)}
              >
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={rowKey(row)}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              onKeyDown={onRowClick ? (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onRowClick(row)) : undefined}
              tabIndex={onRowClick ? 0 : undefined}
              className={cn("group transition-colors", onRowClick && "cursor-pointer hover:bg-white/[0.035] focus-visible:bg-white/[0.05]")}
            >
              {columns.map((c) => (
                <td key={c.key} className={cn("border-b border-[var(--hub-border)] px-4 py-3 text-[var(--hub-text)] group-last:border-b-0", c.hideOnMobile && "hidden md:table-cell", c.className)}>
                  {c.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// --- Modal & drawer ------------------------------------------------------------------------------

function useDialogBehaviour(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const node = ref.current;
    node?.querySelector<HTMLElement>("[autofocus], input, select, textarea, button")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab" && node) {
        const items = Array.from(node.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input, select, textarea, [tabindex='0']"));
        if (items.length === 0) return;
        const first = items[0]!;
        const last = items[items.length - 1]!;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previous?.focus();
    };
  }, [open, onClose]);
  return ref;
}

export function Modal({ open, onClose, title, children, footer, size = "md" }: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode; size?: "sm" | "md" | "lg" }) {
  const ref = useDialogBehaviour(open, onClose);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <div aria-hidden className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn("glass glass-strong relative flex max-h-[92svh] w-full flex-col rounded-b-none sm:rounded-[var(--hub-radius)]", { sm: "sm:max-w-md", md: "sm:max-w-xl", lg: "sm:max-w-3xl" }[size])}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[var(--hub-border)] px-5 py-4">
          <h2 className="text-base font-semibold text-white">{title}</h2>
          <IconButton label="Close" onClick={onClose} className="size-8">
            <X className="size-4" />
          </IconButton>
        </div>
        <div className="hub-scroll flex-1 overflow-y-auto px-5 py-5">{children}</div>
        {footer && <div className="flex flex-wrap justify-end gap-2 border-t border-[var(--hub-border)] px-5 py-4">{footer}</div>}
      </div>
    </div>
  );
}

export function Drawer({ open, onClose, title, children, footer, subtitle }: { open: boolean; onClose: () => void; title: string; subtitle?: ReactNode; children: ReactNode; footer?: ReactNode }) {
  const ref = useDialogBehaviour(open, onClose);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80]">
      <div aria-hidden className="absolute inset-0 bg-black/55 backdrop-blur-[2px]" onClick={onClose} />
      <div ref={ref} role="dialog" aria-modal="true" aria-label={title} className="glass glass-strong absolute inset-y-0 right-0 flex w-full max-w-xl flex-col rounded-none border-y-0 border-r-0 sm:rounded-l-[var(--hub-radius)]">
        <div className="flex items-start justify-between gap-3 border-b border-[var(--hub-border)] px-5 py-4">
          <div className="min-w-0">
            <h2 className="truncate text-lg font-semibold text-white">{title}</h2>
            {subtitle && <div className="mt-1 text-sm text-[var(--hub-text-2)]">{subtitle}</div>}
          </div>
          <IconButton label="Close" onClick={onClose} className="size-8 shrink-0">
            <X className="size-4" />
          </IconButton>
        </div>
        <div className="hub-scroll flex-1 overflow-y-auto px-5 py-5">{children}</div>
        {footer && <div className="flex flex-wrap justify-end gap-2 border-t border-[var(--hub-border)] px-5 py-4">{footer}</div>}
      </div>
    </div>
  );
}

// --- Toasts --------------------------------------------------------------------------------------

interface ToastItem {
  id: number;
  tone: "good" | "critical" | "info";
  message: string;
}

const ToastContext = createContext<(message: string, tone?: ToastItem["tone"]) => void>(() => {});

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const push = useCallback((message: string, tone: ToastItem["tone"] = "good") => {
    const id = Date.now() + Math.random();
    setItems((current) => [...current.slice(-3), { id, tone, message }]);
    window.setTimeout(() => setItems((current) => current.filter((item) => item.id !== id)), 4200);
  }, []);
  return (
    <ToastContext.Provider value={push}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed right-4 bottom-4 z-[90] flex w-[min(22rem,calc(100vw-2rem))] flex-col gap-2">
        {items.map((item) => (
          <div key={item.id} className="glass glass-strong pointer-events-auto flex items-start gap-3 px-4 py-3 text-sm text-white">
            {item.tone === "good" ? <Check aria-hidden className="mt-0.5 size-4 text-emerald-300" /> : item.tone === "critical" ? <AlertTriangle aria-hidden className="mt-0.5 size-4 text-red-300" /> : <Info aria-hidden className="mt-0.5 size-4 text-[var(--hub-accent)]" />}
            <p className="flex-1">{item.message}</p>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}

// --- Activity timeline ---------------------------------------------------------------------------

export function ActivityTimeline({ items }: { items: { id: string | number; title: ReactNode; detail?: ReactNode; at: string; actor?: Person | null; tone?: string }[] }) {
  if (items.length === 0) return <p className="text-sm text-[var(--hub-text-3)]">Nothing here yet.</p>;
  return (
    <ol className="relative space-y-4 pl-6 before:absolute before:top-1 before:bottom-1 before:left-[0.4rem] before:w-px before:bg-[var(--hub-border-strong)]">
      {items.map((item) => (
        <li key={item.id} className="relative">
          <span aria-hidden className="absolute top-1.5 -left-[1.15rem] size-2 rounded-full bg-[var(--hub-accent)] ring-4 ring-[#0d1220]" />
          <div className="flex flex-wrap items-baseline gap-x-2 text-sm">
            <span className="font-medium text-white">{item.title}</span>
            <time dateTime={item.at} className="text-xs text-[var(--hub-text-3)]">
              {relative(item.at)}
            </time>
          </div>
          {item.detail && <div className="mt-0.5 text-sm whitespace-pre-line text-[var(--hub-text-2)]">{item.detail}</div>}
          {item.actor && <p className="mt-0.5 text-xs text-[var(--hub-text-3)]">by {item.actor.name}</p>}
        </li>
      ))}
    </ol>
  );
}
