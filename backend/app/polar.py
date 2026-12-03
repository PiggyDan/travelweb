"""Card payments through Polar (polar.sh, merchant of record) for STEPPEUM Learn.

Polar hosts the payment page, charges the card and pays the money out to the owner. We only:
  1. open a Polar checkout for an order (server side, with the secret token), and
  2. unlock the course when Polar says the order is paid: either its signed webhook, or our own
     server-to-server lookup when the customer comes back. The browser can never mark anything paid.

Product IDs are not secrets (they appear on Polar's public checkout pages); the token and the webhook
secret are, and live only in environment variables (POLAR_ACCESS_TOKEN, POLAR_WEBHOOK_SECRET).
"""

import base64
import hashlib
import hmac
import json
import logging
import time
import urllib.error
import urllib.parse
import urllib.request
from typing import Any

from app.config import get_settings

log = logging.getLogger(__name__)

# Live Polar products (one-time, USD), created 2026-11-30. Slug -> Polar product ID.
POLAR_PRODUCTS: dict[str, str] = {
    "all-courses": "3f31c643-89ad-4700-b245-2280ec1ce5cf",
    "mongolian-for-beginners-a1": "139047cf-d5f3-4e13-9e5f-20574f2825eb",
    "traditional-script-first-steps": "2b6424d3-80a1-493f-be2b-090a9828a02d",
    "life-in-the-ger": "c6788d1c-0324-43ba-a4d3-217355117414",
    "mongolian-music-and-arts": "c4cdf9ac-14d8-4abb-ae9a-f9278e1332ab",
}

_TOLERANCE_SECONDS = 5 * 60
# Cloudflare in front of api.polar.sh rejects Python's default User-Agent.
_USER_AGENT = "SteppeumLearn/1.0"


class PolarError(Exception):
    pass


def card_enabled() -> bool:
    s = get_settings()
    return bool(s.polar_access_token and s.polar_webhook_secret)


