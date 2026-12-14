"""Journey-builder tables. All additive; see docs/journey-builder/DATABASE.md for the DDL review."""

from datetime import date, datetime
from decimal import Decimal
from enum import StrEnum

from sqlalchemy import (
    JSON,
    Boolean,
    Date,
    DateTime,
    Enum,
    Float,
    ForeignKey,
    Integer,
    Numeric,
    String,
    Text,
    UniqueConstraint,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db import Base
from app.models import utcnow


def _enum(e: type[StrEnum], length: int = 24) -> Enum:
    return Enum(e, native_enum=False, length=length, values_callable=lambda x: [m.value for m in x])


class PlaceKind(StrEnum):
    city = "city"
    town = "town"
    lake = "lake"
    mountain = "mountain"
    valley = "valley"
    desert = "desert"
    park = "park"
    cultural = "cultural"
    landmark = "landmark"
    other = "other"


class Access(StrEnum):
    paved = "paved"
    gravel = "gravel"
    track = "track"
    offroad = "offroad"
    unknown = "unknown"


class Verification(StrEnum):
    unverified = "unverified"
    verified = "verified"


class VehicleClass(StrEnum):
    car = "car"
    suv = "suv"
    four_by_four = "4x4"


VEHICLE_RANK = {VehicleClass.car: 0, VehicleClass.suv: 1, VehicleClass.four_by_four: 2}


class Surface(StrEnum):
    paved = "paved"
    gravel = "gravel"
    track = "track"
    mixed = "mixed"
    unknown = "unknown"


class Difficulty(StrEnum):
    normal = "normal"
    difficult = "difficult"
    hazardous = "hazardous"
    unknown = "unknown"


class SupplierKind(StrEnum):
    vehicle_rental = "vehicle_rental"
    driver = "driver"
    guide = "guide"
    accommodation = "accommodation"
    activity = "activity"
    transport = "transport"
    permit = "permit"
    fuel = "fuel"
    other = "other"


class RateCategory(StrEnum):
    vehicle_day = "vehicle_day"
    driver_day = "driver_day"
    guide_day = "guide_day"
    crew_night = "crew_night"
    accommodation_night = "accommodation_night"
    meal_person_day = "meal_person_day"
    activity_person = "activity_person"
    permit_person = "permit_person"
    fuel_litre = "fuel_litre"
    other_group = "other_group"


class RateStatus(StrEnum):
    estimate = "estimate"  # a planning figure, not from a supplier
    quoted = "quoted"  # a supplier quotation, valid until `valid_until`
    confirmed = "confirmed"  # supplier confirmed price (and, per booking, availability)


class AvailabilityStatus(StrEnum):
    available = "available"
    tentative = "tentative"
    unavailable = "unavailable"


class JourneyStatus(StrEnum):
    submitted = "submitted"
    reviewing = "reviewing"
    quoted = "quoted"
    confirmed = "confirmed"
    booked = "booked"
    cancelled = "cancelled"


class LineStatus(StrEnum):
    on_request = "on_request"
    estimate = "estimate"
    quoted = "quoted"
    confirmed = "confirmed"


class JbPlace(Base):
    """A place a traveller can add to a journey. Research drafts stay `unverified` until staff check them."""

    __tablename__ = "jb_places"

    id: Mapped[int] = mapped_column(primary_key=True)
    slug: Mapped[str] = mapped_column(String(80), unique=True, index=True)
    name: Mapped[str] = mapped_column(String(120))
    name_mn: Mapped[str | None] = mapped_column(String(120))
    kind: Mapped[PlaceKind] = mapped_column(_enum(PlaceKind), default=PlaceKind.other)
    aimag: Mapped[str | None] = mapped_column(String(80))
    region: Mapped[str | None] = mapped_column(String(40))  # central / gobi / north / west / east
    lat: Mapped[float] = mapped_column(Float)
    lon: Mapped[float] = mapped_column(Float)
    coord_source: Mapped[str | None] = mapped_column(String(200))
    summary: Mapped[str | None] = mapped_column(Text)
    description: Mapped[str | None] = mapped_column(Text)
    nights_min: Mapped[int | None] = mapped_column(Integer)
    nights_max: Mapped[int | None] = mapped_column(Integer)
    best_months: Mapped[list[int]] = mapped_column(JSON, default=list)
    access: Mapped[Access] = mapped_column(_enum(Access), default=Access.unknown)
    access_notes: Mapped[str | None] = mapped_column(Text)
    season_notes: Mapped[str | None] = mapped_column(Text)
    photo_src: Mapped[str | None] = mapped_column(String(300))
    photo_alt: Mapped[str | None] = mapped_column(String(300))
    photo_credit: Mapped[str | None] = mapped_column(String(300))
    destination_slug: Mapped[str | None] = mapped_column(String(80))  # existing editorial destination page
    is_gateway: Mapped[bool] = mapped_column(Boolean, default=False)  # arrival points (Ulaanbaatar, airports)
    lesser_known: Mapped[bool] = mapped_column(Boolean, default=False)
    verification: Mapped[Verification] = mapped_column(_enum(Verification), default=Verification.unverified)
    verified_by: Mapped[str | None] = mapped_column(String(120))
    verified_at: Mapped[date | None] = mapped_column(Date)
    bookable: Mapped[bool] = mapped_column(Boolean, default=False)  # never true for research drafts
    published: Mapped[bool] = mapped_column(Boolean, default=True)
    internal_notes: Mapped[str | None] = mapped_column(Text)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)


