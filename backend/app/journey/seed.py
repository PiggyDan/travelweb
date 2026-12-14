"""Load Journey Builder data.

    python -m app.journey.seed             # places + calculated legs (never overwrites staff edits)
    python -m app.journey.seed --dev-data  # also clearly-labelled DEVELOPMENT suppliers, vehicles, rates, settings

Places are research drafts: always `unverified`, never `bookable`. Legs only ever fill the `calc_*`
fields; driver-verified figures and road conditions entered by staff are left untouched.
Development data is flagged `is_dev_data` everywhere and named "[DEV]"; it is NOT a real price.
Remove it with the owner-only purge in the admin (or `--purge-dev-data`).
"""

from __future__ import annotations

import argparse
import json
from datetime import UTC, date, datetime
from decimal import Decimal
from pathlib import Path

from sqlalchemy import delete, select
from sqlalchemy.orm import Session

from app.journey.models import (
    JbAvailability,
    JbLeg,
    JbPlace,
    JbRate,
    JbSetting,
    JbSupplier,
    JbVehicle,
    RateStatus,
    SupplierKind,
    Verification,
)

DATA = Path(__file__).resolve().parent / "data"
DEV = "[DEV]"


def load_places(db: Session) -> int:
    doc = json.loads((DATA / "places.json").read_text(encoding="utf-8"))
    existing = {p.slug for p in db.scalars(select(JbPlace))}
    added = 0
    for p in doc["places"]:
        if p["slug"] in existing:
            continue
        db.add(JbPlace(**p, verification=Verification.unverified, bookable=False, published=True))
        added += 1
    db.flush()
    return added


def load_legs(db: Session) -> int:
    path = DATA / "legs.json"
    if not path.exists():
        return 0
    doc = json.loads(path.read_text(encoding="utf-8"))
    ids = {p.slug: p.id for p in db.scalars(select(JbPlace))}
    existing = {(leg.place_a_id, leg.place_b_id): leg for leg in db.scalars(select(JbLeg))}
    at = datetime.fromisoformat(doc["computed_at"]) if doc.get("computed_at") else datetime.now(UTC)
    n = 0
    for row in doc["legs"]:
        a, b = ids.get(row["a"]), ids.get(row["b"])
        if a is None or b is None:
            continue
        a, b = min(a, b), max(a, b)
        leg = existing.get((a, b))
        if leg is None:
            leg = JbLeg(place_a_id=a, place_b_id=b)
            db.add(leg)
        leg.calc_distance_km = row["distance_km"]
        leg.calc_duration_min = row["duration_min"]
        leg.calc_snap_km = row["snap_km"]
        leg.calc_geometry = row["geometry"]
        leg.calc_source = doc.get("source", "OSRM")[:200]
        leg.calc_at = at
        n += 1
    db.flush()
    return n


def ensure_real_suppliers(db: Session) -> None:
    """Named suppliers the owner has told us about; no prices or fleet until their quotation is entered."""
    if db.scalar(select(JbSupplier).where(JbSupplier.name == "JK Mechanic")) is None:
        db.add(JbSupplier(name="JK Mechanic", kind=SupplierKind.vehicle_rental, is_dev_data=False,
                          notes="Vehicle inventory and rental rates to be entered from their quotation."))
        db.flush()


