"""STEPPEUM Learn: student accounts, course orders, manual bank-transfer payments, enrollments, progress.

Every table here is NEW and prefixed `learn_`. Nothing existing is altered, so
`Base.metadata.create_all()` adds them to the live database without touching its data.

Payment rule: a course is unlocked ONLY by an enrollment row, and an enrollment row is created ONLY
when a staff member with `education.approve` approves a bank-transfer order (app/routers/hub_learn.py),
or when Polar itself confirms a card payment (app/routers/learn_card.py: its signed webhook, or our
server-to-server lookup). Creating an order, submitting a reference or uploading a receipt never grants access.
"""

import enum
from datetime import date, datetime
from decimal import Decimal

from sqlalchemy import (
    Boolean,
    Date,
    DateTime,
    Enum,
    ForeignKey,
    Index,
    Integer,
    LargeBinary,
    Numeric,
    String,
    Text,
    UniqueConstraint,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db import Base
from app.models import utcnow


def _enum(cls: type[enum.Enum], length: int = 24) -> Enum:
    return Enum(cls, native_enum=False, length=length, validate_strings=True)


class Student(Base):
    __tablename__ = "learn_students"

    id: Mapped[int] = mapped_column(primary_key=True)
    email: Mapped[str] = mapped_column(String(254), unique=True, index=True)
    name: Mapped[str] = mapped_column(String(120))
    password_hash: Mapped[str] = mapped_column(String(255))
    locale: Mapped[str] = mapped_column(String(5), default="en")
    # Bumped on password change: every older session token stops working.
    session_version: Mapped[int] = mapped_column(Integer, default=1)
    created_ip: Mapped[str | None] = mapped_column(String(64), index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    last_login_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))


class LoginAttempt(Base):
    """Failed student sign-ins, for rate limiting. Kept apart from the staff audit log."""

    __tablename__ = "learn_login_failures"

    id: Mapped[int] = mapped_column(primary_key=True)
    identifier: Mapped[str] = mapped_column(String(254), index=True)
    ip: Mapped[str | None] = mapped_column(String(64), index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, index=True)


class OrderStatus(str, enum.Enum):
    pending_payment = "pending_payment"  # order placed, waiting for the customer's transfer
    payment_submitted = "payment_submitted"  # customer says they paid (reference / receipt)
    under_verification = "under_verification"  # staff are checking the bank statement
    paid = "paid"  # staff confirmed the money arrived; course unlocked
    rejected = "rejected"  # staff could not confirm the payment
    cancelled = "cancelled"


OPEN_STATUSES = (OrderStatus.pending_payment, OrderStatus.payment_submitted, OrderStatus.under_verification)


class Order(Base):
    __tablename__ = "learn_orders"
    __table_args__ = (Index("ix_learn_orders_student_course", "student_id", "course_slug"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    # What the customer writes in the transfer description, e.g. SL-7KQ2PD.
    reference: Mapped[str] = mapped_column(String(16), unique=True, index=True)
    student_id: Mapped[int] = mapped_column(ForeignKey("learn_students.id", ondelete="CASCADE"), index=True)
    course_slug: Mapped[str] = mapped_column(String(80), index=True)
    course_title: Mapped[str] = mapped_column(String(200))
    # Fixed when the order is placed, from the server's price list; never from the browser.
    amount: Mapped[Decimal] = mapped_column(Numeric(12, 2))
    currency: Mapped[str] = mapped_column(String(3))
    status: Mapped[OrderStatus] = mapped_column(_enum(OrderStatus), default=OrderStatus.pending_payment, index=True)

    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, index=True)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)
    submitted_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))

    # Who verified (approved or rejected) and when.
    decided_by_id: Mapped[int | None] = mapped_column(ForeignKey("admin_users.id", ondelete="SET NULL"))
    decided_by_name: Mapped[str | None] = mapped_column(String(120))
    decided_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    rejection_reason: Mapped[str | None] = mapped_column(Text)
    cancelled_by: Mapped[str | None] = mapped_column(String(16))  # "student" | "staff"

    student: Mapped[Student] = relationship()
    submissions: Mapped[list["PaymentSubmission"]] = relationship(
        back_populates="order", order_by="PaymentSubmission.created_at", cascade="all, delete-orphan"
    )


