"""Load Journey Builder data.

    python -m app.journey.seed             # places + calculated legs (never overwrites staff edits)
    python -m app.journey.seed --owner-rates  # also the owner's standard prices (once; never overwrites)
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


def fill_missing_photos(db: Session) -> int:
    """Gives places that have no photo yet the one in places.json. A photo set by staff is never changed."""
    doc = json.loads((DATA / "places.json").read_text(encoding="utf-8"))
    photos = {p["slug"]: p for p in doc["places"] if p.get("photo_src")}
    filled = 0
    for place in db.scalars(select(JbPlace).where(JbPlace.photo_src.is_(None))):
        if p := photos.get(place.slug):
            place.photo_src, place.photo_alt, place.photo_credit = p["photo_src"], p["photo_alt"], p["photo_credit"]
            filled += 1
    db.flush()
    return filled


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


OWNER_SUPPLIER = "Steppeum standard rates"


def load_owner_rates(db: Session) -> dict:
    """The owner's standard selling prices (given 15 Dec 2026), so the Journey Builder can show estimates.

    Every figure is an `estimate` selling price (sell = cost, no margin added). Loaded once: if the supplier
    already exists nothing is changed, so later edits in the admin are never overwritten.
      - Vehicle with driver, per day: Land Cruiser $150 for 1-3 travellers, Delica/Starex $120 for 4+.
        Driver, and driver/guide food and lodging, are included in the vehicle and guide prices.
      - Fuel 4,500 MNT per litre (consumption ~15 L/100 km Land Cruiser, ~12 L/100 km Delica).
      - English-speaking guide $225 per day (owner range $200-250).
      - Ulaanbaatar hotel 350,000 MNT per room-night; ger camp 200,000 MNT per person-night
        (entered per room of two: 400,000 MNT).
      - Meals 60,000 MNT per person per day (owner range 50,000-70,000).
    """
    if db.scalar(select(JbSupplier).where(JbSupplier.name == OWNER_SUPPLIER)) is not None:
        return {"loaded": False}
    purged = purge_dev_data(db)  # placeholder prices would otherwise compete with the real ones
    today = date.today()
    sup = JbSupplier(name=OWNER_SUPPLIER, kind=SupplierKind.other, is_dev_data=False,
                     notes="Owner's standard selling prices (15 Dec 2026). Edit or replace with supplier quotations.")
    db.add(sup)
    db.flush()
    lc = JbVehicle(supplier_id=sup.id, name="Toyota Land Cruiser (with driver)", vehicle_class="4x4", seats=5,
                   fuel_l_per_100km=15.0, self_drive_allowed=False, with_driver=True, is_dev_data=False,
                   notes="For 1-3 travellers.")
    delica = JbVehicle(supplier_id=sup.id, name="Mitsubishi Delica / Hyundai Starex (with driver)", vehicle_class="4x4",
                       seats=8, fuel_l_per_100km=12.0, self_drive_allowed=False, with_driver=True, is_dev_data=False,
                       notes="For 4 or more travellers.")
    db.add_all([lc, delica])
    db.flush()

    def rate(category: str, code: str, desc: str, amount: str, currency: str = "USD", **kw) -> None:
        db.add(JbRate(supplier_id=sup.id, category=category, item_code=code, description=desc,
                      cost_amount=Decimal(amount), sell_amount=Decimal(amount), currency=currency,
                      status=RateStatus.estimate, verified_at=today, is_dev_data=False,
                      notes="Owner's standard price, 15 Dec 2026.", **kw))

    rate("vehicle_day", "*", "Land Cruiser with driver, per day", "150", group_max=3, vehicle_id=lc.id)
    rate("vehicle_day", "*", "Delica / Starex with driver, per day", "120", group_min=4, vehicle_id=delica.id)
    rate("fuel_litre", "*", "Fuel per litre", "4500", "MNT")
    rate("driver_day", "*", "Driver (included in the vehicle price)", "0")
    rate("guide_day", "*", "English-speaking guide, per day", "225")
    rate("crew_night", "*", "Driver and guide food and lodging (included)", "0")
    rate("accommodation_night", "ulaanbaatar", "Ulaanbaatar hotel, per room", "350000", "MNT")
    rate("accommodation_night", "level:standard", "Ger camp, per ger for two (200,000 MNT per person)", "400000", "MNT")
    rate("accommodation_night", "en-route", "Ger camp en route, per ger for two", "400000", "MNT")
    rate("meal_person_day", "*", "Meals per person per day", "60000", "MNT")

    # A margin of 0: these figures are already selling prices. MNT converts at the Bank of Mongolia's
    # official rate (fetched live), unless an override is set in the pricing settings.
    setting = db.get(JbSetting, "pricing")
    if setting is None or setting.is_dev_data:
        if setting is not None:
            db.delete(setting)
            db.flush()
        db.add(JbSetting(key="pricing", is_dev_data=False, updated_by="owner rates",
                         value={"default_margin_percent": 0, "category_margins": {}, "quote_valid_days": 14}))
    db.flush()
    return {"loaded": True, "vehicles": 2, "rates": 10, "dev_data_removed": sum(purged.values())}


RENTAL_SUPPLIER = "Steppeum self-drive rentals"
# (name, class for route suitability, seats, L/100 km, price per day, currency). The owner's maximum daily
# prices (15 Dec 2026); a planner confirms the actual price for the dates.
RENTAL_FLEET = [
    ("Toyota Land Cruiser 200", "4x4", 8, 16.0, "190", "USD"),
    ("Lexus LX 470 / 570", "4x4", 8, 16.0, "175", "USD"),
    ("SsangYong Musso", "4x4", 5, 11.0, "150", "USD"),
    ("Toyota Alphard", "car", 7, 11.0, "300000", "MNT"),
    ("Toyota Hiace", "car", 15, 12.0, "300000", "MNT"),
    ("Hyundai Starex", "car", 12, 11.0, "400000", "MNT"),
    ("Bus (25-45 seats)", "car", 45, 25.0, "500000", "MNT"),
]


def load_self_drive_fleet(db: Session) -> dict:
    """The owner's self-drive rental vehicles and their daily prices. Loaded once; never overwrites edits."""
    if db.scalar(select(JbSupplier).where(JbSupplier.name == RENTAL_SUPPLIER)) is not None:
        return {"loaded": False}
    today = date.today()
    sup = JbSupplier(name=RENTAL_SUPPLIER, kind=SupplierKind.vehicle_rental, is_dev_data=False,
                     notes="Owner's self-drive fleet, maximum daily prices (15 Dec 2026).")
    db.add(sup)
    db.flush()
    for name, cls, seats, l100, amount, currency in RENTAL_FLEET:
        v = JbVehicle(supplier_id=sup.id, name=name, vehicle_class=cls, seats=seats, fuel_l_per_100km=l100,
                      self_drive_allowed=True, with_driver=False, is_dev_data=False, notes="Self-drive rental.")
        db.add(v)
        db.flush()
        db.add(JbRate(supplier_id=sup.id, vehicle_id=v.id, category="vehicle_day", item_code="*",
                      description=f"{name}, self-drive, per day", cost_amount=Decimal(amount),
                      sell_amount=Decimal(amount), currency=currency, status=RateStatus.estimate,
                      verified_at=today, is_dev_data=False, notes="Owner's maximum daily price, 15 Dec 2026."))
    db.flush()
    return {"loaded": True, "vehicles": len(RENTAL_FLEET)}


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
    ap.add_argument("--owner-rates", action="store_true")
    args = ap.parse_args()
    Base.metadata.create_all(engine)
    with SessionLocal() as db:
        if args.purge_dev_data:
            print("purged", purge_dev_data(db))
        else:
            print("places added:", load_places(db))
            print("photos added:", fill_missing_photos(db))
            print("legs loaded:", load_legs(db))
            ensure_real_suppliers(db)
            if args.owner_rates:
                print("owner rates:", load_owner_rates(db))
            if args.dev_data:
                load_dev_data(db)
                print("development data loaded (flagged is_dev_data)")
        db.commit()


if __name__ == "__main__":
    main()
