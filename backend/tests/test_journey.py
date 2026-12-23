"""Journey Builder: itinerary engine, pricing engine, public API, hub API and permissions."""

import json
from datetime import date, timedelta
from decimal import Decimal

import pytest

from app.db import SessionLocal
from app.journey import itinerary as it
from app.journey import pricing as pr
from app.journey.models import JbJourney, JbPlace, JbRate, JbSupplier
from app.journey.seed import ensure_real_suppliers, fill_missing_photos, load_dev_data, load_legs, load_places
from app.models import Conversation, TripPlan
from tests.test_hub import as_, team  # noqa: F401  (fixtures)

NEXT_JULY = date(date.today().year + 1, 7, 1)
NEXT_JAN = date(date.today().year + 1, 1, 10)


# --- itinerary engine (pure) ------------------------------------------------------------------------------


def P(i, slug, lat=47.0, lon=100.0, **kw):
    return it.PlaceIn(id=i, slug=slug, name=slug.title(), lat=lat, lon=lon, **kw)


UB = P(1, "ub", 47.92, 106.92, verification="verified")
TERELJ = P(2, "terelj", 47.91, 107.42, verification="verified")
OLGII = P(3, "olgii", 48.97, 89.96, verification="verified")
TAVAN = P(4, "tavan", 49.15, 87.82, nights_min=2, access="offroad", verification="verified")
KHUV = P(5, "khuvsgul", 50.44, 100.16, verification="verified")


def leg(km, minutes, **kw):
    return it.LegIn(calc_distance_km=km, calc_duration_min=minutes, **kw)


LEGS = {
    it.leg_key(1, 2): leg(57, 66),
    it.leg_key(2, 3): leg(1720, 1410),  # 23.5 h of calculated driving
    it.leg_key(3, 4): leg(197, 360, calc_snap_km=9.1, min_vehicle="4x4", river_crossings=2),
    it.leg_key(4, 5): leg(1300, 1200),
    it.leg_key(5, 1): leg(811, 732),
    it.leg_key(1, 3): leg(1664, 1344),
    it.leg_key(1, 4): leg(1800, 1500),
    it.leg_key(2, 4): leg(1850, 1560),
    it.leg_key(2, 5): leg(860, 780),
    it.leg_key(3, 5): leg(1135, 1074),
}


def private_driver():
    return it.resolve_travel("private_driver", "4x4", None, None)


def test_simple_stay_days_and_departure():
    out = it.plan([it.StopIn(UB, 2), it.StopIn(TERELJ, 1)], private_driver(), LEGS, start=NEXT_JULY)
    kinds = [(d.day, d.kind, d.place_slug) for d in out.days]
    assert kinds == [(1, "arrival", "ub"), (2, "stay", "ub"), (3, "travel_visit", "terelj"), (4, "departure", None)]
    assert out.total_days == 4 and out.total_nights == 3
    assert out.days[0].date == NEXT_JULY.isoformat()
    assert out.legs[0].basis == "calculated" and out.legs[0].distance_km == 57


def test_users_example_route_is_planned_honestly():
    """UB → Terelj → Ölgii/Altai → Khövsgöl → UB, the customer's own order and nights."""
    stops = [it.StopIn(UB, 1), it.StopIn(TERELJ, 1), it.StopIn(OLGII, 2), it.StopIn(TAVAN, 3),
             it.StopIn(KHUV, 3), it.StopIn(UB, 1)]
    travel = it.resolve_travel("self_drive_suv", None, None, None)
    out = it.plan(stops, travel, LEGS, start=NEXT_JULY, candidates=[UB, TERELJ, OLGII, TAVAN, KHUV])
    codes = {n.code for n in out.notices}
    # Terelj → Ölgii (23.5 h) can't be one day: split into 3 driving days with 2 nights en route.
    terelj_olgii = out.legs[1]
    assert terelj_olgii.driving_days == 3
    assert sum(1 for d in out.days if d.kind == "en_route" and d.leg_index == 1) == 2
    assert all(d.drive_hours is None or d.drive_hours <= 8 for d in out.days)
    assert "long_leg" in codes and "time_estimated" in codes
    assert "off_road_end" in codes and "river_crossings" in codes
    # The SUV the customer chose isn't enough for the Tavan Bogd track: warned + alternative offered, not changed.
    assert out.required_vehicle == "4x4"
    assert any(n.code == "vehicle_unsuitable" and n.severity == "critical" for n in out.notices)
    assert any(s.kind == "vehicle" and s.vehicle_class == "4x4" for s in out.suggestions)
    assert travel.vehicle_class == "suv"
    assert [s.place.slug for s in stops][0] == "ub"  # order untouched
    nights = sum(s.nights for s in stops[:-1]) + stops[-1].nights
    assert out.total_nights == nights + 2 + 1 + 1 + 1  # stays + en-route nights on the three long legs


