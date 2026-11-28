"""Orders, products & inventory, the dashboard, reports, the audit log and notifications.

STEPPEUM sells tours rather than shipping goods, so:
- Orders are the existing booking requests (plus trip plans), with quoted / paid amounts recorded in
  `order_financials`. Sales figures come only from amounts staff recorded; nothing is estimated.
- Products are the tours the website publishes (its /catalog.json), read-only here because their
  content lives in the website's code.
- Inventory is each tour's scheduled departures and the seats the website shows as left.
"""

from collections import defaultdict
from datetime import UTC, date, datetime, time, timedelta


from fastapi import APIRouter, Depends, HTTPException, Query, Request, status
from sqlalchemy import func, or_, select
from sqlalchemy.orm import Session

from app.assistant import load_catalog
from app.audit import audit, notify
from app.db import get_db
from app.hub_common import OptBody, Person, aware, ensure_user, now, people_by_id
from app.hub_models import (
    AuditLog,
    Customer,
    Lead,
    LeadStatus,
    Notification,
    OrderFinancials,
    SupportStatus,
    SupportTicket,
    Task,
    TaskStatus,
)
from app.models import BookingKind, BookingRequest, BookingStatus, Conversation, Message, Sender, TripPlan, TripPlanStatus
from app.rbac import Staff, get_staff, require
from app.routers.hub_crm import OPEN_STAGES, sync_customers
from app.schemas import ApiModel, Ok, UtcDatetime

router = APIRouter(prefix="/api/admin", tags=["hub: operations"])

ATTENTION_AFTER = timedelta(hours=24)


def date_range(start: date | None, end: date | None, default_days: int = 30) -> tuple[datetime, datetime]:
    """Inclusive calendar-day range in UTC → [from, to) datetimes."""
    end = end or datetime.now(UTC).date()
    start = start or end - timedelta(days=default_days - 1)
    if start > end:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, "The start date is after the end date.")
    if (end - start).days > 731:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, "Choose a range of two years or less.")
    return datetime.combine(start, time.min, UTC), datetime.combine(end + timedelta(days=1), time.min, UTC)


# --- Orders --------------------------------------------------------------------------------------


class OrderOut(ApiModel):
    id: int
    reference: str
    kind: BookingKind
    status: BookingStatus
    item_slug: str | None
    item_title: str | None
    start_date: date | None
    end_date: date | None
    adults: int
    children: int
    full_name: str
    email: str
    phone: str | None
    country: str | None
    message: str | None
    details: dict
    locale: str | None
    admin_notes: str | None
    created_at: UtcDatetime
    updated_at: UtcDatetime
    needs_attention: bool = False
    assigned_to: int | None = None
    assignee: Person | None = None
    # Only filled in for people with financial.view.
    quoted_amount: float | None = None
    paid_amount: float | None = None
    currency: str | None = None


class OrderUpdate(ApiModel):
    status: BookingStatus | None = None
    admin_notes: OptBody = None
    assigned_to: int | None = None
    quoted_amount: float | None = None
    paid_amount: float | None = None


def _needs_attention(b: BookingRequest) -> bool:
    return b.status is BookingStatus.requested and now() - aware(b.created_at) > ATTENTION_AFTER


def _orders_out(db: Session, staff: Staff, rows: list[BookingRequest]) -> list[OrderOut]:
    money = {f.booking_id: f for f in db.scalars(select(OrderFinancials).where(OrderFinancials.booking_id.in_([r.id for r in rows])))} if rows else {}
    people = people_by_id(db, {f.assigned_to for f in money.values()})
    out = []
    for row in rows:
        item = OrderOut.model_validate(row)
        item.details = row.details or {}
        item.needs_attention = _needs_attention(row)
        fin = money.get(row.id)
        if fin:
            item.assigned_to = fin.assigned_to
            item.assignee = people.get(fin.assigned_to) if fin.assigned_to else None
            if staff.can("financial.view"):
                item.quoted_amount, item.paid_amount, item.currency = fin.quoted_amount, fin.paid_amount, fin.currency
        out.append(item)
    return out


