"""The pricing engine: prices a planned journey from supplier rates that staff enter in the admin.

Pure functions, no database. Nothing here invents a price: a line with no matching, valid rate is
`on_request` and has no amount, so a planner prices it by hand. Every line keeps where its figure came
from (rate, supplier, status, verification date, quotation expiry, and whether it is development data).

- cost: what Steppeum pays the supplier (converted to USD);
- sell: the customer price: the rate's explicit `sell_amount`, else cost plus margin
  (rate margin → category margin setting → default margin setting);
- margin: sell − cost.
The customer view never contains cost, margin or supplier details.
"""

from __future__ import annotations

import math
from dataclasses import asdict, dataclass, field, replace
from datetime import date, timedelta
from decimal import ROUND_HALF_UP, Decimal

from app.journey.itinerary import PlanOut

STATUS_RANK = {"confirmed": 0, "quoted": 1, "estimate": 2}
CENT = Decimal("0.01")


NOTE_CHOOSE_DATE = "Choose a start date for seasonal prices."
CUSTOMER_NOTES = {NOTE_CHOOSE_DATE}


@dataclass
class RateIn:
    id: int
    supplier_id: int
    category: str
    item_code: str
    description: str
    cost_amount: Decimal
    currency: str = "USD"
    sell_amount: Decimal | None = None
    margin_percent: float | None = None
    month_from: int | None = None
    month_to: int | None = None
    group_min: int | None = None
    group_max: int | None = None
    valid_from: date | None = None
    valid_until: date | None = None
    verified_at: date | None = None
    status: str = "estimate"
    vehicle_id: int | None = None
    is_dev_data: bool = False
    active: bool = True


@dataclass
class VehicleIn:
    id: int
    supplier_id: int
    vehicle_class: str
    seats: int  # all seats, including the driver's
    fuel_l_per_100km: float | None = None
    self_drive_allowed: bool = False
    with_driver: bool = True
    is_dev_data: bool = False
    active: bool = True
    name: str = ""


@dataclass
class AvailabilityIn:
    supplier_id: int
    vehicle_id: int | None
    date_from: date
    date_to: date
    status: str  # available / tentative / unavailable


@dataclass
class PricingSettings:
    default_margin_percent: float | None = None
    category_margins: dict[str, float] = field(default_factory=dict)
    fx_per_usd: dict[str, float] = field(default_factory=dict)  # e.g. {"MNT": <MNT per 1 USD>}
    quote_valid_days: int = 14
    is_dev_data: bool = False

    @classmethod
    def from_dict(cls, value: dict | None, is_dev_data: bool = False) -> PricingSettings:
        value = value or {}
        return cls(
            default_margin_percent=value.get("default_margin_percent"),
            category_margins=dict(value.get("category_margins") or {}),
            fx_per_usd=dict(value.get("fx_per_usd") or {}),
            quote_valid_days=int(value.get("quote_valid_days") or 14),
            is_dev_data=is_dev_data,
        )


@dataclass
class Party:
    adults: int
    children: int = 0

    @property
    def people(self) -> int:
        return self.adults + self.children


@dataclass
class Services:
    vehicle_class: str  # the class actually priced (chosen, else the plan's required class)
    driver: bool
    guide: bool
    accommodation: str = "standard"  # level code: camping / standard / comfort ..., or "none"
    meals: bool = False
    guide_language: str | None = None
    activities: list[str] = field(default_factory=list)  # activity item codes
    vehicle_id: int | None = None  # self-drive: the rental vehicle the traveller chose


@dataclass
class Line:
    category: str
    description: str
    quantity: float
    unit: str
    status: str  # on_request / estimate / quoted / confirmed
    rate_id: int | None = None
    supplier_id: int | None = None
    unit_cost_usd: Decimal | None = None
    cost_usd: Decimal | None = None
    sell_usd: Decimal | None = None
    margin_usd: Decimal | None = None
    margin_percent: float | None = None
    verified_at: date | None = None
    expires_at: date | None = None
    is_dev_data: bool = False
    note: str | None = None


