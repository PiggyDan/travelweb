"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import { useTx } from "@/components/providers/preferences-provider";
import { LocaleLink } from "@/components/shared/locale-link";
import { ButtonLink } from "@/components/ui/button";
import { imageUrl, storePath, usd } from "@/lib/shop";
import { useCart } from "./cart-store";

export function CartView() {
  const tx = useTx();
  const cart = useCart();

  if (cart.lines.length === 0) {
    return (
      <div className="rounded-[1.5rem] border border-dashed border-sand-400 px-6 py-16 text-center">
        <p className="font-display text-2xl text-sky-950">{tx("Your cart is empty.")}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/shop" variant="dark">
            {tx("Crafts & souvenirs")}
          </ButtonLink>
          <ButtonLink href="/art" variant="outline-dark">
            {tx("Art & paintings")}
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_22rem]">
      <ul className="divide-y divide-sand-300/70 border-y border-sand-300/70">
        {cart.lines.map((line) => (
          <li key={line.variantId} className="flex gap-4 py-5">
            <LocaleLink href={`${storePath(line.store)}/${line.slug}`} className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-sand-200">
              {line.imageId !== null && <Image src={imageUrl(line.imageId)} alt="" fill unoptimized sizes="6rem" className="object-cover" />}
            </LocaleLink>
            <div className="min-w-0 flex-1">
              <LocaleLink href={`${storePath(line.store)}/${line.slug}`} className="font-display text-lg text-sky-950 hover:underline">
                {line.title}
              </LocaleLink>
              <p className="text-sm text-charcoal-600">{line.variantLabel}</p>
              <div className="mt-3 flex items-center gap-2">
                <button type="button" aria-label={tx("Less")} onClick={() => cart.setQuantity(line.variantId, line.quantity - 1)} className="inline-flex size-9 items-center justify-center rounded-full border border-sand-400 hover:border-sky-950">
                  <Minus aria-hidden className="size-3.5" />
                </button>
                <span className="w-8 text-center tabular-nums" aria-label={tx("Quantity")}>
                  {line.quantity}
                </span>
                <button type="button" aria-label={tx("More")} onClick={() => cart.setQuantity(line.variantId, line.quantity + 1)} className="inline-flex size-9 items-center justify-center rounded-full border border-sand-400 hover:border-sky-950">
                  <Plus aria-hidden className="size-3.5" />
                </button>
                <button type="button" onClick={() => cart.remove(line.variantId)} className="ml-3 inline-flex items-center gap-1 text-sm text-charcoal-500 hover:text-red-700">
                  <Trash2 aria-hidden className="size-3.5" /> {tx("Remove")}
                </button>
              </div>
            </div>
            <p className="font-medium text-sky-950 tabular-nums">{usd(Number(line.priceUsd) * line.quantity)}</p>
          </li>
        ))}
      </ul>
      <aside className="h-fit rounded-[1.5rem] bg-sky-950 p-6 text-felt-50">
        <div className="flex justify-between text-sm">
          <span>{tx("Subtotal")}</span>
          <span className="tabular-nums">{usd(cart.subtotal)}</span>
        </div>
        <p className="mt-2 text-xs text-sky-200">{tx("Shipping is added at checkout.")}</p>
        <ButtonLink href="/checkout" variant="light" className="mt-6 w-full">
          {tx("Checkout")}
        </ButtonLink>
      </aside>
    </div>
  );
}
