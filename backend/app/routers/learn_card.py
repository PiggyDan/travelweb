"""STEPPEUM Learn card payments through Polar: open a checkout, and unlock the course once Polar
confirms the payment.

A course is unlocked here only from Polar's own data: a webhook whose signature we verify (and whose
order we then re-read from Polar's API with our secret token), or the same server-to-server lookup
when the customer returns from the payment page. Nothing the browser sends can mark an order paid.
Card sales are final: the customer must accept that before a checkout is opened, and it is recorded
on the order. If Polar does refund (for example a dispute), access to that order's courses is removed.
"""

import json
import logging
from typing import Literal

from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy import select, update
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app import polar
from app.config import get_settings
from app.db import get_db
from app.learn_catalog import granted_courses
from app.learn_common import add_event, course_or_404, current_student, now
from app.prices import course_prices
from app.learn_models import (
    OPEN_STATUSES,
    CardPayment,
    Enrollment,
    Order,
    OrderStatus,
    Student,
    StudentNotification,
)
from app.routers.learn import OrderDetail, _MAX_OPEN_ORDERS, _detail, _new_order_reference, _owned_order
from app.schemas import ApiModel

log = logging.getLogger(__name__)

router = APIRouter(prefix="/api/learn", tags=["learn-card"])

FINAL_SALE_NOTE = "Customer accepted before paying: all sales are final, no cancellations or refunds."
_ACTOR = "Card payment (Polar)"


class CardCheckoutIn(ApiModel):
    course_slug: str
    locale: Literal["en", "mn"] = "en"
    # The customer ticked "all sales are final: no cancellations or refunds".
    accept_final_sale: bool


class CardCheckoutOut(ApiModel):
    reference: str
    url: str


def _open_card_order(db: Session, student: Student, slug: str) -> Order:
    """The customer's open order for this course in USD: reused if one is waiting, otherwise new."""
    course = course_or_404(slug)
    if "USD" not in course.prices:
        raise HTTPException(status.HTTP_409_CONFLICT, "Card payment isn't available for this course.")
    owned = set(db.scalars(select(Enrollment.course_slug).where(Enrollment.student_id == student.id)))
    if set(granted_courses(slug)) <= owned:
        raise HTTPException(status.HTTP_409_CONFLICT, "You're already enrolled in this course.")
    existing = db.scalar(
        select(Order).where(Order.student_id == student.id, Order.course_slug == slug, Order.status.in_(OPEN_STATUSES))
    )
    if existing is not None:
        if existing.status is not OrderStatus.pending_payment:
            raise HTTPException(status.HTTP_409_CONFLICT,
                                "You've already sent a bank transfer for this course. We're checking it now.")
        if existing.currency != "USD":
            existing.currency, existing.amount = "USD", course_prices(db, course)["USD"]
            add_event(db, existing, "currency", actor_type="student", actor_id=student.id, actor_name=student.name,
                      body="Currency changed to USD for card payment")
        return existing
    open_count = len(list(db.scalars(
        select(Order.id).where(Order.student_id == student.id, Order.status.in_(OPEN_STATUSES))
    )))
    if open_count >= _MAX_OPEN_ORDERS:
        raise HTTPException(status.HTTP_429_TOO_MANY_REQUESTS, "You have too many open orders.")
    order = Order(
        reference=_new_order_reference(db), student_id=student.id, course_slug=slug, course_title=course.title,
        amount=course_prices(db, course)["USD"], currency="USD", status=OrderStatus.pending_payment,
    )
    db.add(order)
    db.flush()
    add_event(db, order, "status", actor_type="student", actor_id=student.id, actor_name=student.name,
              to_status=OrderStatus.pending_payment, body="Order placed")
    return order


