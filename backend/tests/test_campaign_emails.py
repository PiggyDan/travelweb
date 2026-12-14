"""Learn & Win emails: participant notifications and double opt-in announcements."""

import re

import pytest

from app.campaign.models import AnnouncementSend, Campaign, CampaignStatus, Subscriber
from app.db import SessionLocal
from tests.test_campaign import ENTRY, LEVEL, _answer, _entered_and_paid, active_campaign, mp4, owner, r2, student  # noqa: F401
from tests.test_campaign import _upload


@pytest.fixture
def outbox(monkeypatch):
    sent: list[dict] = []

    def fake(to, name, subject, paragraphs, *, button=None, footer=None, tag="account"):
        sent.append({"to": to, "subject": subject, "text": " ".join(paragraphs), "button": button, "footer": footer, "tag": tag})
        return True

    monkeypatch.setattr("app.mailer.send_email", fake)
    from app.routers import campaign as router

    router._subscribe_limiter.reset()
    return sent


def test_entry_exam_and_video_emails(outbox, r2):  # noqa: F811
    c = _entered_and_paid()
    assert [m["subject"] for m in outbox] == ["STEPPEUM Learn & Win: you're registered"]
    assert "does not guarantee a prize" in outbox[0]["text"] and outbox[0]["tag"] == "campaign"
    a = c.post(f"/api/learn/campaign/lw/exams/{LEVEL}/attempts").json()
    c.post(f"/api/learn/campaign/lw/attempts/{a['id']}/submit", json={"answers": _answer(c, a, 3)})
    assert "pass mark is 80%" in outbox[-1]["text"]
    a = c.post(f"/api/learn/campaign/lw/exams/{LEVEL}/attempts").json()
    c.post(f"/api/learn/campaign/lw/attempts/{a['id']}/submit", json={"answers": _answer(c, a, 5)})
    assert "you passed" in outbox[-1]["text"]
    code, _ = _upload(c, mp4(75))
    assert code == 200 and outbox[-1]["subject"] == "We received your video" and "will be judged" in outbox[-1]["text"]
    assert all(m["to"] == "learner@example.com" for m in outbox)


def test_entry_email_in_mongolian(outbox):
    active_campaign()
    c, _ = student("mn@example.com")
    c.patch("/api/learn/me", json={"locale": "mn"})
    with SessionLocal() as db:
        from app.learn_models import Student

        db.query(Student).filter_by(email="mn@example.com").one().locale = "mn"
        db.commit()
    assert c.post("/api/learn/campaign/lw/entry", json=ENTRY).status_code == 201
    assert outbox[-1]["subject"].startswith("STEPPEUM Learn & Win: таны бүртгэл") and "баталгаажуулахгүй" in outbox[-1]["text"]


def _token(m: dict) -> str:
    return re.search(r"token=([A-Za-z0-9_-]+)", m["button"][1]).group(1)


def test_double_opt_in_and_unsubscribe(outbox):
    active_campaign()
    from fastapi.testclient import TestClient

    from app.main import app

    web = TestClient(app)
    # No consent, no subscription.
    assert web.post("/api/learn/campaign/lw/subscribe", json={"email": "fan@example.com"}).status_code == 422
    assert web.post("/api/learn/campaign/lw/subscribe", json={"email": "fan@example.com", "consent": False}).status_code == 422
    r = web.post("/api/learn/campaign/lw/subscribe", json={"email": "Fan@Example.com", "consent": True, "locale": "mn"})
    assert r.status_code == 202 and r.json() == {"status": "check_email"}
    assert outbox[-1]["to"] == "fan@example.com" and outbox[-1]["tag"] == "campaign-optin" and "/mn/learn-and-win/subscribe?token=" in outbox[-1]["button"][1]
    token = _token(outbox[-1])
    with SessionLocal() as db:
        row = db.query(Subscriber).one()
        assert row.confirmed_at is None and "цуцалж" in row.consent_text
    assert web.post("/api/learn/campaign/lw/subscribe/confirm", json={"token": "x" * 30}).status_code == 404
    assert web.post("/api/learn/campaign/lw/subscribe/confirm", json={"token": token}).json()["status"] == "confirmed"
    # Asking again once confirmed sends nothing and says the same thing.
    n = len(outbox)
    assert web.post("/api/learn/campaign/lw/subscribe", json={"email": "fan@example.com", "consent": True}).json() == {"status": "check_email"}
    assert len(outbox) == n
    assert web.post("/api/learn/campaign/lw/subscribe/unsubscribe", json={"token": token}).json()["status"] == "unsubscribed"
    with SessionLocal() as db:
        assert db.query(Subscriber).one().unsubscribed_at is not None


