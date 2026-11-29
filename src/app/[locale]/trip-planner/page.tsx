import { getTx } from "@/i18n/server";
import type { Metadata } from "next";
import { TripPlannerForm } from "@/components/forms/trip-planner-form";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/ui/container";
import { resolveLocale } from "@/lib/locale-params";
import { buildPageMetadata } from "@/lib/metadata";
import { BUDGET_OPTIONS } from "@/lib/planner-options";
import { routes } from "@/lib/routes";
import { firstParam } from "@/lib/utils";
import { getExperiences, getPageImages } from "@/services/content-service";
import { getDestinations } from "@/services/destination-service";

export async function generateMetadata({ params }: PageProps<"/[locale]/trip-planner">): Promise<Metadata> {
  const tx = await getTx();
  const locale = await resolveLocale(params);
  return buildPageMetadata({
    locale,
    path: routes.tripPlanner,
    title: tx("Plan Your Trip"),
    description: tx("Tell us your dates, interests and travel style, and start shaping a Mongolia journey designed around you."),
  });
}

export default async function TripPlannerPage({ params, searchParams }: PageProps<"/[locale]/trip-planner">) {
  const tx = await getTx();
  await resolveLocale(params);
  const [images, experiences, destinations] = await Promise.all([getPageImages(), getExperiences(), getDestinations()]);
  const query = await searchParams;

  // Prefill from the home page planner — only values we recognise are kept.
  const month = firstParam(query.month)?.match(/^\d{4}-\d{2}$/)?.[0];
  const destination = firstParam(query.destination);
  const budget = BUDGET_OPTIONS.find((o) => o.value === firstParam(query.budget))?.value;
  const style = (["private", "group", "custom"] as const).find((s) => s === firstParam(query.style));
  const adults = Number(firstParam(query.adults));
  const initial = {
    startDate: month ? `${month}-01` : undefined,
    adults: Number.isInteger(adults) && adults >= 1 && adults <= 20 ? adults : undefined,
    destinations: destinations.some((d) => d.slug === destination) && destination ? [destination] : undefined,
    interests: (firstParam(query.interests) ?? "").split(",").filter((slug) => experiences.some((e) => e.slug === slug)),
    budget,
    tourType: style,
  };

  return (
    <>
      <PageHero
        eyebrow={tx("Trip planner")}
        title={tx("Design your Mongolia")}
        description={tx("Answer a few questions about how you like to travel. It takes about two minutes.")}
        image={images.tripPlannerHero}
      />
      <section aria-label={tx("Trip planner")} className="py-20 sm:py-28">
        <Container width="narrow" className="max-w-4xl">
          <TripPlannerForm
            interests={experiences.map((e) => ({ value: e.slug, label: e.title }))}
            destinations={destinations.map((d) => ({ value: d.slug, label: d.name }))}
            initial={initial}
          />
        </Container>
      </section>
    </>
  );
}
