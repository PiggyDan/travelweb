"""Staff endpoints: sign-in, trip plan management and the chat inbox. All except login require a session."""

from datetime import UTC, datetime, timedelta

from fastapi import APIRouter, BackgroundTasks, Cookie, Depends, HTTPException, Query, Request, Response, status
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.audit import audit, client_ip
from app.chat import add_message, last_messages, latest_message_id, messages_after, unread_counts
from app.config import get_settings
from app.db import get_db
from app.auth_models import STAFF
from app.hub_models import AuditLog, StaffProfile, StaffStatus, SupportStatus, SupportTicket
from app.login_security import (
    check_challenge,
    email_codes_active,
    queue_new_device_alert,
    recent_challenges,
    register_device,
    start_challenge,
)
from app.models import (
    AdminUser,
    BookingRequest,
    BookingStatus,
    Conversation,
    Message,
    PartnerApplication,
    PartnerApplicationStatus,
    Sender,
    TripPlan,
    TripPlanStatus,
)
from app.schemas import (
    AdminConversation,
    AdminConversationSummary,
    AdminOut,
    AdminSummary,
    ConversationUpdate,
    LoginCodeRequest,
    LoginRequest,
    LoginResult,
    MessageCreate,
    MessageOut,
    Ok,
    TripPlanDetail,
    TripPlanSummary,
    TripPlanUpdate,
)
from app.rbac import require
from app.security import ADMIN_COOKIE, create_admin_token, get_current_admin, hash_password, verify_password

_settings = get_settings()

auth_router = APIRouter(prefix="/api/admin", tags=["admin auth"])
router = APIRouter(prefix="/api/admin", tags=["admin"], dependencies=[Depends(get_current_admin)])

# Verifying against a real hash even for unknown emails keeps response times uniform.
_DUMMY_HASH = hash_password("not-a-real-password")


# --- Auth ---------------------------------------------------------------------------------------


_LOGIN_WINDOW = timedelta(minutes=15)
_LOGIN_MAX_FAILURES = 8


def _recent_failures(db: Session, identifier: str, ip: str | None) -> int:
    since = datetime.now(UTC) - _LOGIN_WINDOW
    query = select(func.count()).select_from(AuditLog).where(
        AuditLog.action == "auth.login_failed", AuditLog.created_at >= since
    )
    # Per account and per address, so one attacker can't lock everyone out and can't spray accounts.
    by_account = db.scalar(query.where(AuditLog.entity_id == identifier[:40])) or 0
    by_ip = db.scalar(query.where(AuditLog.ip == ip)) or 0 if ip else 0
    return max(by_account, by_ip // 3)


@auth_router.post("/login", response_model=LoginResult, response_model_exclude_none=True)
def login(payload: LoginRequest, request: Request, response: Response, background: BackgroundTasks,
          db: Session = Depends(get_db)) -> LoginResult:
    identifier = str(payload.email).strip().lower()
    ip = client_ip(request)
    if _recent_failures(db, identifier, ip) >= _LOGIN_MAX_FAILURES:
        raise HTTPException(status.HTTP_429_TOO_MANY_REQUESTS, "Too many attempts. Please wait 15 minutes and try again.")

    # Sign in with an email address or a hub username.
    admin = db.scalar(select(AdminUser).where(func.lower(AdminUser.email) == identifier))
    if admin is None:
        profile = db.scalar(select(StaffProfile).where(func.lower(StaffProfile.username) == identifier))
        admin = db.get(AdminUser, profile.user_id) if profile else None
    password_ok = verify_password(admin.password_hash if admin else _DUMMY_HASH, payload.password)
    profile = db.get(StaffProfile, admin.id) if admin else None
    inactive = profile is not None and profile.status is not StaffStatus.active
    if not password_ok or admin is None or inactive:
        _fail(db, identifier, request)
        if password_ok and inactive:
            raise HTTPException(status.HTTP_403_FORBIDDEN, "This account is suspended or deactivated.")
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Wrong email or password")

    if email_codes_active():
        # Step two: the password was right, but nothing is signed in until the emailed code is entered.
        if recent_challenges(db, admin.id) >= 5:
            raise HTTPException(status.HTTP_429_TOO_MANY_REQUESTS, "Too many sign-in codes requested. Please wait 15 minutes.")
        token = start_challenge(db, admin_id=admin.id, email=admin.email, name=admin.name, request=request)
        if token is None:
            db.rollback()
            raise HTTPException(status.HTTP_503_SERVICE_UNAVAILABLE,
                                "We couldn't email your sign-in code. Please try again in a minute.")
        audit(db, admin, "auth.code_sent", f"Sign-in code emailed to {admin.name}", entity_type="staff",
              entity_id=admin.id, request=request)
        db.commit()
        return LoginResult(two_factor_required=True, challenge=token, email_hint=_mask(admin.email))

    return _finish_login(db, admin, profile, request, response, background)


@auth_router.post("/login/verify", response_model=LoginResult, response_model_exclude_none=True)
def verify_login_code(payload: LoginCodeRequest, request: Request, response: Response, background: BackgroundTasks,
                      db: Session = Depends(get_db)) -> LoginResult:
    admin_id, outcome = check_challenge(db, payload.challenge, payload.code)
    if admin_id is None:
        _fail(db, f"code:{payload.challenge[:16]}", request)
        if outcome == "expired":
            raise HTTPException(status.HTTP_410_GONE, "This code has expired. Sign in again to get a new one.")
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "That code isn't right. Check the email and try again.")
    admin = db.get(AdminUser, admin_id)
    profile = db.get(StaffProfile, admin_id)
    if admin is None or (profile is not None and profile.status is not StaffStatus.active):
        db.commit()
        raise HTTPException(status.HTTP_403_FORBIDDEN, "This account is suspended or deactivated.")
    return _finish_login(db, admin, profile, request, response, background)


