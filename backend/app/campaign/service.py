"""Entries, server-side qualification, bank-transfer reconciliation and server-graded exams.

Trust rules:
- Qualification is computed here from server records only: paid orders (with the time the money
  arrived), exam attempts graded on this server, and videos checked in storage by this server.
- Lesson-completion records (`learn_progress`) are written by the browser, so they are shown as
  information only and never count as proof of learning.
- Nothing here deletes an entry, order or payment. A refund simply makes the order stop qualifying
  the next time the entry is evaluated.
"""

import random
import re
from datetime import UTC, date, datetime, timedelta
from typing import Any

from fastapi import HTTPException, status
from sqlalchemy import func, select, update
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.campaign.models import (
    Campaign,
    CampaignCountry,
    CampaignStatus,
    Consent,
    EligibleBundle,
    Entry,
    EntryStatus,
    Exam,
    ExamAttempt,
    ExamQuestion,
    ExamStatus,
    PaymentVerification,
    Submission,
    SubmissionStatus,
)
from app.campaign.rules import ACTIVE_STATUSES, aware, zone
from app.learn_catalog import COURSES, granted_courses
from app.learn_models import CardPayment, Order, OrderStatus, Student

REQUIRED_CONSENTS = ("participation", "rules", "privacy", "video_review")
OPTIONAL_CONSENTS = ("publicity",)
CONSENT_TYPES = REQUIRED_CONSENTS + OPTIONAL_CONSENTS
# A late exam submission within this grace (network delay) is still graded.
SUBMIT_GRACE = timedelta(seconds=30)
_LEVEL = re.compile(r"-(a1|a2|b1|b2|c1|c2)(-|$)")
_rng = random.SystemRandom()


def http(code: int, message: str) -> HTTPException:
    return HTTPException(code, message)


def now() -> datetime:
    return datetime.now(UTC)


# --- Eligible courses ------------------------------------------------------------------------------


def level_courses(slug: str) -> list[str]:
    return [c for c in granted_courses(slug) if _LEVEL.search(c)]


def check_bundle(slug: str, exam_course_slugs: list[str]) -> None:
    """Owner's decision (2026-12-15, replacing 2026-12-14's): only whole-language packs (every level, A1–C2) are
    eligible, never a single course or a starter pack."""
    if slug not in COURSES:
        raise http(422, "That course or bundle is not in the catalog.")
    if len(level_courses(slug)) < 2:
        raise http(422, "Only whole-language packs (all levels) are eligible, not single courses or starter packs.")
    granted = set(granted_courses(slug))
    if not exam_course_slugs:
        raise http(422, "Choose which course's final exam this bundle requires.")
    unknown = [c for c in exam_course_slugs if c not in granted]
    if unknown:
        raise http(422, f"{', '.join(unknown)} is not part of {slug}.")


# --- Entering --------------------------------------------------------------------------------------


def window_open(campaign: Campaign, at: datetime) -> bool:
    start, end = aware(campaign.enrollment_start), aware(campaign.enrollment_end)
    return campaign.status is CampaignStatus.ENROLLMENT_OPEN and bool(start and end) and start <= at <= end


def age_on(dob: date, day: date) -> int:
    return day.year - dob.year - ((day.month, day.day) < (dob.month, dob.day))


def snapshot(db: Session, campaign: Campaign) -> dict[str, Any]:
    bundles = db.scalars(select(EligibleBundle).where(EligibleBundle.campaign_id == campaign.id, EligibleBundle.enabled.is_(True)))

    def iso(v: datetime | None) -> str | None:
        return aware(v).isoformat() if v else None

    return {
        "rulesVersion": campaign.rules_version,
        "examPassPercent": campaign.exam_pass_percent,
        "minAge": campaign.min_age,
        "videoMinSeconds": campaign.video_min_seconds,
        "videoMaxSeconds": campaign.video_max_seconds,
        "enrollmentStart": iso(campaign.enrollment_start),
        "enrollmentEnd": iso(campaign.enrollment_end),
        "learningDeadline": iso(campaign.learning_deadline),
        "videoDeadline": iso(campaign.video_deadline),
        "bundles": {b.course_slug: list(b.exam_course_slugs or []) for b in bundles},
    }


