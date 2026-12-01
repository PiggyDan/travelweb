"use client";

import { Check } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useTx } from "@/components/providers/preferences-provider";
import { LocaleLink } from "@/components/shared/locale-link";
import { Button } from "@/components/ui/button";
import { imageUrl, usd, type ShopProduct } from "@/lib/shop";
import { cn } from "@/lib/utils";
import { useCart } from "./cart-store";

/** Photo gallery for a product page. */
export function ProductGallery({ product }: { product: ShopProduct }) {
  const [index, setIndex] = useState(0);
  const ids = product.imageIds;
  if (ids.length === 0) return <div className="aspect-[4/5] rounded-[1.5rem] bg-sand-200" />;
  return (
    <div>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-sand-200">
        <Image src={imageUrl(ids[index]!)} alt={product.title} fill unoptimized priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
      {ids.length > 1 && (
        <ul className="mt-3 grid grid-cols-5 gap-2">
          {ids.map((id, i) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`${product.title}, ${i + 1}`}
                aria-current={i === index}
                className={cn("relative block aspect-square w-full overflow-hidden rounded-lg bg-sand-200 ring-offset-2", i === index && "ring-2 ring-sky-950")}
              >
                <Image src={imageUrl(id)} alt="" fill unoptimized sizes="10vw" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Size / option, quantity and Add to cart. */
export function AddToCart({ product }: { product: ShopProduct }) {
  const tx = useTx();
  const cart = useCart();
  const firstAvailable = product.variants.find((v) => v.inStock) ?? product.variants[0];
  const [variantId, setVariantId] = useState(firstAvailable?.id);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const variant = product.variants.find((v) => v.id === variantId);
  if (!variant) return null;

  return (
    <div className="space-y-6">
      <p className="font-display text-3xl text-sky-950">{usd(variant.priceUsd)}</p>
      {product.variants.length > 1 && (
        <fieldset>
          <legend className="mb-3 text-sm font-semibold text-sky-950">{product.store === "art" ? tx("Size") : tx("Option")}</legend>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((v) => (
              <label
                key={v.id}
                className={cn(
                  "flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm transition-colors",
                  v.id === variantId ? "border-sky-950 bg-sky-950 text-white" : "border-sand-400 text-sky-950 hover:border-sky-950",
                  !v.inStock && "cursor-not-allowed opacity-50",
                )}
              >
                <input type="radio" name="variant" value={v.id} checked={v.id === variantId} disabled={!v.inStock} onChange={() => setVariantId(v.id)} className="sr-only" />
                {v.label} · {usd(v.priceUsd)}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <label className="sr-only" htmlFor="qty">
          {tx("Quantity")}
        </label>
        <input
          id="qty"
          type="number"
          min={1}
          max={20}
          value={quantity}
          onChange={(e) => setQuantity(Math.max(1, Math.min(20, Number(e.target.value) || 1)))}
          className="h-14 w-20 rounded-full border border-sand-400 bg-white text-center text-sky-950"
        />
        <Button
          variant="dark"
          disabled={!variant.inStock}
          onClick={() => {
            cart.add(
              {
                variantId: variant.id, productId: product.id, store: product.store, slug: product.slug, title: product.title,
                variantLabel: variant.label, priceUsd: variant.priceUsd, imageId: product.imageIds[0] ?? null,
              },
              quantity,
            );
            setAdded(true);
          }}
        >
          {variant.inStock ? tx("Add to cart") : tx("Sold out")}
        </Button>
      </div>
      {added && (
        <p role="status" className="flex items-center gap-2 text-sm text-sky-950">
          <Check aria-hidden className="size-4 text-copper-600" /> {tx("Added to your cart.")}{" "}
          <LocaleLink href="/cart" className="font-semibold underline underline-offset-4">
            {tx("View cart")}
          </LocaleLink>
        </p>
      )}
    </div>
  );
}
