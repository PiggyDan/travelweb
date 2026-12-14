"""Learn & Win campaign API.

- `/api/learn/campaign/...` — public campaign info and the participant's own entry, exam and video.
  Everything 404s while a campaign is in DRAFT.
- `/api/hub/campaign/...` — staff administration (Business Hub RBAC). Status changes, launch-gate
  approvals, exam approvals, budget changes and disqualifications are OWNER-ONLY. Every write is
  recorded in the append-only audit log.
"""

import logging
import re
import secrets
from datetime import UTC, date, datetime, timedelta
from decimal import Decimal
from typing import Annotated, Any, Literal

from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, Query, Request, status
from pydantic import EmailStr, Field, StringConstraints, field_validator
from sqlalchemy import func, or_, select
from sqlalchemy.orm import Session

from app.audit import audit, client_ip
from app.campaign import notify, storage
from app.campaign.models import (
    Campaign,
    CampaignCountry,
    CampaignStatus,
    EligibleBundle,
    Entry,
    EntryStatus,
    Exam,
    ExamAttempt,
    ExamQuestion,
    ExamStatus,
    GateApproval,
    PaymentVerification,
    Submission,
    SubmissionStatus,
)
from app.campaign.rules import (
    ACTIVE_STATUSES,
    DATE_FIELDS,
    GATES,
    MIN_PASS_PERCENT,
    TRANSITIONS,
    aware,
    blockers,
    date_problems,
    gate_state,
    zone,
)
from app.campaign.service import (
    CONSENT_TYPES,
    check_bundle,
    create_entry,
    evaluate_entry,
    exam_ready_problems,
    now,
    record_bank_verification,
    start_attempt,
    submit_attempt,
    attempt_questions,
    window_open,
)
from app.config import get_settings
from app.db import get_db
from app.hub_models import AuditLog
from app.learn_catalog import COURSES, granted_courses
from app.learn_common import current_student
from app.learn_models import Order, Student
from app.rbac import Staff, require
from app.schemas import ApiModel, UtcDatetime

log = logging.getLogger("steppeum.campaign")

student_router = APIRouter(prefix="/api/learn/campaign", tags=["campaign"])
hub_router = APIRouter(prefix="/api/hub/campaign", tags=["hub-campaign"])

Short = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=120)]
Reason = Annotated[str, StringConstraints(strip_whitespace=True, min_length=3, max_length=2000)]
Slug = Annotated[str, StringConstraints(strip_whitespace=True, pattern=r"^[a-z0-9][a-z0-9-]{1,58}$")]
Country = Annotated[str, StringConstraints(strip_whitespace=True, to_upper=True, pattern=r"^[A-Za-z]{2}$")]


class ReasonIn(ApiModel):
    reason: Reason


def owner_only(staff: Staff) -> None:
    if not staff.is_owner:
        raise HTTPException(status.HTTP_403_FORBIDDEN, "Only the owner can do this.")


def iso(value: datetime | None) -> str | None:
    return aware(value).isoformat() if value else None


# --- Wire formats ----------------------------------------------------------------------------------


class CampaignPublic(ApiModel):
    slug: str
    name: str
    status: CampaignStatus
    timezone: str
    # null = to be decided
    announcement_start: UtcDatetime | None = None
    enrollment_start: UtcDatetime | None = None
    enrollment_end: UtcDatetime | None = None
    learning_deadline: UtcDatetime | None = None
    video_deadline: UtcDatetime | None = None
    judging_start: UtcDatetime | None = None
    judging_end: UtcDatetime | None = None
    winner_announcement_at: UtcDatetime | None = None
    rules_version: str | None = None
    rules_effective_at: UtcDatetime | None = None
    min_age: int
    exam_pass_percent: int
    video_min_seconds: int
    video_max_seconds: int


class CampaignAdmin(CampaignPublic):
    id: int
    budget_limit: Decimal | None = None
    budget_currency: str
    video_max_bytes: int
    video_replace_allowed: bool
    created_at: UtcDatetime
    updated_at: UtcDatetime


def local_preview() -> bool:
    """CAMPAIGN_LOCAL_PREVIEW on a local (non-HTTPS) run: DRAFT pages become viewable, nothing else changes."""
    s = get_settings()
    return s.campaign_local_preview and not s.cookie_secure


def _campaign_by_slug(db: Session, slug: str, *, allow_draft: bool = False) -> Campaign:
    campaign = db.scalar(select(Campaign).where(Campaign.slug == slug))
    if campaign is None or (campaign.status is CampaignStatus.DRAFT and not allow_draft):
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Not found.")
    return campaign


def _campaign(db: Session, campaign_id: int) -> Campaign:
    campaign = db.get(Campaign, campaign_id)
    if campaign is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Campaign not found.")
    return campaign


# === Participant API ===============================================================================


@student_router.get("/{slug}", response_model=CampaignPublic)
def public_campaign(slug: str, db: Session = Depends(get_db)) -> CampaignPublic:
    return CampaignPublic.model_validate(_campaign_by_slug(db, slug, allow_draft=local_preview()))


class EntryIn(ApiModel):
    country_code: Country
    date_of_birth: date
    consents: list[Literal["participation", "rules", "privacy", "video_review", "publicity"]] = Field(max_length=5)


class TrackerOut(ApiModel):
    campaign: CampaignPublic
    can_enter: bool
    eligible_countries: list[str]
    entry: dict[str, Any] | None = None


def _own_entry(db: Session, campaign: Campaign, student: Student) -> Entry | None:
    return db.scalar(select(Entry).where(Entry.campaign_id == campaign.id, Entry.student_id == student.id))


def _tracker(db: Session, campaign: Campaign, student: Student) -> TrackerOut:
    at = now()
    entry = _own_entry(db, campaign, student)
    data = None
    if entry is not None:
        data = {"id": entry.id, "countryCode": entry.country_code, "createdAt": iso(entry.created_at), **evaluate_entry(db, campaign, entry, at)}
        db.commit()
    countries = sorted(db.scalars(select(CampaignCountry.country_code).where(CampaignCountry.campaign_id == campaign.id,
                                                                             CampaignCountry.eligible.is_(True))))
    return TrackerOut(campaign=CampaignPublic.model_validate(campaign), can_enter=entry is None and window_open(campaign, at),
                      eligible_countries=countries, entry=data)


@student_router.get("/{slug}/me", response_model=TrackerOut)
def my_tracker(slug: str, student: Student = Depends(current_student), db: Session = Depends(get_db)) -> TrackerOut:
    return _tracker(db, _campaign_by_slug(db, slug, allow_draft=local_preview()), student)


@student_router.post("/{slug}/entry", response_model=TrackerOut, status_code=status.HTTP_201_CREATED)
def enter(slug: str, payload: EntryIn, request: Request, background: BackgroundTasks, student: Student = Depends(current_student),
          db: Session = Depends(get_db)) -> TrackerOut:
    campaign = _campaign_by_slug(db, slug)
    create_entry(db, campaign, student, country_code=payload.country_code, date_of_birth=payload.date_of_birth,
                 consents=set(payload.consents), ip=client_ip(request), at=now())
    db.commit()
    background.add_task(notify.send, student.email, student.name, student.locale, notify.entry_received(
        student.name, student.locale, pass_percent=campaign.exam_pass_percent, min_s=campaign.video_min_seconds,
        max_s=campaign.video_max_seconds, video_deadline=aware(campaign.video_deadline)))
    return _tracker(db, campaign, student)


def _entry_or_404(db: Session, campaign: Campaign, student: Student) -> Entry:
    entry = _own_entry(db, campaign, student)
    if entry is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "You haven't entered this campaign.")
    return entry


class AttemptOut(ApiModel):
    id: int
    course_slug: str
    attempt_no: int
    status: str
    expires_at: UtcDatetime
    questions: list[dict] | None = None  # only while open; never includes answers
    score: int | None = None
    max_score: int | None = None
    passed: bool | None = None


def _attempt_out(db: Session, attempt: ExamAttempt) -> AttemptOut:
    exam = db.get(Exam, attempt.exam_id)
    return AttemptOut(id=attempt.id, course_slug=exam.course_slug if exam else "", attempt_no=attempt.attempt_no,
                      status=attempt.status, expires_at=attempt.expires_at,
                      questions=attempt_questions(db, attempt) if attempt.status == "open" else None,
                      score=attempt.score, max_score=attempt.max_score, passed=attempt.passed)


@student_router.post("/{slug}/exams/{course_slug}/attempts", response_model=AttemptOut)
def begin_exam(slug: str, course_slug: str, student: Student = Depends(current_student), db: Session = Depends(get_db)) -> AttemptOut:
    campaign = _campaign_by_slug(db, slug)
    entry = _entry_or_404(db, campaign, student)
    attempt = start_attempt(db, campaign, entry, course_slug, now())
    db.commit()
    return _attempt_out(db, attempt)


def _own_attempt(db: Session, campaign: Campaign, student: Student, attempt_id: int) -> ExamAttempt:
    entry = _entry_or_404(db, campaign, student)
    attempt = db.get(ExamAttempt, attempt_id)
    if attempt is None or attempt.entry_id != entry.id:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Attempt not found.")
    return attempt


@student_router.get("/{slug}/attempts/{attempt_id}", response_model=AttemptOut)
def get_attempt(slug: str, attempt_id: int, student: Student = Depends(current_student), db: Session = Depends(get_db)) -> AttemptOut:
    return _attempt_out(db, _own_attempt(db, _campaign_by_slug(db, slug), student, attempt_id))


class AnswersIn(ApiModel):
    # question id (as a string) -> index of the option AS DISPLAYED
    answers: dict[str, int] = Field(max_length=200)


@student_router.post("/{slug}/attempts/{attempt_id}/submit", response_model=AttemptOut)
def submit_exam(slug: str, attempt_id: int, payload: AnswersIn, background: BackgroundTasks,
                student: Student = Depends(current_student), db: Session = Depends(get_db)) -> AttemptOut:
    campaign = _campaign_by_slug(db, slug)
    attempt = submit_attempt(db, _own_attempt(db, campaign, student, attempt_id), payload.answers, now())
    entry = db.get(Entry, attempt.entry_id)
    evaluate_entry(db, campaign, entry)
    db.commit()
    out = _attempt_out(db, attempt)
    if out.score is not None and out.max_score:
        background.add_task(notify.send, student.email, student.name, student.locale, notify.exam_result(
            student.name, student.locale, course=out.course_slug, score=out.score, max_score=out.max_score,
            passed=bool(out.passed), pass_percent=campaign.exam_pass_percent))
    return out


# --- Video ---------------------------------------------------------------------------------------

_UPLOADS_PER_DAY = 10


class UploadIn(ApiModel):
    filename: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=200)]
    content_type: str
    size: int = Field(gt=0)


class UploadOut(ApiModel):
    submission_id: int
    upload_url: str
    headers: dict[str, str]
    expires_in: int


def _safe_name(name: str) -> str:
    base = re.split(r"[\\/]", name)[-1]
    return (re.sub(r"[^\w.\- ]", "_", base).strip(" .") or "video")[:120]


def _video_open(campaign: Campaign, at: datetime) -> bool:
    deadline = aware(campaign.video_deadline)
    return campaign.status in ACTIVE_STATUSES and bool(deadline) and at <= deadline


