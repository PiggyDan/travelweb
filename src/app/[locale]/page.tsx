import type { Metadata } from "next";
import { BuildTripBanner } from "@/components/home/build-trip-banner";
import { CampaignSection } from "@/components/home/campaign-section";
import { FeaturedToursSection } from "@/components/home/featured-tours-section";
import { HeroPlanBand, type PlanLink } from "@/components/home/hero-plan-band";
import { TripFinder, type FinderOption } from "@/components/home/trip-finder";
import { JournalSection } from "@/components/home/journal-section";
import { LearnSection } from "@/components/home/learn-section";
import { PartnersSection } from "@/components/home/partners-section";
import { HERO_POSTER, VideoHero } from "@/components/home/video-hero";
import { JourneyArrival } from "@/components/journey/journey-arrival";
import { JourneyCity } from "@/components/journey/journey-city";
import { JourneyExperiences } from "@/components/journey/journey-experiences";
import { JourneyPlanner } from "@/components/journey/journey-planner";
import { JourneyWilderness, type WildStop } from "@/components/journey/journey-wilderness";
import { Price } from "@/components/shared/price";
import { getDictionary, getTx } from "@/i18n/server";
import { resolveLocale } from "@/lib/locale-params";
import { buildPageMetadata } from "@/lib/metadata";
import { learnHref } from "@/lib/navigation";
import { routes } from "@/lib/routes";
import { siteConfig } from "@/lib/site-config";
import { getOpenCampaign } from "@/services/campaign";
import { images as imageRegistry } from "@/data/images";
import { getExperiences, getJournalPosts, getPageImages } from "@/services/content-service";
import { getDestinationBySlug, getDestinations } from "@/services/destination-service";
import { getFeaturedTours, getTours } from "@/services/tour-service";
import { durationBucket } from "@/lib/tour-filters";
import type { DurationBucket, TourType } from "@/types/tour";

