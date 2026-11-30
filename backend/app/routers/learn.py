"""STEPPEUM Learn student API: accounts, orders, payment submissions, access, progress, notifications.

Nothing in this router can grant course access. Access comes only from an Enrollment row, which only
the staff approval endpoint (app/routers/hub_learn.py) or a Polar-confirmed card payment
(app/routers/learn_card.py) creates.
"""

import secrets
from datetime import date, timedelta
from typing import Literal

from fastapi import APIRouter, BackgroundTasks, Depends, File, Form, HTTPException, Request, Response, UploadFile, status
from pydantic import EmailStr
from sqlalchemy import func, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.audit import client_ip, notify
from app.auth_models import STUDENT, StudentResetToken
from app.config import get_settings
from app.login_security import queue_new_device_alert, queue_password_changed, register_device, sha256
from app.mailer import send_email
from app.db import get_db
from app.learn_common import (
    BankAccount,
    EventOut,
    OptText120,
    OrderSummary,
    Password,
    SubmissionOut,
    Text120,
    add_event,
    bank_account,
    clear_student_cookie,
    course_or_404,
    current_student,
    now,
    optional_student,
    order_summary,
    read_receipt,
    receipt_response,
    reference_key,
    set_student_cookie,
)
from app.learn_catalog import granted_courses
from app.polar import POLAR_PRODUCTS, card_enabled
from app.prices import course_prices
from app.learn_models import (
    OPEN_STATUSES,
    Enrollment,
    LessonProgress,
    LoginAttempt,
    Order,
    OrderEvent,
    OrderStatus,
    PaymentSubmission,
    Receipt,
    Student,
    StudentNotification,
)
from app.models import AdminUser
from app.schemas import ApiModel, UtcDatetime
from app.security import hash_password, new_reference, verify_password

router = APIRouter(prefix="/api/learn", tags=["learn"])

_DUMMY_HASH = hash_password("timing-equaliser-not-a-real-password")
_LOGIN_WINDOW = timedelta(minutes=15)
_LOGIN_MAX_FAILURES = 8
_REGISTRATIONS_PER_IP_PER_HOUR = 30
_MAX_SUBMISSIONS_PER_ORDER = 5
_MAX_OPEN_ORDERS = 5


class Ok(ApiModel):
    ok: bool = True


# --- Accounts ------------------------------------------------------------------------------------


class StudentOut(ApiModel):
    id: int
    name: str
    email: str
    locale: str
    created_at: UtcDatetime


class MeOut(ApiModel):
    student: StudentOut
    enrollments: list[str]
    unread_notifications: int


class RegisterIn(ApiModel):
    name: Text120
    email: EmailStr
    password: Password
    locale: Literal["en", "mn"] = "en"


class LoginIn(ApiModel):
    email: EmailStr
    password: str


class ProfileIn(ApiModel):
    name: Text120 | None = None
    locale: Literal["en", "mn"] | None = None


class PasswordIn(ApiModel):
    current_password: str
    new_password: Password


def _enrolled_slugs(db: Session, student: Student) -> list[str]:
    return list(db.scalars(select(Enrollment.course_slug).where(Enrollment.student_id == student.id)))


def _me(db: Session, student: Student) -> MeOut:
    unread = db.scalar(
        select(func.count()).select_from(StudentNotification).where(
            StudentNotification.student_id == student.id, StudentNotification.read_at.is_(None)
        )
    )
    return MeOut(
        student=StudentOut.model_validate(student), enrollments=_enrolled_slugs(db, student), unread_notifications=unread or 0
    )


@router.post("/register", response_model=MeOut, status_code=status.HTTP_201_CREATED)
def register(payload: RegisterIn, request: Request, response: Response, db: Session = Depends(get_db)) -> MeOut:
    ip = client_ip(request)
    if ip:
        recent = db.scalar(
            select(func.count()).select_from(Student).where(
                Student.created_ip == ip, Student.created_at >= now() - timedelta(hours=1)
            )
        )
        if (recent or 0) >= _REGISTRATIONS_PER_IP_PER_HOUR:
            raise HTTPException(status.HTTP_429_TOO_MANY_REQUESTS, "Too many new accounts from this network. Try again later.")
    email = str(payload.email).strip().lower()
    if db.scalar(select(Student.id).where(func.lower(Student.email) == email)):
        raise HTTPException(status.HTTP_409_CONFLICT, "An account with this email already exists. Please sign in.")
    student = Student(
        email=email, name=payload.name, password_hash=hash_password(payload.password), locale=payload.locale,
        created_ip=ip, last_login_at=now(),
    )
    db.add(student)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status.HTTP_409_CONFLICT, "An account with this email already exists. Please sign in.") from None
    register_device(db, STUDENT, student.id, request, response)  # the browser they signed up on is their baseline
    db.commit()
    set_student_cookie(response, student)
    return _me(db, student)


