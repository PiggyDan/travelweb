"""Prices staff can change from the Business Hub: each tour's "from" price and each Learn course's price.

Only staff with `products.edit` (Owner, Administrator, Manager) can change a price; everyone with
`products.view` can see them. A saved price overrides the built-in one (tours: the website's content;
courses: app/learn_catalog.py). The table is NEW, so `create_all()` adds it without touching any data.

Course prices are charged by Polar for card payments, so a course price is first changed on its Polar
product; if Polar refuses, nothing is saved, and the website, bank-transfer orders and card checkout
always agree. Orders already placed keep the amount they were placed at.
"""

from datetime import datetime
from decimal import Decimal

from fastapi import APIRouter, Depends, HTTPException, Request, status
from pydantic import Field
from sqlalchemy import DateTime, ForeignKey, Integer, String, UniqueConstraint, select
from sqlalchemy.orm import Mapped, Session, mapped_column

from app import fx, polar
from app.assistant import load_catalog
from app.audit import audit
from app.db import Base, get_db
from app.learn_catalog import COURSES, CoursePrice
from app.models import utcnow
from app.rbac import Staff, require
from app.schemas import ApiModel, UtcDatetime

TOUR, COURSE = "tour", "course"
# Sanity limits (whole US dollars), so a typo can't put a tour at $1 or a course at $39,000.
LIMITS = {TOUR: (50, 50_000), COURSE: (1, 1_000)}