@student_router.post("/{slug}/video/upload-url", response_model=UploadOut)
def video_upload_url(slug: str, payload: UploadIn, student: Student = Depends(current_student), db: Session = Depends(get_db)) -> UploadOut:
    campaign = _campaign_by_slug(db, slug)
    entry = _entry_or_404(db, campaign, student)
    at = now()
    if not _video_open(campaign, at):
        raise HTTPException(status.HTTP_409_CONFLICT, "Video submissions are not open.")
    if entry.status in (EntryStatus.DISQUALIFIED, EntryStatus.WITHDRAWN):
        raise HTTPException(status.HTTP_403_FORBIDDEN, "This entry can't submit a video.")
    if not storage.configured():
        raise HTTPException(status.HTTP_503_SERVICE_UNAVAILABLE, "Video uploads are not available yet.")
    ext = storage.ALLOWED_TYPES.get(payload.content_type)
    if ext is None:
        raise HTTPException(422, "Please upload an MP4 or MOV video.")
    if payload.size > campaign.video_max_bytes:
        raise HTTPException(422, f"The video is too large (max {campaign.video_max_bytes // (1024 * 1024)} MB).")
    if evaluate_entry(db, campaign, entry, at)["payment"]["state"] != "completed":
        raise HTTPException(status.HTTP_409_CONFLICT, "Your purchase must be verified before you upload a video.")
    if not campaign.video_replace_allowed and db.scalar(select(Submission.id).where(
            Submission.entry_id == entry.id, Submission.status == SubmissionStatus.VALID)):
        raise HTTPException(status.HTTP_409_CONFLICT, "You have already submitted a video.")
    recent = db.scalar(select(func.count()).select_from(Submission).where(
        Submission.entry_id == entry.id, Submission.created_at >= at - timedelta(days=1))) or 0
    if recent >= _UPLOADS_PER_DAY:
        raise HTTPException(status.HTTP_429_TOO_MANY_REQUESTS, "Too many uploads today. Please try again tomorrow.")
    key = f"c{campaign.id}/e{entry.id}/{secrets.token_hex(16)}.{ext}"
    sub = Submission(entry_id=entry.id, storage_key=key, original_filename=_safe_name(payload.filename),
                     mime_type=payload.content_type, declared_size=payload.size, created_at=at)
    db.add(sub)
    db.flush()
    ttl = get_settings().campaign_upload_url_ttl
    url, headers = storage.get_storage().upload_url(key, payload.content_type, payload.size, ttl)
    db.commit()
    return UploadOut(submission_id=sub.id, upload_url=url, headers=headers, expires_in=ttl)


def _discard(key: str) -> None:
    try:
        storage.get_storage().delete(key)
    except storage.StorageError:
        log.warning("Could not delete a campaign video object; remove it from the bucket manually.")


@student_router.post("/{slug}/video/{submission_id}/complete", response_model=TrackerOut)
def video_complete(slug: str, submission_id: int, background: BackgroundTasks, student: Student = Depends(current_student),
                   db: Session = Depends(get_db)) -> TrackerOut:
    campaign = _campaign_by_slug(db, slug)
    entry = _entry_or_404(db, campaign, student)
    sub = db.get(Submission, submission_id)
    if sub is None or sub.entry_id != entry.id:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Upload not found.")
    if sub.status is not SubmissionStatus.PENDING_UPLOAD:
        raise HTTPException(status.HTTP_409_CONFLICT, "This upload has already been processed.")
    at = now()
    # An upload begun before the deadline may finish within its signed URL's lifetime.
    if campaign.status not in ACTIVE_STATUSES or not campaign.video_deadline or \
            aware(sub.created_at) > aware(campaign.video_deadline) or \
            at > aware(campaign.video_deadline) + timedelta(seconds=get_settings().campaign_upload_url_ttl):
        raise HTTPException(status.HTTP_409_CONFLICT, "Video submissions are closed.")
    store = storage.get_storage()
    try:
        info = store.head(sub.storage_key)
        if info is None:
            raise HTTPException(status.HTTP_409_CONFLICT, "The upload hasn't arrived yet. Please try again.")
        problem = None
        if info.size != sub.declared_size or info.size > campaign.video_max_bytes:
            problem = "The uploaded file's size doesn't match."
        elif not storage.check_signature(store.read_range(sub.storage_key, 0, 16), sub.mime_type):
            problem = "This file is not a valid MP4 or MOV video."
        else:
            seconds = storage.probe_duration(lambda start, n: store.read_range(sub.storage_key, start, n), info.size)
            if seconds is None:
                problem = "We couldn't read the video's length. Please export it as MP4 and try again."
            elif not campaign.video_min_seconds <= seconds <= campaign.video_max_seconds:
                problem = (f"The video is {seconds:.0f} seconds long; it must be between "
                           f"{campaign.video_min_seconds} and {campaign.video_max_seconds} seconds.")
            else:
                sub.duration_seconds = Decimal(f"{seconds:.2f}")
    except storage.StorageError:
        raise HTTPException(status.HTTP_503_SERVICE_UNAVAILABLE, "Video storage is unavailable. Please try again.") from None
    sub.file_size, sub.uploaded_at = info.size, at
    if problem:
        sub.status, sub.rejection_reason = SubmissionStatus.REJECTED, problem
        _discard(sub.storage_key)
    else:
        for old in db.scalars(select(Submission).where(Submission.entry_id == entry.id, Submission.id != sub.id,
                                                       Submission.status == SubmissionStatus.VALID)):
            old.status = SubmissionStatus.REPLACED
            _discard(old.storage_key)
        sub.status, sub.verified_at = SubmissionStatus.VALID, at
    evaluate_entry(db, campaign, entry, at)
    db.commit()
    if problem:
        raise HTTPException(422, problem)
    out = _tracker(db, campaign, student)
    background.add_task(notify.send, student.email, student.name, student.locale,
                        notify.video_received(student.name, student.locale, qualified=bool(out.entry and out.entry.get("qualified"))))
    return out


# === Staff API =====================================================================================


class CreateIn(ApiModel):
    slug: Slug
    name: Short


class GateOut(ApiModel):
    gate: str
    label: str
    approved: bool
    stale: bool
    approved_by_name: str | None = None
    approved_at: UtcDatetime | None = None
    notes: str | None = None
    evidence_ref: str | None = None
    rules_version: str | None = None


class DetailOut(ApiModel):
    campaign: CampaignAdmin
    gates: list[GateOut]
    blockers: dict[str, list[str]]
    allowed_transitions: list[CampaignStatus]
    storage_configured: bool
    activation_switch: bool
    counts: dict[str, int]


def _detail(db: Session, campaign: Campaign) -> DetailOut:
    at = now()
    gates = [GateOut(gate=g["gate"], label=g["label"], approved=g["approved"], stale=g["stale"],
                     approved_by_name=g["approval"].approved_by_name if g["approval"] else None,
                     approved_at=g["approval"].approved_at if g["approval"] else None,
                     notes=g["approval"].notes if g["approval"] else None,
                     evidence_ref=g["approval"].evidence_ref if g["approval"] else None,
                     rules_version=g["approval"].rules_version if g["approval"] else None) for g in gate_state(db, campaign)]
    allowed = sorted(TRANSITIONS[campaign.status], key=lambda s: list(CampaignStatus).index(s))
    counts = {s.value: 0 for s in EntryStatus}
    for st, n in db.execute(select(Entry.status, func.count()).where(Entry.campaign_id == campaign.id).group_by(Entry.status)):
        counts[st.value] = n
    return DetailOut(campaign=CampaignAdmin.model_validate(campaign), gates=gates,
                     blockers={s.value: blockers(db, campaign, s, at) for s in allowed},
                     allowed_transitions=allowed, storage_configured=storage.configured(),
                     activation_switch=get_settings().campaign_enrollment_activation, counts=counts)


@hub_router.get("", response_model=list[CampaignAdmin])
def list_campaigns(_: Staff = Depends(require("campaign.view")), db: Session = Depends(get_db)) -> list[CampaignAdmin]:
    return [CampaignAdmin.model_validate(c) for c in db.scalars(select(Campaign).order_by(Campaign.created_at))]


@hub_router.post("", response_model=DetailOut, status_code=status.HTTP_201_CREATED)
def create_campaign(payload: CreateIn, request: Request, staff: Staff = Depends(require("campaign.manage")),
                    db: Session = Depends(get_db)) -> DetailOut:
    if db.scalar(select(Campaign.id).where(Campaign.slug == payload.slug)):
        raise HTTPException(status.HTTP_409_CONFLICT, "A campaign with this slug exists.")
    # Always DRAFT, every date TBD, no budget: real values are entered and approved by people.
    campaign = Campaign(slug=payload.slug, name=payload.name, status=CampaignStatus.DRAFT)
    db.add(campaign)
    db.flush()
    audit(db, staff.user, "campaign.create", f"Created campaign {campaign.slug} (DRAFT)", entity_type="campaign",
          entity_id=campaign.id, request=request)
    db.commit()
    return _detail(db, campaign)


@hub_router.get("/{campaign_id}", response_model=DetailOut)
def get_campaign(campaign_id: int, _: Staff = Depends(require("campaign.view")), db: Session = Depends(get_db)) -> DetailOut:
    return _detail(db, _campaign(db, campaign_id))


class SettingsIn(ApiModel):
    name: Short | None = None
    timezone: Annotated[str, StringConstraints(max_length=48)] | None = None
    announcement_start: datetime | None = None
    enrollment_start: datetime | None = None
    enrollment_end: datetime | None = None
    learning_deadline: datetime | None = None
    video_deadline: datetime | None = None
    judging_start: datetime | None = None
    judging_end: datetime | None = None
    winner_announcement_at: datetime | None = None
    budget_limit: Decimal | None = Field(default=None, ge=0, le=1_000_000)
    rules_version: Annotated[str, StringConstraints(strip_whitespace=True, max_length=32)] | None = None
    rules_effective_at: datetime | None = None
    min_age: int | None = Field(default=None, ge=18, le=30)
    exam_pass_percent: int | None = Field(default=None, ge=MIN_PASS_PERCENT, le=100)
    video_min_seconds: int | None = Field(default=None, ge=10, le=600)
    video_max_seconds: int | None = Field(default=None, ge=10, le=600)
    video_max_bytes: int | None = Field(default=None, ge=1024 * 1024, le=2 * 1024 * 1024 * 1024)
    video_replace_allowed: bool | None = None

    @field_validator(*DATE_FIELDS, "rules_effective_at")
    @classmethod
    def _aware(cls, value: datetime | None) -> datetime | None:
        if value is not None and value.tzinfo is None:
            raise ValueError("Give dates with a time zone offset.")
        return value.astimezone(UTC) if value is not None else None


_NULLABLE = set(DATE_FIELDS) | {"rules_effective_at", "budget_limit", "rules_version"}


@hub_router.patch("/{campaign_id}", response_model=DetailOut)
def update_settings(campaign_id: int, payload: SettingsIn, request: Request, staff: Staff = Depends(require("campaign.manage")),
                    db: Session = Depends(get_db)) -> DetailOut:
    campaign = _campaign(db, campaign_id)
    changes = {k: getattr(payload, k) for k in payload.model_fields_set}
    for key, value in list(changes.items()):
        if value is None and key not in _NULLABLE:
            changes.pop(key)  # null means "TBD" only for dates, budget and rules version
    if not changes:
        return _detail(db, campaign)
    if campaign.status not in (CampaignStatus.DRAFT, CampaignStatus.ANNOUNCEMENT_ONLY, CampaignStatus.SUSPENDED):
        owner_only(staff)  # a live campaign's terms change only on the owner's decision
    if "budget_limit" in changes:
        owner_only(staff)
    if "timezone" in changes:
        try:
            zone(changes["timezone"])
        except ValueError as error:
            raise HTTPException(422, str(error)) from None
    merged = {f: changes.get(f, getattr(campaign, f)) for f in DATE_FIELDS}
    problems = date_problems(merged)
    vmin = changes.get("video_min_seconds", campaign.video_min_seconds)
    vmax = changes.get("video_max_seconds", campaign.video_max_seconds)
    if vmin >= vmax:
        problems.append("The minimum video length must be below the maximum.")
    if problems:
        raise HTTPException(422, " ".join(problems))
    previous = {k: _plain(getattr(campaign, k)) for k in changes}
    for key, value in changes.items():
        setattr(campaign, key, value)
    audit(db, staff.user, "campaign.settings", f"Changed {', '.join(sorted(changes))} of {campaign.slug}",
          entity_type="campaign", entity_id=campaign.id, request=request,
          meta={"previous": previous, "new": {k: _plain(v) for k, v in changes.items()}})
    db.commit()
    return _detail(db, campaign)


