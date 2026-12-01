"use client";

import { useRouter } from "next/navigation";
import { useId, useMemo, useState, type FormEvent } from "react";
import { Field, Select, TextArea, TextInput } from "@/components/forms/field";
import { useTx } from "@/components/providers/preferences-provider";
import { useLocale } from "@/components/shared/locale-link";
import { Button, ButtonLink } from "@/components/ui/button";
import { api, ApiError } from "@/lib/api";
import { countryOptions } from "@/lib/countries";
import { localizePath } from "@/lib/i18n";
import { usd, zoneFor, type ShippingInfo, type ShopOrder } from "@/lib/shop";
import { useCart } from "./cart-store";

/**
 * Shipping address and order summary. Totals shown here are an estimate; the server re-prices
 * every line and the shipping rate when the order is placed. Payment is by bank transfer afterwards.
 */
export function CheckoutForm({ shipping }: { shipping: ShippingInfo | null }) {
  const tx = useTx();
  const uid = useId();
  const router = useRouter();
  const locale = useLocale();
  const cart = useCart();
  const [country, setCountry] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const countries = useMemo(() => countryOptions(locale), [locale]);

  const rate = shipping && country ? shipping.rates[zoneFor(country, shipping)] : null;
  const shipsThere = !country || rate !== null;

  if (cart.lines.length === 0) {
    return (
      <div className="rounded-[1.5rem] border border-dashed border-sand-400 px-6 py-16 text-center">
        <p className="font-display text-2xl text-sky-950">{tx("Your cart is empty.")}</p>
        <ButtonLink href="/shop" variant="dark" className="mt-6">
          {tx("Continue shopping")}
        </ButtonLink>
      </div>
    );
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (k: string) => String(data.get(k) ?? "").trim() || undefined;
    setBusy(true);
    setError(null);
    try {
      const order = await api<ShopOrder>("/shop/orders", {
        body: {
          items: cart.lines.map((l) => ({ variantId: l.variantId, quantity: l.quantity })),
          fullName: text("fullName"), email: text("email"), phone: text("phone"),
          addressLine1: text("addressLine1"), addressLine2: text("addressLine2"), city: text("city"),
          region: text("region"), postcode: text("postcode"), country, notes: text("notes"),
          locale, consent: data.get("consent") === "on",
        },
      });
      cart.clear();
      router.push(localizePath(locale, `/order/${order.reference}?key=${encodeURIComponent(order.accessKey)}`));
    } catch (e) {
      setError(e instanceof ApiError ? e.message : tx("Something went wrong. Please try again."));
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-10 lg:grid-cols-[1fr_22rem]">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={`${uid}-name`} label={tx("Full name")} required>
          <TextInput id={`${uid}-name`} name="fullName" required autoComplete="name" />
        </Field>
        <Field id={`${uid}-email`} label={tx("Email")} required>
          <TextInput id={`${uid}-email`} name="email" type="email" required autoComplete="email" />
        </Field>
        <Field id={`${uid}-phone`} label={tx("Phone")}>
          <TextInput id={`${uid}-phone`} name="phone" type="tel" autoComplete="tel" />
        </Field>
        <Field id={`${uid}-country`} label={tx("Country")} required>
          <Select id={`${uid}-country`} name="country" required value={country} onChange={(e) => setCountry(e.target.value)} autoComplete="country">
            <option value="">{tx("Choose your country")}</option>
            {countries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field id={`${uid}-a1`} label={tx("Address")} required className="sm:col-span-2">
          <TextInput id={`${uid}-a1`} name="addressLine1" required autoComplete="address-line1" />
        </Field>
        <Field id={`${uid}-a2`} label={tx("Apartment, suite, etc.")} className="sm:col-span-2">
          <TextInput id={`${uid}-a2`} name="addressLine2" autoComplete="address-line2" />
        </Field>
        <Field id={`${uid}-city`} label={tx("City")} required>
          <TextInput id={`${uid}-city`} name="city" required autoComplete="address-level2" />
        </Field>
        <Field id={`${uid}-region`} label={tx("State / province")}>
          <TextInput id={`${uid}-region`} name="region" autoComplete="address-level1" />
        </Field>
        <Field id={`${uid}-postcode`} label={tx("Postcode")}>
          <TextInput id={`${uid}-postcode`} name="postcode" autoComplete="postal-code" />
        </Field>
        <Field id={`${uid}-notes`} label={tx("Order notes")} className="sm:col-span-2">
          <TextArea id={`${uid}-notes`} name="notes" rows={3} placeholder={tx("Anything we should know: a gift message, delivery instructions…")} />
        </Field>
        <div className="flex items-start gap-3 sm:col-span-2">
          <input id={`${uid}-consent`} name="consent" type="checkbox" required className="mt-1 size-5 shrink-0 cursor-pointer accent-sky-950" />
          <label htmlFor={`${uid}-consent`} className="text-sm text-charcoal-600">
            {tx("I agree that Steppeum may use these details to process and deliver my order.")}
          </label>
        </div>
      </div>

      <aside className="h-fit rounded-[1.5rem] bg-sky-950 p-6 text-felt-50">
        <h2 className="font-display text-xl">{tx("Your order")}</h2>
        <ul className="mt-4 space-y-3 text-sm">
          {cart.lines.map((l) => (
            <li key={l.variantId} className="flex justify-between gap-3">
              <span>
                {l.title} <span className="text-sky-200">· {l.variantLabel} × {l.quantity}</span>
              </span>
              <span className="tabular-nums">{usd(Number(l.priceUsd) * l.quantity)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-5 space-y-2 border-t border-white/15 pt-4 text-sm">
          <div className="flex justify-between">
            <dt>{tx("Subtotal")}</dt>
            <dd className="tabular-nums">{usd(cart.subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>{tx("Shipping")}</dt>
            <dd className="tabular-nums">{!country ? tx("Choose your country") : rate !== null ? usd(rate) : "—"}</dd>
          </div>
          <div className="flex justify-between border-t border-white/15 pt-2 text-base font-semibold">
            <dt>{tx("Total")}</dt>
            <dd className="tabular-nums">{usd(cart.subtotal + (rate !== null ? Number(rate) : 0))}</dd>
          </div>
        </dl>
        {!shipsThere && <p className="mt-3 text-sm text-copper-300">{tx("We don't ship to this country yet. Please contact us.")}</p>}
        <p className="mt-4 text-xs leading-relaxed text-sky-200">
          {tx("After you place the order, you'll see our bank details. Pay by bank transfer with your order reference; we confirm and prepare your order once the payment arrives.")}
        </p>
        {error && (
          <p role="alert" className="mt-4 rounded-xl bg-red-950/50 px-3 py-2 text-sm text-red-100">
            {error}
          </p>
        )}
        <Button type="submit" variant="light" className="mt-6 w-full" disabled={busy || !country || !shipsThere}>
          {busy ? tx("Placing your order…") : tx("Place order")}
        </Button>
      </aside>
    </form>
  );
}
