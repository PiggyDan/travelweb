"""Emailed staff sign-in codes, new-device alerts and student password reset."""

import re

import pytest
from fastapi.testclient import TestClient

from app import login_security
from app.config import get_settings
from app.main import app
from app.routers import learn as learn_router
from tests.conftest import ADMIN_EMAIL, ADMIN_PASSWORD


@pytest.fixture
def outbox(monkeypatch):
    sent: list[dict] = []

    def fake_send(to_email, to_name, subject, paragraphs, *, button=None):
        sent.append({"to": to_email, "subject": subject, "text": " ".join(paragraphs), "button": button})
        return True

    monkeypatch.setattr(get_settings(), "brevo_api_key", "test-key")
    monkeypatch.setattr(login_security, "send_email", fake_send)
    monkeypatch.setattr(learn_router, "send_email", fake_send)
    return sent


@pytest.fixture
def codes_on(monkeypatch, outbox):
    monkeypatch.setattr(get_settings(), "admin_email_2fa", True)
    return outbox


def staff_login(client: TestClient, password: str = ADMIN_PASSWORD):
    return client.post("/api/admin/login", json={"email": ADMIN_EMAIL, "password": password})


def code_from(mail: dict) -> str:
    return re.search(r"\b(\d{6})\b", mail["subject"]).group(1)


def test_codes_stay_off_without_email_even_if_switched_on(monkeypatch):
    monkeypatch.setattr(get_settings(), "admin_email_2fa", True)
    monkeypatch.setattr(get_settings(), "brevo_api_key", None)
    c = TestClient(app)
    r = staff_login(c)
    assert r.status_code == 200 and r.json()["email"] == ADMIN_EMAIL


def test_staff_sign_in_needs_the_emailed_code(codes_on):
    c = TestClient(app)
    r = staff_login(c)
    assert r.status_code == 200
    body = r.json()
    assert body["twoFactorRequired"] is True and "id" not in body and body["emailHint"].endswith("@eternalskytour.com")
    assert c.cookies.get("esk_admin") is None
    assert c.get("/api/admin/summary").status_code == 401
    code = code_from(codes_on[-1])
    assert codes_on[-1]["to"] == ADMIN_EMAIL

    wrong = "000000" if code != "000000" else "111111"
    assert c.post("/api/admin/login/verify", json={"challenge": body["challenge"], "code": wrong}).status_code == 401
    ok = c.post("/api/admin/login/verify", json={"challenge": body["challenge"], "code": code})
    assert ok.status_code == 200 and ok.json()["email"] == ADMIN_EMAIL
    assert c.get("/api/admin/summary").status_code == 200
    # Single use.
    assert c.post("/api/admin/login/verify", json={"challenge": body["challenge"], "code": code}).status_code == 410


def test_code_dies_after_five_wrong_tries(codes_on):
    c = TestClient(app)
    challenge = staff_login(c).json()["challenge"]
    code = code_from(codes_on[-1])
    wrong = "000000" if code != "000000" else "111111"
    for _ in range(5):
        assert c.post("/api/admin/login/verify", json={"challenge": challenge, "code": wrong}).status_code == 401
    assert c.post("/api/admin/login/verify", json={"challenge": challenge, "code": code}).status_code == 410


def test_wrong_password_sends_no_code(codes_on):
    assert staff_login(TestClient(app), "wrong-password").status_code == 401
    assert codes_on == []


def test_code_email_failure_is_reported(codes_on, monkeypatch):
    monkeypatch.setattr(login_security, "send_email", lambda *a, **k: False)
    assert staff_login(TestClient(app)).status_code == 503


def test_staff_new_device_alert(outbox):
    first = TestClient(app)
    assert staff_login(first).status_code == 200
    assert outbox == []  # the first browser is the baseline
    assert staff_login(first).status_code == 200
    assert outbox == []  # same browser again
    assert staff_login(TestClient(app)).status_code == 200
    assert len(outbox) == 1 and "New sign-in" in outbox[0]["subject"] and outbox[0]["to"] == ADMIN_EMAIL


def test_student_new_device_alert_and_password_notice(outbox):
    home = TestClient(app)
    assert home.post("/api/learn/register", json={"name": "Anu", "email": "anu@example.com",
                                                   "password": "long-enough-pass"}).status_code == 201
    login = {"email": "anu@example.com", "password": "long-enough-pass"}
    assert home.post("/api/learn/login", json=login).status_code == 200
    assert outbox == []
    assert TestClient(app).post("/api/learn/login", json=login).status_code == 200
    assert len(outbox) == 1 and outbox[0]["to"] == "anu@example.com"
    assert home.post("/api/learn/me/password", json={"currentPassword": "long-enough-pass",
                                                      "newPassword": "another-long-pass"}).status_code == 200
    assert "password was changed" in outbox[-1]["subject"]


def test_student_password_reset(outbox):
    c = TestClient(app)
    c.post("/api/learn/register", json={"name": "Bold", "email": "bold@example.com", "password": "long-enough-pass"})
    # Unknown address: same answer, nothing sent.
    assert TestClient(app).post("/api/learn/password/forgot", json={"email": "nobody@example.com"}).status_code == 200
    assert outbox == []
    assert TestClient(app).post("/api/learn/password/forgot", json={"email": "BOLD@example.com"}).status_code == 200
    link = outbox[-1]["button"][1]
    token = link.split("token=")[1]
    assert "/en/reset-password?token=" in link

    r = TestClient(app).post("/api/learn/password/reset", json={"token": token, "newPassword": "a-brand-new-pass"})
    assert r.status_code == 200
    assert c.get("/api/learn/me").status_code == 401  # the old session is signed out
    assert TestClient(app).post("/api/learn/login", json={"email": "bold@example.com",
                                                          "password": "a-brand-new-pass"}).status_code == 200
    # Single use.
    assert TestClient(app).post("/api/learn/password/reset", json={"token": token,
                                                                   "newPassword": "yet-another-pass"}).status_code == 410


def test_reset_requests_are_rate_limited(outbox):
    TestClient(app).post("/api/learn/register", json={"name": "C", "email": "c@example.com", "password": "long-enough-pass"})
    for _ in range(5):
        TestClient(app).post("/api/learn/password/forgot", json={"email": "c@example.com"})
    assert len(outbox) == 3