def create_entry(db: Session, campaign: Campaign, student: Student, *, country_code: str, date_of_birth: date,
                 consents: set[str], ip: str | None, at: datetime) -> Entry:
    if not window_open(campaign, at):
        raise http(status.HTTP_409_CONFLICT, "Entries are not being accepted.")
    country = db.scalar(select(CampaignCountry).where(CampaignCountry.campaign_id == campaign.id,
                                                      CampaignCountry.country_code == country_code))
    if country is None or not country.eligible:
        raise http(status.HTTP_403_FORBIDDEN, "Residents of this country can't take part in this campaign.")
    today = at.astimezone(zone(campaign.timezone)).date()
    if date_of_birth > today or age_on(date_of_birth, today) < campaign.min_age:
        raise http(status.HTTP_403_FORBIDDEN, f"You must be at least {campaign.min_age} to take part.")
    missing = [c for c in REQUIRED_CONSENTS if c not in consents]
    if missing:
        raise http(422, "Please accept: " + ", ".join(missing) + ".")
    if not campaign.rules_version:
        raise http(status.HTTP_409_CONFLICT, "Entries are not being accepted.")
    entry = Entry(campaign_id=campaign.id, student_id=student.id, country_code=country_code, date_of_birth=date_of_birth,
                  requirements_snapshot=snapshot(db, campaign))
    try:
        with db.begin_nested():
            db.add(entry)
            db.flush()
    except IntegrityError:
        raise http(status.HTTP_409_CONFLICT, "You have already entered this campaign.") from None
    for kind in consents & set(CONSENT_TYPES):
        db.add(Consent(entry_id=entry.id, consent_type=kind, policy_version=campaign.rules_version, ip=ip))
    return entry


# --- Qualification ---------------------------------------------------------------------------------


def _step(state: str, detail: str | None = None, **extra: Any) -> dict[str, Any]:
    # state: not_started | in_progress | completed | under_review | rejected | expired
    return {"state": state, "detail": detail, **extra}


def _card_paid_at(db: Session, order: Order) -> datetime | None:
    card = db.scalar(select(CardPayment).where(CardPayment.order_id == order.id, CardPayment.polar_order_id.is_not(None),
                                               CardPayment.status.in_(("paid", "partially_refunded"))))
    # Polar confirms card payments instantly; the order's decision time is when Polar reported it paid.
    return aware(order.decided_at) if card else None


def payment_status(db: Session, campaign: Campaign, entry: Entry, at: datetime) -> tuple[dict, Order | None]:
    snap = entry.requirements_snapshot or {}
    slugs = list((snap.get("bundles") or {}).keys())
    start = datetime.fromisoformat(snap["enrollmentStart"]) if snap.get("enrollmentStart") else None
    end = datetime.fromisoformat(snap["enrollmentEnd"]) if snap.get("enrollmentEnd") else None
    if entry.payment_disputed:
        return _step("rejected", "The payment is disputed."), None
    if not slugs:
        return _step("not_started", "No eligible course was configured when you entered."), None
    orders = list(db.scalars(select(Order).where(Order.student_id == entry.student_id, Order.course_slug.in_(slugs))
                             .order_by(Order.created_at)))
    pending, outside, best = False, False, None
    for order in orders:
        if order.status is not OrderStatus.paid:
            if order.status in (OrderStatus.pending_payment, OrderStatus.payment_submitted, OrderStatus.under_verification):
                pending = True
            continue
        received = _card_paid_at(db, order)
        if received is None:
            v = db.scalar(select(PaymentVerification).where(PaymentVerification.campaign_id == campaign.id,
                                                            PaymentVerification.order_id == order.id,
                                                            PaymentVerification.voided_at.is_(None)))
            if v is None:
                pending = True  # paid by bank transfer, not yet reconciled against the bank statement
                continue
            received = aware(v.received_at)
        if start and end and start <= received <= end:
            if best is None or received < best[1]:
                best = (order, received)
        else:
            outside = True
    if best:
        return _step("completed", None, orderReference=best[0].reference, courseSlug=best[0].course_slug,
                     receivedAt=best[1].isoformat()), best[0]
    if pending:
        return _step("under_review", "Your payment is being checked."), None
    if outside:
        return _step("rejected", "The payment was received outside the enrollment period."), None
    if end and at > end:
        return _step("expired", "The enrollment period has ended."), None
    return _step("not_started"), None


