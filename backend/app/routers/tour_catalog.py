"""Tour catalogue API.

Public `/api/catalog/tours`: published tours whose operator is confirmed, in English or Mongolian, with selling
prices only (never costs, margins or competitor references). A tour without a selling price is "on request".

Hub `/api/admin/catalog`: tour content and status (products.view / products.edit), costs, margins, reference
prices and pricing settings (financial.view / financial.edit). Every change is audited.
"""

from datetime import date
from decimal import Decimal
from typing import Annotated, Any, Literal

from fastapi import APIRouter, Depends, HTTPException, Query, Request, status
from pydantic import Field, StringConstraints
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.audit import audit
from app.config import get_settings
from app.db import get_db
from app.rbac import Staff, require
from app.schemas import ApiModel
from app.tour_catalog import pricing
from app.tour_catalog.models import (
    CatalogSetting,
    CatalogTour,
    Departure,
    DepartureState,
    PriceTier,
    ReferencePrice,
    TourStatus,
)

public_router = APIRouter(prefix="/api/catalog", tags=["catalog"])
router = APIRouter(prefix="/api/admin/catalog", tags=["hub: catalog"])

Lang = Literal["en", "mn"]
Slug = Annotated[str, StringConstraints(strip_whitespace=True, pattern=r"^[a-z0-9][a-z0-9-]{1,78}$")]
Note = Annotated[str, StringConstraints(strip_whitespace=True, max_length=2000)]
SEASONS = {"winter": (12, 1, 2), "spring": (3, 4, 5), "summer": (6, 7, 8), "autumn": (9, 10, 11)}
REQUIRED_TEXT = ("title", "summary")


def preview() -> bool:
    """CATALOG_LOCAL_PREVIEW on a local (non-HTTPS) run: drafts become visible to the public pages, nothing else."""
    s = get_settings()
    return bool(getattr(s, "catalog_local_preview", False)) and not s.cookie_secure


def _t(field: dict | None, lang: str) -> Any:
    field = field or {}
    return field.get(lang) or field.get("en")


def _price_from(tour: CatalogTour) -> Decimal | None:
    prices = [t.sell_usd for t in tour.tiers if t.sell_usd is not None]
    return min(prices) if prices else None


def _visible(tour: CatalogTour) -> bool:
    return (tour.status is TourStatus.published and tour.operator_confirmed) or (preview() and tour.status is not TourStatus.archived)


def _summary(tour: CatalogTour, lang: str) -> dict:
    price = _price_from(tour)
    return {
        "id": f"tc-{tour.id}", "slug": tour.slug, "title": _t(tour.title, lang), "summary": _t(tour.summary, lang),
        "type": tour.tour_type, "regionLabel": _t(tour.region, lang), "destinationSlugs": tour.destination_slugs,
        "durationDays": tour.duration_days, "priceFrom": {"amount": float(price), "currency": "USD"} if price is not None else None,
        "activityLevel": tour.activity_level, "seasons": [s for s, ms in SEASONS.items() if set(ms) & set(tour.months or [])],
        "heroImage": tour.hero_image, "groupSize": {"min": tour.group_min, "max": tour.group_max},
        "draft": tour.status is not TourStatus.published or not tour.operator_confirmed,
    }


def _detail(tour: CatalogTour, lang: str) -> dict:
    out = _summary(tour, lang)
    price = _price_from(tour)
    today = date.today()
    out.update({
        "tagline": _t(tour.tagline, lang), "overview": _t(tour.overview, lang) or [], "gallery": tour.gallery,
        "highlights": _t(tour.highlights, lang) or [], "included": _t(tour.included, lang) or [],
        "excluded": _t(tour.excluded, lang) or [], "transport": _t(tour.transport, lang) or [],
        "operator": tour.operator_name if tour.operator_confirmed else None,
        "itinerary": [{"day": d["day"], "title": _t(d["title"], lang), "description": _t(d["description"], lang),
                       "overnight": _t(d["overnight"], lang), "meals": d.get("meals", [])} for d in tour.itinerary],
        "accommodations": [{"kind": a["kind"], "nights": a["nights"], "name": _t(a["name"], lang), "description": ""}
                           for a in (tour.accommodation or {}).get("items", [])],
        "priceTiers": [{"paxMin": t.pax_min, "paxMax": t.pax_max, "monthFrom": t.month_from, "monthTo": t.month_to,
                        "price": float(t.sell_usd) if t.sell_usd is not None else None} for t in tour.tiers],
        "departures": [{"id": f"dep-{d.id}", "startDate": d.start_date.isoformat(), "endDate": d.end_date.isoformat(),
                        "price": {"amount": float(d.price_usd), "currency": "USD"} if d.price_usd else None,  # else the group-size tier applies
                        "status": "on-request"}
                       for d in tour.departures if d.state is DepartureState.open and d.start_date >= today],
        "faqs": [], "featured": tour.featured,
    })
    return out