@dataclass
class Estimate:
    lines: list[Line]
    currency: str
    cost_total: Decimal
    sell_total: Decimal
    margin_total: Decimal
    priced_lines: int
    on_request_lines: int
    complete: bool
    has_dev_data: bool
    has_estimates: bool
    expires_at: date | None
    notes: list[str]

    def admin_view(self) -> dict:
        d = asdict(self)
        return _jsonable(d)

    def customer_view(self, people: int, *, include_dev_prices: bool = False) -> dict:
        """What the traveller sees: selling prices only, never cost, margin, supplier or rate ids.

        Development placeholder prices are withheld (shown as "on request" and left out of the total) unless
        `include_dev_prices` is set, which only the local preview does (JOURNEY_DEV_PRICES_PUBLIC). So a
        placeholder can never reach a customer as a selling price, even if development data were loaded into
        a real database by mistake."""
        lines, total, on_request, withheld = [], Decimal("0"), 0, 0
        for ln in self.lines:
            price = ln.sell_usd
            status = ln.status
            if price is not None and ln.is_dev_data and not include_dev_prices:
                price, status, withheld = None, "on_request", withheld + 1
            if price is None:
                on_request += 1
            else:
                total += price
            lines.append({
                "category": ln.category,
                "description": ln.description,
                "quantity": ln.quantity,
                "unit": ln.unit,
                "status": status,
                "price": price.quantize(Decimal("1"), rounding=ROUND_HALF_UP) if price is not None else None,
                "devData": ln.is_dev_data and include_dev_prices,
            })
        # Only notes written for travellers; the others (fleet gaps, expired quotations) are for staff.
        notes = [n for n in self.notes if n in CUSTOMER_NOTES]
        if withheld:
            notes.append("Some prices are not available online yet; a planner will quote them.")
        shown_dev = include_dev_prices and self.has_dev_data
        return _jsonable(
            {
                "currency": self.currency,
                "lines": lines,
                "total": total.quantize(Decimal("1"), rounding=ROUND_HALF_UP),
                "perPerson": (total / people).quantize(Decimal("1"), rounding=ROUND_HALF_UP) if people else None,
                "complete": on_request == 0,
                "onRequestLines": on_request,
                "devData": shown_dev,
                "estimated": self.has_estimates or shown_dev,
                "validUntil": self.expires_at,
                "notes": notes,
            }
        )


def _jsonable(v):
    if isinstance(v, Decimal):
        return float(v)
    if isinstance(v, date):
        return v.isoformat()
    if isinstance(v, dict):
        return {k: _jsonable(x) for k, x in v.items()}
    if isinstance(v, list):
        return [_jsonable(x) for x in v]
    return v


# --- rate selection ---------------------------------------------------------------------------------


def in_season(rate: RateIn, month: int | None) -> bool:
    if rate.month_from is None or rate.month_to is None:
        return True
    if month is None:
        return False  # seasonal rates need a travel date; the all-year rate (if any) is used instead
    a, b = rate.month_from, rate.month_to
    return a <= month <= b if a <= b else (month >= a or month <= b)  # wraps over the new year


def in_group(rate: RateIn, size: int) -> bool:
    return (rate.group_min is None or size >= rate.group_min) and (rate.group_max is None or size <= rate.group_max)


def is_valid(rate: RateIn, today: date) -> bool:
    """Quotation validity is about *when we quote*: an expired quotation can't be used for a new price."""
    if rate.valid_from and today < rate.valid_from:
        return False
    if rate.valid_until and today > rate.valid_until:
        return False
    return True


def unavailable(rate: RateIn, availability: list[AvailabilityIn], start: date | None, end: date | None) -> bool:
    if start is None or end is None:
        return False
    for a in availability:
        if a.status != "unavailable" or a.supplier_id != rate.supplier_id:
            continue
        if a.vehicle_id is not None and rate.vehicle_id is not None and a.vehicle_id != rate.vehicle_id:
            continue
        if a.date_from <= end and a.date_to >= start:
            return True
    return False


def select_rate(
    rates: list[RateIn],
    category: str,
    item_codes: list[str],
    *,
    month: int | None,
    group: int,
    today: date,
    availability: list[AvailabilityIn] | None = None,
    span: tuple[date | None, date | None] = (None, None),
) -> tuple[RateIn | None, list[str]]:
    """Best rate for an item. Preference: the most specific item code, then confirmed > quoted > estimate,
    then the most recently verified. Returns the rate and the reasons other candidates were skipped."""
    skipped: list[str] = []
    candidates: list[tuple[tuple, RateIn]] = []
    for r in rates:
        if not r.active or r.category != category or r.item_code not in item_codes:
            continue
        if not in_season(r, month) or not in_group(r, group):
            continue
        if not is_valid(r, today):
            skipped.append("expired")
            continue
        if unavailable(r, availability or [], *span):
            skipped.append("unavailable")
            continue
        verified = r.verified_at.toordinal() if r.verified_at else 0
        seasonal = 0 if r.month_from is not None else 1  # a matching seasonal rate beats an all-year one
        key = (item_codes.index(r.item_code), STATUS_RANK.get(r.status, 9), seasonal, -verified, r.id)
        candidates.append((key, r))
    if not candidates:
        return None, skipped
    candidates.sort(key=lambda c: c[0])
    return candidates[0][1], skipped


