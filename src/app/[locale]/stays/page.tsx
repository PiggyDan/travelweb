import { ArrowRight, BedDouble, Users } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { LocaleLink } from "@/components/shared/locale-link";
import { PageHero } from "@/components/shared/page-hero";
import { Price } from "@/components/shared/price";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { format } from "@/i18n/format";
import { getDictionary } from "@/i18n/server";
import { INTL_LOCALES } from "@/lib/i18n";
import { resolveLocale } from "@/lib/locale-params";
import { buildPageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";
import { firstParam, formatDate } from "@/lib/utils";
import { getGuestHouse, getPageImages } from "@/services/content-service";
import { getTourBySlug, getTourSlugs } from "@/services/tour-service";
import type { ImageAsset } from "@/types/common";
import type { AccommodationKind } from "@/types/tour";

const COUNTRY_KINDS = ["ger-camp", "nomad-family", "tent"] as const satisfies readonly AccommodationKind[];

export async function generateMetadata({ params }: PageProps<"/[locale]/stays">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getDictionary(locale);
  return buildPageMetadata({ locale, path: routes.stays, title: t.stays.title, description: t.stays.body });
}

export default async function StaysPage({ params, searchParams }: PageProps<"/[locale]/stays">) {
  const locale = await resolveLocale(params);
  const t = await getDictionary(locale);
  const s = t.stays;
  const query = await searchParams;
  const date = firstParam(query.date)?.match(/^\d{4}-\d{2}-\d{2}$/)?.[0];
  const nights = Math.min(Math.max(Number(firstParam(query.nights)) || 2, 1), 30);
  const guests = Math.min(Math.max(Number(firstParam(query.guests)) || 2, 1), 16);

  const [house, images, slugs] = await Promise.all([getGuestHouse(), getPageImages(), getTourSlugs()]);
  const tours = (await Promise.all(slugs.map((slug) => getTourBySlug(slug)))).filter((tour) => tour !== null);

  // Countryside stays are real: every kind listed here appears in at least one tour itinerary.
  const country = COUNTRY_KINDS.map((kind) => {
    const withKind = tours.filter((tour) => tour.accommodations.some((a) => a.kind === kind));
    const image: ImageAsset | undefined =
      kind === "ger-camp" ? images.gobiGerCamp : kind === "nomad-family" ? images.partners : images.altaiCamp;
    return { kind, tours: withKind, image };
  }).filter((entry) => entry.tours.length > 0);

  const cheapest = Math.min(...house.rooms.map((room) => room.priceFrom.amount));

  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} description={s.body} image={house.heroImage} />

      <section aria-labelledby="city-stays" className="py-20 sm:py-28">
        <Container>
          {date && (
            <p className="mb-10 inline-flex rounded-full bg-sand-100 px-5 py-2 text-sm text-sky-950">
              {format(s.searchSummary, { date: formatDate(date, undefined, INTL_LOCALES[locale]), nights, guests })}
            </p>
          )}
          <h2 id="city-stays" className="eyebrow text-copper-600">
            {s.cityTitle}
          </h2>
          <div className="mt-8 grid gap-10 overflow-hidden rounded-[2rem] bg-felt-50 ring-1 ring-sand-200 lg:grid-cols-12 lg:gap-0">
            <div className="relative aspect-[4/3] lg:col-span-6 lg:aspect-auto">
              <Image src={house.heroImage.src} alt={house.heroImage.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="p-6 sm:p-10 lg:col-span-6">
              <p className="font-display text-4xl font-light text-sky-950">{house.name}</p>
              <p className="mt-2 text-sm text-charcoal-500">{house.address}</p>
              <p className="mt-6 leading-relaxed text-charcoal-600">{house.intro[0]}</p>
              <ul className="mt-8 divide-y divide-sand-200 border-y border-sand-200">
                {house.rooms.map((room) => (
                  <li key={room.id} className="flex items-center justify-between gap-4 py-4">
                    <span>
                      <span className="flex items-center gap-2 font-semibold text-sky-950">
                        <BedDouble aria-hidden className="size-4 text-copper-600" />
                        {room.name}
                      </span>
                      <span className="mt-1 flex items-center gap-1.5 text-xs text-charcoal-500">
                        <Users aria-hidden className="size-3.5" />
                        {format(s.sleeps, { count: room.sleeps })}
                      </span>
                    </span>
                    <span className="text-right text-sm text-charcoal-600">
                      <Price usd={room.priceFrom.amount} className="font-display text-xl text-sky-950" /> <span className="text-xs">{s.perNight}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-copper-700">{t.common.placeholder}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink href={`${routes.book({ kind: "stay", item: "steppeum-guest-house", date, adults: guests })}&nights=${nights}`} variant="dark">
                  {s.requestStay}
                </ButtonLink>
                <p className="text-sm text-charcoal-500">
                  {s.roomsFrom} <Price usd={cheapest} /> {s.perNight}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="country-stays" className="bg-sand-50 py-20 sm:py-28">
        <Container>
          <div className="max-w-2xl">
            <h2 id="country-stays" className="font-display text-4xl font-light text-sky-950 sm:text-5xl">
              {s.countryTitle}
            </h2>
            <p className="mt-5 leading-relaxed text-charcoal-600">{s.countryBody}</p>
          </div>
          <ul className="mt-14 grid gap-8 md:grid-cols-3">
            {country.map(({ kind, tours: list, image }, index) => (
              <Reveal as="li" key={kind} delay={index * 0.08}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem]">
                  {image && <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />}
                </div>
                <p className="mt-6 font-display text-3xl font-light text-sky-950">{s.kinds[kind].title}</p>
                <p className="mt-2 leading-relaxed text-charcoal-600">{s.kinds[kind].body}</p>
                <p className="mt-6 text-[0.6875rem] font-semibold tracking-[0.18em] text-charcoal-500 uppercase">
                  {format(s.foundIn, { count: list.length })}
                </p>
                <ul className="mt-3 space-y-1">
                  {list.slice(0, 4).map((tour) => (
                    <li key={tour.slug}>
                      <LocaleLink href={routes.tour(tour.slug)} className="group inline-flex items-center gap-2 text-sm text-sky-950 underline-offset-4 hover:underline">
                        {tour.title}
                        <ArrowRight aria-hidden className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                      </LocaleLink>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container className="flex flex-col items-start justify-between gap-8 rounded-[2rem] bg-sky-950 p-8 text-felt-50 sm:p-12 lg:flex-row lg:items-center">
          <div>
            <p className="font-display text-3xl font-light sm:text-4xl">{s.partnerTitle}</p>
            <p className="mt-3 text-sky-200">{s.partnerBody}</p>
          </div>
          <ButtonLink href={`${routes.partners}#apply`} variant="light">
            {s.partnerCta}
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