@public_router.get("/tours")
def public_tours(locale: Lang = "en", db: Session = Depends(get_db)) -> list[dict]:
    return [_summary(t, locale) for t in db.scalars(select(CatalogTour).order_by(CatalogTour.duration_days, CatalogTour.slug)) if _visible(t)]


@public_router.get("/tours/{slug}")
def public_tour(slug: str, locale: Lang = "en", db: Session = Depends(get_db)) -> dict:
    tour = db.scalar(select(CatalogTour).where(CatalogTour.slug == slug))
    if tour is None or not _visible(tour):
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Tour not found")
    return _detail(tour, locale)


# --- hub ------------------------------------------------------------------------------------------------


def _settings(db: Session) -> pricing.Settings:
    values = {s.key: s.value for s in db.scalars(select(CatalogSetting))}
    return pricing.Settings(*(values.get(k) for k in pricing.SETTING_KEYS))


def _analysis(tour: CatalogTour, s: pricing.Settings) -> list[dict]:
    out = []
    for tier in tour.tiers:
        refs = [r for r in tour.references if r.pax_min <= tier.pax_min and tier.pax_max <= r.pax_max] or \
               [r for r in tour.references if r.pax_min == tier.pax_min]
        comparable = [r for r in refs if r.comparable]
        ref = min((r.price_usd for r in comparable), default=None)
        a = pricing.analyse(tier.pax_min, tier.pax_max, ref, tier.cost_usd, tier.sell_usd, s).as_dict()
        if ref is None and refs:
            a["status"], a["note"] = "reference_unconfirmed", "A reference exists but is not confirmed comparable yet."
            a["referenceUnconfirmedUsd"] = float(min(r.price_usd for r in refs))
        a["tierId"] = tier.id
        out.append(a)
    return out


def _check_costs(staff: Staff, write: bool = False) -> bool:
    return staff.can("financial.edit" if write else "financial.view")


def _admin_tour(db: Session, tour: CatalogTour, staff: Staff) -> dict:
    costs = _check_costs(staff)
    s = _settings(db)
    analysis = _analysis(tour, s) if costs else []
    return {
        "id": tour.id, "slug": tour.slug, "status": tour.status.value, "operatorConfirmed": tour.operator_confirmed,
        "operatorName": tour.operator_name, "operatorNote": tour.operator_note, "type": tour.tour_type,
        "durationDays": tour.duration_days, "activityLevel": tour.activity_level, "months": tour.months,
        "groupMin": tour.group_min, "groupMax": tour.group_max, "destinationSlugs": tour.destination_slugs,
        "heroImage": tour.hero_image, "gallery": tour.gallery, "featured": tour.featured,
        "title": tour.title, "tagline": tour.tagline, "summary": tour.summary, "region": tour.region,
        "overview": tour.overview, "highlights": tour.highlights, "included": tour.included, "excluded": tour.excluded,
        "transport": tour.transport, "itinerary": tour.itinerary, "accommodation": tour.accommodation,
        "tiers": [{"id": t.id, "paxMin": t.pax_min, "paxMax": t.pax_max, "monthFrom": t.month_from, "monthTo": t.month_to,
                   "sellUsd": float(t.sell_usd) if t.sell_usd is not None else None,
                   **({"costUsd": float(t.cost_usd) if t.cost_usd is not None else None, "costSource": t.cost_source,
                       "costVerifiedAt": t.cost_verified_at.isoformat() if t.cost_verified_at else None,
                       "draft": _draft(t, tour)} if costs else {})}
                  for t in tour.tiers],
        "references": [{"id": r.id, "competitor": r.competitor, "competitorTour": r.competitor_tour, "url": r.url,
                        "paxMin": r.pax_min, "paxMax": r.pax_max, "priceUsd": float(r.price_usd), "comparable": r.comparable,
                        "comparabilityNote": r.comparability_note, "checkedAt": r.checked_at.isoformat()}
                       for r in tour.references] if costs else [],
        "departures": [{"id": d.id, "startDate": d.start_date.isoformat(), "endDate": d.end_date.isoformat(), "state": d.state.value,
                        "capacity": d.capacity, "priceUsd": float(d.price_usd) if d.price_usd is not None else None, "note": d.note}
                       for d in tour.departures],
        "analysis": analysis,
        "publishProblems": _publish_problems(tour),
    }


