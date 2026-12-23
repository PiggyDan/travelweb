"""Journey Builder API.

Public (no sign-in): the published places, a plan + price estimate for any itinerary, and submitting it
as an enquiry. The public responses carry selling prices only: never supplier costs, margins, supplier
names or rate ids. Submitting creates an ordinary trip plan + chat conversation (so it appears in the
existing hub inbox) and a jb_journeys record with the full internal estimate.

Hub (/api/admin/journey): places, routes and their verification/conditions, suppliers, vehicles, rates,
availability, settings, submitted journeys and their quote lines. Permissions: journeys.*, suppliers.*,
pricing.* (costs and margins are pricing.view only). Every change is audited.
"""

from __future__ import annotations

from datetime import date, datetime, timedelta, timezone
from decimal import Decimal
from typing import Annotated, Any, Literal

from fastapi import APIRouter, BackgroundTasks, Cookie, Depends, HTTPException, Request, Response, status
from pydantic import EmailStr, Field, StringConstraints, field_validator, model_validator
from sqlalchemy import func, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.audit import audit, client_ip
from app.chat import add_message, find_conversation, open_conversation
from app.config import get_settings
from app.db import get_db
from app.journey import itinerary, pricing, service
from app.journey.ratelimit import SlidingWindow, too_many
from app.journey.models import (
    Access,
    AvailabilityStatus,
    Difficulty,
    JbAvailability,
    JbJourney,
    JbJourneyStop,
    JbLeg,
    JbPlace,
    JbQuoteLine,
    JbRate,
    JbSetting,
    JbSupplier,
    JbVehicle,
    JourneyStatus,
    LineStatus,
    PlaceKind,
    RateCategory,
    RateStatus,
    SupplierKind,
    Surface,
    Verification,
    VehicleClass,
)
from app.journey.seed import load_owner_rates, purge_dev_data
from app.models import Sender, TripPlan
from app.rbac import Staff, require
from app.schemas import ApiModel
from app.security import new_reference

Short = Annotated[str, StringConstraints(strip_whitespace=True, max_length=120)]
Text = Annotated[str, StringConstraints(strip_whitespace=True, max_length=4000)]
Slug = Annotated[str, StringConstraints(strip_whitespace=True, pattern=r"^[a-z0-9-]{1,80}$")]
Code = Annotated[str, StringConstraints(strip_whitespace=True, pattern=r"^[a-z0-9:*_.-]{1,80}$", to_lower=True)]
Month = Annotated[int, Field(ge=1, le=12)]
# Far beyond any real trip: they only stop one request from tying up the server.
MAX_STOPS = 200
MAX_DAYS = 365

public_router = APIRouter(prefix="/api/journey", tags=["journey"])
_plan_limiter = SlidingWindow(limit=get_settings().journey_plan_per_minute, window=60)
router = APIRouter(prefix="/api/admin/journey", tags=["hub: journey"])


# --- public schemas -----------------------------------------------------------------------------------


class PlaceOut(ApiModel):
    slug: str
    name: str
    name_mn: str | None
    kind: str
    aimag: str | None
    region: str | None
    lat: float
    lon: float
    summary: str | None
    description: str | None
    nights_min: int | None
    nights_max: int | None
    best_months: list[int]
    access: str
    access_notes: str | None
    season_notes: str | None
    photo_src: str | None
    photo_alt: str | None
    photo_credit: str | None
    destination_slug: str | None
    is_gateway: bool
    lesser_known: bool
    verification: str
    bookable: bool


class StopRequest(ApiModel):
    slug: Slug
    nights: int = Field(ge=0, le=30)


class TravelRequest(ApiModel):
    style: Literal["self_drive_car", "self_drive_suv", "self_drive_4x4", "private_driver", "driver_guide", "custom"]
    vehicle_class: Literal["car", "suv", "4x4"] | None = None
    vehicle_id: int | None = Field(default=None, ge=1)  # self-drive: a rental from /api/journey/rentals
    driver: bool | None = None
    guide: bool | None = None
    guide_language: Annotated[str, StringConstraints(pattern=r"^[a-z]{2}$")] | None = None
    accommodation: Literal["camping", "standard", "comfort", "none"] = "standard"
    meals: bool = False
    activities: list[Code] = Field(default_factory=list, max_length=20)


class JourneyRequest(ApiModel):
    stops: list[StopRequest] = Field(min_length=1, max_length=MAX_STOPS)
    start_date: date | None = None
    adults: int = Field(default=2, ge=1, le=30)
    children: int = Field(default=0, ge=0, le=20)
    travel: TravelRequest

    @field_validator("start_date")
    @classmethod
    def _not_past(cls, v: date | None) -> date | None:
        if v and v < date.today():
            raise ValueError("Choose a start date in the future")
        return v


class SubmitRequest(JourneyRequest):
    full_name: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=120)]
    email: EmailStr
    phone: Annotated[str, StringConstraints(strip_whitespace=True, max_length=40)] | None = None
    country: Annotated[str, StringConstraints(strip_whitespace=True, max_length=80)] | None = None
    message: Text | None = None
    locale: Annotated[str, StringConstraints(pattern=r"^[a-z]{2}$")] | None = None


class SubmitAccepted(ApiModel):
    reference: str
    conversation_id: int


def _place_out(p: JbPlace) -> PlaceOut:
    return PlaceOut.model_validate(p)


@public_router.get("/places", response_model=list[PlaceOut])
def list_places(db: Session = Depends(get_db)) -> list[PlaceOut]:
    rows = db.scalars(select(JbPlace).where(JbPlace.published.is_(True)).order_by(JbPlace.region, JbPlace.name))
    return [_place_out(p) for p in rows]


class RentalOut(ApiModel):
    id: int
    name: str
    vehicle_class: str
    seats: int
    price_per_day: int | None  # US dollars, rounded; None when it can't be converted right now