def _plain(value: Any) -> Any:
    if isinstance(value, datetime):
        return aware(value).isoformat()
    if isinstance(value, Decimal):
        return str(value)
    return value


class StatusIn(ApiModel):
    to: CampaignStatus
    reason: Reason


@hub_router.post("/{campaign_id}/status", response_model=DetailOut)
def change_status(campaign_id: int, payload: StatusIn, request: Request, staff: Staff = Depends(require("campaign.manage")),
                  db: Session = Depends(get_db)) -> DetailOut:
    campaign = _campaign(db, campaign_id)
    # Anyone who manages the campaign may SUSPEND it (a safety stop). Every other move is the owner's.
    if payload.to is not CampaignStatus.SUSPENDED:
        owner_only(staff)
    problems = blockers(db, campaign, payload.to, now())
    if problems:
        raise HTTPException(status.HTTP_409_CONFLICT, {"message": "This status change is blocked.", "blockers": problems})
    previous = campaign.status
    campaign.status = payload.to
    audit(db, staff.user, "campaign.status", f"{campaign.slug}: {previous.value} → {payload.to.value}", entity_type="campaign",
          entity_id=campaign.id, request=request, meta={"previous": previous.value, "new": payload.to.value, "reason": payload.reason})
    db.commit()
    return _detail(db, campaign)


class ApproveGateIn(ApiModel):
    notes: Reason
    evidence_ref: Annotated[str, StringConstraints(strip_whitespace=True, max_length=300)] | None = None


@hub_router.post("/{campaign_id}/gates/{gate}/approve", response_model=DetailOut)
def approve_gate(campaign_id: int, gate: str, payload: ApproveGateIn, request: Request,
                 staff: Staff = Depends(require("campaign.manage")), db: Session = Depends(get_db)) -> DetailOut:
    owner_only(staff)
    campaign = _campaign(db, campaign_id)
    if gate not in GATES:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Unknown gate.")
    for old in db.scalars(select(GateApproval).where(GateApproval.campaign_id == campaign.id, GateApproval.gate == gate,
                                                     GateApproval.revoked_at.is_(None))):
        old.revoked_at, old.revoked_by_name, old.revoke_reason = now(), staff.user.name, "Superseded by a new approval."
    row = GateApproval(campaign_id=campaign.id, gate=gate, approved_by_id=staff.id, approved_by_name=staff.user.name,
                       notes=payload.notes, evidence_ref=payload.evidence_ref, rules_version=campaign.rules_version)
    db.add(row)
    audit(db, staff.user, "campaign.gate.approve", f"{campaign.slug}: approved gate {gate}", entity_type="campaign",
          entity_id=campaign.id, request=request,
          meta={"gate": gate, "notes": payload.notes, "evidence": payload.evidence_ref, "rulesVersion": campaign.rules_version})
    db.commit()
    return _detail(db, campaign)


@hub_router.post("/{campaign_id}/gates/{gate}/revoke", response_model=DetailOut)
def revoke_gate(campaign_id: int, gate: str, payload: ReasonIn, request: Request,
                staff: Staff = Depends(require("campaign.manage")), db: Session = Depends(get_db)) -> DetailOut:
    owner_only(staff)
    campaign = _campaign(db, campaign_id)
    rows = list(db.scalars(select(GateApproval).where(GateApproval.campaign_id == campaign.id, GateApproval.gate == gate,
                                                      GateApproval.revoked_at.is_(None))))
    if not rows:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "That gate has no live approval.")
    for row in rows:
        row.revoked_at, row.revoked_by_name, row.revoke_reason = now(), staff.user.name, payload.reason
    audit(db, staff.user, "campaign.gate.revoke", f"{campaign.slug}: revoked gate {gate}", entity_type="campaign",
          entity_id=campaign.id, request=request, meta={"gate": gate, "reason": payload.reason})
    db.commit()
    return _detail(db, campaign)


# --- Countries -----------------------------------------------------------------------------------


class CountryOut(ApiModel):
    country_code: str
    eligible: bool
    note: str | None = None


class CountryIn(ApiModel):
    eligible: bool
    note: Annotated[str, StringConstraints(strip_whitespace=True, max_length=2000)] | None = None


@hub_router.get("/{campaign_id}/countries", response_model=list[CountryOut])
def list_countries(campaign_id: int, _: Staff = Depends(require("campaign.view")), db: Session = Depends(get_db)) -> list[CountryOut]:
    rows = db.scalars(select(CampaignCountry).where(CampaignCountry.campaign_id == _campaign(db, campaign_id).id)
                      .order_by(CampaignCountry.country_code))
    return [CountryOut.model_validate(r) for r in rows]


@hub_router.put("/{campaign_id}/countries/{code}", response_model=list[CountryOut])
def set_country(campaign_id: int, code: str, payload: CountryIn, request: Request, staff: Staff = Depends(require("campaign.manage")),
                db: Session = Depends(get_db)) -> list[CountryOut]:
    campaign = _campaign(db, campaign_id)
    code = code.strip().upper()
    if not re.fullmatch(r"[A-Z]{2}", code):
        raise HTTPException(422, "Use a two-letter ISO country code.")
    if campaign.status not in (CampaignStatus.DRAFT, CampaignStatus.ANNOUNCEMENT_ONLY, CampaignStatus.SUSPENDED):
        owner_only(staff)
    row = db.scalar(select(CampaignCountry).where(CampaignCountry.campaign_id == campaign.id, CampaignCountry.country_code == code))
    previous = row.eligible if row else None
    if row is None:
        row = CampaignCountry(campaign_id=campaign.id, country_code=code)
        db.add(row)
    row.eligible, row.note = payload.eligible, payload.note
    audit(db, staff.user, "campaign.country", f"{campaign.slug}: {code} {'eligible' if payload.eligible else 'not eligible'}",
          entity_type="campaign", entity_id=campaign.id, request=request,
          meta={"country": code, "previous": previous, "new": payload.eligible, "note": payload.note})
    db.commit()
    return list_countries(campaign_id, staff, db)


# --- Eligible courses and bundles -----------------------------------------------------------------


class BundleOut(ApiModel):
    course_slug: str
    title: str
    includes: list[str]
    multi_level: bool
    configured: bool
    enabled: bool
    exam_course_slugs: list[str]
    exams_approved: bool


class BundleIn(ApiModel):
    enabled: bool
    exam_course_slugs: list[Annotated[str, StringConstraints(max_length=80)]] = Field(max_length=10)


@hub_router.get("/{campaign_id}/bundles", response_model=list[BundleOut])
def list_bundles(campaign_id: int, _: Staff = Depends(require("campaign.view")), db: Session = Depends(get_db)) -> list[BundleOut]:
    """Every catalog course/bundle, with its campaign configuration. Nothing is eligible by default."""
    from app.campaign.service import level_courses

    campaign = _campaign(db, campaign_id)
    configured = {b.course_slug: b for b in db.scalars(select(EligibleBundle).where(EligibleBundle.campaign_id == campaign.id))}
    approved = set(db.scalars(select(Exam.course_slug).where(Exam.campaign_id == campaign.id, Exam.status == ExamStatus.APPROVED)))
    out = []
    for slug, course in COURSES.items():
        b = configured.get(slug)
        exams = list(b.exam_course_slugs or []) if b else []
        out.append(BundleOut(course_slug=slug, title=course.title, includes=list(granted_courses(slug)),
                             multi_level=len(level_courses(slug)) > 1, configured=b is not None, enabled=bool(b and b.enabled),
                             exam_course_slugs=exams, exams_approved=bool(exams) and all(e in approved for e in exams)))
    return out


@hub_router.put("/{campaign_id}/bundles/{course_slug}", response_model=list[BundleOut])
def set_bundle(campaign_id: int, course_slug: str, payload: BundleIn, request: Request,
               staff: Staff = Depends(require("campaign.manage")), db: Session = Depends(get_db)) -> list[BundleOut]:
    campaign = _campaign(db, campaign_id)
    if campaign.status not in (CampaignStatus.DRAFT, CampaignStatus.ANNOUNCEMENT_ONLY, CampaignStatus.SUSPENDED):
        owner_only(staff)
    check_bundle(course_slug, payload.exam_course_slugs)
    if payload.enabled:
        approved = set(db.scalars(select(Exam.course_slug).where(Exam.campaign_id == campaign.id, Exam.status == ExamStatus.APPROVED)))
        missing = [c for c in payload.exam_course_slugs if c not in approved]
        if missing:
            raise HTTPException(status.HTTP_409_CONFLICT,
                                f"Approve the final exam for {', '.join(missing)} before making this bundle eligible.")
    row = db.scalar(select(EligibleBundle).where(EligibleBundle.campaign_id == campaign.id, EligibleBundle.course_slug == course_slug))
    previous = {"enabled": row.enabled, "exams": row.exam_course_slugs} if row else None
    if row is None:
        row = EligibleBundle(campaign_id=campaign.id, course_slug=course_slug)
        db.add(row)
    row.enabled, row.exam_course_slugs = payload.enabled, list(payload.exam_course_slugs)
    audit(db, staff.user, "campaign.bundle", f"{campaign.slug}: {course_slug} {'eligible' if payload.enabled else 'not eligible'}",
          entity_type="campaign", entity_id=campaign.id, request=request,
          meta={"course": course_slug, "previous": previous, "new": {"enabled": payload.enabled, "exams": payload.exam_course_slugs}})
    db.commit()
    return list_bundles(campaign_id, staff, db)


# --- Exams ---------------------------------------------------------------------------------------


class ExamOut(ApiModel):
    id: int
    course_slug: str
    title: str
    status: ExamStatus
    question_count: int
    time_limit_minutes: int
    pass_percent: int
    max_attempts: int
    version: int
    reviewer_name: str | None = None
    review_notes: str | None = None
    approved_by_name: str | None = None
    approved_at: UtcDatetime | None = None
    active_questions: int = 0
    problems: list[str] = []


class QuestionOut(ApiModel):
    id: int
    prompt: str
    options: list[str]
    correct_index: int
    points: int
    active: bool


class ExamDetailOut(ExamOut):
    questions: list[QuestionOut]


class ExamIn(ApiModel):
    course_slug: Annotated[str, StringConstraints(max_length=80)]
    title: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=200)]


class ExamConfigIn(ApiModel):
    title: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=200)] | None = None
    question_count: int | None = Field(default=None, ge=5, le=100)
    time_limit_minutes: int | None = Field(default=None, ge=5, le=240)
    pass_percent: int | None = Field(default=None, ge=MIN_PASS_PERCENT, le=100)
    max_attempts: int | None = Field(default=None, ge=1, le=5)


Option = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=500)]


class QuestionIn(ApiModel):
    prompt: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=2000)]
    options: list[Option] = Field(min_length=2, max_length=6)
    correct_index: int = Field(ge=0, le=5)
    points: int = Field(default=1, ge=1, le=10)
    active: bool = True


class ApproveExamIn(ApiModel):
    reviewer_name: Short  # the qualified language reviewer who checked the questions
    notes: Reason


