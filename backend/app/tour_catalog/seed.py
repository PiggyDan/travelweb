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


if __name__ == "__main__":
    import app.main  # noqa: F401  (registers every table)
    from app.db import Base, SessionLocal, engine

    Base.metadata.create_all(engine)
    with SessionLocal() as db:
        print("added", load(db))
