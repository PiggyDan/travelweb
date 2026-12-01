import type { Metadata } from "next";
import { CheckoutForm } from "@/components/shop/checkout-form";
import { StoreBar } from "@/components/shop/store-bar";
import { Container } from "@/components/ui/container";
import { getTx } from "@/i18n/server";
import { resolveLocale } from "@/lib/locale-params";
import { getShipping } from "@/lib/shop-server";

export const metadata: Metadata = { robots: { index: false } };

export default async function CheckoutPage({ params }: PageProps<"/[locale]/checkout">) {
  const tx = await getTx();
  await resolveLocale(params);
  const shipping = await getShipping();
  return (
    <>
      <div className="h-[4.5rem] bg-sky-950 sm:h-20" />
      <StoreBar />
      <Container className="py-12 sm:py-16">
        <h1 className="mb-10 font-display text-4xl font-light text-sky-950">{tx("Checkout")}</h1>
        <CheckoutForm shipping={shipping} />
      </Container>
    </>
  );
}