class JbLeg(Base):
    """A road connection between two places (stored once per pair, from the lower id to the higher).

    Three kinds of knowledge are kept apart on purpose:
    - calculated: distance/time/geometry from OSRM on OpenStreetMap (`calc_*`), an estimate only;
    - verified: what local drivers report (`verified_*`, with who and when);
    - conditions: seasonal closures, difficulty, river crossings, fuel gaps, vehicle minimum.
    OpenStreetMap having a road does not mean it is usable today; nothing here is a safety guarantee.
    """

    __tablename__ = "jb_legs"
    __table_args__ = (UniqueConstraint("place_a_id", "place_b_id"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    place_a_id: Mapped[int] = mapped_column(ForeignKey("jb_places.id", ondelete="CASCADE"), index=True)
    place_b_id: Mapped[int] = mapped_column(ForeignKey("jb_places.id", ondelete="CASCADE"), index=True)

    calc_distance_km: Mapped[float | None] = mapped_column(Float)
    calc_duration_min: Mapped[float | None] = mapped_column(Float)
    calc_geometry: Mapped[list | None] = mapped_column(JSON)  # [[lon, lat], ...], simplified
    calc_snap_km: Mapped[float | None] = mapped_column(Float)  # how far the ends are from a mapped road
    calc_source: Mapped[str | None] = mapped_column(String(200))
    calc_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))

    verified_distance_km: Mapped[float | None] = mapped_column(Float)
    verified_duration_min: Mapped[float | None] = mapped_column(Float)
    verified_by: Mapped[str | None] = mapped_column(String(120))
    verified_at: Mapped[date | None] = mapped_column(Date)
    verification_note: Mapped[str | None] = mapped_column(Text)

    surface: Mapped[Surface] = mapped_column(_enum(Surface), default=Surface.unknown)
    difficulty: Mapped[Difficulty] = mapped_column(_enum(Difficulty), default=Difficulty.unknown)
    difficulty_note: Mapped[str | None] = mapped_column(Text)
    river_crossings: Mapped[int | None] = mapped_column(Integer)
    closed_months: Mapped[list[int]] = mapped_column(JSON, default=list)
    seasonal_note: Mapped[str | None] = mapped_column(Text)
    min_vehicle: Mapped[VehicleClass | None] = mapped_column(_enum(VehicleClass, 8))
    experienced_driver_required: Mapped[bool] = mapped_column(Boolean, default=False)
    fuel_gap_km: Mapped[float | None] = mapped_column(Float)
    remote: Mapped[bool] = mapped_column(Boolean, default=False)
    conditions_source: Mapped[str | None] = mapped_column(String(200))
    conditions_updated_at: Mapped[date | None] = mapped_column(Date)

    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)


class JbSupplier(Base):
    __tablename__ = "jb_suppliers"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(160))
    kind: Mapped[SupplierKind] = mapped_column(_enum(SupplierKind))
    contact_name: Mapped[str | None] = mapped_column(String(120))
    phone: Mapped[str | None] = mapped_column(String(40))
    email: Mapped[str | None] = mapped_column(String(254))
    region: Mapped[str | None] = mapped_column(String(120))
    notes: Mapped[str | None] = mapped_column(Text)
    is_dev_data: Mapped[bool] = mapped_column(Boolean, default=False, index=True)
    active: Mapped[bool] = mapped_column(Boolean, default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)

    vehicles: Mapped[list["JbVehicle"]] = relationship(back_populates="supplier")


