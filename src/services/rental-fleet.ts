import "server-only";
import { images, type ImageKey } from "@/data/images";
import type { ImageAsset } from "@/types/common";

/**
 * The self-drive rental fleet with estimated prices per day (backend `GET /api/journey/rentals`, the same list
 * the Journey Builder prices from, so a price is changed in one place: Admin → Journeys → Rates). Prices are
 * the owner's maximum per day, in US dollars at the Bank of Mongolia rate. Cached for 5 minutes; if the backend
 * can't be reached the page shows its early-request form instead.
 */
const BACKEND = (process.env.BACKEND_URL ?? "http://127.0.0.1:8000").replace(/\/+$/, "");

export interface FleetVehicle {
  id: number;
  name: string;
  vehicleClass: "car" | "suv" | "4x4";
  seats: number;
  pricePerDay: number | null;
}

export async function rentalFleet(): Promise<FleetVehicle[]> {
  try {
    const res = await fetch(`${BACKEND}/api/journey/rentals`, { next: { revalidate: 300 }, signal: AbortSignal.timeout(4000) });
    return res.ok ? ((await res.json()) as FleetVehicle[]) : [];
  } catch {
    return [];
  }
}

/** A plain description of the vehicle type for the price list. */
export function fleetKind(v: FleetVehicle): string {
  if (v.vehicleClass === "4x4") return "4×4 SUV";
  if (v.seats >= 20) return "Bus";
  if (v.seats >= 10) return "Minibus";
  return "Minivan";
}

/** A photo of the same model (not the actual vehicle), matched on the vehicle's name. */
const PHOTOS: [RegExp, ImageKey][] = [
  [/land cruiser/i, "rentalLandCruiser200"],
  [/lexus/i, "rentalLexusLx"],
  [/musso/i, "rentalMusso"],
  [/alphard/i, "rentalAlphard"],
  [/hiace/i, "rentalHiace"],
  [/starex/i, "rentalStarex"],
  [/bus/i, "rentalCoachBus"],
];

export function fleetPhoto(v: FleetVehicle): ImageAsset | null {
  const key = PHOTOS.find(([re]) => re.test(v.name))?.[1];
  return key ? images[key] : null;
}