def test_verified_figures_beat_calculated():
    legs = {it.leg_key(1, 2): leg(57, 66, verified_duration_min=120, verified_distance_km=60, verified_at="2026-06-01")}
    out = it.plan([it.StopIn(UB, 1), it.StopIn(TERELJ, 1)], private_driver(), legs)
    assert out.legs[0].basis == "verified" and out.legs[0].hours == 2 and out.legs[0].distance_km == 60
    assert "time_estimated" not in {n.code for n in out.notices}


def test_unknown_route_is_never_a_straight_line():
    out = it.plan([it.StopIn(UB, 1), it.StopIn(KHUV, 1)], private_driver(), {})
    assert out.legs[0].basis == "unknown" and out.legs[0].distance_km is None and out.legs[0].geometry is None
    assert any(n.code == "route_unknown" and n.severity == "critical" for n in out.notices)
    assert out.unknown_legs == 1


def test_calibration_factor_scales_calculated_time_only():
    legs = {it.leg_key(1, 2): leg(57, 60)}
    out = it.plan([it.StopIn(UB, 1), it.StopIn(TERELJ, 1)], private_driver(), legs, rules={"calc_time_factor": 1.5})
    assert out.legs[0].hours == 1.5


def test_seasonal_closure_and_driver_requirement():
    legs = {it.leg_key(1, 2): leg(57, 66, closed_months=[1, 2], seasonal_note="Snow.", experienced_driver_required=True,
                                  difficulty="hazardous")}
    travel = it.resolve_travel("self_drive_4x4", None, None, None)
    out = it.plan([it.StopIn(UB, 1), it.StopIn(TERELJ, 1)], travel, legs, start=NEXT_JAN)
    crit = {n.code for n in out.notices if n.severity == "critical"}
    assert {"seasonal_closure", "driver_required", "hazardous"} <= crit
    assert any(s.kind == "style" and s.style == "private_driver" for s in out.suggestions)
    assert any(n.code == "winter" for n in out.notices)
    # In July the closure doesn't apply.
    july = it.plan([it.StopIn(UB, 1), it.StopIn(TERELJ, 1)], travel, legs, start=NEXT_JULY)
    assert "seasonal_closure" not in {n.code for n in july.notices}


def test_zero_night_stop_is_visited_on_the_way():
    stops = [it.StopIn(UB, 1), it.StopIn(TERELJ, 0), it.StopIn(KHUV, 2)]
    out = it.plan(stops, private_driver(), LEGS)
    # Day 2 drives UB → Terelj (1.1 h), then continues towards Khövsgöl the same day.
    day2 = [d for d in out.days if d.day == 2]
    assert day2[0].to_slug == "terelj" and day2[0].place_slug is None
    assert day2[1].from_slug == "terelj"
    assert sum(d.drive_hours or 0 for d in day2) <= 8.0 + 1e-6


def test_zigzag_gets_a_reorder_suggestion_but_order_is_kept():
    a, b, c, d = P(1, "a", 47, 100), P(2, "b", 47, 110), P(3, "c", 47, 101), P(4, "d", 47, 111)
    km = {(1, 2): 760, (1, 3): 76, (1, 4): 836, (2, 3): 684, (2, 4): 76, (3, 4): 760}
    legs = {k: leg(v, v) for k, v in km.items()}
    out = it.plan([it.StopIn(p, 1) for p in (a, b, c, d)], private_driver(), legs)
    sug = [s for s in out.suggestions if s.kind == "reorder"]
    assert sug and sug[0].order == ["a", "c", "b", "d"]
    assert [lg.from_slug for lg in out.legs] == ["a", "b", "c"]


def test_short_stay_and_unverified_place_notices():
    unverified = P(9, "x", 47.0, 101.0, nights_min=2)
    out = it.plan([it.StopIn(UB, 1), it.StopIn(unverified, 1)], private_driver(), {it.leg_key(1, 9): leg(100, 90)})
    codes = {n.code for n in out.notices}
    assert {"short_stay", "unverified_place"} <= codes
    assert any(s.kind == "nights" and s.nights == 2 for s in out.suggestions)


# --- pricing engine (pure) ----------------------------------------------------------------------------------


TODAY = date(2027, 3, 1)