def _request(method: str, path: str, body: dict[str, Any] | None = None, query: dict[str, str] | None = None) -> Any:
    s = get_settings()
    if not s.polar_access_token:
        raise PolarError("Card payments aren't configured.")
    url = s.polar_api_url.rstrip("/") + path + (("?" + urllib.parse.urlencode(query)) if query else "")
    req = urllib.request.Request(
        url,
        method=method,
        data=json.dumps(body).encode() if body is not None else None,
        headers={
            "Authorization": f"Bearer {s.polar_access_token}",
            "Accept": "application/json",
            "Content-Type": "application/json",
            "User-Agent": _USER_AGENT,
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=15) as res:
            return json.loads(res.read() or b"null")
    except urllib.error.HTTPError as e:
        detail = e.read()[:500].decode(errors="replace")
        log.warning("Polar %s %s failed: %s %s", method, path, e.code, detail)
        raise PolarError(f"Polar returned {e.code}") from e
    except (urllib.error.URLError, TimeoutError) as e:
        log.warning("Polar %s %s unreachable: %s", method, path, e)
        raise PolarError("Polar is unreachable") from e


def create_checkout(*, product_id: str, order_reference: str, student_id: int, email: str, name: str,
                    success_url: str) -> dict[str, Any]:
    """Opens a hosted Polar checkout. Its metadata is copied onto the resulting Polar order."""
    return _request("POST", "/checkouts/", {
        "products": [product_id],
        "success_url": success_url,
        "customer_email": email,
        "customer_name": name[:120],
        "external_customer_id": f"learn-{student_id}",
        "metadata": {"order_reference": order_reference, "student_id": student_id},
    })


# Products made by this backend (newer courses) carry metadata {"slug": <course slug>}. Found once per
# server instance, then cached. The token belongs to our Polar organization, so only our products show.
_found: dict[str, str] = {}
# Their current price in cents, as Polar listed it (so a checkout can fix a stale price first).
_found_cents: dict[str, int] = {}


def _lookup(slug: str) -> str | None:
    if slug in POLAR_PRODUCTS:
        return POLAR_PRODUCTS[slug]
    if slug in _found:
        return _found[slug]
    page = 1
    while True:
        data = _request("GET", "/products/", query={"is_archived": "false", "limit": "100", "page": str(page)}) or {}
        for p in data.get("items") or []:
            s = (p.get("metadata") or {}).get("slug")
            if s and s not in _found and p.get("id"):
                _found[s] = str(p["id"])
                fixed = [x for x in p.get("prices") or [] if x.get("amount_type") == "fixed" and not x.get("is_archived")]
                if fixed and isinstance(fixed[0].get("price_amount"), int):
                    _found_cents[s] = fixed[0]["price_amount"]
        if page >= int((data.get("pagination") or {}).get("max_page") or 1):
            break
        page += 1
    return _found.get(slug)


def known_product_id(slug: str) -> str | None:
    """Our Polar product for this course, or None. Never creates one."""
    return _lookup(slug)


def product_matches(product_id: str, slug: str) -> bool:
    """Is this Polar product ours and for this course? Asked of Polar itself, not taken from the caller."""
    if not product_id:
        return False
    if slug in POLAR_PRODUCTS:
        return POLAR_PRODUCTS[slug] == product_id
    if _found.get(slug) == product_id:
        return True
    p = _request("GET", f"/products/{urllib.parse.quote(product_id, safe='')}") or {}
    return (p.get("metadata") or {}).get("slug") == slug


def ensure_product(slug: str, title: str, cents: int) -> str:
    """Our Polar product for this course at this price: the existing one (its price corrected first if
    our price has changed since it was made), or a new one-time USD product."""
    found = _lookup(slug)
    if found:
        if slug not in POLAR_PRODUCTS and _found_cents.get(slug) != cents:
            set_product_price(found, cents)
            _found_cents[slug] = cents
        return found
    p = _request("POST", "/products/", {
        "name": title[:250],
        "description": f"STEPPEUM Learn: {title}. Online course with lifetime access.",
        "recurring_interval": None,
        "prices": [{"amount_type": "fixed", "price_amount": cents, "price_currency": "usd"}],
        "metadata": {"slug": slug},
    }) or {}
    if not p.get("id"):
        raise PolarError("Polar didn't return a product")
    _found[slug] = str(p["id"])
    _found_cents[slug] = cents
    log.info("Created Polar product %s for %s", p["id"], slug)
    return _found[slug]


def set_product_price(product_id: str, cents: int) -> None:
    """Replaces the product's price with one fixed USD price (Polar archives the old one; checkouts
    already open keep theirs)."""
    _request("PATCH", f"/products/{urllib.parse.quote(product_id, safe='')}",
             {"prices": [{"amount_type": "fixed", "price_amount": cents, "price_currency": "usd"}]})


def get_order(polar_order_id: str) -> dict[str, Any]:
    return _request("GET", f"/orders/{urllib.parse.quote(polar_order_id, safe='')}")


def orders_for_checkout(checkout_id: str) -> list[dict[str, Any]]:
    data = _request("GET", "/orders/", query={"checkout_id": checkout_id, "limit": "10"})
    return list((data or {}).get("items") or [])


def _keys(secret: str) -> list[bytes]:
    """HMAC keys to try. Standard Webhooks (Polar endpoints created from 8 Sep 2026): base64 after
    the whsec_ prefix. Older Polar endpoints: the UTF-8 bytes of the whole secret string."""
    keys = []
    if secret.startswith("whsec_"):
        try:
            keys.append(base64.b64decode(secret[len("whsec_"):], validate=True))
        except ValueError:
            pass
    keys.append(secret.encode())
    return keys


def verify_webhook(body: bytes, headers: dict[str, str], *, now: float | None = None) -> bool:
    """Checks a Polar webhook's Standard Webhooks signature and timestamp. Constant-time compare."""
    secret = get_settings().polar_webhook_secret
    msg_id, ts, sigs = headers.get("webhook-id"), headers.get("webhook-timestamp"), headers.get("webhook-signature")
    if not (secret and msg_id and ts and sigs):
        return False
    try:
        if abs((now if now is not None else time.time()) - int(ts)) > _TOLERANCE_SECONDS:
            return False
    except ValueError:
        return False
    signed = f"{msg_id}.{ts}.".encode() + body
    expected = [base64.b64encode(hmac.new(k, signed, hashlib.sha256).digest()) for k in _keys(secret)]
    for part in sigs.split():
        version, _, sig = part.partition(",")
        if version == "v1" and any(hmac.compare_digest(sig.encode(), e) for e in expected):
            return True
    return False