def _exam_out(db: Session, exam: Exam, cls=ExamOut, **extra):
    active = db.scalar(select(func.count()).select_from(ExamQuestion).where(ExamQuestion.exam_id == exam.id,
                                                                            ExamQuestion.active.is_(True))) or 0
    return cls(id=exam.id, course_slug=exam.course_slug, title=exam.title, status=exam.status, question_count=exam.question_count,
               time_limit_minutes=exam.time_limit_minutes, pass_percent=exam.pass_percent, max_attempts=exam.max_attempts,
               version=exam.version, reviewer_name=exam.reviewer_name, review_notes=exam.review_notes,
               approved_by_name=exam.approved_by_name, approved_at=exam.approved_at, active_questions=active,
               problems=exam_ready_problems(db, exam), **extra)


def _exam(db: Session, exam_id: int) -> Exam:
    exam = db.get(Exam, exam_id)
    if exam is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Exam not found.")
    return exam


def _editable(exam: Exam) -> None:
    if exam.status is not ExamStatus.DRAFT:
        raise HTTPException(status.HTTP_409_CONFLICT, "This exam is locked. Reopen it as a draft to edit.")


@hub_router.get("/{campaign_id}/exams", response_model=list[ExamOut])
def list_exams(campaign_id: int, _: Staff = Depends(require("campaign.view")), db: Session = Depends(get_db)) -> list[ExamOut]:
    return [_exam_out(db, e) for e in db.scalars(select(Exam).where(Exam.campaign_id == _campaign(db, campaign_id).id)
                                                 .order_by(Exam.course_slug))]


@hub_router.post("/{campaign_id}/exams", response_model=ExamDetailOut, status_code=status.HTTP_201_CREATED)
def create_exam(campaign_id: int, payload: ExamIn, request: Request, staff: Staff = Depends(require("campaign.manage")),
                db: Session = Depends(get_db)) -> ExamDetailOut:
    campaign = _campaign(db, campaign_id)
    course = COURSES.get(payload.course_slug)
    if course is None or course.includes:
        raise HTTPException(422, "An exam belongs to one course (a language level), not to a bundle.")
    if db.scalar(select(Exam.id).where(Exam.campaign_id == campaign.id, Exam.course_slug == payload.course_slug)):
        raise HTTPException(status.HTTP_409_CONFLICT, "This course already has an exam.")
    exam = Exam(campaign_id=campaign.id, course_slug=payload.course_slug, title=payload.title,
                pass_percent=max(campaign.exam_pass_percent, MIN_PASS_PERCENT))
    db.add(exam)
    db.flush()
    audit(db, staff.user, "campaign.exam.create", f"Exam for {payload.course_slug} created (draft)", entity_type="campaign_exam",
          entity_id=exam.id, request=request)
    db.commit()
    return get_exam(exam.id, staff, db)


@hub_router.get("/exams/{exam_id}", response_model=ExamDetailOut)
def get_exam(exam_id: int, _: Staff = Depends(require("campaign.manage")), db: Session = Depends(get_db)) -> ExamDetailOut:
    # Answers are visible here, so only campaign managers (not campaign.view) may read it.
    exam = _exam(db, exam_id)
    questions = [QuestionOut.model_validate(q) for q in db.scalars(select(ExamQuestion).where(ExamQuestion.exam_id == exam.id)
                                                                   .order_by(ExamQuestion.id))]
    return _exam_out(db, exam, ExamDetailOut, questions=questions)


@hub_router.patch("/exams/{exam_id}", response_model=ExamDetailOut)
def configure_exam(exam_id: int, payload: ExamConfigIn, request: Request, staff: Staff = Depends(require("campaign.manage")),
                   db: Session = Depends(get_db)) -> ExamDetailOut:
    exam = _exam(db, exam_id)
    _editable(exam)
    changes = {k: v for k in payload.model_fields_set if (v := getattr(payload, k)) is not None}
    previous = {k: getattr(exam, k) for k in changes}
    for k, v in changes.items():
        setattr(exam, k, v)
    audit(db, staff.user, "campaign.exam.configure", f"Exam {exam.course_slug} settings changed", entity_type="campaign_exam",
          entity_id=exam.id, request=request, meta={"previous": previous, "new": changes})
    db.commit()
    return get_exam(exam.id, staff, db)


def _check_question(payload: QuestionIn) -> None:
    if payload.correct_index >= len(payload.options):
        raise HTTPException(422, "The correct answer must be one of the options.")
    if len({o.casefold() for o in payload.options}) != len(payload.options):
        raise HTTPException(422, "Options must be different from each other.")


@hub_router.post("/exams/{exam_id}/questions", response_model=ExamDetailOut, status_code=status.HTTP_201_CREATED)
def add_question(exam_id: int, payload: QuestionIn, request: Request, staff: Staff = Depends(require("campaign.manage")),
                 db: Session = Depends(get_db)) -> ExamDetailOut:
    exam = _exam(db, exam_id)
    _editable(exam)
    _check_question(payload)
    if (db.scalar(select(func.count()).select_from(ExamQuestion).where(ExamQuestion.exam_id == exam.id)) or 0) >= 500:
        raise HTTPException(422, "An exam can hold at most 500 questions.")
    q = ExamQuestion(exam_id=exam.id, prompt=payload.prompt, options=list(payload.options),
                     correct_index=payload.correct_index, points=payload.points, active=payload.active)
    db.add(q)
    db.flush()
    audit(db, staff.user, "campaign.exam.question", f"Question added to exam {exam.course_slug}", entity_type="campaign_exam",
          entity_id=exam.id, request=request, meta={"question": q.id})
    db.commit()
    return get_exam(exam.id, staff, db)


@hub_router.put("/exams/{exam_id}/questions/{question_id}", response_model=ExamDetailOut)
def edit_question(exam_id: int, question_id: int, payload: QuestionIn, request: Request,
                  staff: Staff = Depends(require("campaign.manage")), db: Session = Depends(get_db)) -> ExamDetailOut:
    exam = _exam(db, exam_id)
    _editable(exam)
    _check_question(payload)
    q = db.get(ExamQuestion, question_id)
    if q is None or q.exam_id != exam.id:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Question not found.")
    previous = {"prompt": q.prompt, "options": q.options, "correct": q.correct_index, "points": q.points, "active": q.active}
    q.prompt, q.options, q.correct_index, q.points, q.active = (payload.prompt, list(payload.options), payload.correct_index,
                                                                 payload.points, payload.active)
    audit(db, staff.user, "campaign.exam.question", f"Question {q.id} of exam {exam.course_slug} edited", entity_type="campaign_exam",
          entity_id=exam.id, request=request, meta={"question": q.id, "previous": previous})
    db.commit()
    return get_exam(exam.id, staff, db)


@hub_router.post("/exams/{exam_id}/submit-review", response_model=ExamDetailOut)
def submit_exam_for_review(exam_id: int, request: Request, staff: Staff = Depends(require("campaign.manage")),
                           db: Session = Depends(get_db)) -> ExamDetailOut:
    exam = _exam(db, exam_id)
    _editable(exam)
    problems = exam_ready_problems(db, exam)
    if problems:
        raise HTTPException(status.HTTP_409_CONFLICT, " ".join(problems))
    exam.status = ExamStatus.IN_REVIEW
    audit(db, staff.user, "campaign.exam.review", f"Exam {exam.course_slug} sent for review", entity_type="campaign_exam",
          entity_id=exam.id, request=request)
    db.commit()
    return get_exam(exam.id, staff, db)


@hub_router.post("/exams/{exam_id}/approve", response_model=ExamDetailOut)
def approve_exam(exam_id: int, payload: ApproveExamIn, request: Request, staff: Staff = Depends(require("campaign.manage")),
                 db: Session = Depends(get_db)) -> ExamDetailOut:
    owner_only(staff)
    exam = _exam(db, exam_id)
    if exam.status is not ExamStatus.IN_REVIEW:
        raise HTTPException(status.HTTP_409_CONFLICT, "Only an exam in review can be approved.")
    problems = exam_ready_problems(db, exam)
    if problems:
        raise HTTPException(status.HTTP_409_CONFLICT, " ".join(problems))
    exam.status, exam.reviewer_name, exam.review_notes = ExamStatus.APPROVED, payload.reviewer_name, payload.notes
    exam.approved_by_name, exam.approved_at = staff.user.name, now()
    audit(db, staff.user, "campaign.exam.approve", f"Exam {exam.course_slug} v{exam.version} approved", entity_type="campaign_exam",
          entity_id=exam.id, request=request, meta={"reviewer": payload.reviewer_name, "notes": payload.notes, "version": exam.version})
    db.commit()
    return get_exam(exam.id, staff, db)


@hub_router.post("/exams/{exam_id}/reopen", response_model=ExamDetailOut)
def reopen_exam(exam_id: int, payload: ReasonIn, request: Request, staff: Staff = Depends(require("campaign.manage")),
                db: Session = Depends(get_db)) -> ExamDetailOut:
    exam = _exam(db, exam_id)
    if exam.status is ExamStatus.DRAFT:
        raise HTTPException(status.HTTP_409_CONFLICT, "The exam is already a draft.")
    if exam.status is ExamStatus.APPROVED:
        owner_only(staff)
    if db.scalar(select(ExamAttempt.id).where(ExamAttempt.exam_id == exam.id).limit(1)):
        raise HTTPException(status.HTTP_409_CONFLICT, "Participants have already sat this exam; it can't be changed.")
    # An eligible bundle can't stay enabled on an exam that is no longer approved.
    for b in db.scalars(select(EligibleBundle).where(EligibleBundle.campaign_id == exam.campaign_id, EligibleBundle.enabled.is_(True))):
        if exam.course_slug in (b.exam_course_slugs or []):
            b.enabled = False
    previous = exam.status
    exam.status, exam.version = ExamStatus.DRAFT, exam.version + 1
    exam.approved_by_name = exam.approved_at = exam.reviewer_name = None
    audit(db, staff.user, "campaign.exam.reopen", f"Exam {exam.course_slug} reopened as draft v{exam.version}",
          entity_type="campaign_exam", entity_id=exam.id, request=request, meta={"previous": previous.value, "reason": payload.reason})
    db.commit()
    return get_exam(exam.id, staff, db)


# --- Entries -------------------------------------------------------------------------------------


class EntryRow(ApiModel):
    id: int
    student_id: int
    student_name: str
    student_email: str
    country_code: str
    status: EntryStatus
    flagged: bool
    payment_disputed: bool
    payment_verified_at: UtcDatetime | None = None
    exam_verified_at: UtcDatetime | None = None
    video_verified_at: UtcDatetime | None = None
    qualified_at: UtcDatetime | None = None
    created_at: UtcDatetime


def _row(entry: Entry, student: Student) -> EntryRow:
    return EntryRow(id=entry.id, student_id=student.id, student_name=student.name, student_email=student.email,
                    country_code=entry.country_code, status=entry.status, flagged=entry.flagged,
                    payment_disputed=entry.payment_disputed, payment_verified_at=entry.payment_verified_at,
                    exam_verified_at=entry.exam_verified_at, video_verified_at=entry.video_verified_at,
                    qualified_at=entry.qualified_at, created_at=entry.created_at)


@hub_router.get("/{campaign_id}/entries", response_model=list[EntryRow])
def list_entries(campaign_id: int, q: str | None = Query(default=None, max_length=120), status_: EntryStatus | None = Query(default=None, alias="status"),
                 _: Staff = Depends(require("campaign.view")), db: Session = Depends(get_db)) -> list[EntryRow]:
    query = select(Entry, Student).join(Student, Student.id == Entry.student_id).where(Entry.campaign_id == _campaign(db, campaign_id).id)
    if q:
        like = f"%{q.strip().lower()}%"
        query = query.where(or_(func.lower(Student.email).like(like), func.lower(Student.name).like(like)))
    if status_:
        query = query.where(Entry.status == status_)
    return [_row(e, s) for e, s in db.execute(query.order_by(Entry.created_at.desc()).limit(500))]