def rate(i, category, code, cost, **kw):
    return pr.RateIn(id=i, supplier_id=kw.pop("supplier_id", 1), category=category, item_code=code,
                     description=f"r{i}", cost_amount=Decimal(cost), **kw)


def test_season_window_wraps_over_new_year():
    r = rate(1, "vehicle_day", "4x4", "100", month_from=11, month_to=3)
    assert pr.in_season(r, 12) and pr.in_season(r, 2) and not pr.in_season(r, 7)


def test_rate_preference_and_filters():
    rates = [
        rate(1, "vehicle_day", "*", "90", status="confirmed"),
        rate(2, "vehicle_day", "4x4", "100", status="estimate"),
        rate(3, "vehicle_day", "4x4", "110", status="quoted", verified_at=date(2027, 1, 1)),
        rate(4, "vehicle_day", "4x4", "80", status="confirmed", valid_until=date(2027, 2, 1)),  # expired
        rate(5, "vehicle_day", "4x4", "70", status="confirmed", group_min=10),  # group too small
    ]
    r, skipped = pr.select_rate(rates, "vehicle_day", ["4x4", "*"], month=7, group=2, today=TODAY)
    assert r.id == 3  # most specific code first, then quoted beats estimate; expired and out-of-band skipped
    assert "expired" in skipped


def test_unavailable_supplier_is_excluded():
    rates = [rate(1, "vehicle_day", "4x4", "100", supplier_id=7), rate(2, "vehicle_day", "4x4", "150", supplier_id=8)]
    av = [pr.AvailabilityIn(7, None, date(2027, 7, 1), date(2027, 7, 31), "unavailable")]
    r, _ = pr.select_rate(rates, "vehicle_day", ["4x4"], month=7, group=2, today=TODAY, availability=av,
                          span=(date(2027, 7, 10), date(2027, 7, 20)))
    assert r.id == 2


def test_sell_price_rules_and_currency():
    s = pr.PricingSettings(default_margin_percent=20, category_margins={"guide_day": 30})
    assert pr.price_line("vehicle_day", "v", 2, "day", rate(1, "vehicle_day", "*", "100"), s).sell_usd == Decimal("240.00")
    assert pr.price_line("guide_day", "g", 1, "day", rate(2, "guide_day", "*", "100"), s).sell_usd == Decimal("130.00")
    explicit = rate(3, "guide_day", "*", "100", sell_amount=Decimal("175"))
    line = pr.price_line("guide_day", "g", 1, "day", explicit, s)
    assert line.sell_usd == Decimal("175.00") and line.margin_usd == Decimal("75.00")
    mnt = rate(4, "driver_day", "*", "340000", currency="MNT")
    assert pr.price_line("driver_day", "d", 1, "day", mnt, s).status == "on_request"  # no rate: never guessed
    s.fx_per_usd["MNT"] = 3400
    assert pr.price_line("driver_day", "d", 1, "day", mnt, s).cost_usd == Decimal("100.00")
    assert pr.price_line("x", "x", 1, "x", rate(5, "x", "*", "10"), pr.PricingSettings()).status == "on_request"


def test_customer_view_never_shows_cost_or_supplier():
    s = pr.PricingSettings(default_margin_percent=20)
    plan = it.plan([it.StopIn(UB, 2), it.StopIn(TERELJ, 1)], private_driver(), LEGS, start=NEXT_JULY)
    est = pr.estimate(plan, [("ub", "UB", 2), ("terelj", "Terelj", 1)], pr.Party(2),
                      pr.Services("4x4", True, False), rates=[rate(1, "vehicle_day", "*", "100", is_dev_data=True)],
                      vehicles=[pr.VehicleIn(1, 1, "4x4", 8, 14.0)], availability=[], settings=s, start=NEXT_JULY,
                      today=TODAY)
    view = json.dumps(est.customer_view(2)).lower()
    assert "cost" not in view and "margin" not in view and "supplier" not in view and "rateid" not in view
    assert est.has_dev_data and not est.complete  # driver, fuel and rooms have no rate: on request
    assert est.lines[0].sell_usd == Decimal("480.00")  # 4 days × 1 vehicle × $100 + 20 %


# --- API ------------------------------------------------------------------------------------------------------


@pytest.fixture(autouse=True)
def _fresh_limits():
    from app.routers import journey as jr

    jr._plan_limiter.reset()
    yield
    jr._plan_limiter.reset()


@pytest.fixture
def seeded():
    with SessionLocal() as db:
        load_places(db)
        load_legs(db)
        ensure_real_suppliers(db)
        load_dev_data(db)
        db.commit()


