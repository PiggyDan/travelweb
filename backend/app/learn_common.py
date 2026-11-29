"""Shared pieces for the Learn routers: student sessions, bank instructions, receipts, wire formats."""

import hashlib
from datetime import UTC, date, datetime, timedelta
from decimal import Decimal
from typing import Annotated

import jwt
from fastapi import Cookie, Depends, HTTPException, Response, UploadFile, status
from pydantic import StringConstraints
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.config import get_settings
from app.db import get_db
from app.learn_catalog import COURSES
from app.learn_models import Order, OrderEvent, OrderStatus, PaymentSubmission, Student
from app.schemas import ApiModel, UtcDatetime

STUDENT_COOKIE = "sl_student"
_settings = get_settings()

# Student tokens are signed with a key DERIVED from SECRET_KEY, and carry typ=student, so a student
# session can never be replayed as a staff session (staff tokens use SECRET_KEY itself) or vice versa.
_STUDENT_KEY = hashlib.sha256(f"{_settings.secret_key}|steppeum-learn-student".encode()).hexdigest()

Text120 = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=120)]
OptText120 = Annotated[str, StringConstraints(strip_whitespace=True, max_length=120)] | None
Note = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=2000)]
Password = Annotated[str, StringConstraints(min_length=10, max_length=200)]


def now() -> datetime:
    return datetime.now(UTC)


# --- Sessions ------------------------------------------------------------------------------------


def create_student_token(student: Student) -> str:
    expires = now() + timedelta(days=_settings.student_session_days)
    return jwt.encode(
        {"sub": str(student.id), "sv": student.session_version, "typ": "student", "exp": expires},
        _STUDENT_KEY,
        algorithm="HS256",
    )


def set_student_cookie(response: Response, student: Student) -> None:
    response.set_cookie(
        STUDENT_COOKIE,
        create_student_token(student),
        max_age=_settings.student_session_days * 86400,
        httponly=True,
        secure=_settings.cookie_secure,
        samesite="lax",
        path="/",
    )


def clear_student_cookie(response: Response) -> None:
    response.delete_cookie(STUDENT_COOKIE, path="/", secure=_settings.cookie_secure, httponly=True, samesite="lax")


def optional_student(sl_student: str | None = Cookie(default=None), db: Session = Depends(get_db)) -> Student | None:
    if not sl_student:
        return None
    try:
        payload = jwt.decode(sl_student, _STUDENT_KEY, algorithms=["HS256"])
        if payload.get("typ") != "student":
            return None
        student = db.get(Student, int(payload["sub"]))
        version = int(payload.get("sv", 0))
    except (jwt.PyJWTError, KeyError, ValueError, TypeError):
        return None
    if student is None or student.session_version != version:
        return None
    return student


def current_student(student: Student | None = Depends(optional_student)) -> Student:
    if student is None:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Please sign in.")
    return student


# --- Bank accounts -------------------------------------------------------------------------------


class BankAccount(ApiModel):
    currency: str
    bank_name: str | None = None
    account_number: str | None = None
    iban: str | None = None
    # None = not configured yet. The UI shows it as "awaiting configuration", never a guess.
    account_holder: str | None = None
    swift: str | None = None


def _clean(value: str | None) -> str | None:
    value = (value or "").strip()
    return value or None


def bank_account(currency: str) -> BankAccount | None:
    """The configured account for a currency, or None if it isn't configured (then it can't be used)."""
    s = get_settings()
    if currency == "USD":
        iban = _clean(s.learn_bank_usd_iban)
        if not iban:
            return None
        return BankAccount(
            currency="USD", bank_name=_clean(s.learn_bank_usd_name), iban=iban.replace(" ", ""),
            account_holder=_clean(s.learn_bank_usd_holder), swift=_clean(s.learn_bank_usd_swift),
        )
    if currency == "MNT":
        account, iban = _clean(s.learn_bank_mnt_account), _clean(s.learn_bank_mnt_iban)
        if not account and not iban:
            return None
        return BankAccount(
            currency="MNT", bank_name=_clean(s.learn_bank_mnt_name), account_number=account,
            iban=iban.replace(" ", "") if iban else None, account_holder=_clean(s.learn_bank_mnt_holder),
        )
    return None


def course_or_404(slug: str):
    course = COURSES.get(slug)
    if course is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "This course can't be bought yet.")
    return course


