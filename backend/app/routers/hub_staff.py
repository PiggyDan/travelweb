"""Employee accounts: profiles, roles, individual permissions, invitations, password resets, ownership.

Invitations and password resets are single-use links (only a SHA-256 of the token is stored) that
expire. The site has no outgoing email yet, so the person who creates one is shown the link once and
passes it on themselves. No account is ever created with a default password.
"""

from datetime import timedelta
from typing import Literal

from fastapi import APIRouter, Depends, File, HTTPException, Request, Response, UploadFile, status
from pydantic import EmailStr
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.audit import audit
from app.config import get_settings
from app.db import get_db
from app.hub_common import (
    OptShort,
    Password,
    Person,
    Short,
    Username,
    all_people,
    aware,
    hash_token,
    new_secret_token,
    now,
    person,
)
from app.hub_models import (
    StaffAvatar,
    StaffPermissionOverride,
    StaffProfile,
    StaffStatus,
    StaffToken,
    Task,
    TaskStatus,
    TokenPurpose,
)
from app.models import AdminUser
from app.rbac import (
    ALL_PERMISSIONS,
    CATALOG,
    LEGACY_ROLE,
    ROLES,
    Staff,
    assignable_roles,
    ensure_can_assign_role,
    ensure_can_grant,
    ensure_can_manage,
    get_staff,
    load_staff,
    require,
    role_of,
)
from app.schemas import ApiModel, Ok, UtcDatetime
from app.security import ADMIN_COOKIE, create_admin_token, hash_password, verify_password

_settings = get_settings()

router = APIRouter(prefix="/api/admin", tags=["hub: staff"])
# Invitation and reset links are opened by people who are not signed in.
public_router = APIRouter(prefix="/api/admin", tags=["hub: staff (public)"])

INVITE_TTL = timedelta(days=7)
RESET_TTL = timedelta(hours=24)
AVATAR_MAX_BYTES = 300_000
_IMAGE_SIGNATURES = {b"\x89PNG\r\n\x1a\n": "image/png", b"\xff\xd8\xff": "image/jpeg", b"RIFF": "image/webp"}


# --- Wire formats --------------------------------------------------------------------------------


class Me(Person):
    email: str
    phone: str | None = None
    is_owner: bool
    permissions: list[str]
    muted_notifications: list[str] = []


class StaffDetail(Person):
    email: str
    phone: str | None = None
    created_at: UtcDatetime
    last_login_at: UtcDatetime | None = None
    grants: list[str] = []
    revokes: list[str] = []
    permissions: list[str] = []
    open_tasks: int = 0
    can_manage: bool = False


class RoleOut(ApiModel):
    key: str
    label: str
    rank: int
    description: str
    permissions: list[str]


class RolesOut(ApiModel):
    roles: list[RoleOut]
    catalog: dict[str, list[str]]
    assignable: list[str]


def _me(db: Session, staff: Staff) -> Me:
    base = person(staff.user, staff.profile)
    return Me(
        **base.model_dump(),
        email=staff.user.email,
        phone=staff.profile.phone if staff.profile else None,
        is_owner=staff.is_owner,
        permissions=sorted(staff.permissions),
        muted_notifications=list(staff.profile.muted_notifications or []) if staff.profile else [],
    )


def _ensure_profile(db: Session, user: AdminUser) -> StaffProfile:
    """Staff created before roles existed have no profile; their first edit creates one that keeps
    the access they had (administrator)."""
    profile = db.get(StaffProfile, user.id)
    if profile is None:
        profile = StaffProfile(user_id=user.id, role=LEGACY_ROLE, status=StaffStatus.active, muted_notifications=[])
        db.add(profile)
        db.flush()
    return profile


def _target(db: Session, user_id: int) -> tuple[AdminUser, StaffProfile | None]:
    user = db.get(AdminUser, user_id)
    if user is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Staff member not found")
    return user, db.get(StaffProfile, user.id)


