"""Private video storage on Cloudflare R2 (S3-compatible), through presigned URLs only.

- Video bytes never pass through this API (Vercel caps request bodies at 4.5 MB) and never enter the
  database. The browser PUTs straight to R2 with a short-lived URL signed for ONE key, ONE content type
  and ONE exact content length, so it can't upload anything else.
- The bucket stays private. Reviewers get a GET URL that expires in minutes; nothing is ever public.
- Credentials come from environment variables and never reach the browser. With them unset,
  `configured()` is False and every upload path refuses (the campaign can't open enrollment either).
- After upload the server checks the real object: size (HEAD), file signature and duration (ranged GETs
  of the MP4/QuickTime box structure; no ffmpeg needed).

SigV4 query-string signing follows AWS's documented algorithm; tests/test_campaign.py checks it against
AWS's published example.
"""

import hashlib
import hmac
import struct
import urllib.error
import urllib.parse
import urllib.request
from collections.abc import Callable
from dataclasses import dataclass
from datetime import UTC, datetime

from app.config import get_settings

ALLOWED_TYPES = {"video/mp4": "mp4", "video/quicktime": "mov"}
# ISO base media / QuickTime major brands we accept in the leading `ftyp` box.
_BRANDS = {b"isom", b"iso2", b"iso4", b"iso5", b"iso6", b"mp41", b"mp42", b"avc1", b"M4V ", b"qt  ", b"MSNV", b"dash"}
_MAX_MOOV = 32 * 1024 * 1024


class StorageError(Exception):
    pass


def configured() -> bool:
    s = get_settings()
    return all([s.campaign_r2_account_id, s.campaign_r2_access_key_id, s.campaign_r2_secret_access_key, s.campaign_r2_bucket])


# --- SigV4 presigning ------------------------------------------------------------------------------


def _hmac(key: bytes, msg: str) -> bytes:
    return hmac.new(key, msg.encode(), hashlib.sha256).digest()


def _quote(value: str, safe: str = "-_.~") -> str:
    return urllib.parse.quote(value, safe=safe)


def presign(
    *, method: str, host: str, path: str, access_key: str, secret_key: str, region: str, expires: int,
    when: datetime, headers: dict[str, str] | None = None, service: str = "s3",
) -> str:
    """A SigV4 query-string-signed URL. `path` is the raw object path ("/bucket/key"); `headers` are
    extra headers the client MUST send with exactly these values (e.g. content-type, content-length)."""
    amz_date = when.strftime("%Y%m%dT%H%M%SZ")
    day = when.strftime("%Y%m%d")
    scope = f"{day}/{region}/{service}/aws4_request"
    signed = {"host": host, **{k.lower(): str(v).strip() for k, v in (headers or {}).items()}}
    signed_names = ";".join(sorted(signed))
    query = {
        "X-Amz-Algorithm": "AWS4-HMAC-SHA256",
        "X-Amz-Credential": f"{access_key}/{scope}",
        "X-Amz-Date": amz_date,
        "X-Amz-Expires": str(expires),
        "X-Amz-SignedHeaders": signed_names,
    }
    canonical_query = "&".join(f"{_quote(k)}={_quote(v)}" for k, v in sorted(query.items()))
    canonical_uri = _quote(path, safe="/-_.~")
    canonical_headers = "".join(f"{k}:{signed[k]}\n" for k in sorted(signed))
    canonical_request = "\n".join([method, canonical_uri, canonical_query, canonical_headers, signed_names, "UNSIGNED-PAYLOAD"])
    to_sign = "\n".join(["AWS4-HMAC-SHA256", amz_date, scope, hashlib.sha256(canonical_request.encode()).hexdigest()])
    key = _hmac(_hmac(_hmac(_hmac(f"AWS4{secret_key}".encode(), day), region), service), "aws4_request")
    signature = hmac.new(key, to_sign.encode(), hashlib.sha256).hexdigest()
    return f"https://{host}{canonical_uri}?{canonical_query}&X-Amz-Signature={signature}"


# --- The R2 client ---------------------------------------------------------------------------------


@dataclass
class ObjectInfo:
    size: int