class CatalogPrice(Base):
    __tablename__ = "catalog_prices"
    __table_args__ = (UniqueConstraint("kind", "slug"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    kind: Mapped[str] = mapped_column(String(16))  # "tour" | "course"
    slug: Mapped[str] = mapped_column(String(80))
    amount_usd: Mapped[int] = mapped_column(Integer)  # whole US dollars
    updated_by_id: Mapped[int | None] = mapped_column(ForeignKey("admin_users.id", ondelete="SET NULL"))
    updated_by_name: Mapped[str | None] = mapped_column(String(120))
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)


def overrides(db: Session, kind: str) -> dict[str, CatalogPrice]:
    return {p.slug: p for p in db.scalars(select(CatalogPrice).where(CatalogPrice.kind == kind))}


def course_prices(db: Session, course: CoursePrice) -> dict[str, Decimal]:
    """What a course costs now, by currency. The USD price is the staff-set one, or the built-in one.
    The MNT price is that USD price at today's Bank of Mongolia rate (app/fx.py). Without a rate: the
    built-in fixed MNT price, or, for a staff-set USD price (which the old MNT price no longer
    matches), USD only."""
    saved = db.scalar(select(CatalogPrice).where(CatalogPrice.kind == COURSE, CatalogPrice.slug == course.slug))
    usd = Decimal(saved.amount_usd) if saved is not None else course.prices.get("USD")
    live = fx.usd_rate()
    if usd is not None and live is not None:
        return {"USD": usd, "MNT": fx.mnt_for(usd, live[0]).quantize(Decimal("0.01"))}
    if saved is None:
        return dict(course.prices)
    return {"USD": Decimal(saved.amount_usd)}


# --- Public: the prices both websites show ---------------------------------------------------------

public_router = APIRouter(prefix="/api", tags=["prices"])


class PublicPricesOut(ApiModel):
    tours: dict[str, int]
    courses: dict[str, int]
    # Today's Bank of Mongolia rate (₮ per $1) and its date; None means the fixed ₮ prices apply.
    usd_to_mnt: float | None = None
    rate_date: str | None = None


@public_router.get("/prices", response_model=PublicPricesOut)
def public_prices(db: Session = Depends(get_db)) -> PublicPricesOut:
    """Staff-set prices only (whole USD); anything not listed uses the website's built-in price. Plus
    today's USD rate, so the websites show the same ₮ prices that orders are charged."""
    live = fx.usd_rate()
    return PublicPricesOut(
        tours={slug: p.amount_usd for slug, p in overrides(db, TOUR).items()},
        courses={slug: p.amount_usd for slug, p in overrides(db, COURSE).items()},
        usd_to_mnt=float(live[0]) if live else None,
        rate_date=live[1] if live else None,
    )


# --- Business Hub ----------------------------------------------------------------------------------

router = APIRouter(prefix="/api/admin/prices", tags=["hub: prices"])


class PriceRow(ApiModel):
    kind: str
    slug: str
    title: str
    amount_usd: int | None = None
    custom: bool = False
    updated_by: str | None = None
    updated_at: UtcDatetime | None = None


class PricesOut(ApiModel):
    can_edit: bool
    catalog_available: bool
    tours: list[PriceRow]
    courses: list[PriceRow]


class PriceIn(ApiModel):
    amount_usd: int = Field(ge=1)


def _row(kind: str, slug: str, title: str, built_in: int | None, saved: CatalogPrice | None) -> PriceRow:
    return PriceRow(
        kind=kind, slug=slug, title=title, amount_usd=saved.amount_usd if saved else built_in, custom=saved is not None,
        updated_by=saved.updated_by_name if saved else None, updated_at=saved.updated_at if saved else None,
    )


@router.get("", response_model=PricesOut)
def list_prices(staff: Staff = Depends(require("products.view")), db: Session = Depends(get_db)) -> PricesOut:
    tours = load_catalog()
    saved_tours, saved_courses = overrides(db, TOUR), overrides(db, COURSE)
    return PricesOut(
        can_edit=staff.can("products.edit"),
        catalog_available=bool(tours),
        # The website's catalog already shows a saved price, so the saved row wins either way.
        tours=[_row(TOUR, t["slug"], t["title"], t.get("priceFromAmount"), saved_tours.get(t["slug"])) for t in tours],
        courses=[_row(COURSE, c.slug, c.title, int(c.prices["USD"]), saved_courses.get(c.slug))
                 for c in COURSES.values() if "USD" in c.prices],
    )


def _title(kind: str, slug: str) -> str:
    if kind == COURSE:
        course = COURSES.get(slug)
        if course is None or "USD" not in course.prices:
            raise HTTPException(status.HTTP_404_NOT_FOUND, "Unknown course.")
        return course.title
    tours = load_catalog()
    if not tours:
        raise HTTPException(status.HTTP_503_SERVICE_UNAVAILABLE, "The tour list couldn't be loaded. Try again in a minute.")
    tour = next((t for t in tours if t["slug"] == slug), None)
    if tour is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Unknown tour.")
    return tour["title"]


@router.put("/{kind}/{slug}", response_model=PriceRow)
def set_price(kind: str, slug: str, payload: PriceIn, request: Request,
              staff: Staff = Depends(require("products.edit")), db: Session = Depends(get_db)) -> PriceRow:
    if kind not in LIMITS:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Unknown price type.")
    low, high = LIMITS[kind]
    if not low <= payload.amount_usd <= high:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, f"Enter a price between ${low:,} and ${high:,}.")
    title = _title(kind, slug)
    saved = db.scalar(select(CatalogPrice).where(CatalogPrice.kind == kind, CatalogPrice.slug == slug))
    if kind == COURSE:
        old = saved.amount_usd if saved else int(COURSES[slug].prices["USD"])
    else:
        old = saved.amount_usd if saved else next((t.get("priceFromAmount") for t in load_catalog() if t["slug"] == slug), None)

    # Card payments charge Polar's price: change it there first, and stop if Polar says no.
    if kind == COURSE and polar.card_enabled():
        try:
            product_id = polar.known_product_id(slug)
            if product_id:
                polar.set_product_price(product_id, payload.amount_usd * 100)
        except polar.PolarError:
            raise HTTPException(status.HTTP_502_BAD_GATEWAY,
                                "Polar didn't accept the new price, so nothing was changed. Try again in a minute.")

    if saved is None:
        saved = CatalogPrice(kind=kind, slug=slug, amount_usd=payload.amount_usd)
        db.add(saved)
    saved.amount_usd, saved.updated_by_id, saved.updated_by_name = payload.amount_usd, staff.user.id, staff.user.name
    saved.updated_at = utcnow()
    audit(db, staff.user, "prices.update",
          f"{staff.user.name} changed the price of {title} from ${old:,} to ${payload.amount_usd:,}" if old is not None
          else f"{staff.user.name} set the price of {title} to ${payload.amount_usd:,}",
          entity_type=f"{kind}_price", entity_id=slug,
          meta={"kind": kind, "slug": slug, "from_usd": old, "to_usd": payload.amount_usd}, request=request)
    db.commit()
    db.refresh(saved)
    return _row(kind, slug, title, None, saved)