def journey_payload(**kw):
    body = {
        "stops": [{"slug": "ulaanbaatar", "nights": 1}, {"slug": "terelj", "nights": 1}, {"slug": "olgii", "nights": 2},
                  {"slug": "tavan-bogd", "nights": 3}, {"slug": "khuvsgul-khatgal", "nights": 3},
                  {"slug": "ulaanbaatar", "nights": 1}],
        "startDate": NEXT_JULY.isoformat(), "adults": 2, "children": 0,
        "travel": {"style": "private_driver", "vehicleClass": "suv", "accommodation": "standard", "meals": True},
    }
    body.update(kw)
    return body


def test_public_places_are_research_drafts(seeded, customer):
    places = customer.get("/api/journey/places").json()
    assert len(places) == 100 and len({p["name"] for p in places}) == 100
    assert all(p["verification"] == "unverified" and p["bookable"] is False for p in places)
    assert all(41 < p["lat"] < 53 and 87 < p["lon"] < 121 for p in places)
    with SessionLocal() as db:
        assert all(p.coord_source for p in db.query(JbPlace))


def test_missing_photos_are_filled_without_touching_staff_photos():
    with SessionLocal() as db:
        load_places(db)
        with_photo = [p for p in db.query(JbPlace) if p.photo_src]
        staff, empty = with_photo[0], with_photo[1]
        expected = empty.photo_src
        staff.photo_src, staff.photo_credit = "/images/own.jpg", "Our own photo"
        empty.photo_src = empty.photo_alt = empty.photo_credit = None
        db.flush()
        assert fill_missing_photos(db) == 1
        assert (staff.photo_src, staff.photo_credit) == ("/images/own.jpg", "Our own photo")
        assert empty.photo_src == expected and empty.photo_alt and empty.photo_credit
        assert fill_missing_photos(db) == 0


def test_public_plan_for_the_users_example(seeded, customer):
    r = customer.post("/api/journey/plan", json=journey_payload())
    assert r.status_code == 200, r.text
    body = r.json()
    text = json.dumps(body).lower()
    assert "cost" not in text and "margin" not in text and "supplier" not in text
    codes = {n["code"] for n in body["plan"]["notices"]}
    assert {"long_leg", "time_estimated", "unverified_place", "conditions_unchecked"} <= codes
    # No road conditions recorded yet, so no vehicle requirement is claimed, and the customer is told so.
    unchecked = next(n for n in body["plan"]["notices"] if n["code"] == "conditions_unchecked")
    assert unchecked["severity"] == "info" and unchecked["params"] == {"count": 5, "total": 5, "selfDrive": False}
    long_leg = next(n for n in body["plan"]["notices"] if n["code"] == "long_leg")
    assert {"from", "to", "hours", "days", "nights"} <= long_leg["params"].keys()
    assert all(leg["basis"] == "calculated" for leg in body["plan"]["legs"])
    # Development placeholder rates never reach a customer as prices: every such line is "on request".
    assert body["estimate"]["devData"] is False and body["estimate"]["total"] == 0
    assert all(ln["price"] is None and ln["status"] == "on_request" for ln in body["estimate"]["lines"])
    assert body["estimate"]["complete"] is False
    assert "not a guarantee" in body["disclaimer"]


def test_dev_prices_only_on_the_local_preview_switch(seeded, customer, monkeypatch):
    from app.config import get_settings

    monkeypatch.setattr(get_settings(), "journey_dev_prices_public", True)
    body = customer.post("/api/journey/plan", json=journey_payload()).json()
    assert body["estimate"]["devData"] is True and body["estimate"]["estimated"] is True and body["estimate"]["total"] > 0


def test_public_endpoints_are_rate_limited(seeded, customer):
    from app.routers import journey as jr

    codes = [customer.post("/api/journey/plan", json=journey_payload()).status_code for _ in range(jr._plan_limiter.limit + 1)]
    assert codes[:-1] == [200] * jr._plan_limiter.limit and codes[-1] == 429


@pytest.mark.parametrize("change", [
    {"stops": [{"slug": "nowhere", "nights": 1}]},
    {"stops": [{"slug": "terelj", "nights": 1}, {"slug": "terelj", "nights": 1}]},
    {"startDate": (date.today() - timedelta(days=1)).isoformat()},
    {"stops": [{"slug": "terelj", "nights": 31}]},
    {"adults": 0},
    {"travel": {"style": "helicopter"}},
])
def test_plan_validation(seeded, customer, change):
    assert customer.post("/api/journey/plan", json=journey_payload(**change)).status_code == 422