@public_router.get("/rentals", response_model=list[RentalOut])
def list_rentals(db: Session = Depends(get_db)) -> list[RentalOut]:
    """Self-drive rental vehicles with their estimated price per day (for the builder's vehicle list)."""
    settings, _ = service.pricing_settings(db)
    rates = {r.vehicle_id: r for r in db.scalars(select(JbRate).where(
        JbRate.active.is_(True), JbRate.category == "vehicle_day", JbRate.vehicle_id.is_not(None),
        JbRate.is_dev_data.is_(False)))}
    out = []
    for v in db.scalars(select(JbVehicle).where(JbVehicle.active.is_(True), JbVehicle.self_drive_allowed.is_(True),
                                               JbVehicle.is_dev_data.is_(False))):
        r = rates.get(v.id)
        if r is None:
            continue
        usd = pricing.to_usd(r.sell_amount if r.sell_amount is not None else r.cost_amount, r.currency, settings)
        out.append(RentalOut(id=v.id, name=v.name, vehicle_class=str(v.vehicle_class), seats=v.seats,
                             price_per_day=round(usd) if usd is not None else None))
    return sorted(out, key=lambda x: (x.price_per_day is None, x.price_per_day or 0, x.seats))


def _resolve(db: Session, req: JourneyRequest) -> tuple[list[tuple[JbPlace, int]], itinerary.Travel]:
    slugs = {s.slug for s in req.stops}
    places = {p.slug: p for p in db.scalars(select(JbPlace).where(JbPlace.slug.in_(slugs), JbPlace.published.is_(True)))}
    missing = slugs - places.keys()
    if missing:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT, f"Unknown place: {sorted(missing)[0]}")
    for a, b in zip(req.stops, req.stops[1:]):
        if a.slug == b.slug:
            raise HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT, "The same place is listed twice in a row.")
    t = req.travel
    travel = itinerary.resolve_travel(t.style, t.vehicle_class, t.driver, t.guide)
    if travel.self_drive and not get_settings().journey_self_drive_available:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT,
                            "Self-drive isn't offered yet. Choose a private driver, or a driver and guide.")
    return [(places[s.slug], s.nights) for s in req.stops], travel


def _compute(db: Session, req: JourneyRequest):
    stops, travel = _resolve(db, req)
    party = pricing.Party(req.adults, req.children)
    plan, est, fx_info = service.run(
        db, stops, travel, party, start=req.start_date, accommodation=req.travel.accommodation,
        meals=req.travel.meals, guide_language=req.travel.guide_language, activities=req.travel.activities,
        vehicle_id=req.travel.vehicle_id,
    )
    if plan.total_days > MAX_DAYS:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT, f"Journeys can be up to {MAX_DAYS} days.")
    return stops, travel, party, plan, est, fx_info


def _public_plan(stops, travel: itinerary.Travel, party: pricing.Party, plan: itinerary.PlanOut,
                 est: pricing.Estimate) -> dict[str, Any]:
    names = {p.slug: p.name for p, _ in stops}
    return {
        "travel": {"style": travel.style, "vehicleClass": travel.vehicle_class, "driver": travel.driver,
                   "guide": travel.guide, "selfDrive": travel.self_drive},
        "plan": _camel(plan.to_dict()),
        "names": names,
        "estimate": est.customer_view(party.people, include_dev_prices=get_settings().journey_dev_prices_public),
        "disclaimer": (
            "This is an automatic estimate to help you plan, not a booking or a confirmed price. Travel times "
            "come from route calculations or our drivers' reports and can change with weather and road "
            "conditions; they are not a guarantee of safety or timing. A Steppeum planner checks every "
            "journey and confirms availability and the final price."
        ),
    }


def _camel(v):
    if isinstance(v, dict):
        return {(k.split("_")[0] + "".join(w.title() for w in k.split("_")[1:])): _camel(x) for k, x in v.items()}
    if isinstance(v, list):
        return [_camel(x) for x in v]
    return v


def _limit_plan(request: Request) -> None:
    wait = _plan_limiter.hit(client_ip(request) or "unknown")
    if wait is not None:
        raise too_many("Too many route calculations. Please wait a moment and try again.", wait)


def _limit_submit(db: Session, ip: str | None, email: str) -> None:
    cfg = get_settings()
    since = datetime.now(timezone.utc) - timedelta(hours=1)
    recent = select(func.count()).select_from(JbJourney).where(JbJourney.created_at >= since)
    by_email = db.scalar(recent.where(func.lower(JbJourney.email) == email.lower())) or 0
    by_ip = (db.scalar(recent.where(JbJourney.client_ip == ip)) or 0) if ip else 0
    if by_email >= cfg.journey_submit_per_email_per_hour or by_ip >= cfg.journey_submit_per_ip_per_hour:
        raise too_many("You have sent several journeys in the last hour. Please wait before sending another, "
                       "or reply in the chat to change the one you sent.", 3600)


@public_router.post("/plan")
def plan_journey(req: JourneyRequest, request: Request, db: Session = Depends(get_db)) -> dict[str, Any]:
    _limit_plan(request)
    stops, travel, party, plan, est, _ = _compute(db, req)
    return _public_plan(stops, travel, party, plan, est)