def _draft(tier: PriceTier, tour: CatalogTour) -> dict | None:
    """The research draft for a tier, with its source. Internal: never part of a public response."""
    if tier.draft_usd is None:
        return None
    ref = next((r for r in tour.references if r.id == tier.draft_reference_id), None)
    ref_price = float(ref.price_usd) if ref else None
    return {
        "priceUsd": float(tier.draft_usd), "status": tier.draft_status, "setAt": tier.draft_set_at.isoformat() if tier.draft_set_at else None,
        "referenceUsd": ref_price, "referenceUrl": ref.url if ref else None, "referenceTour": ref.competitor_tour if ref else None,
        "referenceCheckedAt": ref.checked_at.isoformat() if ref else None,
        "percentVsReference": round((float(tier.draft_usd) - ref_price) / ref_price * 100, 2) if ref_price else None,
        "profitability": "unknown" if tier.cost_usd is None else "see pricing check",
    }


def _publish_problems(tour: CatalogTour) -> list[str]:
    out = []
    if not tour.operator_confirmed:
        out.append("The operator is not confirmed: confirm Steppeum (or the named operator) really runs this trip.")
    for f in REQUIRED_TEXT:
        if not (getattr(tour, f) or {}).get("en") or not (getattr(tour, f) or {}).get("mn"):
            out.append(f"{f} is missing in English or Mongolian.")
    if len(tour.itinerary or []) != tour.duration_days:
        out.append("The itinerary must have one entry per day.")
    if not tour.hero_image:
        out.append("No hero image.")
    if not tour.tiers:
        out.append("No price tier (a tier may be 'on request').")
    return out


def _tour(db: Session, tour_id: int) -> CatalogTour:
    tour = db.get(CatalogTour, tour_id)
    if tour is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Tour not found")
    return tour


@router.get("/tours")
def admin_tours(staff: Staff = Depends(require("products.view")), db: Session = Depends(get_db)) -> list[dict]:
    s = _settings(db)
    costs = _check_costs(staff)
    rows = []
    for t in db.scalars(select(CatalogTour).order_by(CatalogTour.status, CatalogTour.duration_days)):
        a = _analysis(t, s) if costs else []
        price = _price_from(t)
        rows.append({"id": t.id, "slug": t.slug, "title": t.title, "status": t.status.value, "operatorConfirmed": t.operator_confirmed,
                     "type": t.tour_type, "durationDays": t.duration_days, "priceFromUsd": float(price) if price is not None else None,
                     "pricing": sorted({x["status"] for x in a}), "publishProblems": len(_publish_problems(t)),
                     "departures": sum(1 for d in t.departures if d.state is DepartureState.open and d.start_date >= date.today())})
    return rows


@router.get("/tours/{tour_id}")
def admin_tour(tour_id: int, staff: Staff = Depends(require("products.view")), db: Session = Depends(get_db)) -> dict:
    return _admin_tour(db, _tour(db, tour_id), staff)


class Bi(ApiModel):
    en: str = ""
    mn: str = ""


class TourIn(ApiModel):
    slug: Slug | None = None
    tour_type: Literal["private", "group"] | None = None
    duration_days: int | None = Field(default=None, ge=1, le=60)
    activity_level: Literal["easy", "moderate", "active", "challenging"] | None = None
    months: list[Annotated[int, Field(ge=1, le=12)]] | None = None
    group_min: int | None = Field(default=None, ge=1, le=50)
    group_max: int | None = Field(default=None, ge=1, le=50)
    destination_slugs: list[Slug] | None = None
    hero_image: Annotated[str, StringConstraints(pattern=r"^[A-Za-z0-9]{1,80}$")] | None = None
    gallery: list[Annotated[str, StringConstraints(pattern=r"^[A-Za-z0-9]{1,80}$")]] | None = Field(default=None, max_length=20)
    featured: bool | None = None
    title: Bi | None = None
    tagline: Bi | None = None
    summary: Bi | None = None
    region: Bi | None = None
    overview: dict[Lang, list[str]] | None = None
    highlights: dict[Lang, list[str]] | None = None
    included: dict[Lang, list[str]] | None = None
    excluded: dict[Lang, list[str]] | None = None
    transport: dict[Lang, list[str]] | None = None
    itinerary: list[dict[str, Any]] | None = Field(default=None, max_length=60)


