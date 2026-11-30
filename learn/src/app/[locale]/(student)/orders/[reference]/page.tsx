import { ArrowLeft, CheckCircle2, Info, Landmark, XCircle } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CancelOrderButton, CardReturn, CopyValue, PaymentForm } from "@/components/order-ui";
import { OrderStatusChip } from "@/components/order-status";
import { backendGet, type OrderDetail } from "@/lib/backend";
import { getDictionary } from "@/lib/dictionary";
import { href } from "@/lib/i18n";
import { formatAmount, groupIban } from "@/lib/money";
import { resolveLocale } from "@/lib/params";

export default async function OrderPage({ params, searchParams }: PageProps<"/[locale]/orders/[reference]">) {
  const locale = await resolveLocale(params);
  const { reference } = await params;
  // Back from the Polar card payment page.
  const fromCard = (await searchParams).card === "1";
  const d = getDictionary(locale);
  const { data: order } = await backendGet<OrderDetail>(`/api/learn/orders/${encodeURIComponent(reference)}`);
  if (!order) notFound();

  const fmt = new Intl.DateTimeFormat(locale === "mn" ? "mn-MN" : "en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  const open = ["pending_payment", "payment_submitted", "under_verification"].includes(order.status);
  const cardPending = fromCard && order.status === "pending_payment";
  const bank = order.bank;
  const amount = formatAmount(order.amount, order.currency);
  const missingDetails = bank && (!bank.accountHolder || (bank.currency === "USD" && !bank.swift));

  return (
    <div className="max-w-3xl">
      <Link href={href(locale, "/orders")} className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
        <ArrowLeft className="size-4" aria-hidden /> {d.orders.backToOrders}
      </Link>
      <p className="eyebrow">{d.orders.order}</p>
      <h1 className="display mt-2 font-mono text-4xl tracking-wide text-ink">{order.reference}</h1>
      <p className="mt-2 text-ink-2">
        {order.courseTitle} · {amount}
      </p>

      <section className="mt-6 rounded-2xl border border-line bg-card p-5">
        <OrderStatusChip status={order.status} label={d.orders.statuses[order.status]} />
        <p className="mt-3 text-ink-2">{d.orders.statusHelp[order.status]}</p>
        {order.status === "rejected" && order.rejectionReason && (
          <p className="mt-3 flex gap-2 rounded-xl bg-bad-soft/60 px-4 py-3 text-sm text-bad">
            <XCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
            <span>
              <strong>{d.orders.reason}:</strong> {order.rejectionReason}
            </span>
          </p>
        )}
        <div className="mt-4 flex flex-wrap gap-3">
          {order.status === "paid" && (
            <Link href={href(locale, `/courses/${order.courseSlug}`)} className="btn btn-primary">
              <CheckCircle2 className="size-4" aria-hidden /> {d.orders.openCourse}
            </Link>
          )}
          {(order.status === "rejected" || order.status === "cancelled") && (
            <Link href={href(locale, `/checkout/${order.courseSlug}`)} className="btn btn-secondary">
              {d.orders.newOrder}
            </Link>
          )}
        </div>
      </section>

      {cardPending && <CardReturn reference={order.reference} />}

      {open && bank && !cardPending && (
        <section className="mt-6 rounded-2xl border border-line bg-card p-6">
          <h2 className="flex items-center gap-2 font-semibold text-ink">
            <Landmark className="size-4 text-accent" aria-hidden /> {d.orders.instructions}
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-paper-2/60 p-4">
              <p className="text-xs text-ink-3">{d.orders.amount}</p>
              <p className="mt-1 font-display text-3xl text-ink">{amount}</p>
            </div>
            <div className="rounded-xl border-2 border-accent/40 bg-accent-soft/50 p-4">
              <p className="text-xs text-ink-3">{d.orders.referenceHelp}</p>
              <CopyValue value={order.reference} className="mt-1 text-2xl font-semibold text-accent" />
            </div>
          </div>
          <dl className="mt-6 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-[10rem_1fr]">
            <dt className="text-ink-3">{d.checkout.bank}</dt>
            <dd className="text-ink">{bank.bankName ?? <span className="text-ink-3 italic">{d.checkout.notConfigured}</span>}</dd>
            <dt className="text-ink-3">{d.checkout.currency}</dt>
            <dd className="text-ink">{bank.currency}</dd>
            {bank.iban && (
              <>
                <dt className="text-ink-3">{d.checkout.iban}</dt>
                <dd className="text-ink">
                  <CopyValue value={bank.iban} display={groupIban(bank.iban)} />
                </dd>
              </>
            )}
            {bank.accountNumber && (
              <>
                <dt className="text-ink-3">{d.checkout.accountNumber}</dt>
                <dd className="text-ink">
                  <CopyValue value={bank.accountNumber} />
                </dd>
              </>
            )}
            <dt className="text-ink-3">{d.checkout.holder}</dt>
            <dd className="text-ink">{bank.accountHolder ?? <span className="text-ink-3 italic">{d.checkout.notConfigured}</span>}</dd>
            {bank.currency === "USD" && (
              <>
                <dt className="text-ink-3">{d.checkout.swift}</dt>
                <dd className="text-ink">{bank.swift ? <CopyValue value={bank.swift} /> : <span className="text-ink-3 italic">{d.checkout.notConfigured}</span>}</dd>
              </>
            )}
          </dl>
          <ul className="mt-6 space-y-2 text-sm text-ink-2">
            <li className="flex gap-2">
              <Info className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden /> {d.checkout.referenceNote}
            </li>
            {bank.currency === "USD" && (
              <li className="flex gap-2">
                <Info className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden /> {d.checkout.fxNote}
              </li>
            )}
            <li className="flex gap-2">
              <Info className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden /> {d.checkout.feesNote}
            </li>
            {missingDetails && (
              <li className="flex gap-2 rounded-lg bg-ochre-soft/60 px-3 py-2 text-ochre">
                <Info className="mt-0.5 size-4 shrink-0" aria-hidden /> {d.checkout.holderMissing}
              </li>
            )}
          </ul>
        </section>
      )}

      {order.canSubmit && !cardPending && (
        <section className="mt-6 rounded-2xl border border-line bg-card p-6">
          <h2 className="font-semibold text-ink">{d.orders.submitTitle}</h2>
          <p className="mt-1 mb-5 text-sm text-ink-2">{d.orders.submitLead}</p>
          <PaymentForm reference={order.reference} />
        </section>
      )}

      {order.submissions.length > 0 && (
        <section className="mt-6 rounded-2xl border border-line bg-card p-6">
          <h2 className="font-semibold text-ink">{d.orders.submissions}</h2>
          <ul className="mt-3 divide-y divide-line text-sm">
            {order.submissions.map((s) => (
              <li key={s.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3">
                <span className="font-mono text-ink">{s.transferReference}</span>
                {s.payerName && <span className="text-ink-2">{s.payerName}</span>}
                {s.paidOn && <span className="text-ink-3">{s.paidOn}</span>}
                <span className="ml-auto text-xs text-ink-3">{fmt.format(new Date(s.createdAt))}</span>
                {s.hasReceipt && (
                  <a href={`/api/learn/orders/${order.reference}/submissions/${s.id}/receipt`} target="_blank" rel="noopener" className="w-full text-xs font-semibold text-accent hover:underline">
                    {d.orders.viewReceipt}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-6 rounded-2xl border border-line bg-card p-6">
        <h2 className="font-semibold text-ink">{d.orders.history}</h2>
        <ol className="mt-3 space-y-3 text-sm">
          {order.events.map((e) => (
            <li key={e.id} className="flex flex-wrap gap-x-3">
              <span className="text-xs text-ink-3 tabular-nums">{fmt.format(new Date(e.createdAt))}</span>
              <span className="text-ink">
                {e.toStatus ? d.orders.statuses[e.toStatus as keyof typeof d.orders.statuses] ?? e.toStatus : null}
                {e.toStatus && e.body ? ": " : ""}
                {e.body}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {order.canCancel && (
        <div className="mt-6">
          <CancelOrderButton reference={order.reference} />
        </div>
      )}
    </div>
  );
}