@public_router.post("/submit", response_model=SubmitAccepted, status_code=status.HTTP_201_CREATED)
def submit_journey(req: SubmitRequest, request: Request, response: Response, background: BackgroundTasks,
                   esk_chat: str | None = Cookie(default=None), db: Session = Depends(get_db)) -> SubmitAccepted:
    ip = client_ip(request)
    _limit_plan(request)
    _limit_submit(db, ip, str(req.email))
    stops, travel, party, plan, est, fx_info = _compute(db, req)
    public = _public_plan(stops, travel, party, plan, est)
    end = None
    if req.start_date:
        end = req.start_date + timedelta(days=plan.total_days - 1)

    for _ in range(5):
        trip = TripPlan(
            reference=new_reference(), full_name=req.full_name, email=req.email, phone=req.phone,
            country=req.country, message=req.message, start_date=req.start_date, end_date=end,
            days=plan.total_days, adults=req.adults, children=req.children, interests=[],
            destinations=[p.slug for p, _ in stops], activity_level="custom",
            accommodation_style=req.travel.accommodation, budget="estimate", tour_type="custom-journey",
        )
        db.add(trip)
        try:
            db.flush()
            break
        except IntegrityError:
            db.rollback()
    else:
        raise HTTPException(status.HTTP_503_SERVICE_UNAVAILABLE, "Please try again")

    journey = JbJourney(
        reference=trip.reference, trip_plan_id=trip.id, start_date=req.start_date, days=plan.total_days,
        adults=req.adults, children=req.children,
        travel={**req.travel.model_dump(), "resolved": public["travel"]},
        full_name=req.full_name, email=req.email, phone=req.phone, country=req.country, message=req.message,
        locale=req.locale, plan_snapshot=public, client_ip=ip,
        estimate_snapshot={**est.admin_view(), "fx": fx_info},
        quote_valid_until=est.expires_at,
    )
    db.add(journey)
    for i, (p, n) in enumerate(stops):
        journey.stops.append(JbJourneyStop(position=i, place_id=p.id, place_slug=p.slug, place_name=p.name, nights=n))
    for i, ln in enumerate(est.lines):
        journey.lines.append(JbQuoteLine(
            position=i, category=ln.category, description=ln.description[:300], quantity=ln.quantity, unit=ln.unit,
            supplier_id=ln.supplier_id, rate_id=ln.rate_id, cost_usd=ln.cost_usd, sell_usd=ln.sell_usd,
            status=LineStatus(ln.status), is_dev_data=ln.is_dev_data, expires_at=ln.expires_at, note=ln.note,
        ))

    conversation = find_conversation(db, esk_chat)
    if conversation is None or conversation.trip_plan_id is not None:
        conversation = open_conversation(db, response, name=trip.full_name, email=trip.email)
    conversation.trip_plan = trip
    route = " → ".join(f"{p.name} ({n} night{'s' if n != 1 else ''})" for p, n in stops)
    travellers = f"{req.adults} adult{'s' if req.adults != 1 else ''}" + (
        f", {req.children} child{'ren' if req.children != 1 else ''}" if req.children else "")
    when = f" from {req.start_date:%d %b %Y}" if req.start_date else ""
    add_message(db, conversation, Sender.system,
                f"Custom journey {trip.reference} submitted: {plan.total_days} days{when}, {travellers}. Route: {route}.")
    if req.message:
        add_message(db, conversation, Sender.customer, req.message)
    add_message(db, conversation, Sender.system,
                f"Thank you, {req.full_name.split()[0]}! A trip planner will check your route, availability and "
                "price, and reply here. You can keep chatting from any page of the website.")
    # No automatic assistant reply: prices and routes for custom journeys are answered by a planner.
    db.commit()
    background.add_task(_send_journey_emails, journey.id)  # after the response; mail failures never lose the enquiry
    return SubmitAccepted(reference=trip.reference, conversation_id=conversation.id)


def _journey_emails(j: JbJourney) -> tuple[str, list[str], str, list[str]]:
    """(customer subject, customer paragraphs, owner subject, owner paragraphs). The customer gets selling
    prices only (from the public snapshot); the owner email has no costs or margins either."""
    est = (j.plan_snapshot or {}).get("estimate") or {}
    priced = bool(est.get("complete")) and est.get("total")
    mn = j.locale == "mn"
    stops = sorted(j.stops, key=lambda s: s.position)
    route = " → ".join(f"{s.place_name} ({s.nights})" for s in stops)
    when = f"{j.start_date:%d %b %Y}" if j.start_date else ("огноо сонгоогүй" if mn else "no date chosen yet")
    if mn:
        price = (f"Урьдчилсан тооцоо: ойролцоогоор US${est['total']:,.0f}. Энэ нь баталгаат үнэ биш." if priced
                 else "Үнэ: төлөвлөгч маршрут, боломжийг шалгаад үнийн санал илгээнэ.")
        customer = [
            f"Сайн байна уу, {j.full_name.split()[0]}!",
            f"Таны аяллын хүсэлт {j.reference}-г хүлээн авлаа: {j.days} өдөр, эхлэх өдөр {when}, "
            f"{j.adults} насанд хүрэгч" + (f", {j.children} хүүхэд" if j.children else "") + ".",
            f"Маршрут (хоног): {route}.",
            price,
            "Энэ бол хүсэлт бөгөөд баталгаажсан захиалга биш. Юу ч захиалагдаагүй, төлбөр авагдаагүй. "
            "STEPPEUM-ийн төлөвлөгч маршрут, боломж, үнийг шалгаад и-мэйлээр эсвэл steppeum.com дээрх чатаар хариу өгнө.",
        ]
        subject = f"Таны аяллын хүсэлтийг хүлээн авлаа ({j.reference})"
    else:
        price = (f"Automatic estimate: about US${est['total']:,.0f}. This is an estimate, not a confirmed price." if priced
                 else "Price: a planner will check the route and availability and send you a quote.")
        customer = [
            f"Hello {j.full_name.split()[0]},",
            f"Thank you: we received your journey request {j.reference}: {j.days} days, starting {when}, "
            f"{j.adults} adult{'s' if j.adults != 1 else ''}"
            + (f", {j.children} child{'ren' if j.children != 1 else ''}" if j.children else "") + ".",
            f"Route (nights): {route}.",
            price,
            "This is an enquiry, not a confirmed reservation. Nothing has been booked and no payment has been taken. "
            "A STEPPEUM planner will check the route, availability and price and reply by email or in the chat on steppeum.com.",
        ]
        subject = f"We received your journey request ({j.reference})"
    t = j.travel or {}
    owner = [
        f"New custom journey {j.reference} from the Journey Builder.",
        f"Customer: {j.full_name} · {j.email}" + (f" · {j.phone}" if j.phone else "") + (f" · {j.country}" if j.country else ""),
        f"{j.days} days, start {when}; {j.adults} adult(s), {j.children} child(ren); language {j.locale or 'en'}.",
        f"Route (nights): {route}.",
        f"Travel: {t.get('style')}, vehicle {t.get('vehicle_class') or 'recommended'}, accommodation {t.get('accommodation')}, "
        f"meals {'yes' if t.get('meals') else 'no'}.",
        (f"Automatic estimate shown to the customer: US${est['total']:,.0f} (estimate)." if priced
         else f"No automatic price: {est.get('onRequestLines', 0)} item(s) need a quote."),
    ] + ([f"Message: {j.message}"] if j.message else []) + [
        "It is in the Business Hub under Custom journeys and in the chat inbox. Nothing is booked or paid.",
    ]
    return subject, customer, f"New custom journey {j.reference}: {j.days} days, {j.adults + j.children} traveller(s)", owner


