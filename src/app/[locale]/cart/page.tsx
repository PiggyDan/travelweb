import type { Metadata } from "next";
import { CartView } from "@/components/shop/cart-view";
import { StoreBar } from "@/components/shop/store-bar";
import { Container } from "@/components/ui/container";
import { getTx } from "@/i18n/server";
import { resolveLocale } from "@/lib/locale-params";

export const metadata: Metadata = { robots: { index: false } };

export default async function CartPage({ params }: PageProps<"/[locale]/cart">) {
  const tx = await getTx();
  await resolveLocale(params);
  return (
    <>
      <div className="h-[4.5rem] bg-sky-950 sm:h-20" />
      <StoreBar />
      <Container className="py-12 sm:py-16">
        <h1 className="mb-10 font-display text-4xl font-light text-sky-950">{tx("Your cart")}</h1>
        <CartView />
      </Container>
    </>
  );
}