def _apply(tour: CatalogTour, data: dict) -> list[str]:
    changed = []
    for k, v in data.items():
        if getattr(tour, k) != v:
            setattr(tour, k, v)
            changed.append(k)
    return changed


@router.post("/tours", status_code=status.HTTP_201_CREATED)
def create_tour(payload: TourIn, request: Request, staff: Staff = Depends(require("products.edit")), db: Session = Depends(get_db)) -> dict:
    data = payload.model_dump(exclude_unset=True)
    if not data.get("slug") or not data.get("title") or not data.get("duration_days"):
        raise HTTPException(422, "slug, title and durationDays are required")
    if db.scalar(select(CatalogTour.id).where(CatalogTour.slug == data["slug"])):
        raise HTTPException(status.HTTP_409_CONFLICT, "A tour with this slug exists")
    tour = CatalogTour(**data, status=TourStatus.draft, operator_confirmed=False)
    db.add(tour)
    db.flush()
    audit(db, staff.user, "catalog.tour.create", f"{staff.user.name} added tour {tour.slug} (draft)", entity_type="tc_tour",
          entity_id=tour.id, request=request)
    db.commit()
    return _admin_tour(db, tour, staff)


@router.patch("/tours/{tour_id}")
def update_tour(tour_id: int, payload: TourIn, request: Request, staff: Staff = Depends(require("products.edit")),
                db: Session = Depends(get_db)) -> dict:
    tour = _tour(db, tour_id)
    data = payload.model_dump(exclude_unset=True)
    if "slug" in data and data["slug"] != tour.slug:
        raise HTTPException(422, "A tour's slug can't change (it is its public address)")
    changed = _apply(tour, data)
    if changed:
        audit(db, staff.user, "catalog.tour.update", f"{staff.user.name} edited {tour.slug}: {', '.join(changed)}",
              entity_type="tc_tour", entity_id=tour.id, request=request)
    db.commit()
    return _admin_tour(db, tour, staff)


class StatusIn(ApiModel):
    status: TourStatus


@router.post("/tours/{tour_id}/status")
def set_status(tour_id: int, payload: StatusIn, request: Request, staff: Staff = Depends(require("products.edit")),
               db: Session = Depends(get_db)) -> dict:
    tour = _tour(db, tour_id)
    if payload.status is TourStatus.published:
        problems = _publish_problems(tour)
        if problems:
            raise HTTPException(status.HTTP_409_CONFLICT, {"message": "This tour can't be published yet.", "problems": problems})
    previous, tour.status = tour.status, payload.status
    audit(db, staff.user, "catalog.tour.status", f"{tour.slug}: {previous.value} → {payload.status.value}", entity_type="tc_tour",
          entity_id=tour.id, request=request)
    db.commit()
    return _admin_tour(db, tour, staff)


class OperatorIn(ApiModel):
    confirmed: bool
    operator_name: Annotated[str, StringConstraints(strip_whitespace=True, min_length=2, max_length=120)] = "Steppeum"
    note: Note


@router.post("/tours/{tour_id}/operator")
def set_operator(tour_id: int, payload: OperatorIn, request: Request, staff: Staff = Depends(require("products.edit")),
                 db: Session = Depends(get_db)) -> dict:
    if not staff.is_owner:
        raise HTTPException(status.HTTP_403_FORBIDDEN, "Only the owner confirms who operates a tour.")
    tour = _tour(db, tour_id)
    tour.operator_confirmed, tour.operator_name, tour.operator_note = payload.confirmed, payload.operator_name, payload.note
    if not payload.confirmed and tour.status is TourStatus.published:
        tour.status = TourStatus.draft  # never public without a confirmed operator
    audit(db, staff.user, "catalog.tour.operator", f"{tour.slug}: operator {'confirmed' if payload.confirmed else 'unconfirmed'}",
          entity_type="tc_tour", entity_id=tour.id, request=request, meta={"operator": payload.operator_name, "note": payload.note})
    db.commit()
    return _admin_tour(db, tour, staff)