@router.post("/login", response_model=MeOut)
def login(payload: LoginIn, request: Request, response: Response, background: BackgroundTasks,
          db: Session = Depends(get_db)) -> MeOut:
    email = str(payload.email).strip().lower()
    ip = client_ip(request)
    since = now() - _LOGIN_WINDOW
    q = select(func.count()).select_from(LoginAttempt).where(LoginAttempt.created_at >= since)
    by_account = db.scalar(q.where(LoginAttempt.identifier == email)) or 0
    by_ip = (db.scalar(q.where(LoginAttempt.ip == ip)) or 0) if ip else 0
    if max(by_account, by_ip // 3) >= _LOGIN_MAX_FAILURES:
        raise HTTPException(status.HTTP_429_TOO_MANY_REQUESTS, "Too many attempts. Please wait 15 minutes and try again.")
    student = db.scalar(select(Student).where(func.lower(Student.email) == email))
    ok = verify_password(student.password_hash if student else _DUMMY_HASH, payload.password)
    if not ok or student is None:
        db.add(LoginAttempt(identifier=email, ip=ip))
        db.commit()
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Wrong email or password.")
    student.last_login_at = now()
    if register_device(db, STUDENT, student.id, request, response):
        queue_new_device_alert(background, email=student.email, name=student.name, request=request, audience="student",
                               locale=student.locale)
    db.commit()
    set_student_cookie(response, student)
    return _me(db, student)


@router.post("/logout", response_model=Ok)
def logout(response: Response) -> Ok:
    clear_student_cookie(response)
    return Ok()


@router.get("/me", response_model=MeOut)
def me(student: Student = Depends(current_student), db: Session = Depends(get_db)) -> MeOut:
    return _me(db, student)


@router.patch("/me", response_model=MeOut)
def update_me(payload: ProfileIn, student: Student = Depends(current_student), db: Session = Depends(get_db)) -> MeOut:
    if payload.name is not None:
        student.name = payload.name
    if payload.locale is not None:
        student.locale = payload.locale
    db.commit()
    return _me(db, student)


@router.post("/me/password", response_model=Ok)
def change_password(
    payload: PasswordIn, response: Response, background: BackgroundTasks, student: Student = Depends(current_student),
    db: Session = Depends(get_db),
) -> Ok:
    if not verify_password(student.password_hash, payload.current_password):
        raise HTTPException(status.HTTP_400_BAD_REQUEST, "Your current password is wrong.")
    student.password_hash = hash_password(payload.new_password)
    student.session_version += 1  # signs out every other device
    db.commit()
    set_student_cookie(response, student)
    queue_password_changed(background, email=student.email, name=student.name, locale=student.locale)
    return Ok()


# --- Forgot password ------------------------------------------------------------------------------

_RESET_MINUTES = 30


class ForgotIn(ApiModel):
    email: EmailStr
    locale: Literal["en", "mn"] = "en"


class ResetIn(ApiModel):
    token: str
    new_password: Password


@router.post("/password/forgot", response_model=Ok)
def forgot_password(payload: ForgotIn, request: Request, background: BackgroundTasks, db: Session = Depends(get_db)) -> Ok:
    """Always answers the same way, so it never reveals whether an address has an account."""
    email = str(payload.email).strip().lower()
    ip = client_ip(request)
    hour_ago = now() - timedelta(hours=1)
    student = db.scalar(select(Student).where(func.lower(Student.email) == email))
    by_ip = (db.scalar(select(func.count()).select_from(StudentResetToken).where(
        StudentResetToken.ip == ip, StudentResetToken.created_at >= hour_ago)) or 0) if ip else 0
    if student is None or by_ip >= 10:
        return Ok()
    by_account = db.scalar(select(func.count()).select_from(StudentResetToken).where(
        StudentResetToken.student_id == student.id, StudentResetToken.created_at >= hour_ago)) or 0
    if by_account >= 3:
        return Ok()
    token = secrets.token_urlsafe(32)
    db.add(StudentResetToken(token_hash=sha256(token), student_id=student.id, ip=ip,
                             expires_at=now() + timedelta(minutes=_RESET_MINUTES)))
    db.commit()
    locale = student.locale if student.locale in ("en", "mn") else payload.locale
    link = f"{get_settings().learn_site_url.rstrip('/')}/{locale}/reset-password?token={token}"
    if locale == "mn":
        background.add_task(send_email, student.email, student.name, "STEPPEUM Learn нууц үгээ шинэчлэх", [
            f"Сайн байна уу, {student.name},",
            f"Нууц үгээ шинэчлэх хүсэлт ирлээ. Доорх холбоос {_RESET_MINUTES} минутын турш нэг удаа ажиллана.",
            "Хэрэв та хүсэлт гаргаагүй бол энэ имэйлийг үл тоомсорлож болно — таны нууц үг өөрчлөгдөхгүй.",
        ], button=("Шинэ нууц үг тохируулах", link))
    else:
        background.add_task(send_email, student.email, student.name, "Reset your STEPPEUM Learn password", [
            f"Hi {student.name},",
            f"Someone asked to reset your password. The link below works once, for {_RESET_MINUTES} minutes.",
            "If you didn't ask, you can ignore this email — your password won't change.",
        ], button=("Set a new password", link))
    return Ok()


@router.post("/password/reset", response_model=Ok)
def reset_password(payload: ResetIn, background: BackgroundTasks, db: Session = Depends(get_db)) -> Ok:
    row = db.scalar(select(StudentResetToken).where(StudentResetToken.token_hash == sha256(payload.token)))
    expires = row.expires_at if row is None or row.expires_at.tzinfo else row.expires_at.replace(tzinfo=now().tzinfo)
    if row is None or row.used_at is not None or expires < now():
        raise HTTPException(status.HTTP_410_GONE, "This reset link has expired or was already used. Ask for a new one.")
    student = db.get(Student, row.student_id)
    if student is None:
        raise HTTPException(status.HTTP_410_GONE, "This reset link has expired or was already used. Ask for a new one.")
    student.password_hash = hash_password(payload.new_password)
    student.session_version += 1  # signs out every device
    for other in db.scalars(select(StudentResetToken).where(StudentResetToken.student_id == student.id,
                                                             StudentResetToken.used_at.is_(None))):
        other.used_at = now()
    db.commit()
    queue_password_changed(background, email=student.email, name=student.name, locale=student.locale)
    return Ok()


# --- Access --------------------------------------------------------------------------------------


class AccessOut(ApiModel):
    signed_in: bool
    enrolled: bool


@router.get("/access/{course_slug}", response_model=AccessOut)
def access(course_slug: str, student: Student | None = Depends(optional_student), db: Session = Depends(get_db)) -> AccessOut:
    if student is None:
        return AccessOut(signed_in=False, enrolled=False)
    enrolled = db.scalar(
        select(Enrollment.id).where(Enrollment.student_id == student.id, Enrollment.course_slug == course_slug)
    )
    return AccessOut(signed_in=True, enrolled=enrolled is not None)


# --- Payment options -----------------------------------------------------------------------------


class PaymentOption(ApiModel):
    currency: str
    amount: str
    available: bool


class PaymentOptionsOut(ApiModel):
    course_slug: str
    options: list[PaymentOption]
    # Pay by card through Polar (app/routers/learn_card.py).
    card: bool = False


@router.get("/courses/{course_slug}/payment-options", response_model=PaymentOptionsOut)
def payment_options(course_slug: str, db: Session = Depends(get_db)) -> PaymentOptionsOut:
    """Which currencies can be used. Deliberately no bank details here: those go only to the owner
    of an order, with that order's reference."""
    course = course_or_404(course_slug)
    return PaymentOptionsOut(
        course_slug=course.slug,
        options=[
            PaymentOption(currency=cur, amount=str(amount), available=bank_account(cur) is not None)
            for cur, amount in course_prices(db, course).items()
        ],
        card=card_enabled() and "USD" in course.prices and course.slug in POLAR_PRODUCTS,
    )


# --- Orders --------------------------------------------------------------------------------------


class OrderIn(ApiModel):
    course_slug: str
    currency: Literal["USD", "MNT"]


class OrderDetail(OrderSummary):
    bank: BankAccount | None = None
    submissions: list[SubmissionOut]
    events: list[EventOut]
    can_submit: bool
    can_cancel: bool


def _owned_order(db: Session, student: Student, reference: str) -> Order:
    order = db.scalar(select(Order).where(Order.reference == reference.upper(), Order.student_id == student.id))
    if order is None:
        # Same answer whether it doesn't exist or belongs to someone else.
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Order not found.")
    return order


def _detail(db: Session, order: Order) -> OrderDetail:
    events = db.scalars(
        select(OrderEvent).where(OrderEvent.order_id == order.id, OrderEvent.internal.is_(False)).order_by(OrderEvent.created_at)
    )
    base = order_summary(order).model_dump()
    return OrderDetail(
        **base,
        bank=bank_account(order.currency),
        submissions=[SubmissionOut.model_validate(s) for s in order.submissions],
        events=[EventOut.model_validate(e) for e in events],
        can_submit=order.status in (OrderStatus.pending_payment, OrderStatus.payment_submitted)
        and len(order.submissions) < _MAX_SUBMISSIONS_PER_ORDER,
        can_cancel=order.status in (OrderStatus.pending_payment, OrderStatus.payment_submitted),
    )


def _new_order_reference(db: Session) -> str:
    for _ in range(10):
        ref = new_reference("SL")
        if not db.scalar(select(Order.id).where(Order.reference == ref)):
            return ref
    raise HTTPException(status.HTTP_503_SERVICE_UNAVAILABLE, "Please try again.")


@router.post("/orders", response_model=OrderDetail, status_code=status.HTTP_201_CREATED)
def create_order(payload: OrderIn, student: Student = Depends(current_student), db: Session = Depends(get_db)) -> OrderDetail:
    course = course_or_404(payload.course_slug)
    prices = course_prices(db, course)
    if payload.currency not in prices:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, "This currency isn't offered for this course.")
    if bank_account(payload.currency) is None:
        raise HTTPException(status.HTTP_409_CONFLICT, f"Payment in {payload.currency} isn't available yet.")
    owned = set(db.scalars(select(Enrollment.course_slug).where(Enrollment.student_id == student.id)))
    if set(granted_courses(course.slug)) <= owned:
        raise HTTPException(status.HTTP_409_CONFLICT, "You're already enrolled in this course.")

    # One open order per course: placing it again returns the same order instead of a duplicate.
    existing = db.scalar(
        select(Order).where(
            Order.student_id == student.id, Order.course_slug == course.slug, Order.status.in_(OPEN_STATUSES)
        )
    )
    if existing is not None:
        if existing.currency != payload.currency and existing.status is OrderStatus.pending_payment:
            # Nothing has been paid yet, so switching currency is safe; the reference stays the same.
            existing.currency, existing.amount = payload.currency, prices[payload.currency]
            add_event(db, existing, "currency", actor_type="student", actor_id=student.id, actor_name=student.name,
                      body=f"Currency changed to {payload.currency}")
            db.commit()
        return _detail(db, existing)

    open_count = db.scalar(
        select(func.count()).select_from(Order).where(Order.student_id == student.id, Order.status.in_(OPEN_STATUSES))
    )
    if (open_count or 0) >= _MAX_OPEN_ORDERS:
        raise HTTPException(status.HTTP_429_TOO_MANY_REQUESTS, "You have too many open orders.")

    order = Order(
        reference=_new_order_reference(db), student_id=student.id, course_slug=course.slug, course_title=course.title,
        amount=prices[payload.currency], currency=payload.currency, status=OrderStatus.pending_payment,
    )
    db.add(order)
    db.flush()
    add_event(db, order, "status", actor_type="student", actor_id=student.id, actor_name=student.name,
              to_status=OrderStatus.pending_payment, body="Order placed")
    db.commit()
    db.refresh(order)
    return _detail(db, order)


