"""Campaign state machine and launch gates: what is required before a status change is allowed.

A status never changes on its own (not on deploy, not on a date). Only the Owner moves a campaign
forward, and only when `blockers()` is empty. Dates decide what is allowed INSIDE a status.
"""

from datetime import UTC, datetime
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.campaign.models import Campaign, CampaignCountry, CampaignStatus, EligibleBundle, Exam, ExamStatus, GateApproval
from app.config import get_settings

S = CampaignStatus

# Gate key -> what a human must have confirmed. Wording follows the owner's launch requirements.
ANNOUNCEMENT_GATES: dict[str, str] = {
    # Owner's decision (2026-12-14): the coming-soon wording is approved by the owner, not by a legal review.
    "announcement_wording": "Coming-soon page wording approved by the owner (not a legal review)",
}
ENROLLMENT_GATES: dict[str, str] = {
    "legal_review": "Legal review approved (competition structure, purchase/entry relationship)",
    "official_rules": "Official rules approved",
    "country_eligibility": "Country eligibility reviewed and configured",
    "supplier_quotes": "Prize supplier quotations reviewed",
    "budget_feasibility": "Prize budget feasibility confirmed",
    "prize_terms": "Prize inclusions and exclusions approved",
    "travel_fulfilment": "Travel arrangements and fulfilment responsibilities clarified",
    "privacy_consent": "Privacy and consent wording approved",
    "payment_qualification_tests": "Payment and qualification tests passed",
    "admin_permissions_tested": "Admin permissions tested",
    "winner_verification_process": "Winner verification process documented",
}
# Needed only before the learning period: entries can open while exams and video storage are finished
# (owner decision 2026-12-14). Nobody can take an unapproved exam or upload before storage exists.
LEARNING_GATES: dict[str, str] = {
    "video_storage_tested": "Video storage and security tested",
}
GATES: dict[str, str] = {**ANNOUNCEMENT_GATES, **ENROLLMENT_GATES, **LEARNING_GATES}
# Approvals of these are tied to the rules version they were given for.
VERSIONED_GATES = ("legal_review", "official_rules", "privacy_consent")

TRANSITIONS: dict[CampaignStatus, frozenset[CampaignStatus]] = {
    S.DRAFT: frozenset({S.ANNOUNCEMENT_ONLY, S.ENROLLMENT_OPEN, S.SUSPENDED}),
    S.ANNOUNCEMENT_ONLY: frozenset({S.DRAFT, S.ENROLLMENT_OPEN, S.SUSPENDED}),
    S.ENROLLMENT_OPEN: frozenset({S.ENROLLMENT_CLOSED, S.SUSPENDED}),
    S.ENROLLMENT_CLOSED: frozenset({S.LEARNING_IN_PROGRESS, S.SUSPENDED}),
    S.LEARNING_IN_PROGRESS: frozenset({S.JUDGING, S.SUSPENDED}),
    S.JUDGING: frozenset({S.WINNER_VERIFICATION, S.SUSPENDED}),
    S.WINNER_VERIFICATION: frozenset({S.COMPLETED, S.SUSPENDED}),
    S.COMPLETED: frozenset(),
    # Resuming means going back to DRAFT and through the gates again.
    S.SUSPENDED: frozenset({S.DRAFT}),
}

# Statuses in which participants may study, sit the exam and upload (each further limited by its deadline).
ACTIVE_STATUSES = (S.ENROLLMENT_OPEN, S.ENROLLMENT_CLOSED, S.LEARNING_IN_PROGRESS)

DATE_FIELDS = (
    "announcement_start", "enrollment_start", "enrollment_end", "learning_deadline", "video_deadline",
    "judging_start", "judging_end", "winner_announcement_at",
)
# (earlier, later): when both are set, earlier must not be after later.
DATE_ORDER = (
    ("announcement_start", "enrollment_start"),
    ("enrollment_start", "enrollment_end"),
    ("enrollment_end", "learning_deadline"),
    ("enrollment_end", "video_deadline"),
    ("learning_deadline", "judging_start"),
    ("video_deadline", "judging_start"),
    ("judging_start", "judging_end"),
    ("judging_end", "winner_announcement_at"),
)
# Owner's decision (2026-12-14): the exam pass mark can never go below 80%.
MIN_PASS_PERCENT = 80


def zone(name: str) -> ZoneInfo:
    try:
        return ZoneInfo(name)
    except (ZoneInfoNotFoundError, ValueError):
        raise ValueError(f"Unknown timezone {name!r}.") from None


def aware(value: datetime | None) -> datetime | None:
    """SQLite returns naive datetimes; everything is stored in UTC."""
    if value is None:
        return None
    return value if value.tzinfo else value.replace(tzinfo=UTC)


def date_problems(values: dict[str, datetime | None]) -> list[str]:
    problems = []
    for earlier, later in DATE_ORDER:
        a, b = aware(values.get(earlier)), aware(values.get(later))
        if a and b and a > b:
            problems.append(f"{earlier} must not be after {later}.")
    return problems


def live_approvals(db: Session, campaign: Campaign) -> dict[str, GateApproval]:
    rows = db.scalars(
        select(GateApproval).where(GateApproval.campaign_id == campaign.id, GateApproval.revoked_at.is_(None))
        .order_by(GateApproval.approved_at)
    )
    return {row.gate: row for row in rows}


