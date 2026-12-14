"""Transactional email through Brevo (https://developers.brevo.com/reference/sendtransacemail).

Only short account emails are sent: sign-in codes, new-device alerts, password resets and
"password changed" notices. With no BREVO_API_KEY configured `send_email` sends nothing and
returns False, so the site works without email (features that need it simply stay off).
"""

import json
import logging
import urllib.error
import urllib.request
from html import escape

from app.config import get_settings

log = logging.getLogger("steppeum.mail")
_API = "https://api.brevo.com/v3/smtp/email"


def send_email(to_email: str, to_name: str, subject: str, paragraphs: list[str], *, button: tuple[str, str] | None = None,
               footer: str | None = None, tag: str = "account") -> bool:
    """Send a plain, branded email. `paragraphs` are plain text (escaped); `button` is (label, url); `footer`
    replaces the default security-email footer (plain text, escaped)."""
    settings = get_settings()
    if not settings.mail_enabled:
        log.info("Email not configured; skipped an email to %s", _mask(to_email))
        return False
    html = _render(paragraphs, button, footer)
    text = "\n\n".join(paragraphs + ([f"{button[0]}: {button[1]}"] if button else []) + ([footer] if footer else []))
    body = {
        "sender": {"email": settings.mail_from_email, "name": settings.mail_from_name},
        "to": [{"email": to_email, "name": to_name[:70] or to_email}],
        "subject": subject,
        "htmlContent": html,
        "textContent": text,
        "tags": [tag],
    }
    request = urllib.request.Request(
        _API,
        data=json.dumps(body).encode(),
        headers={"api-key": settings.brevo_api_key or "", "content-type": "application/json", "accept": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=10) as response:  # noqa: S310 (fixed https URL)
            ok = 200 <= response.status < 300
            try:
                message_id = str(json.loads(response.read() or b"{}").get("messageId", ""))[:120]
            except (ValueError, OSError):
                message_id = ""
            # Evidence that Brevo accepted it (find the message in Brevo › Transactional › Logs by this id).
            # Printed, so it shows in the hosting logs; only the masked address and Brevo's id, never the content.
            print(f"Email ({body['tags'][0]}) to {_mask(to_email)}: Brevo {response.status} messageId={message_id or '-'}", flush=True)
            return ok
    except (urllib.error.URLError, TimeoutError) as error:
        # Never log the API key, the subject or the body: sign-in codes and reset links live there.
        # Brevo's short error code (e.g. "unauthorized", "invalid_parameter") is safe and says why.
        reason = ""
        if isinstance(error, urllib.error.HTTPError):
            try:
                reason = str(json.loads(error.read() or b"{}").get("code", ""))[:40]
            except (ValueError, OSError):
                pass
        log.warning("Email (%s) to %s failed: %s %s", body["tags"][0], _mask(to_email),
                    getattr(error, "code", error.__class__.__name__), reason)
        return False


_SECURITY_FOOTER = "This is an automatic security email. If you didn&#x27;t expect it, please contact us through steppeum.com."


def _mask(address: str) -> str:
    """j***@gmail.com — enough to tell accounts apart in logs without writing the address out."""
    local, _, domain = address.partition("@")
    return f"{local[:1]}***@{domain}" if domain else f"{local[:1]}*** (not an email address)"


def _render(paragraphs: list[str], button: tuple[str, str] | None, footer: str | None = None) -> str:
    blocks = "".join(f'<p style="margin:0 0 16px;line-height:1.55">{escape(p)}</p>' for p in paragraphs)
    if button:
        label, url = button
        blocks += (
            f'<p style="margin:24px 0"><a href="{escape(url, quote=True)}" style="background:#0b1522;color:#f6f1e7;'
            f'padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:600">{escape(label)}</a></p>'
        )
    return (
        '<div style="font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#1d2430;max-width:520px;margin:0 auto;padding:24px">'
        '<p style="font-weight:700;letter-spacing:.12em;color:#9a6a3a;margin:0 0 24px">STEPPEUM</p>'
        f"{blocks}"
        f'<p style="margin:32px 0 0;color:#6b7280;font-size:13px">{escape(footer) if footer else _SECURITY_FOOTER}</p></div>'
    )