def exam_status(db: Session, campaign: Campaign, entry: Entry, exam_courses: list[str], at: datetime) -> dict:
    deadline = aware(campaign.learning_deadline)
    items, all_passed = [], bool(exam_courses)
    for slug in exam_courses:
        exam = db.scalar(select(Exam).where(Exam.campaign_id == campaign.id, Exam.course_slug == slug))
        attempts = list(db.scalars(select(ExamAttempt).where(ExamAttempt.entry_id == entry.id,
                                                             ExamAttempt.exam_id == (exam.id if exam else -1))
                                   .order_by(ExamAttempt.attempt_no)))
        passed = next((a for a in attempts if a.passed), None)
        used = len(attempts)
        if passed:
            state = "completed"
        elif exam is None or exam.status is not ExamStatus.APPROVED:
            state, all_passed = "not_started", False
        elif deadline and at > deadline:
            state, all_passed = "expired", False
        elif used >= exam.max_attempts and all(a.status != "open" for a in attempts):
            state, all_passed = "rejected", False
        else:
            state, all_passed = ("in_progress" if used else "not_started"), False
        best = max((a for a in attempts if a.score is not None), key=lambda a: a.score * 100 / max(a.max_score or 1, 1), default=None)
        items.append({
            "courseSlug": slug, "state": state, "attemptsUsed": used, "maxAttempts": exam.max_attempts if exam else None,
            "available": bool(exam and exam.status is ExamStatus.APPROVED),
            "passPercent": exam.pass_percent if exam else campaign.exam_pass_percent,
            "bestScore": best.score if best else None, "maxScore": best.max_score if best else None,
            "passedAt": aware(passed.submitted_at).isoformat() if passed and passed.submitted_at else None,
        })
    if not exam_courses:
        return _step("not_started", "Available once your purchase is verified.", exams=[])
    state = "completed" if all_passed else next((i["state"] for i in items if i["state"] != "completed"), "not_started")
    return _step(state, None, exams=items)


def video_status(db: Session, campaign: Campaign, entry: Entry, at: datetime) -> dict:
    sub = db.scalar(select(Submission).where(Submission.entry_id == entry.id,
                                             Submission.status.in_((SubmissionStatus.VALID, SubmissionStatus.REJECTED)))
                    .order_by(Submission.created_at.desc()).limit(1))
    deadline = aware(campaign.video_deadline)
    if sub and sub.status is SubmissionStatus.VALID:
        return _step("completed", None, submissionId=sub.id, durationSeconds=float(sub.duration_seconds or 0))
    if deadline and at > deadline:
        return _step("expired", "The video deadline has passed.")
    if sub:
        return _step("rejected", sub.rejection_reason)
    return _step("not_started")


def consent_status(db: Session, entry: Entry) -> dict:
    live = {c.consent_type: c for c in db.scalars(select(Consent).where(Consent.entry_id == entry.id, Consent.revoked_at.is_(None)))}
    missing = [c for c in REQUIRED_CONSENTS if c not in live]
    return _step("completed" if not missing else "rejected", ("Consent withdrawn: " + ", ".join(missing)) if missing else None,
                 publicity="publicity" in live)


def evaluate_entry(db: Session, campaign: Campaign, entry: Entry, at: datetime | None = None) -> dict[str, Any]:
    """Recompute every requirement from server records, store the verified timestamps, return the tracker."""
    at = at or now()
    payment, order = payment_status(db, campaign, entry, at)
    bundles = (entry.requirements_snapshot or {}).get("bundles") or {}
    exam_courses = list(bundles.get(order.course_slug, [])) if order else []
    exams = exam_status(db, campaign, entry, exam_courses, at)
    video = video_status(db, campaign, entry, at)
    consents = consent_status(db, entry)

    def mark(current: datetime | None, ok: bool) -> datetime | None:
        return (current or at) if ok else None

    entry.qualifying_order_id = order.id if order else None
    entry.payment_verified_at = mark(entry.payment_verified_at, payment["state"] == "completed")
    entry.exam_verified_at = mark(entry.exam_verified_at, exams["state"] == "completed")
    entry.video_verified_at = mark(entry.video_verified_at, video["state"] == "completed")
    qualified = all(s["state"] == "completed" for s in (payment, exams, video, consents))
    if entry.status not in (EntryStatus.DISQUALIFIED, EntryStatus.WITHDRAWN):
        entry.status = EntryStatus.UNDER_REVIEW if entry.flagged else (EntryStatus.QUALIFIED if qualified else EntryStatus.ENROLLED)
    entry.qualified_at = mark(entry.qualified_at, qualified and entry.status is EntryStatus.QUALIFIED)
    return {
        "entryStatus": entry.status.value,
        "qualified": entry.status is EntryStatus.QUALIFIED,
        "payment": payment,
        "exam": exams,
        "video": video,
        "consents": consents,
        # Informational only: lesson completion is reported by the browser and is not proof of learning.
        "progressCourses": list(granted_courses(order.course_slug)) if order else [],
        # What this entry may buy to qualify (fixed when it entered), so the page can offer it.
        "eligibleBundles": list(((entry.requirements_snapshot or {}).get("bundles") or {}).keys()),
    }


