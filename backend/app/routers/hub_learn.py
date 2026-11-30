"""Business Hub › Education: review course orders and verify manual bank-transfer payments.

The ONLY place course access is granted. Approval is a single conditional UPDATE (status must still
be open), so two staff approving at once, or a double click, can approve an order only once; the
enrollment table's unique (student, course) constraint makes a duplicate enrollment impossible too.
"""

from decimal import Decimal
from typing import Literal

from fastapi import APIRouter, Depends, HTTPException, Query, Request, Response, status
from sqlalchemy import func, or_, select, update
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.audit import audit
from app.db import get_db
from app.learn_common import (
    EventOut,
    Note,
    SubmissionOut,
    add_event,
    duplicates_for,
    now,
    receipt_response,
)
from app.learn_catalog import granted_courses
from app.learn_models import (
    OPEN_STATUSES,
    Enrollment,
    Order,
    OrderEvent,
    OrderStatus,
    PaymentSubmission,
    Receipt,
    Student,
    StudentNotification,
)
from app.rbac import Staff, require
from app.schemas import ApiModel, UtcDatetime

router = APIRouter(prefix="/api/hub/learn", tags=["hub-education"])

APPROVABLE = (OrderStatus.pending_payment, OrderStatus.payment_submitted, OrderStatus.under_verification)


class CustomerOut(ApiModel):
    id: int
    name: str
    email: str


class OrderRow(ApiModel):
    id: int
    reference: str
    customer: CustomerOut
    course_slug: str
    course_title: str
    amount: Decimal
    currency: str
    status: OrderStatus
    created_at: UtcDatetime
    submitted_at: UtcDatetime | None = None
    submissions: int
    latest_transfer_reference: str | None = None
    has_receipt: bool
    has_duplicates: bool
    decided_by_name: str | None = None
    decided_at: UtcDatetime | None = None


class StaffSubmission(SubmissionOut):
    receipt_content_type: str | None = None
    receipt_size: int | None = None
    duplicate_of: list[str]


class OrderDetailOut(OrderRow):
    rejection_reason: str | None = None
    cancelled_by: str | None = None
    enrolled: bool
    other_orders_same_course: list[str]
    submission_list: list[StaffSubmission]
    events: list[EventOut]


class SummaryOut(ApiModel):
    counts: dict[str, int]
    students: int
    enrollments: int


def _order(db: Session, order_id: int) -> Order:
    order = db.get(Order, order_id)
    if order is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Order not found.")
    return order


def _row(db: Session, order: Order) -> OrderRow:
    subs = order.submissions
    latest = subs[-1] if subs else None
    return OrderRow(
        id=order.id, reference=order.reference,
        customer=CustomerOut(id=order.student.id, name=order.student.name, email=order.student.email),
        course_slug=order.course_slug, course_title=order.course_title, amount=order.amount, currency=order.currency,
        status=order.status, created_at=order.created_at, submitted_at=order.submitted_at, submissions=len(subs),
        latest_transfer_reference=latest.transfer_reference if latest else None,
        has_receipt=any(s.has_receipt for s in subs),
        has_duplicates=any(duplicates_for(db, s) for s in subs),
        decided_by_name=order.decided_by_name, decided_at=order.decided_at,
    )


def _detail(db: Session, order: Order) -> OrderDetailOut:
    receipts = {
        r.submission_id: r
        for r in db.scalars(select(Receipt).where(Receipt.submission_id.in_([s.id for s in order.submissions])))
    } if order.submissions else {}
    submissions = [
        StaffSubmission(
            **SubmissionOut.model_validate(s).model_dump(),
            receipt_content_type=receipts[s.id].content_type if s.id in receipts else None,
            receipt_size=receipts[s.id].size if s.id in receipts else None,
            duplicate_of=duplicates_for(db, s),
        )
        for s in order.submissions
    ]
    others = db.scalars(
        select(Order.reference).where(
            Order.student_id == order.student_id, Order.course_slug == order.course_slug, Order.id != order.id
        )
    )
    owned = set(db.scalars(select(Enrollment.course_slug).where(Enrollment.student_id == order.student_id)))
    enrolled = True if set(granted_courses(order.course_slug)) <= owned else None
    events = db.scalars(select(OrderEvent).where(OrderEvent.order_id == order.id).order_by(OrderEvent.created_at))
    return OrderDetailOut(
        **_row(db, order).model_dump(),
        rejection_reason=order.rejection_reason, cancelled_by=order.cancelled_by, enrolled=enrolled is not None,
        other_orders_same_course=list(others), submission_list=submissions,
        events=[EventOut.model_validate(e) for e in events],
    )


