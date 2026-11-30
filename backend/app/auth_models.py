"""Sign-in security for staff and students: known devices, emailed sign-in codes, reset links.

All tables are NEW (`auth_*`), so `Base.metadata.create_all()` adds them without touching existing
data. Secrets (device tokens, codes, reset tokens) are stored only as SHA-256 hashes.
"""

from datetime import datetime

from sqlalchemy import DateTime, Index, Integer, String
from sqlalchemy.orm import Mapped, mapped_column

from app.db import Base
from app.models import utcnow

STAFF = "staff"
STUDENT = "student"


class KnownDevice(Base):
    """A browser that has signed in to an account before. A sign-in from any other browser triggers an alert."""

    __tablename__ = "auth_known_devices"
    __table_args__ = (Index("ix_auth_known_devices_subject", "subject_type", "subject_id", "device_hash", unique=True),)

    id: Mapped[int] = mapped_column(primary_key=True)
    subject_type: Mapped[str] = mapped_column(String(10))  # staff | student
    subject_id: Mapped[int] = mapped_column(Integer)
    device_hash: Mapped[str] = mapped_column(String(64))
    user_agent: Mapped[str | None] = mapped_column(String(300))
    ip: Mapped[str | None] = mapped_column(String(64))
    first_seen_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    last_seen_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)


class LoginChallenge(Base):
    """Step two of a staff sign-in: a 6-digit code emailed after the password was accepted."""

    __tablename__ = "auth_login_challenges"

    id: Mapped[int] = mapped_column(primary_key=True)
    token_hash: Mapped[str] = mapped_column(String(64), unique=True, index=True)
    code_hash: Mapped[str] = mapped_column(String(64))
    admin_id: Mapped[int] = mapped_column(Integer, index=True)
    attempts: Mapped[int] = mapped_column(Integer, default=0)
    ip: Mapped[str | None] = mapped_column(String(64))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    expires_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))


class StudentResetToken(Base):
    """A single-use "forgot password" link for a STEPPEUM Learn student."""

    __tablename__ = "auth_student_reset_tokens"

    id: Mapped[int] = mapped_column(primary_key=True)
    token_hash: Mapped[str] = mapped_column(String(64), unique=True, index=True)
    student_id: Mapped[int] = mapped_column(Integer, index=True)
    ip: Mapped[str | None] = mapped_column(String(64), index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    expires_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    used_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