@router.get("/orders", response_model=list[OrderOut])
def list_orders(
    q: str | None = Query(default=None, max_length=120),
    status_filter: BookingStatus | None = Query(default=None, alias="status"),
    kind: BookingKind | None = None,
    attention: bool = False,
    start: date | None = Query(default=None, alias="from"),
    end: date | None = Query(default=None, alias="to"),
    limit: int = Query(default=100, ge=1, le=500),
    offset: int = Query(default=0, ge=0),
    staff: Staff = Depends(require("orders.view")),
    db: Session = Depends(get_db),
) -> list[OrderOut]:
    query = select(BookingRequest)
    if q:
        like = f"%{q.strip()}%"
        query = query.where(or_(BookingRequest.reference.ilike(like), BookingRequest.full_name.ilike(like),
                                BookingRequest.email.ilike(like), BookingRequest.item_title.ilike(like)))
    if status_filter:
        query = query.where(BookingRequest.status == status_filter)
    if kind:
        query = query.where(BookingRequest.kind == kind)
    if attention:
        query = query.where(BookingRequest.status == BookingStatus.requested, BookingRequest.created_at < now() - ATTENTION_AFTER)
    if start or end:
        frm, to = date_range(start, end)
        query = query.where(BookingRequest.created_at >= frm, BookingRequest.created_at < to)
    rows = list(db.scalars(query.order_by(BookingRequest.created_at.desc()).offset(offset).limit(limit)))
    return _orders_out(db, staff, rows)


@router.patch("/orders/{order_id}", response_model=OrderOut)
def update_order(order_id: int, payload: OrderUpdate, request: Request, staff: Staff = Depends(require("orders.edit")), db: Session = Depends(get_db)) -> OrderOut:
    row = db.get(BookingRequest, order_id)
    if row is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Order not found")
    changes = payload.model_dump(exclude_unset=True)
    if changes.get("status") and changes["status"] != row.status:
        if changes["status"] is BookingStatus.confirmed:
            staff.ensure("orders.approve")  # confirming a booking is an approval
        audit(db, staff.user, "order.status", f"{staff.user.name} moved {row.reference} to {changes['status'].value}",
              entity_type="booking", entity_id=row.id, meta={"from": row.status.value, "to": changes["status"].value}, request=request)
        row.status = changes["status"]
    if "admin_notes" in changes:
        row.admin_notes = changes["admin_notes"]
    money_fields = {"quoted_amount", "paid_amount"} & changes.keys()
    if money_fields or "assigned_to" in changes:
        fin = db.get(OrderFinancials, row.id) or OrderFinancials(booking_id=row.id, currency="USD")
        db.add(fin)
        if "assigned_to" in changes and changes["assigned_to"] != fin.assigned_to:
            ensure_user(db, changes["assigned_to"])
            fin.assigned_to = changes["assigned_to"]
            notify(db, fin.assigned_to, "order.assigned", f"Order assigned to you: {row.reference}", link=f"/admin/orders?booking={row.id}", actor_id=staff.id)
        if money_fields:
            staff.ensure("financial.edit")
            for field in money_fields:
                value = changes[field]
                if value is not None and (value < 0 or value > 10_000_000):
                    raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, "Enter an amount between 0 and 10,000,000.")
                setattr(fin, field, value)
            fin.paid_at = now() if fin.paid_amount else None
            audit(db, staff.user, "order.financials", f"{staff.user.name} updated amounts on {row.reference}", entity_type="booking",
                  entity_id=row.id, meta={k: changes[k] for k in money_fields}, request=request)
        fin.updated_by = staff.id
    db.commit()
    return _orders_out(db, staff, [row])[0]


# --- Products & inventory ------------------------------------------------------------------------


class ProductOut(ApiModel):
    slug: str
    title: str
    type: str | None = None
    region: str | None = None
    duration_days: int | None = None
    price_from: str | None = None
    price_from_amount: float | None = None
    seasons: list[str] = []
    image: str | None = None
    url: str | None = None
    departures: int = 0
    seats_left: int | None = None
    bookings: int = 0


class DepartureOut(ApiModel):
    tour_slug: str
    tour_title: str
    start: str
    end: str | None = None
    price: str | None = None
    status: str | None = None
    seats_left: int | None = None
    requests: int = 0


