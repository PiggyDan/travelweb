"""Campaign tables. All NEW and prefixed `campaign_`; `create_all` adds them without touching existing data.

Nothing here has a foreign key that cascades INTO an existing table: deleting a campaign row can never
remove a student, order or enrollment.
"""

import enum
from datetime import date, datetime
from decimal import Decimal

from sqlalchemy import (
    JSON,
    Boolean,
    Date,
    DateTime,
    Enum,
    ForeignKey,
    Index,
    Integer,
    Numeric,
    String,
    Text,
    UniqueConstraint,
)
from sqlalchemy.orm import Mapped, mapped_column

from app.db import Base
from app.models import utcnow


def _enum(cls: type[enum.Enum], length: int = 32) -> Enum:
    return Enum(cls, native_enum=False, length=length, validate_strings=True)


class CampaignStatus(str, enum.Enum):
    DRAFT = "DRAFT"
    ANNOUNCEMENT_ONLY = "ANNOUNCEMENT_ONLY"
    ENROLLMENT_OPEN = "ENROLLMENT_OPEN"
    ENROLLMENT_CLOSED = "ENROLLMENT_CLOSED"
    LEARNING_IN_PROGRESS = "LEARNING_IN_PROGRESS"
    JUDGING = "JUDGING"
    WINNER_VERIFICATION = "WINNER_VERIFICATION"
    COMPLETED = "COMPLETED"
    SUSPENDED = "SUSPENDED"


class Campaign(Base):
    """The single configuration record for a campaign. Every date is nullable: None means "TBD"."""

    __tablename__ = "campaign_campaigns"

    id: Mapped[int] = mapped_column(primary_key=True)
    slug: Mapped[str] = mapped_column(String(60), unique=True, index=True)
    name: Mapped[str] = mapped_column(String(120))
    status: Mapped[CampaignStatus] = mapped_column(_enum(CampaignStatus), default=CampaignStatus.DRAFT)
    timezone: Mapped[str] = mapped_column(String(48), default="Asia/Ulaanbaatar")

    # All stored in UTC. None = to be decided (the owner approves real dates later).
    announcement_start: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    enrollment_start: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    enrollment_end: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    learning_deadline: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    video_deadline: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    judging_start: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    judging_end: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    winner_announcement_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))

    # A PROPOSED planning ceiling, not an advertised or confirmed prize budget.
    budget_limit: Mapped[Decimal | None] = mapped_column(Numeric(12, 2))
    budget_currency: Mapped[str] = mapped_column(String(3), default="USD")

    min_age: Mapped[int] = mapped_column(Integer, default=18)
    exam_pass_percent: Mapped[int] = mapped_column(Integer, default=80)
    video_min_seconds: Mapped[int] = mapped_column(Integer, default=60)
    video_max_seconds: Mapped[int] = mapped_column(Integer, default=90)
    video_max_bytes: Mapped[int] = mapped_column(Integer, default=300 * 1024 * 1024)
    video_replace_allowed: Mapped[bool] = mapped_column(Boolean, default=True)

    rules_version: Mapped[str | None] = mapped_column(String(32))
    rules_effective_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))

    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)


