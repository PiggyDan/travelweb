"""Shared pieces for the hub routers: wire formats, people lookups, small validators."""

import hashlib
import secrets
from datetime import UTC, datetime
from typing import Annotated

from fastapi import HTTPException, status
from pydantic import StringConstraints
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.hub_models import StaffProfile
from app.models import AdminUser
from app.rbac import ROLES, role_of
from app.schemas import ApiModel, UtcDatetime

Short = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=160)]
OptShort = Annotated[str, StringConstraints(strip_whitespace=True, max_length=160)] | None
Body = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=8000)]
OptBody = Annotated[str, StringConstraints(strip_whitespace=True, max_length=8000)] | None
Password = Annotated[str, StringConstraints(min_length=10, max_length=200)]
Username = Annotated[str, StringConstraints(strip_whitespace=True, to_lower=True, pattern=r"^[a-z0-9._-]{3,40}$")]


def now() -> datetime:
    return datetime.now(UTC)


def aware(value: datetime | None) -> datetime | None:
    if value is None:
        return None
    return value if value.tzinfo else value.replace(tzinfo=UTC)


class Person(ApiModel):
    """What any staff member may see about a colleague (no email, phone or permissions)."""

    id: int
    name: str
    username: str | None = None
    role: str
    role_label: str
    department: str | None = None
    job_title: str | None = None
    avatar_url: str | None = None
    status: str = "active"
    last_active_at: UtcDatetime | None = None


def person(user: AdminUser, profile: StaffProfile | None) -> Person:
    role = role_of(profile)
    return Person(
        id=user.id,
        name=user.name,
        username=profile.username if profile else None,
        role=role.key,
        role_label=role.label,
        department=profile.department if profile else None,
        job_title=profile.job_title if profile else None,
        avatar_url=f"/api/admin/staff/{user.id}/avatar?v={int(profile.updated_at.timestamp())}"
        if profile and profile.has_avatar
        else None,
        status=profile.status.value if profile else "active",
        last_active_at=profile.last_active_at if profile else None,
    )


def people_by_id(db: Session, ids: set[int | None]) -> dict[int, Person]:
    wanted = {i for i in ids if i}
    if not wanted:
        return {}
    users = db.scalars(select(AdminUser).where(AdminUser.id.in_(wanted))).all()
    profiles = {p.user_id: p for p in db.scalars(select(StaffProfile).where(StaffProfile.user_id.in_(wanted)))}
    return {u.id: person(u, profiles.get(u.id)) for u in users}


def all_people(db: Session) -> list[Person]:
    users = db.scalars(select(AdminUser).order_by(AdminUser.name)).all()
    profiles = {p.user_id: p for p in db.scalars(select(StaffProfile))}
    return [person(u, profiles.get(u.id)) for u in users]


def ensure_user(db: Session, user_id: int | None) -> AdminUser | None:
    """Validates an assignee id from a request."""
    if user_id is None:
        return None
    user = db.get(AdminUser, user_id)
    if user is None:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, "That staff member doesn't exist.")
    return user


def new_secret_token() -> tuple[str, str]:
    token = secrets.token_urlsafe(32)
    return token, hash_token(token)


def hash_token(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()


def role_rank(key: str) -> int:
    return ROLES[key].rank if key in ROLES else 0
