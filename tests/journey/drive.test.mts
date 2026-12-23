import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { describe, it } from "node:test";
import {
  bearing, buildDrive, buildPath, decodePolyline, drivenPart, ease, easeInverse, headingAt, orient, pointAt,
  positionAt, roadFile, sameRoad, segmentKm, timeAtKm, turn, type LonLat,
} from "@/lib/journey/drive";
import { PICKUP } from "@/data/rental-pickup";

interface StoredLeg { a: string; b: string; distance_km: number; geometry: LonLat[] }
const root = new URL("../../", import.meta.url);
const { legs } = JSON.parse(readFileSync(new URL("backend/app/journey/data/legs.json", root), "utf8")) as { legs: StoredLeg[] };
const road = (a: string, b: string) => decodePolyline(readFileSync(new URL(`public${roadFile(a, b)}`, root), "utf8"));
const stored = (a: string, b: string) => legs.find((l) => (l.a === a && l.b === b) || (l.a === b && l.b === a))!;

/** A real three-leg journey, oriented the way the page does it. */
function journey(slugs: string[]) {
  return buildDrive(slugs.slice(1).map((to, index) => {
    const from = slugs[index];
    const leg = stored(from, to);
    const api = leg.a === from ? leg.geometry : [...leg.geometry].reverse();
    return { index, fromSlug: from, toSlug: to, distanceKm: leg.distance_km, coords: orient(road(from, to), api[0], api[api.length - 1]) };
  }));
}
const TRIP = ["ulaanbaatar", "khustai", "arvaikheer", "terelj"];

/** Distance in km from a point to the nearest part of a line. */
function offRoad(p: LonLat, line: LonLat[]): number {
  let best = Infinity;
  const k = Math.cos((p[1] * Math.PI) / 180);
  for (let i = 1; i < line.length; i++) {
    const [ax, ay] = [(line[i - 1][0] - p[0]) * k, line[i - 1][1] - p[1]];
    const [dx, dy] = [(line[i][0] - line[i - 1][0]) * k, line[i][1] - line[i - 1][1]];
    const t = Math.max(0, Math.min(1, -(ax * dx + ay * dy) / (dx * dx + dy * dy || 1)));
    best = Math.min(best, Math.hypot(ax + t * dx, ay + t * dy));
  }
  return best * 111.195;
}

describe("detailed roads", () => {
  it("exist for every stored leg and are the same road, at the same length", () => {
    assert.equal(readdirSync(new URL("public/journey/roads/", root)).length, legs.length);
    const wrong = legs.filter((l) => !sameRoad(road(l.a, l.b), l.geometry, l.distance_km)).map((l) => `${l.a}--${l.b}`);
    assert.deepEqual(wrong, []);
  });

  it("are ignored when the place or the route has changed", () => {
    const leg = stored("ulaanbaatar", "khustai");
    const moved = leg.geometry.map(([x, y]) => [x + 0.02, y] as LonLat);
    assert.equal(sameRoad(road("ulaanbaatar", "khustai"), moved, leg.distance_km), false);
    assert.equal(sameRoad(road("ulaanbaatar", "khustai"), leg.geometry, leg.distance_km * 1.2), false);
  });
});

