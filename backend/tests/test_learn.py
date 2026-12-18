"""STEPPEUM Learn: accounts, orders, manual payment verification and access."""

import pytest
from fastapi.testclient import TestClient

from app.config import get_settings
from app.main import app

COURSE = "mongolian-for-beginners-a1"
PNG = b"\x89PNG\r\n\x1a\n" + b"\x00" * 64


@pytest.fixture(autouse=True)
def usd_account(monkeypatch):
    s = get_settings()
    monkeypatch.setattr(s, "learn_bank_usd_iban", "MN000000000000000000")
    monkeypatch.setattr(s, "learn_bank_usd_name", "Test Bank")
    monkeypatch.setattr(s, "learn_bank_mnt_account", None)
    monkeypatch.setattr(s, "learn_bank_mnt_iban", None)


def student(email="student@example.com", name="Test Student") -> TestClient:
    client = TestClient(app)
    r = client.post("/api/learn/register", json={"name": name, "email": email, "password": "long-enough-pass"})
    assert r.status_code == 201, r.text
    return client


def place(client: TestClient, currency="USD") -> dict:
    r = client.post("/api/learn/orders", json={"courseSlug": COURSE, "currency": currency})
    assert r.status_code == 201, r.text
    return r.json()


def submit(client, ref, transfer="TX-1001", receipt=PNG):
    files = {"receipt": ("r.png", receipt, "image/png")} if receipt else None
    return client.post(f"/api/learn/orders/{ref}/payment", data={"transfer_reference": transfer}, files=files)


def staff_id(admin, ref) -> int:
    rows = admin.get("/api/hub/learn/orders", params={"status": "all"}).json()
    return next(r["id"] for r in rows if r["reference"] == ref)


def test_register_login_logout():
    c = student()
    assert c.get("/api/learn/me").json()["student"]["email"] == "student@example.com"
    c.post("/api/learn/logout")
    assert c.get("/api/learn/me").status_code == 401
    assert c.post("/api/learn/login", json={"email": "student@example.com", "password": "wrong-password"}).status_code == 401
    assert c.post("/api/learn/login", json={"email": "STUDENT@example.com", "password": "long-enough-pass"}).status_code == 200
    # Duplicate account and weak password refused.
    assert TestClient(app).post("/api/learn/register", json={"name": "X", "email": "student@example.com",
                                                             "password": "long-enough-pass"}).status_code == 409
    assert TestClient(app).post("/api/learn/register", json={"name": "X", "email": "y@example.com",
                                                             "password": "short"}).status_code == 422


def test_student_token_is_not_a_staff_token():
    c = student()
    c.cookies.set("esk_admin", c.cookies.get("sl_student"))
    assert c.get("/api/hub/learn/orders").status_code == 401