def _detail(db: Session, actor: Staff, user: AdminUser, profile: StaffProfile | None) -> StaffDetail:
    role = role_of(profile)
    overrides = list(db.scalars(select(StaffPermissionOverride).where(StaffPermissionOverride.user_id == user.id)))
    open_tasks = db.scalar(
        select(func.count()).where(
            Task.assignee_id == user.id, Task.status != TaskStatus.completed, Task.deleted_at.is_(None)
        )
    )
    from app.rbac import can_manage  # local: name clash with the field below

    return StaffDetail(
        **person(user, profile).model_dump(),
        email=user.email,
        phone=profile.phone if profile else None,
        created_at=user.created_at,
        last_login_at=profile.last_login_at if profile else None,
        grants=sorted(o.permission for o in overrides if o.allowed),
        revokes=sorted(o.permission for o in overrides if not o.allowed),
        permissions=sorted(load_staff(db, user).permissions),
        open_tasks=open_tasks or 0,
        can_manage=can_manage(actor, role, user.id),
    )


# --- Me ------------------------------------------------------------------------------------------


@router.get("/me", response_model=Me)
def me(staff: Staff = Depends(get_staff), db: Session = Depends(get_db)) -> Me:
    return _me(db, staff)


class MeUpdate(ApiModel):
    name: Short | None = None
    phone: OptShort = None
    muted_notifications: list[str] | None = None


@router.patch("/me", response_model=Me)
def update_me(payload: MeUpdate, request: Request, staff: Staff = Depends(get_staff), db: Session = Depends(get_db)) -> Me:
    changes = payload.model_dump(exclude_unset=True)
    if "name" in changes and changes["name"]:
        staff.user.name = changes["name"]
    if "phone" in changes or "muted_notifications" in changes:
        profile = _ensure_profile(db, staff.user)
        if "phone" in changes:
            profile.phone = changes["phone"]
        if "muted_notifications" in changes:
            profile.muted_notifications = sorted({k[:40] for k in changes["muted_notifications"] or []})[:40]
    audit(db, staff.user, "staff.profile_update", f"{staff.user.name} updated their profile",
          entity_type="staff", entity_id=staff.id, meta={"fields": sorted(changes)}, request=request)
    db.commit()
    return _me(db, load_staff(db, staff.user))


class PasswordChange(ApiModel):
    current_password: str
    new_password: Password


@router.post("/me/password", response_model=Ok)
def change_password(
    payload: PasswordChange, request: Request, response: Response,
    staff: Staff = Depends(get_staff), db: Session = Depends(get_db),
) -> Ok:
    if not verify_password(staff.user.password_hash, payload.current_password):
        raise HTTPException(status.HTTP_403_FORBIDDEN, "Your current password is not correct.")
    staff.user.password_hash = hash_password(payload.new_password)
    profile = _ensure_profile(db, staff.user)
    profile.session_version += 1  # signs out every other session
    audit(db, staff.user, "staff.password_change", f"{staff.user.name} changed their password",
          entity_type="staff", entity_id=staff.id, request=request)
    db.commit()
    _set_session(response, staff.user.id, profile.session_version)
    return Ok()


def _set_session(response: Response, user_id: int, version: int) -> None:
    response.set_cookie(
        ADMIN_COOKIE, create_admin_token(user_id, version), max_age=_settings.admin_session_hours * 3600,
        httponly=True, secure=_settings.cookie_secure, samesite="lax", path="/",
    )


@router.put("/me/avatar", response_model=Me)
async def upload_avatar(
    request: Request, file: UploadFile = File(...), staff: Staff = Depends(get_staff), db: Session = Depends(get_db)
) -> Me:
    data = await file.read(AVATAR_MAX_BYTES + 1)
    if len(data) > AVATAR_MAX_BYTES:
        raise HTTPException(status.HTTP_413_REQUEST_ENTITY_TOO_LARGE, "Please use an image under 300 KB.")
    # Trust the bytes, not the file name or the browser's content type.
    content_type = next((t for sig, t in _IMAGE_SIGNATURES.items() if data.startswith(sig)), None)
    if content_type == "image/webp" and data[8:12] != b"WEBP":
        content_type = None
    if content_type is None:
        raise HTTPException(status.HTTP_415_UNSUPPORTED_MEDIA_TYPE, "Use a PNG, JPEG or WebP image.")
    avatar = db.get(StaffAvatar, staff.id) or StaffAvatar(user_id=staff.id)
    avatar.content_type, avatar.data = content_type, data
    db.add(avatar)
    profile = _ensure_profile(db, staff.user)
    profile.has_avatar = True
    profile.updated_at = now()
    audit(db, staff.user, "staff.avatar_update", f"{staff.user.name} changed their picture",
          entity_type="staff", entity_id=staff.id, request=request)
    db.commit()
    return _me(db, load_staff(db, staff.user))


