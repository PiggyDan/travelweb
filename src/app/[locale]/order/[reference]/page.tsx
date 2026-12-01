import { CheckCircle2, Clock, Landmark, Package, Truck, XCircle } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoreBar } from "@/components/shop/store-bar";
import { Container } from "@/components/ui/container";
import { getTx } from "@/i18n/server";
import { resolveLocale } from "@/lib/locale-params";
import { usd, type ShopOrderStatus } from "@/lib/shop";
import { getOrder } from "@/lib/shop-server";
import { firstParam } from "@/lib/utils";

export const metadata: Metadata = { robots: { index: false } };

/** The customer's order page. Needs the private key from the order link; shows bank details until paid. */
export default async function OrderPage({ params, searchParams }: PageProps<"/[locale]/order/[reference]">) {
  const tx = await getTx();
  await resolveLocale(params);
  const { reference } = await params;
  const key = firstParam((await searchParams).key);
  const order = key ? await getOrder(reference, key) : null;
  if (!order) notFound();

  const steps: { status: ShopOrderStatus; label: string; Icon: typeof Clock }[] = [
    { status: "pending_payment", label: tx("Awaiting payment"), Icon: Clock },
    { status: "paid", label: tx("Paid"), Icon: CheckCircle2 },
    { status: "in_production", label: tx("Being made"), Icon: Package },
    { status: "shipped", label: tx("Shipped"), Icon: Truck },
    { status: "delivered", label: tx("Delivered"), Icon: CheckCircle2 },
  ];
  const reached = steps.findIndex((s) => s.status === order.status);
  const bank = order.bank;

  return (
    <>
      <div className="h-[4.5rem] bg-sky-950 sm:h-20" />
      <StoreBar />
      <Container width="narrow" className="py-12 sm:py-16">
        <p className="text-xs font-semibold tracking-[0.18em] text-copper-600 uppercase">{tx("Order")}</p>
        <h1 className="mt-2 font-mono text-4xl tracking-wide text-sky-950">{order.reference}</h1>
        <p className="mt-2 text-charcoal-600">{tx("Thank you, {name}.").replace("{name}", order.fullName)}</p>

        {order.status === "cancelled" ? (
          <p className="mt-8 flex items-center gap-2 rounded-2xl bg-red-50 px-5 py-4 text-red-800">
            <XCircle aria-hidden className="size-5" /> {tx("This order was cancelled.")}
          </p>
        ) : (
          <ol className="mt-8 grid grid-cols-5 gap-2 text-center text-xs">
            {steps.map(({ status, label, Icon }, i) => (
              <li key={status} className={i <= reached ? "text-sky-950" : "text-charcoal-400"}>
                <Icon aria-hidden className="mx-auto size-5" />
                <span className="mt-1 block">{label}</span>
              </li>
            ))}
          </ol>
        )}

        {order.status === "pending_payment" && (
          <section className="mt-10 rounded-[1.5rem] bg-sky-950 p-6 text-felt-50 sm:p-8">
            <h2 className="flex items-center gap-2 font-display text-2xl">
              <Landmark aria-hidden className="size-5 text-copper-300" /> {tx("How to pay")}
            </h2>
            <p className="mt-3 text-sky-100">
              {tx("Transfer the total to the account below and write your order reference in the transfer description. We'll email you as soon as the payment arrives.")}
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-white/10 p-4">
                <p className="text-xs text-sky-200">{tx("Amount to transfer")}</p>
                <p className="mt-1 font-display text-3xl">{usd(order.totalUsd)}</p>
              </div>
              <div className="rounded-xl bg-white/10 p-4">
                <p className="text-xs text-sky-200">{tx("Transfer description")}</p>
                <p className="mt-1 font-mono text-2xl tracking-wide select-all">{order.reference}</p>
              </div>
            </div>
            {bank ? (
              <dl className="mt-6 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[10rem_1fr]">
                <dt className="text-sky-200">{tx("Bank")}</dt>
                <dd>{bank.bankName ?? "—"}</dd>
                <dt className="text-sky-200">{tx("Account holder")}</dt>
                <dd>{bank.accountHolder ?? "—"}</dd>
                <dt className="text-sky-200">IBAN</dt>
                <dd className="font-mono select-all">{bank.iban ?? bank.accountNumber ?? "—"}</dd>
                <dt className="text-sky-200">SWIFT / BIC</dt>
                <dd className="font-mono select-all">{bank.swift ?? "—"}</dd>
                <dt className="text-sky-200">{tx("Currency")}</dt>
                <dd>{bank.currency}</dd>
              </dl>
            ) : (
              <p className="mt-6 text-sm text-copper-300">{tx("Bank details will be emailed to you shortly.")}</p>
            )}
            <p className="mt-6 text-xs leading-relaxed text-sky-200">
              {tx("Banks may deduct fees on international transfers. If less than the total arrives, we'll contact you before preparing your order.")}
            </p>
          </section>
        )}

        {order.tracking && (
          <p className="mt-8 flex items-center gap-2 text-sky-950">
            <Truck aria-hidden className="size-5 text-copper-600" /> {tx("Tracking number")}: <span className="font-mono">{order.tracking}</span>
          </p>
        )}

        <section className="mt-10">
          <h2 className="font-display text-2xl text-sky-950">{tx("Your order")}</h2>
          <ul className="mt-4 divide-y divide-sand-300/70 border-y border-sand-300/70 text-sm">
            {order.items.map((item, i) => (
              <li key={i} className="flex justify-between gap-4 py-3">
                <span className="text-sky-950">
                  {item.title} <span className="text-charcoal-500">· {item.variantLabel} × {item.quantity}</span>
                </span>
                <span className="tabular-nums">{usd(Number(item.unitPriceUsd) * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-1 text-sm">
            <div className="flex justify-between">
              <dt className="text-charcoal-600">{tx("Subtotal")}</dt>
              <dd className="tabular-nums">{usd(order.subtotalUsd)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-charcoal-600">{tx("Shipping")}</dt>
              <dd className="tabular-nums">{usd(order.shippingUsd)}</dd>
            </div>
            <div className="flex justify-between border-t border-sand-300/70 pt-2 text-base font-semibold text-sky-950">
              <dt>{tx("Total")}</dt>
              <dd className="tabular-nums">{usd(order.totalUsd)}</dd>
            </div>
          </dl>
          <p className="mt-6 text-sm text-charcoal-500">{tx("Keep this page's link: it's the private link to your order.")}</p>
        </section>
      </Container>
    </>
  );
}