@router.delete("/tours/{tour_id}")
def delete_tour(tour_id: int, request: Request, staff: Staff = Depends(require("products.edit")), db: Session = Depends(get_db)) -> dict:
    tour = _tour(db, tour_id)
    if tour.status is TourStatus.published:
        raise HTTPException(status.HTTP_409_CONFLICT, "Unpublish (archive) a published tour before deleting it.")
    audit(db, staff.user, "catalog.tour.delete", f"{staff.user.name} deleted tour {tour.slug}", entity_type="tc_tour",
          entity_id=tour.id, request=request)
    db.delete(tour)
    db.commit()
    return {"ok": True}


class TierIn(ApiModel):
    pax_min: int = Field(ge=1, le=50)
    pax_max: int = Field(ge=1, le=50)
    month_from: int | None = Field(default=None, ge=1, le=12)
    month_to: int | None = Field(default=None, ge=1, le=12)
    sell_usd: Decimal | None = Field(default=None, gt=0, le=100_000)
    cost_usd: Decimal | None = Field(default=None, ge=0, le=100_000)
    cost_source: Annotated[str, StringConstraints(strip_whitespace=True, max_length=300)] | None = None
    cost_verified_at: date | None = None


@router.put("/tours/{tour_id}/tiers")
def put_tiers(tour_id: int, payload: list[TierIn], request: Request, staff: Staff = Depends(require("products.edit")),
              db: Session = Depends(get_db)) -> dict:
    tour = _tour(db, tour_id)
    can_cost = _check_costs(staff, write=True)
    old = {(t.pax_min, t.pax_max, t.month_from, t.month_to): t for t in tour.tiers}
    new = []
    for p in payload:
        if p.pax_max < p.pax_min:
            raise HTTPException(422, "pax_max must be at least pax_min")
        prev = old.get((p.pax_min, p.pax_max, p.month_from, p.month_to))
        tier = PriceTier(pax_min=p.pax_min, pax_max=p.pax_max, month_from=p.month_from, month_to=p.month_to, sell_usd=p.sell_usd)
        if prev is not None:  # research drafts belong to the tier, not to this form
            tier.draft_usd, tier.draft_reference_id = prev.draft_usd, prev.draft_reference_id
            tier.draft_status, tier.draft_set_at = prev.draft_status, prev.draft_set_at
        if can_cost:
            tier.cost_usd, tier.cost_source, tier.cost_verified_at = p.cost_usd, p.cost_source, p.cost_verified_at
            if p.cost_usd is not None and not p.cost_source:
                raise HTTPException(422, "Say where each cost comes from (supplier quote, invoice...).")
        elif prev is not None:  # staff without cost rights keep the existing costs
            tier.cost_usd, tier.cost_source, tier.cost_verified_at = prev.cost_usd, prev.cost_source, prev.cost_verified_at
        new.append(tier)
    tour.tiers = new
    audit(db, staff.user, "catalog.tour.prices", f"{staff.user.name} updated prices of {tour.slug}", entity_type="tc_tour",
          entity_id=tour.id, request=request,
          meta={"sell": [str(t.sell_usd) if t.sell_usd is not None else None for t in new], "costsChanged": can_cost})
    db.commit()
    return _admin_tour(db, tour, staff)


class ReferenceIn(ApiModel):
    comparable: bool
    comparability_note: Note


@router.patch("/references/{ref_id}")
def update_reference(ref_id: int, payload: ReferenceIn, request: Request, staff: Staff = Depends(require("financial.edit")),
                     db: Session = Depends(get_db)) -> dict:
    ref = db.get(ReferencePrice, ref_id)
    if ref is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Reference not found")
    ref.comparable, ref.comparability_note = payload.comparable, payload.comparability_note
    audit(db, staff.user, "catalog.reference", f"Reference {ref.id} marked {'comparable' if payload.comparable else 'not comparable'}",
          entity_type="tc_reference", entity_id=ref.id, request=request, meta={"note": payload.comparability_note})
    db.commit()
    return _admin_tour(db, ref.tour, staff)


@router.post("/tours/{tour_id}/tiers/{tier_id}/apply-recommended")
def apply_recommended(tour_id: int, tier_id: int, request: Request, staff: Staff = Depends(require("financial.edit")),
                      db: Session = Depends(get_db)) -> dict:
    tour = _tour(db, tour_id)
    row = next((a for a in _analysis(tour, _settings(db)) if a["tierId"] == tier_id), None)
    if row is None or row["recommended_usd"] is None:
        raise HTTPException(status.HTTP_409_CONFLICT, "There is no recommendation for this tier (cost, settings or comparable reference missing).")
    tier = next(t for t in tour.tiers if t.id == tier_id)
    previous, tier.sell_usd = tier.sell_usd, Decimal(row["recommended_usd"])
    audit(db, staff.user, "catalog.tour.apply_price", f"{tour.slug}: applied recommended ${row['recommended_usd']}",
          entity_type="tc_tour", entity_id=tour.id, request=request,
          meta={"tier": tier_id, "previous": str(previous) if previous is not None else None, "status": row["status"]})
    db.commit()
    return _admin_tour(db, tour, staff)