def test_submit_creates_trip_plan_conversation_and_journey(seeded, customer):
    r = customer.post("/api/journey/submit", json=journey_payload(
        fullName="Ada Traveller", email="ada@example.com", message="We'd love horses."))
    assert r.status_code == 201, r.text
    ref = r.json()["reference"]
    with SessionLocal() as db:
        trip = db.query(TripPlan).filter_by(reference=ref).one()
        assert trip.tour_type == "custom-journey" and trip.destinations[0] == "ulaanbaatar"
        conv = db.query(Conversation).filter_by(trip_plan_id=trip.id).one()
        assert any("Custom journey" in m.body for m in conv.messages)
        j = db.query(JbJourney).filter_by(reference=ref).one()
        assert j.trip_plan_id == trip.id and len(j.stops) == 6 and j.lines
        assert "costTotal" not in j.plan_snapshot["estimate"] and "cost_total" in j.estimate_snapshot


def test_hub_permissions(seeded, team, as_, customer):  # noqa: F811
    customer.post("/api/journey/submit", json=journey_payload(fullName="Ada T", email="ada@example.com"))
    jid = as_("owner").get("/api/admin/journey/journeys").json()[0]["id"]

    owner = as_("owner").get(f"/api/admin/journey/journeys/{jid}").json()
    assert "costTotal" in owner and "costUsd" in owner["lines"][0]
    manager = as_("manager").get(f"/api/admin/journey/journeys/{jid}")
    assert manager.status_code == 200
    assert "costTotal" not in manager.json() and "costUsd" not in manager.json()["lines"][0]
    assert as_("sales").get("/api/admin/journey/journeys").status_code == 200
    assert as_("employee").get("/api/admin/journey/journeys").status_code == 403
    assert as_("manager").get("/api/admin/journey/rates").status_code == 403
    assert as_("sales").get("/api/admin/journey/suppliers").status_code == 403
    assert as_("manager").get("/api/admin/journey/suppliers").status_code == 200
    assert as_("manager").post("/api/admin/journey/suppliers", json={"name": "X", "kind": "driver"}).status_code == 403
    assert customer.get("/api/admin/journey/rates").status_code in (401, 403)
    # Only the owner can purge development data.
    assert as_("admin").post("/api/admin/journey/dev-data/purge").status_code == 403
    purged = as_("owner").post("/api/admin/journey/dev-data/purge").json()
    assert purged["jb_rates"] > 0
    with SessionLocal() as db:
        assert db.query(JbRate).filter_by(is_dev_data=True).count() == 0
        assert db.query(JbSupplier).filter_by(name="JK Mechanic").one().is_dev_data is False


def test_owner_enters_a_real_quotation_and_it_wins(seeded, team, as_, customer):  # noqa: F811
    owner = as_("owner")
    jk = next(s for s in owner.get("/api/admin/journey/suppliers").json() if s["name"] == "JK Mechanic")
    v = owner.post("/api/admin/journey/vehicles", json={"supplierId": jk["id"], "name": "Land Cruiser",
                                                        "vehicleClass": "4x4", "seats": 7, "fuelLPer100km": 13})
    assert v.status_code == 201, v.text
    bad = owner.post("/api/admin/journey/rates", json={"supplierId": jk["id"], "category": "vehicle_day",
                                                       "itemCode": "4x4", "description": "x", "costAmount": "1",
                                                       "monthFrom": 6})
    assert bad.status_code == 422
    r = owner.post("/api/admin/journey/rates", json={
        "supplierId": jk["id"], "category": "vehicle_day", "itemCode": "4x4", "description": "Land Cruiser per day",
        "costAmount": "250", "currency": "USD", "marginPercent": 15, "status": "quoted", "quoteReference": "Q-1",
        "validUntil": (date.today() + timedelta(days=30)).isoformat(), "verifiedAt": date.today().isoformat()})
    assert r.status_code == 201, r.text
    plan = customer.post("/api/journey/plan", json=journey_payload(
        travel={"style": "private_driver", "vehicleClass": "4x4"})).json()
    vehicle_line = next(ln for ln in plan["estimate"]["lines"] if ln["category"] == "vehicle_day")
    assert vehicle_line["status"] == "quoted" and vehicle_line["devData"] is False


