"""CRM: leads, the sales pipeline, customers and their timelines.

Scope rules (server-side):
- Leads: anyone with leads.view sees every lead; editing needs leads.edit AND either leads.manage
  or the lead being assigned to / created by you. Deleting needs leads.delete (soft delete).
- Customers: customers.view sees all. Customer profiles are built from the records STEPPEUM already
  has (booking requests, trip plans, website chats) and matched by email, so one person is one customer.
"""

from datetime import datetime
from typing import Literal

from fastapi import APIRouter, Depends, HTTPException, Query, Request, status
from pydantic import EmailStr
from sqlalchemy import func, null, or_, select
from sqlalchemy.orm import Session

from app.audit import audit, notify
from app.db import get_db
from app.hub_common import Body, OptBody, OptShort, Person, Short, ensure_user, now, people_by_id
from app.hub_models import CrmActivity, Customer, Lead, LeadStatus, Priority, Task
from app.models import BookingRequest, Conversation, TripPlan
from app.rbac import Staff, require
from app.schemas import ApiModel, Ok, UtcDatetime

router = APIRouter(prefix="/api/admin/crm", tags=["hub: crm"])

OPEN_STAGES = [LeadStatus.new, LeadStatus.contacted, LeadStatus.qualified, LeadStatus.proposal, LeadStatus.negotiation]


# --- Wire formats --------------------------------------------------------------------------------


class LeadOut(ApiModel):
    id: int
    name: str
    company: str | None
    email: str | None
    phone: str | None
    source: str | None
    status: LeadStatus
    priority: Priority
    assigned_to: int | None
    assignee: Person | None = None
    estimated_value: float | None
    notes: str | None
    customer_id: int | None
    position: float
    last_contacted_at: UtcDatetime | None
    next_follow_up_at: UtcDatetime | None
    created_at: UtcDatetime
    updated_at: UtcDatetime
    can_edit: bool = False


class LeadIn(ApiModel):
    name: Short
    company: OptShort = None
    email: EmailStr | None = None
    phone: OptShort = None
    source: OptShort = None
    status: LeadStatus = LeadStatus.new
    priority: Priority = Priority.normal
    assigned_to: int | None = None
    estimated_value: float | None = None
    notes: OptBody = None
    next_follow_up_at: datetime | None = None


class LeadUpdate(ApiModel):
    name: Short | None = None
    company: OptShort = None
    email: EmailStr | None = None
    phone: OptShort = None
    source: OptShort = None
    status: LeadStatus | None = None
    priority: Priority | None = None
    assigned_to: int | None = None
    estimated_value: float | None = None
    notes: OptBody = None
    position: float | None = None
    last_contacted_at: datetime | None = None
    next_follow_up_at: datetime | None = None


class ActivityOut(ApiModel):
    id: int
    kind: str
    body: str
    actor: Person | None = None
    created_at: UtcDatetime


class ActivityIn(ApiModel):
    kind: Literal["note", "call", "email", "meeting"] = "note"
    body: Body


class LeadDetail(LeadOut):
    activities: list[ActivityOut] = []


def _can_edit_lead(staff: Staff, lead: Lead) -> bool:
    return staff.can("leads.edit") and (
        staff.can("leads.manage") or staff.id in (lead.assigned_to, lead.created_by)
    )


def _lead_out(staff: Staff, lead: Lead, people: dict[int, Person], model: type[LeadOut] = LeadOut, **extra) -> LeadOut:
    out = model.model_validate(lead)
    out.assignee = people.get(lead.assigned_to) if lead.assigned_to else None
    out.can_edit = _can_edit_lead(staff, lead)
    for k, v in extra.items():
        setattr(out, k, v)
    return out


def _activities(db: Session, *, lead_id: int | None = None, customer_id: int | None = None) -> list[ActivityOut]:
    query = select(CrmActivity).order_by(CrmActivity.created_at.desc()).limit(200)
    query = query.where(CrmActivity.lead_id == lead_id) if lead_id else query.where(CrmActivity.customer_id == customer_id)
    rows = list(db.scalars(query))
    people = people_by_id(db, {r.actor_id for r in rows})
    return [ActivityOut(id=r.id, kind=r.kind, body=r.body, actor=people.get(r.actor_id), created_at=r.created_at) for r in rows]


