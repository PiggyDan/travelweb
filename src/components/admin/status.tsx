import { cn } from "@/lib/utils";
import type { TripPlanStatus } from "@/types/chat";

export const STATUS_LABELS: Record<TripPlanStatus, string> = {
  new: "New",
  contacted: "Contacted",
  quoted: "Quoted",
  booked: "Booked",
  closed: "Closed",
};

export const STATUSES = Object.keys(STATUS_LABELS) as TripPlanStatus[];

const STATUS_STYLES: Record<TripPlanStatus, string> = {
  new: "bg-[var(--hub-accent-strong)] text-white",
  contacted: "bg-[#5b7cfa]/15 text-[var(--hub-accent)]",
  quoted: "bg-white/[0.06] text-[var(--hub-text-2)]",
  booked: "bg-steppe-100 text-steppe-700",
  closed: "bg-white/5 text-[var(--hub-text-2)]",
};

export function StatusBadge({ status }: { status: TripPlanStatus }) {
  return (
    <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", STATUS_STYLES[status])}>
      {STATUS_LABELS[status]}
    </span>
  );
}

const dateTime = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

export function formatWhen(iso: string): string {
  return dateTime.format(new Date(iso));
}