def test_place_cannot_be_bookable_until_verified(seeded, team, as_):  # noqa: F811
    owner = as_("owner")
    place = owner.get("/api/admin/journey/places").json()[0]
    assert owner.patch(f"/api/admin/journey/places/{place['id']}", json={"bookable": True}).status_code == 422
    ok = owner.patch(f"/api/admin/journey/places/{place['id']}", json={"verification": "verified", "bookable": True})
    assert ok.status_code == 200 and ok.json()["verifiedBy"]


def test_leg_verification_overrides_calculation(seeded, team, as_, customer):  # noqa: F811
    owner = as_("owner")
    legs = owner.get("/api/admin/journey/legs", params={"place": "terelj"}).json()
    ub_terelj = next(lg for lg in legs if {lg["a"], lg["b"]} == {"ulaanbaatar", "terelj"})
    r = owner.patch(f"/api/admin/journey/legs/{ub_terelj['id']}",
                    json={"verifiedDurationMin": 120, "verifiedDistanceKm": 65, "surface": "paved", "difficulty": "normal"})
    assert r.status_code == 200 and r.json()["verifiedBy"]
    plan = customer.post("/api/journey/plan", json=journey_payload(
        stops=[{"slug": "ulaanbaatar", "nights": 1}, {"slug": "terelj", "nights": 2}])).json()
    assert plan["plan"]["legs"][0]["basis"] == "verified" and plan["plan"]["legs"][0]["hours"] == 2


def test_stopover_suggestions_are_not_repeated():
    mid = P(7, "mid", 48.4, 98.0, verification="verified")
    stops = [it.StopIn(TERELJ, 1), it.StopIn(OLGII, 1), it.StopIn(TERELJ, 1)]
    out = it.plan(stops, private_driver(), LEGS, candidates=[mid, UB, TERELJ, OLGII])
    slugs = [s.place_slug for s in out.suggestions if s.kind == "add_stop"]
    assert len(slugs) == len(set(slugs))


def test_submissions_are_limited_per_email(seeded, customer):
    from app.config import get_settings

    body = {**journey_payload(), "fullName": "Rate Test", "email": "limit@example.com"}
    codes = [customer.post("/api/journey/submit", json=body).status_code for _ in range(get_settings().journey_submit_per_email_per_hour + 1)]
    assert codes[-1] == 429 and all(c == 201 for c in codes[:-1]), codes


def test_self_drive_is_refused_until_a_supplier_offers_it(seeded, customer, monkeypatch):
    from app.config import get_settings

    for style in ({"style": "self_drive_suv"}, {"style": "custom", "driver": False, "guide": False}):
        r = customer.post("/api/journey/plan", json=journey_payload(travel=style))
        assert r.status_code == 422 and "Self-drive" in r.text
    monkeypatch.setattr(get_settings(), "journey_self_drive_available", True)
    assert customer.post("/api/journey/plan", json=journey_payload(travel={"style": "self_drive_suv"})).status_code == 200


def test_public_estimate_has_no_staff_notes(seeded, customer):
    body = customer.post("/api/journey/plan", json=journey_payload(startDate=None)).json()
    notes = " ".join(body["estimate"]["notes"]).lower()
    assert "admin" not in notes and "fleet" not in notes and "quotation" not in notes
    assert "choose a start date" in notes


@pytest.mark.parametrize("locale", ["en", "mn"])
def test_submission_emails_customer_and_owner(seeded, customer, monkeypatch, locale):
    from tests.test_hub import make_staff

    make_staff("owner-jb@steppeum.com", "owner", username="ownerjb")
    sent = []
    monkeypatch.setattr("app.mailer.send_email",
                        lambda to, name, subject, paragraphs, **kw: sent.append((to, subject, " ".join(paragraphs))) or True)
    r = customer.post("/api/journey/submit", json=journey_payload(
        fullName="Ada Traveller", email="ada@example.com", phone="+976 1234", locale=locale))
    assert r.status_code == 201, r.text
    ref = r.json()["reference"]
    to_customer = [m for m in sent if m[0] == "ada@example.com"]
    to_owner = [m for m in sent if m[0] == "owner-jb@steppeum.com"]
    assert len(to_customer) == 1 and len(to_owner) == 1
    subject, text = to_customer[0][1], to_customer[0][2]
    assert ref in subject and ref in text
    if locale == "mn":
        assert "баталгаажсан захиалга биш" in text and "төлбөр авагдаагүй" in text
    else:
        assert "not a confirmed reservation" in text and "no payment has been taken" in text
    # The customer never sees the owner's notes; the owner gets the contact details and the route.
    assert "+976 1234" not in text
    assert ref in to_owner[0][1] and "ada@example.com" in to_owner[0][2] and "+976 1234" in to_owner[0][2]
    for _, _, body in sent:
        assert "cost" not in body.lower() and "margin" not in body.lower() and "[DEV]" not in body