@router.post("/card-checkout", response_model=CardCheckoutOut)
def card_checkout(payload: CardCheckoutIn, student: Student = Depends(current_student),
                  db: Session = Depends(get_db)) -> CardCheckoutOut:
    if not polar.card_enabled():
        raise HTTPException(status.HTTP_409_CONFLICT, "Card payment isn't available yet.")
    if not payload.accept_final_sale:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY,
                            "Please confirm that you understand all sales are final.")
    order = _open_card_order(db, student, payload.course_slug)
    site = get_settings().learn_site_url.rstrip("/")
    # {CHECKOUT_ID} is filled in by Polar.
    success_url = f"{site}/{payload.locale}/orders/{order.reference}?card=1&checkout_id={{CHECKOUT_ID}}"
    try:
        product_id = polar.ensure_product(order.course_slug, order.course_title, int(order.amount * 100))
        checkout = polar.create_checkout(
            product_id=product_id, order_reference=order.reference,
            student_id=student.id, email=student.email, name=student.name, success_url=success_url,
        )
    except polar.PolarError:
        db.rollback()
        raise HTTPException(status.HTTP_502_BAD_GATEWAY, "The card payment page couldn't be opened. Please try again.")
    url, checkout_id = checkout.get("url"), checkout.get("id")
    if not url or not checkout_id:
        db.rollback()
        raise HTTPException(status.HTTP_502_BAD_GATEWAY, "The card payment page couldn't be opened. Please try again.")
    db.add(CardPayment(order_id=order.id, checkout_id=str(checkout_id)))
    add_event(db, order, "card", actor_type="student", actor_id=student.id, actor_name=student.name,
              body=f"Card checkout opened. {FINAL_SALE_NOTE}")
    db.commit()
    return CardCheckoutOut(reference=order.reference, url=url)


# --- Applying Polar's data -----------------------------------------------------------------------


def apply_paid(db: Session, data: dict) -> bool:
    """Unlocks the order a paid Polar order belongs to. Idempotent. Returns True if it changed anything.
    `data` must come from Polar's API (or a verified webhook), never from the browser."""
    if not data.get("paid") or data.get("status") not in ("paid", "partially_refunded"):
        return False
    polar_order_id, checkout_id = str(data.get("id") or ""), str(data.get("checkout_id") or "")
    reference = str((data.get("metadata") or {}).get("order_reference") or "")
    if not (polar_order_id and checkout_id and reference):
        return False
    card = db.scalar(select(CardPayment).where(CardPayment.checkout_id == checkout_id))
    order = db.scalar(select(Order).where(Order.reference == reference))
    # It must be a checkout WE opened, for this order, for this order's product, in USD.
    if card is None or order is None or card.order_id != order.id:
        log.warning("Polar order %s doesn't match a checkout we opened", polar_order_id)
        return False
    try:
        right_product = polar.product_matches(str(data.get("product_id") or ""), order.course_slug)
    except polar.PolarError:
        right_product = False
    if not right_product or str(data.get("currency", "")).lower() != "usd":
        log.warning("Polar order %s has the wrong product or currency for %s", polar_order_id, reference)
        return False

    claimed = db.execute(
        update(CardPayment)
        .where(CardPayment.id == card.id, CardPayment.polar_order_id.is_(None))
        .values(polar_order_id=polar_order_id, status="paid", amount_cents=data.get("total_amount"),
                currency="USD", updated_at=now())
        .execution_options(synchronize_session=False)
    )
    if claimed.rowcount != 1:
        return False  # already applied (webhook and return-lookup can both arrive)

    amount = f"${(data.get('total_amount') or 0) / 100:.2f}"
    moved = db.execute(
        update(Order)
        .where(Order.id == order.id, Order.status.in_((*OPEN_STATUSES, OrderStatus.cancelled)))
        .values(status=OrderStatus.paid, decided_by_id=None, decided_by_name=_ACTOR, decided_at=now(),
                rejection_reason=None, cancelled_by=None, updated_at=now())
        .execution_options(synchronize_session=False)
    )
    db.refresh(order)
    if moved.rowcount != 1:
        # Paid twice (e.g. two tabs). Access is already there; flag it for the owner to refund in Polar.
        add_event(db, order, "note", actor_type="system", actor_name=_ACTOR, internal=True,
                  body=f"A second card payment ({amount}, Polar order {polar_order_id}) arrived for an order that "
                       f"was already {order.status.value}. Refund it in Polar.")
        db.commit()
        return True

    owned = set(db.scalars(select(Enrollment.course_slug).where(Enrollment.student_id == order.student_id)))
    for slug in granted_courses(order.course_slug):
        if slug in owned:
            continue
        try:
            with db.begin_nested():
                db.add(Enrollment(student_id=order.student_id, course_slug=slug, order_id=order.id))
        except IntegrityError:
            pass
    add_event(db, order, "status", actor_type="system", actor_name=_ACTOR, to_status=OrderStatus.paid,
              body=f"Paid by card ({amount}). Course unlocked.")
    db.add(StudentNotification(
        student_id=order.student_id, kind="payment.approved",
        title_en=f"Payment received: {order.course_title} is unlocked",
        title_mn=f"Төлбөр орлоо: «{order.course_title}» сургалт нээгдлээ",
        body=order.reference, link="/my-learning",
    ))
    db.commit()
    return True