class JbVehicle(Base):
    __tablename__ = "jb_vehicles"

    id: Mapped[int] = mapped_column(primary_key=True)
    supplier_id: Mapped[int] = mapped_column(ForeignKey("jb_suppliers.id", ondelete="RESTRICT"), index=True)
    name: Mapped[str] = mapped_column(String(160))
    vehicle_class: Mapped[VehicleClass] = mapped_column(_enum(VehicleClass, 8))
    seats: Mapped[int] = mapped_column(Integer)
    fuel_l_per_100km: Mapped[float | None] = mapped_column(Float)
    range_km: Mapped[float | None] = mapped_column(Float)
    self_drive_allowed: Mapped[bool] = mapped_column(Boolean, default=False)
    with_driver: Mapped[bool] = mapped_column(Boolean, default=True)
    year: Mapped[int | None] = mapped_column(Integer)
    notes: Mapped[str | None] = mapped_column(Text)
    is_dev_data: Mapped[bool] = mapped_column(Boolean, default=False, index=True)
    active: Mapped[bool] = mapped_column(Boolean, default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)

    supplier: Mapped[JbSupplier] = relationship(back_populates="vehicles")


class JbRate(Base):
    """One supplier price. Cost is what we pay; the customer price is `sell_amount` if set, else cost plus margin."""

    __tablename__ = "jb_rates"

    id: Mapped[int] = mapped_column(primary_key=True)
    supplier_id: Mapped[int] = mapped_column(ForeignKey("jb_suppliers.id", ondelete="RESTRICT"), index=True)
    vehicle_id: Mapped[int | None] = mapped_column(ForeignKey("jb_vehicles.id", ondelete="SET NULL"))
    category: Mapped[RateCategory] = mapped_column(_enum(RateCategory), index=True)
    # What the rate is for: a vehicle class ("4x4"), a place slug, an accommodation level ("level:standard"),
    # "en-route", an activity code, or "*" for any.
    item_code: Mapped[str] = mapped_column(String(80), index=True)
    description: Mapped[str] = mapped_column(String(240))
    cost_amount: Mapped[Decimal] = mapped_column(Numeric(12, 2))
    currency: Mapped[str] = mapped_column(String(3), default="USD")
    sell_amount: Mapped[Decimal | None] = mapped_column(Numeric(12, 2))  # explicit customer price, overrides margin
    margin_percent: Mapped[float | None] = mapped_column(Float)  # overrides the category margin
    month_from: Mapped[int | None] = mapped_column(Integer)  # seasonal window, inclusive, may wrap (11 → 3)
    month_to: Mapped[int | None] = mapped_column(Integer)
    group_min: Mapped[int | None] = mapped_column(Integer)
    group_max: Mapped[int | None] = mapped_column(Integer)
    valid_from: Mapped[date | None] = mapped_column(Date)
    valid_until: Mapped[date | None] = mapped_column(Date)  # quotation expiry
    verified_at: Mapped[date | None] = mapped_column(Date)  # when the price was last checked with the supplier
    status: Mapped[RateStatus] = mapped_column(_enum(RateStatus), default=RateStatus.estimate)
    quote_reference: Mapped[str | None] = mapped_column(String(120))
    notes: Mapped[str | None] = mapped_column(Text)
    is_dev_data: Mapped[bool] = mapped_column(Boolean, default=False, index=True)
    active: Mapped[bool] = mapped_column(Boolean, default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)

    supplier: Mapped[JbSupplier] = relationship()


class JbAvailability(Base):
    __tablename__ = "jb_availability"

    id: Mapped[int] = mapped_column(primary_key=True)
    supplier_id: Mapped[int] = mapped_column(ForeignKey("jb_suppliers.id", ondelete="CASCADE"), index=True)
    vehicle_id: Mapped[int | None] = mapped_column(ForeignKey("jb_vehicles.id", ondelete="CASCADE"))
    date_from: Mapped[date] = mapped_column(Date)
    date_to: Mapped[date] = mapped_column(Date)
    status: Mapped[AvailabilityStatus] = mapped_column(_enum(AvailabilityStatus))
    note: Mapped[str | None] = mapped_column(String(240))
    is_dev_data: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)


class JbSetting(Base):
    """Planning and pricing settings (margins, exchange rate, driving limits). Values are JSON."""

    __tablename__ = "jb_settings"

    key: Mapped[str] = mapped_column(String(60), primary_key=True)
    value: Mapped[dict] = mapped_column(JSON)
    is_dev_data: Mapped[bool] = mapped_column(Boolean, default=False)
    updated_by: Mapped[str | None] = mapped_column(String(120))
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)