@router.get("/staff/{user_id}/avatar")
def avatar(user_id: int, _: Staff = Depends(get_staff), db: Session = Depends(get_db)) -> Response:
    row = db.get(StaffAvatar, user_id)
    if row is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "No picture")
    return Response(
        row.data,
        media_type=row.content_type,
        headers={"Cache-Control": "private, max-age=86400", "X-Content-Type-Options": "nosniff"},
    )


# --- Directory & roles ---------------------------------------------------------------------------


@router.get("/people", response_model=list[Person])
def people(_: Staff = Depends(get_staff), db: Session = Depends(get_db)) -> list[Person]:
    """Colleagues, for assigning work and chatting. Contact details and permissions are not included."""
    return [p for p in all_people(db) if p.status != "deactivated"]


@router.get("/roles", response_model=RolesOut)
def roles(staff: Staff = Depends(get_staff)) -> RolesOut:
    return RolesOut(
        roles=[RoleOut(key=r.key, label=r.label, rank=r.rank, description=r.description,
                       permissions=sorted(r.permissions)) for r in ROLES.values()],
        catalog={k: list(v) for k, v in CATALOG.items()},
        assignable=[r.key for r in assignable_roles(staff)],
    )


@router.get("/staff", response_model=list[StaffDetail])
def list_staff(staff: Staff = Depends(require("employees.view")), db: Session = Depends(get_db)) -> list[StaffDetail]:
    users = db.scalars(select(AdminUser).order_by(AdminUser.name)).all()
    profiles = {p.user_id: p for p in db.scalars(select(StaffProfile))}
    return [_detail(db, staff, u, profiles.get(u.id)) for u in users]


@router.get("/staff/{user_id}", response_model=StaffDetail)
def get_staff_member(user_id: int, staff: Staff = Depends(require("employees.view")), db: Session = Depends(get_db)) -> StaffDetail:
    user, profile = _target(db, user_id)
    return _detail(db, staff, user, profile)


class StaffUpdate(ApiModel):
    name: Short | None = None
    username: Username | None = None
    job_title: OptShort = None
    department: OptShort = None
    phone: OptShort = None
    role: str | None = None


@router.patch("/staff/{user_id}", response_model=StaffDetail)
def update_staff(
    user_id: int, payload: StaffUpdate, request: Request,
    staff: Staff = Depends(require("employees.edit")), db: Session = Depends(get_db),
) -> StaffDetail:
    user, profile = _target(db, user_id)
    ensure_can_manage(staff, role_of(profile), user.id)
    changes = payload.model_dump(exclude_unset=True)
    profile = _ensure_profile(db, user)
    if changes.get("role") and changes["role"] != profile.role:
        staff.ensure("employees.manage")
        ensure_can_assign_role(staff, changes["role"])
        audit(db, staff.user, "staff.role_change", f"{staff.user.name} changed {user.name}'s role to {ROLES[changes['role']].label}",
              entity_type="staff", entity_id=user.id, meta={"from": profile.role, "to": changes["role"]}, request=request)
        profile.role = changes["role"]
    if changes.get("username") and changes["username"] != profile.username:
        taken = db.scalar(select(StaffProfile).where(func.lower(StaffProfile.username) == changes["username"]))
        if taken:
            raise HTTPException(status.HTTP_409_CONFLICT, "That username is taken.")
        profile.username = changes["username"]
    if changes.get("name"):
        user.name = changes["name"]
    for field in ("job_title", "department", "phone"):
        if field in changes:
            setattr(profile, field, changes[field])
    audit(db, staff.user, "staff.update", f"{staff.user.name} updated {user.name}'s profile",
          entity_type="staff", entity_id=user.id, meta={"fields": sorted(changes)}, request=request)
    db.commit()
    return _detail(db, staff, user, profile)


