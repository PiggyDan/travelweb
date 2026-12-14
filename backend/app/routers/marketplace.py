"""Booking requests and partner applications.

Both are *requests*: nothing here reserves a seat, takes a payment or publishes a listing.
Staff review each one in the admin area and reply to the traveller or business by email.
"""

from typing import Any

from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, Query, status
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.db import get_db
from app.models import (
    BookingKind,
    BookingRequest,
    BookingStatus,
    PartnerApplication,
    PartnerApplicationStatus,
)
from app.schemas import (
    BookingRequestAccepted,
    BookingRequestCreate,
    BookingRequestOut,
    BookingRequestUpdate,
    PartnerApplicationAccepted,
    PartnerApplicationCreate,
    PartnerApplicationOut,
    PartnerApplicationUpdate,
)
from app.rbac import require
from app.security import get_current_admin, new_reference

public_router = APIRouter(prefix="/api", tags=["marketplace"])
admin_router = APIRouter(prefix="/api/admin", tags=["admin marketplace"], dependencies=[Depends(get_current_admin)])


def _insert_with_reference(db: Session, model: type[Any], prefix: str, fields: dict[str, Any]) -> Any:
    for _ in range(5):
        row = model(reference=new_reference(prefix), **fields)
        db.add(row)
        try:
            db.flush()
            return row
        except IntegrityError:  # reference collision; vanishingly rare, so just retry
            db.rollback()
    raise HTTPException(status.HTTP_503_SERVICE_UNAVAILABLE, "Please try again")


def _apply_update(row: Any, changes: dict[str, Any]) -> None:
    for field, value in changes.items():
        if field == "status" and value is None:
            continue
        setattr(row, field, value)


# --- Public -------------------------------------------------------------------------------------


def _enquiry_emails(row: BookingRequest) -> tuple[list[str], list[str]]:
    """Customer confirmation and staff notice. Plain facts only: an enquiry is never a booking."""
    what = row.item_title or row.kind.value
    dates = f"{row.start_date.isoformat()}" + (f" to {row.end_date.isoformat()}" if row.end_date else "") if row.start_date else "dates to be agreed"
    people = f"{row.adults} adult{'s' if row.adults != 1 else ''}" + (f", {row.children} child{'ren' if row.children != 1 else ''}" if row.children else "")
    if (row.locale or "").startswith("mn"):
        customer = [f"Сайн байна уу, {row.full_name}.",
                    f"Таны хүсэлтийг хүлээн авлаа. Лавлах дугаар: {row.reference}.",
                    f"{what} · {dates} · {row.adults + row.children} хүн.",
                    "Энэ нь баталгаажсан захиалга биш бөгөөд төлбөр авахгүй. Бид боломжит өдөр, зохион байгуулалтыг шалгаад эцсийн үнийн саналаа имэйлээр илгээнэ."]
    else:
        customer = [f"Hello {row.full_name},",
                    f"Thank you: we have received your enquiry. Your reference is {row.reference}.",
                    f"{what} · {dates} · {people}.",
                    "This is not a confirmed booking and no payment has been taken. We will check availability and the arrangements, then reply by email with a final quote."]
    staff = [f"New enquiry {row.reference}: {what}.", f"{dates} · {people}.", f"From {row.full_name} <{row.email}>" + (f", {row.phone}" if row.phone else "") + (f", {row.country}" if row.country else "") + ".",
             (row.message or "")[:1000], "Open the Business Hub → Requests to reply."]
    return customer, [p for p in staff if p]


def _send_enquiry_emails(row_id: int) -> None:
    from app.db import SessionLocal
    from app.hub_models import StaffProfile, StaffStatus
    from app.mailer import send_email
    from app.models import AdminUser

    with SessionLocal() as db:
        row = db.get(BookingRequest, row_id)
        if row is None:
            return
        customer, staff = _enquiry_emails(row)
        send_email(row.email, row.full_name, f"We received your enquiry ({row.reference})", customer)
        owners = db.scalars(select(AdminUser).join(StaffProfile, StaffProfile.user_id == AdminUser.id)
                            .where(StaffProfile.role == "owner", StaffProfile.status == StaffStatus.active))
        for owner in owners:
            if "@" in owner.email:
                send_email(owner.email, owner.name, f"New enquiry {row.reference}: {row.item_title or row.kind.value}", staff)


@public_router.post("/booking-requests", response_model=BookingRequestAccepted, status_code=status.HTTP_201_CREATED)
def create_booking_request(payload: BookingRequestCreate, background: BackgroundTasks, db: Session = Depends(get_db)) -> BookingRequestAccepted:
    row = _insert_with_reference(db, BookingRequest, "DTR", payload.model_dump(exclude={"consent"}))
    db.commit()
    background.add_task(_send_enquiry_emails, row.id)  # after the response; mail failures never lose the enquiry
    return BookingRequestAccepted(reference=row.reference, status=row.status)


@public_router.post(
    "/partner-applications", response_model=PartnerApplicationAccepted, status_code=status.HTTP_201_CREATED
)
def create_partner_application(
    payload: PartnerApplicationCreate, db: Session = Depends(get_db)
) -> PartnerApplicationAccepted:
    row = _insert_with_reference(db, PartnerApplication, "DTP", payload.model_dump(exclude={"consent"}))
    db.commit()
    return PartnerApplicationAccepted(reference=row.reference)


# --- Staff --------------------------------------------------------------------------------------


@admin_router.get("/booking-requests", response_model=list[BookingRequestOut], dependencies=[Depends(require("orders.view"))])
def list_booking_requests(
    status_filter: BookingStatus | None = Query(default=None, alias="status"),
    kind: BookingKind | None = None,
    db: Session = Depends(get_db),
) -> list[BookingRequest]:
    query = select(BookingRequest).order_by(BookingRequest.created_at.desc()).limit(500)
    if status_filter:
        query = query.where(BookingRequest.status == status_filter)
    if kind:
        query = query.where(BookingRequest.kind == kind)
    return list(db.scalars(query))


@admin_router.patch("/booking-requests/{request_id}", response_model=BookingRequestOut, dependencies=[Depends(require("orders.edit"))])
def update_booking_request(
    request_id: int, payload: BookingRequestUpdate, db: Session = Depends(get_db)
) -> BookingRequest:
    row = db.get(BookingRequest, request_id)
    if row is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Booking request not found")
    _apply_update(row, payload.model_dump(exclude_unset=True))
    db.commit()
    return row


@admin_router.get("/partner-applications", response_model=list[PartnerApplicationOut], dependencies=[Depends(require("crm.view"))])
def list_partner_applications(
    status_filter: PartnerApplicationStatus | None = Query(default=None, alias="status"),
    db: Session = Depends(get_db),
) -> list[PartnerApplication]:
    query = select(PartnerApplication).order_by(PartnerApplication.created_at.desc()).limit(500)
    if status_filter:
        query = query.where(PartnerApplication.status == status_filter)
    return list(db.scalars(query))


@admin_router.patch("/partner-applications/{application_id}", response_model=PartnerApplicationOut, dependencies=[Depends(require("crm.manage"))])
def update_partner_application(
    application_id: int, payload: PartnerApplicationUpdate, db: Session = Depends(get_db)
) -> PartnerApplication:
    row = db.get(PartnerApplication, application_id)
    if row is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Partner application not found")
    _apply_update(row, payload.model_dump(exclude_unset=True))
    db.commit()
    return row