def _get_lead(db: Session, lead_id: int) -> Lead:
    lead = db.get(Lead, lead_id)
    if lead is None or lead.deleted_at is not None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Lead not found")
    return lead


# --- Leads ---------------------------------------------------------------------------------------


@router.get("/leads", response_model=list[LeadOut])
def list_leads(
    q: str | None = Query(default=None, max_length=120),
    status_filter: LeadStatus | None = Query(default=None, alias="status"),
    assigned: Literal["me", "unassigned"] | int | None = Query(default=None),
    priority: Priority | None = None,
    sort: Literal["created", "value", "follow_up", "updated", "position"] = "position",
    limit: int = Query(default=200, ge=1, le=500),
    offset: int = Query(default=0, ge=0),
    staff: Staff = Depends(require("leads.view")),
    db: Session = Depends(get_db),
) -> list[LeadOut]:
    query = select(Lead).where(Lead.deleted_at.is_(None))
    if q:
        like = f"%{q.strip()}%"
        query = query.where(or_(Lead.name.ilike(like), Lead.company.ilike(like), Lead.email.ilike(like)))
    if status_filter:
        query = query.where(Lead.status == status_filter)
    if assigned == "me":
        query = query.where(Lead.assigned_to == staff.id)
    elif assigned == "unassigned":
        query = query.where(Lead.assigned_to.is_(None))
    elif isinstance(assigned, int):
        query = query.where(Lead.assigned_to == assigned)
    if priority:
        query = query.where(Lead.priority == priority)
    order = {
        "created": Lead.created_at.desc(),
        "value": Lead.estimated_value.desc().nulls_last(),
        "follow_up": Lead.next_follow_up_at.asc().nulls_last(),
        "updated": Lead.updated_at.desc(),
        "position": Lead.position.asc(),
    }[sort]
    rows = list(db.scalars(query.order_by(order, Lead.id.desc()).offset(offset).limit(limit)))
    people = people_by_id(db, {r.assigned_to for r in rows})
    return [_lead_out(staff, r, people) for r in rows]


@router.post("/leads", response_model=LeadOut, status_code=status.HTTP_201_CREATED)
def create_lead(payload: LeadIn, request: Request, staff: Staff = Depends(require("leads.create")), db: Session = Depends(get_db)) -> LeadOut:
    data = payload.model_dump()
    if data["assigned_to"] and data["assigned_to"] != staff.id:
        staff.ensure("leads.manage")  # handing leads to other people is a manager's call
    ensure_user(db, data["assigned_to"])
    if data["email"]:
        data["email"] = str(data["email"]).lower()
    top = db.scalar(select(func.min(Lead.position)).where(Lead.status == payload.status, Lead.deleted_at.is_(None)))
    lead = Lead(**data, position=(top or 0) - 1, created_by=staff.id)
    db.add(lead)
    db.flush()
    db.add(CrmActivity(lead_id=lead.id, kind="created", body="Lead created", actor_id=staff.id))
    if lead.assigned_to:
        notify(db, lead.assigned_to, "lead.assigned", f"New lead assigned: {lead.name}", link=f"/admin/crm/leads?lead={lead.id}", actor_id=staff.id)
    audit(db, staff.user, "lead.create", f"{staff.user.name} created lead {lead.name}", entity_type="lead", entity_id=lead.id, request=request)
    db.commit()
    return _lead_out(staff, lead, people_by_id(db, {lead.assigned_to}))


@router.get("/leads/{lead_id}", response_model=LeadDetail)
def get_lead(lead_id: int, staff: Staff = Depends(require("leads.view")), db: Session = Depends(get_db)) -> LeadOut:
    lead = _get_lead(db, lead_id)
    return _lead_out(staff, lead, people_by_id(db, {lead.assigned_to}), LeadDetail, activities=_activities(db, lead_id=lead.id))