class StatusChange(ApiModel):
    status: StaffStatus


@router.post("/staff/{user_id}/status", response_model=StaffDetail)
def change_status(
    user_id: int, payload: StatusChange, request: Request,
    staff: Staff = Depends(require("employees.manage")), db: Session = Depends(get_db),
) -> StaffDetail:
    user, profile = _target(db, user_id)
    ensure_can_manage(staff, role_of(profile), user.id)
    profile = _ensure_profile(db, user)
    if profile.status != payload.status:
        profile.status = payload.status
        profile.session_version += 1  # suspension takes effect on their very next request
        verb = {"active": "reactivated", "suspended": "suspended", "deactivated": "deactivated"}[payload.status.value]
        audit(db, staff.user, f"staff.{payload.status.value}", f"{staff.user.name} {verb} {user.name}",
              entity_type="staff", entity_id=user.id, request=request)
    db.commit()
    return _detail(db, staff, user, profile)


class PermissionsUpdate(ApiModel):
    grants: list[str] = []
    revokes: list[str] = []


@router.put("/staff/{user_id}/permissions", response_model=StaffDetail)
def set_permissions(
    user_id: int, payload: PermissionsUpdate, request: Request,
    staff: Staff = Depends(require("employees.manage")), db: Session = Depends(get_db),
) -> StaffDetail:
    user, profile = _target(db, user_id)
    ensure_can_manage(staff, role_of(profile), user.id)
    grants, revokes = set(payload.grants), set(payload.revokes)
    if grants & revokes:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, "A permission can't be both granted and revoked.")
    existing = {o.permission: o for o in db.scalars(select(StaffPermissionOverride).where(StaffPermissionOverride.user_id == user.id))}
    wanted = {**{p: True for p in grants}, **{p: False for p in revokes}}
    changed = {p for p in set(existing) | set(wanted) if (existing[p].allowed if p in existing else None) != wanted.get(p)}
    for permission in changed:
        # Granting or revoking alike: you can only touch permissions you hold yourself.
        ensure_can_grant(staff, permission)
    for permission in changed:
        if permission in existing:
            db.delete(existing[permission])
        if permission in wanted:
            db.add(StaffPermissionOverride(user_id=user.id, permission=permission, allowed=wanted[permission], granted_by=staff.id))
    _ensure_profile(db, user)
    if changed:
        audit(db, staff.user, "staff.permissions_change", f"{staff.user.name} changed {user.name}'s permissions",
              entity_type="staff", entity_id=user.id,
              meta={"grants": sorted(grants), "revokes": sorted(revokes), "changed": sorted(changed)}, request=request)
    db.commit()
    return _detail(db, staff, user, db.get(StaffProfile, user.id))


# --- Invitations & password resets ---------------------------------------------------------------


class InvitationIn(ApiModel):
    name: Short
    email: EmailStr
    role: str = "employee"
    department: OptShort = None
    job_title: OptShort = None


class LinkOut(ApiModel):
    url: str
    expires_at: UtcDatetime


class InvitationOut(ApiModel):
    id: int
    name: str | None
    email: str | None
    role: str | None
    created_at: UtcDatetime
    expires_at: UtcDatetime
    status: Literal["pending", "accepted", "revoked", "expired"]


def _link(path: str, token: str) -> str:
    return f"{_settings.site_url.rstrip('/')}/admin/{path}/{token}"


