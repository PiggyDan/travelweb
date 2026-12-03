import { Check, Info, ShieldCheck, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { RentalRequestForm } from "@/components/forms/rental-request-form";
import { vehicleFacts } from "@/components/rental/vehicle-card";
import { PageHero } from "@/components/shared/page-hero";
import { Price } from "@/components/shared/price";
import { Container } from "@/components/ui/container";
import { getRental } from "@/data/rental";
import { getTx } from "@/i18n/server";
import { resolveLocale } from "@/lib/locale-params";
import { buildPageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";

function findVehicle(slug: string) {
  const rental = getRental();
  const vehicle = rental?.vehicles.find((v) => v.slug === slug);
  return rental && vehicle ? { rental, vehicle } : null;
}

export async function generateMetadata({ params }: PageProps<"/[locale]/transfers/self-drive/[slug]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const found = findVehicle((await params).slug);
  if (!found) return {};
  const tx = await getTx();
  const { vehicle } = found;
  return buildPageMetadata({
    locale,
    path: routes.rentalVehicle(vehicle.slug),
    title: `${vehicle.name} · ${tx("Self-drive rental in Mongolia")}`,
    description: tx("Rent this vehicle and drive Mongolia yourself. Serviced in our own garage, with breakdown help. Request it online; nothing is charged until you agree."),
  });
}

/**
 * One self-drive vehicle: photos, facts, price, rules and the request form. Exists only when
 * src/data/rental.ts holds real vehicles; a request is confirmed by staff, nothing is charged online.
 */
export default async function RentalVehiclePage({ params }: PageProps<"/[locale]/transfers/self-drive/[slug]">) {
  await resolveLocale(params);
  const found = findVehicle((await params).slug);
  if (!found) notFound();
  const tx = await getTx();
  const { rental, vehicle } = found;
  const { terms } = rental;
  const cover = vehicle.photos[0];

  const rules = [
    { title: tx("Driver"), body: `${tx("At least")} ${terms.minAge}. ${tx(terms.licence)}` },
    { title: tx("Where you can drive"), body: tx(terms.area) },
    { title: tx("Distance"), body: tx(terms.mileage) },
    { title: tx("Insurance"), body: tx(terms.insurance) },
  ];

  return (
    <>
      <PageHero translated eyebrow={tx("Self-drive rental")} title={vehicle.name} description={vehicle.year ? `${vehicle.year}` : undefined} image={cover ?? vehicle.photos[0]!} />

      <section className="py-16 sm:py-20">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {vehicle.photos.length > 1 && (
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {vehicle.photos.map((photo) => (
                  <li key={photo.src} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sand-100">
                    <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover" />
                  </li>
                ))}
              </ul>
            )}

            <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {vehicleFacts(vehicle, tx).map(({ Icon, label }) => (
                <li key={label} className="rounded-2xl bg-felt-50 p-5 text-sm text-sky-950 ring-1 ring-sand-200">
                  <Icon aria-hidden className="mb-3 size-5 text-copper-600" strokeWidth={1.5} />
                  {label}
                </li>
              ))}
            </ul>

            {vehicle.features.length > 0 && (
              <>
                <h2 className="mt-14 eyebrow text-copper-600">{tx("Included")}</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {vehicle.features.map((f) => (
                    <li key={f} className="flex gap-3 text-charcoal-600">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-copper-600" /> {tx(f)}
                    </li>
                  ))}
                </ul>
              </>
            )}

            <h2 className="mt-14 eyebrow text-copper-600">{tx("Good to know")}</h2>
            <dl className="mt-5 divide-y divide-sand-200 rounded-2xl bg-felt-50 ring-1 ring-sand-200">
              {rules.map((r) => (
                <div key={r.title} className="grid gap-1 p-5 sm:grid-cols-3">
                  <dt className="font-semibold text-sky-950">{r.title}</dt>
                  <dd className="text-charcoal-600 sm:col-span-2">{r.body}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 flex gap-3 text-charcoal-600">
              <Wrench aria-hidden className="mt-0.5 size-4 shrink-0 text-copper-600" /> {tx(terms.breakdown)}
            </p>
            {terms.notes.map((n) => (
              <p key={n} className="mt-3 flex gap-3 text-sm text-charcoal-600">
                <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-copper-600" /> {tx(n)}
              </p>
            ))}

            <h2 className="mt-16 mb-8 font-display text-4xl font-light text-sky-950">{tx("Request this vehicle")}</h2>
            <RentalRequestForm
              vehicles={rental.vehicles.map((v) => ({ slug: v.slug, name: v.name, pricePerDayUsd: v.pricePerDayUsd, longRental: v.longRental }))}
              pickup={terms.pickup.map((o) => ({ ...o, labelEn: o.label, label: tx(o.label) }))}
              extras={terms.extras.map((o) => ({ ...o, labelEn: o.label, label: tx(o.label) }))}
              minAge={terms.minAge}
              defaultVehicle={vehicle.slug}
            />
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="rounded-[1.75rem] bg-sky-950 p-7 text-felt-50 lg:sticky lg:top-28">
              <p className="eyebrow text-copper-300">{tx("Price")}</p>
              <p className="mt-4 font-display text-4xl">
                <Price usd={vehicle.pricePerDayUsd} />
                <span className="text-base text-sky-200"> / {tx("day")}</span>
              </p>
              {vehicle.longRental && (
                <p className="mt-2 text-sm text-sky-100">
                  <Price usd={vehicle.longRental.pricePerDayUsd} /> / {tx("day")} {tx("from")} {vehicle.longRental.fromDays} {tx("days")}
                </p>
              )}
              {vehicle.depositUsd !== undefined && (
                <p className="mt-5 flex gap-2 text-sm text-sky-100">
                  <ShieldCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-copper-300" />
                  <span>
                    {tx("Refundable deposit")}: <Price usd={vehicle.depositUsd} />
                  </span>
                </p>
              )}
              <p className="mt-5 text-xs leading-relaxed text-sky-200">
                {tx("Nothing is charged online: we confirm the vehicle, the price and the deposit by email.")}
              </p>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