# --- Bank transfer reconciliation ----------------------------------------------------------------


def transaction_key(ref: str) -> str:
    return re.sub(r"\s+", "", ref).upper()


def record_bank_verification(db: Session, campaign: Campaign, *, order: Order, received_at: datetime, bank_ref: str,
                             notes: str, staff_id: int, staff_name: str, at: datetime) -> PaymentVerification:
    if order.status is not OrderStatus.paid:
        raise http(409, "Only an order whose payment staff have already confirmed can be reconciled.")
    if _card_paid_at(db, order):
        raise http(409, "This order was paid by card; its payment time comes from the card processor.")
    if received_at.tzinfo is None:
        raise http(422, "Give the bank's received time with its time zone.")
    if received_at > at:
        raise http(422, "The received time is in the future.")
    eligible = db.scalar(select(EligibleBundle.id).where(EligibleBundle.campaign_id == campaign.id,
                                                         EligibleBundle.course_slug == order.course_slug))
    if not eligible:
        raise http(422, "This order is not for a campaign course.")
    if db.scalar(select(PaymentVerification.id).where(PaymentVerification.campaign_id == campaign.id,
                                                      PaymentVerification.order_id == order.id,
                                                      PaymentVerification.voided_at.is_(None))):
        raise http(409, "This order has already been reconciled (void the old record first).")
    row = PaymentVerification(
        campaign_id=campaign.id, order_id=order.id, received_at=received_at.astimezone(UTC), bank_transaction_ref=bank_ref,
        bank_transaction_key=transaction_key(bank_ref), amount=order.amount, currency=order.currency, notes=notes,
        verified_at=at, verified_by_id=staff_id, verified_by_name=staff_name,
    )
    try:
        with db.begin_nested():
            db.add(row)
            db.flush()
    except IntegrityError:
        raise http(409, "This order or this bank transaction has already been reconciled (void the old record first).") from None
    return row


# --- Exams -----------------------------------------------------------------------------------------


def exam_ready_problems(db: Session, exam: Exam) -> list[str]:
    active = db.scalar(select(func.count()).select_from(ExamQuestion).where(ExamQuestion.exam_id == exam.id,
                                                                            ExamQuestion.active.is_(True))) or 0
    out = []
    if active < exam.question_count:
        out.append(f"Only {active} active questions; the exam draws {exam.question_count}.")
    return out


def _learning_open(campaign: Campaign, at: datetime) -> bool:
    deadline = aware(campaign.learning_deadline)
    return campaign.status in ACTIVE_STATUSES and bool(deadline) and at <= deadline


