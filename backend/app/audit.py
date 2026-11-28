"""Audit log and notifications: small helpers every hub router uses.

The audit log is append-only by construction: there is no API to edit or delete entries, and
these helpers only ever insert.
"""

from typing import Any

from fastapi import Request
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.hub_models import AuditLog, Notification, StaffProfile
from app.models import AdminUser


def client_ip(request: Request | None) -> str | None:
    if request is None:
        return None
    # Behind Vercel / the Next.js proxy the visitor's address is the first X-Forwarded-For hop.
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        return forwarded.split(",")[0].strip()[:64]
    return request.client.host if request.client else None


def audit(
    db: Session,
    actor: AdminUser | None,
    action: str,
    summary: str,
    *,
    entity_type: str | None = None,
    entity_id: int | str | None = None,
    meta: dict[str, Any] | None = None,
    request: Request | None = None,
) -> None:
    """Adds an audit entry to the session; it is saved with the caller's commit."""
    db.add(
        AuditLog(
            actor_id=actor.id if actor else None,
            actor_name=actor.name if actor else None,
            action=action,
            summary=summary[:300],
            entity_type=entity_type,
            entity_id=str(entity_id) if entity_id is not None else None,
            meta=meta or {},
            ip=client_ip(request),
        )
    )


def notify(
    db: Session,
    user_id: int | None,
    kind: str,
    title: str,
    *,
    body: str | None = None,
    link: str | None = None,
    dedupe_key: str | None = None,
    actor_id: int | None = None,
) -> None:
    """Notifies one staff member, unless it's about their own action, they muted this kind, or the
    same reminder (dedupe_key) was already sent. Saved with the caller's commit."""
    if user_id is None or user_id == actor_id:
        return
    profile = db.get(StaffProfile, user_id)
    if profile and kind in (profile.muted_notifications or []):
        return
    if dedupe_key:
        exists = db.query(Notification.id).filter_by(user_id=user_id, dedupe_key=dedupe_key).first()
        if exists:
            return
    row = Notification(
        user_id=user_id,
        kind=kind,
        title=title[:200],
        body=body[:500] if body else None,
        link=link,
        dedupe_key=dedupe_key,
    )
    if not dedupe_key:
        db.add(row)
        return
    # A savepoint, so losing a race with a concurrent identical reminder only drops this insert.
    try:
        with db.begin_nested():
            db.add(row)
    except IntegrityError:
        pass