class DepartureIn(ApiModel):
    start_date: date
    end_date: date | None = None
    state: DepartureState = DepartureState.open
    capacity: int | None = Field(default=None, ge=1, le=100)
    price_usd: Decimal | None = Field(default=None, gt=0, le=100_000)
    note: Note | None = None


@router.post("/tours/{tour_id}/departures", status_code=status.HTTP_201_CREATED)
def add_departure(tour_id: int, payload: DepartureIn, request: Request, staff: Staff = Depends(require("products.edit")),
                  db: Session = Depends(get_db)) -> dict:
    from datetime import timedelta

    tour = _tour(db, tour_id)
    if payload.start_date < date.today():
        raise HTTPException(422, "A departure can't start in the past")
    end = payload.end_date or payload.start_date + timedelta(days=tour.duration_days - 1)
    if end < payload.start_date:
        raise HTTPException(422, "The end date must be after the start date")
    tour.departures.append(Departure(start_date=payload.start_date, end_date=end, state=payload.state, capacity=payload.capacity,
                                     price_usd=payload.price_usd, note=payload.note))
    audit(db, staff.user, "catalog.departure.add", f"{tour.slug}: departure {payload.start_date}", entity_type="tc_tour",
          entity_id=tour.id, request=request)
    db.commit()
    return _admin_tour(db, tour, staff)


class DepartureUpdate(ApiModel):
    state: DepartureState | None = None
    capacity: int | None = Field(default=None, ge=1, le=100)
    price_usd: Decimal | None = Field(default=None, gt=0, le=100_000)
    note: Note | None = None


@router.patch("/departures/{departure_id}")
def update_departure(departure_id: int, payload: DepartureUpdate, request: Request, staff: Staff = Depends(require("products.edit")),
                     db: Session = Depends(get_db)) -> dict:
    d = db.get(Departure, departure_id)
    if d is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Departure not found")
    changed = _apply(d, payload.model_dump(exclude_unset=True))
    audit(db, staff.user, "catalog.departure.update", f"Departure {d.id}: {', '.join(changed) or 'no change'}", entity_type="tc_departure",
          entity_id=d.id, request=request)
    db.commit()
    return _admin_tour(db, d.tour, staff)


@router.delete("/departures/{departure_id}")
def delete_departure(departure_id: int, request: Request, staff: Staff = Depends(require("products.edit")),
                     db: Session = Depends(get_db)) -> dict:
    d = db.get(Departure, departure_id)
    if d is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Departure not found")
    tour = d.tour
    audit(db, staff.user, "catalog.departure.delete", f"{tour.slug}: departure {d.start_date} removed", entity_type="tc_tour",
          entity_id=tour.id, request=request)
    db.delete(d)
    db.commit()
    db.refresh(tour)
    return _admin_tour(db, tour, staff)


class SettingsIn(ApiModel):
    payment_fee_percent: Decimal | None = Field(default=None, ge=0, le=30)
    tax_percent: Decimal | None = Field(default=None, ge=0, le=50)
    min_margin_percent: Decimal | None = Field(default=None, ge=0, le=80)


@router.get("/settings")
def get_catalog_settings(_: Staff = Depends(require("financial.view")), db: Session = Depends(get_db)) -> dict:
    s = _settings(db)
    return {"paymentFeePercent": s.payment_fee_percent, "taxPercent": s.tax_percent, "minMarginPercent": s.min_margin_percent,
            "complete": s.complete}


@router.put("/settings")
def put_catalog_settings(payload: SettingsIn, request: Request, staff: Staff = Depends(require("financial.edit")),
                         db: Session = Depends(get_db)) -> dict:
    for key, value in payload.model_dump().items():
        row = db.get(CatalogSetting, key) or CatalogSetting(key=key)
        row.value, row.updated_by = value, staff.user.name
        db.add(row)
    audit(db, staff.user, "catalog.settings", "Tour pricing settings changed", request=request,
          meta={k: str(v) if v is not None else None for k, v in payload.model_dump().items()})
    db.commit()
    return get_catalog_settings(staff, db)
