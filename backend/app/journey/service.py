"""Glue between the database and the pure engines (itinerary.py, pricing.py)."""

from __future__ import annotations

from datetime import date
from decimal import Decimal

from sqlalchemy import select
from sqlalchemy.orm import Session, defer

from app import fx
from app.config import get_settings
from app.journey import itinerary, pricing
from app.journey.models import JbAvailability, JbLeg, JbPlace, JbRate, JbSetting, JbVehicle

PLANNING, PRICING = "planning", "pricing"
# ₮ per $1 used only when the Bank of Mongolia's rate can't be fetched (its rate was ~3,600 in Nov-Dec 2026).
FALLBACK_MNT_PER_USD = 3600.0


def get_setting(db: Session, key: str) -> JbSetting | None:
    return db.get(JbSetting, key)


def planning_rules(db: Session) -> dict:
    s = get_setting(db, PLANNING)
    return {**itinerary.DEFAULT_RULES, **(s.value if s else {})}


def pricing_settings(db: Session) -> tuple[pricing.PricingSettings, dict]:
    """The pricing settings, plus where the MNT exchange rate came from (an admin override, else the Bank
    of Mongolia's official rate; without either, MNT rates stay on request)."""
    s = get_setting(db, PRICING)
    settings = pricing.PricingSettings.from_dict(s.value if s else None, bool(s and s.is_dev_data))
    fx_info: dict = {"MNT": None}
    if "MNT" in settings.fx_per_usd:
        fx_info["MNT"] = {"rate": settings.fx_per_usd["MNT"], "source": "admin setting"}
    else:
        live = fx.usd_rate()
        if live:
            settings.fx_per_usd["MNT"] = float(live[0])
            fx_info["MNT"] = {"rate": float(live[0]), "source": f"Bank of Mongolia, {live[1]}"}
        elif get_settings().fx_live:
            # The bank's rate is unavailable right now: estimates use an approximate rate rather than vanish.
            settings.fx_per_usd["MNT"] = FALLBACK_MNT_PER_USD
            fx_info["MNT"] = {"rate": FALLBACK_MNT_PER_USD, "source": "approximate (Bank of Mongolia rate unavailable)"}
    return settings, fx_info


def place_in(p: JbPlace) -> itinerary.PlaceIn:
    return itinerary.PlaceIn(
        id=p.id, slug=p.slug, name=p.name, lat=p.lat, lon=p.lon, nights_min=p.nights_min, nights_max=p.nights_max,
        best_months=list(p.best_months or []), access=str(p.access), verification=str(p.verification),
    )


def leg_in(leg: JbLeg, geometry: list | None) -> itinerary.LegIn:
    return itinerary.LegIn(
        calc_distance_km=leg.calc_distance_km, calc_duration_min=leg.calc_duration_min, calc_snap_km=leg.calc_snap_km,
        calc_geometry=geometry, verified_distance_km=leg.verified_distance_km,
        verified_duration_min=leg.verified_duration_min,
        verified_at=leg.verified_at.isoformat() if leg.verified_at else None, surface=str(leg.surface),
        difficulty=str(leg.difficulty), difficulty_note=leg.difficulty_note, river_crossings=leg.river_crossings,
        closed_months=list(leg.closed_months or []), seasonal_note=leg.seasonal_note,
        min_vehicle=str(leg.min_vehicle) if leg.min_vehicle else None,
        experienced_driver_required=leg.experienced_driver_required, fuel_gap_km=leg.fuel_gap_km, remote=leg.remote,
    )