class CatalogStatus(ApiModel):
    available: bool
    source: str


class ProductsOut(ApiModel):
    catalog: CatalogStatus
    products: list[ProductOut]


class InventoryOut(ApiModel):
    catalog: CatalogStatus
    departures: list[DepartureOut]


def _catalog() -> tuple[list[dict], CatalogStatus]:
    tours = load_catalog()
    from app.config import get_settings

    return tours, CatalogStatus(available=bool(tours), source=f"{get_settings().site_url}/catalog.json")


@router.get("/products", response_model=ProductsOut)
def products(_: Staff = Depends(require("products.view")), db: Session = Depends(get_db)) -> ProductsOut:
    tours, state = _catalog()
    counts = dict(db.execute(select(BookingRequest.item_slug, func.count()).where(BookingRequest.kind == BookingKind.tour).group_by(BookingRequest.item_slug)).all())
    out = []
    for t in tours:
        deps = t.get("departures") or []
        seats = [d.get("seatsLeft") for d in deps if isinstance(d.get("seatsLeft"), int)]
        out.append(ProductOut(
            slug=t["slug"], title=t["title"], type=t.get("type"), region=t.get("region"), duration_days=t.get("durationDays"),
            price_from=t.get("priceFrom"), price_from_amount=t.get("priceFromAmount"), seasons=t.get("seasons") or [],
            image=t.get("image"), url=t.get("url"), departures=len(deps), seats_left=sum(seats) if seats else None,
            bookings=counts.get(t["slug"], 0),
        ))
    return ProductsOut(catalog=state, products=out)


@router.get("/inventory", response_model=InventoryOut)
def inventory(_: Staff = Depends(require("inventory.view")), db: Session = Depends(get_db)) -> InventoryOut:
    tours, state = _catalog()
    requests = defaultdict(int)
    for slug, dep, count in db.execute(
        select(BookingRequest.item_slug, BookingRequest.departure_id, func.count())
        .where(BookingRequest.kind == BookingKind.tour, BookingRequest.status.in_([BookingStatus.requested, BookingStatus.contacted, BookingStatus.confirmed]))
        .group_by(BookingRequest.item_slug, BookingRequest.departure_id)
    ):
        requests[(slug, dep)] += count
    out = []
    for t in tours:
        for d in t.get("departures") or []:
            out.append(DepartureOut(
                tour_slug=t["slug"], tour_title=t["title"], start=d.get("start"), end=d.get("end"), price=d.get("price"),
                status=d.get("status"), seats_left=d.get("seatsLeft"),
                requests=requests.get((t["slug"], d.get("start")), 0) + requests.get((t["slug"], d.get("id")), 0),
            ))
    out.sort(key=lambda d: d.start or "")
    return InventoryOut(catalog=state, departures=out)


# --- Dashboard -----------------------------------------------------------------------------------


class Point(ApiModel):
    day: date
    value: float


class Stat(ApiModel):
    key: str
    value: float
    previous: float | None = None


class RecentCustomer(ApiModel):
    id: int
    name: str
    email: str | None
    source: str
    created_at: UtcDatetime


class ActivityItem(ApiModel):
    id: int
    action: str
    summary: str
    actor: Person | None = None
    created_at: UtcDatetime


class TeamMember(ApiModel):
    person: Person
    actions: int


class OverviewOut(ApiModel):
    range_from: date
    range_to: date
    stats: list[Stat]
    sales_series: list[Point] | None = None
    orders_series: list[Point] | None = None
    recent_customers: list[RecentCustomer] | None = None
    recent_orders: list[OrderOut] | None = None
    activity: list[ActivityItem] = []
    team: list[TeamMember] | None = None


def _series(rows: list[tuple[datetime, float]], frm: datetime, to: datetime) -> list[Point]:
    buckets: dict[date, float] = defaultdict(float)
    for at, value in rows:
        buckets[aware(at).date()] += value or 0
    days = (to - frm).days
    return [Point(day=(frm + timedelta(days=i)).date(), value=round(buckets.get((frm + timedelta(days=i)).date(), 0), 2)) for i in range(days)]