def _send_journey_emails(journey_id: int) -> None:
    from app.db import SessionLocal
    from app.hub_models import StaffProfile, StaffStatus
    from app.mailer import send_email
    from app.models import AdminUser

    with SessionLocal() as db:
        j = db.get(JbJourney, journey_id)
        if j is None:
            return
        subject, customer, owner_subject, owner = _journey_emails(j)
        send_email(j.email, j.full_name, subject, customer)
        owners = db.scalars(select(AdminUser).join(StaffProfile, StaffProfile.user_id == AdminUser.id)
                            .where(StaffProfile.role == "owner", StaffProfile.status == StaffStatus.active))
        for o in owners:
            if "@" in o.email:
                send_email(o.email, o.name, owner_subject, owner)


# --- hub: places ---------------------------------------------------------------------------------------


class PlaceAdmin(PlaceOut):
    id: int
    coord_source: str | None
    verified_by: str | None
    verified_at: date | None
    published: bool
    internal_notes: str | None


class PlaceIn(ApiModel):
    slug: Slug | None = None
    name: Short | None = None
    name_mn: Short | None = None
    kind: PlaceKind | None = None
    aimag: Short | None = None
    region: Annotated[str, StringConstraints(max_length=40)] | None = None
    lat: float | None = Field(default=None, ge=41.0, le=52.5)  # Mongolia's bounding box, with margin
    lon: float | None = Field(default=None, ge=87.0, le=120.5)
    coord_source: Annotated[str, StringConstraints(max_length=200)] | None = None
    summary: Text | None = None
    description: Text | None = None
    nights_min: int | None = Field(default=None, ge=0, le=30)
    nights_max: int | None = Field(default=None, ge=0, le=30)
    best_months: list[Month] | None = None
    access: Access | None = None
    access_notes: Text | None = None
    season_notes: Text | None = None
    photo_src: Annotated[str, StringConstraints(pattern=r"^/images/[A-Za-z0-9/_.-]{1,280}$")] | None = None
    photo_alt: Annotated[str, StringConstraints(max_length=300)] | None = None
    photo_credit: Annotated[str, StringConstraints(max_length=300)] | None = None
    destination_slug: Slug | None = None
    is_gateway: bool | None = None
    lesser_known: bool | None = None
    verification: Verification | None = None
    bookable: bool | None = None
    published: bool | None = None
    internal_notes: Text | None = None


@router.get("/places", response_model=list[PlaceAdmin])
def admin_places(staff: Staff = Depends(require("journeys.view")), db: Session = Depends(get_db)) -> list[PlaceAdmin]:
    return [PlaceAdmin.model_validate(p) for p in db.scalars(select(JbPlace).order_by(JbPlace.region, JbPlace.name))]


def _apply(obj, data: dict) -> list[str]:
    changed = []
    for k, v in data.items():
        if getattr(obj, k) != v:
            setattr(obj, k, v)
            changed.append(k)
    return changed


@router.post("/places", response_model=PlaceAdmin, status_code=status.HTTP_201_CREATED)
def create_place(payload: PlaceIn, request: Request, staff: Staff = Depends(require("journeys.manage")),
                 db: Session = Depends(get_db)) -> PlaceAdmin:
    data = payload.model_dump(exclude_unset=True)
    for f in ("slug", "name", "lat", "lon"):
        if data.get(f) is None:
            raise HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT, f"{f} is required")
    if db.scalar(select(JbPlace.id).where(JbPlace.slug == data["slug"])):
        raise HTTPException(status.HTTP_409_CONFLICT, "A place with this slug exists.")
    place = JbPlace(**{"best_months": [], **data})
    _verify_stamp(place, data, staff)
    db.add(place)
    db.flush()
    audit(db, staff.user, "journey.place.create", f"{staff.user.name} added place {place.name}",
          entity_type="jb_place", entity_id=place.id, request=request)
    db.commit()
    return PlaceAdmin.model_validate(place)


def _verify_stamp(place: JbPlace, data: dict, staff: Staff) -> None:
    if data.get("verification") == Verification.verified:
        place.verified_by, place.verified_at = staff.user.name, date.today()
    elif data.get("verification") == Verification.unverified:
        place.verified_by = place.verified_at = None
        place.bookable = False
    if data.get("bookable") and place.verification != Verification.verified:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT, "Only a verified place can be marked bookable.")


@router.patch("/places/{place_id}", response_model=PlaceAdmin)
def update_place(place_id: int, payload: PlaceIn, request: Request,
                 staff: Staff = Depends(require("journeys.manage")), db: Session = Depends(get_db)) -> PlaceAdmin:
    place = db.get(JbPlace, place_id) or _404()
    data = payload.model_dump(exclude_unset=True)
    if "slug" in data and data["slug"] != place.slug:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT, "A place's slug can't change.")
    changed = _apply(place, data)
    _verify_stamp(place, data, staff)
    if changed:
        audit(db, staff.user, "journey.place.update", f"{staff.user.name} edited {place.name}: {', '.join(changed)}",
              entity_type="jb_place", entity_id=place.id, request=request)
    db.commit()
    return PlaceAdmin.model_validate(place)


def _404():
    raise HTTPException(status.HTTP_404_NOT_FOUND, "Not found")


# --- hub: legs -----------------------------------------------------------------------------------------


class LegAdmin(ApiModel):
    id: int
    a: str
    b: str
    calc_distance_km: float | None
    calc_duration_min: float | None
    calc_snap_km: float | None
    calc_source: str | None
    verified_distance_km: float | None
    verified_duration_min: float | None
    verified_by: str | None
    verified_at: date | None
    verification_note: str | None
    surface: str
    difficulty: str
    difficulty_note: str | None
    river_crossings: int | None
    closed_months: list[int]
    seasonal_note: str | None
    min_vehicle: str | None
    experienced_driver_required: bool
    fuel_gap_km: float | None
    remote: bool
    conditions_source: str | None
    conditions_updated_at: date | None