def to_usd(amount: Decimal | None, currency: str, settings: PricingSettings) -> Decimal | None:
    if amount is None:
        return None
    if currency.upper() == "USD":
        return Decimal(amount)
    per_usd = settings.fx_per_usd.get(currency.upper())
    if not per_usd:
        return None  # no exchange rate set: price on request, never a guessed conversion
    return (Decimal(amount) / Decimal(str(per_usd))).quantize(CENT, rounding=ROUND_HALF_UP)


def margin_for(rate: RateIn, settings: PricingSettings) -> float | None:
    if rate.margin_percent is not None:
        return rate.margin_percent
    if rate.category in settings.category_margins:
        return settings.category_margins[rate.category]
    return settings.default_margin_percent


def _dev_derived(rate: RateIn, settings: PricingSettings) -> bool:
    """A price is development data if its rate is, or if it leans on development pricing settings
    (a placeholder margin or exchange rate)."""
    if rate.is_dev_data:
        return True
    if not settings.is_dev_data:
        return False
    uses_margin = rate.sell_amount is None and rate.margin_percent is None
    return uses_margin or rate.currency.upper() != "USD"


def price_line(
    category: str,
    description: str,
    quantity: float,
    unit: str,
    rate: RateIn | None,
    settings: PricingSettings,
    note: str | None = None,
) -> Line:
    if rate is None or quantity <= 0:
        return Line(category, description, quantity, unit, "on_request", note=note)
    if _dev_derived(rate, settings) and not rate.is_dev_data:
        rate = replace(rate, is_dev_data=True)
    unit_cost = to_usd(rate.cost_amount, rate.currency, settings)
    if unit_cost is None:
        return Line(category, description, quantity, unit, "on_request", rate_id=rate.id, supplier_id=rate.supplier_id,
                    is_dev_data=rate.is_dev_data, note=f"No exchange rate set for {rate.currency}.")
    qty = Decimal(str(quantity))
    cost = (unit_cost * qty).quantize(CENT, rounding=ROUND_HALF_UP)
    if rate.sell_amount is not None:
        unit_sell = to_usd(rate.sell_amount, rate.currency, settings)
        sell = (unit_sell * qty).quantize(CENT, rounding=ROUND_HALF_UP) if unit_sell is not None else None
    else:
        m = margin_for(rate, settings)
        sell = (cost * (1 + Decimal(str(m)) / 100)).quantize(CENT, rounding=ROUND_HALF_UP) if m is not None else None
    if sell is None:
        return Line(category, description, quantity, unit, "on_request", rate_id=rate.id, supplier_id=rate.supplier_id,
                    unit_cost_usd=unit_cost, cost_usd=cost, is_dev_data=rate.is_dev_data,
                    verified_at=rate.verified_at, expires_at=rate.valid_until, note="No margin set for this category.")
    margin = sell - cost
    return Line(
        category,
        description,
        quantity,
        unit,
        rate.status,
        rate_id=rate.id,
        supplier_id=rate.supplier_id,
        unit_cost_usd=unit_cost,
        cost_usd=cost,
        sell_usd=sell,
        margin_usd=margin,
        margin_percent=round(float(margin / cost * 100), 1) if cost else None,
        verified_at=rate.verified_at,
        expires_at=rate.valid_until,
        is_dev_data=rate.is_dev_data,
        note=note,
    )


# --- the estimate -----------------------------------------------------------------------------------