def test_owner_rates_give_customers_an_estimated_total(seeded, team, as_, customer, monkeypatch):  # noqa: F811
    from app import fx

    monkeypatch.setattr(fx, "usd_rate", lambda: (Decimal("3600"), "2026-12-15"))
    assert as_("manager").post("/api/admin/journey/owner-rates/load").status_code == 403
    owner = as_("owner")
    r = owner.post("/api/admin/journey/owner-rates/load")
    assert r.status_code == 200 and r.json()["loaded"] is True, r.text
    assert owner.post("/api/admin/journey/owner-rates/load").json() == {"loaded": False}  # once only

    stops = [{"slug": "ulaanbaatar", "nights": 1}, {"slug": "terelj", "nights": 1}]

    def plan(adults, **travel):
        t = {"style": "private_driver", "accommodation": "standard", "meals": True} | travel
        body = customer.post("/api/journey/plan", json=journey_payload(stops=stops, adults=adults, travel=t))
        assert body.status_code == 200, body.text
        return body.json()["estimate"]

    two = plan(2)
    assert two["complete"] is True and two["devData"] is False and two["total"] > 0
    lines = {ln["category"]: ln for ln in two["lines"]}
    days = lines["vehicle_day"]["quantity"]
    assert lines["vehicle_day"]["price"] == 150 * days  # Land Cruiser for 1-3
    assert lines["vehicle_day"]["description"].startswith("Toyota Land Cruiser")
    assert lines["driver_day"]["price"] == 0  # included in the vehicle price
    ub = next(ln for ln in two["lines"] if ln["description"].startswith("Accommodation: Ulaanbaatar"))
    assert abs(ub["price"] - 350000 / 3600) < 1  # one room for two (customer prices are whole dollars)
    assert abs(lines["meal_person_day"]["price"] - 2 * days * 60000 / 3600) < 1

    four = {ln["category"]: ln for ln in plan(4)["lines"]}
    assert four["vehicle_day"]["price"] == 120 * days  # Delica / Starex for 4+

    guided = {ln["category"]: ln for ln in plan(2, style="driver_guide")["lines"]}
    assert guided["guide_day"]["price"] == 225 * days

    own_stay = plan(2, accommodation="none")
    assert own_stay["complete"] is True
    assert not any(ln["category"] == "accommodation_night" for ln in own_stay["lines"])
    assert own_stay["total"] < two["total"]


def test_self_drive_is_never_priced_with_the_driver_rate(seeded, customer, monkeypatch):
    from app import fx
    from app.config import get_settings
    from app.main import _load_owner_rates

    monkeypatch.setattr(fx, "usd_rate", lambda: (Decimal("3600"), "2026-12-15"))
    monkeypatch.setattr(get_settings(), "journey_self_drive_available", True)
    _load_owner_rates()  # what start-up does in production
    _load_owner_rates()  # and again on the next start: nothing changes
    with SessionLocal() as db:
        assert db.query(JbRate).filter(JbRate.description.like("Land Cruiser%")).count() == 1
    stops = [{"slug": "ulaanbaatar", "nights": 1}, {"slug": "terelj", "nights": 1}]
    r = customer.post("/api/journey/plan", json=journey_payload(
        stops=stops, travel={"style": "self_drive_4x4", "accommodation": "standard", "meals": True}))
    assert r.status_code == 200, r.text
    est = r.json()["estimate"]
    lines = {ln["category"]: ln for ln in est["lines"]}
    # Priced with a self-drive rental (the owner's fleet), never with the with-driver Land Cruiser rate.
    assert "with driver" not in lines["vehicle_day"]["description"]
    assert lines["vehicle_day"]["description"] == "SsangYong Musso"
    assert "driver_day" not in lines


def test_estimate_survives_the_bank_rate_being_unavailable(seeded, customer, monkeypatch):
    from app import fx
    from app.config import get_settings
    from app.main import _load_owner_rates

    monkeypatch.setattr(get_settings(), "fx_live", True)
    monkeypatch.setattr(fx, "usd_rate", lambda: None)  # Bank of Mongolia down
    _load_owner_rates()
    stops = [{"slug": "ulaanbaatar", "nights": 1}, {"slug": "terelj", "nights": 1}]
    body = customer.post("/api/journey/plan", json=journey_payload(
        stops=stops, travel={"style": "private_driver", "accommodation": "standard", "meals": True})).json()
    assert body["estimate"]["complete"] is True and body["estimate"]["total"] > 0


