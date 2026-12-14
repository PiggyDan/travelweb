"""Draft prices from desk research: 3% below the matched Discover Mongolia tier, per group size.

    python -m app.tour_catalog.drafts --checked 2026-12-14

Each catalogue tour was written against one comparable public tour (same destination, number of days and style;
see content.REF_MATCH_NOTES). This marks that reference comparable, records the note, and stores a draft per tier.
Drafts are internal: the selling price (sell_usd) is never touched, so customers keep seeing "On request" and nothing
is claimed about profit (no operating costs exist yet). Idempotent; references the research could not match are left
unmatched and get no draft.
"""

import argparse
from datetime import date
from decimal import ROUND_HALF_UP, Decimal

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.tour_catalog import content as C
from app.tour_catalog.models import CatalogTour

DRAFT_STATUS = "draft_not_approved"
DISCOUNT = Decimal("0.97")


def draft_price(reference: Decimal) -> Decimal:
    """Exactly 3% below, to the cent: 1990 → 1930.30."""
    return (Decimal(reference) * DISCOUNT).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def apply(db: Session, checked: date) -> list[dict]:
    rows = []
    for tour in db.scalars(select(CatalogTour).order_by(CatalogTour.duration_days, CatalogTour.slug)):
        match = C.REF_MATCH.get(tour.slug)
        matched = [r for r in tour.references if match and r.url == C.REF_BASE + match]
        for r in tour.references:
            if r in matched:
                r.comparable, r.comparability_note, r.checked_at = True, C.REF_MATCH_NOTES[tour.slug], checked
            elif r.comparable is False and not r.comparability_note:
                r.comparability_note = "Not used: a closer match exists for this tour."
        for tier in tour.tiers:
            ref = next((r for r in matched if r.pax_min == tier.pax_min and r.pax_max == tier.pax_max), None)
            if ref is None:
                tier.draft_usd = tier.draft_reference_id = tier.draft_status = tier.draft_set_at = None
                continue
            db.flush()
            tier.draft_usd, tier.draft_reference_id = draft_price(ref.price_usd), ref.id
            tier.draft_status, tier.draft_set_at = DRAFT_STATUS, checked
        rows.append({"slug": tour.slug, "matched": bool(matched),
                     "tiers": [(t.pax_min, t.pax_max, t.draft_usd) for t in tour.tiers]})
    db.commit()
    return rows


def main() -> None:
    from app.db import Base, SessionLocal, engine
    from app import main as _app  # noqa: F401  (registers every table)

    parser = argparse.ArgumentParser(prog="python -m app.tour_catalog.drafts")
    parser.add_argument("--checked", required=True, type=date.fromisoformat, help="Date the reference pages were read")
    args = parser.parse_args()
    Base.metadata.create_all(engine)
    with SessionLocal() as db:
        for row in apply(db, args.checked):
            print(row["slug"], "matched" if row["matched"] else "UNMATCHED", [(a, b, str(p)) for a, b, p in row["tiers"]])


if __name__ == "__main__":
    main()