@router.get("/orders", response_model=list[OrderSummary])
def list_orders(student: Student = Depends(current_student), db: Session = Depends(get_db)) -> list[OrderSummary]:
    orders = db.scalars(select(Order).where(Order.student_id == student.id).order_by(Order.created_at.desc()))
    return [order_summary(o) for o in orders]


@router.get("/orders/{reference}", response_model=OrderDetail)
def get_order(reference: str, student: Student = Depends(current_student), db: Session = Depends(get_db)) -> OrderDetail:
    return _detail(db, _owned_order(db, student, reference))


@router.post("/orders/{reference}/payment", response_model=OrderDetail)
async def submit_payment(
    reference: str,
    transfer_reference: str = Form(..., min_length=2, max_length=120),
    payer_name: str | None = Form(None, max_length=120),
    paid_on: date | None = Form(None),
    note: str | None = Form(None, max_length=2000),
    receipt: UploadFile | None = File(None),
    student: Student = Depends(current_student),
    db: Session = Depends(get_db),
) -> OrderDetail:
    """The customer tells us they paid. Moves the order to Payment Submitted; grants nothing."""
    order = _owned_order(db, student, reference)
    if order.status not in (OrderStatus.pending_payment, OrderStatus.payment_submitted):
        raise HTTPException(status.HTTP_409_CONFLICT, "This order can't take a payment submission any more.")
    if len(order.submissions) >= _MAX_SUBMISSIONS_PER_ORDER:
        raise HTTPException(status.HTTP_429_TOO_MANY_REQUESTS, "This order already has the maximum number of submissions.")
    transfer_reference = transfer_reference.strip()
    key = reference_key(transfer_reference)
    if len(key) < 2:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, "Enter the transfer reference.")
    if any(s.transfer_reference_key == key for s in order.submissions):
        raise HTTPException(status.HTTP_409_CONFLICT, "You've already submitted this transfer reference for this order.")
    if paid_on is not None and (paid_on > date.today() + timedelta(days=1) or paid_on < date.today() - timedelta(days=365)):
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, "Check the payment date.")

    data = content_type = digest = None
    if receipt is not None and receipt.filename:
        data, content_type, digest = await read_receipt(receipt)
        if any(s.receipt_sha256 == digest for s in order.submissions):
            raise HTTPException(status.HTTP_409_CONFLICT, "You've already uploaded this receipt for this order.")

    submission = PaymentSubmission(
        order_id=order.id, transfer_reference=transfer_reference, transfer_reference_key=key,
        payer_name=(payer_name or "").strip() or None, paid_on=paid_on, note=(note or "").strip() or None,
        has_receipt=data is not None, receipt_sha256=digest,
    )
    db.add(submission)
    db.flush()
    if data is not None:
        db.add(Receipt(submission_id=submission.id, content_type=content_type, size=len(data), data=data))
    previous = order.status
    order.status = OrderStatus.payment_submitted
    order.submitted_at = now()
    add_event(db, order, "submission", actor_type="student", actor_id=student.id, actor_name=student.name,
              from_status=previous, to_status=OrderStatus.payment_submitted,
              body=f"Payment details submitted (reference {transfer_reference[:60]})" + (" with receipt" if data else ""))
    _notify_staff(db, order, student)
    db.commit()
    db.refresh(order)
    return _detail(db, order)