class EntryDetail(EntryRow):
    tracker: dict[str, Any]
    requirements_snapshot: dict[str, Any]
    flag_reason: str | None = None
    disqualified_reason: str | None = None


def _entry(db: Session, entry_id: int) -> tuple[Entry, Campaign, Student]:
    entry = db.get(Entry, entry_id)
    if entry is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Entry not found.")
    return entry, db.get(Campaign, entry.campaign_id), db.get(Student, entry.student_id)


@hub_router.get("/entries/{entry_id}", response_model=EntryDetail)
def get_entry(entry_id: int, _: Staff = Depends(require("campaign.view")), db: Session = Depends(get_db)) -> EntryDetail:
    entry, campaign, student = _entry(db, entry_id)
    tracker = evaluate_entry(db, campaign, entry)
    db.commit()
    return EntryDetail(**_row(entry, student).model_dump(), tracker=tracker, requirements_snapshot=entry.requirements_snapshot or {},
                       flag_reason=entry.flag_reason, disqualified_reason=entry.disqualified_reason)


class FlagIn(ApiModel):
    on: bool
    reason: Reason


@hub_router.post("/entries/{entry_id}/flag", response_model=EntryDetail)
def flag_entry(entry_id: int, payload: FlagIn, request: Request, staff: Staff = Depends(require("campaign.manage")),
               db: Session = Depends(get_db)) -> EntryDetail:
    entry, _, _ = _entry(db, entry_id)
    entry.flagged, entry.flag_reason = payload.on, payload.reason
    audit(db, staff.user, "campaign.entry.flag", f"Entry {entry.id} {'flagged' if payload.on else 'unflagged'}",
          entity_type="campaign_entry", entity_id=entry.id, request=request, meta={"on": payload.on, "reason": payload.reason})
    db.commit()
    return get_entry(entry_id, staff, db)


@hub_router.post("/entries/{entry_id}/dispute", response_model=EntryDetail)
def mark_dispute(entry_id: int, payload: FlagIn, request: Request, staff: Staff = Depends(require("campaign.manage")),
                 db: Session = Depends(get_db)) -> EntryDetail:
    """Card chargebacks don't reach us as an event; staff record a dispute here when they learn of one."""
    entry, _, _ = _entry(db, entry_id)
    previous = entry.payment_disputed
    entry.payment_disputed = payload.on
    audit(db, staff.user, "campaign.entry.dispute", f"Entry {entry.id} payment dispute {'recorded' if payload.on else 'cleared'}",
          entity_type="campaign_entry", entity_id=entry.id, request=request,
          meta={"previous": previous, "new": payload.on, "reason": payload.reason})
    db.commit()
    return get_entry(entry_id, staff, db)


@hub_router.post("/entries/{entry_id}/disqualify", response_model=EntryDetail)
def disqualify(entry_id: int, payload: ReasonIn, request: Request, staff: Staff = Depends(require("campaign.manage")),
               db: Session = Depends(get_db)) -> EntryDetail:
    owner_only(staff)
    entry, _, _ = _entry(db, entry_id)
    previous = entry.status
    entry.status, entry.disqualified_reason = EntryStatus.DISQUALIFIED, payload.reason
    audit(db, staff.user, "campaign.entry.disqualify", f"Entry {entry.id} disqualified", entity_type="campaign_entry",
          entity_id=entry.id, request=request, meta={"previous": previous.value, "reason": payload.reason})
    db.commit()
    return get_entry(entry_id, staff, db)


# --- Bank-transfer reconciliation ------------------------------------------------------------------


class VerificationIn(ApiModel):
    order_reference: Annotated[str, StringConstraints(strip_whitespace=True, to_upper=True, max_length=16)]
    received_at: datetime  # when the BANK received the money, from the statement, with its offset
    bank_transaction_ref: Annotated[str, StringConstraints(strip_whitespace=True, min_length=3, max_length=120)]
    notes: Reason


class VerificationOut(ApiModel):
    id: int
    order_reference: str
    received_at: UtcDatetime
    verified_at: UtcDatetime
    bank_transaction_ref: str
    amount: Decimal
    currency: str
    notes: str
    verified_by_name: str
    voided_at: UtcDatetime | None = None
    voided_by_name: str | None = None
    void_reason: str | None = None


def _verification_out(db: Session, v: PaymentVerification) -> VerificationOut:
    order = db.get(Order, v.order_id)
    return VerificationOut(id=v.id, order_reference=order.reference if order else "?", received_at=v.received_at,
                           verified_at=v.verified_at, bank_transaction_ref=v.bank_transaction_ref, amount=v.amount,
                           currency=v.currency, notes=v.notes, verified_by_name=v.verified_by_name, voided_at=v.voided_at,
                           voided_by_name=v.voided_by_name, void_reason=v.void_reason)


@hub_router.get("/{campaign_id}/payment-verifications", response_model=list[VerificationOut])
def list_verifications(campaign_id: int, _: Staff = Depends(require("campaign.view")), db: Session = Depends(get_db)) -> list[VerificationOut]:
    rows = db.scalars(select(PaymentVerification).where(PaymentVerification.campaign_id == _campaign(db, campaign_id).id)
                      .order_by(PaymentVerification.verified_at.desc()))
    return [_verification_out(db, v) for v in rows]


@hub_router.post("/{campaign_id}/payment-verifications", response_model=VerificationOut, status_code=status.HTTP_201_CREATED)
def verify_payment(campaign_id: int, payload: VerificationIn, request: Request,
                   staff: Staff = Depends(require("campaign.manage", "education.approve")), db: Session = Depends(get_db)) -> VerificationOut:
    campaign = _campaign(db, campaign_id)
    order = db.scalar(select(Order).where(Order.reference == payload.order_reference))
    if order is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Order not found.")
    v = record_bank_verification(db, campaign, order=order, received_at=payload.received_at, bank_ref=payload.bank_transaction_ref,
                                 notes=payload.notes, staff_id=staff.id, staff_name=staff.user.name, at=now())
    audit(db, staff.user, "campaign.payment.verify", f"Bank payment for {order.reference} reconciled", entity_type="campaign_payment",
          entity_id=v.id, request=request,
          meta={"order": order.reference, "receivedAt": iso(v.received_at), "bankRef": v.bank_transaction_ref, "notes": v.notes})
    db.commit()
    return _verification_out(db, v)


@hub_router.post("/payment-verifications/{verification_id}/void", response_model=VerificationOut)
def void_verification(verification_id: int, payload: ReasonIn, request: Request,
                      staff: Staff = Depends(require("campaign.manage", "education.approve")), db: Session = Depends(get_db)) -> VerificationOut:
    v = db.get(PaymentVerification, verification_id)
    if v is None or v.voided_at is not None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "No live verification with this id.")
    v.voided_at, v.voided_by_name, v.void_reason = now(), staff.user.name, payload.reason
    # Free the unique slots so a corrected record can be entered; the voided row keeps its original values in the audit log.
    v.bank_transaction_key = f"VOID-{v.id}-{v.bank_transaction_key}"[:120]
    audit(db, staff.user, "campaign.payment.void", f"Bank payment verification {v.id} voided", entity_type="campaign_payment",
          entity_id=v.id, request=request, meta={"reason": payload.reason})
    db.commit()
    return _verification_out(db, v)


# --- Videos (staff) ------------------------------------------------------------------------------


@hub_router.get("/submissions/{submission_id}/view-url")
def submission_view_url(submission_id: int, request: Request, staff: Staff = Depends(require("campaign.manage")),
                        db: Session = Depends(get_db)) -> dict:
    sub = db.get(Submission, submission_id)
    if sub is None or sub.status not in (SubmissionStatus.VALID,):
        raise HTTPException(status.HTTP_404_NOT_FOUND, "No viewable video.")
    if not storage.configured():
        raise HTTPException(status.HTTP_503_SERVICE_UNAVAILABLE, "Video storage is not configured.")
    ttl = get_settings().campaign_view_url_ttl
    url = storage.get_storage().view_url(sub.storage_key, ttl)
    audit(db, staff.user, "campaign.video.view", f"Viewed campaign video {sub.id}", entity_type="campaign_submission",
          entity_id=sub.id, request=request)
    db.commit()
    return {"url": url, "expiresIn": ttl}


@hub_router.post("/submissions/{submission_id}/remove")
def remove_submission(submission_id: int, payload: ReasonIn, request: Request, staff: Staff = Depends(require("campaign.manage")),
                      db: Session = Depends(get_db)) -> dict:
    sub = db.get(Submission, submission_id)
    if sub is None or sub.status is SubmissionStatus.REMOVED:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Video not found.")
    previous = sub.status
    sub.status, sub.rejection_reason = SubmissionStatus.REMOVED, payload.reason
    if storage.configured():
        _discard(sub.storage_key)
    audit(db, staff.user, "campaign.video.remove", f"Removed campaign video {sub.id}", entity_type="campaign_submission",
          entity_id=sub.id, request=request, meta={"previous": previous.value, "reason": payload.reason})
    db.commit()
    return {"ok": True}


# --- Audit ---------------------------------------------------------------------------------------


class AuditOut(ApiModel):
    id: int
    actor_name: str | None = None
    action: str
    summary: str
    entity_type: str | None = None
    entity_id: str | None = None
    meta: dict | None = None
    created_at: UtcDatetime


@hub_router.get("/{campaign_id}/audit", response_model=list[AuditOut])
def campaign_audit(campaign_id: int, _: Staff = Depends(require("campaign.view", "audit.view")), db: Session = Depends(get_db)) -> list[AuditOut]:
    _campaign(db, campaign_id)
    rows = db.scalars(select(AuditLog).where(AuditLog.action.like("campaign.%")).order_by(AuditLog.id.desc()).limit(500))
    return [AuditOut.model_validate(r) for r in rows]


# === Official campaign: prizes, rules, judging, winners ===========================================

from app.campaign import judging  # noqa: E402
from app.campaign.models import (  # noqa: E402
    Assignment,
    AssignmentStatus,
    Consent,
    FulfilmentStatus,
    Judge,
    JudgeRole,
    Prize,
    RulesVersion,
    Score,
    Winner,
    WinnerStatus,
)
from app.models import AdminUser  # noqa: E402
from app.rbac import load_staff  # noqa: E402

# Statuses in which the official details (rules, prizes, eligibility) are public. ENROLLMENT_OPEN can only be
# reached with every launch gate approved, so nothing unapproved is ever shown.
LAUNCHED = (CampaignStatus.ENROLLMENT_OPEN, CampaignStatus.ENROLLMENT_CLOSED, CampaignStatus.LEARNING_IN_PROGRESS,
            CampaignStatus.JUDGING, CampaignStatus.WINNER_VERIFICATION, CampaignStatus.COMPLETED)
Body = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=4000)]
LongBody = Annotated[str, StringConstraints(strip_whitespace=True, min_length=20, max_length=100_000)]
Title = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=200)]
Version = Annotated[str, StringConstraints(strip_whitespace=True, pattern=r"^[A-Za-z0-9._-]{1,32}$")]


def _launched(db: Session, slug: str) -> Campaign:
    campaign = _campaign_by_slug(db, slug)
    if campaign.status not in LAUNCHED:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Not found.")
    return campaign


class PrizePublic(ApiModel):
    position: int
    title_en: str
    title_mn: str
    description_en: str
    description_mn: str
    inclusions_en: str | None = None
    inclusions_mn: str | None = None
    exclusions_en: str | None = None
    exclusions_mn: str | None = None


class WinnerPublic(ApiModel):
    position: int
    first_name: str | None = None  # only with the winner's publicity consent
    country_code: str


class OfficialOut(ApiModel):
    prizes: list[PrizePublic]
    eligible_countries: list[str]
    eligible_courses: list[str]
    rules_version: str | None
    winners: list[WinnerPublic]