class LegIn(ApiModel):
    verified_distance_km: float | None = Field(default=None, ge=0, le=5000)
    verified_duration_min: float | None = Field(default=None, ge=0, le=10000)
    verification_note: Text | None = None
    clear_verification: bool = False
    surface: Surface | None = None
    difficulty: Difficulty | None = None
    difficulty_note: Text | None = None
    river_crossings: int | None = Field(default=None, ge=0, le=100)
    closed_months: list[Month] | None = None
    seasonal_note: Text | None = None
    min_vehicle: VehicleClass | None = None
    experienced_driver_required: bool | None = None
    fuel_gap_km: float | None = Field(default=None, ge=0, le=3000)
    remote: bool | None = None
    conditions_source: Annotated[str, StringConstraints(max_length=200)] | None = None


def _leg_out(leg: JbLeg, slugs: dict[int, str]) -> LegAdmin:
    return LegAdmin(a=slugs.get(leg.place_a_id, "?"), b=slugs.get(leg.place_b_id, "?"),
                    **{k: getattr(leg, k) for k in LegAdmin.model_fields if k not in ("a", "b")})


@router.get("/legs", response_model=list[LegAdmin])
def admin_legs(place: Slug | None = None, staff: Staff = Depends(require("journeys.view")),
               db: Session = Depends(get_db)) -> list[LegAdmin]:
    slugs = {p.id: p.slug for p in db.scalars(select(JbPlace))}
    q = select(JbLeg)
    if place:
        pid = next((i for i, s in slugs.items() if s == place), None)
        if pid is None:
            return []
        q = q.where((JbLeg.place_a_id == pid) | (JbLeg.place_b_id == pid))
    return [_leg_out(leg, slugs) for leg in db.scalars(q.order_by(JbLeg.id).limit(2000))]


@router.patch("/legs/{leg_id}", response_model=LegAdmin)
def update_leg(leg_id: int, payload: LegIn, request: Request, staff: Staff = Depends(require("journeys.manage")),
               db: Session = Depends(get_db)) -> LegAdmin:
    leg = db.get(JbLeg, leg_id) or _404()
    data = payload.model_dump(exclude_unset=True)
    clear = data.pop("clear_verification", False)
    verified = {k: data.pop(k) for k in ("verified_distance_km", "verified_duration_min", "verification_note") if k in data}
    changed = []
    if clear:
        leg.verified_distance_km = leg.verified_duration_min = leg.verified_by = leg.verified_at = None
        changed.append("verification cleared")
    elif verified:
        _apply(leg, verified)
        leg.verified_by, leg.verified_at = staff.user.name, date.today()
        changed.append("driver-verified figures")
    cond = _apply(leg, data)
    if cond:
        leg.conditions_updated_at = date.today()
        changed += cond
    slugs = {p.id: p.slug for p in db.scalars(select(JbPlace).where(JbPlace.id.in_([leg.place_a_id, leg.place_b_id])))}
    if changed:
        audit(db, staff.user, "journey.leg.update",
              f"{staff.user.name} updated route {slugs.get(leg.place_a_id)} – {slugs.get(leg.place_b_id)}: {', '.join(changed)}",
              entity_type="jb_leg", entity_id=leg.id, request=request)
    db.commit()
    return _leg_out(leg, slugs)


# --- hub: suppliers, vehicles, availability -------------------------------------------------------------


class SupplierOut(ApiModel):
    id: int
    name: str
    kind: str
    contact_name: str | None
    phone: str | None
    email: str | None
    region: str | None
    notes: str | None
    is_dev_data: bool
    active: bool


class SupplierIn(ApiModel):
    name: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=160)] | None = None
    kind: SupplierKind | None = None
    contact_name: Short | None = None
    phone: Annotated[str, StringConstraints(max_length=40)] | None = None
    email: EmailStr | None = None
    region: Short | None = None
    notes: Text | None = None
    active: bool | None = None


@router.get("/suppliers", response_model=list[SupplierOut])
def admin_suppliers(staff: Staff = Depends(require("suppliers.view")), db: Session = Depends(get_db)):
    return [SupplierOut.model_validate(s) for s in db.scalars(select(JbSupplier).order_by(JbSupplier.name))]


@router.post("/suppliers", response_model=SupplierOut, status_code=status.HTTP_201_CREATED)
def create_supplier(payload: SupplierIn, request: Request, staff: Staff = Depends(require("suppliers.manage")),
                    db: Session = Depends(get_db)):
    data = payload.model_dump(exclude_unset=True)
    if not data.get("name") or not data.get("kind"):
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT, "Name and kind are required")
    s = JbSupplier(**data, is_dev_data=False)
    db.add(s)
    db.flush()
    audit(db, staff.user, "journey.supplier.create", f"{staff.user.name} added supplier {s.name}",
          entity_type="jb_supplier", entity_id=s.id, request=request)
    db.commit()
    return SupplierOut.model_validate(s)


@router.patch("/suppliers/{supplier_id}", response_model=SupplierOut)
def update_supplier(supplier_id: int, payload: SupplierIn, request: Request,
                    staff: Staff = Depends(require("suppliers.manage")), db: Session = Depends(get_db)):
    s = db.get(JbSupplier, supplier_id) or _404()
    changed = _apply(s, payload.model_dump(exclude_unset=True))
    if changed:
        audit(db, staff.user, "journey.supplier.update", f"{staff.user.name} edited supplier {s.name}: {', '.join(changed)}",
              entity_type="jb_supplier", entity_id=s.id, request=request)
    db.commit()
    return SupplierOut.model_validate(s)


class VehicleOut(ApiModel):
    id: int
    supplier_id: int
    name: str
    vehicle_class: str
    seats: int
    fuel_l_per_100km: float | None
    range_km: float | None
    self_drive_allowed: bool
    with_driver: bool
    year: int | None
    notes: str | None
    is_dev_data: bool
    active: bool


class VehicleIn(ApiModel):
    supplier_id: int | None = None
    name: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=160)] | None = None
    vehicle_class: VehicleClass | None = None
    seats: int | None = Field(default=None, ge=2, le=60)
    fuel_l_per_100km: float | None = Field(default=None, gt=0, le=60)
    range_km: float | None = Field(default=None, gt=0, le=3000)
    self_drive_allowed: bool | None = None
    with_driver: bool | None = None
    year: int | None = Field(default=None, ge=1950, le=2100)
    notes: Text | None = None
    active: bool | None = None