describe("driving", () => {
  const drive = journey(TRIP);

  it("stays on the road for the whole journey and visits the stops in order", () => {
    assert.deepEqual(drive.legs.map((l) => l.toSlug), TRIP.slice(1));
    let last = -1;
    for (let s = 0; s <= drive.totalS; s += drive.totalS / 400) {
      const pos = positionAt(drive, s);
      const { path } = drive.legs[pos.leg];
      assert.ok(offRoad(pointAt(path, pos.along), path.coords) < 0.001);
      assert.ok(pos.km >= last);
      last = pos.km;
    }
  });

  it("joins one leg to the next without a jump", () => {
    for (let i = 1; i < drive.legs.length; i++) {
      assert.ok(segmentKm(drive.legs[i - 1].path.coords.at(-1)!, drive.legs[i].path.coords[0]) < 0.1);
    }
  });

  it("uses the plan's distances and pauses at each stop on the way", () => {
    const sum = TRIP.slice(1).reduce((km, to, i) => km + stored(TRIP[i], to).distance_km, 0);
    assert.ok(Math.abs(drive.totalKm - sum) < 1e-9);
    const first = drive.legs[0];
    const pos = positionAt(drive, first.startS + first.moveS + first.dwellS / 2);
    assert.equal(pos.arrived, true);
    assert.equal(pos.leg, 0);
    assert.ok(Math.abs(pos.km - first.km) < 1e-9);
  });

  it("seeks: km → time → km agree everywhere", () => {
    for (let km = 0; km <= drive.totalKm; km += drive.totalKm / 97) {
      assert.ok(Math.abs(positionAt(drive, timeAtKm(drive, km)).km - km) < 1e-6);
    }
    assert.equal(timeAtKm(drive, drive.totalKm), drive.totalS);
  });

  it("points along the road", () => {
    const l: LonLat[] = [[105, 47], [105, 47.5], [105.7, 47.5]];
    const path = buildPath(l)!;
    assert.ok(Math.abs(headingAt(path, 10, 0.5)) < 0.01);
    assert.ok(Math.abs(headingAt(path, path.lengthKm - 5, 0.5) - 90) < 0.01);
    const corner = headingAt(path, path.cum[1], 1);
    assert.ok(corner > 40 && corner < 50);
  });

  it("draws only the road already driven", () => {
    const { path } = drive.legs[0];
    const part = drivenPart(path, path.lengthKm / 3);
    assert.ok(Math.abs(buildPath(part)!.lengthKm - path.lengthKm / 3) < 1e-6);
    assert.deepEqual(part[0], path.coords[0]);
  });
});

describe("bad input", () => {
  it("skips legs without a usable road instead of drawing a straight line", () => {
    const ok: LonLat[] = [[105, 47], [105.5, 47.2]];
    const d = buildDrive([
      { index: 0, fromSlug: "a", toSlug: "b", distanceKm: 50, coords: null },
      { index: 1, fromSlug: "b", toSlug: "c", distanceKm: 50, coords: [[105, NaN], [106, 47]] },
      { index: 2, fromSlug: "c", toSlug: "d", distanceKm: 50, coords: ok },
      { index: 3, fromSlug: "d", toSlug: "e", distanceKm: null, coords: ok },
    ]);
    assert.deepEqual(d.legs.map((l) => l.index), [2]);
    assert.equal(d.skipped.length, 3);
    assert.equal(buildDrive([]).totalS, 0);
  });

  it("rejects a corrupt polyline", () => assert.throws(() => decodePolyline("not a road ")));
});

describe("helpers", () => {
  it("ease and its inverse agree", () => {
    for (let s = 0; s <= 1; s += 0.01) assert.ok(Math.abs(ease(easeInverse(s)) - s) < 1e-9);
  });
  it("turns the short way round", () => {
    assert.equal(turn(350, 10), 20);
    assert.equal(turn(10, 350), -20);
    assert.equal(bearing([105, 47], [105, 46]), 180);
  });
});

describe("vehicle pick-up", () => {
  const dir = new URL("public/journey/pickup/", root);
  const { places } = JSON.parse(readFileSync(new URL("backend/app/journey/data/places.json", root), "utf8")) as { places: { slug: string; lat: number; lon: number }[] };

  it("has a road from the garage to every place, as long as it says", () => {
    assert.equal(readdirSync(dir).length, places.length);
    for (const place of places) {
      const [km, text] = readFileSync(new URL(`${place.slug}.txt`, dir), "utf8").split("\n");
      const line = decodePolyline(text);
      assert.ok(segmentKm(line[0], [PICKUP.lon, PICKUP.lat]) < 0.5, `${place.slug} starts at the garage`);
      const length = buildPath(line)!.lengthKm;
      assert.ok(Math.abs(length - Number(km)) < Math.max(0.5, Number(km) * 0.02), `${place.slug}: ${length} vs ${km}`);
    }
  });

  it("comes before the first stop at its own pace", () => {
    const [km, text] = readFileSync(new URL("ulaanbaatar.txt", dir), "utf8").split("\n");
    const drive = buildDrive([
      { index: -1, fromSlug: PICKUP.slug, toSlug: "ulaanbaatar", distanceKm: Number(km), coords: decodePolyline(text), moveS: 27 },
      { index: 0, fromSlug: "ulaanbaatar", toSlug: "terelj", distanceKm: stored("ulaanbaatar", "terelj").distance_km, coords: road("ulaanbaatar", "terelj") },
    ]);
    assert.equal(drive.legs[0].moveS, 27);
    assert.equal(drive.legs[1].startKm, Number(km));
  });
});
