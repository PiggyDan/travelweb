"use client";

import { AlertCircle, CheckCircle2, Copy } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ApiError, api } from "@/lib/api";
import { cn } from "@/lib/utils";
import { useLocale } from "./locale-provider";

const MAX_BYTES = 3 * 1024 * 1024;

export function CopyValue({ value, display, className }: { value: string; display?: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span className="font-mono tracking-wide select-all">{display ?? value}</span>
      <button
        type="button"
        className="inline-flex size-7 items-center justify-center rounded-full text-ink-3 hover:bg-paper-2 hover:text-ink"
        aria-label={`Copy ${value}`}
        onClick={() => {
          void navigator.clipboard?.writeText(value).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          });
        }}
      >
        {copied ? <CheckCircle2 className="size-3.5 text-good" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
      </button>
    </span>
  );
}

/** "I've paid" form. Sends evidence for staff to check; it never unlocks anything by itself. */
export function PaymentForm({ reference }: { reference: string }) {
  const { d } = useLocale();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const file = data.get("receipt");
    if (file instanceof File) {
      if (file.size === 0) data.delete("receipt");
      else if (file.size > MAX_BYTES) {
        setError(d.orders.fileTooBig);
        return;
      }
    }
    for (const key of ["payer_name", "paid_on", "note"]) if (!String(data.get(key) ?? "").trim()) data.delete(key);
    setBusy(true);
    setError(null);
    try {
      await api(`/api/learn/orders/${encodeURIComponent(reference)}/payment`, { method: "POST", body: data });
      form.reset();
      setDone(true);
      router.refresh();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-ink">{d.orders.transferReference} *</span>
        <input className="field" name="transfer_reference" required minLength={2} maxLength={120} autoComplete="off" />
        <span className="mt-1.5 block text-xs text-ink-3">{d.orders.transferReferenceHelp}</span>
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink">{d.orders.payerName}</span>
          <input className="field" name="payer_name" maxLength={120} autoComplete="name" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink">{d.orders.paidOn}</span>
          <input className="field" type="date" name="paid_on" />
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-ink">{d.orders.receipt}</span>
        <input className="field py-2" type="file" name="receipt" accept="image/png,image/jpeg,image/webp,application/pdf" />
        <span className="mt-1.5 block text-xs text-ink-3">{d.orders.receiptHelp}</span>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-ink">{d.orders.note}</span>
        <textarea className="field min-h-20" name="note" maxLength={2000} />
      </label>
      {error && (
        <p role="alert" className="flex gap-2.5 rounded-xl border border-bad/30 bg-bad-soft/60 px-4 py-3 text-sm text-bad">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden /> {error}
        </p>
      )}
      {done && (
        <p role="status" className="flex gap-2.5 rounded-xl border border-good/30 bg-good-soft px-4 py-3 text-sm text-good">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden /> {d.orders.submitted}
        </p>
      )}
      <button type="submit" className="btn btn-primary" disabled={busy}>
        {busy ? d.auth.working : d.orders.submit}
      </button>
    </form>
  );
}

export function CancelOrderButton({ reference }: { reference: string }) {
  const { d } = useLocale();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  return (
    <div>
      <button
        type="button"
        className="text-sm font-semibold text-bad hover:underline"
        onClick={async () => {
          if (!window.confirm(d.orders.cancelConfirm)) return;
          try {
            await api(`/api/learn/orders/${encodeURIComponent(reference)}/cancel`, { method: "POST" });
            router.refresh();
          } catch (err) {
            setError(err instanceof ApiError ? err.message : String(err));
          }
        }}
      >
        {d.orders.cancel}
      </button>
      {error && <p className="mt-2 text-sm text-bad">{error}</p>}
    </div>
  );
}

