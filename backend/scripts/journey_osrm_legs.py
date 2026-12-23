"""Compute calculated road legs between every pair of Journey Builder places with a local OSRM server.

    docker run -d -p 127.0.0.1:5000:5000 -v <dir>:/data ghcr.io/project-osrm/osrm-backend \
        osrm-routed --algorithm mld /data/mongolia-latest.osrm
    python scripts/journey_osrm_legs.py [--osrm http://127.0.0.1:5000] [--all]

Legs already in the file are kept, so adding places only computes the new pairs. Use --all after moving a
place or updating the road data.

Writes app/journey/data/legs.json. These are *calculated estimates* from OpenStreetMap
(see docs/journey-builder/ROUTING.md): OSM having a track does not mean it is passable today,
and the times assume good conditions. Driver-verified figures and road conditions are entered
separately by staff and always take precedence.
"""

import argparse
import json
import math
import sys
import urllib.request
from concurrent.futures import ProcessPoolExecutor
from datetime import UTC, datetime
from itertools import combinations
from pathlib import Path

DATA = Path(__file__).resolve().parents[1] / "app" / "journey" / "data"


def simplify(points: list[list[float]], tolerance: float) -> list[list[float]]:
    """Douglas–Peucker on lon/lat degrees (good enough for drawing a line on a country map)."""
    if len(points) < 3:
        return points
    keep = [False] * len(points)
    keep[0] = keep[-1] = True
    stack = [(0, len(points) - 1)]
    while stack:
        a, b = stack.pop()
        (x1, y1), (x2, y2) = points[a], points[b]
        dx, dy = x2 - x1, y2 - y1
        norm = math.hypot(dx, dy) or 1e-12
        best, idx = 0.0, None
        for i in range(a + 1, b):
            x, y = points[i]
            d = abs(dy * x - dx * y + x2 * y1 - y2 * x1) / norm
            if d > best:
                best, idx = d, i
        if idx is not None and best > tolerance:
            keep[idx] = True
            stack += [(a, idx), (idx, b)]
    return [p for p, k in zip(points, keep) if k]


def route(osrm: str, a: dict, b: dict) -> dict | None:
    url = (f"{osrm}/route/v1/driving/{a['lon']},{a['lat']};{b['lon']},{b['lat']}"
           "?overview=full&geometries=geojson&steps=false")
    with urllib.request.urlopen(url, timeout=60) as r:
        d = json.load(r)
    if d.get("code") != "Ok" or not d.get("routes"):
        return None
    rt = d["routes"][0]
    coords = [[round(x, 3), round(y, 3)] for x, y in simplify(rt["geometry"]["coordinates"], 0.004)]
    dedup = [c for i, c in enumerate(coords) if i == 0 or c != coords[i - 1]]
    snap = max(w.get("distance", 0) for w in d["waypoints"]) / 1000
    return {
        "a": a["slug"], "b": b["slug"],
        "distance_km": round(rt["distance"] / 1000, 1),
        "duration_min": round(rt["duration"] / 60),
        "snap_km": round(snap, 2),
        "geometry": dedup,
    }


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--osrm", default="http://127.0.0.1:5000")
    ap.add_argument("--all", action="store_true", help="recompute every leg")
    ap.add_argument("--workers", type=int, default=6)
    args = ap.parse_args()
    places = json.loads((DATA / "places.json").read_text(encoding="utf-8"))["places"]
    done = {} if args.all else {(leg["a"], leg["b"]): leg for leg in json.loads((DATA / "legs.json").read_text(encoding="utf-8"))["legs"]}
    pairs = list(combinations(places, 2))
    todo = [(a, b) for a, b in pairs if (a["slug"], b["slug"]) not in done]
    with ProcessPoolExecutor(args.workers) as pool:
        found = pool.map(route, [args.osrm] * len(todo), *zip(*todo), chunksize=8) if todo else []
        done.update({(a["slug"], b["slug"]): leg for (a, b), leg in zip(todo, found)})
    legs = [leg for a, b in pairs if (leg := done[a["slug"], b["slug"]])]
    missing = [[a["slug"], b["slug"]] for a, b in pairs if not done[a["slug"], b["slug"]]]
    out = {
        "_about": "Calculated estimates from OSRM on OpenStreetMap (Geofabrik Mongolia extract) with the car profile "
                  "modified to route highway=track at 20 km/h. Not verified by drivers; not a guarantee of passability, "
                  "safety or travel time.",
        "source": "OSRM car-mongolia profile, OpenStreetMap contributors (ODbL)",
        "computed_at": datetime.now(UTC).isoformat(timespec="seconds"),
        "legs": legs,
        "no_route": missing,
    }
    (DATA / "legs.json").write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"{len(legs)} legs, {len(missing)} without a route")
    return 0


if __name__ == "__main__":
    sys.exit(main())
