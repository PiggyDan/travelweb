"""The itinerary engine: turns a customer's own stops and nights into a day-by-day plan, and says honestly
whether it is realistic. Pure functions, no database: the router loads places/legs and passes them in.

Principles
- The customer stays in control: problems produce warnings and *suggestions*; nothing is reordered,
  removed or changed unless they apply a suggestion.
- Every time and distance says where it comes from: `verified` (local drivers), `calculated` (routing on
  OpenStreetMap, an estimate) or `unknown` (no route in our data, never a straight line pretending to be a road).
- No safety or travel-time guarantee is ever implied by routing data.
"""

from __future__ import annotations

import math
from dataclasses import asdict, dataclass, field
from datetime import date, timedelta
from typing import Literal

VEHICLE_ORDER = ["car", "suv", "4x4"]
TravelStyle = Literal["self_drive_car", "self_drive_suv", "self_drive_4x4", "private_driver", "driver_guide", "custom"]

STYLE_DEFAULTS: dict[str, dict] = {
    "self_drive_car": {"vehicle_class": "car", "driver": False, "guide": False},
    "self_drive_suv": {"vehicle_class": "suv", "driver": False, "guide": False},
    "self_drive_4x4": {"vehicle_class": "4x4", "driver": False, "guide": False},
    "private_driver": {"vehicle_class": None, "driver": True, "guide": False},
    "driver_guide": {"vehicle_class": None, "driver": True, "guide": True},
    "custom": {},
}

# Defaults if an admin hasn't set them (stored in jb_settings "planning"). They are planning rules, not facts.
DEFAULT_RULES = {
    "max_drive_hours_per_day": 8.0,
    "short_drive_hours": 3.0,  # a day with less driving than this still leaves time to explore
    "calc_time_factor": 1.0,  # multiply calculated times (staff can calibrate against verified legs)
    "reorder_min_saving_km": 200,
    "reorder_min_saving_ratio": 0.15,
    "snap_warning_km": 5.0,
    "winter_months": [11, 12, 1, 2, 3],
    "vehicle_range_km": {"car": 500, "suv": 550, "4x4": 600},
}


@dataclass
class PlaceIn:
    id: int
    slug: str
    name: str
    lat: float
    lon: float
    nights_min: int | None = None
    nights_max: int | None = None
    best_months: list[int] = field(default_factory=list)
    access: str = "unknown"
    verification: str = "unverified"


@dataclass
class LegIn:
    calc_distance_km: float | None = None
    calc_duration_min: float | None = None
    calc_snap_km: float | None = None
    calc_geometry: list | None = None
    verified_distance_km: float | None = None
    verified_duration_min: float | None = None
    verified_at: str | None = None
    surface: str = "unknown"
    difficulty: str = "unknown"
    difficulty_note: str | None = None
    river_crossings: int | None = None
    closed_months: list[int] = field(default_factory=list)
    seasonal_note: str | None = None
    min_vehicle: str | None = None
    experienced_driver_required: bool = False
    fuel_gap_km: float | None = None
    remote: bool = False


@dataclass
class StopIn:
    place: PlaceIn
    nights: int


@dataclass
class Travel:
    style: str = "private_driver"
    vehicle_class: str | None = None
    driver: bool = True
    guide: bool = False

    @property
    def self_drive(self) -> bool:
        return not self.driver


@dataclass
class Notice:
    code: str
    severity: Literal["info", "warning", "critical"]
    message: str
    stop_index: int | None = None
    leg_index: int | None = None
    # Values behind the English message (place slugs, numbers), so the site can show it in other languages.
    params: dict = field(default_factory=dict)


@dataclass
class Suggestion:
    kind: Literal["reorder", "add_stop", "vehicle", "style", "nights"]
    message: str
    order: list[str] | None = None  # place slugs, for "reorder"
    after_index: int | None = None  # for "add_stop"
    place_slug: str | None = None
    vehicle_class: str | None = None
    style: str | None = None
    stop_index: int | None = None
    nights: int | None = None
    params: dict = field(default_factory=dict)