@router.get("/summary", response_model=SummaryOut)
def summary(_: Staff = Depends(require("education.view")), db: Session = Depends(get_db)) -> SummaryOut:
    counts = {s.value: 0 for s in OrderStatus}
    for st, n in db.execute(select(Order.status, func.count()).group_by(Order.status)):
        counts[st.value if isinstance(st, OrderStatus) else str(st)] = n
    return SummaryOut(
        counts=counts,
        students=db.scalar(select(func.count()).select_from(Student)) or 0,
        enrollments=db.scalar(select(func.count()).select_from(Enrollment)) or 0,
    )


@router.get("/orders", response_model=list[OrderRow])
def list_orders(
    status_filter: OrderStatus | Literal["open", "all"] = Query("open", alias="status"),
    q: str | None = Query(None, max_length=120),
    _: Staff = Depends(require("education.view")),
    db: Session = Depends(get_db),
) -> list[OrderRow]:
    query = select(Order).join(Student, Student.id == Order.student_id)
    if status_filter == "open":
        query = query.where(Order.status.in_(OPEN_STATUSES))
    elif status_filter != "all":
        query = query.where(Order.status == status_filter)
    if q:
        like = f"%{q.strip().lower()}%"
        sub = select(PaymentSubmission.order_id).where(func.lower(PaymentSubmission.transfer_reference).like(like))
        query = query.where(
            or_(func.lower(Order.reference).like(like), func.lower(Student.email).like(like),
                func.lower(Student.name).like(like), Order.id.in_(sub))
        )
    orders = db.scalars(query.order_by(Order.created_at.desc()).limit(300))
    return [_row(db, o) for o in orders]


@router.get("/orders/{order_id}", response_model=OrderDetailOut)
def get_order(order_id: int, _: Staff = Depends(require("education.view")), db: Session = Depends(get_db)) -> OrderDetailOut:
    return _detail(db, _order(db, order_id))


@router.get("/receipts/{submission_id}")
def receipt(submission_id: int, request: Request, staff: Staff = Depends(require("education.view")),
            db: Session = Depends(get_db)) -> Response:
    row = db.get(Receipt, submission_id)
    if row is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "No receipt.")
    sub = db.get(PaymentSubmission, submission_id)
    audit(db, staff.user, "education.receipt_view", f"{staff.user.name} viewed a payment receipt",
          entity_type="learn_order", entity_id=sub.order_id if sub else None, request=request)
    db.commit()
    return receipt_response(row.data, row.content_type)


def _transition(
    db: Session, order: Order, allowed: tuple[OrderStatus, ...], to: OrderStatus, staff: Staff, **values
) -> OrderStatus:
    """Atomically moves the order on, only if it is still in one of `allowed`. Returns the old status."""
    previous = order.status
    result = db.execute(
        update(Order)
        .where(Order.id == order.id, Order.status.in_(allowed))
        .values(status=to, updated_at=now(), **values)
        .execution_options(synchronize_session=False)
    )
    if result.rowcount != 1:
        db.rollback()
        raise HTTPException(status.HTTP_409_CONFLICT, "This order has already been handled. Refresh to see its status.")
    db.refresh(order)
    return previous


class NoteIn(ApiModel):
    note: Note | None = None


class ReasonIn(ApiModel):
    reason: Note


class TextIn(ApiModel):
    text: Note


@router.post("/orders/{order_id}/verify", response_model=OrderDetailOut)
def start_verification(order_id: int, request: Request, payload: NoteIn | None = None,
                       staff: Staff = Depends(require("education.approve")), db: Session = Depends(get_db)) -> OrderDetailOut:
    order = _order(db, order_id)
    previous = _transition(db, order, (OrderStatus.pending_payment, OrderStatus.payment_submitted),
                           OrderStatus.under_verification, staff)
    add_event(db, order, "status", actor_type="staff", actor_id=staff.id, actor_name=staff.user.name,
              from_status=previous, to_status=OrderStatus.under_verification, body="Checking the bank statement")
    if payload and payload.note:
        add_event(db, order, "note", actor_type="staff", actor_id=staff.id, actor_name=staff.user.name,
                  body=payload.note, internal=True)
    audit(db, staff.user, "education.verify", f"{staff.user.name} started verifying {order.reference}",
          entity_type="learn_order", entity_id=order.id, request=request)
    db.commit()
    return _detail(db, order)


