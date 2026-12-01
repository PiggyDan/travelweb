import Image from "next/image";
import { LocaleLink } from "@/components/shared/locale-link";
import { imageUrl, storePath, usd, type ShopProduct } from "@/lib/shop";

interface Labels {
  from: string;
  madeToOrder: string;
  soldOut: string;
}

export function ProductCard({ product, labels }: { product: ShopProduct; labels: Labels }) {
  const soldOut = product.variants.every((v) => !v.inStock);
  const several = product.variants.length > 1;
  const badge = soldOut ? labels.soldOut : product.madeToOrder ? labels.madeToOrder : null;
  return (
    <LocaleLink href={`${storePath(product.store)}/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-sand-200">
        {product.imageIds[0] !== undefined && (
          <Image
            src={imageUrl(product.imageIds[0])}
            alt={product.title}
            fill
            unoptimized
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        )}
        {badge && <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-sky-950">{badge}</span>}
      </div>
      {product.category && <p className="mt-4 text-[0.7rem] font-semibold tracking-[0.16em] text-charcoal-500 uppercase">{product.category}</p>}
      <h3 className="mt-1 font-display text-lg text-sky-950 group-hover:underline">{product.title}</h3>
      {product.priceFromUsd && (
        <p className="mt-1 text-sm text-charcoal-700">
          {several ? `${labels.from} ` : ""}
          {usd(product.priceFromUsd)}
        </p>
      )}
    </LocaleLink>
  );
}