@dataclass
class LegOut:
    index: int
    from_slug: str
    to_slug: str
    distance_km: float | None
    hours: float | None
    basis: Literal["verified", "calculated", "unknown"]
    verified_at: str | None
    driving_days: int
    surface: str
    difficulty: str
    river_crossings: int | None
    closed_months: list[int]
    min_vehicle: str | None
    experienced_driver_required: bool
    remote: bool
    fuel_gap_km: float | None
    geometry: list | None


@dataclass
class DayOut:
    day: int
    date: str | None
    kind: Literal["arrival", "stay", "travel", "travel_visit", "en_route", "departure"]
    place_slug: str | None  # where the night is spent (None = en route, to be arranged)
    from_slug: str | None = None
    to_slug: str | None = None
    drive_hours: float | None = None
    leg_index: int | None = None


@dataclass
class PlanOut:
    days: list[DayOut]
    legs: list[LegOut]
    total_days: int
    total_nights: int
    total_km: float | None
    total_drive_hours: float | None
    unknown_legs: int
    required_vehicle: str
    notices: list[Notice]
    suggestions: list[Suggestion]

    def to_dict(self) -> dict:
        return asdict(self)


def haversine_km(a: PlaceIn, b: PlaceIn) -> float:
    r = 6371.0
    p1, p2 = math.radians(a.lat), math.radians(b.lat)
    dp, dl = p2 - p1, math.radians(b.lon - a.lon)
    h = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * r * math.asin(math.sqrt(h))


def leg_key(a: int, b: int) -> tuple[int, int]:
    return (a, b) if a < b else (b, a)


def resolve_travel(style: str, vehicle_class: str | None, driver: bool | None, guide: bool | None) -> Travel:
    defaults = STYLE_DEFAULTS.get(style, {})
    return Travel(
        style=style,
        vehicle_class=defaults.get("vehicle_class", vehicle_class) or vehicle_class,
        driver=defaults.get("driver", bool(driver)),
        guide=defaults.get("guide", bool(guide)),
    )


def _rank(cls: str | None) -> int:
    return VEHICLE_ORDER.index(cls) if cls in VEHICLE_ORDER else -1


def _month_name(m: int) -> str:
    return date(2000, m, 1).strftime("%B")


def _leg_time(leg: LegIn | None, rules: dict) -> tuple[float | None, float | None, str]:
    """(km, hours, basis). Verified figures win; calculated ones are scaled by the admin calibration factor."""
    if leg is None:
        return None, None, "unknown"
    if leg.verified_duration_min:
        km = leg.verified_distance_km or leg.calc_distance_km
        return km, leg.verified_duration_min / 60, "verified"
    if leg.calc_duration_min is not None and leg.calc_distance_km is not None:
        return leg.calc_distance_km, leg.calc_duration_min / 60 * float(rules["calc_time_factor"]), "calculated"
    return None, None, "unknown"


def _route_length(order: list[PlaceIn], legs: dict[tuple[int, int], LegIn]) -> float:
    total = 0.0
    for a, b in zip(order, order[1:]):
        leg = legs.get(leg_key(a.id, b.id))
        km = (leg.verified_distance_km or leg.calc_distance_km) if leg else None
        total += km if km is not None else haversine_km(a, b) * 1.4  # rough road factor, for *comparison only*
    return total