@router.patch("/leads/{lead_id}", response_model=LeadOut)
def update_lead(
    lead_id: int, payload: LeadUpdate, request: Request, staff: Staff = Depends(require("leads.edit")), db: Session = Depends(get_db)
) -> LeadOut:
    lead = _get_lead(db, lead_id)
    if not _can_edit_lead(staff, lead):
        raise HTTPException(status.HTTP_403_FORBIDDEN, "You can only edit leads assigned to you.")
    changes = payload.model_dump(exclude_unset=True)
    if "assigned_to" in changes and changes["assigned_to"] != lead.assigned_to:
        if changes["assigned_to"] != staff.id:
            staff.ensure("leads.manage")
        assignee = ensure_user(db, changes["assigned_to"])
        db.add(CrmActivity(lead_id=lead.id, kind="assigned", body=f"Assigned to {assignee.name}" if assignee else "Unassigned", actor_id=staff.id))
        notify(db, changes["assigned_to"], "lead.assigned", f"Lead assigned to you: {lead.name}", link=f"/admin/crm/leads?lead={lead.id}", actor_id=staff.id)
    if "status" in changes and changes["status"] and changes["status"] != lead.status:
        db.add(CrmActivity(lead_id=lead.id, kind="status", body=f"Moved from {lead.status.value} to {changes['status'].value}", actor_id=staff.id))
        lead.closed_at = now() if changes["status"] in (LeadStatus.won, LeadStatus.lost) else None
        if changes["status"] is LeadStatus.won:
            _customer_for_lead(db, lead, staff)
    if changes.get("email"):
        changes["email"] = str(changes["email"]).lower()
    for field, value in changes.items():
        if field in ("status", "priority", "name") and value is None:
            continue
        setattr(lead, field, value)
    audit(db, staff.user, "lead.update", f"{staff.user.name} updated lead {lead.name}", entity_type="lead", entity_id=lead.id,
          meta={"fields": sorted(changes)}, request=request)
    db.commit()
    return _lead_out(staff, lead, people_by_id(db, {lead.assigned_to}))


@router.delete("/leads/{lead_id}", response_model=Ok)
def delete_lead(lead_id: int, request: Request, staff: Staff = Depends(require("leads.delete")), db: Session = Depends(get_db)) -> Ok:
    lead = _get_lead(db, lead_id)
    lead.deleted_at = now()
    audit(db, staff.user, "lead.delete", f"{staff.user.name} deleted lead {lead.name}", entity_type="lead", entity_id=lead.id, request=request)
    db.commit()
    return Ok()


@router.post("/leads/{lead_id}/activities", response_model=ActivityOut, status_code=status.HTTP_201_CREATED)
def add_lead_activity(
    lead_id: int, payload: ActivityIn, staff: Staff = Depends(require("leads.view")), db: Session = Depends(get_db)
) -> ActivityOut:
    lead = _get_lead(db, lead_id)
    if not _can_edit_lead(staff, lead):
        raise HTTPException(status.HTTP_403_FORBIDDEN, "You can only add notes to leads assigned to you.")
    row = CrmActivity(lead_id=lead.id, kind=payload.kind, body=payload.body, actor_id=staff.id)
    db.add(row)
    if payload.kind in ("call", "email", "meeting"):
        lead.last_contacted_at = now()
    db.commit()
    return ActivityOut(id=row.id, kind=row.kind, body=row.body, actor=people_by_id(db, {staff.id}).get(staff.id), created_at=row.created_at)


class PipelineColumn(ApiModel):
    status: LeadStatus
    count: int
    value: float


class PipelineOut(ApiModel):
    columns: list[PipelineColumn]
    leads: list[LeadOut]


@router.get("/pipeline", response_model=PipelineOut)
def pipeline(
    q: str | None = Query(default=None, max_length=120),
    assigned: Literal["me", "unassigned"] | int | None = None,
    staff: Staff = Depends(require("leads.view")),
    db: Session = Depends(get_db),
) -> PipelineOut:
    leads = list_leads(q=q, status_filter=None, assigned=assigned, priority=None, sort="position", limit=500, offset=0, staff=staff, db=db)
    columns = []
    for stage in LeadStatus:
        in_stage = [lead for lead in leads if lead.status == stage]
        columns.append(PipelineColumn(status=stage, count=len(in_stage), value=sum(lead.estimated_value or 0 for lead in in_stage)))
    return PipelineOut(columns=columns, leads=leads)


