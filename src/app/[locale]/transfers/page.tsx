import { CarFront, Info, PlaneLanding, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { BookingRequestForm } from "@/components/booking/booking-request-form";
import { RentalRequestForm } from "@/components/forms/rental-request-form";
import { LocaleLink } from "@/components/shared/locale-link";
import { VehicleCard } from "@/components/rental/vehicle-card";
import { PageHero } from "@/components/shared/page-hero";
import { buttonClasses } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { getRental } from "@/data/rental";
import { getDictionary, getTx } from "@/i18n/server";
import { resolveLocale } from "@/lib/locale-params";
import { buildPageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";
import { firstParam } from "@/lib/utils";
import { getPageImages } from "@/services/content-service";
import { fleetKind, fleetPhoto, rentalFleet } from "@/services/rental-fleet";

const ROUTES = ["airport-city", "city-airport", "city-terelj"] as const;
const RENTAL_INTRO =
  "Be met at the airport and driven by our team, or take the wheel yourself in a vehicle serviced by our own garage.";
const RENTAL_SOON_INTRO =
  "Be met at the airport and driven by our team. Self-drive rental, with vehicles serviced in our own garage, is coming soon.";

export async function generateMetadata({ params }: PageProps<"/[locale]/transfers">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getDictionary(locale);
  const tx = await getTx();
  return buildPageMetadata({
    locale,
    path: routes.transfers,
    title: `${tx("Getting around Mongolia")}: ${t.transfers.title}`,
    description: tx(getRental() || (await rentalFleet()).length ? RENTAL_INTRO : RENTAL_SOON_INTRO),
  });
}

export default async function TransfersPage({ params, searchParams }: PageProps<"/[locale]/transfers">) {
  const locale = await resolveLocale(params);
  const t = await getDictionary(locale);
  const tr = t.transfers;
  const query = await searchParams;
  const route = ROUTES.find((r) => r === firstParam(query.route));
  const date = firstParam(query.date)?.match(/^\d{4}-\d{2}-\d{2}$/)?.[0];
  const passengers = Number(firstParam(query.passengers)) || undefined;
  const images = await getPageImages();
  // The self-drive section appears only once there are real vehicles (src/data/rental.ts).
  const rental = getRental();
  // Until the full vehicle pages exist, the fleet and its daily prices come from the backend.
  const fleet = rental ? [] : (await rentalFleet()).filter((v) => v.pricePerDay != null);
  const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  const tx = await getTx();
  // The hero buttons switch between the two halves of the page in place (no scrolling).
  const selfDrive = firstParam(query.mode) === "self-drive";
  const tabs = [
    { href: routes.transfers, active: !selfDrive, Icon: PlaneLanding, label: tx("With a driver") },
    { href: `${routes.transfers}?mode=self-drive`, active: selfDrive, Icon: CarFront, label: tx("Drive yourself") },
  ];

  return (
    <>
      <PageHero translated eyebrow={tr.eyebrow} title={tx("Getting around Mongolia")} description={tx(rental || fleet.length ? RENTAL_INTRO : RENTAL_SOON_INTRO)} image={images.journeySky}>
        <nav aria-label={tx("Getting around Mongolia")} className="mt-8 flex flex-wrap gap-3">
          {tabs.map(({ href, active, Icon, label }) => (
            <LocaleLink
              key={href}
              href={href}
              scroll={false}
              replace
              aria-current={active ? "page" : undefined}
              className={buttonClasses(active ? "light" : "outline-light", "md")}
            >
              <Icon aria-hidden className="size-4" /> {label}
            </LocaleLink>
          ))}
        </nav>
      </PageHero>

      {!selfDrive && (
        <>
      <section aria-labelledby="routes-title" className="py-20 sm:py-24">
        <Container>
          <h2 id="routes-title" className="eyebrow text-copper-600">
            {tr.routesTitle}
          </h2>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-[1.75rem] bg-sand-200 md:grid-cols-3">
            {ROUTES.map((key, index) => (
              <Reveal as="li" key={key} delay={index * 0.06} className="bg-felt-50 p-8">
                <PlaneLanding aria-hidden className="size-5 text-copper-600" strokeWidth={1.5} />
                <p className="mt-6 font-display text-2xl text-sky-950">{tr.routes[key].title}</p>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-600">{tr.routes[key].body}</p>
                <p className="mt-6 text-xs font-semibold tracking-[0.14em] text-charcoal-500 uppercase">{tr.priceOnRequest}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="transfer-form" className="pb-24 sm:pb-32">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="transfer-form" className="mb-10 font-display text-4xl font-light text-sky-950">
              {tr.formTitle}
            </h2>
            <BookingRequestForm
              kind="transfer"
              item={{ slug: "airport-transfer", title: t.booking.kinds.transfer, partnerSlug: "steppeum-tour" }}
              defaults={{ route, date, adults: passengers }}
            />
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="rounded-[1.75rem] bg-sky-950 p-7 text-felt-50 lg:sticky lg:top-28">
              <h2 className="eyebrow text-copper-300">{tr.factsTitle}</h2>
              <ul className="mt-6 space-y-5">
                {tr.facts.map((fact) => (
                  <li key={fact} className="flex gap-3 text-sm leading-relaxed text-sky-100">
                    <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-copper-300" />
                    {fact}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </Container>
      </section>
        </>
      )}
      {selfDrive && (
      <section id="self-drive" aria-labelledby="self-drive-title" className="py-20 sm:py-24">
        <Container>
          <p className="eyebrow text-copper-600">{tx("Drive yourself")}</p>
          <h2 id="self-drive-title" className="mt-4 max-w-3xl font-display text-4xl font-light text-sky-950 sm:text-5xl">
            {rental || fleet.length ? tx("Self-drive vehicles, serviced in our own garage") : tx("Self-drive rental, coming soon")}
          </h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-charcoal-600">
            {tx("Every vehicle is maintained by JK Mechanic, our family garage in Ulaanbaatar, and comes with breakdown help wherever you are.")}
            {rental || fleet.length ? null : <> {tx("Send us your dates now and we'll contact you as soon as booking opens.")}</>}
          </p>
          {rental ? (
            <>
              <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {rental.vehicles.map((v) => (
                  <li key={v.slug}>
                    <VehicleCard vehicle={v} tx={tx} />
                  </li>
                ))}
              </ul>
              <ul className="mt-10 grid gap-4 text-sm text-charcoal-600 sm:grid-cols-3">
                <li className="flex gap-3">
                  <Wrench aria-hidden className="mt-0.5 size-4 shrink-0 text-copper-600" /> {tx(rental.terms.breakdown)}
                </li>
                <li className="flex gap-3">
                  <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-copper-600" />
                  {tx("Drivers from")} {rental.terms.minAge}. {tx(rental.terms.licence)}
                </li>
                <li className="flex gap-3">
                  <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-copper-600" /> {tx("Nothing is charged online: we confirm the vehicle, the price and the deposit by email.")}
                </li>
              </ul>
            </>
          ) : fleet.length ? (
            <>
              <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {fleet.map((v) => {
                  const photo = fleetPhoto(v);
                  return (
                  <li key={v.id} className="flex flex-col overflow-hidden rounded-[1.5rem] bg-felt-50 ring-1 ring-sand-200">
                    {photo ? (
                      <figure className="relative aspect-[16/10] bg-sand-100">
                        <Image src={photo.src} alt={tx(photo.alt)} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-3 pt-6 pb-1.5 text-[0.625rem] leading-tight text-white/90">
                          {tx("Same model shown, not our vehicle.")}{" "}
                          {photo.credit && (
                            <a href={photo.credit.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                              {photo.credit.author}, {photo.credit.license}
                            </a>
                          )}
                        </figcaption>
                      </figure>
                    ) : null}
                    <div className="flex flex-1 flex-col p-6">
                    {!photo && <CarFront aria-hidden className="size-6 text-copper-600" strokeWidth={1.5} />}
                    <p className={photo ? "font-display text-xl text-sky-950" : "mt-4 font-display text-xl text-sky-950"}>{v.name}</p>
                    <p className="mt-1 text-sm text-charcoal-600">
                      {tx(fleetKind(v))} · {v.seats} {tx("seats")}
                    </p>
                    <p className="mt-auto pt-5">
                      <span className="text-xs text-charcoal-500">{tx("up to")}</span>{" "}
                      <span className="font-display text-2xl text-sky-950">{usd.format(v.pricePerDay ?? 0)}</span>{" "}
                      <span className="text-sm text-charcoal-600">{tx("per day")}</span>
                    </p>
                    </div>
                  </li>
                  );
                })}
              </ul>
              <p className="mt-5 max-w-3xl text-sm text-charcoal-600">
                {tx("Prices are per day and the most a vehicle costs; we confirm the exact price for your dates. Fuel is not included.")}{" "}
                <LocaleLink href={routes.buildTrip} className="font-semibold text-sky-800 underline">{tx("Plan a road trip with a rental")}</LocaleLink>
              </p>
              <div className="mt-14 grid gap-14 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h3 className="mb-8 font-display text-3xl font-light text-sky-950">{tx("Request a vehicle")}</h3>
                  <RentalRequestForm
                    vehicles={fleet.map((v) => ({ slug: `fleet-${v.id}`, name: v.name, pricePerDayUsd: v.pricePerDay ?? 0 }))}
                    pickup={[]}
                    extras={[]}
                    minAge={18}
                  />
                </div>
                <aside className="lg:col-span-4 lg:col-start-9">
                  <ul className="space-y-5 rounded-[1.75rem] bg-felt-50 p-7 text-sm text-charcoal-600 ring-1 ring-sand-200">
                    <li className="flex gap-3">
                      <Wrench aria-hidden className="mt-0.5 size-4 shrink-0 text-copper-600" /> {tx("Serviced in our own garage, with breakdown help.")}
                    </li>
                    <li className="flex gap-3">
                      <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-copper-600" /> {tx("Nothing is charged online: we confirm the vehicle, the price and the deposit by email.")}
                    </li>
                  </ul>
                </aside>
              </div>
            </>
          ) : (
            <div className="mt-12 grid gap-14 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <RentalRequestForm vehicles={[]} pickup={[]} extras={[]} minAge={18} />
              </div>
              <aside className="lg:col-span-4 lg:col-start-9">
                <ul className="space-y-5 rounded-[1.75rem] bg-felt-50 p-7 text-sm text-charcoal-600 ring-1 ring-sand-200">
                  <li className="flex gap-3">
                    <Wrench aria-hidden className="mt-0.5 size-4 shrink-0 text-copper-600" /> {tx("Serviced in our own garage, with breakdown help.")}
                  </li>
                  <li className="flex gap-3">
                    <CarFront aria-hidden className="mt-0.5 size-4 shrink-0 text-copper-600" /> {tx("Vehicles, prices and rules will be listed here when booking opens.")}
                  </li>
                  <li className="flex gap-3">
                    <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-copper-600" /> {tx("Sending your dates is free and commits you to nothing.")}
                  </li>
                </ul>
              </aside>
            </div>
          )}
        </Container>
      </section>
      )}
    </>
  );
}