def _better_order(places: list[PlaceIn], legs: dict[tuple[int, int], LegIn]) -> list[PlaceIn]:
    """Shortest visiting order found by 2-opt, keeping the first and last stops where the customer put them."""
    if len(places) < 4:
        return places
    best = places[:]
    known: dict[tuple[int, int], float] = {}

    def km(a: PlaceIn, b: PlaceIn) -> float:
        key = leg_key(a.id, b.id)
        if key not in known:
            known[key] = _route_length([a, b], legs)
        return known[key]

    improved = True
    while improved:
        improved = False
        for i in range(1, len(best) - 2):
            for j in range(i + 1, len(best) - 1):
                # Reversing i…j only changes the two roads at its ends (a road is as long either way).
                a, b, c, d = best[i - 1], best[i], best[j], best[j + 1]
                if km(a, c) + km(b, d) + 1e-6 < km(a, b) + km(c, d):
                    best[i : j + 1] = best[i : j + 1][::-1]
                    improved = True
    return best


def plan(
    stops: list[StopIn],
    travel: Travel,
    legs: dict[tuple[int, int], LegIn],
    *,
    start: date | None = None,
    rules: dict | None = None,
    candidates: list[PlaceIn] | None = None,
) -> PlanOut:
    """Build the day-by-day plan. `candidates` are places that may be suggested as stopovers."""
    rules = {**DEFAULT_RULES, **(rules or {})}
    max_day = float(rules["max_drive_hours_per_day"])
    short = float(rules["short_drive_hours"])
    notices: list[Notice] = []
    suggestions: list[Suggestion] = []

    days: list[DayOut] = []
    leg_outs: list[LegOut] = []
    day = 1

    def when(d: int) -> str | None:
        return (start + timedelta(days=d - 1)).isoformat() if start else None

    def month_of(d: int) -> int | None:
        return (start + timedelta(days=d - 1)).month if start else None

    if not stops:
        return PlanOut([], [], 0, 0, 0, 0, 0, travel.vehicle_class or "car", [], [])

    # Arrival at the first stop.
    first = stops[0]
    days.append(DayOut(day=day, date=when(day), kind="arrival", place_slug=first.place.slug))
    pending_drive = 0.0  # hours already driven today (when a 0-night stop is passed through)
    nights_here = first.nights

    total_km = 0.0
    total_hours = 0.0
    km_known = True
    unknown = 0
    required = "car"

    for i in range(len(stops)):
        stop = stops[i]
        # Stay days at this stop (beyond the day of arrival).
        for _ in range(max(0, nights_here - 1)):
            day += 1
            days.append(DayOut(day=day, date=when(day), kind="stay", place_slug=stop.place.slug))
        if i == len(stops) - 1:
            break

        nxt = stops[i + 1]
        leg = legs.get(leg_key(stop.place.id, nxt.place.id))
        km, hours, basis = _leg_time(leg, rules)
        if km is None:
            km_known = False
            unknown += 1
        else:
            total_km += km
            total_hours += hours or 0

        if nights_here > 0:
            day += 1
            pending_drive = 0.0
        driving_days = 1 if hours is None else max(1, math.ceil((hours + pending_drive) / max_day - 1e-9))
        leg_outs.append(
            LegOut(
                index=i,
                from_slug=stop.place.slug,
                to_slug=nxt.place.slug,
                distance_km=round(km, 1) if km is not None else None,
                hours=round(hours, 2) if hours is not None else None,
                basis=basis,  # type: ignore[arg-type]
                verified_at=leg.verified_at if leg else None,
                driving_days=driving_days,
                surface=leg.surface if leg else "unknown",
                difficulty=leg.difficulty if leg else "unknown",
                river_crossings=leg.river_crossings if leg else None,
                closed_months=list(leg.closed_months) if leg else [],
                min_vehicle=leg.min_vehicle if leg else None,
                experienced_driver_required=bool(leg and leg.experienced_driver_required),
                remote=bool(leg and leg.remote),
                fuel_gap_km=leg.fuel_gap_km if leg else None,
                geometry=leg.calc_geometry if leg else None,
            )
        )

        # Travel days (with en-route nights when one day is not enough).
        remaining = hours
        for k in range(driving_days):
            if k > 0:
                day += 1
            last = k == driving_days - 1
            if remaining is None:
                today_hours = None
            else:
                capacity = max_day - (pending_drive if k == 0 else 0)
                today_hours = round(min(remaining, capacity), 2)
                remaining -= today_hours
            if last:
                kind = "travel_visit" if (today_hours is not None and today_hours + (pending_drive if k == 0 else 0) <= short) else "travel"
                # A 0-night stop is visited on the way: the same day continues to the next leg.
                if nxt.nights == 0 and i + 1 < len(stops) - 1:
                    pending_drive = (pending_drive if k == 0 else 0) + (today_hours or 0)
                    days.append(DayOut(day=day, date=when(day), kind="travel", place_slug=None, from_slug=stop.place.slug,
                                       to_slug=nxt.place.slug, drive_hours=today_hours, leg_index=i))
                else:
                    days.append(DayOut(day=day, date=when(day), kind=kind, place_slug=nxt.place.slug, from_slug=stop.place.slug,
                                       to_slug=nxt.place.slug, drive_hours=today_hours, leg_index=i))
            else:
                days.append(DayOut(day=day, date=when(day), kind="en_route", place_slug=None, from_slug=stop.place.slug,
                                   to_slug=nxt.place.slug, drive_hours=today_hours, leg_index=i))

        # Notices for this leg -------------------------------------------------------------------
        a, b = stop.place.name, nxt.place.name
        ab = {"from": stop.place.slug, "to": nxt.place.slug}
        if basis == "unknown":
            notices.append(Notice("route_unknown", "critical",
                                  f"We have no mapped road route between {a} and {b}. A planner will advise; "
                                  "it may need a different route or a domestic flight.", leg_index=i, params=ab))
        else:
            if hours is not None and hours > max_day:
                notices.append(Notice("long_leg", "warning",
                                      f"{a} → {b} is about {round(hours)} hours of driving: {driving_days} driving days "
                                      f"with {driving_days - 1} night(s) en route.", leg_index=i,
                                      params={**ab, "hours": round(hours), "days": driving_days, "nights": driving_days - 1}))
                if candidates:
                    used = {s.place.slug for s in stops} | {sg.place_slug for sg in suggestions if sg.place_slug}
                    stopover = _stopover(stop.place, nxt.place, candidates, used)
                    if stopover:
                        suggestions.append(Suggestion("add_stop", f"Break the drive at {stopover.name}.", after_index=i,
                                                      place_slug=stopover.slug, params={"place": stopover.slug}))
            if leg and leg.calc_snap_km and leg.calc_snap_km > float(rules["snap_warning_km"]) and basis == "calculated":
                notices.append(Notice("off_road_end", "warning",
                                      f"{a} → {b}: the last part (about {round(leg.calc_snap_km)} km) is not on a mapped road.",
                                      leg_index=i, params={**ab, "km": round(leg.calc_snap_km)}))
        if leg:
            travel_months = {m for m in (month_of(d.day) for d in days if d.leg_index == i) if m}
            closed = travel_months & set(leg.closed_months)
            if closed:
                names = ", ".join(_month_name(m) for m in sorted(closed))
                notices.append(Notice("seasonal_closure", "critical",
                                      f"{a} → {b} is recorded as usually impassable in {names}."
                                      + (f" {leg.seasonal_note}" if leg.seasonal_note else ""), leg_index=i,
                                      params={**ab, "months": sorted(closed), "note": leg.seasonal_note or ""}))
            if leg.difficulty == "hazardous":
                notices.append(Notice("hazardous", "critical", f"{a} → {b} is marked hazardous."
                                      + (f" {leg.difficulty_note}" if leg.difficulty_note else ""), leg_index=i,
                                      params={**ab, "note": leg.difficulty_note or ""}))
            elif leg.difficulty == "difficult":
                notices.append(Notice("difficult", "warning", f"{a} → {b} is marked difficult terrain."
                                      + (f" {leg.difficulty_note}" if leg.difficulty_note else ""), leg_index=i,
                                      params={**ab, "note": leg.difficulty_note or ""}))
            if leg.river_crossings:
                notices.append(Notice("river_crossings", "warning",
                                      f"{a} → {b}: {leg.river_crossings} river crossing(s) recorded; levels change with rain and snowmelt.",
                                      leg_index=i, params={**ab, "count": leg.river_crossings}))
            if leg.experienced_driver_required and travel.self_drive:
                notices.append(Notice("driver_required", "critical",
                                      f"{a} → {b} needs an experienced local driver; self-drive is not suitable.", leg_index=i, params=ab))
            if leg.remote:
                notices.append(Notice("remote", "info",
                                      f"{a} → {b} crosses remote country with limited mobile coverage; carry a satellite "
                                      "communicator and tell someone your plan.", leg_index=i, params=ab))
            if leg.fuel_gap_km:
                vehicle_range = rules["vehicle_range_km"].get(travel.vehicle_class or "4x4", 500)
                if leg.fuel_gap_km > vehicle_range * 0.8:
                    notices.append(Notice("fuel_gap", "critical" if travel.self_drive else "warning",
                                          f"{a} → {b}: about {round(leg.fuel_gap_km)} km without a recorded fuel stop; "
                                          "carry extra fuel.", leg_index=i,
                                          params={**ab, "km": round(leg.fuel_gap_km)}))
            if _rank(leg.min_vehicle) > _rank(required):
                required = leg.min_vehicle or required

        # Arrive at the next stop.
        nights_here = nxt.nights

    # Calculated (not driver-verified) times and unverified places: one clear note each, not one per item.
    calculated = [lo for lo in leg_outs if lo.basis == "calculated"]
    if calculated:
        notices.append(Notice(
            "time_estimated", "info",
            f"Distances and driving times on {len(calculated)} of {len(leg_outs)} legs are estimates calculated from "
            "OpenStreetMap, not yet verified by our drivers. Real conditions can be much slower.",
            params={"count": len(calculated), "total": len(leg_outs)},
        ))
    unverified = list(dict.fromkeys(s.place.name for s in stops if s.place.verification != "verified"))
    if unverified:
        notices.append(Notice(
            "unverified_place", "info",
            ("These places are" if len(unverified) > 1 else "This place is")
            + f" suggested from our research and not yet verified on the ground: {', '.join(unverified)}. "
            "They are not confirmed bookable experiences; a planner confirms what is possible.",
            params={"places": list(dict.fromkeys(s.place.slug for s in stops if s.place.verification != "verified"))},
        ))

    # Legs whose road conditions nobody has recorded yet: say so instead of implying they're fine.
    unchecked = [lo for lo in leg_outs if lo.basis != "unknown" and lo.surface == "unknown" and lo.difficulty == "unknown"]
    if unchecked:
        notices.append(Notice(
            "conditions_unchecked", "warning" if travel.self_drive else "info",
            f"Road conditions on {len(unchecked)} of {len(leg_outs)} legs have not been checked by our team yet"
            + ("; a planner will confirm whether your vehicle suits them before anything is booked."
               if travel.self_drive else "; your driver and planner will confirm the route."),
            params={"count": len(unchecked), "total": len(leg_outs), "selfDrive": travel.self_drive},
        ))

    # Places themselves: access, season, nights.
    for i, stop in enumerate(stops):
        access_need = {"track": "suv", "offroad": "4x4"}.get(stop.place.access)
        if access_need and _rank(access_need) > _rank(required):
            required = access_need
        if stop.place.nights_min and 0 < stop.nights < stop.place.nights_min:
            notices.append(Notice("short_stay", "info",
                                  f"{stop.place.name}: we suggest at least {stop.place.nights_min} night(s).", stop_index=i,
                                  params={"place": stop.place.slug, "nights": stop.place.nights_min}))
            suggestions.append(Suggestion("nights", f"Stay {stop.place.nights_min} nights at {stop.place.name}.",
                                          stop_index=i, nights=stop.place.nights_min,
                                          params={"place": stop.place.slug, "nights": stop.place.nights_min}))
        if start and stop.place.best_months:
            arrive = next((d for d in days if d.place_slug == stop.place.slug), None)
            m = month_of(arrive.day) if arrive else None
            if m and m not in stop.place.best_months:
                notices.append(Notice("off_season", "info",
                                      f"{stop.place.name} is usually visited in other months; check conditions with a planner.",
                                      stop_index=i, params={"place": stop.place.slug}))

    # Winter: a planning recommendation, not a rule from data.
    if start and any(month_of(d.day) in rules["winter_months"] for d in days if month_of(d.day)) and _rank("4x4") > _rank(required):
        required = "4x4"
        notices.append(Notice("winter", "info", "Winter travel: we recommend a 4×4 with an experienced driver."))

    chosen = travel.vehicle_class
    if chosen and _rank(chosen) < _rank(required):
        sev = "critical" if travel.self_drive else "warning"
        notices.append(Notice("vehicle_unsuitable", sev,
                              f"A {chosen.upper() if chosen == 'suv' else chosen} is not suitable for this route; "
                              f"we recommend at least a {required.upper() if required == 'suv' else required}.",
                              params={"chosen": chosen, "required": required}))
        suggestions.append(Suggestion("vehicle", f"Choose a {required} instead.", vehicle_class=required,
                                      params={"required": required}))
    if travel.self_drive and any(n.code in {"driver_required", "hazardous"} for n in notices):
        suggestions.append(Suggestion("style", "Travel with a private local driver for the difficult legs.", style="private_driver"))

    # Zig-zag check: would another order be clearly shorter?
    places = [s.place for s in stops]
    better = _better_order(places, legs)
    # An order that puts two visits to one place next to each other isn't a journey the planner accepts.
    if better != places and all(a.id != b.id for a, b in zip(better, better[1:])):
        now, then = _route_length(places, legs), _route_length(better, legs)
        saving = now - then
        if saving >= float(rules["reorder_min_saving_km"]) and saving / max(now, 1) >= float(rules["reorder_min_saving_ratio"]):
            suggestions.append(Suggestion("reorder", f"Visiting in this order is about {round(saving, -1):.0f} km shorter.",
                                          order=[p.slug for p in better], params={"km": int(round(saving, -1))}))

    # Departure from the last stop.
    last_stop = stops[-1]
    if last_stop.nights > 0:
        day += 1
        days.append(DayOut(day=day, date=when(day), kind="departure", place_slug=None, from_slug=last_stop.place.slug))

    return PlanOut(
        days=days,
        legs=leg_outs,
        total_days=day,
        total_nights=max(0, day - 1),
        # Known legs only; `unknown_legs` says how many are missing from the total.
        total_km=round(total_km, 1) if (km_known or total_km) else None,
        total_drive_hours=round(total_hours, 1) if total_hours else None,
        unknown_legs=unknown,
        required_vehicle=required,
        notices=notices,
        suggestions=suggestions,
    )


def _stopover(a: PlaceIn, b: PlaceIn, candidates: list[PlaceIn], used: set[str]) -> PlaceIn | None:
    """A candidate place near the middle of the straight line between a and b (for comparison only)."""
    direct = haversine_km(a, b)
    best, best_score = None, None
    for c in candidates:
        if c.slug in used or c.id in (a.id, b.id):
            continue
        detour = haversine_km(a, c) + haversine_km(c, b) - direct
        balance = abs(haversine_km(a, c) - haversine_km(c, b))
        if detour > direct * 0.15:
            continue
        score = detour + balance * 0.5
        if best_score is None or score < best_score:
            best, best_score = c, score
    return best
