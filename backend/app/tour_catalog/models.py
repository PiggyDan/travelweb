"""Tour catalogue tables. All NEW (prefix `tc_`); `create_all` adds them without touching existing data."""

import enum
from datetime import date, datetime
from decimal import Decimal

from sqlalchemy import JSON, Boolean, Date, DateTime, Enum, ForeignKey, Integer, Numeric, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db import Base
from app.models import utcnow


def _enum(cls: type[enum.Enum]) -> Enum:
    return Enum(cls, native_enum=False, length=24, validate_strings=True)


class TourStatus(str, enum.Enum):
    draft = "draft"
    published = "published"
    archived = "archived"


class DepartureState(str, enum.Enum):
    open = "open"  # bookable on request; staff confirm every booking
    closed = "closed"
    cancelled = "cancelled"


class CatalogTour(Base):
    """A Steppeum tour. Bilingual (en/mn); other site languages fall back to English."""

    __tablename__ = "tc_tours"

    id: Mapped[int] = mapped_column(primary_key=True)
    slug: Mapped[str] = mapped_column(String(80), unique=True, index=True)
    status: Mapped[TourStatus] = mapped_column(_enum(TourStatus), default=TourStatus.draft, index=True)
    # Steppeum is shown as the operator only once the owner confirms Steppeum genuinely runs this trip.
    operator_name: Mapped[str] = mapped_column(String(120), default="Steppeum")
    operator_confirmed: Mapped[bool] = mapped_column(Boolean, default=False)
    operator_note: Mapped[str | None] = mapped_column(Text)  # internal: suppliers, licences still needed
    tour_type: Mapped[str] = mapped_column(String(12), default="private")  # private | group
    duration_days: Mapped[int] = mapped_column(Integer)
    activity_level: Mapped[str] = mapped_column(String(16), default="moderate")
    months: Mapped[list] = mapped_column(JSON, default=list)  # months it runs, 1-12
    group_min: Mapped[int] = mapped_column(Integer, default=1)
    group_max: Mapped[int] = mapped_column(Integer, default=12)
    destination_slugs: Mapped[list] = mapped_column(JSON, default=list)
    hero_image: Mapped[str | None] = mapped_column(String(80))  # key in src/data/images.ts
    gallery: Mapped[list] = mapped_column(JSON, default=list)  # image keys
    featured: Mapped[bool] = mapped_column(Boolean, default=False)
    # Bilingual content: {"en": ..., "mn": ...}
    title: Mapped[dict] = mapped_column(JSON)
    tagline: Mapped[dict] = mapped_column(JSON, default=dict)
    summary: Mapped[dict] = mapped_column(JSON, default=dict)
    region: Mapped[dict] = mapped_column(JSON, default=dict)
    overview: Mapped[dict] = mapped_column(JSON, default=dict)  # {"en": [paragraphs], "mn": [...]}
    highlights: Mapped[dict] = mapped_column(JSON, default=dict)  # lists
    included: Mapped[dict] = mapped_column(JSON, default=dict)
    excluded: Mapped[dict] = mapped_column(JSON, default=dict)
    accommodation: Mapped[dict] = mapped_column(JSON, default=dict)  # [{kind, nights, name:{en,mn}, description:{en,mn}}] under "items"
    transport: Mapped[dict] = mapped_column(JSON, default=dict)
    # [{day, title:{en,mn}, description:{en,mn}, overnight:{en,mn}, meals:[...]}]
    itinerary: Mapped[list] = mapped_column(JSON, default=list)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)

    tiers: Mapped[list["PriceTier"]] = relationship(back_populates="tour", cascade="all, delete-orphan", order_by="PriceTier.pax_min")
    references: Mapped[list["ReferencePrice"]] = relationship(back_populates="tour", cascade="all, delete-orphan")
    departures: Mapped[list["Departure"]] = relationship(back_populates="tour", cascade="all, delete-orphan", order_by="Departure.start_date")


