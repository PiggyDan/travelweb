"""Request limits for the public Journey Builder endpoints.

`/api/journey/plan` only computes (no writes), so it is limited in memory per visitor network: cheap, and
enough to stop one client hammering an instance. On a multi-instance host the limit applies per instance.

`/api/journey/submit` writes enquiries, so it is also limited from the database (see the router), which
holds across instances: per visitor network and per email address.
"""

from __future__ import annotations

import math
import threading
import time
from collections import deque

from fastapi import HTTPException, status


class SlidingWindow:
    """At most `limit` hits per `window` seconds for each key. Thread-safe, bounded memory."""

    def __init__(self, limit: int, window: float, max_keys: int = 20_000) -> None:
        self.limit, self.window, self.max_keys = limit, window, max_keys
        self._hits: dict[str, deque[float]] = {}
        self._lock = threading.Lock()

    def hit(self, key: str, now: float | None = None) -> float | None:
        """Records a hit. Returns None if allowed, else the seconds until the next hit would be allowed."""
        now = time.monotonic() if now is None else now
        with self._lock:
            q = self._hits.get(key)
            if q is None:
                if len(self._hits) >= self.max_keys:
                    self._prune(now)
                q = self._hits[key] = deque()
            while q and q[0] <= now - self.window:
                q.popleft()
            if len(q) >= self.limit:
                return max(1.0, q[0] + self.window - now)
            q.append(now)
            return None

    def _prune(self, now: float) -> None:
        for k in [k for k, q in self._hits.items() if not q or q[-1] <= now - self.window]:
            del self._hits[k]
        if len(self._hits) >= self.max_keys:  # still full of active keys: drop the oldest half
            for k in sorted(self._hits, key=lambda k: self._hits[k][-1])[: self.max_keys // 2]:
                del self._hits[k]

    def reset(self) -> None:
        with self._lock:
            self._hits.clear()


def too_many(message: str, retry_after: float) -> HTTPException:
    return HTTPException(
        status.HTTP_429_TOO_MANY_REQUESTS, message, headers={"Retry-After": str(max(1, math.ceil(retry_after)))}
    )