def open_support_count(db: Session) -> int:
    resolved = select(SupportTicket.conversation_id).where(SupportTicket.status == SupportStatus.resolved)
    return db.scalar(select(func.count()).select_from(Conversation).where(Conversation.id.not_in(resolved))) or 0


def _visible_tasks(staff: Staff):
    query = select(Task).where(Task.deleted_at.is_(None))
    if not staff.can("tasks.manage"):
        query = query.where(or_(Task.assignee_id == staff.id, Task.creator_id == staff.id))
    return query


@router.get("/overview", response_model=OverviewOut)
def overview(
    start: date | None = Query(default=None, alias="from"),
    end: date | None = Query(default=None, alias="to"),
    staff: Staff = Depends(get_staff),
    db: Session = Depends(get_db),
) -> OverviewOut:
    """The dashboard. Each figure is included only for people allowed to see the data behind it."""
    frm, to = date_range(start, end)
    span = to - frm
    prev_frm = frm - span
    stats: list[Stat] = []
    out = OverviewOut(range_from=frm.date(), range_to=(to - timedelta(days=1)).date(), stats=stats)

    def count(query, at_col, a, b) -> int:
        return db.scalar(query.with_only_columns(func.count()).where(at_col >= a, at_col < b)) or 0

    if staff.can("financial.view"):
        def sales(a, b):
            return float(db.scalar(select(func.coalesce(func.sum(OrderFinancials.paid_amount), 0)).where(OrderFinancials.paid_at >= a, OrderFinancials.paid_at < b)) or 0)
        stats.append(Stat(key="sales", value=sales(frm, to), previous=sales(prev_frm, frm)))
        rows = db.execute(select(OrderFinancials.paid_at, OrderFinancials.paid_amount).where(OrderFinancials.paid_at >= frm, OrderFinancials.paid_at < to)).all()
        out.sales_series = _series([(r[0], float(r[1] or 0)) for r in rows], frm, to)

    if staff.can("orders.view"):
        base = select(BookingRequest)
        stats.append(Stat(key="orders", value=count(base, BookingRequest.created_at, frm, to), previous=count(base, BookingRequest.created_at, prev_frm, frm)))
        stats.append(Stat(key="pending_orders", value=db.scalar(select(func.count()).where(BookingRequest.status == BookingStatus.requested)) or 0))
        stats.append(Stat(key="new_trip_plans", value=db.scalar(select(func.count()).where(TripPlan.status == TripPlanStatus.new)) or 0))
        rows = db.execute(select(BookingRequest.created_at).where(BookingRequest.created_at >= frm, BookingRequest.created_at < to)).all()
        out.orders_series = _series([(r[0], 1) for r in rows], frm, to)
        out.recent_orders = _orders_out(db, staff, list(db.scalars(select(BookingRequest).order_by(BookingRequest.created_at.desc()).limit(6))))

    if staff.can("customers.view"):
        if sync_customers(db):
            db.commit()
        base = select(Customer).where(Customer.deleted_at.is_(None))
        stats.append(Stat(key="new_customers", value=count(base, Customer.created_at, frm, to), previous=count(base, Customer.created_at, prev_frm, frm)))
        out.recent_customers = [RecentCustomer.model_validate(c) for c in db.scalars(base.order_by(Customer.created_at.desc()).limit(6))]

    if staff.can("leads.view"):
        stats.append(Stat(key="active_leads", value=db.scalar(select(func.count()).where(Lead.deleted_at.is_(None), Lead.status.in_(OPEN_STAGES))) or 0))

    if staff.can("support.view"):
        stats.append(Stat(key="open_support", value=open_support_count(db)))

    if staff.can("tasks.view"):
        today_start = datetime.combine(datetime.now(UTC).date(), time.min, UTC)
        due_today = _visible_tasks(staff).where(Task.status != TaskStatus.completed, Task.due_at >= today_start, Task.due_at < today_start + timedelta(days=1))
        overdue = _visible_tasks(staff).where(Task.status != TaskStatus.completed, Task.due_at < now())
        stats.append(Stat(key="tasks_due_today", value=db.scalar(due_today.with_only_columns(func.count())) or 0))
        stats.append(Stat(key="tasks_overdue", value=db.scalar(overdue.with_only_columns(func.count())) or 0))

    audit_query = select(AuditLog).where(AuditLog.action != "auth.login_failed").order_by(AuditLog.created_at.desc()).limit(12)
    if not staff.can("audit.view"):
        audit_query = audit_query.where(AuditLog.actor_id == staff.id)
    entries = list(db.scalars(audit_query))
    people = people_by_id(db, {e.actor_id for e in entries})
    out.activity = [ActivityItem(id=e.id, action=e.action, summary=e.summary, actor=people.get(e.actor_id), created_at=e.created_at) for e in entries]

    if staff.can("employees.view"):
        rows = db.execute(
            select(AuditLog.actor_id, func.count()).where(AuditLog.created_at >= frm, AuditLog.created_at < to, AuditLog.actor_id.is_not(None))
            .group_by(AuditLog.actor_id).order_by(func.count().desc()).limit(8)
        ).all()
        people = people_by_id(db, {r[0] for r in rows})
        out.team = [TeamMember(person=people[r[0]], actions=r[1]) for r in rows if r[0] in people]
    out.stats = stats  # the model copied the list at construction
    return out


