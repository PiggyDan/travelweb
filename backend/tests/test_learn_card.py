"""STEPPEUM Learn card payments through Polar. Polar's API is faked; nothing leaves the machine."""

import base64
import hashlib
import hmac
import json
import time

import pytest
from fastapi.testclient import TestClient

from app import polar
from app.config import get_settings
from app.main import app

A1 = "mongolian-for-beginners-a1"
KEY = b"test-webhook-key-0123456789abcdef"
SECRET = "whsec_" + base64.b64encode(KEY).decode()


class FakePolar:
    def __init__(self):
        self.checkouts: dict[str, dict] = {}
        self.orders: dict[str, dict] = {}
        self.products: dict[str, dict] = {}
        self.patches: list[tuple[str, int]] = []

    def request(self, method, path, body=None, query=None):
        if method == "POST" and path == "/checkouts/":
            cid = f"chk_{len(self.checkouts) + 1}"
            self.checkouts[cid] = {"body": body}
            return {"id": cid, "url": f"https://polar.test/checkout/{cid}", "status": "open"}
        if method == "GET" and path == "/products/":
            return {"items": list(self.products.values()), "pagination": {"max_page": 1}}
        if method == "POST" and path == "/products/":
            pid = f"prod_{len(self.products) + 1}"
            self.products[pid] = {"id": pid, **body}
            return self.products[pid]
        if method == "PATCH" and path.startswith("/products/"):
            pid = path.rsplit("/", 1)[1]
            self.products[pid]["prices"] = body["prices"]
            self.patches.append((pid, body["prices"][0]["price_amount"]))
            return self.products[pid]
        if method == "GET" and path.startswith("/products/"):
            pid = path.rsplit("/", 1)[1]
            if pid not in self.products:
                raise polar.PolarError("404")
            return self.products[pid]
        if method == "GET" and path == "/orders/":
            return {"items": [o for o in self.orders.values() if o["checkout_id"] == query["checkout_id"]]}
        if method == "GET" and path.startswith("/orders/"):
            oid = path.rsplit("/", 1)[1]
            if oid not in self.orders:
                raise polar.PolarError("404")
            return self.orders[oid]
        raise AssertionError(f"unexpected Polar call {method} {path}")

    def pay(self, cid, *, product=None, status="paid", total=3900):
        """Polar's side: the customer paid this checkout."""
        meta = self.checkouts[cid]["body"]["metadata"]
        oid = f"ord_{len(self.orders) + 1}"
        self.orders[oid] = {
            "id": oid, "status": status, "paid": True, "checkout_id": cid, "currency": "usd",
            "product_id": product or self.checkouts[cid]["body"]["products"][0], "total_amount": total,
            "refunded_amount": 0, "metadata": dict(meta),
        }
        return oid


@pytest.fixture
def fake(monkeypatch):
    s = get_settings()
    monkeypatch.setattr(s, "polar_access_token", "polar_oat_test")
    monkeypatch.setattr(s, "polar_webhook_secret", SECRET)
    monkeypatch.setattr(s, "learn_bank_usd_iban", "MN000000000000000000")
    f = FakePolar()
    monkeypatch.setattr(polar, "_request", f.request)
    monkeypatch.setattr(polar, "_found", {})
    monkeypatch.setattr(polar, "_found_cents", {})
    return f


def student(email="card@example.com") -> TestClient:
    c = TestClient(app)
    assert c.post("/api/learn/register", json={"name": "Card Buyer", "email": email,
                                               "password": "long-enough-pass"}).status_code == 201
    return c


def checkout(c, slug=A1, accept=True):
    return c.post("/api/learn/card-checkout", json={"courseSlug": slug, "locale": "en", "acceptFinalSale": accept})


def signed(event: dict, *, key=KEY, ts=None):
    body = json.dumps(event).encode()
    msg_id, ts = "msg_1", str(int(ts if ts is not None else time.time()))
    sig = base64.b64encode(hmac.new(key, f"{msg_id}.{ts}.".encode() + body, hashlib.sha256).digest()).decode()
    return body, {"webhook-id": msg_id, "webhook-timestamp": ts, "webhook-signature": f"v1,{sig}",
                  "content-type": "application/json"}


def webhook(kind, oid, **kw):
    body, headers = signed({"type": kind, "data": {"id": oid}}, **kw)
    return TestClient(app).post("/api/learn/payments/polar", content=body, headers=headers)