def _publicity(db: Session, entry_id: int) -> bool:
    return bool(db.scalar(select(Consent.id).where(Consent.entry_id == entry_id, Consent.consent_type == "publicity",
                                                   Consent.revoked_at.is_(None)).limit(1)))


@student_router.get("/{slug}/official", response_model=OfficialOut)
def official(slug: str, db: Session = Depends(get_db)) -> OfficialOut:
    campaign = _launched(db, slug)
    prizes = [PrizePublic.model_validate(p) for p in db.scalars(select(Prize).where(Prize.campaign_id == campaign.id).order_by(Prize.position))]
    countries = sorted(db.scalars(select(CampaignCountry.country_code).where(CampaignCountry.campaign_id == campaign.id,
                                                                             CampaignCountry.eligible.is_(True))))
    courses = sorted(db.scalars(select(EligibleBundle.course_slug).where(EligibleBundle.campaign_id == campaign.id,
                                                                         EligibleBundle.enabled.is_(True))))
    winners: list[WinnerPublic] = []
    announce = aware(campaign.winner_announcement_at)
    if campaign.status is CampaignStatus.COMPLETED and announce and announce <= now():
        for w in db.scalars(select(Winner).where(Winner.campaign_id == campaign.id, Winner.prize_position.is_not(None),
                                                 Winner.status == WinnerStatus.VERIFIED).order_by(Winner.prize_position)):
            entry = db.get(Entry, w.entry_id)
            student = db.get(Student, entry.student_id)
            first = (student.name or "").split()[0] if _publicity(db, entry.id) and student.name else None
            winners.append(WinnerPublic(position=w.prize_position, first_name=first, country_code=entry.country_code))
    return OfficialOut(prizes=prizes, eligible_countries=countries, eligible_courses=courses,
                       rules_version=campaign.rules_version, winners=winners)


class RulesOut(ApiModel):
    version: str
    effective_at: UtcDatetime | None = None
    body_en: str
    body_mn: str


@student_router.get("/{slug}/rules", response_model=RulesOut)
def official_rules(slug: str, db: Session = Depends(get_db)) -> RulesOut:
    campaign = _launched(db, slug)
    rules = db.scalar(select(RulesVersion).where(RulesVersion.campaign_id == campaign.id, RulesVersion.version == campaign.rules_version))
    if rules is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Not found.")
    return RulesOut(version=rules.version, effective_at=campaign.rules_effective_at, body_en=rules.body_en, body_mn=rules.body_mn)


# --- Prizes (staff) -------------------------------------------------------------------------------


class PrizeAdmin(PrizePublic):
    id: int
    estimated_value: Decimal | None = None
    currency: str
    funding_confirmed_at: UtcDatetime | None = None
    funding_confirmed_by: str | None = None
    internal_notes: str | None = None


class PrizeIn(ApiModel):
    title_en: Title
    title_mn: Title
    description_en: Body
    description_mn: Body
    inclusions_en: Body | None = None
    inclusions_mn: Body | None = None
    exclusions_en: Body | None = None
    exclusions_mn: Body | None = None
    estimated_value: Decimal | None = Field(default=None, ge=0, le=1_000_000)
    currency: Annotated[str, StringConstraints(pattern=r"^[A-Z]{3}$")] = "USD"
    internal_notes: Body | None = None


def _prizes(db: Session, campaign: Campaign) -> list[PrizeAdmin]:
    return [PrizeAdmin.model_validate(p) for p in db.scalars(select(Prize).where(Prize.campaign_id == campaign.id).order_by(Prize.position))]


@hub_router.get("/{campaign_id}/prizes", response_model=list[PrizeAdmin])
def list_prizes(campaign_id: int, _: Staff = Depends(require("campaign.view")), db: Session = Depends(get_db)) -> list[PrizeAdmin]:
    return _prizes(db, _campaign(db, campaign_id))


@hub_router.put("/{campaign_id}/prizes/{position}", response_model=list[PrizeAdmin])
def put_prize(campaign_id: int, position: int, payload: PrizeIn, request: Request, staff: Staff = Depends(require("campaign.manage")),
              db: Session = Depends(get_db)) -> list[PrizeAdmin]:
    owner_only(staff)
    campaign = _campaign(db, campaign_id)
    if position not in judging.PRIZE_POSITIONS:
        raise HTTPException(422, "Prize position must be 1, 2 or 3.")
    if campaign.status in LAUNCHED:
        raise HTTPException(status.HTTP_409_CONFLICT, "Prizes can't change after launch.")
    prize = db.scalar(select(Prize).where(Prize.campaign_id == campaign.id, Prize.position == position))
    if prize is None:
        prize = Prize(campaign_id=campaign.id, position=position, **payload.model_dump())
        db.add(prize)
    else:
        for k, v in payload.model_dump().items():
            setattr(prize, k, v)
        # Any change to a prize needs its funding confirmed again.
        prize.funding_confirmed_at = prize.funding_confirmed_by = None
    audit(db, staff.user, "campaign.prize.save", f"{campaign.slug}: prize {position} saved", entity_type="campaign",
          entity_id=campaign.id, request=request, meta={"position": position, "title": payload.title_en})
    db.commit()
    return _prizes(db, campaign)


@hub_router.post("/{campaign_id}/prizes/{position}/confirm-funding", response_model=list[PrizeAdmin])
def confirm_funding(campaign_id: int, position: int, payload: ReasonIn, request: Request,
                    staff: Staff = Depends(require("campaign.manage")), db: Session = Depends(get_db)) -> list[PrizeAdmin]:
    """The owner confirms the money for this prize is actually committed (notes say how)."""
    owner_only(staff)
    campaign = _campaign(db, campaign_id)
    prize = db.scalar(select(Prize).where(Prize.campaign_id == campaign.id, Prize.position == position))
    if prize is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Prize not found.")
    prize.funding_confirmed_at, prize.funding_confirmed_by = now(), staff.user.name
    audit(db, staff.user, "campaign.prize.funding", f"{campaign.slug}: prize {position} funding confirmed", entity_type="campaign",
          entity_id=campaign.id, request=request, meta={"position": position, "notes": payload.reason})
    db.commit()
    return _prizes(db, campaign)


# --- Official rules text (staff) ------------------------------------------------------------------


class RulesIn(ApiModel):
    version: Version
    body_en: LongBody
    body_mn: LongBody


class RulesAdmin(RulesOut):
    id: int
    created_by_name: str
    created_at: UtcDatetime


@hub_router.get("/{campaign_id}/rules", response_model=list[RulesAdmin])
def list_rules(campaign_id: int, _: Staff = Depends(require("campaign.view")), db: Session = Depends(get_db)) -> list[RulesAdmin]:
    campaign = _campaign(db, campaign_id)
    return [RulesAdmin(id=r.id, version=r.version, body_en=r.body_en, body_mn=r.body_mn, created_by_name=r.created_by_name,
                       created_at=r.created_at, effective_at=campaign.rules_effective_at if r.version == campaign.rules_version else None)
            for r in db.scalars(select(RulesVersion).where(RulesVersion.campaign_id == campaign.id).order_by(RulesVersion.id.desc()))]


@hub_router.post("/{campaign_id}/rules", response_model=list[RulesAdmin], status_code=status.HTTP_201_CREATED)
def add_rules(campaign_id: int, payload: RulesIn, request: Request, staff: Staff = Depends(require("campaign.manage")),
              db: Session = Depends(get_db)) -> list[RulesAdmin]:
    """Stores a rules version (insert-only). Linking it as the campaign's rules_version is a separate owner edit,
    and the 'official_rules' gate approval is tied to that version."""
    owner_only(staff)
    campaign = _campaign(db, campaign_id)
    if db.scalar(select(RulesVersion.id).where(RulesVersion.campaign_id == campaign.id, RulesVersion.version == payload.version)):
        raise HTTPException(status.HTTP_409_CONFLICT, "This version exists; rules are never edited in place. Add a new version.")
    db.add(RulesVersion(campaign_id=campaign.id, version=payload.version, body_en=payload.body_en, body_mn=payload.body_mn,
                        created_by_name=staff.user.name))
    audit(db, staff.user, "campaign.rules.add", f"{campaign.slug}: rules version {payload.version} stored", entity_type="campaign",
          entity_id=campaign.id, request=request, meta={"version": payload.version})
    db.commit()
    return list_rules(campaign_id, staff, db)


# --- Judges (staff) -------------------------------------------------------------------------------


class JudgeOut(ApiModel):
    id: int
    user_id: int
    name: str
    role: JudgeRole
    coi_declared_at: UtcDatetime
    coi_notes: str
    appointed_by_name: str
    appointed_at: UtcDatetime
    removed_at: UtcDatetime | None = None
    assigned: int
    scored: int


class JudgeIn(ApiModel):
    user_id: int
    role: JudgeRole = JudgeRole.PANEL
    coi_declared_at: datetime  # when the judge signed the conflict-of-interest declaration
    coi_notes: Reason  # where the signed declaration is kept, and anything declared


def _judges(db: Session, campaign: Campaign) -> list[JudgeOut]:
    out = []
    for j in db.scalars(select(Judge).where(Judge.campaign_id == campaign.id).order_by(Judge.id)):
        user = db.get(AdminUser, j.user_id)
        counts = dict(db.execute(select(Assignment.status, func.count()).where(Assignment.judge_id == j.id).group_by(Assignment.status)).all())
        out.append(JudgeOut(id=j.id, user_id=j.user_id, name=user.name if user else "?", role=j.role, coi_declared_at=j.coi_declared_at,
                            coi_notes=j.coi_notes, appointed_by_name=j.appointed_by_name, appointed_at=j.appointed_at,
                            removed_at=j.removed_at, assigned=sum(counts.values()), scored=counts.get(AssignmentStatus.SCORED, 0)))
    return out


@hub_router.get("/{campaign_id}/judges", response_model=list[JudgeOut])
def list_judges(campaign_id: int, _: Staff = Depends(require("campaign.manage")), db: Session = Depends(get_db)) -> list[JudgeOut]:
    return _judges(db, _campaign(db, campaign_id))


@hub_router.post("/{campaign_id}/judges", response_model=list[JudgeOut], status_code=status.HTTP_201_CREATED)
def appoint_judge(campaign_id: int, payload: JudgeIn, request: Request, staff: Staff = Depends(require("campaign.manage")),
                  db: Session = Depends(get_db)) -> list[JudgeOut]:
    owner_only(staff)
    campaign = _campaign(db, campaign_id)
    user = db.get(AdminUser, payload.user_id)
    if user is None or load_staff(db, user).role.key != "judge":
        raise HTTPException(422, "Appoint a staff account with the Campaign judge role (it sees no customer data).")
    if aware(payload.coi_declared_at) > now():
        raise HTTPException(422, "The declaration date can't be in the future.")
    if db.scalar(select(Judge.id).where(Judge.campaign_id == campaign.id, Judge.user_id == user.id, Judge.removed_at.is_(None))):
        raise HTTPException(status.HTTP_409_CONFLICT, "This person is already a judge.")
    db.add(Judge(campaign_id=campaign.id, user_id=user.id, role=payload.role, coi_declared_at=payload.coi_declared_at,
                 coi_notes=payload.coi_notes, appointed_by_name=staff.user.name))
    audit(db, staff.user, "campaign.judge.appoint", f"{campaign.slug}: appointed {user.name} ({payload.role.value})", entity_type="campaign",
          entity_id=campaign.id, request=request, meta={"userId": user.id, "role": payload.role.value, "coi": payload.coi_notes})
    db.commit()
    return _judges(db, campaign)


