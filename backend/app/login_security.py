"""New-device sign-in alerts, emailed sign-in codes for staff, and account emails.

Device recognition: each browser gets a long-lived random `stp_device` cookie (httponly). Only its
SHA-256 is stored, per account. A successful sign-in from a browser that account hasn't used
before sends an alert email. An account's first recorded browser becomes its baseline silently,
so existing accounts aren't all alerted the first time they sign in after this shipped.
"""

import hashlib
import hmac
import secrets
from datetime import UTC, datetime, timedelta, timezone

from fastapi import BackgroundTasks, Request, Response
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.audit import client_ip
from app.auth_models import KnownDevice, LoginChallenge
from app.config import get_settings
from app.mailer import send_email

_settings = get_settings()

DEVICE_COOKIE = "stp_device"
_DEVICE_DAYS = 400
CODE_MINUTES = 10
CODE_MAX_ATTEMPTS = 5
_ULAANBAATAR = timezone(timedelta(hours=8))


def sha256(value: str) -> str:
    return hashlib.sha256(value.encode()).hexdigest()


def _now() -> datetime:
    return datetime.now(UTC)


def _aware(value: datetime) -> datetime:
    return value if value.tzinfo else value.replace(tzinfo=UTC)


# --- Devices -------------------------------------------------------------------------------------


def device_token(request: Request, response: Response) -> str:
    """This browser's device token, creating (and setting) one if it has none."""
    token = request.cookies.get(DEVICE_COOKIE)
    if not token or len(token) < 32 or len(token) > 100:
        token = secrets.token_urlsafe(32)
        response.set_cookie(DEVICE_COOKIE, token, max_age=_DEVICE_DAYS * 86400, httponly=True,
                            secure=_settings.cookie_secure, samesite="lax", path="/")
    return token


def describe_device(user_agent: str | None) -> str:
    """A rough, human label such as "Chrome on Windows". Deliberately simple: it's for recognition only."""
    ua = (user_agent or "").lower()
    browser = next((name for key, name in (("edg/", "Edge"), ("opr/", "Opera"), ("samsungbrowser", "Samsung Internet"),
                                            ("firefox", "Firefox"), ("chrome", "Chrome"), ("safari", "Safari")) if key in ua), "A browser")
    system = next((name for key, name in (("iphone", "iPhone"), ("ipad", "iPad"), ("android", "Android"), ("windows", "Windows"),
                                           ("mac os", "macOS"), ("linux", "Linux")) if key in ua), "an unknown device")
    return f"{browser} on {system}"


def register_device(db: Session, subject_type: str, subject_id: int, request: Request, response: Response) -> bool:
    """Record this browser for the account. Returns True if it is NEW and the account already had others."""
    token_hash = sha256(device_token(request, response))
    known = db.scalar(select(KnownDevice).where(KnownDevice.subject_type == subject_type, KnownDevice.subject_id == subject_id,
                                                KnownDevice.device_hash == token_hash))
    ua = (request.headers.get("user-agent") or "")[:300]
    if known:
        known.last_seen_at, known.ip, known.user_agent = _now(), client_ip(request), ua
        return False
    had_others = (db.scalar(select(func.count()).select_from(KnownDevice).where(
        KnownDevice.subject_type == subject_type, KnownDevice.subject_id == subject_id)) or 0) > 0
    db.add(KnownDevice(subject_type=subject_type, subject_id=subject_id, device_hash=token_hash, user_agent=ua,
                       ip=client_ip(request)))
    return had_others


def _when(locale: str = "en") -> str:
    moment = _now().astimezone(_ULAANBAATAR)
    if locale == "mn":
        return moment.strftime("%Y-%m-%d %H:%M") + " (Улаанбаатарын цагаар)"
    return moment.strftime("%d %b %Y, %H:%M") + " Ulaanbaatar time"