# --- Customers -----------------------------------------------------------------------------------


class CustomerOut(ApiModel):
    id: int
    name: str
    email: str | None
    phone: str | None
    company: str | None
    country: str | None
    tags: list[str]
    notes: str | None
    source: str
    assigned_to: int | None
    assignee: Person | None = None
    created_at: UtcDatetime
    bookings: int = 0
    trip_plans: int = 0
    conversations: int = 0
    last_activity_at: UtcDatetime | None = None


class CustomerIn(ApiModel):
    name: Short
    email: EmailStr | None = None
    phone: OptShort = None
    company: OptShort = None
    country: OptShort = None
    tags: list[Short] = []
    notes: OptBody = None
    assigned_to: int | None = None


class CustomerUpdate(ApiModel):
    name: Short | None = None
    email: EmailStr | None = None
    phone: OptShort = None
    company: OptShort = None
    country: OptShort = None
    tags: list[Short] | None = None
    notes: OptBody = None
    assigned_to: int | None = None


class TimelineItem(ApiModel):
    kind: Literal["booking", "trip_plan", "conversation", "activity", "lead", "task"]
    id: int
    title: str
    detail: str | None = None
    status: str | None = None
    link: str | None = None
    at: UtcDatetime


class CustomerDetail(CustomerOut):
    timeline: list[TimelineItem] = []
    leads: list[LeadOut] = []


def _live_customer_by_email(db: Session, email: str) -> Customer | None:
    return db.scalar(select(Customer).where(func.lower(Customer.email) == email.lower(), Customer.deleted_at.is_(None)))


def sync_customers(db: Session) -> int:
    """Creates customer profiles for people in bookings, trip plans and chats that don't have one yet.
    Idempotent; matching is by lower-cased email. Returns how many were created."""
    known = {e for (e,) in db.execute(select(func.lower(Customer.email)).where(Customer.email.is_not(None)))}
    created = 0
    sources = [
        ("booking", BookingRequest.created_at, select(BookingRequest.email, BookingRequest.full_name, BookingRequest.phone, BookingRequest.country, BookingRequest.created_at)),
        ("trip_plan", TripPlan.created_at, select(TripPlan.email, TripPlan.full_name, TripPlan.phone, TripPlan.country, TripPlan.created_at)),
        ("chat", Conversation.created_at, select(Conversation.customer_email, Conversation.customer_name, null(), null(), Conversation.created_at)),
    ]
    for source, at_col, query in sources:
        # Only emails without a profile yet, oldest first (so a profile takes the earliest name).
        for email, name, phone, country, created_at in db.execute(query.order_by(at_col)):
            key = (email or "").strip().lower()
            if not key or key in known:
                continue
            known.add(key)
            db.add(Customer(name=name or key, email=key, phone=phone, country=country, tags=[], source=source, created_at=created_at))
            created += 1
    if created:
        db.flush()
    return created


def _customer_for_lead(db: Session, lead: Lead, staff: Staff) -> None:
    if lead.customer_id:
        return
    customer = _live_customer_by_email(db, lead.email) if lead.email else None
    if customer is None:
        customer = Customer(name=lead.name, email=lead.email, phone=lead.phone, company=lead.company, tags=[],
                            source="lead", assigned_to=lead.assigned_to, created_by=staff.id)
        db.add(customer)
        db.flush()
    lead.customer_id = customer.id


def _counts(db: Session, emails: list[str]) -> dict[str, tuple[int, int, int, datetime | None]]:
    if not emails:
        return {}
    out: dict[str, list] = {e: [0, 0, 0, None] for e in emails}
    for index, (model, email_col, at_col) in enumerate([
        (BookingRequest, BookingRequest.email, BookingRequest.created_at),
        (TripPlan, TripPlan.email, TripPlan.created_at),
        (Conversation, Conversation.customer_email, Conversation.last_message_at),
    ]):
        rows = db.execute(
            select(func.lower(email_col), func.count(), func.max(at_col)).where(func.lower(email_col).in_(emails)).group_by(func.lower(email_col))
        )
        for email, count, latest in rows:
            out[email][index] = count
            if latest and (out[email][3] is None or latest > out[email][3]):
                out[email][3] = latest
    return {k: tuple(v) for k, v in out.items()}  # type: ignore[misc]


