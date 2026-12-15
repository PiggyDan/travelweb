"""Tour catalogue: drafts stay private, publishing needs a confirmed operator, prices never leak costs, and the
3-5% positioning recommends only what real costs allow."""

from datetime import date, timedelta
from decimal import Decimal

from fastapi.testclient import TestClient

from app.config import get_settings
from app.db import SessionLocal
from app.main import app
from app.tour_catalog import content, drafts, pricing, seed
from tests.test_hub import client_for, make_staff

D = Decimal


def _seed() -> None:
    with SessionLocal() as db:
        assert seed.load(db) == len(content.TOURS)
        assert seed.load(db) == 0  # idempotent


def _owner() -> TestClient:
    make_staff("dolgion@steppeum.com", "owner", username="dolgion")
    return client_for("dolgion@steppeum.com")


def _id(owner: TestClient, slug: str) -> int:
    return next(t["id"] for t in owner.get("/api/admin/catalog/tours").json() if t["slug"] == slug)


def test_pricing_rules():
    s = pricing.Settings(D(3), D(10), D(15))
    ok = pricing.analyse(4, 12, D(1000), D(500), None, s)
    assert (ok.status, ok.target_3_usd, ok.target_5_usd, ok.recommended_usd) == ("within_target", 970, 950, 970)
    tight = pricing.analyse(4, 12, D(1000), D(700), None, s)  # floor 973: below the reference, not 3% below
    assert tight.status == "above_target_only" and tight.recommended_usd == 973
    no = pricing.analyse(4, 12, D(1000), D(800), D(970), s)
    assert no.status == "cannot_undercut" and no.recommended_usd == 1112 and no.margin_percent < 15
    unknown = pricing.analyse(4, 12, D(1000), None, None, s)
    assert unknown.status == "cost_unknown" and unknown.recommended_usd is None and unknown.margin_percent is None
    assert pricing.analyse(4, 12, D(1000), D(500), None, pricing.Settings(None, D(10), D(15))).status == "cost_unknown"


def test_seeded_tours_are_private_drafts(monkeypatch):
    _seed()
    public = TestClient(app)
    assert public.get("/api/catalog/tours").json() == []
    assert public.get("/api/catalog/tours/gobi-by-air-4-day").status_code == 404
    s = get_settings()
    monkeypatch.setattr(s, "catalog_local_preview", True, raising=False)
    assert len(public.get("/api/catalog/tours").json()) == len(content.TOURS)
    monkeypatch.setattr(s, "cookie_secure", True)  # production: the preview flag is ignored
    assert public.get("/api/catalog/tours").json() == []


def test_publish_needs_operator_and_public_view_hides_internals():
    _seed()
    owner = _owner()
    tid = _id(owner, "gobi-by-air-4-day")
    r = owner.post(f"/api/admin/catalog/tours/{tid}/status", json={"status": "published"})
    assert r.status_code == 409 and "operator is not confirmed" in str(r.json())
    make_staff("admin@steppeum.com", "administrator")
    admin = client_for("admin@steppeum.com")
    assert admin.post(f"/api/admin/catalog/tours/{tid}/operator", json={"confirmed": True, "note": "x"}).status_code == 403
    assert owner.post(f"/api/admin/catalog/tours/{tid}/operator",
                      json={"confirmed": True, "note": "Own vehicles; flights booked by us"}).status_code == 200
    assert owner.post(f"/api/admin/catalog/tours/{tid}/status", json={"status": "published"}).status_code == 200
    tiers = owner.get(f"/api/admin/catalog/tours/{tid}").json()["tiers"]
    body = [{"paxMin": t["paxMin"], "paxMax": t["paxMax"], "sellUsd": 1500 if t["paxMin"] == 4 else None,
             "costUsd": 900 if t["paxMin"] == 4 else None, "costSource": "Quote test" if t["paxMin"] == 4 else None} for t in tiers]
    assert owner.put(f"/api/admin/catalog/tours/{tid}/tiers", json=body).status_code == 200

    public = TestClient(app)
    listing = public.get("/api/catalog/tours").json()
    assert [t["slug"] for t in listing] == ["gobi-by-air-4-day"] and listing[0]["priceFrom"] == {"amount": 1500.0, "currency": "USD"}
    mn = public.get("/api/catalog/tours/gobi-by-air-4-day?locale=mn").json()
    assert mn["title"].startswith("Говь") and mn["operator"] == "Steppeum" and len(mn["itinerary"]) == 4
    text = str(mn).lower()
    assert "900" not in text and "discover" not in text and "cost" not in text and "quote" not in text
    # Unconfirming the operator takes it offline.
    owner.post(f"/api/admin/catalog/tours/{tid}/operator", json={"confirmed": False, "note": "partner withdrew"})
    assert public.get("/api/catalog/tours").json() == []