def test_full_payment_flow_grants_access_only_on_approval(admin):
    c = student()
    order = place(c)
    ref = order["reference"]
    assert order["status"] == "pendingPayment" or order["status"] == "pending_payment"
    assert order["amount"] in ("25.00", 25, "25")
    assert order["bank"]["iban"] == "MN000000000000000000"
    assert order["bank"]["accountHolder"] is None

    # Placing it again returns the same open order.
    assert c.post("/api/learn/orders", json={"courseSlug": COURSE, "currency": "USD"}).json()["reference"] == ref

    r = submit(c, ref)
    assert r.status_code == 200, r.text
    assert r.json()["status"] == "payment_submitted"
    # Submitting a reference or receipt grants nothing.
    assert c.get(f"/api/learn/access/{COURSE}").json()["enrolled"] is False
    assert c.get("/api/learn/me").json()["enrollments"] == []

    oid = staff_id(admin, ref)
    detail = admin.get(f"/api/hub/learn/orders/{oid}").json()
    sub_id = detail["submissionList"][0]["id"]
    receipt = admin.get(f"/api/hub/learn/receipts/{sub_id}")
    assert receipt.status_code == 200 and receipt.content == PNG
    assert "sandbox" in receipt.headers["content-security-policy"]

    assert admin.post(f"/api/hub/learn/orders/{oid}/verify").json()["status"] == "under_verification"
    assert admin.post(f"/api/hub/learn/orders/{oid}/notes", json={"text": "Checked statement"}).status_code == 200
    approved = admin.post(f"/api/hub/learn/orders/{oid}/approve").json()
    assert approved["status"] == "paid" and approved["decidedByName"] == "Saraa" and approved["decidedAt"]
    assert approved["enrolled"] is True

    # Double approval is refused; enrollment is unique.
    assert admin.post(f"/api/hub/learn/orders/{oid}/approve").status_code == 409
    me = c.get("/api/learn/me").json()
    assert me["enrollments"] == [COURSE] and me["unreadNotifications"] == 1
    assert c.get(f"/api/learn/access/{COURSE}").json()["enrolled"] is True
    # Internal notes never reach the customer.
    events = c.get(f"/api/learn/orders/{ref}").json()["events"]
    assert all(not e["internal"] for e in events) and not any(e["body"] == "Checked statement" for e in events)
    # Already enrolled: can't order again.
    assert c.post("/api/learn/orders", json={"courseSlug": COURSE, "currency": "USD"}).status_code == 409


def test_reject_then_reorder(admin):
    c = student()
    ref = place(c)["reference"]
    submit(c, ref, receipt=None)
    oid = staff_id(admin, ref)
    r = admin.post(f"/api/hub/learn/orders/{oid}/reject", json={"reason": "No matching transfer found"})
    assert r.json()["status"] == "rejected"
    assert admin.post(f"/api/hub/learn/orders/{oid}/approve").status_code == 409
    assert c.get(f"/api/learn/access/{COURSE}").json()["enrolled"] is False
    detail = c.get(f"/api/learn/orders/{ref}").json()
    assert detail["rejectionReason"] == "No matching transfer found" and detail["canSubmit"] is False
    assert submit(c, ref, "TX-2").status_code == 409
    assert place(c)["reference"] != ref


def test_duplicate_submissions_are_flagged(admin):
    a, b = student("a@example.com"), student("b@example.com")
    ra, rb = place(a)["reference"], place(b)["reference"]
    assert submit(a, ra, "TX 555").status_code == 200
    assert submit(a, ra, "tx555").status_code == 409  # same order, same reference
    assert submit(b, rb, "TX-OTHER", receipt=PNG).status_code == 200  # same receipt file as a's
    detail = admin.get(f"/api/hub/learn/orders/{staff_id(admin, rb)}").json()
    assert detail["hasDuplicates"] is True and ra in detail["submissionList"][0]["duplicateOf"]


def test_orders_and_receipts_are_private(admin):
    a, b = student("a@example.com"), student("b@example.com")
    ref = place(a)["reference"]
    submit(a, ref)
    assert b.get(f"/api/learn/orders/{ref}").status_code == 404
    sub = a.get(f"/api/learn/orders/{ref}").json()["submissions"][0]["id"]
    assert a.get(f"/api/learn/orders/{ref}/submissions/{sub}/receipt").status_code == 200
    assert b.get(f"/api/learn/orders/{ref}/submissions/{sub}/receipt").status_code == 404
    assert TestClient(app).get(f"/api/hub/learn/receipts/{sub}").status_code == 401
    assert a.get(f"/api/hub/learn/receipts/{sub}").status_code == 401
    # Students can't approve.
    assert a.post(f"/api/hub/learn/orders/{staff_id(admin, ref)}/approve").status_code == 401


def test_bad_receipts_refused():
    c = student()
    ref = place(c)["reference"]
    assert submit(c, ref, receipt=b"<script>alert(1)</script>").status_code == 415
    assert submit(c, ref, receipt=b"\x89PNG\r\n\x1a\n" + b"0" * (3 * 1024 * 1024 + 10)).status_code == 413


