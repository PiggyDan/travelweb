"""Stores (art + shop): staff manage products; customers order; prices, shipping and stock are the server's."""

import pytest
from fastapi.testclient import TestClient

from app.config import get_settings
from app.main import app
from tests.test_hub import client_for, make_staff

PNG = b"\x89PNG\r\n\x1a\n" + b"\x00" * 64

PAINTING = {
    "store": "art", "title": "Naadam horse race", "category": "Paintings", "madeToOrder": True,
    "leadTime": "Ships in 2–3 weeks", "status": "active",
    "variants": [{"label": "30 × 40 cm", "priceUsd": "120"}, {"label": "50 × 70 cm", "priceUsd": "180"}],
}
FELT = {"store": "shop", "title": "Felt slippers", "status": "active", "variants": [{"label": "One size", "priceUsd": "25", "stock": 2}]}


@pytest.fixture(autouse=True)
def bank(monkeypatch):
    monkeypatch.setattr(get_settings(), "learn_bank_usd_iban", "MN000000000000000000")


def staff(role="manager") -> TestClient:
    make_staff(f"{role}@steppeum.com", role)
    return client_for(f"{role}@steppeum.com")


def setup_store(m: TestClient) -> tuple[dict, dict]:
    art = m.post("/api/admin/store/products", json=PAINTING).json()
    felt = m.post("/api/admin/store/products", json=FELT).json()
    assert m.put("/api/admin/store/shipping", json={"mongolia": "5", "asia": "25", "world": "40"}).status_code == 200
    return art, felt


def order(lines, country="PT", **extra):
    body = {"items": lines, "fullName": "Ana Silva", "email": "Ana@Example.com", "addressLine1": "Rua 1",
            "city": "Lisbon", "country": country, "consent": True, **extra}
    return TestClient(app).post("/api/shop/orders", json=body)


def test_only_editors_manage_products():
    for role, can in [("manager", True), ("administrator", True), ("sales", False), ("employee", False)]:
        assert (staff(role).post("/api/admin/store/products", json=PAINTING).status_code == 201) is can, role
    assert TestClient(app).post("/api/admin/store/products", json=PAINTING).status_code == 401


def test_storefront_shows_active_products_only():
    m = staff()
    art, _ = setup_store(m)
    m.post("/api/admin/store/products", json={**PAINTING, "title": "Secret draft", "status": "draft"})
    listing = TestClient(app).get("/api/shop/products", params={"store": "art"}).json()
    assert [p["title"] for p in listing] == ["Naadam horse race"]
    assert listing[0]["priceFromUsd"] in ("120.00", "120")
    assert listing[0]["variants"][0]["stock"] is None  # stock counts stay private
    assert TestClient(app).get(f"/api/shop/products/art/{art['slug']}").status_code == 200


def test_order_prices_and_shipping_come_from_the_server():
    m = staff()
    art, felt = setup_store(m)
    big = art["variants"][1]["id"]
    r = order([{"variantId": big, "quantity": 2}, {"variantId": felt["variants"][0]["id"], "quantity": 1}], unitPriceUsd="1")
    assert r.status_code == 201, r.text
    o = r.json()
    assert o["status"] == "pending_payment" and o["reference"].startswith("SP-")
    assert (o["subtotalUsd"], o["shippingUsd"], o["totalUsd"]) == ("385.00", "40.00", "425.00")
    assert o["bank"]["iban"] == "MN000000000000000000"
    # Asia and Mongolia rates.
    assert order([{"variantId": big, "quantity": 1}], country="JP").json()["shippingUsd"] == "25.00"
    assert order([{"variantId": big, "quantity": 1}], country="mn").json()["shippingUsd"] == "5.00"
    # The customer can see it only with the right email.
    assert TestClient(app).get(f"/api/shop/orders/{o['reference']}", params={"key": o["accessKey"]}).status_code == 200
    assert TestClient(app).get(f"/api/shop/orders/{o['reference']}", params={"key": "guess"}).status_code == 404


def test_stock_is_reserved_and_released_on_cancel():
    m = staff()
    _, felt = setup_store(m)
    vid = felt["variants"][0]["id"]
    assert order([{"variantId": vid, "quantity": 3}]).status_code == 409  # only 2 left
    first = order([{"variantId": vid, "quantity": 2}]).json()
    assert order([{"variantId": vid, "quantity": 1}]).status_code == 409  # sold out
    listing = TestClient(app).get("/api/shop/products", params={"store": "shop"}).json()
    assert listing[0]["variants"][0]["inStock"] is False
    oid = next(x["id"] for x in m.get("/api/admin/store/orders").json() if x["reference"] == first["reference"])
    assert m.post(f"/api/admin/store/orders/{oid}/status", json={"status": "cancelled"}).status_code == 200
    assert order([{"variantId": vid, "quantity": 2}]).status_code == 201  # back in stock


def test_order_status_flow_and_permissions():
    m = staff()
    art, _ = setup_store(m)
    placed = order([{"variantId": art["variants"][0]["id"], "quantity": 1}]).json()
    ref = placed["reference"]
    oid = next(x["id"] for x in m.get("/api/admin/store/orders").json() if x["reference"] == ref)
    assert m.post(f"/api/admin/store/orders/{oid}/status", json={"status": "shipped"}).status_code == 409  # not paid yet
    for s in ("paid", "in_production"):
        assert m.post(f"/api/admin/store/orders/{oid}/status", json={"status": s}).status_code == 200
    r = m.post(f"/api/admin/store/orders/{oid}/status", json={"status": "shipped", "tracking": "EE123456789MN"})
    assert r.json()["tracking"] == "EE123456789MN" and r.json()["nextStatuses"] == ["delivered"]
    assert staff("employee").post(f"/api/admin/store/orders/{oid}/status", json={"status": "delivered"}).status_code == 403
    public = TestClient(app).get(f"/api/shop/orders/{ref}", params={"key": placed["accessKey"]}).json()
    assert public["status"] == "shipped" and public["bank"] is None


def test_no_order_without_shipping_rate_or_for_drafts():
    m = staff()
    p = m.post("/api/admin/store/products", json=PAINTING).json()
    assert order([{"variantId": p["variants"][0]["id"], "quantity": 1}]).status_code == 409  # no rates yet
    m.put("/api/admin/store/shipping", json={"mongolia": "5"})
    assert order([{"variantId": p["variants"][0]["id"], "quantity": 1}], country="MN").status_code == 201
    assert order([{"variantId": p["variants"][0]["id"], "quantity": 1}], country="US").status_code == 409  # world off
    m.put(f"/api/admin/store/products/{p['id']}", json={**PAINTING, "status": "draft", "variants": p["variants"]})
    assert order([{"variantId": p["variants"][0]["id"], "quantity": 1}], country="MN").status_code == 409


def test_photos_upload_validated_and_drafts_private():
    m = staff()
    p = m.post("/api/admin/store/products", json={**PAINTING, "status": "draft"}).json()
    assert m.post(f"/api/admin/store/products/{p['id']}/images", files={"file": ("x.png", b"not an image", "image/png")}).status_code == 415
    p = m.post(f"/api/admin/store/products/{p['id']}/images", files={"file": ("x.png", PNG, "image/png")}).json()
    img = p["imageIds"][0]
    assert TestClient(app).get(f"/api/shop/images/{img}").status_code == 404  # draft: private
    m.put(f"/api/admin/store/products/{p['id']}", json={**PAINTING, "variants": p["variants"]})
    r = TestClient(app).get(f"/api/shop/images/{img}")
    assert r.status_code == 200 and r.headers["content-type"] == "image/png"
