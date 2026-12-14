"""Publish the catalogue tours the owner approved, with their approved research prices.

    python -m app.tour_catalog.publish_approved --list-owners
    python -m app.tour_catalog.publish_approved --owner-id 2 --approved-on 2026-12-14            # dry run
    python -m app.tour_catalog.publish_approved --owner-id 2 --approved-on 2026-12-14 --apply

For each tour: every research draft becomes the selling price (the reference price, its URL and date stay on the
tier for auditing), the owner's approval is recorded as the operator confirmation, and the tour is published.
Tours whose Steppeum pricing basis differs from their reference (QUOTE_ONLY) are published with no price, so the
site shows "Request a quote" rather than a private-tour price on a group trip. Nothing here claims a profit: costs
stay empty and the pricing check keeps saying "cost unknown". Every change is written to the audit log as the owner.
"""

import argparse
import sys
from datetime import date

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.audit import audit
from app.models import AdminUser
from app.tour_catalog.models import CatalogTour, TourStatus

# Listed by Steppeum as group trips but matched to references priced as private tours: the basis can't be verified.
QUOTE_ONLY = {"golden-eagle-festival-4-day", "khentii-horse-trek-10-day", "onon-river-fishing-11-day"}
OPERATOR = "Steppeum Tour"


def _problems(tour: CatalogTour) -> list[str]:
    from app.routers.tour_catalog import _publish_problems

    return [p for p in _publish_problems(tour) if not p.startswith("The operator is not confirmed")]


def plan(db: Session) -> list[dict]:
    rows = []
    for tour in db.scalars(select(CatalogTour).order_by(CatalogTour.duration_days, CatalogTour.slug)):
        quote = tour.slug in QUOTE_ONLY
        prices = [(t.pax_min, t.pax_max, None if quote else t.draft_usd) for t in tour.tiers]
        rows.append({"tour": tour, "quote_only": quote, "prices": prices, "problems": _problems(tour),
                     "missing_drafts": [] if quote else [(a, b) for a, b, p in prices if p is None]})
    return rows


def apply(db: Session, owner: AdminUser, approved_on: date) -> list[dict]:
    rows = plan(db)
    blocked = [r for r in rows if r["problems"] or r["missing_drafts"]]
    if blocked:
        raise SystemExit("Not published, fix first: " + "; ".join(f"{r['tour'].slug}: {r['problems'] or r['missing_drafts']}" for r in blocked))
    for r in rows:
        tour: CatalogTour = r["tour"]
        for tier in tour.tiers:
            tier.sell_usd = None if r["quote_only"] else tier.draft_usd
            if tier.draft_usd is not None:
                tier.draft_status = "quote_only" if r["quote_only"] else f"approved_by_owner_{approved_on.isoformat()}"
        partners = f" Needs: {tour.operator_note}" if tour.operator_note and "Needs:" not in tour.operator_note else ""
        tour.operator_confirmed, tour.operator_name = True, OPERATOR
        tour.operator_note = (f"Publication approved by the owner on {approved_on.isoformat()}. Guides, vehicles, camps, partners and "
                              f"permits are confirmed per enquiry before any booking or payment.{partners}")[:2000]
        tour.status = TourStatus.published
        audit(db, owner, "catalog.tour.publish_approved",
              f"{tour.slug} published with owner-approved prices" + (" (request a quote: pricing basis unverified)" if r["quote_only"] else ""),
              entity_type="tc_tour", entity_id=tour.id,
              meta={"prices": [[a, b, str(p) if p is not None else None] for a, b, p in r["prices"]], "approvedOn": approved_on.isoformat()})
    db.commit()
    return rows


def main() -> None:
    from app import main as _app  # noqa: F401  (registers every table)
    from app.db import SessionLocal
    from app.hub_models import StaffProfile

    parser = argparse.ArgumentParser(prog="python -m app.tour_catalog.publish_approved")
    parser.add_argument("--list-owners", action="store_true")
    parser.add_argument("--owner-id", type=int)
    parser.add_argument("--approved-on", type=date.fromisoformat)
    parser.add_argument("--apply", action="store_true")
    args = parser.parse_args()
    with SessionLocal() as db:
        if args.list_owners:
            for p in db.scalars(select(StaffProfile).where(StaffProfile.role == "owner")):
                print(p.user_id, db.get(AdminUser, p.user_id).name)
            return
        if not (args.owner_id and args.approved_on):
            sys.exit("--owner-id and --approved-on are required")
        owner = db.get(AdminUser, args.owner_id)
        profile = db.get(StaffProfile, args.owner_id)
        if owner is None or profile is None or profile.role != "owner":
            sys.exit("That account is not the hub owner.")
        rows = plan(db)
        for r in rows:
            first = next((p for p in r["prices"]), None)
            print(f"{r['tour'].slug:38} {'QUOTE' if r['quote_only'] else 'PRICED':6} tiers={len(r['prices'])} first={first} "
                  f"problems={r['problems'] or '-'} missing={r['missing_drafts'] or '-'}")
        if not args.apply:
            print("Dry run: nothing changed. Add --apply to publish.")
            return
        apply(db, owner, args.approved_on)
        print(f"Published {len(rows)} tours as owner {owner.name}.")


if __name__ == "__main__":
    main()