def test_mnt_disabled_until_configured(monkeypatch):
    c = student()
    opts = {o["currency"]: o for o in c.get(f"/api/learn/courses/{COURSE}/payment-options").json()["options"]}
    assert opts["USD"]["available"] is True and opts["MNT"]["available"] is False
    assert "iban" not in str(opts).lower()
    assert c.post("/api/learn/orders", json={"courseSlug": COURSE, "currency": "MNT"}).status_code == 409
    monkeypatch.setattr(get_settings(), "learn_bank_mnt_account", "5000000000")
    order = place(c, "MNT")
    assert order["currency"] == "MNT" and order["bank"]["accountNumber"] == "5000000000"


def test_cancel_and_progress():
    c = student()
    ref = place(c)["reference"]
    assert c.post(f"/api/learn/orders/{ref}/cancel").json()["status"] == "cancelled"
    r = c.put("/api/learn/progress", json={"courseSlug": COURSE, "lessonSlug": "hello", "completed": True,
                                           "quizScore": 2, "quizTotal": 3})
    assert r.status_code == 200 and r.json()["completedAt"]
    assert len(c.get("/api/learn/progress").json()) == 1
    assert c.put("/api/learn/progress", json={"courseSlug": COURSE, "lessonSlug": "x", "quizScore": 5,
                                              "quizTotal": 3}).status_code == 422


@pytest.mark.parametrize("slug,usd", [("traditional-script-first-steps", "20.00"), ("life-in-the-ger", "15.00"),
                                      ("mongolian-music-and-arts", "30.00")])
def test_new_course_prices_come_from_the_server(slug, usd):
    c = student(f"{slug[:10]}@example.com")
    r = c.post("/api/learn/orders", json={"courseSlug": slug, "currency": "USD"})
    assert r.status_code == 201 and r.json()["amount"] in (usd, float(usd))


def test_mongolian_history_course_costs_15():
    c = student()
    r = c.post("/api/learn/orders", json={"courseSlug": "mongolian-history-introduction", "currency": "USD"})
    assert r.status_code == 201 and float(r.json()["amount"]) == 15.0


def test_bundle_unlocks_every_paid_course(admin):
    c = student("bundle@example.com")
    order = c.post("/api/learn/orders", json={"courseSlug": "all-courses", "currency": "USD"})
    assert order.status_code == 201 and order.json()["amount"] in ("80.00", 80.0)
    ref = order.json()["reference"]
    assert submit(c, ref).status_code == 200
    oid = staff_id(admin, ref)
    assert admin.post(f"/api/hub/learn/orders/{oid}/approve").json()["enrolled"] is True
    me = c.get("/api/learn/me").json()
    assert sorted(me["enrollments"]) == sorted(["mongolian-for-beginners-a1", "traditional-script-first-steps",
                                                "life-in-the-ger", "mongolian-music-and-arts",
                                                "mongolian-history-introduction"])
    # Owning everything: neither the bundle nor a single course can be bought again.
    assert c.post("/api/learn/orders", json={"courseSlug": "all-courses", "currency": "USD"}).status_code == 409
    assert c.post("/api/learn/orders", json={"courseSlug": "life-in-the-ger", "currency": "USD"}).status_code == 409


def test_bundle_keeps_existing_enrollments(admin):
    c = student("partial@example.com")
    ref = place(c)["reference"]  # the A1 course
    submit(c, ref)
    admin.post(f"/api/hub/learn/orders/{staff_id(admin, ref)}/approve")
    bundle = c.post("/api/learn/orders", json={"courseSlug": "all-courses", "currency": "USD"})
    assert bundle.status_code == 201
    bref = bundle.json()["reference"]
    submit(c, bref, "TX-BUNDLE", receipt=None)
    admin.post(f"/api/hub/learn/orders/{staff_id(admin, bref)}/approve")
    assert len(c.get("/api/learn/me").json()["enrollments"]) == 5