class PriceTier(Base):
    """Per-person price for a group size (and optionally a season). Cost is entered by staff from real quotes;
    None means unknown, and then no profitability or price recommendation is ever claimed."""

    __tablename__ = "tc_price_tiers"

    id: Mapped[int] = mapped_column(primary_key=True)
    tour_id: Mapped[int] = mapped_column(ForeignKey("tc_tours.id", ondelete="CASCADE"), index=True)
    pax_min: Mapped[int] = mapped_column(Integer)
    pax_max: Mapped[int] = mapped_column(Integer)
    month_from: Mapped[int | None] = mapped_column(Integer)
    month_to: Mapped[int | None] = mapped_column(Integer)
    sell_usd: Mapped[Decimal | None] = mapped_column(Numeric(10, 2))  # None = price on request
    cost_usd: Mapped[Decimal | None] = mapped_column(Numeric(10, 2))  # per person, all operating costs
    cost_source: Mapped[str | None] = mapped_column(String(300))
    cost_verified_at: Mapped[date | None] = mapped_column(Date)
    # Draft price from desk research (3% below a matched competitor tier). Internal only: never shown to customers,
    # never used as the selling price until someone with financial rights approves it. Profitability is unknown
    # while cost_usd is empty.
    draft_usd: Mapped[Decimal | None] = mapped_column(Numeric(10, 2))
    draft_reference_id: Mapped[int | None] = mapped_column(ForeignKey("tc_reference_prices.id", ondelete="SET NULL"))
    draft_status: Mapped[str | None] = mapped_column(String(40))  # "draft_not_approved"
    draft_set_at: Mapped[date | None] = mapped_column(Date)
    tour: Mapped[CatalogTour] = relationship(back_populates="tiers")


class ReferencePrice(Base):
    """A competitor's publicly advertised per-person price, used only to position our price.
    Never shown to customers, never shown as a crossed-out 'original' price."""

    __tablename__ = "tc_reference_prices"

    id: Mapped[int] = mapped_column(primary_key=True)
    tour_id: Mapped[int] = mapped_column(ForeignKey("tc_tours.id", ondelete="CASCADE"), index=True)
    competitor: Mapped[str] = mapped_column(String(120))
    competitor_tour: Mapped[str] = mapped_column(String(200))
    url: Mapped[str] = mapped_column(String(300))
    pax_min: Mapped[int] = mapped_column(Integer)
    pax_max: Mapped[int] = mapped_column(Integer)
    price_usd: Mapped[Decimal] = mapped_column(Numeric(10, 2))
    comparable: Mapped[bool] = mapped_column(Boolean, default=False)  # set by staff after checking inclusions
    comparability_note: Mapped[str | None] = mapped_column(Text)
    checked_at: Mapped[date] = mapped_column(Date)
    tour: Mapped[CatalogTour] = relationship(back_populates="references")


class Departure(Base):
    __tablename__ = "tc_departures"

    id: Mapped[int] = mapped_column(primary_key=True)
    tour_id: Mapped[int] = mapped_column(ForeignKey("tc_tours.id", ondelete="CASCADE"), index=True)
    start_date: Mapped[date] = mapped_column(Date, index=True)
    end_date: Mapped[date] = mapped_column(Date)
    state: Mapped[DepartureState] = mapped_column(_enum(DepartureState), default=DepartureState.open)
    capacity: Mapped[int | None] = mapped_column(Integer)
    price_usd: Mapped[Decimal | None] = mapped_column(Numeric(10, 2))  # per person for this date, if different
    note: Mapped[str | None] = mapped_column(Text)
    tour: Mapped[CatalogTour] = relationship(back_populates="departures")


class CatalogSetting(Base):
    """Owner-entered pricing parameters. Unset = unknown (no profitability is computed)."""

    __tablename__ = "tc_settings"

    key: Mapped[str] = mapped_column(String(40), primary_key=True)
    value: Mapped[Decimal | None] = mapped_column(Numeric(6, 2))
    updated_by: Mapped[str | None] = mapped_column(String(120))
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)
