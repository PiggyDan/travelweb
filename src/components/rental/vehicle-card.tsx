import { Cog, Fuel, Mountain, Users } from "lucide-react";
import Image from "next/image";
import { LocaleLink } from "@/components/shared/locale-link";
import { Price } from "@/components/shared/price";
import type { RentalVehicle } from "@/data/rental";
import type { Tx } from "@/i18n/ui";
import { routes } from "@/lib/routes";

/** The short facts about a vehicle: seats, 4x4, fuel, gearbox. */
export function vehicleFacts(v: RentalVehicle, tx: Tx) {
  return [
    { Icon: Users, label: `${v.seats} ${tx("seats")}` },
    { Icon: Mountain, label: v.fourByFour ? tx("4x4") : tx("2-wheel drive") },
    { Icon: Fuel, label: tx(v.fuel === "petrol" ? "Petrol" : v.fuel === "diesel" ? "Diesel" : v.fuel === "hybrid" ? "Hybrid" : "Electric") },
    { Icon: Cog, label: tx(v.transmission === "manual" ? "Manual" : "Automatic") },
  ];
}

export function VehicleCard({ vehicle, tx }: { vehicle: RentalVehicle; tx: Tx }) {
  const cover = vehicle.photos[0];
  return (
    <LocaleLink
      href={routes.rentalVehicle(vehicle.slug)}
      className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-felt-50 ring-1 ring-sand-200 transition-shadow hover:shadow-lg"
    >
      {cover && (
        <div className="relative aspect-[4/3] overflow-hidden bg-sand-100">
          <Image src={cover.src} alt={cover.alt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-7">
        <p className="font-display text-2xl text-sky-950">
          {vehicle.name}
          {vehicle.year ? <span className="text-charcoal-500"> · {vehicle.year}</span> : null}
        </p>
        <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-charcoal-600">
          {vehicleFacts(vehicle, tx).map(({ Icon, label }) => (
            <li key={label} className="flex items-center gap-2">
              <Icon aria-hidden className="size-4 text-copper-600" strokeWidth={1.5} /> {label}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-baseline justify-between gap-4 pt-6">
          <span className="text-xs font-semibold tracking-[0.14em] text-charcoal-500 uppercase">{tx("From")}</span>
          <span className="font-display text-2xl text-sky-950">
            <Price usd={vehicle.longRental?.pricePerDayUsd ?? vehicle.pricePerDayUsd} />
            <span className="text-sm text-charcoal-500"> / {tx("day")}</span>
          </span>
        </div>
      </div>
    </LocaleLink>
  );
}