def _fail(db: Session, identifier: str, request: Request) -> None:
    audit(db, None, "auth.login_failed", f"Failed sign-in for {identifier[:80]}", entity_type="login",
          entity_id=identifier[:40], request=request)
    db.commit()


def _mask(email: str) -> str:
    name, _, domain = email.partition("@")
    return f"{name[:2]}{'•' * max(1, len(name) - 2)}@{domain}" if domain else "your email"


def _finish_login(db: Session, admin: AdminUser, profile: StaffProfile | None, request: Request, response: Response,
                  background: BackgroundTasks) -> LoginResult:
    if profile is not None:
        profile.last_login_at = datetime.now(UTC)
        profile.last_active_at = profile.last_login_at
    if register_device(db, STAFF, admin.id, request, response):
        queue_new_device_alert(background, email=admin.email, name=admin.name, request=request, audience="staff")
        audit(db, admin, "auth.new_device", f"{admin.name} signed in from a new browser", entity_type="staff",
              entity_id=admin.id, request=request)
    audit(db, admin, "auth.login", f"{admin.name} signed in", entity_type="staff", entity_id=admin.id, request=request)
    db.commit()
    response.set_cookie(
        ADMIN_COOKIE,
        create_admin_token(admin.id, profile.session_version if profile else 1),
        max_age=_settings.admin_session_hours * 3600,
        httponly=True,
        secure=_settings.cookie_secure,
        samesite="lax",
        path="/",
    )
    return LoginResult(id=admin.id, email=admin.email, name=admin.name)


@auth_router.post("/logout", response_model=Ok)
def logout(request: Request, response: Response, db: Session = Depends(get_db),
           esk_admin: str | None = Cookie(default=None)) -> Ok:
    if esk_admin:
        try:
            admin = get_current_admin(esk_admin, db)
            audit(db, admin, "auth.logout", f"{admin.name} signed out", entity_type="staff", entity_id=admin.id,
                  request=request)
            db.commit()
        except HTTPException:
            pass
    response.delete_cookie(ADMIN_COOKIE, path="/")
    return Ok()


@router.get("/summary", response_model=AdminSummary)
def summary(db: Session = Depends(get_db)) -> AdminSummary:
    new_plans = db.scalar(select(func.count()).where(TripPlan.status == TripPlanStatus.new)) or 0
    unread = db.scalar(
        select(func.count(func.distinct(Message.conversation_id)))
        .join(Conversation, Conversation.id == Message.conversation_id)
        .where(Message.sender == Sender.customer, Message.id > Conversation.admin_last_read_id)
    )
    new_bookings = db.scalar(select(func.count()).where(BookingRequest.status == BookingStatus.requested)) or 0
    new_partners = (
        db.scalar(select(func.count()).where(PartnerApplication.status == PartnerApplicationStatus.new)) or 0
    )
    return AdminSummary(
        new_trip_plans=new_plans,
        unread_conversations=unread or 0,
        new_booking_requests=new_bookings,
        new_partner_applications=new_partners,
    )


# --- Trip plans ---------------------------------------------------------------------------------


def _with_chat(db: Session, plans: list[TripPlan], model: type[TripPlanSummary]) -> list[TripPlanSummary]:
    conversations = [p.conversation for p in plans if p.conversation]
    unread = unread_counts(db, conversations, for_admin=True)
    out = []
    for plan in plans:
        item = model.model_validate(plan)
        if plan.conversation:
            item.conversation_id = plan.conversation.id
            item.unread_count = unread.get(plan.conversation.id, 0)
        out.append(item)
    return out


@router.get("/trip-plans", response_model=list[TripPlanSummary], dependencies=[Depends(require("orders.view"))])
def list_trip_plans(
    status_filter: TripPlanStatus | None = Query(default=None, alias="status"),
    q: str | None = Query(default=None, max_length=120),
    db: Session = Depends(get_db),
) -> list[TripPlanSummary]:
    query = select(TripPlan).order_by(TripPlan.created_at.desc()).limit(500)
    if status_filter:
        query = query.where(TripPlan.status == status_filter)
    if q:
        like = f"%{q.strip()}%"
        query = query.where(
            TripPlan.reference.ilike(like) | TripPlan.full_name.ilike(like) | TripPlan.email.ilike(like)
        )
    return _with_chat(db, list(db.scalars(query)), TripPlanSummary)