def test_costs_need_financial_rights_and_a_source():
    _seed()
    owner = _owner()
    tid = _id(owner, "central-mongolia-6-day")
    r = owner.put(f"/api/admin/catalog/tours/{tid}/tiers", json=[{"paxMin": 4, "paxMax": 12, "costUsd": 700}])
    assert r.status_code == 422  # a cost needs its source
    make_staff("manager@steppeum.com", "manager", department="Sales")
    manager = client_for("manager@steppeum.com")
    view = manager.get(f"/api/admin/catalog/tours/{tid}").json()
    assert view["references"] == [] and "costUsd" not in view["tiers"][0]  # managers never see costs or references
    owner.put(f"/api/admin/catalog/tours/{tid}/tiers", json=[{"paxMin": 4, "paxMax": 12, "costUsd": 700, "costSource": "Quote A"}])
    # A manager may change selling prices, but their cost input is ignored and the owner's cost is kept.
    assert manager.put(f"/api/admin/catalog/tours/{tid}/tiers", json=[{"paxMin": 4, "paxMax": 12, "sellUsd": 999, "costUsd": 1}]).status_code == 200
    tier = owner.get(f"/api/admin/catalog/tours/{tid}").json()["tiers"][0]
    assert tier["costUsd"] == 700 and tier["costSource"] == "Quote A" and tier["sellUsd"] == 999


def test_positioning_workflow_and_departures():
    _seed()
    owner = _owner()
    tid = _id(owner, "central-mongolia-6-day")  # reference for 4+ pax: USD 1,071
    owner.put(f"/api/admin/catalog/tours/{tid}/tiers", json=[{"paxMin": 4, "paxMax": 12, "costUsd": 600, "costSource": "Quote A"}])
    a = owner.get(f"/api/admin/catalog/tours/{tid}").json()
    assert a["analysis"][0]["status"] == "reference_unconfirmed"
    ref = next(r for r in a["references"] if r["paxMin"] == 4)
    a = owner.patch(f"/api/admin/catalog/references/{ref['id']}", json={"comparable": True, "comparabilityNote": "Same inclusions"}).json()
    assert a["analysis"][0]["status"] == "cost_unknown"  # settings not entered yet
    tier_id = a["analysis"][0]["tierId"]
    assert owner.post(f"/api/admin/catalog/tours/{tid}/tiers/{tier_id}/apply-recommended").status_code == 409
    owner.put("/api/admin/catalog/settings", json={"paymentFeePercent": 3, "taxPercent": 10, "minMarginPercent": 15})
    a = owner.get(f"/api/admin/catalog/tours/{tid}").json()["analysis"][0]
    assert a["status"] == "within_target" and a["target_3_usd"] == 1039 and a["recommended_usd"] == 1039
    a = owner.post(f"/api/admin/catalog/tours/{tid}/tiers/{a['tierId']}/apply-recommended").json()
    assert a["tiers"][0]["sellUsd"] == 1039 and a["analysis"][0]["margin_percent"] > 15

    # Departures: none in the past; future open departures are listed publicly once the tour is live.
    past = (date.today() - timedelta(days=1)).isoformat()
    assert owner.post(f"/api/admin/catalog/tours/{tid}/departures", json={"startDate": past}).status_code == 422
    start = date.today() + timedelta(days=60)
    a = owner.post(f"/api/admin/catalog/tours/{tid}/departures", json={"startDate": start.isoformat()}).json()
    assert a["departures"][0]["endDate"] == (start + timedelta(days=5)).isoformat()
    owner.post(f"/api/admin/catalog/tours/{tid}/operator", json={"confirmed": True, "note": "ok"})
    owner.post(f"/api/admin/catalog/tours/{tid}/status", json={"status": "published"})
    deps = TestClient(app).get("/api/catalog/tours/central-mongolia-6-day").json()["departures"]
    assert deps[0]["startDate"] == start.isoformat() and deps[0]["status"] == "on-request"
    assert owner.delete(f"/api/admin/catalog/tours/{tid}").status_code == 409  # published: archive first