class PaymentSubmission(Base):
    """The customer's claim that they paid. Evidence for staff; it grants nothing by itself."""

    __tablename__ = "learn_payment_submissions"

    id: Mapped[int] = mapped_column(primary_key=True)
    order_id: Mapped[int] = mapped_column(ForeignKey("learn_orders.id", ondelete="CASCADE"), index=True)
    transfer_reference: Mapped[str] = mapped_column(String(120))
    # Upper-cased with spaces removed, for duplicate detection across orders.
    transfer_reference_key: Mapped[str] = mapped_column(String(120), index=True)
    payer_name: Mapped[str | None] = mapped_column(String(120))
    paid_on: Mapped[date | None] = mapped_column(Date)
    note: Mapped[str | None] = mapped_column(Text)
    has_receipt: Mapped[bool] = mapped_column(Boolean, default=False)
    receipt_sha256: Mapped[str | None] = mapped_column(String(64), index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)

    order: Mapped[Order] = relationship(back_populates="submissions")


class Receipt(Base):
    """Uploaded receipt bytes. Served only to staff with `education.view` and to the order's owner."""

    __tablename__ = "learn_receipts"

    submission_id: Mapped[int] = mapped_column(
        ForeignKey("learn_payment_submissions.id", ondelete="CASCADE"), primary_key=True
    )
    content_type: Mapped[str] = mapped_column(String(32))
    size: Mapped[int] = mapped_column(Integer)
    data: Mapped[bytes] = mapped_column(LargeBinary)


class OrderEvent(Base):
    """Per-order history: every status change and internal note, with who did it. Insert-only."""

    __tablename__ = "learn_order_events"

    id: Mapped[int] = mapped_column(primary_key=True)
    order_id: Mapped[int] = mapped_column(ForeignKey("learn_orders.id", ondelete="CASCADE"), index=True)
    kind: Mapped[str] = mapped_column(String(32))  # "status" | "note" | "submission"
    from_status: Mapped[str | None] = mapped_column(String(24))
    to_status: Mapped[str | None] = mapped_column(String(24))
    body: Mapped[str | None] = mapped_column(Text)
    # Notes are internal: never returned to the student.
    internal: Mapped[bool] = mapped_column(Boolean, default=False)
    actor_type: Mapped[str] = mapped_column(String(16))  # "student" | "staff" | "system"
    actor_id: Mapped[int | None] = mapped_column(Integer)
    actor_name: Mapped[str | None] = mapped_column(String(120))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)


class Enrollment(Base):
    __tablename__ = "learn_enrollments"
    # One enrollment per student per course: a second approval can never create a duplicate.
    __table_args__ = (UniqueConstraint("student_id", "course_slug"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    student_id: Mapped[int] = mapped_column(ForeignKey("learn_students.id", ondelete="CASCADE"), index=True)
    course_slug: Mapped[str] = mapped_column(String(80))
    order_id: Mapped[int | None] = mapped_column(ForeignKey("learn_orders.id", ondelete="SET NULL"))
    granted_by_id: Mapped[int | None] = mapped_column(ForeignKey("admin_users.id", ondelete="SET NULL"))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)


class CardPayment(Base):
    """A Polar card checkout opened for an order, and the Polar order it became once paid."""

    __tablename__ = "learn_card_payments"

    id: Mapped[int] = mapped_column(primary_key=True)
    order_id: Mapped[int] = mapped_column(ForeignKey("learn_orders.id", ondelete="CASCADE"), index=True)
    checkout_id: Mapped[str] = mapped_column(String(64), unique=True)
    # Set when Polar reports the paid order; unique, so one Polar payment can unlock only one order.
    polar_order_id: Mapped[str | None] = mapped_column(String(64), unique=True)
    status: Mapped[str] = mapped_column(String(24), default="open")  # open | paid | refunded | partially_refunded
    amount_cents: Mapped[int | None] = mapped_column(Integer)
    currency: Mapped[str | None] = mapped_column(String(3))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)


class LessonProgress(Base):
    __tablename__ = "learn_progress"
    __table_args__ = (UniqueConstraint("student_id", "course_slug", "lesson_slug"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    student_id: Mapped[int] = mapped_column(ForeignKey("learn_students.id", ondelete="CASCADE"), index=True)
    course_slug: Mapped[str] = mapped_column(String(80))
    lesson_slug: Mapped[str] = mapped_column(String(120))
    completed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    quiz_score: Mapped[int | None] = mapped_column(Integer)
    quiz_total: Mapped[int | None] = mapped_column(Integer)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)


class StudentNotification(Base):
    __tablename__ = "learn_notifications"

    id: Mapped[int] = mapped_column(primary_key=True)
    student_id: Mapped[int] = mapped_column(ForeignKey("learn_students.id", ondelete="CASCADE"), index=True)
    kind: Mapped[str] = mapped_column(String(32))
    title_en: Mapped[str] = mapped_column(String(200))
    title_mn: Mapped[str] = mapped_column(String(200))
    body: Mapped[str | None] = mapped_column(Text)
    link: Mapped[str | None] = mapped_column(String(300))
    read_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