def _notify_staff(db: Session, order: Order, student: Student) -> None:
    """Tells staff who can approve payments that a submission is waiting (Business Hub notification)."""
    from app.rbac import load_staff  # imported late: rbac pulls in the hub models

    for user in db.scalars(select(AdminUser)):
        staff = load_staff(db, user)
        if staff.can("education.approve") and (staff.profile is None or staff.profile.status.value == "active"):
            notify(db, user.id, "education.payment", f"Payment submitted for {order.reference}",
                   body=f"{student.name} · {order.course_title} · {order.amount} {order.currency}",
                   link=f"/admin/education?order={order.reference}")


@router.post("/orders/{reference}/cancel", response_model=OrderDetail)
def cancel_order(reference: str, student: Student = Depends(current_student), db: Session = Depends(get_db)) -> OrderDetail:
    order = _owned_order(db, student, reference)
    if order.status not in (OrderStatus.pending_payment, OrderStatus.payment_submitted):
        raise HTTPException(status.HTTP_409_CONFLICT, "This order can't be cancelled now.")
    previous = order.status
    order.status, order.cancelled_by = OrderStatus.cancelled, "student"
    add_event(db, order, "status", actor_type="student", actor_id=student.id, actor_name=student.name,
              from_status=previous, to_status=OrderStatus.cancelled, body="Cancelled by the customer")
    db.commit()
    return _detail(db, order)