/** Checkout: pick a currency that has a configured bank account, then place the order. */
export function CheckoutForm({
  courseSlug,
  options,
  orderPath,
}: {
  courseSlug: string;
  options: { currency: string; amount: string; available: boolean; label: string; display: string }[];
  orderPath: string;
}) {
  const { d } = useLocale();
  const router = useRouter();
  const firstAvailable = options.find((o) => o.available)?.currency ?? "";
  const [currency, setCurrency] = useState(firstAvailable);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (!firstAvailable) return <p className="text-sm text-ink-2">{d.checkout.noOptions}</p>;

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setError(null);
        try {
          const order = await api<{ reference: string }>("/api/learn/orders", { method: "POST", json: { courseSlug, currency } });
          router.push(`${orderPath}/${order.reference}`);
        } catch (err) {
          setError(err instanceof ApiError ? err.message : String(err));
          setBusy(false);
        }
      }}
    >
      <fieldset>
        <legend className="text-sm font-semibold text-ink">{d.checkout.choose}</legend>
        <div className="mt-3 space-y-2">
          {options.map((o) => (
            <label
              key={o.currency}
              className={cn(
                "flex items-center gap-3 rounded-xl border px-4 py-3",
                o.available ? "cursor-pointer border-line-2 bg-card has-[:checked]:border-accent has-[:checked]:bg-accent-soft/50" : "cursor-not-allowed border-dashed border-line bg-paper-2/40 text-ink-3",
              )}
            >
              <input type="radio" name="currency" value={o.currency} disabled={!o.available} checked={currency === o.currency} onChange={() => setCurrency(o.currency)} className="accent-[var(--color-accent)]" />
              <span className="flex-1">
                <span className={cn("block text-sm font-medium", o.available ? "text-ink" : "text-ink-3")}>{o.label}</span>
                {!o.available && <span className="block text-xs">{d.checkout.awaiting}</span>}
              </span>
              <span className={cn("font-semibold tabular-nums", o.available ? "text-ink" : "text-ink-3")}>{o.display}</span>
            </label>
          ))}
        </div>
      </fieldset>
      {error && (
        <p role="alert" className="mt-4 flex gap-2.5 rounded-xl border border-bad/30 bg-bad-soft/60 px-4 py-3 text-sm text-bad">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden /> {error}
        </p>
      )}
      <button type="submit" className="btn btn-primary mt-6" disabled={busy || !currency}>
        {busy ? d.auth.working : d.checkout.placeOrder}
      </button>
    </form>
  );
}

/**
 * Pay by card through Polar. The server opens the hosted checkout (the secret token never reaches
 * the browser) and the course unlocks only when Polar confirms the payment to the server.
 * The customer must accept that all sales are final first.
 */
export function CardCheckout({ courseSlug, priceLabel }: { courseSlug: string; priceLabel: string }) {
  const { locale, d } = useLocale();
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        if (!accepted) return;
        setBusy(true);
        setError(null);
        try {
          const res = await api<{ url: string }>("/api/learn/card-checkout", {
            method: "POST",
            json: { courseSlug, locale, acceptFinalSale: true },
          });
          window.location.assign(res.url);
        } catch (err) {
          setError(err instanceof ApiError ? err.message : String(err));
          setBusy(false);
        }
      }}
    >
      <div role="note" className="rounded-xl border border-ochre/40 bg-ochre-soft/50 px-4 py-3 text-sm">
        <p className="flex items-center gap-2 font-semibold text-ink">
          <AlertCircle className="size-4 shrink-0 text-ochre" aria-hidden /> {d.checkout.finalSaleTitle}
        </p>
        <p className="mt-1 text-ink-2">{d.checkout.finalSaleBody}</p>
      </div>
      <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm text-ink">
        <input type="checkbox" required checked={accepted} onChange={(e) => setAccepted(e.target.checked)} className="mt-0.5 size-4 accent-[var(--color-accent)]" />
        <span>{d.checkout.finalSaleAccept}</span>
      </label>
      {error && (
        <p role="alert" className="mt-4 flex gap-2.5 rounded-xl border border-bad/30 bg-bad-soft/60 px-4 py-3 text-sm text-bad">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden /> {error}
        </p>
      )}
      <button type="submit" className="btn btn-primary mt-5" disabled={busy || !accepted}>
        {busy ? d.checkout.cardOpening : d.checkout.cardPay.replace("{price}", priceLabel)}
      </button>
    </form>
  );
}

/**
 * Back from Polar's payment page: asks our server to check with Polar (server to server) until the
 * order is paid, then reloads so the unlocked course shows. Stops after about two minutes.
 */
export function CardReturn({ reference }: { reference: string }) {
  const { d } = useLocale();
  const router = useRouter();
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    let tries = 0;
    let stopped = false;
    const tick = async () => {
      if (stopped) return;
      tries += 1;
      try {
        const order = await api<{ status: string }>(`/api/learn/orders/${encodeURIComponent(reference)}/card-sync`, { method: "POST" });
        if (order.status === "paid") {
          router.replace(window.location.pathname);
          router.refresh();
          return;
        }
      } catch {
        /* try again */
      }
      if (tries === 10) setSlow(true);
      if (tries < 40) setTimeout(tick, 3000);
    };
    void tick();
    return () => {
      stopped = true;
    };
  }, [reference, router]);

  return (
    <p role="status" className="mt-6 flex items-start gap-2.5 rounded-2xl border border-good/30 bg-good-soft/50 px-5 py-4 text-sm text-ink">
      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-good" aria-hidden /> {slow ? d.checkout.cardWaitingSlow : d.checkout.cardWaiting}
    </p>
  );
}