def apply_refund(db: Session, data: dict) -> bool:
    """A refund issued in Polar: a full refund removes the access that order gave."""
    card = db.scalar(select(CardPayment).where(CardPayment.polar_order_id == str(data.get("id") or "")))
    if card is None:
        return False
    order = db.get(Order, card.order_id)
    state = data.get("status")
    if state not in ("refunded", "partially_refunded") or card.status == "refunded" or order is None:
        return False
    card.status = state
    if state == "partially_refunded":
        add_event(db, order, "note", actor_type="system", actor_name=_ACTOR, internal=True,
                  body=f"Partially refunded in Polar (${(data.get('refunded_amount') or 0) / 100:.2f}). Access kept.")
        db.commit()
        return True
    for enrollment in db.scalars(select(Enrollment).where(Enrollment.order_id == order.id)):
        db.delete(enrollment)
    previous = order.status
    order.status, order.cancelled_by = OrderStatus.cancelled, "refund"
    add_event(db, order, "status", actor_type="system", actor_name=_ACTOR, from_status=previous,
              to_status=OrderStatus.cancelled, body="Refunded by card. Course access removed.")
    db.commit()
    return True


# --- Customer returns from the payment page ------------------------------------------------------


@router.post("/orders/{reference}/card-sync", response_model=OrderDetail)
def card_sync(reference: str, student: Student = Depends(current_student), db: Session = Depends(get_db)) -> OrderDetail:
    """Asks Polar directly (server to server) whether this order's checkouts have been paid, so the
    course unlocks even if the webhook is late."""
    order = _owned_order(db, student, reference)
    if order.status in OPEN_STATUSES and polar.card_enabled():
        for card in db.scalars(select(CardPayment).where(CardPayment.order_id == order.id,
                                                         CardPayment.polar_order_id.is_(None))).all():
            try:
                found = polar.orders_for_checkout(card.checkout_id)
            except polar.PolarError:
                break
            for item in found:
                if apply_paid(db, item):
                    break
        db.refresh(order)
    return _detail(db, order)


# --- Polar webhook -------------------------------------------------------------------------------


@router.post("/payments/polar", status_code=status.HTTP_202_ACCEPTED)
async def polar_webhook(request: Request, db: Session = Depends(get_db)) -> dict:
    body = await request.body()
    if not polar.verify_webhook(body, {k.lower(): v for k, v in request.headers.items()}):
        raise HTTPException(status.HTTP_403_FORBIDDEN, "Invalid signature.")
    try:
        event = json.loads(body)
        kind, polar_order_id = event.get("type"), str((event.get("data") or {}).get("id") or "")
    except (ValueError, AttributeError):
        raise HTTPException(status.HTTP_400_BAD_REQUEST, "Invalid payload.")
    if kind not in ("order.paid", "order.refunded", "order.updated") or not polar_order_id:
        return {"ok": True, "ignored": True}
    # Re-read the order from Polar with our own token: the source of truth, not the delivered copy.
    try:
        data = polar.get_order(polar_order_id)
    except polar.PolarError:
        raise HTTPException(status.HTTP_503_SERVICE_UNAVAILABLE, "Try again.")  # Polar retries
    if data.get("status") in ("refunded", "partially_refunded") and kind != "order.paid":
        changed = apply_refund(db, data)
    else:
        changed = apply_paid(db, data)
    return {"ok": True, "changed": changed}