@router.get("/orders/{reference}/submissions/{submission_id}/receipt")
def own_receipt(
    reference: str, submission_id: int, student: Student = Depends(current_student), db: Session = Depends(get_db)
) -> Response:
    order = _owned_order(db, student, reference)
    row = db.get(Receipt, submission_id)
    if row is None or not any(s.id == submission_id for s in order.submissions):
        raise HTTPException(status.HTTP_404_NOT_FOUND, "No receipt.")
    return receipt_response(row.data, row.content_type)


# --- Progress ------------------------------------------------------------------------------------


class ProgressItem(ApiModel):
    course_slug: str
    lesson_slug: str
    completed_at: UtcDatetime | None = None
    quiz_score: int | None = None
    quiz_total: int | None = None


class ProgressIn(ApiModel):
    course_slug: Text120
    lesson_slug: Text120
    completed: bool | None = None
    quiz_score: int | None = None
    quiz_total: int | None = None


_MAX_PROGRESS_ROWS = 2000


@router.get("/progress", response_model=list[ProgressItem])
def progress(student: Student = Depends(current_student), db: Session = Depends(get_db)) -> list[ProgressItem]:
    rows = db.scalars(select(LessonProgress).where(LessonProgress.student_id == student.id))
    return [ProgressItem.model_validate(r) for r in rows]