@router.get("/vehicles", response_model=list[VehicleOut])
def admin_vehicles(staff: Staff = Depends(require("suppliers.view")), db: Session = Depends(get_db)):
    return [VehicleOut.model_validate(v) for v in db.scalars(select(JbVehicle).order_by(JbVehicle.supplier_id, JbVehicle.name))]


@router.post("/vehicles", response_model=VehicleOut, status_code=status.HTTP_201_CREATED)
def create_vehicle(payload: VehicleIn, request: Request, staff: Staff = Depends(require("suppliers.manage")),
                   db: Session = Depends(get_db)):
    data = payload.model_dump(exclude_unset=True)
    for f in ("supplier_id", "name", "vehicle_class", "seats"):
        if data.get(f) is None:
            raise HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT, f"{f} is required")
    if db.get(JbSupplier, data["supplier_id"]) is None:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT, "Unknown supplier")
    v = JbVehicle(**data, is_dev_data=False)
    db.add(v)
    db.flush()
    audit(db, staff.user, "journey.vehicle.create", f"{staff.user.name} added vehicle {v.name}",
          entity_type="jb_vehicle", entity_id=v.id, request=request)
    db.commit()
    return VehicleOut.model_validate(v)


@router.patch("/vehicles/{vehicle_id}", response_model=VehicleOut)
def update_vehicle(vehicle_id: int, payload: VehicleIn, request: Request,
                   staff: Staff = Depends(require("suppliers.manage")), db: Session = Depends(get_db)):
    v = db.get(JbVehicle, vehicle_id) or _404()
    data = payload.model_dump(exclude_unset=True)
    if "supplier_id" in data and db.get(JbSupplier, data["supplier_id"]) is None:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT, "Unknown supplier")
    changed = _apply(v, data)
    if changed:
        audit(db, staff.user, "journey.vehicle.update", f"{staff.user.name} edited vehicle {v.name}: {', '.join(changed)}",
              entity_type="jb_vehicle", entity_id=v.id, request=request)
    db.commit()
    return VehicleOut.model_validate(v)


class AvailabilityOut(ApiModel):
    id: int
    supplier_id: int
    vehicle_id: int | None
    date_from: date
    date_to: date
    status: str
    note: str | None
    is_dev_data: bool


class AvailabilityIn(ApiModel):
    supplier_id: int
    vehicle_id: int | None = None
    date_from: date
    date_to: date
    status: AvailabilityStatus
    note: Annotated[str, StringConstraints(max_length=240)] | None = None

    @model_validator(mode="after")
    def _order(self) -> "AvailabilityIn":
        if self.date_to < self.date_from:
            raise ValueError("End date must be on or after the start date")
        return self


@router.get("/availability", response_model=list[AvailabilityOut])
def admin_availability(staff: Staff = Depends(require("suppliers.view")), db: Session = Depends(get_db)):
    return [AvailabilityOut.model_validate(a) for a in db.scalars(select(JbAvailability).order_by(JbAvailability.date_from))]


@router.post("/availability", response_model=AvailabilityOut, status_code=status.HTTP_201_CREATED)
def create_availability(payload: AvailabilityIn, request: Request,
                        staff: Staff = Depends(require("suppliers.manage")), db: Session = Depends(get_db)):
    if db.get(JbSupplier, payload.supplier_id) is None:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT, "Unknown supplier")
    if payload.vehicle_id is not None:
        v = db.get(JbVehicle, payload.vehicle_id)
        if v is None or v.supplier_id != payload.supplier_id:
            raise HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT, "That vehicle isn't this supplier's")
    a = JbAvailability(**payload.model_dump(), is_dev_data=False)
    db.add(a)
    db.flush()
    audit(db, staff.user, "journey.availability.create",
          f"{staff.user.name} set supplier #{a.supplier_id} {a.status} {a.date_from}–{a.date_to}",
          entity_type="jb_availability", entity_id=a.id, request=request)
    db.commit()
    return AvailabilityOut.model_validate(a)


@router.delete("/availability/{availability_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_availability(availability_id: int, request: Request, staff: Staff = Depends(require("suppliers.manage")),
                        db: Session = Depends(get_db)) -> Response:
    a = db.get(JbAvailability, availability_id) or _404()
    audit(db, staff.user, "journey.availability.delete",
          f"{staff.user.name} removed availability {a.date_from}–{a.date_to} for supplier #{a.supplier_id}",
          entity_type="jb_availability", entity_id=a.id, request=request)
    db.delete(a)
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)


# --- hub: rates (costs and margins: pricing.*) ----------------------------------------------------------


class RateOut(ApiModel):
    id: int
    supplier_id: int
    vehicle_id: int | None
    category: str
    item_code: str
    description: str
    cost_amount: Decimal
    currency: str
    sell_amount: Decimal | None
    margin_percent: float | None
    month_from: int | None
    month_to: int | None
    group_min: int | None
    group_max: int | None
    valid_from: date | None
    valid_until: date | None
    verified_at: date | None
    status: str
    quote_reference: str | None
    notes: str | None
    is_dev_data: bool
    active: bool
    expired: bool = False


class RateIn(ApiModel):
    supplier_id: int | None = None
    vehicle_id: int | None = None
    category: RateCategory | None = None
    item_code: Code | None = None
    description: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=240)] | None = None
    cost_amount: Decimal | None = Field(default=None, ge=0, le=Decimal("1000000000"), decimal_places=2)
    currency: Literal["USD", "MNT", "EUR", "CNY", "RUB", "KRW", "JPY"] | None = None
    sell_amount: Decimal | None = Field(default=None, ge=0, le=Decimal("1000000000"), decimal_places=2)
    margin_percent: float | None = Field(default=None, ge=-50, le=500)
    month_from: Month | None = None
    month_to: Month | None = None
    group_min: int | None = Field(default=None, ge=1, le=100)
    group_max: int | None = Field(default=None, ge=1, le=100)
    valid_from: date | None = None
    valid_until: date | None = None
    verified_at: date | None = None
    status: RateStatus | None = None
    quote_reference: Annotated[str, StringConstraints(max_length=120)] | None = None
    notes: Text | None = None
    active: bool | None = None


