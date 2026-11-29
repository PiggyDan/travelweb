import type { Metadata } from "next";
import { DestinationMap } from "@/components/destinations/destination-map";
import { DestinationMosaic } from "@/components/destinations/destination-mosaic";
import { SeasonGuide } from "@/components/destinations/season-guide";
import { CtaBanner } from "@/components/shared/cta-banner";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { getDictionary, getTx } from "@/i18n/server";
import { resolveLocale } from "@/lib/locale-params";
import { buildPageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";
import { getPageImages, getSeasonGuides } from "@/services/content-service";
import { getDestinationPins, getDestinations } from "@/services/destination-service";

export async function generateMetadata({ params }: PageProps<"/[locale]/destinations">): Promise<Metadata> {
  const tx = await getTx();
  const locale = await resolveLocale(params);
  return buildPageMetadata({
    locale,
    path: routes.destinations,
    title: tx("Destinations in Mongolia"),
    description:
      tx("The Gobi Desert, Altai Mountains, Lake Khuvsgul, the Orkhon Valley and more — discover Mongolia's regions and the best season to visit each."),
  });
}

export default async function DestinationsPage({ params }: PageProps<"/[locale]/destinations">) {
  const tx = await getTx();
  const locale = await resolveLocale(params);
  const t = await getDictionary(locale);
  const [destinations, seasons, images, pins] = await Promise.all([getDestinations(), getSeasonGuides(), getPageImages(), getDestinationPins()]);
  const points = destinations.flatMap((d) => {
    const pin = pins.find((p) => p.slug === d.slug);
    return pin ? [{ slug: d.slug, name: d.name, region: d.region, tagline: d.tagline, lat: pin.lat, lon: pin.lon, image: { src: d.image.src, alt: d.image.alt } }] : [];
  });

  return (
    <>
      <PageHero
        eyebrow={t.destinationsPage.eyebrow}
        title={t.destinationsPage.title}
        description={t.destinationsPage.body}
        image={images.destinationsHero}
      />

      <section aria-label={t.destinationsPage.eyebrow} data-header-overlay className="bg-sky-950 py-16 text-felt-50 sm:py-24">
        <Container>
          <DestinationMap points={points} exploreTemplate={t.journey.wild.explore} capitalLabel={t.journey.opening.destination} />
        </Container>
      </section>

      <section aria-labelledby="destinations-intro" className="py-20 sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <h2
              id="destinations-intro"
              className="font-display text-4xl leading-[1.08] font-light tracking-tight text-sky-950 sm:text-5xl"
            >
              {tx("Fewer places,")}{" "}<span className="italic">{tx("seen properly.")}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="text-lg leading-relaxed text-charcoal-700 lg:col-span-5 lg:col-start-8">
            <p>
              {tx("Mongolia is three times the size of France with a fraction of the roads. Rather than racing between highlights, we suggest choosing one or two regions and giving them time. Every destination below can be explored on its own or combined into a longer journey.")}
            </p>
          </Reveal>
        </Container>
      </section>

      <section aria-label={tx("All destinations")} className="pb-24 sm:pb-32">
        <Container>
          <DestinationMosaic destinations={destinations} headingLevel="h3" />
        </Container>
      </section>

      <SeasonGuide seasons={seasons} />

      <CtaBanner
        eyebrow={tx("Not sure where to begin?")}
        title={
          <>
            {tx("Let us draw")}{" "}<span className="italic">{tx("the map.")}</span>
          </>
        }
        description={tx("Share your dates and interests, and we'll suggest the regions that suit them best.")}
        image={images.finalCta}
        primary={{ label: tx("Plan my journey"), href: routes.tripPlanner }}
        secondary={{ label: tx("Browse tours"), href: routes.tours }}
      />
    </>
  );
}