@router.put("/progress", response_model=ProgressItem)
def save_progress(payload: ProgressIn, student: Student = Depends(current_student), db: Session = Depends(get_db)) -> ProgressItem:
    if payload.quiz_score is not None or payload.quiz_total is not None:
        if payload.quiz_score is None or payload.quiz_total is None or not 0 <= payload.quiz_score <= payload.quiz_total <= 100:
            raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, "Invalid quiz score.")
    row = db.scalar(
        select(LessonProgress).where(
            LessonProgress.student_id == student.id,
            LessonProgress.course_slug == payload.course_slug,
            LessonProgress.lesson_slug == payload.lesson_slug,
        )
    )
    if row is None:
        count = db.scalar(select(func.count()).select_from(LessonProgress).where(LessonProgress.student_id == student.id))
        if (count or 0) >= _MAX_PROGRESS_ROWS:
            raise HTTPException(status.HTTP_429_TOO_MANY_REQUESTS, "Too many progress entries.")
        row = LessonProgress(student_id=student.id, course_slug=payload.course_slug, lesson_slug=payload.lesson_slug)
        db.add(row)
    if payload.completed is not None:
        row.completed_at = now() if payload.completed else None
    if payload.quiz_score is not None:
        # Keep the best result for the same quiz.
        if row.quiz_total != payload.quiz_total or row.quiz_score is None or payload.quiz_score > row.quiz_score:
            row.quiz_score, row.quiz_total = payload.quiz_score, payload.quiz_total
    row.updated_at = now()
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status.HTTP_409_CONFLICT, "Please try again.") from None
    return ProgressItem.model_validate(row)


@router.delete("/progress", response_model=Ok)
def reset_progress(student: Student = Depends(current_student), db: Session = Depends(get_db)) -> Ok:
    for row in db.scalars(select(LessonProgress).where(LessonProgress.student_id == student.id)):
        db.delete(row)
    db.commit()
    return Ok()


# --- Notifications -------------------------------------------------------------------------------


class NotificationOut(ApiModel):
    id: int
    kind: str
    title_en: str
    title_mn: str
    body: str | None = None
    link: str | None = None
    read_at: UtcDatetime | None = None
    created_at: UtcDatetime


@router.get("/notifications", response_model=list[NotificationOut])
def notifications(student: Student = Depends(current_student), db: Session = Depends(get_db)) -> list[NotificationOut]:
    rows = db.scalars(
        select(StudentNotification).where(StudentNotification.student_id == student.id)
        .order_by(StudentNotification.created_at.desc()).limit(50)
    )
    return [NotificationOut.model_validate(r) for r in rows]


@router.post("/notifications/read", response_model=Ok)
def mark_read(student: Student = Depends(current_student), db: Session = Depends(get_db)) -> Ok:
    for row in db.scalars(
        select(StudentNotification).where(StudentNotification.student_id == student.id, StudentNotification.read_at.is_(None))
    ):
        row.read_at = now()
    db.commit()
    return Ok()