def load_dev_data(db: Session) -> None:
    if db.scalar(select(JbSupplier).where(JbSupplier.is_dev_data.is_(True))) is not None:
        return
    today = date.today()

    def supplier(name: str, kind: SupplierKind) -> JbSupplier:
        s = JbSupplier(name=f"{DEV} {name}", kind=kind, is_dev_data=True,
                       notes="Development sample, not a real supplier. Delete before launch.")
        db.add(s)
        db.flush()
        return s

    fleet = supplier("Sample vehicle supplier", SupplierKind.vehicle_rental)
    crew = supplier("Sample driver & guide agency", SupplierKind.guide)
    stay = supplier("Sample accommodation", SupplierKind.accommodation)
    fuel = supplier("Sample fuel price", SupplierKind.fuel)
    for name, cls, seats, l100 in [("Sample sedan", "car", 5, 8.0), ("Sample SUV", "suv", 5, 11.0),
                                   ("Sample 4x4", "4x4", 8, 14.0)]:
        db.add(JbVehicle(supplier_id=fleet.id, name=f"{DEV} {name}", vehicle_class=cls, seats=seats,
                         fuel_l_per_100km=l100, self_drive_allowed=True, with_driver=True, is_dev_data=True,
                         notes="Development sample."))

    # Round placeholder numbers, deliberately not market prices.
    def rate(s: JbSupplier, category: str, code: str, desc: str, cost: str, **kw) -> None:
        db.add(JbRate(supplier_id=s.id, category=category, item_code=code, description=f"{DEV} {desc}",
                      cost_amount=Decimal(cost), currency="USD", status=RateStatus.estimate, is_dev_data=True,
                      valid_until=date(today.year + 1, 12, 31), notes="Development placeholder, not a real price.", **kw))

    rate(fleet, "vehicle_day", "car", "Sedan per day", "100")
    rate(fleet, "vehicle_day", "suv", "SUV per day", "100")
    rate(fleet, "vehicle_day", "4x4", "4x4 per day", "100")
    rate(fleet, "vehicle_day", "4x4", "4x4 per day (winter sample)", "120", month_from=11, month_to=3)
    rate(crew, "driver_day", "*", "Driver per day", "100")
    rate(crew, "guide_day", "*", "Guide per day", "100")
    rate(crew, "crew_night", "*", "Crew night", "10")
    rate(stay, "accommodation_night", "level:standard", "Standard room per night", "100")
    rate(stay, "accommodation_night", "level:standard", "Standard room per night (group 6+)", "90", group_min=6)
    rate(stay, "accommodation_night", "level:comfort", "Comfort room per night", "200")
    rate(stay, "accommodation_night", "level:camping", "Camping per tent-night", "10")
    rate(stay, "accommodation_night", "en-route", "En-route night", "100")
    rate(stay, "meal_person_day", "*", "Meals per person per day", "10")
    rate(fuel, "fuel_litre", "*", "Fuel per litre", "1")

    db.add(JbSetting(key="pricing", is_dev_data=True, updated_by="seed",
                     value={"default_margin_percent": 20, "category_margins": {}, "quote_valid_days": 14}))
    db.flush()


def purge_dev_data(db: Session) -> dict[str, int]:
    counts = {}
    for model in (JbAvailability, JbRate, JbVehicle):
        counts[model.__tablename__] = db.execute(delete(model).where(model.is_dev_data.is_(True))).rowcount
    # Suppliers: only those still flagged dev with nothing real attached.
    dev = list(db.scalars(select(JbSupplier).where(JbSupplier.is_dev_data.is_(True))))
    removed = 0
    for s in dev:
        has_real = db.scalar(select(JbRate.id).where(JbRate.supplier_id == s.id)) or db.scalar(
            select(JbVehicle.id).where(JbVehicle.supplier_id == s.id))
        if not has_real:
            db.delete(s)
            removed += 1
    counts["jb_suppliers"] = removed
    counts["jb_settings"] = db.execute(delete(JbSetting).where(JbSetting.is_dev_data.is_(True))).rowcount
    db.flush()
    return counts


def main() -> None:
    import app.main  # noqa: F401  (registers every table, as the app does at startup)
    from app.db import Base, SessionLocal, engine

    ap = argparse.ArgumentParser()
    ap.add_argument("--dev-data", action="store_true")
    ap.add_argument("--purge-dev-data", action="store_true")
    args = ap.parse_args()
    Base.metadata.create_all(engine)
    with SessionLocal() as db:
        if args.purge_dev_data:
            print("purged", purge_dev_data(db))
        else:
            print("places added:", load_places(db))
            print("legs loaded:", load_legs(db))
            ensure_real_suppliers(db)
            if args.dev_data:
                load_dev_data(db)
                print("development data loaded (flagged is_dev_data)")
        db.commit()


if __name__ == "__main__":
    main()
