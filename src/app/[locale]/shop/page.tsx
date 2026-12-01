import type { Metadata } from "next";
import { LocaleLink } from "@/components/shared/locale-link";
import { PageHero } from "@/components/shared/page-hero";
import { ProductCard } from "@/components/shop/product-card";
import { StoreBar } from "@/components/shop/store-bar";
import { Container } from "@/components/ui/container";
import { getTx } from "@/i18n/server";
import { resolveLocale } from "@/lib/locale-params";
import { buildPageMetadata } from "@/lib/metadata";
import { getProducts } from "@/lib/shop-server";
import { siteData } from "@/services/localized-data";

export async function generateMetadata({ params }: PageProps<"/[locale]/shop">): Promise<Metadata> {
  const tx = await getTx();
  const locale = await resolveLocale(params);
  return buildPageMetadata({
    locale,
    path: "/shop",
    title: tx("Mongolian crafts & souvenirs"),
    description: tx("Felt, cashmere, deel, morin khuur and silver, made in Mongolia and shipped to you."),
  });
}

/** shop.steppeum.com: Mongolian crafts and souvenirs. Products are added by staff in the Business Hub. */
export default async function ShopPage({ params }: PageProps<"/[locale]/shop">) {
  const tx = await getTx();
  await resolveLocale(params);
  const [{ images }, products] = await Promise.all([siteData(), getProducts("shop")]);
  const categories = [...new Set(products.map((p) => p.category).filter(Boolean))] as string[];
  const labels = { from: tx("From"), madeToOrder: tx("Made to order"), soldOut: tx("Sold out") };

  return (
    <>
      <PageHero
        eyebrow={tx("Shop")}
        title={tx("Mongolian crafts & souvenirs")}
        description={tx("Felt, cashmere, deel, morin khuur and silver, made in Mongolia and shipped to you.")}
        image={images.gerInterior}
        size="medium"
        translated
      />
      <StoreBar active="shop" />
      <section className="py-16 sm:py-20">
        <Container>
          {products.length === 0 ? (
            <div className="mx-auto max-w-2xl rounded-[1.5rem] border border-dashed border-sand-400 px-6 py-16 text-center">
              <p className="font-display text-3xl text-sky-950">{tx("Our first crafts are on their way")}</p>
              <p className="mt-4 text-charcoal-600">
                {tx("We're working with Mongolian makers on felt, cashmere, deel, morin khuur and silver. Meanwhile, you can order a painting made for you.")}
              </p>
              <LocaleLink href="/art" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-sky-950 px-6 text-sm font-semibold text-white hover:bg-sky-800">
                {tx("Art & paintings")}
              </LocaleLink>
            </div>
          ) : (
            <div className="space-y-16">
              {(categories.length > 0 ? categories : [null]).map((category) => {
                const items = products.filter((p) => (category ? p.category === category : true));
                return (
                  <div key={category ?? "all"}>
                    {category && <h2 className="mb-8 font-display text-3xl text-sky-950">{category}</h2>}
                    <ul className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
                      {items.map((p) => (
                        <li key={p.id}>
                          <ProductCard product={p} labels={labels} />
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
              {categories.length > 0 && products.some((p) => !p.category) && (
                <ul className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
                  {products.filter((p) => !p.category).map((p) => (
                    <li key={p.id}>
                      <ProductCard product={p} labels={labels} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
