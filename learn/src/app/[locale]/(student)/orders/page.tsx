import Link from "next/link";
import { OrderStatusChip } from "@/components/order-status";
import { backendGet, type OrderSummary } from "@/lib/backend";
import { getDictionary } from "@/lib/dictionary";
import { href } from "@/lib/i18n";
import { formatAmount } from "@/lib/money";
import { resolveLocale } from "@/lib/params";

export default async function OrdersPage({ params }: PageProps<"/[locale]/orders">) {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  const orders = (await backendGet<OrderSummary[]>("/api/learn/orders")).data ?? [];
  const fmt = new Intl.DateTimeFormat(locale === "mn" ? "mn-MN" : "en-GB", { day: "numeric", month: "short", year: "numeric" });

  return (
    <>
      <h1 className="display mb-8 text-4xl text-ink">{d.orders.title}</h1>
      {orders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line-2 px-6 py-12 text-center">
          <p className="text-ink-2">{d.orders.empty}</p>
          <Link href={href(locale, "/explore")} className="btn btn-secondary mt-5">
            {d.student.browse}
          </Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {orders.map((o) => (
            <li key={o.reference}>
              <Link href={href(locale, `/orders/${o.reference}`)} className="grid gap-2 rounded-2xl border border-line bg-card p-5 hover:border-line-2 sm:grid-cols-[1fr_auto] sm:items-center">
                <span>
                  <span className="block font-mono text-sm font-semibold tracking-wide text-ink">{o.reference}</span>
                  <span className="mt-1 block text-ink">{o.courseTitle}</span>
                  <span className="mt-1 block text-xs text-ink-3">
                    {d.orders.placed} {fmt.format(new Date(o.createdAt))} · {formatAmount(o.amount, o.currency)}
                  </span>
                </span>
                <OrderStatusChip status={o.status} label={d.orders.statuses[o.status]} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