# --- Receipts ------------------------------------------------------------------------------------

# Vercel caps a request body at 4.5 MB, so receipts stay comfortably under that.
RECEIPT_MAX_BYTES = 3 * 1024 * 1024
_SIGNATURES = {
    b"\x89PNG\r\n\x1a\n": "image/png",
    b"\xff\xd8\xff": "image/jpeg",
    b"RIFF": "image/webp",
    b"%PDF-": "application/pdf",
}


async def read_receipt(file: UploadFile) -> tuple[bytes, str, str]:
    """Returns (bytes, content type, sha256). Trusts the bytes, never the name or browser type."""
    data = await file.read(RECEIPT_MAX_BYTES + 1)
    if len(data) > RECEIPT_MAX_BYTES:
        raise HTTPException(status.HTTP_413_REQUEST_ENTITY_TOO_LARGE, "Please upload a file under 3 MB.")
    if not data:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, "The file is empty.")
    content_type = next((t for sig, t in _SIGNATURES.items() if data.startswith(sig)), None)
    if content_type == "image/webp" and data[8:12] != b"WEBP":
        content_type = None
    if content_type is None:
        raise HTTPException(status.HTTP_415_UNSUPPORTED_MEDIA_TYPE, "Upload a PNG, JPEG, WebP image or a PDF.")
    return data, content_type, hashlib.sha256(data).hexdigest()


def receipt_response(data: bytes, content_type: str) -> Response:
    return Response(
        data,
        media_type=content_type,
        headers={
            "Cache-Control": "private, no-store",
            "X-Content-Type-Options": "nosniff",
            # Shown inline, but sandboxed: a crafted PDF/image can't run script on our origin.
            "Content-Security-Policy": "sandbox; default-src 'none'; img-src 'self' data:; style-src 'unsafe-inline'",
            # Browsers won't render a PDF under a sandbox CSP, so PDFs download instead.
            "Content-Disposition": "attachment; filename=receipt.pdf" if content_type == "application/pdf" else "inline",
        },
    )


def reference_key(value: str) -> str:
    return "".join(value.split()).upper()[:120]


# --- Wire formats --------------------------------------------------------------------------------


class SubmissionOut(ApiModel):
    id: int
    transfer_reference: str
    payer_name: str | None = None
    paid_on: date | None = None
    note: str | None = None
    has_receipt: bool
    created_at: UtcDatetime


class EventOut(ApiModel):
    id: int
    kind: str
    from_status: str | None = None
    to_status: str | None = None
    body: str | None = None
    internal: bool = False
    actor_type: str
    actor_name: str | None = None
    created_at: UtcDatetime


class OrderSummary(ApiModel):
    reference: str
    course_slug: str
    course_title: str
    amount: Decimal
    currency: str
    status: OrderStatus
    created_at: UtcDatetime
    updated_at: UtcDatetime
    submitted_at: UtcDatetime | None = None
    decided_at: UtcDatetime | None = None
    rejection_reason: str | None = None


def order_summary(order: Order) -> OrderSummary:
    return OrderSummary.model_validate(order)


def add_event(
    db: Session,
    order: Order,
    kind: str,
    *,
    actor_type: str,
    actor_id: int | None = None,
    actor_name: str | None = None,
    from_status: OrderStatus | None = None,
    to_status: OrderStatus | None = None,
    body: str | None = None,
    internal: bool = False,
) -> None:
    db.add(
        OrderEvent(
            order_id=order.id, kind=kind, actor_type=actor_type, actor_id=actor_id, actor_name=actor_name,
            from_status=from_status.value if from_status else None, to_status=to_status.value if to_status else None,
            body=body, internal=internal,
        )
    )


def duplicates_for(db: Session, submission: PaymentSubmission) -> list[str]:
    """Order references of OTHER submissions with the same transfer reference or the same receipt file."""
    refs: set[str] = set()
    q = select(PaymentSubmission.id, Order.reference).join(Order, Order.id == PaymentSubmission.order_id).where(
        PaymentSubmission.id != submission.id
    )
    for _, ref in db.execute(q.where(PaymentSubmission.transfer_reference_key == submission.transfer_reference_key)):
        refs.add(ref)
    if submission.receipt_sha256:
        for _, ref in db.execute(q.where(PaymentSubmission.receipt_sha256 == submission.receipt_sha256)):
            refs.add(ref)
    return sorted(refs)