@pytest.mark.parametrize("slug,usd,mnt", [("english-for-beginners-a1", "25.00", "87000.00"),
                                          ("english-speaking-world-culture", "15.00", "52000.00"),
                                          ("all-courses", "80.00", "276000.00"),
                                          ("chinese-for-beginners-a1", "25.00", "87000.00"),
                                          ("korean-culture-and-customs", "15.00", "52000.00"),
                                          ("russian-starter", "80.00", "276000.00"),
                                          ("british-art-and-music", "30.00", "104000.00"),
                                          ("chinese-art", "30.00", "104000.00"),
                                          ("spanish-art", "30.00", "104000.00"),
                                          ("story-of-english-introduction", "15.00", "52000.00"),
                                          ("mongolian-history-introduction", "15.00", "52000.00"),
                                          ("japanese-history-introduction", "15.00", "52000.00"),
                                          ("mongolian-upper-intermediate-b2", "25.00", "87000.00"),
                                          ("mongolian-mastery-c2", "25.00", "87000.00"),
                                          ("mongolian-all-levels", "130.00", "450000.00"),
                                          ("english-elementary-a2", "25.00", "87000.00"),
                                          ("english-mastery-c2", "25.00", "87000.00"),
                                          ("english-all-levels", "130.00", "450000.00"),
                                          ("chinese-elementary-a2", "25.00", "87000.00"),
                                          ("chinese-mastery-c2", "25.00", "87000.00"),
                                          ("chinese-all-levels", "130.00", "450000.00"),
                                          ("korean-elementary-a2", "25.00", "87000.00"),
                                          ("korean-mastery-c2", "25.00", "87000.00"),
                                          ("korean-all-levels", "130.00", "450000.00"),
                                          ("russian-elementary-a2", "25.00", "87000.00"),
                                          ("russian-mastery-c2", "25.00", "87000.00"),
                                          ("russian-all-levels", "130.00", "450000.00"),
                                          ("german-elementary-a2", "25.00", "87000.00"),
                                          ("german-mastery-c2", "25.00", "87000.00"),
                                          ("german-all-levels", "130.00", "450000.00"),
                                          ("japanese-mastery-c2", "25.00", "87000.00"),
                                          ("japanese-all-levels", "130.00", "450000.00"),
                                          ("spanish-mastery-c2", "25.00", "87000.00"),
                                          ("spanish-all-levels", "130.00", "450000.00"),
                                          ("french-for-beginners-a1", "25.00", "87000.00"),
                                          ("french-elementary-a2", "25.00", "87000.00"),
                                          ("french-intermediate-b1", "25.00", "87000.00"),
                                          ("french-upper-intermediate-b2", "25.00", "87000.00"),
                                          ("french-advanced-c1", "25.00", "87000.00"),
                                          ("french-mastery-c2", "25.00", "87000.00"),
                                          ("french-culture-and-customs", "15.00", "52000.00"),
                                          ("french-history-introduction", "15.00", "52000.00"),
                                          ("french-art-and-music", "30.00", "104000.00"),
                                          ("french-all-levels", "130.00", "450000.00"),
                                          ("french-starter", "80.00", "276000.00")])
def test_english_and_bundle_prices_come_from_the_server(slug, usd, mnt, monkeypatch):
    c = student(f"p-{slug[:12]}@example.com")
    r = c.post("/api/learn/orders", json={"courseSlug": slug, "currency": "USD"})
    assert r.status_code == 201 and float(r.json()["amount"]) == float(usd)
    monkeypatch.setattr(get_settings(), "learn_bank_mnt_account", "5000000000")
    c2 = student(f"m-{slug[:12]}@example.com")
    r = c2.post("/api/learn/orders", json={"courseSlug": slug, "currency": "MNT"})
    assert r.status_code == 201 and float(r.json()["amount"]) == float(mnt)


