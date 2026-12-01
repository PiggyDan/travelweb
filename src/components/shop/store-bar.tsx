"use client";

import { ShoppingBag } from "lucide-react";
import { useTx } from "@/components/providers/preferences-provider";
import { LocaleLink } from "@/components/shared/locale-link";
import type { StoreKey } from "@/lib/shop";
import { cn } from "@/lib/utils";
import { useCart } from "./cart-store";

/** Switch between the two stores, and the cart. Shown on every store page. */
export function StoreBar({ active }: { active?: StoreKey }) {
  const tx = useTx();
  const { count } = useCart();
  const tab = (store: StoreKey, href: string, label: string) => (
    <LocaleLink
      href={href}
      aria-current={active === store ? "page" : undefined}
      className={cn(
        "inline-flex min-h-10 items-center rounded-full px-4 text-sm font-medium transition-colors",
        active === store ? "bg-sky-950 text-white" : "text-sky-950 hover:bg-sky-950/5",
      )}
    >
      {label}
    </LocaleLink>
  );
  return (
    <div className="border-b border-sand-300/70 bg-felt-50/80">
      <div className="mx-auto flex max-w-[90rem] flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-8 lg:px-12">
        <nav aria-label={tx("Stores")} className="flex gap-1">
          {tab("shop", "/shop", tx("Crafts & souvenirs"))}
          {tab("art", "/art", tx("Art & paintings"))}
        </nav>
        <LocaleLink href="/cart" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-sky-950/20 px-4 text-sm font-medium text-sky-950 hover:border-sky-950">
          <ShoppingBag aria-hidden className="size-4" />
          {tx("Cart")}
          {count > 0 && <span className="inline-flex min-w-5 justify-center rounded-full bg-copper-600 px-1.5 text-xs text-white">{count}</span>}
        </LocaleLink>
      </div>
    </div>
  );
}