def _rate_out(r: JbRate) -> RateOut:
    out = RateOut.model_validate(r)
    out.expired = bool(r.valid_until and r.valid_until < date.today())
    return out


def _check_rate(r: JbRate) -> None:
    if (r.month_from is None) != (r.month_to is None):
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT, "Give both months of a seasonal window, or neither.")
    if r.group_min and r.group_max and r.group_max < r.group_min:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT, "Group maximum is below the minimum.")
    if r.valid_from and r.valid_until and r.valid_until < r.valid_from:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT, "Valid-until is before valid-from.")


@router.get("/rates", response_model=list[RateOut])
def admin_rates(staff: Staff = Depends(require("pricing.view")), db: Session = Depends(get_db)):
    return [_rate_out(r) for r in db.scalars(select(JbRate).order_by(JbRate.category, JbRate.item_code, JbRate.id))]


@router.post("/rates", response_model=RateOut, status_code=status.HTTP_201_CREATED)
def create_rate(payload: RateIn, request: Request, staff: Staff = Depends(require("pricing.manage")),
                db: Session = Depends(get_db)):
    data = payload.model_dump(exclude_unset=True)
    for f in ("supplier_id", "category", "item_code", "description", "cost_amount"):
        if data.get(f) is None:
            raise HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT, f"{f} is required")
    if db.get(JbSupplier, data["supplier_id"]) is None:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT, "Unknown supplier")
    r = JbRate(**{"currency": "USD", **data}, is_dev_data=False)
    _check_rate(r)
    db.add(r)
    db.flush()
    audit(db, staff.user, "journey.rate.create",
          f"{staff.user.name} added rate {r.description} ({r.cost_amount} {r.currency})",
          entity_type="jb_rate", entity_id=r.id, request=request)
    db.commit()
    return _rate_out(r)


@router.patch("/rates/{rate_id}", response_model=RateOut)
def update_rate(rate_id: int, payload: RateIn, request: Request, staff: Staff = Depends(require("pricing.manage")),
                db: Session = Depends(get_db)):
    r = db.get(JbRate, rate_id) or _404()
    before = (r.cost_amount, r.sell_amount, r.margin_percent)
    changed = _apply(r, payload.model_dump(exclude_unset=True))
    _check_rate(r)
    if changed:
        audit(db, staff.user, "journey.rate.update",
              f"{staff.user.name} edited rate {r.description}: {', '.join(changed)}",
              entity_type="jb_rate", entity_id=r.id, request=request,
              meta={"before": [str(x) if x is not None else None for x in before]})
    db.commit()
    return _rate_out(r)


@router.delete("/rates/{rate_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_rate(rate_id: int, request: Request, staff: Staff = Depends(require("pricing.manage")),
                db: Session = Depends(get_db)) -> Response:
    r = db.get(JbRate, rate_id) or _404()
    audit(db, staff.user, "journey.rate.delete", f"{staff.user.name} deleted rate {r.description}",
          entity_type="jb_rate", entity_id=r.id, request=request)
    db.delete(r)
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)


# --- hub: settings ----------------------------------------------------------------------------------------


class PlanningSettingsIn(ApiModel):
    max_drive_hours_per_day: float = Field(ge=3, le=14)
    short_drive_hours: float = Field(ge=0.5, le=8)
    calc_time_factor: float = Field(ge=0.5, le=3)
    reorder_min_saving_km: float = Field(ge=0, le=5000)
    reorder_min_saving_ratio: float = Field(ge=0, le=1)
    snap_warning_km: float = Field(ge=0.1, le=100)
    winter_months: list[Month]
    vehicle_range_km: dict[Literal["car", "suv", "4x4"], float]


class PricingSettingsIn(ApiModel):
    default_margin_percent: float | None = Field(default=None, ge=0, le=500)
    category_margins: dict[RateCategory, Annotated[float, Field(ge=0, le=500)]] = Field(default_factory=dict)
    fx_per_usd: dict[Literal["MNT", "EUR", "CNY", "RUB", "KRW", "JPY"], Annotated[float, Field(gt=0)]] = Field(
        default_factory=dict)
    quote_valid_days: int = Field(default=14, ge=1, le=365)


@router.get("/settings")
def admin_settings(staff: Staff = Depends(require("journeys.view")), db: Session = Depends(get_db)) -> dict:
    out: dict[str, Any] = {"planning": service.planning_rules(db), "planningDefaults": itinerary.DEFAULT_RULES}
    if staff.can("pricing.view"):
        s = service.get_setting(db, service.PRICING)
        _, fx_info = service.pricing_settings(db)
        out["pricing"] = s.value if s else None
        out["pricingIsDevData"] = bool(s and s.is_dev_data)
        out["fx"] = fx_info
    return out


@router.put("/settings/planning")
def put_planning(payload: PlanningSettingsIn, request: Request, staff: Staff = Depends(require("journeys.manage")),
                 db: Session = Depends(get_db)) -> dict:
    return _save_setting(db, staff, request, service.PLANNING, payload.model_dump(mode="json"))


@router.put("/settings/pricing")
def put_pricing(payload: PricingSettingsIn, request: Request, staff: Staff = Depends(require("pricing.manage")),
                db: Session = Depends(get_db)) -> dict:
    return _save_setting(db, staff, request, service.PRICING, payload.model_dump(mode="json"))


def _save_setting(db: Session, staff: Staff, request: Request, key: str, value: dict) -> dict:
    s = db.get(JbSetting, key)
    if s is None:
        s = JbSetting(key=key, value=value)
        db.add(s)
    s.value, s.is_dev_data, s.updated_by = value, False, staff.user.name
    audit(db, staff.user, f"journey.settings.{key}", f"{staff.user.name} changed the journey {key} settings",
          entity_type="jb_setting", entity_id=key, request=request, meta=value)
    db.commit()
    return {"key": key, "value": value}


# --- hub: submitted journeys ------------------------------------------------------------------------------


