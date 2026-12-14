import type { Metadata } from "next";
import { CampaignSubscription } from "@/components/campaign-subscription";
import { resolveLocale } from "@/lib/params";

export const metadata: Metadata = { robots: { index: false } };

/** Confirm or cancel a Learn & Win email subscription. Needs a click, so link scanners can't confirm for someone. */
export default async function SubscribePage({ params, searchParams }: PageProps<"/[locale]/learn-and-win/subscribe">) {
  await resolveLocale(params);
  const sp = await searchParams;
  const token = typeof sp.token === "string" ? sp.token : "";
  return <CampaignSubscription token={token} unsubscribe={sp.unsubscribe === "1"} />;
}
