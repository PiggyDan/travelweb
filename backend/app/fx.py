"""Today's tögrög price for a dollar price, at the Bank of Mongolia's official USD rate.

Every course is priced in USD; its MNT price is USD × the official rate, rounded to the nearest 1,000₮.
The rate is fetched from mongolbank.mn (published each business day) and kept for an hour per server
instance. If the bank can't be reached and no rate was fetched in the last week, callers fall back to
the fixed ₮ prices in app/learn_catalog.py, so a bank outage never stops a sale.
"""

import json
import logging
import threading
import time
import urllib.request
from datetime import date, timedelta
from decimal import ROUND_HALF_UP, Decimal, InvalidOperation

from app.config import get_settings

log = logging.getLogger(__name__)

_FRESH_SECONDS = 60 * 60          # re-ask the bank after an hour
_RETRY_SECONDS = 10 * 60          # after a failure, wait before asking again
_STALE_SECONDS = 7 * 24 * 60 * 60  # an old rate is still better than none, for up to a week
# A sanity band (₮ per $): anything outside it is a parsing problem, not a real rate.
_MIN_RATE, _MAX_RATE = Decimal("1000"), Decimal("20000")
_STEP = Decimal("1000")

_lock = threading.Lock()
_state: dict[str, object] = {"rate": None, "rate_date": None, "fetched_at": 0.0, "tried_at": 0.0}


def _fetch() -> tuple[Decimal, str] | None:
    """The latest published USD rate and its date, or None."""
    s = get_settings()
    today = date.today()
    body = json.dumps({"startDate": (today - timedelta(days=10)).isoformat(), "endDate": today.isoformat()}).encode()
    req = urllib.request.Request(s.fx_url, data=body, method="POST", headers={
        "Content-Type": "application/json", "Accept": "application/json", "User-Agent": "Mozilla/5.0 (SteppeumLearn)",
    })
    try:
        with urllib.request.urlopen(req, timeout=5) as res:
            data = json.loads(res.read() or b"null") or {}
    except Exception as e:  # network, HTTP or JSON errors: all mean "no rate right now"
        log.warning("Bank of Mongolia rate unavailable: %s", e)
        return None
    rows = [r for r in data.get("data") or [] if isinstance(r, dict) and r.get("USD") and r.get("RATE_DATE")]
    if not rows:
        return None
    latest = max(rows, key=lambda r: str(r["RATE_DATE"]))
    try:
        rate = Decimal(str(latest["USD"]).replace(",", ""))
    except InvalidOperation:
        return None
    if not (_MIN_RATE <= rate <= _MAX_RATE):
        log.warning("Ignoring an implausible USD rate: %s", latest["USD"])
        return None
    return rate, str(latest["RATE_DATE"])


def usd_rate() -> tuple[Decimal, str] | None:
    """(₮ per $1, the bank's date for it), or None when live rates are off or unavailable."""
    if not get_settings().fx_live:
        return None
    now = time.time()
    with _lock:
        rate, fetched_at, tried_at = _state["rate"], float(_state["fetched_at"]), float(_state["tried_at"])
        if rate is not None and now - fetched_at < _FRESH_SECONDS:
            return rate, str(_state["rate_date"])  # type: ignore[return-value]
        if now - tried_at >= _RETRY_SECONDS or rate is None and now - tried_at >= 60:
            _state["tried_at"] = now
            got = _fetch()
            if got:
                _state["rate"], _state["rate_date"], _state["fetched_at"] = got[0], got[1], now
                return got
        if _state["rate"] is not None and now - float(_state["fetched_at"]) < _STALE_SECONDS:
            return _state["rate"], str(_state["rate_date"])  # type: ignore[return-value]
    return None


def mnt_for(usd: Decimal, rate: Decimal) -> Decimal:
    """The tögrög price for a dollar price: USD × rate, to the nearest 1,000₮."""
    return ((usd * rate) / _STEP).quantize(Decimal("1"), rounding=ROUND_HALF_UP) * _STEP


def _reset() -> None:
    """For tests."""
    with _lock:
        _state.update(rate=None, rate_date=None, fetched_at=0.0, tried_at=0.0)
