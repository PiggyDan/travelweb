import { Clock, Truck } from "lucide-react";
import { notFound } from "next/navigation";
import { LocaleLink } from "@/components/shared/locale-link";
import { Container } from "@/components/ui/container";
import { getTx } from "@/i18n/server";
import { storePath, type StoreKey } from "@/lib/shop";
import { getProduct } from "@/lib/shop-server";
import { AddToCart, ProductGallery } from "./product-buy";
import { StoreBar } from "./store-bar";

/** A product page in either store (art.steppeum.com or shop.steppeum.com). */
export async function ProductPage({ store, slug }: { store: StoreKey; slug: string }) {
  const tx = await getTx();
  const product = await getProduct(store, slug);
  if (!product) notFound();

  return (
    <>
      <div className="h-[4.5rem] bg-sky-950 sm:h-20" />
      <StoreBar active={store} />
      <Container className="py-12 sm:py-16">
        <nav aria-label={tx("Breadcrumb")} className="mb-8 text-sm text-charcoal-500">
          <LocaleLink href={storePath(store)} className="hover:text-sky-950 hover:underline">
            {store === "art" ? tx("Art & paintings") : tx("Crafts & souvenirs")}
          </LocaleLink>
          {product.category && <span> / {product.category}</span>}
        </nav>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <ProductGallery product={product} />
          <div>
            {product.category && <p className="text-xs font-semibold tracking-[0.18em] text-copper-600 uppercase">{product.category}</p>}
            <h1 className="mt-2 font-display text-4xl font-light text-sky-950 sm:text-5xl">{product.title}</h1>
            <div className="mt-8">
              <AddToCart product={product} />
            </div>
            <ul className="mt-8 space-y-2 border-t border-sand-300/70 pt-6 text-sm text-charcoal-600">
              {product.madeToOrder && (
                <li className="flex gap-2">
                  <Clock aria-hidden className="mt-0.5 size-4 shrink-0 text-copper-600" />
                  {tx("Made to order by hand.")} {product.leadTime ?? ""}
                </li>
              )}
              {!product.madeToOrder && product.leadTime && (
                <li className="flex gap-2">
                  <Clock aria-hidden className="mt-0.5 size-4 shrink-0 text-copper-600" />
                  {product.leadTime}
                </li>
              )}
              <li className="flex gap-2">
                <Truck aria-hidden className="mt-0.5 size-4 shrink-0 text-copper-600" />
                {tx("Shipped from Mongolia. Shipping is calculated at checkout.")}
              </li>
            </ul>
            {product.description && <div className="mt-8 space-y-4 leading-relaxed whitespace-pre-line text-charcoal-700">{product.description}</div>}
          </div>
        </div>
      </Container>
    </>
  );
}