# --- Reports -------------------------------------------------------------------------------------


class Breakdown(ApiModel):
    label: str
    value: float


class ReportsOut(ApiModel):
    range_from: date
    range_to: date
    orders_by_status: list[Breakdown] = []
    orders_by_kind: list[Breakdown] = []
    orders_series: list[Point] = []
    sales_series: list[Point] | None = None
    sales_total: float | None = None
    quoted_total: float | None = None
    leads_by_stage: list[Breakdown] = []
    lead_win_rate: float | None = None
    pipeline_value: float | None = None
    tasks_completed: int = 0
    tasks_created: int = 0
    support_by_status: list[Breakdown] = []
    top_products: list[Breakdown] = []


@router.get("/reports", response_model=ReportsOut)
def reports(
    start: date | None = Query(default=None, alias="from"),
    end: date | None = Query(default=None, alias="to"),
    staff: Staff = Depends(require("reports.view")),
    db: Session = Depends(get_db),
) -> ReportsOut:
    frm, to = date_range(start, end)
    out = ReportsOut(range_from=frm.date(), range_to=(to - timedelta(days=1)).date())
    in_range = (BookingRequest.created_at >= frm, BookingRequest.created_at < to)
    out.orders_by_status = [Breakdown(label=s.value, value=c) for s, c in db.execute(select(BookingRequest.status, func.count()).where(*in_range).group_by(BookingRequest.status))]
    out.orders_by_kind = [Breakdown(label=k.value, value=c) for k, c in db.execute(select(BookingRequest.kind, func.count()).where(*in_range).group_by(BookingRequest.kind))]
    out.orders_series = _series([(r[0], 1) for r in db.execute(select(BookingRequest.created_at).where(*in_range))], frm, to)
    out.top_products = [Breakdown(label=t or "—", value=c) for t, c in db.execute(
        select(BookingRequest.item_title, func.count()).where(*in_range, BookingRequest.item_title.is_not(None))
        .group_by(BookingRequest.item_title).order_by(func.count().desc()).limit(8))]
    if staff.can("financial.view"):
        rows = db.execute(select(OrderFinancials.paid_at, OrderFinancials.paid_amount).where(OrderFinancials.paid_at >= frm, OrderFinancials.paid_at < to)).all()
        out.sales_series = _series([(r[0], float(r[1] or 0)) for r in rows], frm, to)
        out.sales_total = round(sum(float(r[1] or 0) for r in rows), 2)
        out.quoted_total = float(db.scalar(
            select(func.coalesce(func.sum(OrderFinancials.quoted_amount), 0)).join(BookingRequest, BookingRequest.id == OrderFinancials.booking_id).where(*in_range)
        ) or 0)
    leads = select(Lead.status, func.count(), func.coalesce(func.sum(Lead.estimated_value), 0)).where(Lead.deleted_at.is_(None)).group_by(Lead.status)
    stage_rows = list(db.execute(leads))
    out.leads_by_stage = [Breakdown(label=s.value, value=c) for s, c, _ in stage_rows]
    won = sum(c for s, c, _ in stage_rows if s is LeadStatus.won)
    lost = sum(c for s, c, _ in stage_rows if s is LeadStatus.lost)
    out.lead_win_rate = round(won / (won + lost), 3) if won + lost else None
    out.pipeline_value = float(sum(v for s, _, v in stage_rows if s in OPEN_STAGES))
    out.tasks_created = db.scalar(select(func.count()).where(Task.created_at >= frm, Task.created_at < to, Task.deleted_at.is_(None))) or 0
    out.tasks_completed = db.scalar(select(func.count()).where(Task.completed_at >= frm, Task.completed_at < to, Task.deleted_at.is_(None))) or 0
    statuses = dict(db.execute(select(SupportTicket.status, func.count()).group_by(SupportTicket.status)).all())
    untracked = (db.scalar(select(func.count()).select_from(Conversation)) or 0) - sum(statuses.values())
    statuses[SupportStatus.new] = statuses.get(SupportStatus.new, 0) + max(untracked, 0)
    out.support_by_status = [Breakdown(label=s.value, value=c) for s, c in statuses.items() if c]
    return out


