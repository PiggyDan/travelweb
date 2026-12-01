import type { Metadata } from "next";
import { ProductPage } from "@/components/shop/product-page";
import { resolveLocale } from "@/lib/locale-params";
import { buildPageMetadata } from "@/lib/metadata";
import { getProduct } from "@/lib/shop-server";

export async function generateMetadata({ params }: PageProps<"/[locale]/shop/[slug]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const product = await getProduct("shop", slug);
  return buildPageMetadata({
    locale,
    path: `/shop/${slug}`,
    title: product?.title ?? "STEPPEUM",
    description: product?.description?.slice(0, 160) ?? "",
  });
}

export default async function Page({ params }: PageProps<"/[locale]/shop/[slug]">) {
  await resolveLocale(params);
  return <ProductPage store="shop" slug={(await params).slug} />;
}
