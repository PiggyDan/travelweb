import type { Metadata } from "next";
import { FeaturedToursSection } from "@/components/home/featured-tours-section";
import { JournalSection } from "@/components/home/journal-section";
import { LearnSection } from "@/components/home/learn-section";
import { PartnersSection } from "@/components/home/partners-section";
import { JourneyArrival } from "@/components/journey/journey-arrival";
import { JourneyCity } from "@/components/journey/journey-city";
import { JourneyExperiences } from "@/components/journey/journey-experiences";
import { JourneyPlanner } from "@/components/journey/journey-planner";
import { JourneyRail } from "@/components/journey/journey-rail";
import { JourneySky } from "@/components/journey/journey-sky";
import { JourneyWilderness, type WildStop } from "@/components/journey/journey-wilderness";
import { getDictionary } from "@/i18n/server";
import { resolveLocale } from "@/lib/locale-params";
import { buildPageMetadata } from "@/lib/metadata";
import { learnHref } from "@/lib/navigation";
import { routes } from "@/lib/routes";
import { getExperiences, getJournalPosts, getPageImages } from "@/services/content-service";
import { getDestinationBySlug, getDestinations } from "@/services/destination-service";
import { getFeaturedTours, getTours } from "@/services/tour-service";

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

  const [images, destinations, experiences, tours, featured, posts, stops] = await Promise.all([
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
  ]);

  const destinationOptions = destinations.map((d) => ({ value: d.slug, label: d.name }));
  const experienceOptions = experiences.map((e) => ({
    value: e.slug,
    label: t.journey.experiences.items[e.slug as keyof typeof t.journey.experiences.items]?.title ?? e.title,
    tourSlugs: e.tourSlugs,
  }));

  return (
    <>
      <JourneyRail />
      <JourneySky sky={images.journeySky} welcome={images.welcome} destinations={destinationOptions} experiences={experienceOptions} />
      <JourneyArrival />
      <JourneyCity city={images.ulaanbaatar} stay={images.guestHouse} />
      <JourneyWilderness stops={stops.filter((s): s is WildStop => s !== null)} cityImage={images.ulaanbaatar} />
      <JourneyExperiences experiences={experiences.map((e) => ({ slug: e.slug, image: e.image, tourCount: e.tourSlugs.length }))} />
      <JourneyPlanner tours={tours} destinations={destinationOptions} experiences={experienceOptions} />
      <div data-journey-end aria-hidden />

      <FeaturedToursSection
        tours={featured}
        copy={{ eyebrow: t.home.toursEyebrow, title: t.home.toursTitle, description: t.home.toursBody, cta: t.home.allTours }}
      />
      <PartnersSection t={t} image={images.partners} />
      <LearnSection t={t} href={learnHref(locale)} />
      <JournalSection posts={posts} copy={{ eyebrow: t.home.journalEyebrow, title: t.home.journalTitle, cta: t.common.viewAll }} />
    </>
  );
}