@router.post("/invitations", response_model=LinkOut, status_code=status.HTTP_201_CREATED)
def invite(
    payload: InvitationIn, request: Request,
    staff: Staff = Depends(require("employees.create")), db: Session = Depends(get_db),
) -> LinkOut:
    ensure_can_assign_role(staff, payload.role)
    email = str(payload.email).lower()
    if db.scalar(select(AdminUser).where(func.lower(AdminUser.email) == email)):
        raise HTTPException(status.HTTP_409_CONFLICT, "Someone with that email already has an account.")
    token, token_hash = new_secret_token()
    row = StaffToken(
        token_hash=token_hash, purpose=TokenPurpose.invitation, email=email, name=payload.name, role=payload.role,
        department=payload.department, job_title=payload.job_title, created_by=staff.id, expires_at=now() + INVITE_TTL,
    )
    db.add(row)
    audit(db, staff.user, "staff.invite", f"{staff.user.name} invited {payload.name} as {ROLES[payload.role].label}",
          entity_type="invitation", meta={"email": email, "role": payload.role}, request=request)
    db.commit()
    return LinkOut(url=_link("invite", token), expires_at=row.expires_at)


def _token_state(row: StaffToken) -> str:
    if row.used_at:
        return "accepted"
    if row.revoked_at:
        return "revoked"
    if aware(row.expires_at) < now():
        return "expired"
    return "pending"


@router.get("/invitations", response_model=list[InvitationOut])
def list_invitations(_: Staff = Depends(require("employees.view")), db: Session = Depends(get_db)) -> list[InvitationOut]:
    rows = db.scalars(
        select(StaffToken).where(StaffToken.purpose == TokenPurpose.invitation).order_by(StaffToken.created_at.desc()).limit(100)
    )
    return [InvitationOut(id=r.id, name=r.name, email=r.email, role=r.role, created_at=r.created_at,
                          expires_at=r.expires_at, status=_token_state(r)) for r in rows]


@router.delete("/invitations/{invitation_id}", response_model=Ok)
def revoke_invitation(
    invitation_id: int, request: Request, staff: Staff = Depends(require("employees.create")), db: Session = Depends(get_db)
) -> Ok:
    row = db.get(StaffToken, invitation_id)
    if row is None or row.purpose is not TokenPurpose.invitation:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Invitation not found")
    if _token_state(row) == "pending":
        row.revoked_at = now()
        audit(db, staff.user, "staff.invite_revoke", f"{staff.user.name} revoked the invitation for {row.name}",
              entity_type="invitation", entity_id=row.id, request=request)
        db.commit()
    return Ok()


@router.post("/staff/{user_id}/password-reset", response_model=LinkOut)
def password_reset_link(
    user_id: int, request: Request, staff: Staff = Depends(require("users.manage")), db: Session = Depends(get_db)
) -> LinkOut:
    user, profile = _target(db, user_id)
    ensure_can_manage(staff, role_of(profile), user.id)
    # Only the newest link works.
    for old in db.scalars(select(StaffToken).where(StaffToken.user_id == user.id, StaffToken.purpose == TokenPurpose.password_reset,
                                                   StaffToken.used_at.is_(None), StaffToken.revoked_at.is_(None))):
        old.revoked_at = now()
    token, token_hash = new_secret_token()
    row = StaffToken(token_hash=token_hash, purpose=TokenPurpose.password_reset, user_id=user.id,
                     created_by=staff.id, expires_at=now() + RESET_TTL)
    db.add(row)
    audit(db, staff.user, "staff.password_reset_link", f"{staff.user.name} created a password-reset link for {user.name}",
          entity_type="staff", entity_id=user.id, request=request)
    db.commit()
    return LinkOut(url=_link("reset", token), expires_at=row.expires_at)


def _valid_token(db: Session, token: str, purpose: TokenPurpose) -> StaffToken:
    row = db.scalar(select(StaffToken).where(StaffToken.token_hash == hash_token(token), StaffToken.purpose == purpose))
    if row is None or _token_state(row) != "pending":
        raise HTTPException(status.HTTP_410_GONE, "This link is invalid or has expired. Ask for a new one.")
    return row


class InvitationPreview(ApiModel):
    name: str | None
    email: str | None
    role_label: str