# --- Audit log -----------------------------------------------------------------------------------


class AuditOut(ApiModel):
    id: int
    action: str
    summary: str
    entity_type: str | None
    entity_id: str | None
    actor: Person | None = None
    actor_name: str | None
    meta: dict
    ip: str | None = None
    created_at: UtcDatetime


@router.get("/audit", response_model=list[AuditOut])
def audit_log(
    q: str | None = Query(default=None, max_length=120),
    action: str | None = Query(default=None, max_length=48),
    actor: int | None = None,
    start: date | None = Query(default=None, alias="from"),
    end: date | None = Query(default=None, alias="to"),
    limit: int = Query(default=100, ge=1, le=500),
    offset: int = Query(default=0, ge=0),
    staff: Staff = Depends(get_staff),
    db: Session = Depends(get_db),
) -> list[AuditOut]:
    """Everyone sees their own history; audit.view sees everyone's (with IP addresses)."""
    query = select(AuditLog)
    full = staff.can("audit.view")
    if not full:
        query = query.where(AuditLog.actor_id == staff.id)
    elif actor:
        query = query.where(AuditLog.actor_id == actor)
    if action:
        query = query.where(AuditLog.action.startswith(action))
    if q:
        query = query.where(AuditLog.summary.ilike(f"%{q.strip()}%"))
    if start or end:
        frm, to = date_range(start, end)
        query = query.where(AuditLog.created_at >= frm, AuditLog.created_at < to)
    rows = list(db.scalars(query.order_by(AuditLog.created_at.desc(), AuditLog.id.desc()).offset(offset).limit(limit)))
    people = people_by_id(db, {r.actor_id for r in rows})
    return [AuditOut(id=r.id, action=r.action, summary=r.summary, entity_type=r.entity_type, entity_id=r.entity_id,
                     actor=people.get(r.actor_id), actor_name=r.actor_name, meta=r.meta or {}, ip=r.ip if full else None,
                     created_at=r.created_at) for r in rows]


# --- Notifications -------------------------------------------------------------------------------


class NotificationOut(ApiModel):
    id: int
    kind: str
    title: str
    body: str | None
    link: str | None
    read_at: UtcDatetime | None
    created_at: UtcDatetime


class NotificationsOut(ApiModel):
    unread: int
    items: list[NotificationOut]


