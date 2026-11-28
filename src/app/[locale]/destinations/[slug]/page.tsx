import { ArrowUpRight, BedDouble, CalendarDays, Clock, Compass, MapPin, Navigation, UserRound } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { MongoliaLocator } from "@/components/destinations/mongolia-locator";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { CtaBanner } from "@/components/shared/cta-banner";
import { JsonLd } from "@/components/shared/json-ld";
import { LocaleLink } from "@/components/shared/locale-link";
import { PageHero } from "@/components/shared/page-hero";
import { TourGrid } from "@/components/tours/tour-grid";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { format } from "@/i18n/format";
import { getDictionary } from "@/i18n/server";
import { INTL_LOCALES } from "@/lib/i18n";
import { localeStaticParams, resolveLocale } from "@/lib/locale-params";
import { buildPageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import { getExperiences } from "@/services/content-service";
import {
  getDestinationBySlug,
  getDestinationGuide,
  getDestinationPin,
  getDestinationPins,
  getDestinationSlugs,
} from "@/services/destination-service";
import { getTourBySlug, getToursByDestination } from "@/services/tour-service";
import type { Accommodation } from "@/types/tour";

export async function generateStaticParams() {
  const slugs = await getDestinationSlugs();
  return localeStaticParams().flatMap(({ locale }) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/destinations/[slug]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const destination = await getDestinationBySlug(slug);
  if (!destination) return {};
  return buildPageMetadata({
    locale,
    path: routes.destination(destination.slug),
    title: destination.name,
    description: destination.summary,
    image: destination.image,
  });
}

function formatCoordinate(value: number, positive: string, negative: string) {
  return `${Math.abs(value).toFixed(2)}° ${value >= 0 ? positive : negative}`;
}

export default async function DestinationDetailPage({ params }: PageProps<"/[locale]/destinations/[slug]">) {
  const locale = await resolveLocale(params);
  const t = await getDictionary(locale);
  const d = t.destination;
  const { slug } = await params;
  const destination = await getDestinationBySlug(slug);
  if (!destination) notFound();

  const [guide, pin, pins, tours, experiences] = await Promise.all([
    getDestinationGuide(slug),
    getDestinationPin(slug),
    getDestinationPins(),
    getToursByDestination(slug),
    getExperiences(),
  ]);

  // Where you'll stay: the real accommodation on tours that visit this destination.
  const fullTours = (await Promise.all(tours.map((tour) => getTourBySlug(tour.slug)))).filter((tour) => tour !== null);
  const stays = new Map<string, Accommodation>();
  for (const tour of fullTours) {
    for (const stay of tour.accommodations) if (stay.kind !== "guest-house") stays.set(`${stay.kind}:${stay.name}`, stay);
  }
  const localExperiences = (guide?.experienceSlugs ?? [])
    .map((s) => experiences.find((e) => e.slug === s))
    .filter((e) => e !== undefined);

  const breadcrumbs = [
    { name: t.nav.home, path: routes.home },
    { name: t.nav.destinations, path: routes.destinations },
    { name: destination.name, path: routes.destination(destination.slug) },
  ];
  const coordinates = pin ? `${formatCoordinate(pin.lat, "N", "S")} · ${formatCoordinate(pin.lon, "E", "W")}` : null;
  const km = guide ? new Intl.NumberFormat(INTL_LOCALES[locale]).format(guide.distance.km) : null;
  const glance = [
    { label: d.region, value: destination.region, Icon: MapPin },
    { label: d.bestTime, value: destination.bestMonths, Icon: CalendarDays },
    { label: d.duration, value: destination.idealDuration, Icon: Clock },
    ...(guide && km ? [{ label: d.fromCapital, value: `≈ ${km} km → ${guide.distance.to}`, Icon: Navigation }] : []),
  ];
  const style = { "--dest-accent": guide?.accent ?? "#d19a62" } as CSSProperties;

  return (
    <div style={style}>
      <PageHero
        size="large"
        image={destination.image}
        top={<Breadcrumbs items={breadcrumbs} />}
        eyebrow={coordinates ? `${destination.region} · ${coordinates}` : destination.region}
        title={destination.name}
        description={destination.tagline}
      />

      {/* At a glance + locator */}
      <section aria-labelledby="glance-title" data-header-overlay className="bg-sky-950 pb-16 text-felt-50 sm:pb-20">
        <Container className="grid gap-12 border-t border-white/10 pt-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h2 id="glance-title" className="eyebrow text-[var(--dest-accent)]">
              {d.atAGlance}
            </h2>
            <dl className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {glance.map(({ label, value, Icon }) => (
                <div key={label}>
                  <dt className="flex items-center gap-2 text-[0.6875rem] font-semibold tracking-[0.18em] text-sky-300 uppercase">
                    <Icon aria-hidden className="size-3.5 text-[var(--dest-accent)]" />
                    {label}
                  </dt>
                  <dd className="mt-2 font-display text-2xl leading-snug font-light">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          {pin && (
            <figure className="text-sky-200 lg:col-span-4 lg:col-start-9">
              <MongoliaLocator
                pin={pin}
                others={pins.filter((p) => p.slug !== slug)}
                label={format(d.mapLabel, { name: destination.name })}
              />
              <figcaption className="mt-3 text-xs text-sky-400">
                {pin.site} · {d.approximate}
              </figcaption>
            </figure>
          )}
        </Container>
      </section>

      {/* The story */}
      <section aria-labelledby="story-title" className="py-20 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 id="story-title" className="eyebrow text-copper-600">
              {d.overview}
            </h2>
            <p className="mt-6 font-display text-3xl leading-snug font-light text-balance text-sky-950 sm:text-[2.5rem]">{destination.summary}</p>
            <div className="prose-editorial mt-10 text-lg leading-relaxed text-charcoal-700 first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-[var(--dest-accent)]">
              {destination.description.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
          {destination.gallery[0] && (
            <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] lg:mt-24">
                <Image src={destination.gallery[0].src} alt={destination.gallery[0].alt} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
              </div>
            </Reveal>
          )}
        </Container>
      </section>

      {/* Highlights, as an editorial index with images */}
      <section aria-labelledby="highlights-title" className="pb-20 sm:pb-28">
        <Container>
          <h2 id="highlights-title" className="font-display text-4xl font-light text-sky-950 sm:text-5xl">
            {d.highlights}
          </h2>
          <ol className="mt-12 border-t border-sand-300">
            {destination.highlights.map((highlight, index) => {
              const image = destination.gallery[index + 1] ?? destination.gallery[index % destination.gallery.length];
              return (
                <Reveal as="li" key={highlight} delay={index * 0.05} className="border-b border-sand-300">
                  <div className="grid items-center gap-6 py-8 sm:grid-cols-[5rem_1fr_12rem] sm:gap-10">
                    <span className="font-display text-5xl font-light text-[var(--dest-accent)]">{String(index + 1).padStart(2, "0")}</span>
                    <p className="font-display text-2xl leading-snug font-light text-sky-950 sm:text-3xl">{highlight}</p>
                    {image && (
                      <div className="relative hidden aspect-[4/3] overflow-hidden rounded-2xl sm:block">
                        <Image src={image.src} alt={image.alt} fill sizes="12rem" className="object-cover" />
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* Experiences */}
      {localExperiences.length > 0 && (
        <section aria-labelledby="experiences-title" className="bg-sand-50 py-20 sm:py-28">
          <Container>
            <h2 id="experiences-title" className="font-display text-4xl font-light text-sky-950 sm:text-5xl">
              {d.experiences}
            </h2>
            <ul className="-mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
              {localExperiences.map((experience) => {
                const copy = t.journey.experiences.items[experience.slug as keyof typeof t.journey.experiences.items];
                return (
                  <li key={experience.slug} className="w-[75%] shrink-0 snap-start sm:w-auto">
                    <LocaleLink href={routes.book({ kind: "experience", item: experience.slug })} className="group block">
                      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
                        <Image src={experience.image.src} alt={experience.image.alt} fill sizes="(min-width: 1024px) 22vw, 75vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
                      </div>
                      <p className="mt-4 flex items-center justify-between font-display text-2xl text-sky-950">
                        {copy?.title ?? experience.title}
                        <ArrowUpRight aria-hidden className="size-5 text-charcoal-400 transition-colors group-hover:text-sky-950" />
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-charcoal-600">{copy?.body ?? experience.summary}</p>
                    </LocaleLink>
                  </li>
                );
              })}
            </ul>
          </Container>
        </section>
      )}

      {/* Tours */}
      <section aria-labelledby="tours-title" className="py-20 sm:py-28">
        <Container>
          <h2 id="tours-title" className="mb-12 font-display text-4xl font-light text-sky-950 sm:text-5xl">
            {format(d.tours, { name: destination.name })}
          </h2>
          {tours.length > 0 ? (
            <TourGrid tours={tours} />
          ) : (
            <div className="rounded-[1.75rem] bg-sand-100 p-8 sm:p-12">
              <p className="max-w-xl font-display text-2xl font-light text-sky-950">{format(d.noTours, { name: destination.name })}</p>
              <ButtonLink href={`${routes.tripPlanner}?destination=${slug}`} variant="dark" className="mt-8">
                {format(d.planCta, { name: destination.name })}
              </ButtonLink>
            </div>
          )}
        </Container>
      </section>

      {/* Stays, guides, getting there */}
      <section aria-label={d.practical} className="bg-sky-950 py-20 text-felt-50 sm:py-28" data-header-overlay>
        <Container className="grid gap-16 lg:grid-cols-3 lg:gap-12">
          {stays.size > 0 && (
            <div>
              <h2 className="flex items-center gap-3 font-display text-3xl font-light">
                <BedDouble aria-hidden className="size-5 text-[var(--dest-accent)]" />
                {d.stays}
              </h2>
              <ul className="mt-8 space-y-6">
                {[...stays.values()].slice(0, 4).map((stay) => (
                  <li key={`${stay.kind}-${stay.name}`} className="border-t border-white/10 pt-5">
                    <p className="text-[0.6875rem] font-semibold tracking-[0.18em] text-sky-300 uppercase">{t.labels.accommodation[stay.kind]}</p>
                    <p className="mt-2 font-display text-xl">{stay.name}</p>
                    <p className="mt-1 text-sm leading-relaxed text-sky-200">{stay.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <h2 className="flex items-center gap-3 font-display text-3xl font-light">
              <UserRound aria-hidden className="size-5 text-[var(--dest-accent)]" />
              {d.guides}
            </h2>
            <p className="mt-8 border-t border-white/10 pt-5 leading-relaxed text-sky-100">{d.guidesBody}</p>
            {guide && (
              <>
                <h3 className="mt-12 flex items-center gap-3 font-display text-3xl font-light">
                  <Navigation aria-hidden className="size-5 text-[var(--dest-accent)]" />
                  {d.gettingThere}
                </h3>
                <ul className="mt-8 space-y-4">
                  {guide.gettingThere.map((line) => (
                    <li key={line} className="border-t border-white/10 pt-4 text-sm leading-relaxed text-sky-100">
                      {line}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
          {guide && (
            <div>
              <h2 className="flex items-center gap-3 font-display text-3xl font-light">
                <Compass aria-hidden className="size-5 text-[var(--dest-accent)]" />
                {d.practical}
              </h2>
              <dl className="mt-8 space-y-6">
                {guide.practical.map((item) => (
                  <div key={item.label} className="border-t border-white/10 pt-5">
                    <dt className="text-[0.6875rem] font-semibold tracking-[0.18em] text-sky-300 uppercase">{item.label}</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-sky-100">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </Container>
      </section>

      <CtaBanner
        eyebrow={destination.region}
        title={format(d.planCta, { name: destination.name })}
        description={t.journey.planner.body}
        image={destination.gallery[1] ?? destination.image}
        primary={{ label: t.journey.planner.sendToPlanner, href: `${routes.tripPlanner}?destination=${slug}` }}
        secondary={{ label: format(d.requestCta, { name: destination.name }), href: `${routes.contact}?destination=${slug}` }}
      />

      <JsonLd data={breadcrumbJsonLd(locale, breadcrumbs)} />
    </div>
  );
}