@public_router.get("/invitations/by-token/{token}", response_model=InvitationPreview)
def preview_invitation(token: str, db: Session = Depends(get_db)) -> InvitationPreview:
    row = _valid_token(db, token, TokenPurpose.invitation)
    return InvitationPreview(name=row.name, email=row.email, role_label=ROLES[row.role or "employee"].label)


class InvitationAccept(ApiModel):
    name: Short
    username: Username
    password: Password


@public_router.post("/invitations/by-token/{token}/accept", response_model=Ok)
def accept_invitation(token: str, payload: InvitationAccept, request: Request, response: Response, db: Session = Depends(get_db)) -> Ok:
    row = _valid_token(db, token, TokenPurpose.invitation)
    if db.scalar(select(AdminUser).where(func.lower(AdminUser.email) == (row.email or "").lower())):
        raise HTTPException(status.HTTP_409_CONFLICT, "An account with this email already exists.")
    if db.scalar(select(StaffProfile).where(func.lower(StaffProfile.username) == payload.username)):
        raise HTTPException(status.HTTP_409_CONFLICT, "That username is taken.")
    user = AdminUser(email=row.email, name=payload.name, password_hash=hash_password(payload.password))
    db.add(user)
    db.flush()
    role = row.role if row.role in ROLES and row.role != "owner" else "employee"
    db.add(StaffProfile(user_id=user.id, username=payload.username, role=role, status=StaffStatus.active,
                        department=row.department, job_title=row.job_title, muted_notifications=[],
                        last_login_at=now(), last_active_at=now()))
    row.used_at = now()
    row.user_id = user.id
    audit(db, user, "staff.join", f"{user.name} accepted their invitation ({ROLES[role].label})",
          entity_type="staff", entity_id=user.id, request=request)
    db.commit()
    _set_session(response, user.id, 1)
    return Ok()


class ResetIn(ApiModel):
    password: Password


@public_router.post("/password-reset/{token}", response_model=Ok)
def use_reset_link(token: str, payload: ResetIn, request: Request, db: Session = Depends(get_db)) -> Ok:
    row = _valid_token(db, token, TokenPurpose.password_reset)
    user = db.get(AdminUser, row.user_id)
    if user is None:
        raise HTTPException(status.HTTP_410_GONE, "This link is invalid or has expired.")
    user.password_hash = hash_password(payload.password)
    profile = _ensure_profile(db, user)
    profile.session_version += 1
    row.used_at = now()
    audit(db, user, "staff.password_reset", f"{user.name} set a new password with a reset link",
          entity_type="staff", entity_id=user.id, request=request)
    db.commit()
    return Ok()


# --- Ownership -----------------------------------------------------------------------------------


class OwnershipTransfer(ApiModel):
    password: str


@router.post("/staff/{user_id}/transfer-ownership", response_model=Ok)
def transfer_ownership(
    user_id: int, payload: OwnershipTransfer, request: Request, response: Response,
    staff: Staff = Depends(get_staff), db: Session = Depends(get_db),
) -> Ok:
    """Owner-only. The owner becomes an administrator; the chosen person becomes the owner."""
    if not staff.is_owner:
        raise HTTPException(status.HTTP_403_FORBIDDEN, "Only the owner can transfer ownership.")
    if not verify_password(staff.user.password_hash, payload.password):
        raise HTTPException(status.HTTP_403_FORBIDDEN, "Your password is not correct.")
    user, profile = _target(db, user_id)
    if user.id == staff.id:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, "You already own STEPPEUM.")
    profile = _ensure_profile(db, user)
    if profile.status is not StaffStatus.active:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, "Reactivate this account first.")
    profile.role = "owner"
    own = _ensure_profile(db, staff.user)
    own.role = "administrator"
    audit(db, staff.user, "staff.ownership_transfer", f"{staff.user.name} transferred ownership to {user.name}",
          entity_type="staff", entity_id=user.id, request=request)
    db.commit()
    return Ok()


__all__ = ["router", "public_router", "ALL_PERMISSIONS"]