@hub_router.post("/judges/{judge_id}/remove", response_model=list[JudgeOut])
def remove_judge(judge_id: int, payload: ReasonIn, request: Request, staff: Staff = Depends(require("campaign.manage")),
                 db: Session = Depends(get_db)) -> list[JudgeOut]:
    owner_only(staff)
    judge = db.get(Judge, judge_id)
    if judge is None or judge.removed_at is not None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Judge not found.")
    campaign = db.get(Campaign, judge.campaign_id)
    judge.removed_at, judge.removed_reason = now(), payload.reason
    # Unscored work goes to a reserve, as with a recusal.
    for a in db.scalars(select(Assignment).where(Assignment.judge_id == judge.id, Assignment.status == AssignmentStatus.ASSIGNED)):
        judging.recuse(db, campaign, a, f"Judge removed: {payload.reason}")
    audit(db, staff.user, "campaign.judge.remove", f"{campaign.slug}: removed judge {judge.id}", entity_type="campaign",
          entity_id=campaign.id, request=request, meta={"judgeId": judge.id, "reason": payload.reason})
    db.commit()
    return _judges(db, campaign)


# --- Judging (staff: assignment, progress, results, tie-breaks) ---------------------------------------


class ResultOut(ApiModel):
    entry_id: int
    rank: int | None = None
    final: Decimal | None = None
    language_accuracy: Decimal | None = None
    pronunciation: Decimal | None = None
    tie_break: Decimal | None = None
    scores: int
    pending: int
    tied_with: list[int]


class ResultsOut(ApiModel):
    complete: bool
    results: list[ResultOut]
    unresolved_ties: list[list[int]]


@hub_router.post("/{campaign_id}/judging/assign")
def assign_videos(campaign_id: int, request: Request, staff: Staff = Depends(require("campaign.manage")),
                  db: Session = Depends(get_db)) -> dict:
    campaign = _campaign(db, campaign_id)
    if campaign.status is not CampaignStatus.JUDGING:
        raise HTTPException(status.HTTP_409_CONFLICT, "Videos are assigned only while the campaign is in JUDGING.")
    added = judging.assign_all(db, campaign)
    audit(db, staff.user, "campaign.judging.assign", f"{campaign.slug}: {added} judging assignment(s) added", entity_type="campaign",
          entity_id=campaign.id, request=request, meta={"added": added})
    db.commit()
    return {"added": added}


@hub_router.get("/{campaign_id}/results", response_model=ResultsOut)
def judging_results(campaign_id: int, staff: Staff = Depends(require("campaign.manage")), db: Session = Depends(get_db)) -> ResultsOut:
    owner_only(staff)  # scores stay with the owner until winners are confirmed
    campaign = _campaign(db, campaign_id)
    ranked, complete = judging.results(db, campaign)
    return ResultsOut(complete=complete, results=[ResultOut(**r.__dict__) for r in ranked],
                      unresolved_ties=judging.unresolved_ties(ranked, len(judging.PRIZE_POSITIONS) + judging.RESERVES))


class TieBreakIn(ApiModel):
    entry_ids: list[int] = Field(min_length=2, max_length=20)


@hub_router.post("/{campaign_id}/judging/tie-break")
def tie_break(campaign_id: int, payload: TieBreakIn, request: Request, staff: Staff = Depends(require("campaign.manage")),
              db: Session = Depends(get_db)) -> dict:
    """Asks the reserve judge for a fresh score of each tied entry (tie-break step 3)."""
    owner_only(staff)
    campaign = _campaign(db, campaign_id)
    if campaign.status is not CampaignStatus.JUDGING:
        raise HTTPException(status.HTTP_409_CONFLICT, "Tie-breaks happen during JUDGING.")
    reserves = judging.live_judges(db, campaign, JudgeRole.RESERVE)
    added = 0
    for entry_id in payload.entry_ids:
        sub = next((s for e, s in judging.judgeable(db, campaign) if e.id == entry_id), None)
        if sub is None:
            raise HTTPException(422, f"Entry {entry_id} is not being judged.")
        judge = next((j for j in reserves if not db.scalar(select(Assignment.id).where(
            Assignment.judge_id == j.id, Assignment.submission_id == sub.id))), None)
        if judge is None:
            raise HTTPException(status.HTTP_409_CONFLICT, f"No reserve judge is free to score entry {entry_id}.")
        db.add(Assignment(campaign_id=campaign.id, judge_id=judge.id, entry_id=entry_id, submission_id=sub.id, tie_break=True))
        added += 1
    audit(db, staff.user, "campaign.judging.tiebreak", f"{campaign.slug}: tie-break requested for {payload.entry_ids}",
          entity_type="campaign", entity_id=campaign.id, request=request, meta={"entries": payload.entry_ids})
    db.commit()
    return {"added": added}


# --- Judge workspace (judges only see their own assignments, never identities) -------------------------


class JudgeTask(ApiModel):
    id: int
    campaign_slug: str
    status: AssignmentStatus
    tie_break: bool
    courses: list[str]  # language and level studied (judged against the level)
    duration_seconds: Decimal | None = None
    score: dict[str, Any] | None = None
    judging_end: UtcDatetime | None = None


def _own_judge_rows(db: Session, staff: Staff) -> list[tuple[Assignment, Judge, Campaign]]:
    rows = db.execute(
        select(Assignment, Judge, Campaign).join(Judge, Judge.id == Assignment.judge_id).join(Campaign, Campaign.id == Assignment.campaign_id)
        .where(Judge.user_id == staff.user.id, Judge.removed_at.is_(None), Assignment.status != AssignmentStatus.RECUSED)
        .order_by(Assignment.id)
    )
    return [(a, j, c) for a, j, c in rows]


def _task(db: Session, a: Assignment, c: Campaign) -> JudgeTask:
    entry = db.get(Entry, a.entry_id)
    sub = db.get(Submission, a.submission_id)
    snapshot = entry.requirements_snapshot or {}
    courses = sorted({slug for slugs in (snapshot.get("bundles") or {}).values() for slug in slugs}) if entry else []
    passed = sorted(set(db.scalars(select(Exam.course_slug).join(ExamAttempt, ExamAttempt.exam_id == Exam.id)
                                   .where(ExamAttempt.entry_id == a.entry_id, ExamAttempt.passed.is_(True)))))
    s = db.scalar(select(Score).where(Score.assignment_id == a.id))
    score = None
    if s is not None:
        score = {k: getattr(s, k) for k in judging.WEIGHTS} | {"weighted": s.weighted, "comment": s.comment}
    return JudgeTask(id=a.id, campaign_slug=c.slug, status=a.status, tie_break=a.tie_break, courses=passed or courses,
                     duration_seconds=sub.duration_seconds if sub else None, score=score, judging_end=c.judging_end)


@hub_router.get("/judge/tasks", response_model=list[JudgeTask])
def judge_tasks(staff: Staff = Depends(require("campaign.judge")), db: Session = Depends(get_db)) -> list[JudgeTask]:
    return [_task(db, a, c) for a, _, c in _own_judge_rows(db, staff) if c.status is CampaignStatus.JUDGING]


def _own_task(db: Session, staff: Staff, assignment_id: int) -> tuple[Assignment, Campaign]:
    for a, _, c in _own_judge_rows(db, staff):
        if a.id == assignment_id:
            if c.status is not CampaignStatus.JUDGING:
                raise HTTPException(status.HTTP_409_CONFLICT, "Judging is not open.")
            return a, c
    raise HTTPException(status.HTTP_404_NOT_FOUND, "Assignment not found.")


@hub_router.get("/judge/tasks/{assignment_id}/video")
def judge_video(assignment_id: int, request: Request, staff: Staff = Depends(require("campaign.judge")),
                db: Session = Depends(get_db)) -> dict:
    a, _ = _own_task(db, staff, assignment_id)
    sub = db.get(Submission, a.submission_id)
    if sub is None or sub.status is not SubmissionStatus.VALID:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "No viewable video.")
    if not storage.configured():
        raise HTTPException(status.HTTP_503_SERVICE_UNAVAILABLE, "Video storage is not configured.")
    ttl = get_settings().campaign_view_url_ttl
    url = storage.get_storage().view_url(sub.storage_key, ttl)
    audit(db, staff.user, "campaign.video.view", f"Judge viewed video for assignment {a.id}", entity_type="campaign_submission",
          entity_id=sub.id, request=request)
    db.commit()
    return {"url": url, "expiresIn": ttl}


class ScoreIn(ApiModel):
    language_accuracy: int = Field(ge=0, le=100)
    pronunciation: int = Field(ge=0, le=100)
    creativity: int = Field(ge=0, le=100)
    cultural_curiosity: int = Field(ge=0, le=100)
    comment: Annotated[str, StringConstraints(strip_whitespace=True, max_length=2000)] | None = None


@hub_router.post("/judge/tasks/{assignment_id}/score", response_model=JudgeTask)
def judge_score(assignment_id: int, payload: ScoreIn, request: Request, staff: Staff = Depends(require("campaign.judge")),
                db: Session = Depends(get_db)) -> JudgeTask:
    a, c = _own_task(db, staff, assignment_id)
    at = now()
    if c.judging_end and at > aware(c.judging_end):
        raise HTTPException(status.HTTP_409_CONFLICT, "The judging period has ended.")
    judging.record_score(db, a, payload.model_dump(exclude={"comment"}), payload.comment, at)
    audit(db, staff.user, "campaign.judging.score", f"Judge scored assignment {a.id}", entity_type="campaign_assignment",
          entity_id=a.id, request=request)  # the score itself stays out of the shared audit log
    db.commit()
    return _task(db, a, c)


@hub_router.post("/judge/tasks/{assignment_id}/recuse")
def judge_recuse(assignment_id: int, payload: ReasonIn, request: Request, staff: Staff = Depends(require("campaign.judge")),
                 db: Session = Depends(get_db)) -> dict:
    a, c = _own_task(db, staff, assignment_id)
    new = judging.recuse(db, c, a, payload.reason)
    audit(db, staff.user, "campaign.judging.recuse", f"Judge recused from assignment {a.id}", entity_type="campaign_assignment",
          entity_id=a.id, request=request, meta={"reason": payload.reason, "reassigned": bool(new)})
    db.commit()
    return {"reassigned": bool(new)}


# --- Winners and prize fulfilment (staff) ----------------------------------------------------------


class WinnerOut(ApiModel):
    id: int
    entry_id: int
    rank: int
    prize_position: int | None = None
    final_score: Decimal
    status: WinnerStatus
    student_name: str
    student_email: str
    country_code: str
    publicity_consent: bool
    contacted_at: UtcDatetime | None = None
    response_due_at: UtcDatetime | None = None
    verified_at: UtcDatetime | None = None
    verified_by_name: str | None = None
    verification_notes: str | None = None
    fulfilment_status: FulfilmentStatus
    fulfilment_notes: str | None = None


def _winners(db: Session, campaign: Campaign) -> list[WinnerOut]:
    out = []
    for w in db.scalars(select(Winner).where(Winner.campaign_id == campaign.id).order_by(Winner.rank)):
        entry = db.get(Entry, w.entry_id)
        student = db.get(Student, entry.student_id)
        out.append(WinnerOut(id=w.id, entry_id=w.entry_id, rank=w.rank, prize_position=w.prize_position, final_score=w.final_score,
                             status=w.status, student_name=student.name, student_email=student.email, country_code=entry.country_code,
                             publicity_consent=_publicity(db, entry.id), contacted_at=w.contacted_at, response_due_at=w.response_due_at,
                             verified_at=w.verified_at, verified_by_name=w.verified_by_name, verification_notes=w.verification_notes,
                             fulfilment_status=w.fulfilment_status, fulfilment_notes=w.fulfilment_notes))
    return out


