"""Owner-authorised activation of a campaign's coming-soon announcement (ANNOUNCEMENT_ONLY), from the CLI.

Does exactly what the owner's admin buttons do, with the same rules and audit entries:
create the campaign in DRAFT if missing, record the owner's approval of the coming-soon wording
(an owner approval, NOT a legal review), then move DRAFT -> ANNOUNCEMENT_ONLY if `blockers()` allows it.
It never opens enrollment and refuses to run while CAMPAIGN_ENROLLMENT_ACTIVATION is on.

    python -m app.campaign.activate_announcement --owner-id <admin_users.id> --notes "..."   # dry run
    python -m app.campaign.activate_announcement --owner-id <id> --notes "..." --apply
"""

import argparse
import sys

from sqlalchemy import select

from app.audit import audit
from app.campaign.models import Campaign, CampaignStatus, GateApproval
from app.campaign.rules import blockers, live_approvals
from app.campaign.service import now
from app.config import get_settings
from app.db import SessionLocal
from app.models import AdminUser
from app.rbac import load_staff

GATE = "announcement_wording"


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--slug", default="learn-and-win-2027")
    ap.add_argument("--name", default="STEPPEUM LEARN & WIN 2027")
    ap.add_argument("--owner-id", type=int, help="admin_users.id of the Owner giving the approval")
    ap.add_argument("--list-owners", action="store_true")
    ap.add_argument("--notes", default="")
    ap.add_argument("--apply", action="store_true", help="write; without it nothing is saved")
    args = ap.parse_args()

    if get_settings().campaign_enrollment_activation:
        print("Refusing: CAMPAIGN_ENROLLMENT_ACTIVATION is on.")
        return 2
    with SessionLocal() as db:
        if args.list_owners:
            for u in db.scalars(select(AdminUser)):
                if load_staff(db, u).is_owner:
                    print(f"owner id={u.id} name={u.name}")
            return 0
        user = db.get(AdminUser, args.owner_id) if args.owner_id else None
        if user is None or not load_staff(db, user).is_owner:
            print("Refusing: --owner-id must be an Owner account.")
            return 2
        if len(args.notes.strip()) < 3:
            print("Refusing: --notes must say what the owner approved.")
            return 2

        campaign = db.scalar(select(Campaign).where(Campaign.slug == args.slug))
        if campaign is None:
            campaign = Campaign(slug=args.slug, name=args.name, status=CampaignStatus.DRAFT)
            db.add(campaign)
            db.flush()
            audit(db, user, "campaign.create", f"Created campaign {campaign.slug} (DRAFT)", entity_type="campaign",
                  entity_id=campaign.id, meta={"via": "cli"})
            print(f"create {campaign.slug} (DRAFT)")
        if campaign.status is CampaignStatus.ANNOUNCEMENT_ONLY:
            print("already ANNOUNCEMENT_ONLY; nothing to do")
            return 0
        if GATE not in live_approvals(db, campaign):
            db.add(GateApproval(campaign_id=campaign.id, gate=GATE, approved_by_id=user.id, approved_by_name=user.name,
                                notes=args.notes.strip(), rules_version=campaign.rules_version))
            audit(db, user, "campaign.gate.approve", f"{campaign.slug}: approved gate {GATE}", entity_type="campaign",
                  entity_id=campaign.id, meta={"gate": GATE, "notes": args.notes.strip(), "via": "cli"})
            db.flush()
            print(f"approve gate {GATE} as {user.name}")
        problems = blockers(db, campaign, CampaignStatus.ANNOUNCEMENT_ONLY, now())
        if problems:
            db.rollback()
            print("Blocked:", *problems, sep="\n  ")
            return 1
        previous = campaign.status
        campaign.status = CampaignStatus.ANNOUNCEMENT_ONLY
        audit(db, user, "campaign.status", f"{campaign.slug}: {previous.value} → ANNOUNCEMENT_ONLY", entity_type="campaign",
              entity_id=campaign.id, meta={"previous": previous.value, "new": "ANNOUNCEMENT_ONLY",
                                           "reason": "Owner-approved coming-soon announcement", "via": "cli"})
        print(f"status {previous.value} -> ANNOUNCEMENT_ONLY")
        if args.apply:
            db.commit()
            print("saved")
        else:
            db.rollback()
            print("dry run: nothing saved (add --apply)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