def self_drive_vehicle(vehicles: list[VehicleIn], rates: list[RateIn], services: Services, people: int,
                       settings: PricingSettings) -> VehicleIn | None:
    """The rental vehicle to price for self-drive: the chosen one, else the cheapest of the requested class
    that seats everyone (then of any class, then the largest). None when there is no priced rental."""
    priced: dict[int, Decimal] = {}
    for r in rates:
        if r.active and r.category == "vehicle_day" and r.vehicle_id is not None:
            usd = to_usd(r.sell_amount if r.sell_amount is not None else r.cost_amount, r.currency, settings)
            if usd is not None:
                priced[r.vehicle_id] = min(usd, priced.get(r.vehicle_id, usd))
    rentals = [v for v in vehicles if v.active and v.self_drive_allowed and v.id in priced]
    if not rentals:
        return None
    chosen = next((v for v in rentals if v.id == services.vehicle_id), None)
    if chosen:
        return chosen
    fits = [v for v in rentals if v.seats >= people]
    same_class = [v for v in fits if v.vehicle_class == services.vehicle_class]
    pool = same_class or fits
    if not pool:
        return max(rentals, key=lambda v: v.seats)
    return min(pool, key=lambda v: (priced[v.id], v.seats))


def vehicles_needed(passengers: int, seats: int, driver: bool) -> int:
    usable = seats - 1 if driver else seats  # the self-drive customer sits in the driver's seat
    return max(1, math.ceil(passengers / max(1, usable)))