class GateApproval(Base):
    """A human approval of one launch gate. Insert-only: revoking sets `revoked_at`, it never deletes."""

    __tablename__ = "campaign_gate_approvals"
    __table_args__ = (Index("ix_campaign_gate_live", "campaign_id", "gate", "revoked_at"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    campaign_id: Mapped[int] = mapped_column(ForeignKey("campaign_campaigns.id", ondelete="CASCADE"), index=True)
    gate: Mapped[str] = mapped_column(String(48))
    approved_by_id: Mapped[int | None] = mapped_column(ForeignKey("admin_users.id", ondelete="SET NULL"))
    approved_by_name: Mapped[str] = mapped_column(String(120))
    approved_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    notes: Mapped[str] = mapped_column(Text)
    evidence_ref: Mapped[str | None] = mapped_column(String(300))
    rules_version: Mapped[str | None] = mapped_column(String(32))
    revoked_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    revoked_by_name: Mapped[str | None] = mapped_column(String(120))
    revoke_reason: Mapped[str | None] = mapped_column(Text)


class EligibleBundle(Base):
    """A course or bundle an administrator has made eligible. Nothing is eligible by default."""

    __tablename__ = "campaign_eligible_bundles"
    __table_args__ = (UniqueConstraint("campaign_id", "course_slug"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    campaign_id: Mapped[int] = mapped_column(ForeignKey("campaign_campaigns.id", ondelete="CASCADE"), index=True)
    course_slug: Mapped[str] = mapped_column(String(80))
    # Which of the bundle's courses need a passed final exam (e.g. only the language level of a starter pack).
    exam_course_slugs: Mapped[list] = mapped_column(JSON, default=list)
    enabled: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)


class CampaignCountry(Base):
    """Country eligibility. A country NOT listed here (or listed as not eligible) cannot enter."""

    __tablename__ = "campaign_countries"
    __table_args__ = (UniqueConstraint("campaign_id", "country_code"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    campaign_id: Mapped[int] = mapped_column(ForeignKey("campaign_campaigns.id", ondelete="CASCADE"), index=True)
    country_code: Mapped[str] = mapped_column(String(2))
    eligible: Mapped[bool] = mapped_column(Boolean, default=False)
    note: Mapped[str | None] = mapped_column(Text)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)


class EntryStatus(str, enum.Enum):
    ENROLLED = "ENROLLED"
    QUALIFIED = "QUALIFIED"
    UNDER_REVIEW = "UNDER_REVIEW"
    DISQUALIFIED = "DISQUALIFIED"
    WITHDRAWN = "WITHDRAWN"


class Entry(Base):
    __tablename__ = "campaign_entries"
    # One entry per person per campaign.
    __table_args__ = (UniqueConstraint("campaign_id", "student_id"), Index("ix_campaign_entries_status", "campaign_id", "status"))

    id: Mapped[int] = mapped_column(primary_key=True)
    campaign_id: Mapped[int] = mapped_column(ForeignKey("campaign_campaigns.id", ondelete="CASCADE"), index=True)
    # RESTRICT: a student with a campaign entry can't be silently cascaded away.
    student_id: Mapped[int] = mapped_column(ForeignKey("learn_students.id", ondelete="RESTRICT"), index=True)
    country_code: Mapped[str] = mapped_column(String(2))
    date_of_birth: Mapped[date] = mapped_column(Date)
    status: Mapped[EntryStatus] = mapped_column(_enum(EntryStatus), default=EntryStatus.ENROLLED)
    # The requirements in force when the participant entered (rules version, pass mark, bundles...).
    requirements_snapshot: Mapped[dict] = mapped_column(JSON, default=dict)
    # Written only by server-side evaluation (app/campaign/service.py: evaluate_entry).
    qualifying_order_id: Mapped[int | None] = mapped_column(ForeignKey("learn_orders.id", ondelete="SET NULL"), index=True)
    payment_verified_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    exam_verified_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    video_verified_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    qualified_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    payment_disputed: Mapped[bool] = mapped_column(Boolean, default=False)
    flagged: Mapped[bool] = mapped_column(Boolean, default=False)
    flag_reason: Mapped[str | None] = mapped_column(Text)
    disqualified_reason: Mapped[str | None] = mapped_column(Text)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)


class Consent(Base):
    """One explicit consent. Insert-only; revoking sets `revoked_at`."""

    __tablename__ = "campaign_consents"

    id: Mapped[int] = mapped_column(primary_key=True)
    entry_id: Mapped[int] = mapped_column(ForeignKey("campaign_entries.id", ondelete="CASCADE"), index=True)
    consent_type: Mapped[str] = mapped_column(String(24))  # participation | rules | privacy | video_review | publicity
    policy_version: Mapped[str] = mapped_column(String(32))
    accepted_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    revoked_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    ip: Mapped[str | None] = mapped_column(String(64))


class PaymentVerification(Base):
    """Staff reconciliation of a BANK TRANSFER against the bank statement.

    `received_at` is when the bank received the money (from the statement) and decides eligibility;
    `verified_at` is merely when staff checked it. One per order, and a bank transaction reference can
    be used only once (duplicate protection). Voiding keeps the row.
    """

    __tablename__ = "campaign_payment_verifications"
    # One LIVE verification per order is enforced in app/campaign/service.py (a voided one stays for history).
    __table_args__ = (UniqueConstraint("campaign_id", "bank_transaction_key"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    campaign_id: Mapped[int] = mapped_column(ForeignKey("campaign_campaigns.id", ondelete="CASCADE"), index=True)
    order_id: Mapped[int] = mapped_column(ForeignKey("learn_orders.id", ondelete="RESTRICT"), index=True)
    received_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    bank_transaction_ref: Mapped[str] = mapped_column(String(120))
    bank_transaction_key: Mapped[str] = mapped_column(String(120))  # upper-cased, spaces removed
    amount: Mapped[Decimal] = mapped_column(Numeric(12, 2))
    currency: Mapped[str] = mapped_column(String(3))
    notes: Mapped[str] = mapped_column(Text)
    verified_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    verified_by_id: Mapped[int | None] = mapped_column(ForeignKey("admin_users.id", ondelete="SET NULL"))
    verified_by_name: Mapped[str] = mapped_column(String(120))
    voided_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    voided_by_name: Mapped[str | None] = mapped_column(String(120))
    void_reason: Mapped[str | None] = mapped_column(Text)


class ExamStatus(str, enum.Enum):
    DRAFT = "DRAFT"  # questions can be edited
    IN_REVIEW = "IN_REVIEW"  # locked, waiting for a qualified reviewer
    APPROVED = "APPROVED"  # locked; may be used by an eligible bundle
    RETIRED = "RETIRED"


class Exam(Base):
    """A final exam for one course (one language level). Questions are written and reviewed by people."""

    __tablename__ = "campaign_exams"
    __table_args__ = (UniqueConstraint("campaign_id", "course_slug"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    campaign_id: Mapped[int] = mapped_column(ForeignKey("campaign_campaigns.id", ondelete="CASCADE"), index=True)
    course_slug: Mapped[str] = mapped_column(String(80))
    title: Mapped[str] = mapped_column(String(200))
    status: Mapped[ExamStatus] = mapped_column(_enum(ExamStatus), default=ExamStatus.DRAFT)
    question_count: Mapped[int] = mapped_column(Integer, default=30)
    time_limit_minutes: Mapped[int] = mapped_column(Integer, default=45)
    pass_percent: Mapped[int] = mapped_column(Integer, default=80)
    max_attempts: Mapped[int] = mapped_column(Integer, default=2)
    # Bumped whenever the exam is reopened for editing, so attempts record which version they used.
    version: Mapped[int] = mapped_column(Integer, default=1)
    reviewer_name: Mapped[str | None] = mapped_column(String(120))
    review_notes: Mapped[str | None] = mapped_column(Text)
    approved_by_name: Mapped[str | None] = mapped_column(String(120))
    approved_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)


class ExamQuestion(Base):
    """A multiple-choice question. `correct_index` is NEVER sent to a student."""

    __tablename__ = "campaign_exam_questions"

    id: Mapped[int] = mapped_column(primary_key=True)
    exam_id: Mapped[int] = mapped_column(ForeignKey("campaign_exams.id", ondelete="CASCADE"), index=True)
    prompt: Mapped[str] = mapped_column(Text)
    options: Mapped[list] = mapped_column(JSON)
    correct_index: Mapped[int] = mapped_column(Integer)
    points: Mapped[int] = mapped_column(Integer, default=1)
    active: Mapped[bool] = mapped_column(Boolean, default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)


class ExamAttempt(Base):
    """One sitting. Questions and option order are drawn on the server; grading happens on the server."""

    __tablename__ = "campaign_exam_attempts"
    __table_args__ = (UniqueConstraint("exam_id", "entry_id", "attempt_no"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    exam_id: Mapped[int] = mapped_column(ForeignKey("campaign_exams.id", ondelete="RESTRICT"), index=True)
    entry_id: Mapped[int] = mapped_column(ForeignKey("campaign_entries.id", ondelete="CASCADE"), index=True)
    attempt_no: Mapped[int] = mapped_column(Integer)
    exam_version: Mapped[int] = mapped_column(Integer)
    # [{"q": question_id, "order": [original option indexes in display order]}]
    layout: Mapped[list] = mapped_column(JSON)
    answers: Mapped[dict | None] = mapped_column(JSON)
    score: Mapped[int | None] = mapped_column(Integer)
    max_score: Mapped[int | None] = mapped_column(Integer)
    pass_percent: Mapped[int] = mapped_column(Integer)
    passed: Mapped[bool | None] = mapped_column(Boolean)
    status: Mapped[str] = mapped_column(String(16), default="open")  # open | submitted | expired
    started_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    expires_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    submitted_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))


class SubmissionStatus(str, enum.Enum):
    PENDING_UPLOAD = "PENDING_UPLOAD"
    VALID = "VALID"  # file checked by the server (type, size, duration); content not yet reviewed
    REJECTED = "REJECTED"
    REPLACED = "REPLACED"
    REMOVED = "REMOVED"


class Submission(Base):
    """A video in private object storage. Only the key is stored here, never the bytes, never a public URL."""

    __tablename__ = "campaign_submissions"
    __table_args__ = (Index("ix_campaign_submissions_entry_status", "entry_id", "status"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    entry_id: Mapped[int] = mapped_column(ForeignKey("campaign_entries.id", ondelete="CASCADE"), index=True)
    storage_key: Mapped[str] = mapped_column(String(200), unique=True)
    original_filename: Mapped[str] = mapped_column(String(120))
    mime_type: Mapped[str] = mapped_column(String(40))
    declared_size: Mapped[int] = mapped_column(Integer)
    file_size: Mapped[int | None] = mapped_column(Integer)
    duration_seconds: Mapped[Decimal | None] = mapped_column(Numeric(8, 2))
    status: Mapped[SubmissionStatus] = mapped_column(_enum(SubmissionStatus), default=SubmissionStatus.PENDING_UPLOAD)
    rejection_reason: Mapped[str | None] = mapped_column(Text)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, index=True)
    uploaded_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    verified_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))


# --- Prizes, official rules, judging and winners -------------------------------------------------------


class Prize(Base):
    """One of the campaign's prizes, written and approved by people. Shown publicly only once the campaign
    has launched (ENROLLMENT_OPEN or later), which itself needs the prize, budget and travel gates."""

    __tablename__ = "campaign_prizes"
    __table_args__ = (UniqueConstraint("campaign_id", "position"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    campaign_id: Mapped[int] = mapped_column(ForeignKey("campaign_campaigns.id", ondelete="CASCADE"), index=True)
    position: Mapped[int] = mapped_column(Integer)  # 1, 2, 3
    title_en: Mapped[str] = mapped_column(String(200))
    title_mn: Mapped[str] = mapped_column(String(200))
    description_en: Mapped[str] = mapped_column(Text)
    description_mn: Mapped[str] = mapped_column(Text)
    inclusions_en: Mapped[str | None] = mapped_column(Text)
    inclusions_mn: Mapped[str | None] = mapped_column(Text)
    exclusions_en: Mapped[str | None] = mapped_column(Text)
    exclusions_mn: Mapped[str | None] = mapped_column(Text)
    # Internal only (never public): planning value and whether the money is actually committed.
    estimated_value: Mapped[Decimal | None] = mapped_column(Numeric(12, 2))
    currency: Mapped[str] = mapped_column(String(3), default="USD")
    funding_confirmed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    funding_confirmed_by: Mapped[str | None] = mapped_column(String(120))
    internal_notes: Mapped[str | None] = mapped_column(Text)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)


class RulesVersion(Base):
    """The full official rules text for one version. Insert-only: a change is a new version."""

    __tablename__ = "campaign_rules"
    __table_args__ = (UniqueConstraint("campaign_id", "version"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    campaign_id: Mapped[int] = mapped_column(ForeignKey("campaign_campaigns.id", ondelete="CASCADE"), index=True)
    version: Mapped[str] = mapped_column(String(32))
    body_en: Mapped[str] = mapped_column(Text)
    body_mn: Mapped[str] = mapped_column(Text)
    created_by_name: Mapped[str] = mapped_column(String(120))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)


class JudgeRole(str, enum.Enum):
    PANEL = "PANEL"
    RESERVE = "RESERVE"


class Judge(Base):
    """A real person appointed by the owner. The conflict-of-interest declaration is recorded, never assumed."""

    __tablename__ = "campaign_judges"
    __table_args__ = (Index("ix_campaign_judges_live", "campaign_id", "removed_at"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    campaign_id: Mapped[int] = mapped_column(ForeignKey("campaign_campaigns.id", ondelete="CASCADE"), index=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("admin_users.id", ondelete="RESTRICT"), index=True)
    role: Mapped[JudgeRole] = mapped_column(_enum(JudgeRole), default=JudgeRole.PANEL)
    coi_declared_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    coi_notes: Mapped[str] = mapped_column(Text)
    appointed_by_name: Mapped[str] = mapped_column(String(120))
    appointed_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    removed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    removed_reason: Mapped[str | None] = mapped_column(Text)


class AssignmentStatus(str, enum.Enum):
    ASSIGNED = "ASSIGNED"
    SCORED = "SCORED"
    RECUSED = "RECUSED"


class Assignment(Base):
    """One judge scoring one video. Judges see only their own assignments, never the participant's identity."""

    __tablename__ = "campaign_judge_assignments"
    __table_args__ = (UniqueConstraint("judge_id", "submission_id"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    campaign_id: Mapped[int] = mapped_column(ForeignKey("campaign_campaigns.id", ondelete="CASCADE"), index=True)
    judge_id: Mapped[int] = mapped_column(ForeignKey("campaign_judges.id", ondelete="CASCADE"), index=True)
    entry_id: Mapped[int] = mapped_column(ForeignKey("campaign_entries.id", ondelete="CASCADE"), index=True)
    submission_id: Mapped[int] = mapped_column(ForeignKey("campaign_submissions.id", ondelete="CASCADE"), index=True)
    status: Mapped[AssignmentStatus] = mapped_column(_enum(AssignmentStatus), default=AssignmentStatus.ASSIGNED)
    recusal_reason: Mapped[str | None] = mapped_column(Text)
    tie_break: Mapped[bool] = mapped_column(Boolean, default=False)  # a reserve judge's fresh tie-break score
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)


class Score(Base):
    """A judge's final score for one assignment (0-100 per criterion). Write-once."""

    __tablename__ = "campaign_scores"

    id: Mapped[int] = mapped_column(primary_key=True)
    assignment_id: Mapped[int] = mapped_column(ForeignKey("campaign_judge_assignments.id", ondelete="CASCADE"), unique=True)
    language_accuracy: Mapped[int] = mapped_column(Integer)
    pronunciation: Mapped[int] = mapped_column(Integer)
    creativity: Mapped[int] = mapped_column(Integer)
    cultural_curiosity: Mapped[int] = mapped_column(Integer)
    weighted: Mapped[Decimal] = mapped_column(Numeric(6, 2))  # computed by the server
    comment: Mapped[str | None] = mapped_column(Text)
    submitted_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)


class WinnerStatus(str, enum.Enum):
    PROVISIONAL = "PROVISIONAL"  # ranked, not yet contacted
    CONTACTED = "CONTACTED"
    ACCEPTED = "ACCEPTED"  # accepted the prize; eligibility checks pending
    VERIFIED = "VERIFIED"  # identity, age, country and entry checked by staff
    DECLINED = "DECLINED"
    FORFEITED = "FORFEITED"  # no reply in time, or failed verification
    RESERVE = "RESERVE"  # ranked alternate, used only if a winner drops out


class FulfilmentStatus(str, enum.Enum):
    NOT_STARTED = "NOT_STARTED"
    ARRANGING = "ARRANGING"
    BOOKED = "BOOKED"
    FULFILLED = "FULFILLED"
    CANCELLED = "CANCELLED"


class Winner(Base):
    __tablename__ = "campaign_winners"
    __table_args__ = (UniqueConstraint("campaign_id", "entry_id"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    campaign_id: Mapped[int] = mapped_column(ForeignKey("campaign_campaigns.id", ondelete="CASCADE"), index=True)
    entry_id: Mapped[int] = mapped_column(ForeignKey("campaign_entries.id", ondelete="RESTRICT"), index=True)
    rank: Mapped[int] = mapped_column(Integer)  # final ranking position
    prize_position: Mapped[int | None] = mapped_column(Integer)  # 1-3 while holding a prize, else None
    final_score: Mapped[Decimal] = mapped_column(Numeric(6, 2))
    status: Mapped[WinnerStatus] = mapped_column(_enum(WinnerStatus), default=WinnerStatus.PROVISIONAL)
    contacted_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    response_due_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    verified_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    verified_by_name: Mapped[str | None] = mapped_column(String(120))
    verification_notes: Mapped[str | None] = mapped_column(Text)
    fulfilment_status: Mapped[FulfilmentStatus] = mapped_column(_enum(FulfilmentStatus), default=FulfilmentStatus.NOT_STARTED)
    fulfilment_notes: Mapped[str | None] = mapped_column(Text)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)


class Subscriber(Base):
    """Someone who asked to hear about a campaign (double opt-in). Only confirmed, not-unsubscribed rows
    ever receive announcements; the token is used for both the confirmation and the unsubscribe link."""

    __tablename__ = "campaign_subscribers"
    __table_args__ = (UniqueConstraint("campaign_id", "email"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    campaign_id: Mapped[int] = mapped_column(ForeignKey("campaign_campaigns.id"), index=True)
    email: Mapped[str] = mapped_column(String(254))
    locale: Mapped[str] = mapped_column(String(5), default="en")
    token: Mapped[str] = mapped_column(String(64), unique=True, index=True)
    consent_text: Mapped[str] = mapped_column(String(500))
    created_ip: Mapped[str | None] = mapped_column(String(64))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    confirmed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    unsubscribed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    last_sent_kind: Mapped[str | None] = mapped_column(String(40))  # e.g. "launch": never sent twice


class AnnouncementSend(Base):
    """One owner-triggered announcement email run (counts only; recipients are the subscribers)."""

    __tablename__ = "campaign_announcement_sends"
    __table_args__ = (UniqueConstraint("campaign_id", "kind"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    campaign_id: Mapped[int] = mapped_column(ForeignKey("campaign_campaigns.id"), index=True)
    kind: Mapped[str] = mapped_column(String(40))
    sent_by_name: Mapped[str] = mapped_column(String(120))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    recipients: Mapped[int] = mapped_column(Integer, default=0)
    delivered_to_api: Mapped[int] = mapped_column(Integer, default=0)
