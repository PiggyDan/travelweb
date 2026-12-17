"""Tögrög prices follow the Bank of Mongolia's USD rate (app/fx.py); no real network calls here."""

from decimal import Decimal

import pytest
from fastapi.testclient import TestClient

from app import fx
from app.config import get_settings
from app.main import app
from tests.test_learn import student


@pytest.fixture
def live(monkeypatch):
    fx._reset()
    monkeypatch.setattr(get_settings(), "fx_live", True)
    monkeypatch.setattr(get_settings(), "learn_bank_mnt_account", "5000000000")
    calls = []

    def fake_fetch():
        calls.append(1)
        return Decimal("3611.50"), "2026-12-02"

    monkeypatch.setattr(fx, "_fetch", fake_fetch)
    yield calls
    fx._reset()


def test_rounding_to_nearest_thousand():
    assert fx.mnt_for(Decimal("80"), Decimal("3611.50")) == Decimal("289000")
    assert fx.mnt_for(Decimal("15"), Decimal("3611.50")) == Decimal("54000")
    assert fx.mnt_for(Decimal("39"), Decimal("3611.50")) == Decimal("141000")


def test_mnt_order_is_charged_at_todays_rate(live):
    c = student("fx@example.com")
    r = c.post("/api/learn/orders", json={"courseSlug": "japanese-starter", "currency": "MNT"})
    assert r.status_code == 201 and float(r.json()["amount"]) == 289000.0
    opts = TestClient(app).get("/api/learn/courses/japanese-starter/payment-options").json()["options"]
    assert {o["currency"]: float(o["amount"]) for o in opts} == {"USD": 80.0, "MNT": 289000.0}
    prices = TestClient(app).get("/api/prices").json()
    assert prices["usdToMnt"] == 3611.5 and prices["rateDate"] == "2026-12-02"
    assert len(live) == 1  # fetched once, then cached


def test_staff_price_gets_a_tugrik_price_too(live, monkeypatch):
    from tests.test_prices import staff
    monkeypatch.setattr("app.polar.set_product_price", lambda *a: None)
    assert staff("manager").put("/api/admin/prices/course/life-in-the-ger", json={"amountUsd": 20}).status_code == 200
    opts = TestClient(app).get("/api/learn/courses/life-in-the-ger/payment-options").json()["options"]
    assert {o["currency"]: float(o["amount"]) for o in opts} == {"USD": 20.0, "MNT": 72000.0}


def test_bank_down_falls_back_to_fixed_prices(monkeypatch):
    fx._reset()
    monkeypatch.setattr(get_settings(), "fx_live", True)
    monkeypatch.setattr(fx, "_fetch", lambda: None)
    opts = TestClient(app).get("/api/learn/courses/japanese-starter/payment-options").json()["options"]
    assert {o["currency"]: float(o["amount"]) for o in opts} == {"USD": 80.0, "MNT": 276000.0}
    assert TestClient(app).get("/api/prices").json()["usdToMnt"] is None
    fx._reset()


def test_parses_the_banks_reply(monkeypatch):
    import io, json
    reply = {"success": True, "data": [{"RATE_DATE": "2026-12-01", "USD": "3,600.00"}, {"RATE_DATE": "2026-12-02", "USD": "3,611.50"}]}
    monkeypatch.setattr("urllib.request.urlopen", lambda *a, **k: io.BytesIO(json.dumps(reply).encode()))
    assert fx._fetch() == (Decimal("3611.50"), "2026-12-02")
    reply["data"] = [{"RATE_DATE": "2026-12-02", "USD": "3.61"}]
    assert fx._fetch() is None  # implausible