def test_english_history_course_can_be_ordered():
    c = student("eh@example.com")
    r = c.post("/api/learn/orders", json={"courseSlug": "story-of-english-introduction", "currency": "USD"})
    assert r.status_code == 201 and float(r.json()["amount"]) == 15.0


def test_english_pack_unlocks_all_four_english_courses(admin):
    c = student("englishpack@example.com")
    order = c.post("/api/learn/orders", json={"courseSlug": "english-starter", "currency": "USD"})
    assert order.status_code == 201 and float(order.json()["amount"]) == 80.0
    ref = order.json()["reference"]
    assert submit(c, ref).status_code == 200
    assert admin.post(f"/api/hub/learn/orders/{staff_id(admin, ref)}/approve").json()["enrolled"] is True
    assert sorted(c.get("/api/learn/me").json()["enrollments"]) == ["british-art-and-music", "english-for-beginners-a1", "english-speaking-world-culture",
                                                                   "story-of-english-introduction"]


ART = {"chinese": "chinese-art", "korean": "korean-art", "russian": "russian-art",
       "german": "german-art-and-music", "japanese": "japanese-art", "spanish": "spanish-art",
       "french": "french-art-and-music"}


@pytest.mark.parametrize("lang", ["chinese", "korean", "russian", "german", "japanese", "spanish", "french"])
def test_language_packs_unlock_their_four_courses(admin, lang):
    c = student(f"pack-{lang}@example.com")
    order = c.post("/api/learn/orders", json={"courseSlug": f"{lang}-starter", "currency": "USD"})
    assert order.status_code == 201
    ref = order.json()["reference"]
    submit(c, ref)
    admin.post(f"/api/hub/learn/orders/{staff_id(admin, ref)}/approve")
    assert sorted(c.get("/api/learn/me").json()["enrollments"]) == sorted([f"{lang}-culture-and-customs", f"{lang}-for-beginners-a1", ART[lang],
                                                                           f"{lang}-history-introduction"])


def test_french_level_access_only_after_approval_and_price_is_the_servers(admin):
    """A French level unlocks only itself, only once staff approve it; a client-sent amount is ignored."""
    anon = TestClient(app)
    assert anon.get("/api/learn/access/french-advanced-c1").json()["enrolled"] is False
    c = student("french-c1@example.com")
    assert c.get("/api/learn/access/french-advanced-c1").json()["enrolled"] is False
    order = c.post("/api/learn/orders", json={"courseSlug": "french-advanced-c1", "currency": "USD", "amount": "1.00"})
    assert order.status_code == 201 and float(order.json()["amount"]) == 25.0
    ref = order.json()["reference"]
    assert submit(c, ref).status_code == 200
    assert c.get("/api/learn/access/french-advanced-c1").json()["enrolled"] is False  # paid but not yet approved
    assert admin.post(f"/api/hub/learn/orders/{staff_id(admin, ref)}/approve").json()["enrolled"] is True
    assert c.get("/api/learn/access/french-advanced-c1").json()["enrolled"] is True
    assert c.get("/api/learn/access/french-mastery-c2").json()["enrolled"] is False


def test_french_all_levels_pack_unlocks_the_six_levels(admin):
    c = student("french-levels@example.com")
    order = c.post("/api/learn/orders", json={"courseSlug": "french-all-levels", "currency": "USD"})
    assert order.status_code == 201 and float(order.json()["amount"]) == 130.0
    ref = order.json()["reference"]
    submit(c, ref)
    admin.post(f"/api/hub/learn/orders/{staff_id(admin, ref)}/approve")
    assert sorted(c.get("/api/learn/me").json()["enrollments"]) == sorted([
        "french-for-beginners-a1", "french-elementary-a2", "french-intermediate-b1",
        "french-upper-intermediate-b2", "french-advanced-c1", "french-mastery-c2"])