def _get_plan(db: Session, plan_id: int) -> TripPlan:
    plan = db.get(TripPlan, plan_id)
    if plan is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Trip plan not found")
    return plan


@router.get("/trip-plans/{plan_id}", response_model=TripPlanDetail, dependencies=[Depends(require("orders.view"))])
def get_trip_plan(plan_id: int, db: Session = Depends(get_db)) -> TripPlanSummary:
    return _with_chat(db, [_get_plan(db, plan_id)], TripPlanDetail)[0]


@router.patch("/trip-plans/{plan_id}", response_model=TripPlanDetail, dependencies=[Depends(require("orders.edit"))])
def update_trip_plan(plan_id: int, payload: TripPlanUpdate, db: Session = Depends(get_db)) -> TripPlanSummary:
    plan = _get_plan(db, plan_id)
    for field, value in payload.model_dump(exclude_unset=True).items():
        if field == "status" and value is None:
            continue
        setattr(plan, field, value)
    db.commit()
    return _with_chat(db, [plan], TripPlanDetail)[0]


# --- Inbox --------------------------------------------------------------------------------------


def _summaries(db: Session, conversations: list[Conversation]) -> list[AdminConversationSummary]:
    unread = unread_counts(db, conversations, for_admin=True)
    latest = last_messages(db, [c.id for c in conversations])
    return [
        AdminConversationSummary(
            id=c.id,
            customer_name=c.customer_name,
            customer_email=c.customer_email,
            trip_plan_id=c.trip_plan_id,
            trip_reference=c.trip_plan.reference if c.trip_plan else None,
            last_message_at=c.last_message_at,
            last_message=MessageOut.model_validate(latest[c.id]) if c.id in latest else None,
            unread_count=unread.get(c.id, 0),
            ai_enabled=c.ai_enabled,
            ai_pending=c.ai_pending,
        )
        for c in conversations
    ]


@router.get("/conversations", response_model=list[AdminConversationSummary], dependencies=[Depends(require("support.view"))])
def list_conversations(db: Session = Depends(get_db)) -> list[AdminConversationSummary]:
    conversations = list(db.scalars(select(Conversation).order_by(Conversation.last_message_at.desc()).limit(300)))
    return _summaries(db, conversations)


def _get_conversation(db: Session, conversation_id: int) -> Conversation:
    conversation = db.get(Conversation, conversation_id)
    if conversation is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Conversation not found")
    return conversation


@router.get("/conversations/{conversation_id}", response_model=AdminConversation, dependencies=[Depends(require("support.view"))])
def get_conversation(
    conversation_id: int, after: int = Query(default=0, ge=0), db: Session = Depends(get_db)
) -> AdminConversation:
    """The thread (only messages newer than `after`, for polling)."""
    conversation = _get_conversation(db, conversation_id)
    summary = _summaries(db, [conversation])[0]
    messages = [MessageOut.model_validate(m) for m in messages_after(db, conversation.id, after)]
    return AdminConversation(**summary.model_dump(), messages=messages)


@router.post(
    "/conversations/{conversation_id}/messages",
    response_model=MessageOut,
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(require("support.edit"))],
)
def reply(
    conversation_id: int,
    payload: MessageCreate,
    admin: AdminUser = Depends(get_current_admin),
    db: Session = Depends(get_db),
) -> MessageOut:
    conversation = _get_conversation(db, conversation_id)
    message = add_message(db, conversation, Sender.admin, payload.body, author_name=admin.name)
    # A person has taken over; staff can switch the assistant back on from the chat header.
    conversation.ai_enabled = False
    # Replying to a new plan means the customer has been contacted.
    if conversation.trip_plan and conversation.trip_plan.status is TripPlanStatus.new:
        conversation.trip_plan.status = TripPlanStatus.contacted
    # Support workflow: the ball is now in the customer's court.
    ticket = db.get(SupportTicket, conversation.id) or SupportTicket(conversation_id=conversation.id, labels=[])
    ticket.status = SupportStatus.waiting_customer
    ticket.assignee_id = ticket.assignee_id or admin.id
    ticket.updated_at = datetime.now(UTC)
    db.add(ticket)
    db.commit()
    return MessageOut.model_validate(message)


@router.patch("/conversations/{conversation_id}", response_model=AdminConversationSummary, dependencies=[Depends(require("support.edit"))])
def update_conversation(
    conversation_id: int, payload: ConversationUpdate, db: Session = Depends(get_db)
) -> AdminConversationSummary:
    """Switch the AI assistant on or off for this conversation."""
    conversation = _get_conversation(db, conversation_id)
    conversation.ai_enabled = payload.ai_enabled
    db.commit()
    return _summaries(db, [conversation])[0]


@router.post("/conversations/{conversation_id}/read", response_model=Ok, dependencies=[Depends(require("support.view"))])
def mark_read(conversation_id: int, db: Session = Depends(get_db)) -> Ok:
    conversation = _get_conversation(db, conversation_id)
    conversation.admin_last_read_id = latest_message_id(db, conversation.id)
    db.commit()
    return Ok()