def test_self_drive_rentals_are_priced_per_vehicle(seeded, customer, monkeypatch):
    from app import fx
    from app.config import get_settings
    from app.main import _load_owner_rates

    monkeypatch.setattr(fx, "usd_rate", lambda: (Decimal("3600"), "2026-12-15"))
    monkeypatch.setattr(get_settings(), "journey_self_drive_available", True)
    _load_owner_rates()
    _load_owner_rates()
    rentals = customer.get("/api/journey/rentals").json()
    by_name = {r["name"]: r for r in rentals}
    assert len(rentals) == 7 and by_name["Toyota Land Cruiser 200"]["pricePerDay"] == 190
    assert by_name["Hyundai Starex"]["pricePerDay"] == round(400000 / 3600)
    stops = [{"slug": "ulaanbaatar", "nights": 1}, {"slug": "terelj", "nights": 1}]

    def plan(adults, **travel):
        t = {"style": "self_drive_4x4", "accommodation": "standard", "meals": True} | travel
        r = customer.post("/api/journey/plan", json=journey_payload(stops=stops, adults=adults, travel=t))
        assert r.status_code == 200, r.text
        return r.json()["estimate"]

    chosen = plan(2, vehicleId=by_name["Toyota Land Cruiser 200"]["id"])
    veh = next(ln for ln in chosen["lines"] if ln["category"] == "vehicle_day")
    assert chosen["complete"] is True and veh["description"] == "Toyota Land Cruiser 200"
    assert veh["price"] == 190 * veh["quantity"]
    # No choice: the cheapest 4x4 that seats the group; a big group gets a vehicle that fits.
    auto = next(ln for ln in plan(2)["lines"] if ln["category"] == "vehicle_day")
    assert auto["description"] == "SsangYong Musso"
    big = next(ln for ln in plan(12)["lines"] if ln["category"] == "vehicle_day")
    assert big["description"] in {"Toyota Hiace", "Hyundai Starex"} and big["quantity"] == veh["quantity"]
    # The with-driver price never uses a rental, and a rental never the with-driver price.
    driven = customer.post("/api/journey/plan", json=journey_payload(stops=stops, adults=2, travel={
        "style": "private_driver", "accommodation": "standard", "meals": True})).json()["estimate"]
    assert next(ln for ln in driven["lines"] if ln["category"] == "vehicle_day")["description"].startswith("Toyota Land Cruiser (with")


def test_better_order_matches_measuring_whole_routes():
    """The quick reversal check picks the same order as measuring every candidate route in full."""
    import random

    def slow(places, legs):
        best = places[:]
        length, improved = it._route_length(best, legs), True
        while improved:
            improved = False
            for i in range(1, len(best) - 2):
                for j in range(i + 1, len(best) - 1):
                    candidate = best[:i] + best[i : j + 1][::-1] + best[j + 1 :]
                    new = it._route_length(candidate, legs)
                    if new + 1e-6 < length:
                        best, length, improved = candidate, new, True
        return best

    rnd = random.Random(4)
    for _ in range(25):
        n = rnd.randint(4, 16)
        places = [P(k, f"p{k}", rnd.uniform(42, 52), rnd.uniform(88, 119)) for k in range(n)]
        legs = {it.leg_key(a, b): leg(rnd.uniform(20, 1500), 60) for a in range(n) for b in range(a) if rnd.random() < 0.8}
        assert it._better_order(places, legs) == slow(places, legs)


def test_a_hundred_stops_are_planned_quickly(seeded, customer):
    import time

    slugs = [p["slug"] for p in customer.get("/api/journey/places").json()]
    assert len(slugs) == 100
    stops = [{"slug": s, "nights": 1} for s in slugs]
    started = time.perf_counter()
    r = customer.post("/api/journey/plan", json=journey_payload(stops=stops))
    took = time.perf_counter() - started
    assert r.status_code == 200, r.text
    plan = r.json()["plan"]
    assert len(plan["legs"]) == 99 and all(leg["geometry"] for leg in plan["legs"])
    assert all(a != b for s in plan["suggestions"] if s["kind"] == "reorder" for a, b in zip(s["order"], s["order"][1:]))
    assert took < 5, f"{took:.1f} s"


def test_an_absurd_number_of_stops_is_refused(seeded, customer):
    stops = [{"slug": s, "nights": 0} for s in ("ulaanbaatar", "terelj")] * 101
    assert customer.post("/api/journey/plan", json=journey_payload(stops=stops)).status_code == 422
