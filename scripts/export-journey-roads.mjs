/**
 * Full-detail road lines for the Journey Builder's vehicle animation.
 *
 * The API returns each leg's road simplified to about 400 m (fine for a country-wide line, too coarse for a
 * vehicle to drive along). This asks the same local OSRM server, with the same data and places, for the same
 * routes, and writes them simplified to 20 m as static files: public/journey/roads/<a>--<b>.txt
 * (a < b alphabetically; Google encoded polyline, 5 decimals, in the a → b direction).
 *
 * A route is only written when its length matches the stored leg, so the line can never disagree with the
 * distance the traveller is shown; the page falls back to the API's own line for any leg without a file.
 *
 *   docker start steppeum-osrm        (see docs/journey-builder/ROUTING.md)
 *   node scripts/export-journey-roads.mjs [http://127.0.0.1:5000]
 */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";

const OSRM = process.argv[2] ?? "http://127.0.0.1:5000";
const TOLERANCE_M = 20;
const WORKERS = 8;
const root = new URL("../", import.meta.url);
const out = new URL("public/journey/roads/", root);
const read = async (p) => JSON.parse(await readFile(new URL(p, root), "utf8"));

/** Douglas–Peucker in metres (local flat projection). */
function simplify(points) {
  if (points.length < 3) return points;
  const kx = 111_320 * Math.cos((points[0][1] * Math.PI) / 180);
  const p = points.map(([x, y]) => [x * kx, y * 110_540]);
  const keep = new Uint8Array(points.length);
  keep[0] = keep[points.length - 1] = 1;
  const stack = [[0, points.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [x1, y1] = p[a];
    const dx = p[b][0] - x1;
    const dy = p[b][1] - y1;
    const len2 = dx * dx + dy * dy;
    let best = 0;
    let at = -1;
    for (let i = a + 1; i < b; i++) {
      // Distance to the segment (not the infinite line), so hairpins and out-and-back spurs are kept.
      const t = len2 ? Math.max(0, Math.min(1, ((p[i][0] - x1) * dx + (p[i][1] - y1) * dy) / len2)) : 0;
      const d = Math.hypot(p[i][0] - x1 - t * dx, p[i][1] - y1 - t * dy);
      if (d > best) [best, at] = [d, i];
    }
    if (best > TOLERANCE_M) {
      keep[at] = 1;
      stack.push([a, at], [at, b]);
    }
  }
  return points.filter((_, i) => keep[i]);
}

function encode(points) {
  let s = "";
  let [px, py] = [0, 0];
  const put = (n) => {
    let v = n < 0 ? ~(n << 1) : n << 1;
    while (v >= 32) {
      s += String.fromCharCode((32 | (v & 31)) + 63);
      v >>= 5;
    }
    s += String.fromCharCode(v + 63);
  };
  for (const [lon, lat] of points) {
    const [x, y] = [Math.round(lon * 1e5), Math.round(lat * 1e5)];
    put(y - py);
    put(x - px);
    [px, py] = [x, y];
  }
  return s;
}

const places = new Map((await read("backend/app/journey/data/places.json")).places.map((p) => [p.slug, p]));
const { legs } = await read("backend/app/journey/data/legs.json");
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

// Rentals are collected at JK Mechanic: its road to every place, as "<km>\n<line>" in public/journey/pickup/.
const { PICKUP } = await import("../src/data/rental-pickup.ts");
const pickupDir = new URL("public/journey/pickup/", root);
await rm(pickupDir, { recursive: true, force: true });
await mkdir(pickupDir, { recursive: true });
let pickups = 0;
await Promise.all([...places.values()].map(async (p) => {
  const url = `${OSRM}/route/v1/driving/${PICKUP.lon},${PICKUP.lat};${p.lon},${p.lat}?overview=full&geometries=geojson&steps=false`;
  const body = await (await fetch(url)).json();
  const route = body.routes?.[0];
  if (!route) return console.log(`No road from the pick-up to ${p.slug}`);
  if (body.waypoints[0].distance > 500) throw new Error(`Pick-up is ${Math.round(body.waypoints[0].distance)} m from a mapped road`);
  await writeFile(new URL(`${p.slug}.txt`, pickupDir), `${(route.distance / 1000).toFixed(1)}\n${encode(simplify(route.geometry.coordinates))}`);
  pickups++;
}));
console.log(`${pickups} roads from the pick-up`);

const queue = [...legs];
const skipped = [];
let bytes = 0;
let points = 0;
async function worker() {
  for (let leg; (leg = queue.pop()); ) {
    const [a, b] = [places.get(leg.a), places.get(leg.b)];
    const url = `${OSRM}/route/v1/driving/${a.lon},${a.lat};${b.lon},${b.lat}?overview=full&geometries=geojson&steps=false`;
    const body = await (await fetch(url)).json();
    const route = body.routes?.[0];
    if (!route || Math.abs(route.distance / 1000 - leg.distance_km) > 0.2) {
      skipped.push(`${leg.a}--${leg.b}: stored ${leg.distance_km} km, now ${route ? (route.distance / 1000).toFixed(1) : "none"}`);
      continue;
    }
    let line = simplify(route.geometry.coordinates);
    let [from, to] = [leg.a, leg.b];
    if (from > to) [from, to, line] = [to, from, line.reverse()];
    const text = encode(line);
    bytes += text.length;
    points += line.length;
    await writeFile(new URL(`${from}--${to}.txt`, out), text);
  }
}
await Promise.all(Array.from({ length: WORKERS }, worker));
console.log(`${legs.length - skipped.length} of ${legs.length} roads, ${points} points, ${(bytes / 1e6).toFixed(1)} MB`);
if (skipped.length) console.log(`Skipped (length differs from the stored leg):\n${skipped.join("\n")}`);