def legs_between(db: Session, place_ids: list[int]) -> dict[tuple[int, int], itinerary.LegIn]:
    """Every leg between the places, given in visiting order. Only the legs driven carry their road line:
    the rest are for comparing orders, and a long journey has over a thousand of them."""
    if not place_ids:
        return {}
    rows = list(db.scalars(select(JbLeg).options(defer(JbLeg.calc_geometry))
                           .where(JbLeg.place_a_id.in_(place_ids), JbLeg.place_b_id.in_(place_ids))))
    driven = {itinerary.leg_key(a, b) for a, b in zip(place_ids, place_ids[1:])}
    ids = [r.id for r in rows if itinerary.leg_key(r.place_a_id, r.place_b_id) in driven]
    lines = {i: g for i, g in db.execute(select(JbLeg.id, JbLeg.calc_geometry).where(JbLeg.id.in_(ids)))}
    return {itinerary.leg_key(r.place_a_id, r.place_b_id): leg_in(r, lines.get(r.id)) for r in rows}


def rates_in(db: Session) -> list[pricing.RateIn]:
    return [
        pricing.RateIn(
            id=r.id, supplier_id=r.supplier_id, category=str(r.category), item_code=r.item_code,
            description=r.description, cost_amount=Decimal(r.cost_amount), currency=r.currency,
            sell_amount=Decimal(r.sell_amount) if r.sell_amount is not None else None, margin_percent=r.margin_percent,
            month_from=r.month_from, month_to=r.month_to, group_min=r.group_min, group_max=r.group_max,
            valid_from=r.valid_from, valid_until=r.valid_until, verified_at=r.verified_at, status=str(r.status),
            vehicle_id=r.vehicle_id, is_dev_data=r.is_dev_data, active=r.active,
        )
        for r in db.scalars(select(JbRate).where(JbRate.active.is_(True)))
    ]


def vehicles_in(db: Session) -> list[pricing.VehicleIn]:
    return [
        pricing.VehicleIn(
            id=v.id, supplier_id=v.supplier_id, vehicle_class=str(v.vehicle_class), seats=v.seats,
            fuel_l_per_100km=v.fuel_l_per_100km, self_drive_allowed=v.self_drive_allowed, with_driver=v.with_driver,
            is_dev_data=v.is_dev_data, active=v.active, name=v.name,
        )
        for v in db.scalars(select(JbVehicle).where(JbVehicle.active.is_(True)))
    ]


def availability_in(db: Session) -> list[pricing.AvailabilityIn]:
    return [
        pricing.AvailabilityIn(a.supplier_id, a.vehicle_id, a.date_from, a.date_to, str(a.status))
        for a in db.scalars(select(JbAvailability))
    ]


def candidates(db: Session) -> list[itinerary.PlaceIn]:
    return [place_in(p) for p in db.scalars(select(JbPlace).where(JbPlace.published.is_(True)))]


def run(
    db: Session,
    stops: list[tuple[JbPlace, int]],
    travel: itinerary.Travel,
    party: pricing.Party,
    *,
    start: date | None,
    accommodation: str,
    meals: bool,
    guide_language: str | None,
    activities: list[str],
    vehicle_id: int | None = None,
    today: date | None = None,
) -> tuple[itinerary.PlanOut, pricing.Estimate, dict]:
    today = today or date.today()
    places = [place_in(p) for p, _ in stops]
    legs = legs_between(db, [p.id for p in places])
    plan = itinerary.plan(
        [itinerary.StopIn(pl, n) for pl, (_, n) in zip(places, stops)], travel, legs,
        start=start, rules=planning_rules(db), candidates=candidates(db),
    )
    settings, fx_info = pricing_settings(db)
    services = pricing.Services(
        vehicle_class=travel.vehicle_class or plan.required_vehicle, driver=travel.driver, guide=travel.guide,
        accommodation=accommodation, meals=meals, guide_language=guide_language, activities=activities,
        vehicle_id=vehicle_id,
    )
    est = pricing.estimate(
        plan, [(p.slug, p.name, n) for p, n in stops], party, services,
        rates=rates_in(db), vehicles=vehicles_in(db), availability=availability_in(db),
        settings=settings, start=start, today=today,
    )
    return plan, est, fx_info
