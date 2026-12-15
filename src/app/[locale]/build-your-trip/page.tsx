import type { Metadata } from "next";
import { JourneyBuilder } from "@/components/journey-builder/journey-builder";
import { getTx } from "@/i18n/server";
import { resolveLocale } from "@/lib/locale-params";
import { buildPageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[locale]/build-your-trip">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const tx = await getTx(locale);
  return buildPageMetadata({
    locale,
    path: routes.buildTrip,
    title: tx("Build your own trip"),
    description: tx(
      "Pick places in Mongolia on the map, set the nights and how you travel, and see a day-by-day route. Send it to a planner for a quote: nothing is booked and no payment is taken.",
    ),
  });
}

/** The Journey Builder (src/components/journey-builder). Full height under the fixed header; the site footer
 * is hidden here (globals.css) so the page itself never scrolls, only the side panel. */
export default async function BuildYourTripPage({ params }: PageProps<"/[locale]/build-your-trip">) {
  const locale = await resolveLocale(params);
  return (
    <div data-full-screen-app className="bg-sky-950 pt-14 sm:pt-16">
      <JourneyBuilder locale={locale} />
    </div>
  );
}
