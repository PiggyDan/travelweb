import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { CtaBanner } from "@/components/shared/cta-banner";
import { FaqList } from "@/components/shared/faq-list";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHero } from "@/components/shared/page-hero";
import { BookingPanel } from "@/components/tours/detail/booking-panel";
import { MobileBookingBar } from "@/components/tours/detail/mobile-booking-bar";
import { TourDraftNotice, TourPriceTiers, TourScheduledDepartures } from "@/components/tours/detail/tour-catalog";
import { TourAccommodation } from "@/components/tours/detail/tour-accommodation";
import { TourDepartures } from "@/components/tours/detail/tour-departures";
import { TourFacts } from "@/components/tours/detail/tour-facts";
import { TourGallery } from "@/components/tours/detail/tour-gallery";
import { TourInclusions } from "@/components/tours/detail/tour-inclusions";
import { TourItinerary } from "@/components/tours/detail/tour-itinerary";
import { TourOperator, TourTerms, TourTransport } from "@/components/tours/detail/tour-logistics";
import { TourOverview } from "@/components/tours/detail/tour-overview";
import { TourSection } from "@/components/tours/detail/tour-section";
import { TourSectionNav } from "@/components/tours/detail/tour-section-nav";
import { TourGrid } from "@/components/tours/tour-grid";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { getDictionary } from "@/i18n/server";
import { localeStaticParams, resolveLocale } from "@/lib/locale-params";
import { buildPageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";
import { breadcrumbJsonLd, faqJsonLd, tourJsonLd } from "@/lib/structured-data";
import { getBuiltInTourSlugs, getRelatedTours, getTourBySlug } from "@/services/tour-service";

export async function generateStaticParams() {
  const slugs = await getBuiltInTourSlugs();
  return localeStaticParams().flatMap(({ locale }) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/tours/[slug]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const tour = await getTourBySlug(slug);
  if (!tour) return {};
  const metadata = buildPageMetadata({
    locale,
    path: routes.tour(tour.slug),
    title: tour.title,
    description: tour.summary,
    image: tour.heroImage,
  });
  // Drafts only render on a local preview run; never let one be indexed.
  return tour.draft ? { ...metadata, robots: { index: false, follow: false } } : metadata;
}

export default async function TourDetailPage({ params }: PageProps<"/[locale]/tours/[slug]">) {
  const locale = await resolveLocale(params);
  const t = await getDictionary(locale);
  const { slug } = await params;
  const tour = await getTourBySlug(slug);
  if (!tour) notFound();

  const related = await getRelatedTours(tour, 3);
  const breadcrumbs = [
    { name: t.nav.home, path: routes.home },
    { name: t.nav.tours, path: routes.tours },
    { name: tour.title, path: routes.tour(tour.slug) },
  ];
  const hasTiers = (tour.priceTiers ?? []).some((tier) => tier.price !== null);
  const scheduled = tour.operator !== undefined && tour.departures.length > 0;
  const sections = [
    { id: "overview", label: t.tour.overview },
    ...(hasTiers ? [{ id: "prices", label: t.tour.catalog.pricesTitle }] : []),
    { id: "itinerary", label: t.tour.itinerary },
    { id: "accommodation", label: t.tour.accommodation },
    { id: "transport", label: t.tour.transport },
    { id: "inclusions", label: t.tour.included },
    { id: "departures", label: t.tour.departures },
    { id: "operator", label: t.tour.operator },
    { id: "terms", label: t.tour.cancellation },
  ];

  return (
    <>
      <PageHero
        size="large"
        image={tour.heroImage}
        top={<Breadcrumbs items={breadcrumbs} />}
        eyebrow={tour.regionLabel}
        title={tour.title}
        description={tour.summary}
      >
        <div className="mb-8">
          <Badge tone="glass">{t.journey.planner.styles[tour.type]}</Badge>
        </div>
        <TourFacts tour={tour} />
      </PageHero>

      <Container className="pt-6 sm:pt-10">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <div className="lg:col-span-8">
            <TourSectionNav label={t.tour.sectionNav} items={sections} />
            <div className="pt-12 sm:pt-16">
              <TourDraftNotice tour={tour} />
              <TourOverview tour={tour} />
              <TourPriceTiers tour={tour} />
              <TourItinerary days={tour.itinerary} />
              <TourAccommodation accommodations={tour.accommodations} />
              <TourTransport tour={tour} />
              <TourInclusions included={tour.included} excluded={tour.excluded} />
              <TourGallery images={tour.gallery} />
              {scheduled ? <TourScheduledDepartures tour={tour} locale={locale} /> : <TourDepartures tourSlug={tour.slug} />}
              <TourOperator tour={tour} />
              <TourTerms />
              {tour.faqs.length > 0 && (
                <TourSection id="faq" eyebrow={t.nav.faq} title={t.tour.faq}>
                  <FaqList items={tour.faqs} />
                </TourSection>
              )}
            </div>
            <MobileBookingBar tour={tour} />
          </div>

          <div className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-28 pt-10">
              <BookingPanel tour={tour} />
            </div>
          </div>
        </div>
      </Container>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="bg-sand-50 py-20 sm:py-28">
          <Container>
            <SectionHeading id="related-title" eyebrow={t.tour.keepExploring} title={t.tour.related} className="mb-12" />
            <TourGrid tours={related} />
          </Container>
        </section>
      )}

      <CtaBanner
        eyebrow={t.journey.planner.eyebrow}
        title={t.booking.customise}
        description={t.journey.planner.body}
        image={tour.gallery[0] ?? tour.heroImage}
        primary={{ label: t.booking.requestThis, href: routes.book({ kind: "tour", item: tour.slug }) }}
        secondary={{ label: t.journey.planner.sendToPlanner, href: routes.tripPlanner }}
      />

      <JsonLd data={tourJsonLd(tour, locale)} />
      <JsonLd data={breadcrumbJsonLd(locale, breadcrumbs)} />
      {tour.faqs.length > 0 && <JsonLd data={faqJsonLd(tour.faqs)} />}
    </>
  );
}