/** The road out of Ulaanbaatar, nearest first. Distances are approximate road kilometres. */
const ROAD: { key: WildStop["key"]; slug: string; km: number }[] = [
  { key: "terelj", slug: "terelj", km: 60 },
  { key: "orkhon", slug: "orkhon-valley", km: 400 },
  { key: "gobi", slug: "gobi-desert", km: 650 },
  { key: "khuvsgul", slug: "khuvsgul-lake", km: 800 },
  { key: "altai", slug: "altai-mountains", km: 1650 },
];

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getDictionary(locale);
  return {
    ...buildPageMetadata({ locale, path: routes.home, title: t.meta.siteTitle, description: t.meta.siteDescription }),
    title: { absolute: t.meta.siteTitle },
  };
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = await resolveLocale(params);
  const t = await getDictionary(locale);
  const tx = await getTx(locale);

  const [images, destinations, experiences, tours, featured, posts, stops, campaign] = await Promise.all([
    getPageImages(),
    getDestinations(),
    getExperiences(),
    getTours(),
    getFeaturedTours(6),
    getJournalPosts(4),
    Promise.all(
      ROAD.map(async (stop) => {
        const destination = await getDestinationBySlug(stop.slug);
        return destination ? { ...stop, image: destination.image } : null;
      }),
    ),
    getOpenCampaign(),
  ]);

  // Learn & Win: shown only while entries are open; the page on Learn is in English or Mongolian.
  const campaignHref = `${learnHref(locale)}/learn-and-win`;
  const campaignCloses = campaign
    ? new Intl.DateTimeFormat(locale === "mn" ? "mn-MN" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Ulaanbaatar" }).format(new Date(campaign.enrollmentEnd))
    : "";

  const destinationOptions = destinations.map((d) => ({ value: d.slug, label: d.name }));
  const experienceOptions = experiences.map((e) => ({
    value: e.slug,
    label: t.journey.experiences.items[e.slug as keyof typeof t.journey.experiences.items]?.title ?? e.title,
    tourSlugs: e.tourSlugs,
  }));

  // "Find your trip": counts and "from" prices worked out from the tours on sale (built-in and Hub-published).
  const minPrice = (list: typeof tours) => {
    const prices = list.flatMap((tour) => (tour.priceFrom ? [tour.priceFrom.amount] : []));
    return prices.length ? Math.min(...prices) : undefined;
  };
  const option = (key: string, label: string, detail: string, href: string, list: typeof tours): FinderOption => ({
    key, label, detail, href, count: list.length, priceFromUsd: minPrice(list),
  });
  const byLength = (bucket: DurationBucket) => tours.filter((tour) => durationBucket(tour.durationDays) === bucket);
  const byType = (type: TourType) => tours.filter((tour) => tour.type === type);
  const finderGroups = [
    {
      label: tx("By length"),
      options: [
        option("short", tx("Up to a week"), tx("Day trips, weekends and short escapes"), "/tours?duration=short", byLength("short")),
        option("medium", tx("8 to 12 days"), tx("Two or three regions at an easy pace"), "/tours?duration=medium", byLength("medium")),
        option("long", tx("13 days or more"), tx("The long journeys, west to the Altai"), "/tours?duration=long", byLength("long")),
      ],
    },
    {
      label: tx("By style"),
      options: [
        option("private", tx("Private"), tx("Your own guide, driver and dates"), "/tours?type=private", byType("private")),
        option("group", tx("Small group"), tx("Share the trip with a few other travellers"), "/tours?type=group", byType("group")),
        option("custom", tx("Made to measure"), tx("Built from scratch with a planner"), "/tours?type=custom", byType("custom")),
      ],
    },
  ];

  // Under the hero: the four ways in, with figures from the tours and places on the site.
  const lowest = minPrice(tours);
  const planLinks: PlanLink[] = [
    {
      href: routes.tours,
      label: t.nav.tours,
      detail:
        lowest !== undefined ? (
          <>
            {tours.length} {tx("tours")} · {tx("from")} <Price usd={lowest} />
          </>
        ) : (
          `${tours.length} ${tx("tours")}`
        ),
    },
    { href: routes.destinations, label: t.nav.destinations, detail: `${destinations.length} ${tx("regions across Mongolia")}` },
    { href: routes.experiences, label: t.nav.experiences, detail: `${experiences.length} ${tx("ways to travel")}` },
    { href: routes.buildTrip, label: t.nav.buildTrip, detail: tx("Pick places on the map, get a quote") },
  ];

  // The hero film as a VideoObject.
  const videoJsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "STEPPEUM — Discover Mongolia. Experience Freedom.",
    description: "Wild horses on the steppe, the Gobi dunes, mountain lakes and a ger camp: a short film of travel in Mongolia with STEPPEUM.",
    thumbnailUrl: `${siteConfig.url}${HERO_POSTER}`,
    contentUrl: `${siteConfig.url}/videos/hero/steppeum-hero-1280.mp4`,
    uploadDate: "2026-12-22",
    duration: "PT7S",
    width: 1280,
    height: 720,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }} />

      {campaign && (
        <CampaignSection
          href={campaignHref}
          image={imageRegistry.gobiCamelCaravan}
          copy={{
            eyebrow: tx("Learn & Win 2027"),
            title: tx("Learn a language. Win a trip to Mongolia."),
            body: tx("Our international language competition is open. Three winners travel to Mongolia together on a guided group tour, with return flights, accommodation and a Mongolian gift package."),
            steps: [
              tx("Enter the campaign and buy a full language pack: Mongolian, English, Chinese, Korean or Russian."),
              tx("Study online and pass the final exam with at least 80%."),
              tx("Send a 60 to 90 second video in the language you learned."),
            ],
            closes: `${tx("Entries close")} ${campaignCloses}`,
            cta: tx("Enter Learn & Win"),
            note: tx("A skill competition: judges score the videos without seeing names. Open to adults 18 and over. Official rules apply."),
          }}
        />
      )}

      <VideoHero
        first={!campaign}
        copy={{
          eyebrow: tx("Steppeum Tour · Mongolia"),
          title: tx("Discover Mongolia."),
          subtitle: tx("Experience Freedom."),
          body: tx("Explore breathtaking landscapes, authentic nomadic culture and unforgettable adventures across Mongolia."),
          primary: tx("Explore tours"),
          secondary: tx("Build your journey"),
          pause: tx("Pause the background video"),
          play: tx("Play the background video"),
          posterAlt: tx("Wild horses galloping across the Mongolian steppe at sunrise"),
        }}
      />
      <HeroPlanBand label={tx("Plan your trip")} destinations={destinationOptions} experiences={experienceOptions} links={planLinks} />

      <FeaturedToursSection
        tours={featured}
        copy={{ eyebrow: t.home.toursEyebrow, title: t.home.toursTitle, description: t.home.toursBody, cta: t.home.allTours }}
      />
      <TripFinder
        eyebrow={tx("Find your trip")}
        title={tx("Choose how long, and how you like to travel")}
        groups={finderGroups}
        copy={{ tours: tx("tours"), tour: tx("tour"), from: tx("from"), onRequest: t.tour.catalog.requestQuote }}
      />
      <BuildTripBanner
        copy={{
          eyebrow: tx("Journey Builder"),
          title: tx("Or build your own trip"),
          body: tx("Choose places on the map, set the nights and travel with a private driver or a driver and guide. We check the route and send you a quote."),
          note: tx("Sending a journey is an enquiry, not a booking. No payment is taken."),
          cta: t.nav.buildTrip,
        }}
      />

      {/* The journey chapters (the 3D flight that opened them, components/journey/journey-sky, is kept but no longer shown). */}
      <JourneyArrival />
      <JourneyCity city={images.ulaanbaatar} stay={images.guestHouse} />
      <JourneyWilderness stops={stops.filter((s): s is WildStop => s !== null)} cityImage={images.ulaanbaatar} />
      <JourneyExperiences experiences={experiences.map((e) => ({ slug: e.slug, image: e.image, tourCount: e.tourSlugs.length }))} />
      <JourneyPlanner tours={tours} destinations={destinationOptions} experiences={experienceOptions} />

      <PartnersSection t={t} image={images.partners} />
      <LearnSection t={t} href={learnHref(locale)} />
      <JournalSection posts={posts} copy={{ eyebrow: t.home.journalEyebrow, title: t.home.journalTitle, cta: t.common.viewAll }} />
    </>
  );
}