def test_subscribe_is_rate_limited_and_hidden_while_draft(outbox):
    from fastapi.testclient import TestClient

    from app.main import app

    web = TestClient(app)
    active_campaign()
    with SessionLocal() as db:
        db.add(Campaign(slug="draft-one", name="Draft"))
        db.commit()
    assert web.post("/api/learn/campaign/draft-one/subscribe", json={"email": "a@example.com", "consent": True}).status_code == 404
    codes = [web.post("/api/learn/campaign/lw/subscribe", json={"email": f"p{i}@example.com", "consent": True}).status_code for i in range(9)]
    assert codes[:8] == [202] * 8 and codes[8] == 429


def test_launch_email_only_to_confirmed_subscribers_once_and_only_when_open(outbox, owner):  # noqa: F811
    cid = active_campaign()
    from fastapi.testclient import TestClient

    from app.main import app

    web = TestClient(app)
    for email in ("yes@example.com", "pending@example.com", "gone@example.com"):
        web.post("/api/learn/campaign/lw/subscribe", json={"email": email, "consent": True})
    tokens = {m["to"]: _token(m) for m in outbox}
    web.post("/api/learn/campaign/lw/subscribe/confirm", json={"token": tokens["yes@example.com"]})
    web.post("/api/learn/campaign/lw/subscribe/confirm", json={"token": tokens["gone@example.com"]})
    web.post("/api/learn/campaign/lw/subscribe/unsubscribe", json={"token": tokens["gone@example.com"]})
    counts = owner.get(f"/api/hub/campaign/{cid}/subscribers").json()
    assert (counts["pending"], counts["confirmed"], counts["unsubscribed"]) == (1, 1, 1)
    outbox.clear()
    # A test send goes only to the owner, in both languages.
    r = owner.post(f"/api/hub/campaign/{cid}/announce", json={"test": True})
    assert r.json()["acceptedByMailService"] == [True, True] and {m["to"] for m in outbox} == {"dolgion@steppeum.com"}
    outbox.clear()
    r = owner.post(f"/api/hub/campaign/{cid}/announce", json={})
    assert r.status_code == 200 and r.json()["recipients"] == 1
    assert [m["to"] for m in outbox] == ["yes@example.com"] and "Unsubscribe:" in outbox[0]["footer"]
    assert owner.post(f"/api/hub/campaign/{cid}/announce", json={}).status_code == 409  # never twice
    with SessionLocal() as db:
        assert db.query(AnnouncementSend).one().delivered_to_api == 1


def test_launch_email_refused_before_entries_open(outbox, owner):  # noqa: F811
    cid = active_campaign()
    with SessionLocal() as db:
        db.get(Campaign, cid).status = CampaignStatus.ANNOUNCEMENT_ONLY
        db.commit()
    assert owner.post(f"/api/hub/campaign/{cid}/announce", json={}).status_code == 409


def test_only_the_owner_announces(outbox, owner):  # noqa: F811
    from tests.test_hub import client_for, make_staff

    cid = active_campaign()
    make_staff("admin@steppeum.com", "administrator")
    admin = client_for("admin@steppeum.com")
    assert admin.post(f"/api/hub/campaign/{cid}/announce", json={"test": True}).status_code == 403


def test_draft_rules_are_marked_draft_and_leave_decisions_open():
    from app.campaign.draft_rules import DRAFT_VERSION, bodies

    en, mn = bodies(80, 60, 90)
    for body in (en, mn):
        assert DRAFT_VERSION in body and "{" not in body and "80%" in body and ("60–90" in body or "60 to 90" in body)
    assert "NOT YET APPROVED" in en and "has not had a legal review" in en and en.count("OWNER DECISION") >= 5
    assert "БАТЛАГДААГҮЙ" in mn and mn.count("ЭЗНИЙ ШИЙДВЭР") >= 5
    assert "LEGAL REVIEW REQUIRED" in en and "ХУУЛИЙН ХЯНАЛТ ШААРДЛАГАТАЙ" in mn


def test_final_rules_have_no_open_markers_and_carry_the_owner_decisions():
    from app.campaign.draft_rules import FINAL_VERSION, final_bodies

    en, mn = final_bodies(80, 60, 90)
    assert FINAL_VERSION in en and FINAL_VERSION in mn
    for text in (en, mn):
        assert "OWNER DECISION" not in text and "ЭЗНИЙ ШИЙДВЭР" not in text and "LEGAL REVIEW" not in text and "ХУУЛИЙН ХЯНАЛТ" not in text
    assert "14 December 2026" in en and "20 December" not in en and "12-р сарын 20" not in mn and "1 March 2027" in en and "USD 6,000" in en and "20%" in en
    assert "Italy, Brazil" in en and "Итали, Бразил" in mn and "DRAFT" not in en