def estimate(
    plan: PlanOut,
    stops: list[tuple[str, str, int]],  # (slug, name, nights) in order
    party: Party,
    services: Services,
    *,
    rates: list[RateIn],
    vehicles: list[VehicleIn],
    availability: list[AvailabilityIn],
    settings: PricingSettings,
    start: date | None,
    today: date,
) -> Estimate:
    people = party.people
    days = plan.total_days
    nights = plan.total_nights
    end = start + timedelta(days=max(0, days - 1)) if start else None
    month = start.month if start else None
    cls = services.vehicle_class
    notes: list[str] = []
    lines: list[Line] = []
    expired = 0

    # A rate tied to a vehicle only prices the travel style that vehicle is for: a with-driver price includes
    # the driver, a self-drive rental price does not.
    by_id = {v.id: v for v in vehicles}

    def fits_style(r: RateIn) -> bool:
        v = by_id.get(r.vehicle_id) if r.vehicle_id is not None else None
        return v is None or (v.with_driver if services.driver else v.self_drive_allowed)

    usable = [r for r in rates if fits_style(r)]

    # Self-drive: one specific rental vehicle, the traveller's choice, else the cheapest that seats the group.
    rental = self_drive_vehicle(vehicles, rates, services, people, settings) if not services.driver else None
    vehicle_pool = [r for r in usable if r.vehicle_id == rental.id] if rental else usable

    def pick(category: str, codes: list[str], *, m: int | None = month, group: int = people, span=(start, end),
             pool: list[RateIn] | None = None):
        nonlocal expired
        r, skipped = select_rate(pool if pool is not None else usable, category, codes, month=m, group=group, today=today,
                                 availability=availability, span=span)
        expired += skipped.count("expired")
        return r

    # Vehicles: how many, from the seats of the fleet for this class.
    fleet = [rental] if rental else [
        v for v in vehicles if v.active and v.vehicle_class == cls and (v.with_driver if services.driver else v.self_drive_allowed)]
    passengers = people + (1 if services.guide else 0)
    seats = max((v.seats for v in fleet), default=None)
    if seats is None:
        n_vehicles = None
        notes.append(f"No {cls} in the fleet list for this travel style yet; vehicle count to be confirmed.")
    else:
        n_vehicles = vehicles_needed(passengers, seats, services.driver)

    style = "with driver" if services.driver else "self-drive"
    q_veh = days * (n_vehicles or 1)
    veh_rate = pick("vehicle_day", [cls, "*"], pool=vehicle_pool)
    # Name the actual vehicle when the rate is for one (e.g. "Land Cruiser with driver"), else the class.
    rated_vehicle = next((v for v in vehicles if veh_rate and veh_rate.vehicle_id == v.id), None)
    veh_label = (rated_vehicle.name if rated_vehicle and rated_vehicle.name else
                 f"{cls.upper() if cls != '4x4' else '4×4'} vehicle ({style})")
    lines.append(price_line("vehicle_day", veh_label,
                            q_veh, "vehicle-day", veh_rate, settings,
                            note=None if n_vehicles else "Vehicle count assumed 1."))

    # Fuel: distance × consumption × fuel price, only when the distance is known. The consumption of the
    # vehicle the rate is for, if the rate names one, else the first in the fleet.
    rated = next((v for v in vehicles if veh_rate and veh_rate.vehicle_id == v.id and v.fuel_l_per_100km), None)
    consumption = rated.fuel_l_per_100km if rated else next((v.fuel_l_per_100km for v in fleet if v.fuel_l_per_100km), None)
    if plan.total_km and consumption:
        litres = round(plan.total_km * consumption / 100 * (n_vehicles or 1), 1)
        lines.append(price_line("fuel_litre", "Fuel (estimated from route distance)", litres, "litre",
                                pick("fuel_litre", [cls, "*"]), settings,
                                note="Some legs have no distance yet." if plan.unknown_legs else None))
    else:
        lines.append(price_line("fuel_litre", "Fuel", 0, "litre", None, settings,
                                note="Distance or vehicle consumption unknown."))

    crew = 0
    if services.driver:
        crew += n_vehicles or 1
        lines.append(price_line("driver_day", "Driver", days * (n_vehicles or 1), "driver-day",
                                pick("driver_day", [cls, "*"]), settings))
    if services.guide:
        crew += 1
        codes = [f"lang:{services.guide_language}", "*"] if services.guide_language else ["*"]
        lines.append(price_line("guide_day", "Guide" + (f" ({services.guide_language})" if services.guide_language else ""),
                                days, "guide-day", pick("guide_day", codes), settings))
    if crew and nights:
        lines.append(price_line("crew_night", "Crew accommodation and meals", crew * nights, "crew-night",
                                pick("crew_night", ["*"]), settings))

    # Accommodation: per stop, priced for the month of arrival there.
    rooms = max(1, math.ceil(people / 2))
    level = f"level:{services.accommodation}"
    lodging = services.accommodation != "none"  # "none": the traveller arranges their own
    for slug, name, n in stops:
        if n <= 0 or not lodging:
            continue
        arrive = next((d for d in plan.days if d.place_slug == slug and d.date), None)
        m = date.fromisoformat(arrive.date).month if arrive and arrive.date else month
        stay_start = date.fromisoformat(arrive.date) if arrive and arrive.date else None
        stay_end = stay_start + timedelta(days=n - 1) if stay_start else None
        lines.append(price_line("accommodation_night", f"Accommodation: {name} ({services.accommodation})",
                                n * rooms, "room-night", pick("accommodation_night", [slug, level, "*"], m=m,
                                                              span=(stay_start, stay_end)), settings))
    en_route = sum(1 for d in plan.days if d.kind == "en_route")
    if en_route and lodging:
        lines.append(price_line("accommodation_night", "Accommodation en route (to be arranged)", en_route * rooms,
                                "room-night", pick("accommodation_night", ["en-route", level]), settings))

    if services.meals:
        lines.append(price_line("meal_person_day", "Meals", people * days, "person-day",
                                pick("meal_person_day", [services.accommodation, "*"]), settings))

    for code in services.activities:
        r = pick("activity_person", [code])
        lines.append(price_line("activity_person", r.description if r else f"Activity: {code}", people, "person", r, settings))

    # Permits/park fees: only where staff have entered a rate for the place; never assumed.
    for slug, name, _ in stops:
        r = pick("permit_person", [slug])
        if r:
            lines.append(price_line("permit_person", f"Park or permit fee: {name}", people, "person", r, settings))

    if expired:
        notes.append(f"{expired} expired quotation(s) were ignored; renew them in the admin.")
    if not start:
        notes.append(NOTE_CHOOSE_DATE)

    priced = [ln for ln in lines if ln.sell_usd is not None]
    cost_total = sum((ln.cost_usd for ln in priced), Decimal("0"))
    sell_total = sum((ln.sell_usd for ln in priced), Decimal("0"))
    expiries = [ln.expires_at for ln in priced if ln.expires_at]
    own_expiry = today + timedelta(days=settings.quote_valid_days)
    return Estimate(
        lines=lines,
        currency="USD",
        cost_total=cost_total,
        sell_total=sell_total,
        margin_total=sell_total - cost_total,
        priced_lines=len(priced),
        on_request_lines=len(lines) - len(priced),
        complete=len(priced) == len(lines),
        has_dev_data=any(ln.is_dev_data for ln in lines),
        has_estimates=any(ln.status == "estimate" for ln in priced),
        expires_at=min([own_expiry, *expiries]),
        notes=notes,
    )
