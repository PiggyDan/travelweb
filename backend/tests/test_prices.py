"""Staff-editable prices: only Owner, Administrator and Manager can change them; course prices follow
through to orders and to Polar (faked here; nothing leaves the machine)."""

import pytest
from fastapi.testclient import TestClient

from app import polar, prices
from app.config import get_settings
from app.main import app
from tests.test_hub import client_for, make_staff

CATALOG = [{"slug": "gobi-desert-expedition", "title": "Gobi Desert Expedition", "priceFromAmount": 1890}]


@pytest.fixture(autouse=True)
def setup(monkeypatch):
    monkeypatch.setattr(prices, "load_catalog", lambda: CATALOG)
    s = get_settings()
    monkeypatch.setattr(s, "learn_bank_usd_iban", "MN000000000000000000")
    monkeypatch.setattr(s, "polar_access_token", None)
    monkeypatch.setattr(s, "polar_webhook_secret", None)


def staff(role: str) -> TestClient:
    make_staff(f"{role}@steppeum.com", role)
    return client_for(f"{role}@steppeum.com")


def student() -> TestClient:
    c = TestClient(app)
    assert c.post("/api/learn/register", json={"name": "P", "email": "p@example.com", "password": "long-enough-pass"}).status_code == 201
    return c


def test_who_can_change_prices():
    for role, can in [("manager", True), ("administrator", True), ("sales", False), ("support", False), ("employee", False)]:
        c = staff(role)
        r = c.put("/api/admin/prices/tour/gobi-desert-expedition", json={"amountUsd": 1990})
        assert (r.status_code == 200) is can, (role, r.status_code)
        if role != "support":  # support can't view products at all
            assert c.get("/api/admin/prices").json()["canEdit"] is can
    assert TestClient(app).put("/api/admin/prices/tour/gobi-desert-expedition", json={"amountUsd": 1}).status_code == 401


def test_tour_price_is_public_and_audited(admin):
    m = staff("manager")
    assert m.put("/api/admin/prices/tour/gobi-desert-expedition", json={"amountUsd": 2100}).json()["amountUsd"] == 2100
    assert TestClient(app).get("/api/prices").json() == {"tours": {"gobi-desert-expedition": 2100}, "courses": {},
                                                  "usdToMnt": None, "rateDate": None}
    row = next(t for t in m.get("/api/admin/prices").json()["tours"] if t["slug"] == "gobi-desert-expedition")
    assert row["custom"] is True and row["updatedBy"] == "Manager"
    log = admin.get("/api/admin/audit").json()
    entries = log if isinstance(log, list) else log.get("items", log.get("entries", []))
    assert any("from $1,890 to $2,100" in e["summary"] for e in entries)


def test_limits_and_unknown_items():
    m = staff("manager")
    assert m.put("/api/admin/prices/tour/gobi-desert-expedition", json={"amountUsd": 10}).status_code == 422
    assert m.put("/api/admin/prices/course/life-in-the-ger", json={"amountUsd": 5000}).status_code == 422
    assert m.put("/api/admin/prices/course/life-in-the-ger", json={"amountUsd": 0}).status_code == 422
    assert m.put("/api/admin/prices/tour/no-such-tour", json={"amountUsd": 900}).status_code == 404
    assert m.put("/api/admin/prices/course/no-such-course", json={"amountUsd": 9}).status_code == 404
    assert m.put("/api/admin/prices/thing/x", json={"amountUsd": 9}).status_code == 404


def test_new_course_price_is_charged_and_old_orders_keep_theirs():
    s = student()
    old = s.post("/api/learn/orders", json={"courseSlug": "life-in-the-ger", "currency": "USD"}).json()
    staff("manager").put("/api/admin/prices/course/life-in-the-ger", json={"amountUsd": 19})
    assert s.get(f"/api/learn/orders/{old['reference']}").json()["amount"] in ("15.00", 15, "15")
    s.post(f"/api/learn/orders/{old['reference']}/cancel")
    new = s.post("/api/learn/orders", json={"courseSlug": "life-in-the-ger", "currency": "USD"}).json()
    assert new["amount"] in ("19.00", 19, "19")
    options = TestClient(app).get("/api/learn/courses/life-in-the-ger/payment-options").json()["options"]
    assert [(o["currency"], o["amount"]) for o in options] == [("USD", "19")]


def test_course_price_changes_polar_first(monkeypatch):
    s = get_settings()
    monkeypatch.setattr(s, "polar_access_token", "polar_oat_test")
    monkeypatch.setattr(s, "polar_webhook_secret", "whsec_dGVzdA==")
    calls = []
    monkeypatch.setattr(polar, "_request", lambda method, path, body=None, query=None: calls.append((method, path, body)))
    m = staff("manager")
    assert m.put("/api/admin/prices/course/all-courses", json={"amountUsd": 89}).status_code == 200
    assert calls == [("PATCH", f"/products/{polar.POLAR_PRODUCTS['all-courses']}",
                      {"prices": [{"amount_type": "fixed", "price_amount": 8900, "price_currency": "usd"}]})]

    def refuse(*a, **k):
        raise polar.PolarError("400")

    monkeypatch.setattr(polar, "_request", refuse)
    assert m.put("/api/admin/prices/course/all-courses", json={"amountUsd": 70}).status_code == 502
    assert TestClient(app).get("/api/prices").json()["courses"] == {"all-courses": 89}  # unchanged