class JourneySummary(ApiModel):
    id: int
    reference: str
    status: str
    start_date: date | None
    days: int
    adults: int
    children: int
    full_name: str
    email: str
    country: str | None
    created_at: Any
    quote_valid_until: date | None


class JourneyPatch(ApiModel):
    status: JourneyStatus | None = None
    admin_notes: Text | None = None
    quote_valid_until: date | None = None


class LinePatch(ApiModel):
    description: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=300)] | None = None
    quantity: float | None = Field(default=None, ge=0, le=100000)
    cost_usd: Decimal | None = Field(default=None, ge=0, le=Decimal("10000000"))
    sell_usd: Decimal | None = Field(default=None, ge=0, le=Decimal("10000000"))
    status: LineStatus | None = None
    supplier_id: int | None = None
    supplier_confirmed_at: date | None = None
    expires_at: date | None = None
    note: Text | None = None


@router.get("/journeys", response_model=list[JourneySummary])
def admin_journeys(staff: Staff = Depends(require("journeys.view")), db: Session = Depends(get_db)):
    return [JourneySummary.model_validate(j) for j in
            db.scalars(select(JbJourney).order_by(JbJourney.created_at.desc()).limit(500))]


def _journey_detail(j: JbJourney, staff: Staff) -> dict:
    costs = staff.can("pricing.view")
    lines = []
    for ln in j.lines:
        row = {"id": ln.id, "position": ln.position, "category": ln.category, "description": ln.description,
               "quantity": ln.quantity, "unit": ln.unit, "sellUsd": float(ln.sell_usd) if ln.sell_usd is not None else None,
               "status": str(ln.status), "isDevData": ln.is_dev_data, "expiresAt": ln.expires_at,
               "supplierConfirmedAt": ln.supplier_confirmed_at, "note": ln.note}
        if costs:
            row |= {"costUsd": float(ln.cost_usd) if ln.cost_usd is not None else None, "supplierId": ln.supplier_id,
                    "rateId": ln.rate_id}
        lines.append(row)
    sell = sum((ln.sell_usd for ln in j.lines if ln.sell_usd is not None), Decimal(0))
    out = {
        **JourneySummary.model_validate(j).model_dump(by_alias=True),
        "phone": j.phone, "message": j.message, "locale": j.locale, "travel": j.travel, "adminNotes": j.admin_notes,
        "tripPlanId": j.trip_plan_id, "plan": j.plan_snapshot,
        "stops": [{"slug": s.place_slug, "name": s.place_name, "nights": s.nights} for s in j.stops],
        "lines": lines, "sellTotal": float(sell),
        "onRequestLines": sum(1 for ln in j.lines if ln.sell_usd is None),
        "hasDevData": any(ln.is_dev_data for ln in j.lines),
    }
    if costs:
        cost = sum((ln.cost_usd for ln in j.lines if ln.cost_usd is not None and ln.sell_usd is not None), Decimal(0))
        out |= {"costTotal": float(cost), "marginTotal": float(sell - cost), "estimateAtSubmission": j.estimate_snapshot}
    return out


@router.get("/journeys/{journey_id}")
def admin_journey(journey_id: int, staff: Staff = Depends(require("journeys.view")), db: Session = Depends(get_db)):
    return _journey_detail(db.get(JbJourney, journey_id) or _404(), staff)


@router.patch("/journeys/{journey_id}")
def update_journey(journey_id: int, payload: JourneyPatch, request: Request,
                   staff: Staff = Depends(require("journeys.edit")), db: Session = Depends(get_db)):
    j = db.get(JbJourney, journey_id) or _404()
    changed = _apply(j, payload.model_dump(exclude_unset=True))
    if changed:
        audit(db, staff.user, "journey.update", f"{staff.user.name} updated journey {j.reference}: {', '.join(changed)}",
              entity_type="jb_journey", entity_id=j.id, request=request)
    db.commit()
    return _journey_detail(j, staff)


@router.patch("/journeys/{journey_id}/lines/{line_id}")
def update_line(journey_id: int, line_id: int, payload: LinePatch, request: Request,
                staff: Staff = Depends(require("journeys.edit", "pricing.manage")), db: Session = Depends(get_db)):
    j = db.get(JbJourney, journey_id) or _404()
    ln = db.get(JbQuoteLine, line_id)
    if ln is None or ln.journey_id != j.id:
        _404()
    data = payload.model_dump(exclude_unset=True)
    if data.get("status") == LineStatus.confirmed and not (data.get("supplier_confirmed_at") or ln.supplier_confirmed_at):
        data["supplier_confirmed_at"] = date.today()
    if "cost_usd" in data or "sell_usd" in data:
        ln.is_dev_data = False  # a figure entered by staff replaces the development estimate
    changed = _apply(ln, data)
    if changed:
        audit(db, staff.user, "journey.line.update",
              f"{staff.user.name} updated line '{ln.description}' of {j.reference}: {', '.join(changed)}",
              entity_type="jb_quote_line", entity_id=ln.id, request=request)
    db.commit()
    return _journey_detail(j, staff)


@router.post("/owner-rates/load")
def owner_rates(request: Request, staff: Staff = Depends(require("pricing.manage")), db: Session = Depends(get_db)) -> dict:
    """Load the owner's standard prices once (never overwrites rates already loaded or edited)."""
    if not staff.is_owner:
        raise HTTPException(status.HTTP_403_FORBIDDEN, "Only the owner can load the standard rates.")
    result = load_owner_rates(db)
    if result["loaded"]:
        audit(db, staff.user, "journey.rates.owner_load", f"{staff.user.name} loaded the owner's standard rates",
              entity_type="jb_setting", entity_id="pricing", request=request, meta=result)
    db.commit()
    return result


@router.post("/dev-data/purge")
def purge(request: Request, staff: Staff = Depends(require("pricing.manage")), db: Session = Depends(get_db)) -> dict:
    if not staff.is_owner:
        raise HTTPException(status.HTTP_403_FORBIDDEN, "Only the owner can remove development data.")
    counts = purge_dev_data(db)
    audit(db, staff.user, "journey.devdata.purge", f"{staff.user.name} removed journey development data",
          entity_type="jb_setting", entity_id="dev-data", request=request, meta=counts)
    db.commit()
    return counts
