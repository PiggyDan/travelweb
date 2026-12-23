import { useEffect, useMemo, useState } from "react";
import { buildDrive, decodePolyline, orient, roadFile, sameRoad, type Drive, type LonLat } from "@/lib/journey/drive";
import { PICKUP } from "@/data/rental-pickup";
import type { JourneyPlace, PlanLeg, Stop } from "@/types/journey";

/** Detailed roads already fetched this visit (null: none usable, keep the API's line). */
const cache = new Map<string, LonLat[] | null>();

async function loadRoad(file: string): Promise<LonLat[] | null> {
  try {
    const response = await fetch(file);
    if (response.status === 404) return null;
    if (!response.ok) return Promise.reject(new Error(`Road ${response.status}`));
    return decodePolyline((await response.text()).trim());
  } catch {
    return null;
  }
}

/** Each leg with the best road line there is for it, running in the direction of travel. */
export function useRoads(places: JourneyPlace[], legs: PlanLeg[]): PlanLeg[] {
  const [version, setVersion] = useState(0);
  useEffect(() => {
    let live = true;
    const wanted = new Set(legs.filter((l) => l.geometry && l.fromSlug !== l.toSlug).map((l) => roadFile(l.fromSlug, l.toSlug)));
    const missing = [...wanted].filter((f) => !cache.has(f));
    if (missing.length) {
      void Promise.all(missing.map(async (f) => cache.set(f, await loadRoad(f)))).then(() => live && setVersion((v) => v + 1));
    }
    return () => {
      live = false;
    };
  }, [legs]);

  return useMemo(() => {
    void version; // the cache has filled
    const at = new Map(places.map((p) => [p.slug, [p.lon, p.lat] as LonLat]));
    return legs.map((leg) => {
      const from = at.get(leg.fromSlug);
      const to = at.get(leg.toSlug);
      const api = leg.geometry;
      if (!api || api.length < 2 || !from || !to) return leg;
      const detail = cache.get(roadFile(leg.fromSlug, leg.toSlug));
      return { ...leg, geometry: orient(detail && sameRoad(detail, api, leg.distanceKm) ? detail : api, from, to) };
    });
  }, [places, legs, version]);
}

/** The road from where rentals are collected to the first stop. */
export interface PickupRoad {
  toSlug: string;
  km: number;
  coords: LonLat[];
}
const pickups = new Map<string, PickupRoad | null>();

async function loadPickup(slug: string): Promise<PickupRoad | null> {
  try {
    const response = await fetch(`/journey/pickup/${slug}.txt`);
    if (!response.ok) return null;
    const [km, line] = (await response.text()).trim().split("\n");
    return Number(km) > 0 && line ? { toSlug: slug, km: Number(km), coords: decodePolyline(line) } : null;
  } catch {
    return null;
  }
}

/** For a rental, the road from the garage to the first stop: undefined while loading, null when there is none. */
export function usePickup(slug: string | null): PickupRoad | null | undefined {
  const [, setVersion] = useState(0);
  useEffect(() => {
    if (!slug || pickups.has(slug)) return;
    let live = true;
    void loadPickup(slug).then((road) => {
      pickups.set(slug, road);
      if (live) setVersion((v) => v + 1);
    });
    return () => {
      live = false;
    };
  }, [slug]);
  return slug ? pickups.get(slug) : null;
}

/** The drive for the current journey, or null while there is none (or the plan is still catching up). */
export function useDrive(stops: Stop[], legs: PlanLeg[], pickup: PickupRoad | null | undefined): { drive: Drive | null; key: string } {
  const key = `${pickup ? `${PICKUP.slug}>` : ""}${stops.map((s) => s.slug).join(">")}`;
  const drive = useMemo(() => {
    if (pickup === undefined) return null;
    const slugs = key.split(">").slice(pickup ? 1 : 0);
    const current = (legs.length > 0 || pickup) && slugs.length === legs.length + 1 && legs.every((l, i) => l.fromSlug === slugs[i] && l.toSlug === slugs[i + 1]);
    if (!current) return null;
    return buildDrive([
      // Slower than the open road, so the city can be seen.
      ...(pickup ? [{ index: -1, fromSlug: PICKUP.slug, toSlug: pickup.toSlug, distanceKm: pickup.km, coords: pickup.coords, moveS: Math.min(45, 10 + pickup.km * 0.8) }] : []),
      ...legs.map((l) => ({ index: l.index, fromSlug: l.fromSlug, toSlug: l.toSlug, distanceKm: l.distanceKm, coords: l.geometry })),
    ]);
  }, [key, legs, pickup]);
  return { drive, key };
}
