/**
 * The geometry and timing behind the Journey Builder's moving vehicle. Pure functions with no runtime
 * imports, so they run in the browser and under `node --test`.
 *
 * The vehicle only ever moves along road coordinates from the routing engine. A leg without them is left
 * out of the drive (and reported in `skipped`), never replaced by a straight line. Distances shown to the
 * traveller are the plan's own; the animation's pace is presentation only and never shown as a travel time.
 */

export type LonLat = [number, number];

export interface RoadPath {
  coords: LonLat[];
  /** Kilometres along the line at each coordinate. */
  cum: number[];
  lengthKm: number;
}

export interface DriveLegInput {
  index: number;
  fromSlug: string;
  toSlug: string;
  /** The plan's distance for this leg. */
  distanceKm: number | null;
  /** Road coordinates, already running from → to. */
  coords: LonLat[] | null;
  /** Seconds to drive it at 1×, when the usual pace doesn't suit. */
  moveS?: number;
}

export interface DriveLeg {
  /** Index of the leg in the plan; it leaves stop `index` and reaches stop `index + 1`. -1: from the vehicle pick-up. */
  index: number;
  fromSlug: string;
  toSlug: string;
  km: number;
  path: RoadPath;
  /** Plan kilometres driven before this leg. */
  startKm: number;
  /** Animation clock (seconds at 1×): when this leg starts, how long it moves, and the pause after it. */
  startS: number;
  moveS: number;
  dwellS: number;
}

export interface Drive {
  legs: DriveLeg[];
  totalKm: number;
  totalS: number;
  skipped: { fromSlug: string; toSlug: string }[];
}

export interface DrivePosition {
  /** Position in `drive.legs`. */
  leg: number;
  /** Kilometres along that leg's road line. */
  along: number;
  /** Plan kilometres since the start of the journey. */
  km: number;
  /** True while waiting at the end of the leg. */
  arrived: boolean;
}

const DWELL_S = 2.8;
/** Share of a leg's time spent pulling away, and again slowing down. */
const RAMP = 0.12;
const KM_PER_DEG = 111.195;
const rad = Math.PI / 180;

/** Local flat-earth distance: accurate to well under 0.1% between neighbouring road points. */
export function segmentKm(a: LonLat, b: LonLat): number {
  const dx = (b[0] - a[0]) * Math.cos(((a[1] + b[1]) / 2) * rad);
  return Math.hypot(dx, b[1] - a[1]) * KM_PER_DEG;
}

const valid = (p: unknown): p is LonLat =>
  Array.isArray(p) && Number.isFinite(p[0]) && Number.isFinite(p[1]) && Math.abs(p[0]) <= 180 && Math.abs(p[1]) <= 90;

/** Null when the line can't be driven: missing, corrupt, or without length. */
export function buildPath(coords: LonLat[] | null | undefined): RoadPath | null {
  if (!Array.isArray(coords) || !coords.every(valid)) return null;
  const line: LonLat[] = [];
  const cum: number[] = [];
  let km = 0;
  for (const p of coords) {
    const prev = line.at(-1);
    if (prev) {
      const d = segmentKm(prev, p);
      if (d === 0) continue;
      km += d;
    }
    line.push([p[0], p[1]]);
    cum.push(km);
  }
  return line.length > 1 && km > 0.05 ? { coords: line, cum, lengthKm: km } : null;
}

/** Routes are stored once per pair of places; returns the line running from `from` to `to`. */
export function orient(coords: LonLat[], from: LonLat, to: LonLat): LonLat[] {
  return segmentKm(coords[0], from) > segmentKm(coords[0], to) ? [...coords].reverse() : coords;
}