def queue_new_device_alert(background: BackgroundTasks, *, email: str, name: str, request: Request, audience: str,
                           locale: str = "en") -> None:
    """Email "new sign-in to your account" after the response is sent (never slows the sign-in)."""
    device = describe_device(request.headers.get("user-agent"))
    ip = client_ip(request) or "unknown"
    when = _when(locale)
    if audience == "staff":
        subject = "New sign-in to your STEPPEUM Business Hub account"
        paragraphs = [
            f"Hi {name},",
            f"Your Business Hub account was just signed in to from a browser it hasn't used before: {device}, "
            f"IP address {ip}, on {when}.",
            "If this was you, there's nothing to do. If it wasn't, change your password straight away and tell the owner, "
            "who can sign the account out everywhere.",
        ]
        button = ("Open the Business Hub", f"{_settings.site_url.rstrip('/')}/admin")
    elif locale == "mn":
        subject = "Таны STEPPEUM Learn бүртгэлд шинэ төхөөрөмжөөс нэвтэрлээ"
        paragraphs = [
            f"Сайн байна уу, {name},",
            f"Таны бүртгэлд өмнө ашиглаж байгаагүй хөтчөөс нэвтэрлээ: {device}, IP хаяг {ip}, {when}.",
            "Хэрэв энэ та байсан бол юу ч хийх шаардлагагүй. Хэрэв та биш бол нууц үгээ даруй солиорой — "
            "ингэснээр бусад бүх төхөөрөмжөөс гаргана.",
        ]
        button = ("Нууц үгээ солих", f"{_settings.learn_site_url.rstrip('/')}/mn/profile")
    else:
        subject = "New sign-in to your STEPPEUM Learn account"
        paragraphs = [
            f"Hi {name},",
            f"Your account was just signed in to from a browser it hasn't used before: {device}, IP address {ip}, on {when}.",
            "If this was you, there's nothing to do. If it wasn't, change your password straight away — that signs out "
            "every other device.",
        ]
        button = ("Change my password", f"{_settings.learn_site_url.rstrip('/')}/en/profile")
    background.add_task(send_email, email, name, subject, paragraphs, button=button)


def queue_password_changed(background: BackgroundTasks, *, email: str, name: str, locale: str = "en") -> None:
    if locale == "mn":
        subject = "Таны STEPPEUM Learn нууц үг солигдлоо"
        paragraphs = [f"Сайн байна уу, {name},", f"Таны нууц үг {_when('mn')} солигдож, бусад бүх төхөөрөмжөөс гарлаа.",
                      "Хэрэв та өөрөө солиогүй бол «Нууц үгээ мартсан» хэсгээр шинэ нууц үг тохируулж, бидэнтэй холбогдоорой."]
    else:
        subject = "Your STEPPEUM Learn password was changed"
        paragraphs = [f"Hi {name},", f"Your password was changed on {_when()}, and every other device was signed out.",
                      "If you didn't do this, set a new password with “Forgot password” and contact us."]
    background.add_task(send_email, email, name, subject, paragraphs)


# --- Emailed sign-in codes (staff) -------------------------------------------------------------


def email_codes_active() -> bool:
    return _settings.admin_email_2fa and _settings.mail_enabled


def _code_hash(token: str, code: str) -> str:
    # Keyed by the secret and bound to its challenge, so a leaked table can't be brute-forced offline.
    return hmac.new(_settings.secret_key.encode(), f"{token}:{code}".encode(), hashlib.sha256).hexdigest()


def recent_challenges(db: Session, admin_id: int) -> int:
    since = _now() - timedelta(minutes=15)
    return db.scalar(select(func.count()).select_from(LoginChallenge).where(
        LoginChallenge.admin_id == admin_id, LoginChallenge.created_at >= since)) or 0


def start_challenge(db: Session, *, admin_id: int, email: str, name: str, request: Request) -> str | None:
    """Create a challenge and email its code. Returns the challenge token, or None if the email failed."""
    token = secrets.token_urlsafe(32)
    code = f"{secrets.randbelow(1_000_000):06d}"
    db.add(LoginChallenge(token_hash=sha256(token), code_hash=_code_hash(token, code), admin_id=admin_id,
                          ip=client_ip(request), expires_at=_now() + timedelta(minutes=CODE_MINUTES)))
    db.flush()
    sent = send_email(email, name, f"{code} is your STEPPEUM sign-in code", [
        f"Hi {name},",
        f"Your Business Hub sign-in code is {code}. It works once and expires in {CODE_MINUTES} minutes.",
        "Never share this code — STEPPEUM staff will never ask you for it. If you didn't just try to sign in, "
        "someone may know your password: change it and tell the owner.",
    ])
    return token if sent else None


def check_challenge(db: Session, token: str, code: str) -> tuple[int | None, str]:
    """(admin_id, "ok") when the code is right; (None, reason) otherwise. Wrong codes count; 5 ends the challenge."""
    row = db.scalar(select(LoginChallenge).where(LoginChallenge.token_hash == sha256(token)))
    if row is None or _aware(row.expires_at) < _now() or row.attempts >= CODE_MAX_ATTEMPTS:
        if row is not None:
            db.delete(row)
        return None, "expired"
    if not hmac.compare_digest(row.code_hash, _code_hash(token, code.strip())):
        row.attempts += 1
        return None, "wrong"
    admin_id = row.admin_id
    db.delete(row)
    return admin_id, "ok"