def enrolled(c):
    return c.get("/api/learn/me").json()["enrollments"]


def test_must_accept_final_sale(fake):
    c = student()
    assert checkout(c, accept=False).status_code == 422
    assert fake.checkouts == {}


def test_card_unavailable_without_config(fake, monkeypatch):
    monkeypatch.setattr(get_settings(), "polar_webhook_secret", None)
    assert checkout(student()).status_code == 409
    assert TestClient(app).get(f"/api/learn/courses/{A1}/payment-options").json()["card"] is False


def test_checkout_opens_polar_page_and_records_terms(fake):
    c = student()
    assert TestClient(app).get(f"/api/learn/courses/{A1}/payment-options").json()["card"] is True
    r = checkout(c)
    assert r.status_code == 200, r.text
    ref, url = r.json()["reference"], r.json()["url"]
    assert url == "https://polar.test/checkout/chk_1"
    body = fake.checkouts["chk_1"]["body"]
    assert body["products"] == [polar.POLAR_PRODUCTS[A1]]
    assert body["metadata"]["order_reference"] == ref
    assert body["success_url"].endswith(f"/en/orders/{ref}?card=1&checkout_id={{CHECKOUT_ID}}")
    order = c.get(f"/api/learn/orders/{ref}").json()
    assert order["status"] == "pending_payment"
    assert any("no cancellations or refunds" in (e["body"] or "") for e in order["events"])
    assert enrolled(c) == []  # opening a checkout grants nothing


def test_signed_webhook_unlocks_course(fake):
    c = student()
    ref = checkout(c).json()["reference"]
    oid = fake.pay("chk_1")
    r = webhook("order.paid", oid)
    assert r.status_code == 202 and r.json()["changed"] is True
    assert enrolled(c) == [A1]
    order = c.get(f"/api/learn/orders/{ref}").json()
    assert order["status"] == "paid"
    # Polar retries the same event: nothing happens twice.
    assert webhook("order.paid", oid).json()["changed"] is False


def test_bad_or_stale_signatures_refused(fake):
    c = student()
    checkout(c)
    oid = fake.pay("chk_1")
    assert webhook("order.paid", oid, key=b"wrong-key").status_code == 403
    assert webhook("order.paid", oid, ts=time.time() - 3600).status_code == 403
    body, headers = signed({"type": "order.paid", "data": {"id": oid}})
    assert TestClient(app).post("/api/learn/payments/polar", content=body + b" ", headers=headers).status_code == 403
    assert enrolled(c) == []


def test_unpaid_or_unknown_polar_orders_grant_nothing(fake):
    c = student()
    checkout(c)
    oid = fake.pay("chk_1")
    fake.orders[oid]["paid"], fake.orders[oid]["status"] = False, "pending"
    assert webhook("order.paid", oid).json()["changed"] is False
    assert webhook("order.paid", "ord_404").status_code == 503  # Polar doesn't know it: retry later
    assert enrolled(c) == []


def test_wrong_product_grants_nothing(fake):
    """A cheap product's payment can't unlock an expensive order, even with copied metadata."""
    c = student()
    checkout(c)
    oid = fake.pay("chk_1", product=polar.POLAR_PRODUCTS["life-in-the-ger"], total=1500)
    assert webhook("order.paid", oid).json()["changed"] is False
    assert enrolled(c) == []


def test_metadata_for_someone_elses_order_grants_nothing(fake):
    a, b = student("a@example.com"), student("b@example.com")
    ref_a = checkout(a).json()["reference"]
    checkout(b)
    oid = fake.pay("chk_2")
    fake.orders[oid]["metadata"]["order_reference"] = ref_a  # B's checkout, pointing at A's order
    assert webhook("order.paid", oid).json()["changed"] is False
    assert enrolled(a) == [] and enrolled(b) == []


def test_return_lookup_unlocks_without_webhook(fake):
    c = student()
    ref = checkout(c).json()["reference"]
    assert c.post(f"/api/learn/orders/{ref}/card-sync").json()["status"] == "pending_payment"
    fake.pay("chk_1")
    assert c.post(f"/api/learn/orders/{ref}/card-sync").json()["status"] == "paid"
    assert enrolled(c) == [A1]
    # Someone else can't sync (or see) this order.
    assert student("other@example.com").post(f"/api/learn/orders/{ref}/card-sync").status_code == 404


