import type { OrderStatus } from "@/lib/backend";
import { cn } from "@/lib/utils";

const TONE: Record<OrderStatus, string> = {
  pending_payment: "bg-ochre-soft text-ochre",
  payment_submitted: "bg-accent-soft text-accent",
  under_verification: "bg-accent-soft text-accent",
  paid: "bg-good-soft text-good",
  rejected: "bg-bad-soft text-bad",
  cancelled: "bg-paper-2 text-ink-3",
};

export function OrderStatusChip({ status, label, className }: { status: OrderStatus; label: string; className?: string }) {
  return <span className={cn("chip w-fit", TONE[status], className)}>{label}</span>;
}
