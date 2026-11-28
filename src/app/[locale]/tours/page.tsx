import type { Metadata } from "next";
import { BookingSearch } from "@/components/booking/booking-search";
import { LocaleLink } from "@/components/shared/locale-link";
import { PageHero } from "@/components/shared/page-hero";
import { TourFilters } from "@/components/tours/tour-filters";
import { TourGrid } from "@/components/tours/tour-grid";
import { TourTypeNav } from "@/components/tours/tour-type-nav";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { format } from "@/i18n/format";
import { getDictionary } from "@/i18n/server";
import { resolveLocale } from "@/lib/locale-params";
import { buildPageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";
import { parseTourFilters } from "@/lib/tour-filters";
import { getPageImages } from "@/services/content-service";
import { getTourFilterOptions, getTours } from "@/services/tour-service";
import type { Season } from "@/types/common";
import type { DurationBucket, TourType } from "@/types/tour";

export async function generateMetadata({ params }: PageProps<"/[locale]/tours">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getDictionary(locale);
  return buildPageMetadata({ locale, path: routes.tours, title: t.toursPage.title, description: t.toursPage.body });
}

export default async function ToursPage({ params, searchParams }: PageProps<"/[locale]/tours">) {
  const locale = await resolveLocale(params);
  const t = await getDictionary(locale);
  const tp = t.toursPage;
  const filters = parseTourFilters(await searchParams);
  const [tours, rawOptions, images] = await Promise.all([getTours(filters), getTourFilterOptions(), getPageImages()]);

  type ExperienceKey = keyof typeof t.journey.experiences.items;
  const options = {
    ...rawOptions,
    experiences: rawOptions.experiences.map((o) => ({ ...o, label: t.journey.experiences.items[o.value as ExperienceKey]?.title ?? o.label })),
    durations: rawOptions.durations.map((o) => ({ ...o, label: tp.durations[o.value as DurationBucket] })),
    types: rawOptions.types.map((o) => ({ ...o, label: t.journey.planner.styles[o.value as TourType] })),
    seasons: rawOptions.seasons.map((o) => ({ ...o, label: t.labels.seasons[o.value as Season] })),
  };

  return (
    <>
      <PageHero eyebrow={tp.eyebrow} title={tp.title} description={tp.body} image={images.toursHero}>
        <BookingSearch destinations={options.destinations} experiences={options.experiences} className="max-w-4xl" />
      </PageHero>

      <section aria-labelledby="tour-results-title" className="py-16 sm:py-24">
        <Container>
          <h2 id="tour-results-title" className="sr-only">
            {tp.title}
          </h2>
          <TourTypeNav filters={filters} />

          <div className="mt-8">
            <TourFilters filters={filters} options={options} />
          </div>

          <div className="mt-10 mb-8 flex flex-wrap items-baseline justify-between gap-4" aria-live="polite">
            <p className="text-sm text-charcoal-600">
              <span className="font-semibold text-sky-950">{tours.length === 1 ? tp.result : format(tp.results, { count: tours.length })}</span>
              {filters.travellers && <> · {format(tp.forTravellers, { count: filters.travellers })}</>}
              {filters.query && <> · {format(tp.matching, { query: filters.query })}</>}
            </p>
            {(filters.query || filters.travellers) && (
              <LocaleLink href={routes.tours} className="text-sm font-semibold text-copper-600 underline-offset-4 hover:underline">
                {tp.clear}
              </LocaleLink>
            )}
          </div>

          {tours.length > 0 ? (
            <TourGrid tours={tours} />
          ) : (
            <EmptyState
              title={tp.emptyTitle}
              description={tp.emptyBody}
              action={
                <div className="flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href={routes.tours} variant="outline-dark">
                    {tp.showAll}
                  </ButtonLink>
                  <ButtonLink href={routes.tripPlanner} variant="dark">
                    {tp.design}
                  </ButtonLink>
                </div>
              }
            />
          )}
        </Container>
      </section>
    </>
  );
}