def _customer_out(db: Session, rows: list[Customer], model: type[CustomerOut] = CustomerOut) -> list[CustomerOut]:
    people = people_by_id(db, {r.assigned_to for r in rows})
    counts = _counts(db, [r.email for r in rows if r.email])
    out = []
    for row in rows:
        item = model.model_validate(row)
        item.assignee = people.get(row.assigned_to) if row.assigned_to else None
        if row.email and row.email in counts:
            item.bookings, item.trip_plans, item.conversations, item.last_activity_at = counts[row.email]
        out.append(item)
    return out


def _get_customer(db: Session, customer_id: int) -> Customer:
    row = db.get(Customer, customer_id)
    if row is None or row.deleted_at is not None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Customer not found")
    return row


@router.get("/customers", response_model=list[CustomerOut])
def list_customers(
    q: str | None = Query(default=None, max_length=120),
    tag: str | None = Query(default=None, max_length=60),
    assigned: Literal["me", "unassigned"] | None = None,
    limit: int = Query(default=100, ge=1, le=500),
    offset: int = Query(default=0, ge=0),
    staff: Staff = Depends(require("customers.view")),
    db: Session = Depends(get_db),
) -> list[CustomerOut]:
    if sync_customers(db):
        db.commit()
    query = select(Customer).where(Customer.deleted_at.is_(None))
    if q:
        like = f"%{q.strip()}%"
        query = query.where(or_(Customer.name.ilike(like), Customer.email.ilike(like), Customer.company.ilike(like), Customer.phone.ilike(like)))
    if assigned == "me":
        query = query.where(Customer.assigned_to == staff.id)
    elif assigned == "unassigned":
        query = query.where(Customer.assigned_to.is_(None))
    rows = list(db.scalars(query.order_by(Customer.created_at.desc(), Customer.id.desc()).offset(offset).limit(limit if not tag else 500)))
    if tag:
        rows = [r for r in rows if tag in (r.tags or [])][:limit]
    return _customer_out(db, rows)


@router.post("/customers", response_model=CustomerOut, status_code=status.HTTP_201_CREATED)
def create_customer(payload: CustomerIn, request: Request, staff: Staff = Depends(require("customers.create")), db: Session = Depends(get_db)) -> CustomerOut:
    data = payload.model_dump()
    ensure_user(db, data["assigned_to"])
    if data["email"]:
        data["email"] = str(data["email"]).lower()
        if _live_customer_by_email(db, data["email"]):
            raise HTTPException(status.HTTP_409_CONFLICT, "A customer with this email already exists.")
    data["tags"] = sorted(set(data["tags"]))[:20]
    row = Customer(**data, source="manual", created_by=staff.id)
    db.add(row)
    db.flush()
    notify(db, row.assigned_to, "customer.assigned", f"Customer assigned to you: {row.name}", link=f"/admin/crm/customers/{row.id}", actor_id=staff.id)
    audit(db, staff.user, "customer.create", f"{staff.user.name} added customer {row.name}", entity_type="customer", entity_id=row.id, request=request)
    db.commit()
    return _customer_out(db, [row])[0]


