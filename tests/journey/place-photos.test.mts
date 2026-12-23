import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { it } from "node:test";
import { photoSourceUrl, placePhotos } from "@/data/place-photos";

const root = new URL("../../", import.meta.url);
const { places } = JSON.parse(readFileSync(new URL("backend/app/journey/data/places.json", root), "utf8")) as {
  places: { slug: string; photo_src: string | null; photo_alt: string | null; photo_credit: string | null }[];
};

it("every place photo exists, is described, credited and linked to its source", () => {
  for (const p of places.filter((x) => x.photo_src)) {
    assert.ok(existsSync(new URL(`public${p.photo_src}`, root)), `${p.slug}: file missing`);
    assert.ok(p.photo_alt && p.photo_credit, `${p.slug}: no description or credit`);
    assert.match(photoSourceUrl(p.photo_src) ?? "", /^https:\/\/commons\.wikimedia\.org\//, `${p.slug}: no source link`);
  }
});

it("the photo registry and the places agree", () => {
  for (const photo of placePhotos) {
    const place = places.find((p) => p.photo_src === photo.src);
    assert.ok(place, `${photo.src} is not used`);
    assert.equal(place.photo_alt, photo.alt);
    assert.equal(place.photo_credit, `${photo.credit.author}, ${photo.credit.license}, Wikimedia Commons`);
  }
});