class R2Storage:
    def __init__(self) -> None:
        s = get_settings()
        if not configured():
            raise StorageError("Video storage is not configured.")
        self.host = f"{s.campaign_r2_account_id}.r2.cloudflarestorage.com"
        self.bucket = s.campaign_r2_bucket or ""
        self.access_key = s.campaign_r2_access_key_id or ""
        self.secret_key = s.campaign_r2_secret_access_key or ""

    def _url(self, method: str, key: str, expires: int, headers: dict[str, str] | None = None) -> str:
        return presign(method=method, host=self.host, path=f"/{self.bucket}/{key}", access_key=self.access_key,
                       secret_key=self.secret_key, region="auto", expires=expires, when=datetime.now(UTC), headers=headers)

    def upload_url(self, key: str, content_type: str, size: int, expires: int) -> tuple[str, dict[str, str]]:
        """URL plus the headers the browser must send with its PUT (both are part of the signature)."""
        headers = {"content-type": content_type, "content-length": str(size)}
        return self._url("PUT", key, expires, headers), {"Content-Type": content_type}

    def view_url(self, key: str, expires: int) -> str:
        return self._url("GET", key, expires)

    def _request(self, method: str, key: str, extra: dict[str, str] | None = None) -> tuple[int, dict, bytes]:
        request = urllib.request.Request(self._url(method, key, 60), method=method, headers=extra or {})
        try:
            with urllib.request.urlopen(request, timeout=20) as response:
                return response.status, dict(response.headers), response.read() if method == "GET" else b""
        except urllib.error.HTTPError as error:
            return error.code, dict(error.headers or {}), b""
        except (urllib.error.URLError, TimeoutError) as error:
            raise StorageError("Video storage is unreachable.") from error

    def head(self, key: str) -> ObjectInfo | None:
        code, headers, _ = self._request("HEAD", key)
        if code == 404:
            return None
        if code != 200:
            raise StorageError(f"Storage HEAD failed ({code}).")
        return ObjectInfo(size=int(headers.get("Content-Length") or headers.get("content-length") or 0))

    def read_range(self, key: str, start: int, length: int) -> bytes:
        code, _, body = self._request("GET", key, {"Range": f"bytes={start}-{start + length - 1}"})
        if code not in (200, 206):
            raise StorageError(f"Storage range read failed ({code}).")
        return body[:length]

    def delete(self, key: str) -> None:
        code, _, _ = self._request("DELETE", key)
        if code not in (200, 204, 404):
            raise StorageError(f"Storage delete failed ({code}).")


# Tests replace this with an in-memory fake.
_factory: Callable[[], R2Storage] = R2Storage


def get_storage():
    return _factory()


# --- Checking the uploaded file --------------------------------------------------------------------


def check_signature(head: bytes, mime_type: str) -> bool:
    """MP4 and QuickTime files start with a box whose type is `ftyp` and whose brand we know."""
    if len(head) < 12 or head[4:8] != b"ftyp":
        return False
    brand = head[8:12]
    if mime_type == "video/quicktime":
        return brand in _BRANDS
    # Declared MP4: a QuickTime file must be declared as video/quicktime instead.
    return brand in _BRANDS - {b"qt  "}


def _boxes(data: bytes):
    """(type, payload) for each box in `data`."""
    i = 0
    while i + 8 <= len(data):
        size, kind = struct.unpack(">I4s", data[i:i + 8])
        header = 8
        if size == 1:
            if i + 16 > len(data):
                return
            size = struct.unpack(">Q", data[i + 8:i + 16])[0]
            header = 16
        elif size == 0:
            size = len(data) - i
        if size < header:
            return
        yield kind, data[i + header:i + size]
        i += size


def duration_from_moov(moov: bytes) -> float | None:
    for kind, payload in _boxes(moov):
        if kind != b"mvhd" or len(payload) < 20:
            continue
        version = payload[0]
        if version == 1 and len(payload) >= 32:
            timescale, duration = struct.unpack(">IQ", payload[20:32])
        else:
            timescale, duration = struct.unpack(">II", payload[12:20])
        return duration / timescale if timescale else None
    return None


def probe_duration(read: Callable[[int, int], bytes], size: int) -> float | None:
    """Walk the top-level boxes with ranged reads until `moov`, then read `mvhd`'s duration."""
    offset, steps = 0, 0
    while offset + 8 <= size and steps < 64:
        steps += 1
        header = read(offset, 16)
        if len(header) < 8:
            return None
        box_size, kind = struct.unpack(">I4s", header[:8])
        header_len = 8
        if box_size == 1:
            if len(header) < 16:
                return None
            box_size, header_len = struct.unpack(">Q", header[8:16])[0], 16
        elif box_size == 0:
            box_size = size - offset
        if box_size < header_len:
            return None
        if kind == b"moov":
            if box_size > _MAX_MOOV:
                return None
            return duration_from_moov(read(offset + header_len, box_size - header_len))
        offset += box_size
    return None