@router.get("/customers/{customer_id}", response_model=CustomerDetail)
def get_customer(customer_id: int, staff: Staff = Depends(require("customers.view")), db: Session = Depends(get_db)) -> CustomerOut:
    row = _get_customer(db, customer_id)
    detail = _customer_out(db, [row], CustomerDetail)[0]
    assert isinstance(detail, CustomerDetail)
    timeline: list[TimelineItem] = []
    if row.email:
        email = row.email.lower()
        if staff.can("orders.view"):
            for b in db.scalars(select(BookingRequest).where(func.lower(BookingRequest.email) == email).limit(100)):
                timeline.append(TimelineItem(kind="booking", id=b.id, title=f"{b.kind.value.title()} request {b.reference}",
                                             detail=b.item_title, status=b.status.value, link=f"/admin/orders?booking={b.id}", at=b.created_at))
            for p in db.scalars(select(TripPlan).where(func.lower(TripPlan.email) == email).limit(100)):
                timeline.append(TimelineItem(kind="trip_plan", id=p.id, title=f"Trip plan {p.reference}",
                                             detail=f"{p.days} days, {p.adults} adults", status=p.status.value, link=f"/admin/trips/{p.id}", at=p.created_at))
        if staff.can("support.view"):
            for c in db.scalars(select(Conversation).where(func.lower(Conversation.customer_email) == email).limit(100)):
                timeline.append(TimelineItem(kind="conversation", id=c.id, title="Website chat", link=f"/admin/support?c={c.id}", at=c.last_message_at))
    people = people_by_id(db, set())
    for a in _activities(db, customer_id=row.id):
        timeline.append(TimelineItem(kind="activity", id=a.id, title=a.kind.title(), detail=a.body,
                                     status=a.actor.name if a.actor else None, at=a.created_at))
    for t in db.scalars(select(Task).where(Task.related_type == "customer", Task.related_id == row.id, Task.deleted_at.is_(None))):
        timeline.append(TimelineItem(kind="task", id=t.id, title=t.title, status=t.status.value, link=f"/admin/tasks?task={t.id}", at=t.created_at))
    detail.timeline = sorted(timeline, key=lambda i: i.at, reverse=True)
    if staff.can("leads.view"):
        leads = list(db.scalars(select(Lead).where(Lead.deleted_at.is_(None), or_(Lead.customer_id == row.id, func.lower(Lead.email) == (row.email or "-")))))
        people = people_by_id(db, {lead.assigned_to for lead in leads})
        detail.leads = [_lead_out(staff, lead, people) for lead in leads]
    return detail


@router.patch("/customers/{customer_id}", response_model=CustomerOut)
def update_customer(
    customer_id: int, payload: CustomerUpdate, request: Request, staff: Staff = Depends(require("customers.edit")), db: Session = Depends(get_db)
) -> CustomerOut:
    row = _get_customer(db, customer_id)
    changes = payload.model_dump(exclude_unset=True)
    if "assigned_to" in changes and changes["assigned_to"] != row.assigned_to:
        ensure_user(db, changes["assigned_to"])
        notify(db, changes["assigned_to"], "customer.assigned", f"Customer assigned to you: {row.name}", link=f"/admin/crm/customers/{row.id}", actor_id=staff.id)
    if changes.get("email"):
        changes["email"] = str(changes["email"]).lower()
        other = _live_customer_by_email(db, changes["email"])
        if other and other.id != row.id:
            raise HTTPException(status.HTTP_409_CONFLICT, "Another customer already has this email.")
    if changes.get("tags") is not None:
        changes["tags"] = sorted(set(changes["tags"]))[:20]
    for field, value in changes.items():
        if field == "name" and not value:
            continue
        setattr(row, field, value)
    audit(db, staff.user, "customer.update", f"{staff.user.name} updated customer {row.name}", entity_type="customer", entity_id=row.id,
          meta={"fields": sorted(changes)}, request=request)
    db.commit()
    return _customer_out(db, [row])[0]


@router.delete("/customers/{customer_id}", response_model=Ok)
def delete_customer(customer_id: int, request: Request, staff: Staff = Depends(require("customers.delete")), db: Session = Depends(get_db)) -> Ok:
    row = _get_customer(db, customer_id)
    row.deleted_at = now()
    audit(db, staff.user, "customer.delete", f"{staff.user.name} deleted customer {row.name}", entity_type="customer", entity_id=row.id, request=request)
    db.commit()
    return Ok()


@router.post("/customers/{customer_id}/activities", response_model=ActivityOut, status_code=status.HTTP_201_CREATED)
def add_customer_activity(
    customer_id: int, payload: ActivityIn, staff: Staff = Depends(require("customers.edit")), db: Session = Depends(get_db)
) -> ActivityOut:
    row = _get_customer(db, customer_id)
    activity = CrmActivity(customer_id=row.id, kind=payload.kind, body=payload.body, actor_id=staff.id)
    db.add(activity)
    db.commit()
    return ActivityOut(id=activity.id, kind=activity.kind, body=activity.body, actor=people_by_id(db, {staff.id}).get(staff.id), created_at=activity.created_at)