/** Index of the last coordinate at or before `km`. */
export function indexAt(path: RoadPath, km: number): number {
  let lo = 0;
  let hi = path.cum.length - 2;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (path.cum[mid] <= km) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

export function pointAt(path: RoadPath, km: number): LonLat {
  const d = Math.max(0, Math.min(path.lengthKm, km));
  const i = indexAt(path, d);
  const f = (d - path.cum[i]) / (path.cum[i + 1] - path.cum[i]);
  const [a, b] = [path.coords[i], path.coords[i + 1]];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
}

/** Compass bearing, degrees clockwise from north. */
export function bearing(a: LonLat, b: LonLat): number {
  const dx = (b[0] - a[0]) * Math.cos(((a[1] + b[1]) / 2) * rad);
  return (Math.atan2(dx, b[1] - a[1]) / rad + 360) % 360;
}

/**
 * Direction of travel, from the road `reachKm` behind to `reachKm` ahead. A reach of about the vehicle's
 * own (on-screen) half length turns it through bends the way a real wheelbase would.
 */
export function headingAt(path: RoadPath, km: number, reachKm: number): number {
  const reach = Math.max(0.005, Math.min(reachKm, path.lengthKm / 2));
  const a = pointAt(path, km - reach);
  const b = pointAt(path, km + reach);
  if (segmentKm(a, b) > reach * 0.05) return bearing(a, b);
  // The road doubles back exactly here: use the segment under the vehicle.
  const i = indexAt(path, km);
  return bearing(path.coords[i], path.coords[i + 1]);
}

/** Signed shortest turn from `a` to `b`, in degrees (-180…180]. */
export function turn(a: number, b: number): number {
  const d = (((b - a) % 360) + 360) % 360;
  return d > 180 ? d - 360 : d;
}

/** The road already driven on a leg: every coordinate passed, then the current point. */
export function drivenPart(path: RoadPath, km: number): LonLat[] {
  return [...path.coords.slice(0, indexAt(path, km) + 1), pointAt(path, km)];
}

/** Eased share of the distance covered after share `u` of the time: pull away, cruise, slow down. */
export function ease(u: number): number {
  if (u <= 0) return 0;
  if (u >= 1) return 1;
  if (u < RAMP) return (u * u) / (2 * RAMP * (1 - RAMP));
  if (u > 1 - RAMP) return 1 - ease(1 - u);
  return (u - RAMP / 2) / (1 - RAMP);
}

export function easeInverse(s: number): number {
  if (s <= 0) return 0;
  if (s >= 1) return 1;
  const ramp = RAMP / (2 * (1 - RAMP));
  if (s < ramp) return Math.sqrt(s * 2 * RAMP * (1 - RAMP));
  if (s > 1 - ramp) return 1 - easeInverse(1 - s);
  return s * (1 - RAMP) + RAMP / 2;
}

export function buildDrive(inputs: DriveLegInput[]): Drive {
  const drive: Drive = { legs: [], totalKm: 0, totalS: 0, skipped: [] };
  for (const { index, fromSlug, toSlug, distanceKm, coords, moveS: pace } of inputs) {
    const path = buildPath(coords);
    if (!path || !distanceKm || !(distanceKm > 0)) {
      if (fromSlug !== toSlug) drive.skipped.push({ fromSlug, toSlug });
      continue;
    }
    // Short legs stay watchable and long ones don't drag.
    const moveS = pace ?? Math.min(45, 8 + distanceKm / 14);
    drive.legs.push({ index, fromSlug, toSlug, km: distanceKm, path, startKm: drive.totalKm, startS: drive.totalS, moveS, dwellS: DWELL_S });
    drive.totalKm += distanceKm;
    drive.totalS += moveS + DWELL_S;
  }
  const last = drive.legs.at(-1);
  if (last) {
    drive.totalS -= last.dwellS;
    last.dwellS = 0;
  }
  return drive;
}

/** Where the vehicle is at `s` seconds on the animation clock. */
export function positionAt(drive: Drive, s: number): DrivePosition {
  let i = drive.legs.length - 1;
  while (i > 0 && drive.legs[i].startS > s) i--;
  const leg = drive.legs[i];
  const u = (s - leg.startS) / leg.moveS;
  const f = ease(u);
  return { leg: i, along: f * leg.path.lengthKm, km: leg.startKm + f * leg.km, arrived: u >= 1 };
}

/** The animation clock when the vehicle has driven `km`; a stop's own kilometre is the moment of arrival. */
export function timeAtKm(drive: Drive, km: number): number {
  if (km >= drive.totalKm) return drive.totalS;
  const leg = drive.legs.find((l) => km <= l.startKm + l.km) ?? drive.legs[0];
  return leg.startS + easeInverse((km - leg.startKm) / leg.km) * leg.moveS;
}

/** Google encoded polyline (5 decimals), as written by scripts/export-journey-roads.mjs. */
export function decodePolyline(text: string): LonLat[] {
  const out: LonLat[] = [];
  let [i, lat, lon] = [0, 0, 0];
  const next = () => {
    let [result, shift, byte] = [0, 0, 0];
    do {
      byte = text.charCodeAt(i++) - 63;
      if (!(byte >= 0 && byte < 64)) throw new Error("Invalid polyline");
      result |= (byte & 31) << shift;
      shift += 5;
    } while (byte >= 32);
    return result & 1 ? ~(result >> 1) : result >> 1;
  };
  while (i < text.length) {
    lat += next();
    lon += next();
    out.push([lon / 1e5, lat / 1e5]);
  }
  return out;
}

/** The static file for a pair of places, whichever way it is driven. */
export function roadFile(a: string, b: string): string {
  return `/journey/roads/${a < b ? `${a}--${b}` : `${b}--${a}`}.txt`;
}

/**
 * Whether the detailed line is the same road as the API's: same ends and same length as the plan's
 * distance. If staff later move a place or re-route a leg, the old file stops matching and is ignored.
 */
export function sameRoad(detail: LonLat[], api: LonLat[], distanceKm: number | null): boolean {
  const path = buildPath(detail);
  if (!path || api.length < 2) return false;
  const line = orient(detail, api[0], api[api.length - 1]);
  const near = segmentKm(line[0], api[0]) < 0.5 && segmentKm(line[line.length - 1], api[api.length - 1]) < 0.5;
  return near && (distanceKm == null || Math.abs(path.lengthKm - distanceKm) <= Math.max(1, distanceKm * 0.04));
}
