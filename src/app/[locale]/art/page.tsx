import { Brush, Mail, Palette, Truck } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { ArtOrderForm } from "@/components/forms/art-order-form";
import { PageHero } from "@/components/shared/page-hero";
import { ProductCard } from "@/components/shop/product-card";
import { StoreBar } from "@/components/shop/store-bar";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { artScenes } from "@/data/art-scenes";
import { getTx } from "@/i18n/server";
import { resolveLocale } from "@/lib/locale-params";
import { buildPageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";
import { getProducts } from "@/lib/shop-server";
import { firstParam } from "@/lib/utils";
import { siteData } from "@/services/localized-data";
import type { ImageAsset } from "@/types/common";

export async function generateMetadata({ params }: PageProps<"/[locale]/art">): Promise<Metadata> {
  const tx = await getTx();
  const locale = await resolveLocale(params);
  return buildPageMetadata({
    locale,
    path: routes.art,
    title: tx("Mongolian art, painted to order"),
    description: tx("Choose a scene from across Mongolia and a Mongolian artist paints it for you in traditional style. Request a quote first; you only pay once you agree."),
  });
}

/**
 * Art made to order. The photographs show scenes to choose from (credited, CC0 / public domain),
 * never the artist's work. A request is a quote request: nothing is sold or charged on this page.
 */
export default async function ArtPage({ params, searchParams }: PageProps<"/[locale]/art">) {
  const tx = await getTx();
  await resolveLocale(params);
  const query = await searchParams;
  const [{ images }, products] = await Promise.all([siteData(), getProducts("art")]);
  const labels = { from: tx("From"), madeToOrder: tx("Made to order"), soldOut: tx("Sold out") };
  const scenes = artScenes.map((s) => ({ ...s, titleEn: s.title, title: tx(s.title), photo: images[s.image] as ImageAsset }));

  const steps = [
    { Icon: Palette, title: tx("Choose a scene"), body: tx("Pick one of the scenes below, or describe your own idea.") },
    { Icon: Mail, title: tx("Request a quote"), body: tx("Tell us the size you'd like and where it should be delivered.") },
    { Icon: Brush, title: tx("Agree, then pay"), body: tx("We reply by email with the price, shipping and delivery time. You pay by bank transfer only once you agree.") },
    { Icon: Truck, title: tx("Painted and shipped"), body: tx("The artist paints your piece by hand, and we ship it to you.") },
  ];

  return (
    <>
      <PageHero
        eyebrow={tx("Art")}
        title={tx("Mongolian art, painted to order")}
        description={tx("Choose a scene from across Mongolia and a Mongolian artist paints it for you in traditional style. Request a quote first; you only pay once you agree.")}
        image={images.gobiCamelCaravan}
        translated
      />
      <StoreBar active="art" />

      {products.length > 0 && (
        <section aria-labelledby="art-shop" className="py-16 sm:py-20">
          <Container>
            <SectionHeading id="art-shop" eyebrow={tx("Shop")} title={tx("Paintings & prints")} />
            <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
              {products.map((p) => (
                <li key={p.id}>
                  <ProductCard product={p} labels={labels} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <section aria-labelledby="art-how" className="py-20 sm:py-24">
        <Container>
          <SectionHeading id="art-how" eyebrow={products.length > 0 ? tx("Or commission your own") : tx("How it works")} title={tx("From a scene to a painting on your wall")} />
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ Icon, title, body }, i) => (
              <li key={title} className="border-t border-sky-950/15 pt-6">
                <Icon aria-hidden className="size-6 text-copper-600" strokeWidth={1.5} />
                <p className="mt-4 text-xs font-semibold tracking-[0.18em] text-charcoal-500 uppercase">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 font-display text-xl text-sky-950">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-600">{body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="art-scenes" className="bg-sand-100/60 py-20 sm:py-24">
        <Container>
          <SectionHeading
            id="art-scenes"
            eyebrow={tx("Scenes")}
            title={tx("Scenes to choose from")}
            description={tx("These photographs show the scene, not the finished painting. The artist interprets each one in traditional Mongolian style.")}
          />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {scenes.map((s) => (
              <li key={s.slug} className="flex flex-col overflow-hidden rounded-[1.25rem] bg-white shadow-sm">
                <div className="relative aspect-[4/3] bg-sand-200">
                  <Image src={s.photo.src} alt={s.photo.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg text-sky-950">{s.title}</h3>
                  {s.photo.credit && (
                    <p className="mt-1 text-[0.7rem] text-charcoal-500">
                      {tx("Photo:")}{" "}
                      <a href={s.photo.credit.sourceUrl} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-charcoal-700">
                        {s.photo.credit.author}
                      </a>
                      , {s.photo.credit.license}
                    </p>
                  )}
                  <a
                    href={`?scene=${s.slug}#order`}
                    className="mt-4 inline-flex min-h-11 items-center justify-center self-start rounded-full border border-sky-950/30 px-5 text-[0.6875rem] font-semibold tracking-[0.18em] text-sky-950 uppercase transition-colors hover:border-sky-950 hover:bg-sky-950/5"
                  >
                    {tx("Choose this scene")}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="order" aria-labelledby="art-order" className="scroll-mt-24 py-20 sm:py-24">
        <Container className="max-w-3xl">
          <SectionHeading
            id="art-order"
            eyebrow={tx("Order")}
            title={tx("Request a quote")}
            description={tx("Prices depend on size and detail, so we quote each piece individually. Nothing is charged until you agree.")}
          />
          <div className="mt-10">
            <ArtOrderForm key={firstParam(query.scene) ?? ""} scenes={scenes.map(({ slug, title, titleEn }) => ({ slug, title, titleEn }))} defaultScene={firstParam(query.scene)} />
          </div>
        </Container>
      </section>
    </>
  );
}