def gate_state(db: Session, campaign: Campaign) -> list[dict]:
    """Every gate with whether it currently counts as approved (a stale rules version does not)."""
    approvals = live_approvals(db, campaign)
    out = []
    for key, label in GATES.items():
        a = approvals.get(key)
        stale = bool(a and key in VERSIONED_GATES and a.rules_version != campaign.rules_version)
        out.append({"gate": key, "label": label, "approval": a, "approved": bool(a) and not stale, "stale": stale})
    return out


def blockers(db: Session, campaign: Campaign, target: CampaignStatus, now: datetime) -> list[str]:
    """Why `campaign` may not move to `target` right now. Empty list = allowed."""
    if target not in TRANSITIONS[campaign.status]:
        return [f"A campaign can't go from {campaign.status.value} to {target.value}."]
    out: list[str] = []
    gates = {g["gate"]: g for g in gate_state(db, campaign)}

    if target is S.ANNOUNCEMENT_ONLY:
        for key in ANNOUNCEMENT_GATES:
            if not gates[key]["approved"]:
                out.append(f"Gate not approved: {GATES[key]}.")

    if target is S.ENROLLMENT_OPEN:
        if not get_settings().campaign_enrollment_activation:
            out.append("Enrollment activation is switched off for this deployment (CAMPAIGN_ENROLLMENT_ACTIVATION).")
        for key, label in ENROLLMENT_GATES.items():
            if gates[key]["stale"]:
                out.append(f"Gate approved for an older rules version: {label}.")
            elif not gates[key]["approved"]:
                out.append(f"Gate not approved: {label}.")
        if not campaign.rules_version or not campaign.rules_effective_at:
            out.append("Rules version and effective date are not set.")
        missing = [f for f in DATE_FIELDS if getattr(campaign, f) is None]
        if missing:
            out.append("Dates still to be decided: " + ", ".join(missing) + ".")
        out += date_problems({f: getattr(campaign, f) for f in DATE_FIELDS})
        if campaign.enrollment_end and aware(campaign.enrollment_end) <= now:
            out.append("The enrollment end date has already passed.")
        if campaign.budget_limit is None:
            out.append("No prize budget ceiling is set.")
        if not db.scalar(select(CampaignCountry.id).where(CampaignCountry.campaign_id == campaign.id,
                                                          CampaignCountry.eligible.is_(True)).limit(1)):
            out.append("No country is marked eligible.")
        bundles = list(db.scalars(select(EligibleBundle).where(EligibleBundle.campaign_id == campaign.id,
                                                               EligibleBundle.enabled.is_(True))))
        if not bundles:
            out.append("No eligible course or bundle is enabled.")
        from app.campaign.judging import prizes_ready
        from app.campaign.models import RulesVersion

        if campaign.rules_version and not db.scalar(select(RulesVersion.id).where(
                RulesVersion.campaign_id == campaign.id, RulesVersion.version == campaign.rules_version)):
            out.append(f"The official rules text for version {campaign.rules_version} has not been entered (English and Mongolian).")
        out += prizes_ready(db, campaign)

    if target is S.LEARNING_IN_PROGRESS:
        for key, label in LEARNING_GATES.items():
            if not gates[key]["approved"]:
                out.append(f"Gate not approved: {label}.")
        approved = set(db.scalars(select(Exam.course_slug).where(Exam.campaign_id == campaign.id,
                                                                 Exam.status == ExamStatus.APPROVED)))
        for b in db.scalars(select(EligibleBundle).where(EligibleBundle.campaign_id == campaign.id, EligibleBundle.enabled.is_(True))):
            for slug in b.exam_course_slugs or []:
                if slug not in approved:
                    out.append(f"{b.course_slug}: the final exam for {slug} is not approved.")
        from app.campaign import storage

        if not storage.configured():
            out.append("Video storage (Cloudflare R2) is not configured.")

    if target is S.JUDGING:
        from app.campaign.judging import PANEL_SIZE, live_judges
        from app.campaign.models import JudgeRole

        if len(live_judges(db, campaign, JudgeRole.PANEL)) < PANEL_SIZE:
            out.append(f"Fewer than {PANEL_SIZE} panel judges are appointed (each with a recorded conflict-of-interest declaration).")
        if not live_judges(db, campaign, JudgeRole.RESERVE):
            out.append("No reserve judge is appointed (needed for recusals and tie-breaks).")
        if campaign.video_deadline and aware(campaign.video_deadline) > now:
            out.append("The video deadline has not passed yet.")

    if target is S.WINNER_VERIFICATION:
        from app.campaign.judging import PRIZE_POSITIONS, RESERVES, results, unresolved_ties

        ranked, complete = results(db, campaign)
        if not complete:
            out.append("Judging is not complete: every qualified video needs a full panel of scores.")
        ties = unresolved_ties(ranked, len(PRIZE_POSITIONS) + RESERVES)
        if ties:
            out.append(f"Unresolved ties among the top places: {ties}.")

    if target is S.COMPLETED:
        from app.campaign.judging import PRIZE_POSITIONS
        from app.campaign.models import Winner, WinnerStatus

        held = {w.prize_position: w for w in db.scalars(select(Winner).where(Winner.campaign_id == campaign.id,
                                                                            Winner.prize_position.is_not(None)))}
        for pos in PRIZE_POSITIONS:
            if pos not in held or held[pos].status is not WinnerStatus.VERIFIED:
                out.append(f"Prize {pos} has no verified winner.")
        if not campaign.winner_announcement_at:
            out.append("The winner announcement date is not set.")
    return out