@router.post("/orders/{order_id}/approve", response_model=OrderDetailOut)
def approve(order_id: int, request: Request, payload: NoteIn | None = None,
            staff: Staff = Depends(require("education.approve")), db: Session = Depends(get_db)) -> OrderDetailOut:
    """Confirms the money is in the bank account: marks the order Paid and unlocks the course."""
    order = _order(db, order_id)
    decided_at = now()
    previous = _transition(db, order, APPROVABLE, OrderStatus.paid, staff,
                           decided_by_id=staff.id, decided_by_name=staff.user.name, decided_at=decided_at,
                           rejection_reason=None)
    # A bundle unlocks each of its courses; a single course unlocks itself. Existing enrollments are kept.
    owned = set(db.scalars(select(Enrollment.course_slug).where(Enrollment.student_id == order.student_id)))
    for slug in granted_courses(order.course_slug):
        if slug in owned:
            continue
        try:
            with db.begin_nested():
                db.add(Enrollment(student_id=order.student_id, course_slug=slug, order_id=order.id,
                                  granted_by_id=staff.id))
        except IntegrityError:
            pass  # enrolled concurrently by another approval: keep the one enrollment
    add_event(db, order, "status", actor_type="staff", actor_id=staff.id, actor_name=staff.user.name,
              from_status=previous, to_status=OrderStatus.paid, body="Payment confirmed. Course unlocked.")
    if payload and payload.note:
        add_event(db, order, "note", actor_type="staff", actor_id=staff.id, actor_name=staff.user.name,
                  body=payload.note, internal=True)
    db.add(StudentNotification(
        student_id=order.student_id, kind="payment.approved",
        title_en=f"Payment confirmed: {order.course_title} is unlocked",
        title_mn=f"Төлбөр баталгаажлаа: «{order.course_title}» сургалт нээгдлээ",
        body=order.reference, link="/my-learning",
    ))
    audit(db, staff.user, "education.approve",
          f"{staff.user.name} approved {order.reference} ({order.amount} {order.currency}) and enrolled the student",
          entity_type="learn_order", entity_id=order.id,
          meta={"reference": order.reference, "student_id": order.student_id, "course": order.course_slug},
          request=request)
    db.commit()
    return _detail(db, order)


@router.post("/orders/{order_id}/reject", response_model=OrderDetailOut)
def reject(order_id: int, payload: ReasonIn, request: Request,
           staff: Staff = Depends(require("education.approve")), db: Session = Depends(get_db)) -> OrderDetailOut:
    """The payment couldn't be confirmed. The reason is shown to the customer."""
    order = _order(db, order_id)
    previous = _transition(db, order, APPROVABLE, OrderStatus.rejected, staff,
                           decided_by_id=staff.id, decided_by_name=staff.user.name, decided_at=now(),
                           rejection_reason=payload.reason)
    add_event(db, order, "status", actor_type="staff", actor_id=staff.id, actor_name=staff.user.name,
              from_status=previous, to_status=OrderStatus.rejected, body=payload.reason)
    db.add(StudentNotification(
        student_id=order.student_id, kind="payment.rejected",
        title_en=f"We couldn't confirm your payment for {order.reference}",
        title_mn=f"{order.reference} захиалгын төлбөрийг баталгаажуулж чадсангүй",
        body=payload.reason, link=f"/orders/{order.reference}",
    ))
    audit(db, staff.user, "education.reject", f"{staff.user.name} rejected the payment for {order.reference}",
          entity_type="learn_order", entity_id=order.id, meta={"reason": payload.reason[:300]}, request=request)
    db.commit()
    return _detail(db, order)


@router.post("/orders/{order_id}/cancel", response_model=OrderDetailOut)
def cancel(order_id: int, payload: ReasonIn, request: Request,
           staff: Staff = Depends(require("education.approve")), db: Session = Depends(get_db)) -> OrderDetailOut:
    order = _order(db, order_id)
    previous = _transition(db, order, APPROVABLE, OrderStatus.cancelled, staff, cancelled_by="staff")
    add_event(db, order, "status", actor_type="staff", actor_id=staff.id, actor_name=staff.user.name,
              from_status=previous, to_status=OrderStatus.cancelled, body=payload.reason)
    audit(db, staff.user, "education.cancel", f"{staff.user.name} cancelled {order.reference}",
          entity_type="learn_order", entity_id=order.id, meta={"reason": payload.reason[:300]}, request=request)
    db.commit()
    return _detail(db, order)


@router.post("/orders/{order_id}/notes", response_model=OrderDetailOut)
def add_note(order_id: int, payload: TextIn, request: Request,
             staff: Staff = Depends(require("education.view")), db: Session = Depends(get_db)) -> OrderDetailOut:
    """Internal note: visible to staff only, never to the customer."""
    order = _order(db, order_id)
    add_event(db, order, "note", actor_type="staff", actor_id=staff.id, actor_name=staff.user.name,
              body=payload.text, internal=True)
    audit(db, staff.user, "education.note", f"{staff.user.name} added a note to {order.reference}",
          entity_type="learn_order", entity_id=order.id, request=request)
    db.commit()
    return _detail(db, order)