@hub_router.get("/{campaign_id}/winners", response_model=list[WinnerOut])
def list_winners(campaign_id: int, _: Staff = Depends(require("campaign.manage")), db: Session = Depends(get_db)) -> list[WinnerOut]:
    return _winners(db, _campaign(db, campaign_id))


@hub_router.post("/{campaign_id}/winners/select", response_model=list[WinnerOut])
def choose_winners(campaign_id: int, request: Request, background: BackgroundTasks, staff: Staff = Depends(require("campaign.manage")),
                   db: Session = Depends(get_db)) -> list[WinnerOut]:
    owner_only(staff)
    campaign = _campaign(db, campaign_id)
    if campaign.status is not CampaignStatus.WINNER_VERIFICATION:
        raise HTTPException(status.HTTP_409_CONFLICT, "Winners are selected in WINNER_VERIFICATION.")
    rows = judging.select_winners(db, campaign)
    audit(db, staff.user, "campaign.winners.select", f"{campaign.slug}: provisional winners and reserves recorded", entity_type="campaign",
          entity_id=campaign.id, request=request, meta={"entries": [w.entry_id for w in rows]})
    db.commit()
    for w in rows:
        if w.status is WinnerStatus.RESERVE:
            st = db.get(Student, db.get(Entry, w.entry_id).student_id)
            background.add_task(notify.send, st.email, st.name, st.locale, notify.reserve_notice(st.name, st.locale, rank=w.rank))
    return _winners(db, campaign)


class WinnerActionIn(ApiModel):
    action: Literal["contact", "accept", "verify", "decline", "forfeit"]
    notes: Reason
    response_days: int = Field(default=14, ge=1, le=60)


@hub_router.post("/winners/{winner_id}/action", response_model=list[WinnerOut])
def act_on_winner(winner_id: int, payload: WinnerActionIn, request: Request, background: BackgroundTasks,
                  staff: Staff = Depends(require("campaign.manage")), db: Session = Depends(get_db)) -> list[WinnerOut]:
    winner = db.get(Winner, winner_id)
    if winner is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Winner not found.")
    if payload.action in ("verify", "forfeit"):
        owner_only(staff)
    campaign = db.get(Campaign, winner.campaign_id)
    if campaign.status is not CampaignStatus.WINNER_VERIFICATION:
        raise HTTPException(status.HTTP_409_CONFLICT, "Winner steps happen in WINNER_VERIFICATION.")
    previous = winner.status
    promoted = judging.winner_action(db, campaign, winner, payload.action, staff_name=staff.user.name, notes=payload.notes,
                                     at=now(), response_days=payload.response_days)
    audit(db, staff.user, "campaign.winner.action", f"{campaign.slug}: winner {winner.id} {payload.action}", entity_type="campaign_winner",
          entity_id=winner.id, request=request,
          meta={"previous": previous.value, "new": winner.status.value, "notes": payload.notes, "promoted": promoted.id if promoted else None})
    db.commit()
    if payload.action == "contact" and winner.status is WinnerStatus.CONTACTED:
        st = db.get(Student, db.get(Entry, winner.entry_id).student_id)
        prize = db.scalar(select(Prize).where(Prize.campaign_id == campaign.id, Prize.position == winner.prize_position))
        title = (prize.title_mn if st.locale == "mn" else prize.title_en) if prize else ""
        background.add_task(notify.send, st.email, st.name, st.locale, notify.winner_contact(
            st.name, st.locale, position=winner.prize_position, prize_title=title, due=aware(winner.response_due_at)))
    return _winners(db, campaign)


class FulfilmentIn(ApiModel):
    status: FulfilmentStatus
    notes: Reason


@hub_router.post("/winners/{winner_id}/fulfilment", response_model=list[WinnerOut])
def set_fulfilment(winner_id: int, payload: FulfilmentIn, request: Request, staff: Staff = Depends(require("campaign.manage")),
                   db: Session = Depends(get_db)) -> list[WinnerOut]:
    winner = db.get(Winner, winner_id)
    if winner is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Winner not found.")
    if winner.status is not WinnerStatus.VERIFIED:
        raise HTTPException(status.HTTP_409_CONFLICT, "Prizes are arranged only for verified winners.")
    previous = winner.fulfilment_status
    winner.fulfilment_status, winner.fulfilment_notes = payload.status, payload.notes
    campaign = db.get(Campaign, winner.campaign_id)
    audit(db, staff.user, "campaign.winner.fulfilment", f"{campaign.slug}: winner {winner.id} prize {payload.status.value}",
          entity_type="campaign_winner", entity_id=winner.id, request=request,
          meta={"previous": previous.value, "new": payload.status.value, "notes": payload.notes})
    db.commit()
    return _winners(db, campaign)


# === Announcements: double opt-in subscribers and the launch email ==================================

from app.campaign.models import AnnouncementSend, Subscriber  # noqa: E402
from app.journey.ratelimit import SlidingWindow, too_many  # noqa: E402

_subscribe_limiter = SlidingWindow(limit=8, window=3600)
CONSENT_TEXT = {
    "en": "Email me news about STEPPEUM Learn & Win. I can unsubscribe at any time.",
    "mn": "STEPPEUM Learn & Win-ийн мэдээг надад и-мэйлээр илгээнэ үү. Би хүссэн үедээ цуцалж болно.",
}


class SubscribeIn(ApiModel):
    email: EmailStr
    locale: Literal["en", "mn"] = "en"
    consent: Literal[True]  # the visitor ticked the box; nothing is sent without it


class TokenIn(ApiModel):
    token: Annotated[str, StringConstraints(pattern=r"^[A-Za-z0-9_-]{20,64}$")]


@student_router.post("/{slug}/subscribe", status_code=status.HTTP_202_ACCEPTED)
def subscribe(slug: str, payload: SubscribeIn, request: Request, background: BackgroundTasks, db: Session = Depends(get_db)) -> dict:
    """Always answers the same way, so it can't be used to learn who has subscribed."""
    campaign = _campaign_by_slug(db, slug)
    ip = client_ip(request)
    wait = _subscribe_limiter.hit(ip or "unknown")
    if wait is not None:
        raise too_many("Too many requests. Please try again later.", wait)
    email = str(payload.email).strip().lower()
    row = db.scalar(select(Subscriber).where(Subscriber.campaign_id == campaign.id, Subscriber.email == email))
    if row is not None and row.confirmed_at and not row.unsubscribed_at:
        return {"status": "check_email"}
    if row is None:
        row = Subscriber(campaign_id=campaign.id, email=email)
        db.add(row)
    row.locale, row.token, row.created_ip = payload.locale, secrets.token_urlsafe(32), ip
    row.consent_text, row.confirmed_at, row.unsubscribed_at, row.created_at = CONSENT_TEXT[payload.locale], None, None, now()
    db.commit()
    background.add_task(notify.send, email, email, payload.locale, notify.confirm_subscription(payload.locale, row.token),
                        tag="campaign-optin")
    return {"status": "check_email"}


def _subscriber(db: Session, slug: str, token: str) -> Subscriber:
    campaign = _campaign_by_slug(db, slug)
    row = db.scalar(select(Subscriber).where(Subscriber.campaign_id == campaign.id, Subscriber.token == token))
    if row is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "This link is no longer valid.")
    return row


@student_router.post("/{slug}/subscribe/confirm")
def confirm_subscribe(slug: str, payload: TokenIn, db: Session = Depends(get_db)) -> dict:
    row = _subscriber(db, slug, payload.token)
    if row.unsubscribed_at:
        raise HTTPException(status.HTTP_409_CONFLICT, "You unsubscribed. Sign up again to receive news.")
    row.confirmed_at = row.confirmed_at or now()
    db.commit()
    return {"status": "confirmed"}


@student_router.post("/{slug}/subscribe/unsubscribe")
def unsubscribe(slug: str, payload: TokenIn, db: Session = Depends(get_db)) -> dict:
    row = _subscriber(db, slug, payload.token)
    row.unsubscribed_at = row.unsubscribed_at or now()
    db.commit()
    return {"status": "unsubscribed"}


class SubscribersOut(ApiModel):
    pending: int
    confirmed: int
    unsubscribed: int
    sends: list[dict]


@hub_router.get("/{campaign_id}/subscribers", response_model=SubscribersOut)
def subscriber_counts(campaign_id: int, _: Staff = Depends(require("campaign.view")), db: Session = Depends(get_db)) -> SubscribersOut:
    campaign = _campaign(db, campaign_id)
    rows = list(db.scalars(select(Subscriber).where(Subscriber.campaign_id == campaign.id)))
    sends = [{"kind": s.kind, "sentBy": s.sent_by_name, "at": iso(s.created_at), "recipients": s.recipients}
             for s in db.scalars(select(AnnouncementSend).where(AnnouncementSend.campaign_id == campaign.id))]
    return SubscribersOut(pending=sum(1 for r in rows if not r.confirmed_at and not r.unsubscribed_at),
                          confirmed=sum(1 for r in rows if r.confirmed_at and not r.unsubscribed_at),
                          unsubscribed=sum(1 for r in rows if r.unsubscribed_at), sends=sends)


class AnnounceIn(ApiModel):
    kind: Literal["launch"] = "launch"
    test: bool = False  # True: send only to the owner's own address, to check delivery and wording


def _send_launch(recipients: list[tuple[str, str, str]], send_id: int) -> None:
    from app.db import SessionLocal

    ok = sum(1 for email, locale, token in recipients
             if notify.send(email, email, locale, notify.launch_announcement(locale, token), tag="campaign-announcement"))
    with SessionLocal() as db:
        row = db.get(AnnouncementSend, send_id)
        if row:
            row.delivered_to_api = ok
            db.commit()


@hub_router.post("/{campaign_id}/announce")
def announce(campaign_id: int, payload: AnnounceIn, request: Request, background: BackgroundTasks,
             staff: Staff = Depends(require("campaign.manage")), db: Session = Depends(get_db)) -> dict:
    """Owner only. The launch email goes once, only to confirmed subscribers, only while entries are open."""
    owner_only(staff)
    campaign = _campaign(db, campaign_id)
    if payload.test:
        sent = [notify.send(staff.user.email, staff.user.name, loc, notify.launch_announcement(loc, "preview-only-token-00000"),
                            tag="campaign-test") for loc in ("en", "mn")]
        audit(db, staff.user, "campaign.announce.test", f"{campaign.slug}: test announcement to the owner", entity_type="campaign",
              entity_id=campaign.id, request=request, meta={"accepted": sent})
        db.commit()
        return {"test": True, "acceptedByMailService": sent}
    if campaign.status is not CampaignStatus.ENROLLMENT_OPEN:
        raise HTTPException(status.HTTP_409_CONFLICT, "The launch email can be sent only while entries are open.")
    if db.scalar(select(AnnouncementSend.id).where(AnnouncementSend.campaign_id == campaign.id, AnnouncementSend.kind == payload.kind)):
        raise HTTPException(status.HTTP_409_CONFLICT, "The launch email has already been sent.")
    rows = list(db.scalars(select(Subscriber).where(Subscriber.campaign_id == campaign.id, Subscriber.confirmed_at.is_not(None),
                                                    Subscriber.unsubscribed_at.is_(None))))
    send = AnnouncementSend(campaign_id=campaign.id, kind=payload.kind, sent_by_name=staff.user.name, recipients=len(rows))
    db.add(send)
    for r in rows:
        r.last_sent_kind = payload.kind
    audit(db, staff.user, "campaign.announce", f"{campaign.slug}: launch email to {len(rows)} confirmed subscribers",
          entity_type="campaign", entity_id=campaign.id, request=request, meta={"kind": payload.kind, "recipients": len(rows)})
    db.commit()
    background.add_task(_send_launch, [(r.email, r.locale, r.token) for r in rows], send.id)
    return {"test": False, "recipients": len(rows)}