class JbJourney(Base):
    __tablename__ = "jb_journeys"

    id: Mapped[int] = mapped_column(primary_key=True)
    reference: Mapped[str] = mapped_column(String(16), unique=True, index=True)
    trip_plan_id: Mapped[int | None] = mapped_column(ForeignKey("trip_plans.id", ondelete="SET NULL"), index=True)
    status: Mapped[JourneyStatus] = mapped_column(_enum(JourneyStatus), default=JourneyStatus.submitted, index=True)
    start_date: Mapped[date | None] = mapped_column(Date)
    days: Mapped[int] = mapped_column(Integer)
    adults: Mapped[int] = mapped_column(Integer)
    children: Mapped[int] = mapped_column(Integer, default=0)
    travel: Mapped[dict] = mapped_column(JSON)  # style, vehicle class, driver, guide, meals, accommodation level
    full_name: Mapped[str] = mapped_column(String(120))
    email: Mapped[str] = mapped_column(String(254), index=True)
    phone: Mapped[str | None] = mapped_column(String(40))
    country: Mapped[str | None] = mapped_column(String(80))
    message: Mapped[str | None] = mapped_column(Text)
    locale: Mapped[str | None] = mapped_column(String(8))
    plan_snapshot: Mapped[dict] = mapped_column(JSON)  # the itinerary + warnings the customer saw
    estimate_snapshot: Mapped[dict] = mapped_column(JSON)  # full internal estimate (costs, margins)
    quote_valid_until: Mapped[date | None] = mapped_column(Date)
    admin_notes: Mapped[str | None] = mapped_column(Text)
    client_ip: Mapped[str | None] = mapped_column(String(64), index=True)  # submission rate limit only
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, index=True)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)

    stops: Mapped[list["JbJourneyStop"]] = relationship(
        back_populates="journey", cascade="all, delete-orphan", order_by="JbJourneyStop.position"
    )
    lines: Mapped[list["JbQuoteLine"]] = relationship(
        back_populates="journey", cascade="all, delete-orphan", order_by="JbQuoteLine.position"
    )


class JbJourneyStop(Base):
    __tablename__ = "jb_journey_stops"

    id: Mapped[int] = mapped_column(primary_key=True)
    journey_id: Mapped[int] = mapped_column(ForeignKey("jb_journeys.id", ondelete="CASCADE"), index=True)
    position: Mapped[int] = mapped_column(Integer)
    place_id: Mapped[int | None] = mapped_column(ForeignKey("jb_places.id", ondelete="SET NULL"))
    place_slug: Mapped[str] = mapped_column(String(80))
    place_name: Mapped[str] = mapped_column(String(120))
    nights: Mapped[int] = mapped_column(Integer)

    journey: Mapped[JbJourney] = relationship(back_populates="stops")


class JbQuoteLine(Base):
    """One priced line of a journey's quotation; staff move each line from estimate to confirmed."""

    __tablename__ = "jb_quote_lines"

    id: Mapped[int] = mapped_column(primary_key=True)
    journey_id: Mapped[int] = mapped_column(ForeignKey("jb_journeys.id", ondelete="CASCADE"), index=True)
    position: Mapped[int] = mapped_column(Integer)
    category: Mapped[str] = mapped_column(String(40))
    description: Mapped[str] = mapped_column(String(300))
    quantity: Mapped[float] = mapped_column(Float, default=1)
    unit: Mapped[str] = mapped_column(String(40))
    supplier_id: Mapped[int | None] = mapped_column(ForeignKey("jb_suppliers.id", ondelete="SET NULL"))
    rate_id: Mapped[int | None] = mapped_column(ForeignKey("jb_rates.id", ondelete="SET NULL"))
    cost_usd: Mapped[Decimal | None] = mapped_column(Numeric(12, 2))
    sell_usd: Mapped[Decimal | None] = mapped_column(Numeric(12, 2))
    status: Mapped[LineStatus] = mapped_column(_enum(LineStatus), default=LineStatus.on_request)
    is_dev_data: Mapped[bool] = mapped_column(Boolean, default=False)
    supplier_confirmed_at: Mapped[date | None] = mapped_column(Date)
    expires_at: Mapped[date | None] = mapped_column(Date)
    note: Mapped[str | None] = mapped_column(Text)

    journey: Mapped[JbJourney] = relationship(back_populates="lines")