def start_attempt(db: Session, campaign: Campaign, entry: Entry, course_slug: str, at: datetime) -> ExamAttempt:
    if not _learning_open(campaign, at):
        raise http(409, "The exam is not available now.")
    if entry.status in (EntryStatus.DISQUALIFIED, EntryStatus.WITHDRAWN):
        raise http(403, "This entry can't take the exam.")
    tracker = evaluate_entry(db, campaign, entry, at)
    if tracker["payment"]["state"] != "completed":
        raise http(409, "Your purchase must be verified before you can take the exam.")
    bundles = (entry.requirements_snapshot or {}).get("bundles") or {}
    if course_slug not in bundles.get(tracker["payment"]["courseSlug"], []):
        raise http(404, "There is no campaign exam for this course in your entry.")
    exam = db.scalar(select(Exam).where(Exam.campaign_id == campaign.id, Exam.course_slug == course_slug))
    if exam is None or exam.status is not ExamStatus.APPROVED:
        raise http(409, "This exam is not available yet.")
    attempts = list(db.scalars(select(ExamAttempt).where(ExamAttempt.exam_id == exam.id, ExamAttempt.entry_id == entry.id)))
    if any(a.passed for a in attempts):
        raise http(409, "You have already passed this exam.")
    for a in attempts:
        if a.status == "open":
            if at <= aware(a.expires_at):
                return a  # resume the sitting already in progress
            # Never submitted in time: it counts as an attempt scoring zero.
            a.status, a.score, a.passed, a.submitted_at = "expired", 0, False, aware(a.expires_at)
            a.max_score = db.scalar(select(func.coalesce(func.sum(ExamQuestion.points), 0))
                                    .where(ExamQuestion.id.in_([i["q"] for i in a.layout])))
    if len(attempts) >= exam.max_attempts:
        raise http(409, "You have used all your attempts.")
    pool = list(db.scalars(select(ExamQuestion).where(ExamQuestion.exam_id == exam.id, ExamQuestion.active.is_(True))))
    if len(pool) < exam.question_count:
        raise http(409, "This exam is not available yet.")
    chosen = _rng.sample(pool, exam.question_count)
    layout = []
    for q in chosen:
        order = list(range(len(q.options)))
        _rng.shuffle(order)
        layout.append({"q": q.id, "order": order})
    deadline = aware(campaign.learning_deadline)
    expires = at + timedelta(minutes=exam.time_limit_minutes)
    attempt = ExamAttempt(exam_id=exam.id, entry_id=entry.id, attempt_no=len(attempts) + 1, exam_version=exam.version,
                          layout=layout, pass_percent=exam.pass_percent, started_at=at,
                          expires_at=min(expires, deadline) if deadline else expires)
    try:
        with db.begin_nested():
            db.add(attempt)
            db.flush()
    except IntegrityError:
        raise http(409, "An attempt was just started. Please reload.") from None
    return attempt


def attempt_questions(db: Session, attempt: ExamAttempt) -> list[dict]:
    """The questions as the student sees them: shuffled options, NO correct answer."""
    by_id = {q.id: q for q in db.scalars(select(ExamQuestion).where(ExamQuestion.id.in_([i["q"] for i in attempt.layout])))}
    return [{"id": i["q"], "prompt": by_id[i["q"]].prompt, "options": [by_id[i["q"]].options[k] for k in i["order"]]}
            for i in attempt.layout if i["q"] in by_id]


def submit_attempt(db: Session, attempt: ExamAttempt, answers: dict[str, int], at: datetime) -> ExamAttempt:
    layout = {str(i["q"]): i["order"] for i in attempt.layout}
    for key, value in answers.items():
        if key not in layout or not isinstance(value, int) or not 0 <= value < len(layout[key]):
            raise http(422, "The answers don't match this exam.")
    late = at > aware(attempt.expires_at) + SUBMIT_GRACE
    # Claim the attempt atomically: a double submit (or two tabs) can grade it only once.
    claimed = db.execute(
        update(ExamAttempt).where(ExamAttempt.id == attempt.id, ExamAttempt.status == "open")
        .values(status="expired" if late else "submitted", submitted_at=at)
        .execution_options(synchronize_session=False)
    )
    if claimed.rowcount != 1:
        raise http(409, "This attempt has already been submitted.")
    db.refresh(attempt)
    questions = {q.id: q for q in db.scalars(select(ExamQuestion).where(ExamQuestion.id.in_([int(k) for k in layout])))}
    score = max_score = 0
    for key, order in layout.items():
        q = questions.get(int(key))
        if q is None:
            continue
        max_score += q.points
        chosen = answers.get(key)
        if not late and chosen is not None and order[chosen] == q.correct_index:
            score += q.points
    attempt.answers = {} if late else answers
    attempt.score, attempt.max_score = score, max_score
    attempt.passed = (not late) and max_score > 0 and score * 100 >= attempt.pass_percent * max_score
    return attempt