def _reminders(db: Session, staff: Staff) -> None:
    """Deadline and attention reminders, created when the person next checks (no scheduler needed).
    Each is deduplicated, so it appears once."""
    soon = now() + timedelta(hours=24)
    for task in db.scalars(select(Task).where(Task.assignee_id == staff.id, Task.deleted_at.is_(None), Task.status != TaskStatus.completed,
                                              Task.due_at.is_not(None), Task.due_at < soon).limit(50)):
        overdue = aware(task.due_at) < now()
        notify(db, staff.id, "task.overdue" if overdue else "task.due_soon",
               f"{'Overdue' if overdue else 'Due soon'}: {task.title}", link=f"/admin/tasks?task={task.id}",
               dedupe_key=f"task:{task.id}:{'overdue' if overdue else 'due'}:{aware(task.due_at).date()}")
    if staff.can("orders.edit"):
        stale = db.scalar(select(func.count()).where(BookingRequest.status == BookingStatus.requested, BookingRequest.created_at < now() - ATTENTION_AFTER))
        if stale:
            notify(db, staff.id, "order.attention", f"{stale} booking request{'s' if stale != 1 else ''} waiting over 24 hours",
                   link="/admin/orders?attention=1", dedupe_key=f"orders-attention:{datetime.now(UTC).date()}")


@router.get("/notifications", response_model=NotificationsOut)
def notifications(
    unread_only: bool = False, limit: int = Query(default=30, ge=1, le=100),
    staff: Staff = Depends(get_staff), db: Session = Depends(get_db),
) -> NotificationsOut:
    _reminders(db, staff)
    db.commit()
    query = select(Notification).where(Notification.user_id == staff.id)
    if unread_only:
        query = query.where(Notification.read_at.is_(None))
    rows = list(db.scalars(query.order_by(Notification.created_at.desc(), Notification.id.desc()).limit(limit)))
    unread = db.scalar(select(func.count()).where(Notification.user_id == staff.id, Notification.read_at.is_(None))) or 0
    return NotificationsOut(unread=unread, items=[NotificationOut.model_validate(r) for r in rows])


class ReadIn(ApiModel):
    ids: list[int] | None = None  # None = all


@router.post("/notifications/read", response_model=Ok)
def mark_notifications_read(payload: ReadIn, staff: Staff = Depends(get_staff), db: Session = Depends(get_db)) -> Ok:
    query = select(Notification).where(Notification.user_id == staff.id, Notification.read_at.is_(None))
    if payload.ids is not None:
        query = query.where(Notification.id.in_(payload.ids[:200]))
    for row in db.scalars(query):
        row.read_at = now()
    db.commit()
    return Ok()


# --- Nav badges ----------------------------------------------------------------------------------


class BadgesOut(ApiModel):
    orders: int = 0
    trip_plans: int = 0
    support: int = 0
    chat: int = 0
    tasks: int = 0
    notifications: int = 0
    partners: int = 0


@router.get("/badges", response_model=BadgesOut)
def badges(staff: Staff = Depends(get_staff), db: Session = Depends(get_db)) -> BadgesOut:
    from app.hub_models import TeamChannelMember, TeamMessage
    from app.models import PartnerApplication, PartnerApplicationStatus

    out = BadgesOut()
    if staff.can("orders.view"):
        out.orders = db.scalar(select(func.count()).where(BookingRequest.status == BookingStatus.requested)) or 0
        out.trip_plans = db.scalar(select(func.count()).where(TripPlan.status == TripPlanStatus.new)) or 0
    if staff.can("support.view"):
        out.support = db.scalar(
            select(func.count(func.distinct(Message.conversation_id))).join(Conversation, Conversation.id == Message.conversation_id)
            .where(Message.sender == Sender.customer, Message.id > Conversation.admin_last_read_id)
        ) or 0
    if staff.can("crm.view"):
        out.partners = db.scalar(select(func.count()).where(PartnerApplication.status == PartnerApplicationStatus.new)) or 0
    if staff.can("chats.view"):
        out.chat = db.scalar(
            select(func.count()).select_from(TeamMessage).join(TeamChannelMember, TeamChannelMember.channel_id == TeamMessage.channel_id)
            .where(TeamChannelMember.user_id == staff.id, TeamMessage.id > TeamChannelMember.last_read_id,
                   TeamMessage.author_id != staff.id, TeamMessage.deleted_at.is_(None))
        ) or 0
    out.tasks = db.scalar(select(func.count()).where(Task.assignee_id == staff.id, Task.deleted_at.is_(None), Task.status != TaskStatus.completed)) or 0
    out.notifications = db.scalar(select(func.count()).where(Notification.user_id == staff.id, Notification.read_at.is_(None))) or 0
    return out