def test_bundle_by_card_unlocks_all_five(fake):
    c = student()
    checkout(c, "all-courses")
    webhook("order.paid", fake.pay("chk_1", total=10000))
    assert sorted(enrolled(c)) == sorted(["mongolian-for-beginners-a1", "traditional-script-first-steps",
                                          "life-in-the-ger", "mongolian-music-and-arts",
                                          "mongolian-history-introduction"])


def test_full_refund_removes_access_partial_keeps_it(fake):
    c = student()
    ref = checkout(c).json()["reference"]
    oid = fake.pay("chk_1")
    webhook("order.paid", oid)
    fake.orders[oid]["status"], fake.orders[oid]["refunded_amount"] = "partially_refunded", 1000
    assert webhook("order.refunded", oid).json()["changed"] is True
    assert enrolled(c) == [A1]
    fake.orders[oid]["status"], fake.orders[oid]["refunded_amount"] = "refunded", 3900
    assert webhook("order.refunded", oid).json()["changed"] is True
    assert enrolled(c) == []
    assert c.get(f"/api/learn/orders/{ref}").json()["status"] == "cancelled"


def test_cannot_pay_by_card_after_bank_transfer_submitted(fake):
    c = student()
    ref = c.post("/api/learn/orders", json={"courseSlug": A1, "currency": "USD"}).json()["reference"]
    c.post(f"/api/learn/orders/{ref}/payment", data={"transfer_reference": "TX-1"})
    assert checkout(c).status_code == 409


def test_already_enrolled_cannot_buy_again(fake):
    c = student()
    checkout(c)
    webhook("order.paid", fake.pay("chk_1"))
    assert checkout(c).status_code == 409


KO = "korean-for-beginners-a1"


def test_new_language_course_gets_its_polar_product_once(fake):
    assert TestClient(app).get(f"/api/learn/courses/{KO}/payment-options").json()["card"] is True
    c = student()
    assert checkout(c, KO).status_code == 200
    assert len(fake.products) == 1
    product = next(iter(fake.products.values()))
    assert product["metadata"] == {"slug": KO}
    assert product["prices"] == [{"amount_type": "fixed", "price_amount": 3900, "price_currency": "usd"}]
    assert fake.checkouts["chk_1"]["body"]["products"] == [product["id"]]
    polar._found.clear()  # a fresh server instance finds the product instead of making another
    assert checkout(student("b@example.com"), KO).status_code == 200
    assert len(fake.products) == 1


def test_new_language_course_unlocks_after_payment(fake):
    c = student()
    checkout(c, "korean-starter")
    oid = fake.pay("chk_1", total=4900)
    polar._found.clear()
    assert webhook("order.paid", oid).json()["changed"] is True
    assert set(enrolled(c)) >= {KO, "korean-culture-and-customs"}


def test_other_courses_product_cannot_unlock_new_course(fake):
    c = student()
    checkout(student("cheap@example.com"), "korean-culture-and-customs")
    checkout(c, KO)
    culture_product = fake.checkouts["chk_1"]["body"]["products"][0]
    oid = fake.pay("chk_2", product=culture_product, total=1500)
    assert webhook("order.paid", oid).json()["changed"] is False
    assert enrolled(c) == []


def test_stale_polar_price_is_fixed_before_checkout(fake):
    """A pack's Polar product made at the old $49 is moved to the current $80 before anyone pays."""
    fake.products["prod_old"] = {"id": "prod_old", "metadata": {"slug": "korean-starter"},
                                 "prices": [{"amount_type": "fixed", "price_amount": 4900, "price_currency": "usd"}]}
    assert checkout(student(), "korean-starter").status_code == 200
    assert fake.patches == [("prod_old", 8000)]
    assert fake.checkouts["chk_1"]["body"]["products"] == ["prod_old"]
    assert checkout(student("again@example.com"), "korean-starter").status_code == 200
    assert fake.patches == [("prod_old", 8000)]  # already right: no second change


def test_full_language_pack_unlocks_all_three_courses(fake):
    c = student()
    checkout(c, "spanish-starter")
    oid = fake.pay("chk_1", total=8000)
    assert webhook("order.paid", oid).json()["changed"] is True
    assert set(enrolled(c)) >= {"spanish-for-beginners-a1", "spanish-culture-and-customs", "spanish-art",
                                 "spanish-history-introduction"}


def test_unknown_course_has_no_card_checkout(fake):
    assert checkout(student(), "no-such-course").status_code in (404, 409, 422)
    assert fake.products == {}