def test_research_drafts_stay_internal(monkeypatch):
    for ref, expected in ((1990, "1930.30"), (2596, "2518.12"), (1029, "998.13"), (1590, "1542.30")):
        assert drafts.draft_price(D(ref)) == D(expected)
    _seed()
    with SessionLocal() as db:
        rows = drafts.apply(db, date(2026, 12, 14))
        assert len(rows) == 21 and all(r["matched"] for r in rows)
        assert drafts.apply(db, date(2026, 12, 14))  # idempotent
    owner = _owner()
    tid = _id(owner, "gobi-by-air-4-day")
    t = owner.get(f"/api/admin/catalog/tours/{tid}").json()
    first = t["tiers"][0]
    assert first["sellUsd"] is None  # the selling price is untouched
    assert first["draft"]["priceUsd"] == 1930.30 and first["draft"]["referenceUsd"] == 1990
    assert first["draft"]["status"] == "draft_not_approved" and first["draft"]["profitability"] == "unknown"
    assert first["draft"]["percentVsReference"] == -3.0 and first["draft"]["referenceUrl"].endswith("/mongolian-gobi-tour")
    khustai = owner.get(f"/api/admin/catalog/tours/{_id(owner, 'khustai-wild-horses-overnight')}").json()
    assert sum(r["comparable"] for r in khustai["references"]) == 4  # one tour's four tiers; the other reference unused
    # saving prices in the hub keeps the drafts
    tiers = [{k: v for k, v in x.items() if k in ("paxMin", "paxMax", "monthFrom", "monthTo", "sellUsd")} for x in t["tiers"]]
    assert owner.put(f"/api/admin/catalog/tours/{tid}/tiers", json=tiers).json()["tiers"][0]["draft"]["priceUsd"] == 1930.30
    # customers never see a draft, even on a local preview where unpublished tours are visible
    monkeypatch.setattr(get_settings(), "catalog_local_preview", True)
    public = TestClient(app).get("/api/catalog/tours/gobi-by-air-4-day").json()
    assert public["priceFrom"] is None and all(x["price"] is None for x in public["priceTiers"])
    assert "draft" not in str(public["priceTiers"]) and "1930" not in str(public)


def test_enquiry_for_a_catalogue_tour_emails_customer_and_owner(monkeypatch):
    sent = []
    monkeypatch.setattr("app.mailer.send_email", lambda to, name, subject, paragraphs, **kw: sent.append((to, subject, " ".join(paragraphs))) or True)
    make_staff("dolgion@steppeum.com", "owner", username="dolgion")
    body = {"kind": "tour", "itemSlug": "gobi-by-air-4-day", "itemTitle": "The Gobi by Air: 4 Days", "partnerSlug": "steppeum-tour",
            "startDate": "2027-06-10", "adults": 2, "children": 0, "details": {}, "fullName": "Test Traveller",
            "email": "traveller@example.com", "locale": "en", "currency": "USD", "consent": True}
    r = TestClient(app).post("/api/booking-requests", json=body)
    assert r.status_code == 201 and r.json()["status"] == "requested"
    ref = r.json()["reference"]
    customer = next(s for s in sent if s[0] == "traveller@example.com")
    assert ref in customer[1] and "not a confirmed booking" in customer[2] and "no payment" in customer[2]
    staff = next(s for s in sent if s[0] == "dolgion@steppeum.com")
    assert ref in staff[1] and "traveller@example.com" in staff[2]


def test_owner_approved_publication(monkeypatch):
    from app.models import AdminUser
    from app.tour_catalog import publish_approved

    _seed()
    make_staff("dolgion@steppeum.com", "owner", username="dolgion")
    with SessionLocal() as db:
        drafts.apply(db, date(2026, 12, 14))
        owner = db.query(AdminUser).filter_by(email="dolgion@steppeum.com").one()
        publish_approved.apply(db, owner, date(2026, 12, 14))
    public = TestClient(app).get("/api/catalog/tours").json()
    assert len(public) == 21 and not any(t["draft"] for t in public)
    by = {t["slug"]: t for t in public}
    for slug in publish_approved.QUOTE_ONLY:  # pricing basis unverified: published, but "Request a quote"
        assert by[slug]["priceFrom"] is None
    gobi = TestClient(app).get("/api/catalog/tours/gobi-by-air-4-day").json()
    assert [t["price"] for t in gobi["priceTiers"]] == [1930.30, 1406.50, 1233.84, 1132.96]
    assert gobi["operator"] == "Steppeum Tour" and "reference" not in str(gobi).lower()
    priced = sum(1 for t in public if t["priceFrom"] is not None)
    assert priced == 18


def test_photo_refresh_updates_original_photos_and_keeps_hand_picked_ones():
    from sqlalchemy import select

    from app.tour_catalog.models import CatalogTour

    _seed()
    first, second = content.TOURS[0], content.TOURS[1]
    with SessionLocal() as db:
        # As loaded before the new photos: the original set, and one the owner changed by hand.
        for t in content.TOURS:
            tour = db.scalar(select(CatalogTour).where(CatalogTour.slug == t["slug"]))
            tour.hero_image, tour.gallery = seed.ORIGINAL_PHOTOS[t["slug"]][0], list(seed.ORIGINAL_PHOTOS[t["slug"]][1])
        db.scalar(select(CatalogTour).where(CatalogTour.slug == second["slug"])).gallery = ["gobiDunes"]
        db.commit()
        assert seed.refresh_photos(db) == len(content.TOURS) - 1
        assert seed.refresh_photos(db) == 0  # idempotent
        tour = db.scalar(select(CatalogTour).where(CatalogTour.slug == first["slug"]))
        assert (tour.hero_image, tour.gallery) == (first["hero"], first["gallery"])
        assert db.scalar(select(CatalogTour).where(CatalogTour.slug == second["slug"])).gallery == ["gobiDunes"]
