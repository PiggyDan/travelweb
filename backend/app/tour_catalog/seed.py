"""Loads the original Steppeum tour drafts and their reference prices (idempotent: existing slugs are left alone).

    python -m app.tour_catalog.seed
"""

from collections import Counter
from datetime import date
from decimal import Decimal

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.tour_catalog import content as C
from app.tour_catalog.models import CatalogTour, PriceTier, ReferencePrice, TourStatus

CHECKED = date(2026, 12, 14)
KIND = {C.UB: "hotel", C.GER: "ger-camp", C.FAMILY: "nomad-family", C.TENT: "tent", C.LOCAL: "hotel"}


def _bi(pair):
    return {"en": pair[0], "mn": pair[1]}


def _accommodation(itinerary):
    nights = Counter((d["overnight"]["en"], d["overnight"]["mn"]) for d in itinerary if d["overnight"]["en"] != "—")
    return {"items": [{"kind": KIND.get(k, "hotel"), "nights": n, "name": {"en": k[0], "mn": k[1]}} for k, n in nights.items()]}


def _transport(extras):
    en, mn = ["Private vehicle with driver"], ["Жолоочтой хувийн унаа"]
    if "flights" in extras:
        en.append("Domestic flights as listed")
        mn.append("Хөтөлбөрт заасан дотоодын нислэг")
    return {"en": en, "mn": mn}


def load(db: Session) -> int:
    added = 0
    for t in C.TOURS:
        if db.scalar(select(CatalogTour.id).where(CatalogTour.slug == t["slug"])):
            continue
        extras = [C.EXTRA[k] for k in t.get("extras", [])]
        tour = CatalogTour(
            slug=t["slug"], status=TourStatus.draft, operator_confirmed=False, operator_note=t.get("operator_note"),
            tour_type=t["type"], duration_days=t["days"], activity_level=t["level"], months=t["months"],
            group_min=t["group"][0], group_max=t["group"][1], destination_slugs=t["dest"], hero_image=t["hero"],
            gallery=t["gallery"], title=_bi(t["title"]), tagline=_bi(t["tagline"]), summary=_bi(t["summary"]),
            region=_bi(t["region"]), overview={"en": [t["summary"][0]], "mn": [t["summary"][1]]},
            highlights={"en": t["highlights"][0], "mn": t["highlights"][1]},
            included={"en": C.INCLUDED["en"] + [e[0] for e in extras], "mn": C.INCLUDED["mn"] + [e[1] for e in extras]},
            excluded=dict(C.EXCLUDED), accommodation=_accommodation(t["itinerary"]), transport=_transport(t.get("extras", [])),
            itinerary=t["itinerary"],
        )
        main = t["refs"][0][2]
        tour.tiers = [PriceTier(pax_min=r["pax_min"], pax_max=r["pax_max"]) for r in main]  # price on request, cost unknown
        tour.references = [
            ReferencePrice(competitor=C.REF_SITE, competitor_tour=name, url=C.REF_BASE + slug, pax_min=r["pax_min"],
                           pax_max=r["pax_max"], price_usd=Decimal(r["ref"]), comparable=False, checked_at=CHECKED,
                           comparability_note="Not yet checked: compare inclusions, hotel standard, flights and group basis.")
            for slug, name, rows in t["refs"] for r in rows
        ]
        db.add(tour)
        added += 1
    db.commit()
    return added


# The photos each tour was first loaded with. A tour still showing exactly these gets the current photos from
# content.py; one whose photos were changed in the Business Hub is left alone.
ORIGINAL_PHOTOS = {
    "terelj-and-chinggis-statue-day": ("tereljTurtleRock", ["tereljValley", "tereljSky", "mongolianHorse"]),
    "winter-dog-sled-day": ("winterForest", ["winterRiver", "tereljValley"]),
    "khustai-wild-horses-overnight": ("horsesMeadow", ["centralSteppeClouds", "mongolianHorse"]),
    "kharkhorin-and-dunes-3-day": ("erdeneZuuWalls", ["erdeneZuuTemple", "gobiCamelCaravan", "centralSteppeClouds"]),
    "naadam-in-ulaanbaatar": ("naadamHorseRace", ["naadamWrestlers", "naadamMusicians"]),
    "tsagaan-sar-with-a-herding-family": ("nomadsWinterMove", ["gerInterior", "winterRiver"]),
    "khuvsgul-ice-festival": ("khuvsgulDeadTrees", ["khuvsgulShore", "winterForest"]),
    "gobi-camel-festival": ("gobiCamelCaravan", ["gobiCamelsGrazing", "gobiDunesWide"]),
    "gobi-by-air-4-day": ("gobiDunes", ["gobiDuneRidge", "gobiCamelCaravan", "gobiGerCamp"]),
    "lake-khuvsgul-by-air-4-day": ("khuvsgulShore", ["khuvsgulOpenWater", "khuvsgulGerCamp"]),
    "golden-eagle-festival-4-day": ("eagleHunterWithEagle", ["olgiiFestivalElders", "eagleHunterPortrait", "eagleHunterFamily"]),
    "central-mongolia-6-day": ("centralSteppeClouds", ["erdeneZuuTemple", "horsesMeadow", "tereljValley"]),
    "altai-glacier-6-day": ("altaiGlacier", ["altaiShiveetKhairkhan", "altaiValley", "altaiLakeCamp"]),
    "karakorum-and-south-gobi-7-day": ("gobiDunesWide", ["erdeneZuuWalls", "gobiCamelCaravan", "horsesMeadow"]),
    "naadam-and-gobi-8-day": ("naadamWrestlers", ["naadamHorseRace", "gobiDunes", "gobiCamelCaravan"]),
    "classic-mongolia-8-day": ("tereljValley", ["horsesMeadow", "erdeneZuuTemple", "gerInterior"]),
    "gobi-and-central-mongolia-11-day": ("gobiDuneRidge", ["erdeneZuuWalls", "gobiCamelCaravan", "tereljTurtleRock"]),
    "altai-trek-12-day": ("altaiShiveetKhairkhan", ["altaiGlacier", "altaiValley", "eagleHunterFamily"]),
    "khentii-horse-trek-10-day": ("ridersSteppe", ["horsesRiverCrossing", "mongolianHorse", "easternLakeDusk"]),
    "central-mongolia-motorcycle-7-day": ("centralSteppeClouds", ["erdeneZuuWalls", "horsesMeadow"]),
    "onon-river-fishing-11-day": ("horsesRiverCrossing", ["easternLakeDusk", "winterRiver"]),
}


def refresh_photos(db: Session) -> int:
    """Gives tours that still have their original photos the current hero image and gallery. Idempotent."""
    updated = 0
    for t in C.TOURS:
        tour = db.scalar(select(CatalogTour).where(CatalogTour.slug == t["slug"]))
        original = ORIGINAL_PHOTOS.get(t["slug"])
        if tour is None or original is None:
            continue
        if (tour.hero_image, list(tour.gallery or [])) == (t["hero"], t["gallery"]):
            continue
        if (tour.hero_image, list(tour.gallery or [])) != (original[0], list(original[1])):
            continue  # changed by hand: keep the owner's choice
        tour.hero_image, tour.gallery = t["hero"], list(t["gallery"])
        updated += 1
    db.commit()
    return updated


if __name__ == "__main__":
    import app.main  # noqa: F401  (registers every table)
    from app.db import Base, SessionLocal, engine

    Base.metadata.create_all(engine)
    with SessionLocal() as db:
        print("added", load(db))
        print("photos updated", refresh_photos(db))
