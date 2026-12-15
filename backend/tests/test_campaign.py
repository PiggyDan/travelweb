"""Learn & Win campaign: status and launch gates, permissions, entries, payment timing, exams, video storage.

Some tests put a campaign straight into ENROLLMENT_OPEN through the database. That is test setup only:
the API itself refuses that status change without every gate (see test_enrollment_open_is_gated).
"""

import struct
from datetime import UTC, date, datetime, timedelta
from decimal import Decimal

import pytest
from fastapi.testclient import TestClient

from app.campaign import storage
from app.campaign.models import (
    Campaign,
    CampaignCountry,
    CampaignStatus,
    EligibleBundle,
    Entry,
    Exam,
    ExamQuestion,
    ExamStatus,
)
from app.campaign.rules import ENROLLMENT_GATES
from app.campaign.service import create_entry
from app.config import get_settings
from app.db import SessionLocal
from app.hub_models import AuditLog
from app.learn_models import CardPayment, Order, OrderStatus, Student
from app.main import app
from app.rbac import ROLES
from tests.test_hub import client_for, make_staff

UB = "+08:00"
LEVEL = "korean-elementary-a2"
STARTER = "korean-starter"
PACK = "korean-all-levels"
NOW = datetime.now(UTC)


# --- helpers ---------------------------------------------------------------------------------------


@pytest.fixture
def owner() -> TestClient:
    make_staff("dolgion@steppeum.com", "owner", username="dolgion")
    return client_for("dolgion@steppeum.com")


@pytest.fixture
def administrator() -> TestClient:
    make_staff("admin@steppeum.com", "administrator")
    return client_for("admin@steppeum.com")


def student(email="learner@example.com") -> tuple[TestClient, int]:
    c = TestClient(app)
    r = c.post("/api/learn/register", json={"name": "Learner", "email": email, "password": "long-enough-pass"})
    assert r.status_code == 201, r.text
    with SessionLocal() as db:
        return c, db.query(Student).filter_by(email=email).one().id


def active_campaign(**over) -> int:
    """A campaign as it would be once every gate is approved (DB setup; the API never shortcuts this)."""
    with SessionLocal() as db:
        c = Campaign(slug="lw", name="Learn & Win", status=CampaignStatus.ENROLLMENT_OPEN, rules_version="v1",
                     rules_effective_at=NOW - timedelta(days=2), enrollment_start=NOW - timedelta(days=1),
                     enrollment_end=NOW + timedelta(days=1), learning_deadline=NOW + timedelta(days=10),
                     video_deadline=NOW + timedelta(days=10), **over)
        db.add(c)
        db.flush()
        db.add(CampaignCountry(campaign_id=c.id, country_code="DE", eligible=True))
        db.add(CampaignCountry(campaign_id=c.id, country_code="KP", eligible=False))
        exam = Exam(campaign_id=c.id, course_slug=LEVEL, title="Korean A2 final", status=ExamStatus.APPROVED,
                    question_count=5, time_limit_minutes=30, pass_percent=80, max_attempts=2)
        db.add(exam)
        db.flush()
        for i in range(8):
            db.add(ExamQuestion(exam_id=exam.id, prompt=f"Q{i}", options=[f"right{i}", f"wrong{i}a", f"wrong{i}b"], correct_index=0))
        db.add(EligibleBundle(campaign_id=c.id, course_slug=LEVEL, exam_course_slugs=[LEVEL], enabled=True))
        db.commit()
        return c.id


ENTRY = {"countryCode": "de", "dateOfBirth": "1990-05-01", "consents": ["participation", "rules", "privacy", "video_review"]}


def paid_order(student_id: int, *, card: bool, at: datetime, slug=LEVEL, ref="SL-AAAAAA", status=OrderStatus.paid) -> int:
    with SessionLocal() as db:
        o = Order(reference=ref, student_id=student_id, course_slug=slug, course_title=slug, amount=Decimal("25.00"),
                  currency="USD", status=status, decided_at=at, created_at=at)
        db.add(o)
        db.flush()
        if card:
            db.add(CardPayment(order_id=o.id, checkout_id=f"co-{ref}", polar_order_id=f"po-{ref}", status="paid"))
        db.commit()
        return o.id


def tracker(c: TestClient) -> dict:
    r = c.get("/api/learn/campaign/lw/me")
    assert r.status_code == 200, r.text
    return r.json()


# --- status, gates and permissions -----------------------------------------------------------------


def test_new_campaign_is_draft_with_tbd_dates_and_invisible(owner):
    r = owner.post("/api/hub/campaign", json={"slug": "learn-and-win-2027", "name": "STEPPEUM LEARN & WIN 2027"})
    assert r.status_code == 201, r.text
    body = r.json()
    assert body["campaign"]["status"] == "DRAFT"
    assert body["campaign"]["enrollmentStart"] is None and body["campaign"]["budgetLimit"] is None
    assert not any(g["approved"] for g in body["gates"])  # nothing is approved by itself
    assert TestClient(app).get("/api/learn/campaign/learn-and-win-2027").status_code == 404
    c, _ = student()
    assert c.get("/api/learn/campaign/learn-and-win-2027/me").status_code == 404
    assert c.post("/api/learn/campaign/learn-and-win-2027/entry", json=ENTRY).status_code == 404


def test_only_the_owner_moves_status_or_approves_gates(owner, administrator):
    cid = owner.post("/api/hub/campaign", json={"slug": "lw", "name": "LW"}).json()["campaign"]["id"]
    assert administrator.post(f"/api/hub/campaign/{cid}/gates/announcement_wording/approve", json={"notes": "ok fine"}).status_code == 403
    assert administrator.post(f"/api/hub/campaign/{cid}/status", json={"to": "ANNOUNCEMENT_ONLY", "reason": "go go"}).status_code == 403
    # Without the announcement wording gate even the owner is blocked.
    r = owner.post(f"/api/hub/campaign/{cid}/status", json={"to": "ANNOUNCEMENT_ONLY", "reason": "coming soon"})
    assert r.status_code == 409 and "coming-soon page wording" in str(r.json()).lower()
    assert owner.post(f"/api/hub/campaign/{cid}/gates/announcement_wording/approve",
                      json={"notes": "Owner approved the wording", "evidenceRef": "memo-1"}).status_code == 200
    assert owner.post(f"/api/hub/campaign/{cid}/status", json={"to": "ANNOUNCEMENT_ONLY", "reason": "coming soon"}).status_code == 200
    pub = TestClient(app).get("/api/learn/campaign/lw")
    assert pub.status_code == 200 and pub.json()["status"] == "ANNOUNCEMENT_ONLY" and pub.json()["enrollmentStart"] is None
    # Anyone who manages the campaign may suspend it; resuming goes back to DRAFT only.
    assert administrator.post(f"/api/hub/campaign/{cid}/status", json={"to": "SUSPENDED", "reason": "safety stop"}).status_code == 200
    assert owner.post(f"/api/hub/campaign/{cid}/status", json={"to": "ENROLLMENT_OPEN", "reason": "x x x"}).status_code == 409
    with SessionLocal() as db:
        actions = {a.action for a in db.query(AuditLog).all()}
    assert {"campaign.create", "campaign.gate.approve", "campaign.status"} <= actions


def test_enrollment_open_is_gated(owner, monkeypatch):
    cid = owner.post("/api/hub/campaign", json={"slug": "lw", "name": "LW"}).json()["campaign"]["id"]
    blockers = owner.get(f"/api/hub/campaign/{cid}").json()["blockers"]["ENROLLMENT_OPEN"]
    text = " ".join(blockers)
    assert "CAMPAIGN_ENROLLMENT_ACTIVATION" in text and "Legal review" in text and "Dates still to be decided" in text
    assert "No country" in text and "No eligible course" in text
    assert "R2" not in text and "exam" not in text  # needed only before the learning period

    # Configure everything and approve every gate: still blocked while the deployment kill switch is off.
    s = get_settings()
    for k in ("campaign_r2_account_id", "campaign_r2_access_key_id", "campaign_r2_secret_access_key", "campaign_r2_bucket"):
        monkeypatch.setattr(s, k, "x")
    later = lambda d: (NOW + timedelta(days=d)).isoformat()  # noqa: E731
    r = owner.patch(f"/api/hub/campaign/{cid}", json={
        "announcementStart": later(1), "enrollmentStart": later(2), "enrollmentEnd": later(3), "learningDeadline": later(10),
        "videoDeadline": later(10), "judgingStart": later(11), "judgingEnd": later(12), "winnerAnnouncementAt": later(13),
        "rulesVersion": "v1", "rulesEffectiveAt": later(1), "budgetLimit": "6000"})
    assert r.status_code == 200, r.text
    owner.put(f"/api/hub/campaign/{cid}/countries/DE", json={"eligible": True})
    with SessionLocal() as db:
        exam = Exam(campaign_id=cid, course_slug=LEVEL, title="A2", status=ExamStatus.APPROVED)
        db.add(exam)
        db.commit()
    assert owner.put(f"/api/hub/campaign/{cid}/bundles/{PACK}", json={"enabled": True, "examCourseSlugs": [LEVEL]}).status_code == 200
    for gate in ENROLLMENT_GATES:
        assert owner.post(f"/api/hub/campaign/{cid}/gates/{gate}/approve", json={"notes": "recorded in test"}).status_code == 200
    # The rules text and three funded prizes are data checks on top of the human gates.
    text = " ".join(owner.get(f"/api/hub/campaign/{cid}").json()["blockers"]["ENROLLMENT_OPEN"])
    assert "rules text for version v1" in text and "Prize 1 is not defined" in text
    rules = {"bodyEn": "Official rules, English text for testing only.", "bodyMn": "Албан ёсны дүрэм, туршилтын текст."}
    assert owner.post(f"/api/hub/campaign/{cid}/rules", json={"version": "v1", **rules}).status_code == 201
    for pos in (1, 2, 3):
        assert owner.put(f"/api/hub/campaign/{cid}/prizes/{pos}", json={
            "titleEn": f"Prize {pos}", "titleMn": f"Шагнал {pos}", "descriptionEn": "Test", "descriptionMn": "Тест"}).status_code == 200
        assert owner.post(f"/api/hub/campaign/{cid}/prizes/{pos}/confirm-funding", json={"reason": "test funding"}).status_code == 200
    r = owner.post(f"/api/hub/campaign/{cid}/status", json={"to": "ENROLLMENT_OPEN", "reason": "launch"})
    assert r.status_code == 409 and r.json()["detail"]["blockers"] == [
        "Enrollment activation is switched off for this deployment (CAMPAIGN_ENROLLMENT_ACTIVATION)."]

    # Changing the rules version makes the legal/rules approvals stale.
    owner.patch(f"/api/hub/campaign/{cid}", json={"rulesVersion": "v2"})
    monkeypatch.setattr(s, "campaign_enrollment_activation", True)
    r = owner.post(f"/api/hub/campaign/{cid}/status", json={"to": "ENROLLMENT_OPEN", "reason": "launch"})
    assert r.status_code == 409 and any("older rules version" in b for b in r.json()["detail"]["blockers"])
    assert any("rules text for version v2" in b for b in r.json()["detail"]["blockers"])
    owner.post(f"/api/hub/campaign/{cid}/rules", json={"version": "v2", **rules})
    for gate in ("legal_review", "official_rules", "privacy_consent"):
        owner.post(f"/api/hub/campaign/{cid}/gates/{gate}/approve", json={"notes": "re-approved for v2"})
    assert owner.post(f"/api/hub/campaign/{cid}/status", json={"to": "ENROLLMENT_OPEN", "reason": "launch"}).status_code == 200


def test_settings_validation(owner, administrator):
    cid = owner.post("/api/hub/campaign", json={"slug": "lw", "name": "LW"}).json()["campaign"]["id"]
    assert owner.patch(f"/api/hub/campaign/{cid}", json={"enrollmentStart": "2027-02-01T00:00:00"}).status_code == 422  # no offset
    assert owner.patch(f"/api/hub/campaign/{cid}", json={"enrollmentStart": f"2027-02-10T00:00:00{UB}",
                                                         "enrollmentEnd": f"2027-02-01T00:00:00{UB}"}).status_code == 422
    assert owner.patch(f"/api/hub/campaign/{cid}", json={"examPassPercent": 79}).status_code == 422
    assert owner.patch(f"/api/hub/campaign/{cid}", json={"minAge": 17}).status_code == 422
    assert administrator.patch(f"/api/hub/campaign/{cid}", json={"budgetLimit": "6000"}).status_code == 403
    r = owner.patch(f"/api/hub/campaign/{cid}", json={"enrollmentStart": f"2027-02-01T00:00:00{UB}"})
    assert r.json()["campaign"]["enrollmentStart"].startswith("2027-01-31T16:00:00")  # stored in UTC
    assert owner.patch(f"/api/hub/campaign/{cid}", json={"enrollmentStart": None}).json()["campaign"]["enrollmentStart"] is None


def test_judge_role_holds_only_judging():
    assert ROLES["judge"].permissions == frozenset({"campaign.judge"})


def test_staff_without_campaign_permission_is_refused(owner):
    make_staff("sales@steppeum.com", "sales")
    sales = client_for("sales@steppeum.com")
    assert sales.get("/api/hub/campaign").status_code == 403
    assert sales.post("/api/hub/campaign", json={"slug": "x1", "name": "x"}).status_code == 403


# --- eligible bundles and exam management ---------------------------------------------------------


def test_bundle_rules(owner):
    cid = owner.post("/api/hub/campaign", json={"slug": "lw", "name": "LW"}).json()["campaign"]["id"]
    rows = {b["courseSlug"]: b for b in owner.get(f"/api/hub/campaign/{cid}/bundles").json()}
    assert not any(b["enabled"] for b in rows.values())  # nothing eligible by default
    assert rows["korean-all-levels"]["multiLevel"] and not rows[STARTER]["multiLevel"]
    # Only whole-language packs: never a single course or a starter pack.
    for slug in (LEVEL, STARTER):
        assert owner.put(f"/api/hub/campaign/{cid}/bundles/{slug}",
                         json={"enabled": True, "examCourseSlugs": ["korean-for-beginners-a1"]}).status_code == 422
    assert owner.put(f"/api/hub/campaign/{cid}/bundles/{PACK}",
                     json={"enabled": False, "examCourseSlugs": ["chinese-for-beginners-a1"]}).status_code == 422  # not in the pack
    # Eligible before its exam is approved; the learning period can't start until it is (and storage exists).
    r = owner.put(f"/api/hub/campaign/{cid}/bundles/{PACK}", json={"enabled": True, "examCourseSlugs": ["korean-for-beginners-a1"]})
    assert r.status_code == 200
    with SessionLocal() as db:
        db.get(Campaign, cid).status = CampaignStatus.ENROLLMENT_CLOSED
        db.commit()
    text = " ".join(owner.get(f"/api/hub/campaign/{cid}").json()["blockers"]["LEARNING_IN_PROGRESS"])
    assert "korean-for-beginners-a1 is not approved" in text and "R2" in text and "Video storage and security tested" in text


def test_exam_review_workflow(owner, administrator):
    cid = owner.post("/api/hub/campaign", json={"slug": "lw", "name": "LW"}).json()["campaign"]["id"]
    assert owner.post(f"/api/hub/campaign/{cid}/exams", json={"courseSlug": STARTER, "title": "x"}).status_code == 422
    exam = owner.post(f"/api/hub/campaign/{cid}/exams", json={"courseSlug": LEVEL, "title": "Korean A2 final"}).json()
    eid = exam["id"]
    assert exam["status"] == "DRAFT" and exam["passPercent"] == 80
    assert owner.patch(f"/api/hub/campaign/exams/{eid}", json={"passPercent": 70}).status_code == 422
    owner.patch(f"/api/hub/campaign/exams/{eid}", json={"questionCount": 5})
    q = {"prompt": "Pick", "options": ["a", "b"], "correctIndex": 2}
    assert owner.post(f"/api/hub/campaign/exams/{eid}/questions", json=q).status_code == 422  # answer not an option
    assert owner.post(f"/api/hub/campaign/exams/{eid}/questions", json={**q, "options": ["a", "A"], "correctIndex": 0}).status_code == 422
    assert owner.post(f"/api/hub/campaign/exams/{eid}/submit-review").status_code == 409  # not enough questions
    for i in range(5):
        owner.post(f"/api/hub/campaign/exams/{eid}/questions", json={"prompt": f"P{i}", "options": ["x", "y"], "correctIndex": 1})
    assert owner.post(f"/api/hub/campaign/exams/{eid}/submit-review").status_code == 200
    assert owner.post(f"/api/hub/campaign/exams/{eid}/questions", json={"prompt": "late", "options": ["x", "y"], "correctIndex": 0}).status_code == 409
    approve = {"reviewerName": "Dr. Reviewer", "notes": "Checked all items"}
    assert administrator.post(f"/api/hub/campaign/exams/{eid}/approve", json=approve).status_code == 403
    r = owner.post(f"/api/hub/campaign/exams/{eid}/approve", json=approve)
    assert r.json()["status"] == "APPROVED" and r.json()["reviewerName"] == "Dr. Reviewer"
    assert owner.put(f"/api/hub/campaign/{cid}/bundles/{PACK}", json={"enabled": True, "examCourseSlugs": [LEVEL]}).status_code == 200
    # Reopening un-approves the exam and switches off bundles that depend on it.
    owner.post(f"/api/hub/campaign/exams/{eid}/reopen", json={"reason": "fix a typo"})
    rows = {b["courseSlug"]: b for b in owner.get(f"/api/hub/campaign/{cid}/bundles").json()}
    assert not rows[PACK]["enabled"]


# --- entering ------------------------------------------------------------------------------------


def test_entry_rules():
    cid = active_campaign()
    c, _ = student()
    assert c.post("/api/learn/campaign/lw/entry", json={**ENTRY, "countryCode": "KP"}).status_code == 403
    assert c.post("/api/learn/campaign/lw/entry", json={**ENTRY, "countryCode": "FR"}).status_code == 403  # not listed
    young = (datetime.now(UTC) + timedelta(hours=8)).date().replace(year=datetime.now(UTC).year - 18) + timedelta(days=1)
    assert c.post("/api/learn/campaign/lw/entry", json={**ENTRY, "dateOfBirth": young.isoformat()}).status_code == 403
    assert c.post("/api/learn/campaign/lw/entry", json={**ENTRY, "consents": ["participation", "rules"]}).status_code == 422
    r = c.post("/api/learn/campaign/lw/entry", json=ENTRY)
    assert r.status_code == 201, r.text
    assert r.json()["entry"]["payment"]["state"] == "not_started" and not r.json()["entry"]["qualified"]
    assert r.json()["entry"]["eligibleBundles"] == [LEVEL]  # offered to buy on the tracker
    assert c.post("/api/learn/campaign/lw/entry", json=ENTRY).status_code == 409  # one entry per person
    with SessionLocal() as db:
        snap = db.query(Entry).one().requirements_snapshot
    assert snap["rulesVersion"] == "v1" and snap["bundles"] == {LEVEL: [LEVEL]} and snap["examPassPercent"] == 80
    assert cid


def test_enrollment_window_boundaries_in_ulaanbaatar_time():
    with SessionLocal() as db:
        c = Campaign(slug="tz", name="tz", status=CampaignStatus.ENROLLMENT_OPEN, rules_version="v1",
                     enrollment_start=datetime.fromisoformat(f"2027-02-01T00:00:00{UB}"),
                     enrollment_end=datetime.fromisoformat(f"2027-02-14T23:59:59{UB}"))
        db.add(c)
        db.flush()
        db.add(CampaignCountry(campaign_id=c.id, country_code="DE", eligible=True))
        db.add(Student(email="tz@example.com", name="tz", password_hash="x"))
        db.commit()
        s = db.query(Student).filter_by(email="tz@example.com").one()
        consents = {"participation", "rules", "privacy", "video_review"}

        def attempt(at: str, dob=date(1990, 1, 1)):
            try:
                with db.begin_nested():
                    create_entry(db, c, s, country_code="DE", date_of_birth=dob, consents=consents, ip=None,
                                 at=datetime.fromisoformat(at))
                    raise RuntimeError("ok")  # roll back so the next attempt starts clean
            except RuntimeError:
                return "accepted"
            except Exception as e:  # HTTPException
                return getattr(e, "status_code", e)

        assert attempt(f"2027-01-31T23:59:59{UB}") == 409  # one second early (= 15:59:59 UTC)
        assert attempt("2027-01-31T16:00:00+00:00") == "accepted"  # 00:00 in Ulaanbaatar
        assert attempt(f"2027-02-14T23:59:59{UB}") == "accepted"
        assert attempt(f"2027-02-15T00:00:00{UB}") == 409  # one second late
        # Age is counted on the Ulaanbaatar date: 18th birthday on 2027-02-02 local.
        assert attempt("2027-02-01T15:59:59+00:00", dob=date(2009, 2, 2)) == 403  # 23:59:59 on Feb 1 local: still 17
        assert attempt("2027-02-01T16:00:00+00:00", dob=date(2009, 2, 2)) == "accepted"  # 00:00 Feb 2 local: 18


# --- payments ------------------------------------------------------------------------------------


def test_card_payment_timing_refund_and_dispute(owner):
    active_campaign()
    c, sid = student()
    c.post("/api/learn/campaign/lw/entry", json=ENTRY)
    paid_order(sid, card=True, at=NOW - timedelta(days=3), ref="SL-EARLY1")  # before the window
    assert tracker(c)["entry"]["payment"]["state"] == "rejected"
    oid = paid_order(sid, card=True, at=NOW, ref="SL-INWIN1")
    assert tracker(c)["entry"]["payment"]["state"] == "completed"
    # A refund (existing flow cancels the order) stops it qualifying; nothing is deleted.
    with SessionLocal() as db:
        db.get(Order, oid).status = OrderStatus.cancelled
        db.commit()
    assert tracker(c)["entry"]["payment"]["state"] == "rejected"
    with SessionLocal() as db:
        db.get(Order, oid).status = OrderStatus.paid
        db.commit()
        entry_id = db.query(Entry).one().id
    assert tracker(c)["entry"]["payment"]["state"] == "completed"
    assert owner.post(f"/api/hub/campaign/entries/{entry_id}/dispute", json={"on": True, "reason": "chargeback notice"}).status_code == 200
    assert tracker(c)["entry"]["payment"]["state"] == "rejected"


def test_pending_payment_and_unlisted_course_do_not_qualify():
    active_campaign()
    c, sid = student()
    c.post("/api/learn/campaign/lw/entry", json=ENTRY)
    paid_order(sid, card=True, at=NOW, slug="korean-for-beginners-a1", ref="SL-OTHER1")  # not an eligible course
    assert tracker(c)["entry"]["payment"]["state"] == "not_started"
    paid_order(sid, card=False, at=NOW, ref="SL-PEND01", status=OrderStatus.payment_submitted)
    assert tracker(c)["entry"]["payment"]["state"] == "under_review"


def test_bank_transfer_uses_the_bank_received_time(owner, administrator):
    cid = active_campaign()
    c, sid = student()
    c.post("/api/learn/campaign/lw/entry", json=ENTRY)
    paid_order(sid, card=False, at=NOW + timedelta(days=5), ref="SL-BANK01")  # staff approved AFTER the window
    assert tracker(c)["entry"]["payment"]["state"] == "under_review"  # not reconciled yet
    body = {"orderReference": "sl-bank01", "receivedAt": (NOW - timedelta(hours=1)).isoformat(),
            "bankTransactionRef": "KHAN 99887766", "notes": "Matched on statement p.3"}
    make_staff("sales@steppeum.com", "sales")
    assert client_for("sales@steppeum.com").post(f"/api/hub/campaign/{cid}/payment-verifications", json=body).status_code == 403
    assert owner.post(f"/api/hub/campaign/{cid}/payment-verifications", json={**body, "receivedAt": "2027-01-01T10:00:00"}).status_code == 422
    r = owner.post(f"/api/hub/campaign/{cid}/payment-verifications", json=body)
    assert r.status_code == 201, r.text
    assert r.json()["verifiedByName"] and r.json()["receivedAt"] != r.json()["verifiedAt"]
    assert tracker(c)["entry"]["payment"]["state"] == "completed"  # received inside the window
    # The same bank transaction can't be used twice, and an order can't be reconciled twice.
    c2, sid2 = student("other@example.com")
    paid_order(sid2, card=False, at=NOW, ref="SL-BANK02")
    assert owner.post(f"/api/hub/campaign/{cid}/payment-verifications",
                      json={**body, "orderReference": "SL-BANK02", "bankTransactionRef": "khan99887766"}).status_code == 409
    assert owner.post(f"/api/hub/campaign/{cid}/payment-verifications", json={**body, "bankTransactionRef": "NEW-1"}).status_code == 409
    # A correction: void, then record the real (late) received time.
    vid = r.json()["id"]
    assert administrator.post(f"/api/hub/campaign/payment-verifications/{vid}/void", json={"reason": "wrong line"}).status_code == 200
    late = {**body, "receivedAt": (NOW + timedelta(days=2)).isoformat(), "bankTransactionRef": "KHAN 11112222"}
    assert owner.post(f"/api/hub/campaign/{cid}/payment-verifications", json=late).status_code == 422  # in the future
    with SessionLocal() as db:
        db.get(Campaign, cid).enrollment_end = NOW - timedelta(minutes=5)
        db.commit()
    late["receivedAt"] = (NOW - timedelta(minutes=1)).isoformat()  # after the (now earlier) deadline
    assert owner.post(f"/api/hub/campaign/{cid}/payment-verifications", json=late).status_code == 201
    # The snapshot keeps the window the participant entered under, so it still counts. A received time
    # outside the snapshot window is rejected:
    with SessionLocal() as db:
        e = db.query(Entry).filter_by(student_id=sid).one()
        e.requirements_snapshot = {**e.requirements_snapshot, "enrollmentEnd": (NOW - timedelta(minutes=5)).isoformat()}
        db.commit()
    assert tracker(c)["entry"]["payment"]["state"] == "rejected"


# --- exams ---------------------------------------------------------------------------------------


def _entered_and_paid() -> TestClient:
    active_campaign()
    c, sid = student()
    assert c.post("/api/learn/campaign/lw/entry", json=ENTRY).status_code == 201
    paid_order(sid, card=True, at=NOW)
    return c


def _answer(c: TestClient, attempt: dict, right: int) -> dict:
    """Answer `right` questions correctly, using only what the student can see (option text)."""
    answers = {}
    for n, q in enumerate(attempt["questions"]):
        want = "right" if n < right else "wrong"
        answers[str(q["id"])] = next(i for i, o in enumerate(q["options"]) if o.startswith(want))
    return answers


def test_exam_needs_verified_purchase():
    active_campaign()
    c, _ = student()
    c.post("/api/learn/campaign/lw/entry", json=ENTRY)
    assert c.post(f"/api/learn/campaign/lw/exams/{LEVEL}/attempts").status_code == 409


def test_exam_never_reveals_answers_and_is_graded_on_the_server():
    c = _entered_and_paid()
    r = c.post(f"/api/learn/campaign/lw/exams/{LEVEL}/attempts")
    assert r.status_code == 200, r.text
    attempt = r.json()
    assert len(attempt["questions"]) == 5
    assert "correct" not in r.text.lower()
    # Starting again resumes the same open sitting (no extra attempt used).
    assert c.post(f"/api/learn/campaign/lw/exams/{LEVEL}/attempts").json()["id"] == attempt["id"]
    # Manipulated answers: an unknown question, an out-of-range option.
    assert c.post(f"/api/learn/campaign/lw/attempts/{attempt['id']}/submit", json={"answers": {"999999": 0}}).status_code == 422
    first = str(attempt["questions"][0]["id"])
    assert c.post(f"/api/learn/campaign/lw/attempts/{attempt['id']}/submit", json={"answers": {first: 7}}).status_code == 422
    # 3/5 = 60%: fail.
    r = c.post(f"/api/learn/campaign/lw/attempts/{attempt['id']}/submit", json={"answers": _answer(c, attempt, 3)})
    assert r.json()["passed"] is False and r.json()["score"] == 3 and r.json()["questions"] is None
    # Double submit is refused.
    assert c.post(f"/api/learn/campaign/lw/attempts/{attempt['id']}/submit", json={"answers": {}}).status_code == 409
    # Second attempt: 4/5 = exactly 80%: pass.
    a2 = c.post(f"/api/learn/campaign/lw/exams/{LEVEL}/attempts").json()
    assert a2["attemptNo"] == 2
    r = c.post(f"/api/learn/campaign/lw/attempts/{a2['id']}/submit", json={"answers": _answer(c, a2, 4)})
    assert r.json()["passed"] is True
    t = tracker(c)["entry"]
    assert t["exam"]["state"] == "completed" and not t["qualified"]  # still needs a video
    assert c.post(f"/api/learn/campaign/lw/exams/{LEVEL}/attempts").status_code == 409  # already passed


def test_exam_attempt_limit_and_late_submission():
    c = _entered_and_paid()
    a1 = c.post(f"/api/learn/campaign/lw/exams/{LEVEL}/attempts").json()
    with SessionLocal() as db:
        from app.campaign.models import ExamAttempt

        db.get(ExamAttempt, a1["id"]).expires_at = NOW - timedelta(minutes=5)
        db.commit()
    r = c.post(f"/api/learn/campaign/lw/attempts/{a1['id']}/submit", json={"answers": _answer(c, a1, 5)})
    assert r.json()["status"] == "expired" and r.json()["passed"] is False and r.json()["score"] == 0
    a2 = c.post(f"/api/learn/campaign/lw/exams/{LEVEL}/attempts").json()
    c.post(f"/api/learn/campaign/lw/attempts/{a2['id']}/submit", json={"answers": _answer(c, a2, 0)})
    assert c.post(f"/api/learn/campaign/lw/exams/{LEVEL}/attempts").status_code == 409  # 2 of 2 used
    assert tracker(c)["entry"]["exam"]["state"] == "rejected"


def test_exam_cannot_be_reopened_after_attempts(owner):
    c = _entered_and_paid()
    c.post(f"/api/learn/campaign/lw/exams/{LEVEL}/attempts")
    with SessionLocal() as db:
        eid = db.query(Exam).one().id
    assert owner.post(f"/api/hub/campaign/exams/{eid}/reopen", json={"reason": "change it"}).status_code == 409


# --- storage -------------------------------------------------------------------------------------


def test_sigv4_presign_matches_aws_published_example():
    url = storage.presign(method="GET", host="examplebucket.s3.amazonaws.com", path="/test.txt",
                          access_key="AKIAIOSFODNN7EXAMPLE", secret_key="wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY",
                          region="us-east-1", expires=86400, when=datetime(2013, 5, 24, tzinfo=UTC))
    assert url.endswith("X-Amz-Signature=aeeed9bbccd4d02ee5c0109b86d86835f995330da4c265957d157751f604d404")


def _box(kind: bytes, payload: bytes) -> bytes:
    return struct.pack(">I4s", 8 + len(payload), kind) + payload


def mp4(seconds: float, brand=b"isom", moov_last=True) -> bytes:
    mvhd = _box(b"mvhd", b"\x00\x00\x00\x00" + struct.pack(">IIII", 0, 0, 1000, int(seconds * 1000)) + b"\x00" * 80)
    ftyp, moov, mdat = _box(b"ftyp", brand + b"\x00\x00\x02\x00isomavc1"), _box(b"moov", mvhd), _box(b"mdat", b"\x00" * 4096)
    return ftyp + (mdat + moov if moov_last else moov + mdat)


def test_mp4_signature_and_duration():
    data = mp4(75.5)
    read = lambda start, n: data[start:start + n]  # noqa: E731
    assert storage.probe_duration(read, len(data)) == 75.5
    assert storage.probe_duration(lambda s, n: mp4(61, moov_last=False)[s:s + n], len(mp4(61))) == 61
    assert storage.check_signature(data[:16], "video/mp4")
    assert storage.check_signature(mp4(70, brand=b"qt  ")[:16], "video/quicktime")
    assert not storage.check_signature(mp4(70, brand=b"qt  ")[:16], "video/mp4")
    assert not storage.check_signature(b"MZ\x90\x00" + b"\x00" * 12, "video/mp4")  # a Windows executable
    assert storage.probe_duration(lambda s, n: b"\x00" * n, 1000) is None


class FakeR2:
    objects: dict[str, bytes] = {}

    def upload_url(self, key, content_type, size, expires):
        return f"https://fake.r2/{key}?sig", {"Content-Type": content_type}

    def view_url(self, key, expires):
        return f"https://fake.r2/{key}?view"

    def head(self, key):
        return storage.ObjectInfo(size=len(self.objects[key])) if key in self.objects else None

    def read_range(self, key, start, n):
        return self.objects[key][start:start + n]

    def delete(self, key):
        self.objects.pop(key, None)


@pytest.fixture
def r2(monkeypatch):
    s = get_settings()
    for k in ("campaign_r2_account_id", "campaign_r2_access_key_id", "campaign_r2_secret_access_key", "campaign_r2_bucket"):
        monkeypatch.setattr(s, k, "test")
    FakeR2.objects = {}
    monkeypatch.setattr(storage, "_factory", FakeR2)
    return FakeR2


def _upload(c: TestClient, data: bytes, content_type="video/mp4", declared=None) -> tuple[int, dict]:
    r = c.post("/api/learn/campaign/lw/video/upload-url",
               json={"filename": "../../me.mp4", "contentType": content_type, "size": declared or len(data)})
    assert r.status_code == 200, r.text
    key = r.json()["uploadUrl"].split("fake.r2/")[1].split("?")[0]
    FakeR2.objects[key] = data
    done = c.post(f"/api/learn/campaign/lw/video/{r.json()['submissionId']}/complete")
    return done.status_code, done.json()


def test_video_upload_validation_and_replacement(r2, owner):
    c = _entered_and_paid()
    assert c.post("/api/learn/campaign/lw/video/upload-url", json={"filename": "a.exe", "contentType": "application/x-msdownload",
                                                                   "size": 100}).status_code == 422
    assert c.post("/api/learn/campaign/lw/video/upload-url", json={"filename": "a.mp4", "contentType": "video/mp4",
                                                                   "size": 10**10}).status_code == 422
    code, body = _upload(c, mp4(45))
    assert code == 422 and "45 seconds" in body["detail"]
    code, _ = _upload(c, mp4(95))
    assert code == 422
    code, _ = _upload(c, mp4(70), declared=len(mp4(70)) + 1)  # size mismatch
    assert code == 422
    code, body = _upload(c, b"MZ" + b"\x00" * 200)
    assert code == 422 and "valid" in body["detail"]
    assert all(k for k in FakeR2.objects) and len(FakeR2.objects) == 0  # rejected files are deleted
    code, body = _upload(c, mp4(60))
    assert code == 200 and body["entry"]["video"]["state"] == "completed"
    first = body["entry"]["video"]["submissionId"]
    code, body = _upload(c, mp4(90))
    assert code == 200 and body["entry"]["video"]["submissionId"] != first and len(FakeR2.objects) == 1  # replaced
    with SessionLocal() as db:
        from app.campaign.models import Submission

        assert db.get(Submission, first).status.value == "REPLACED"
        assert db.get(Submission, body["entry"]["video"]["submissionId"]).original_filename == "me.mp4"
    # Staff get a short-lived signed link, and the view is audited.
    sid = body["entry"]["video"]["submissionId"]
    assert owner.get(f"/api/hub/campaign/submissions/{sid}/view-url").json()["url"].startswith("https://fake.r2/")
    with SessionLocal() as db:
        assert db.query(AuditLog).filter_by(action="campaign.video.view").count() == 1


def test_video_refused_without_storage_or_entry():
    c = _entered_and_paid()
    r = c.post("/api/learn/campaign/lw/video/upload-url", json={"filename": "a.mp4", "contentType": "video/mp4", "size": 1000})
    assert r.status_code == 503
    other, _ = student("nobody@example.com")
    assert other.post("/api/learn/campaign/lw/video/upload-url",
                      json={"filename": "a.mp4", "contentType": "video/mp4", "size": 1000}).status_code == 404


def test_full_qualification(r2):
    c = _entered_and_paid()
    a = c.post(f"/api/learn/campaign/lw/exams/{LEVEL}/attempts").json()
    c.post(f"/api/learn/campaign/lw/attempts/{a['id']}/submit", json={"answers": _answer(c, a, 5)})
    code, body = _upload(c, mp4(75))
    assert code == 200 and body["entry"]["qualified"] is True and body["entry"]["entryStatus"] == "QUALIFIED"


def test_local_preview_shows_draft_pages_only_and_never_in_production(owner, monkeypatch):
    owner.post("/api/hub/campaign", json={"slug": "learn-and-win-2027", "name": "LW"})
    s = get_settings()
    c, _ = student()
    monkeypatch.setattr(s, "campaign_local_preview", True)
    monkeypatch.setattr(s, "cookie_secure", False)
    assert TestClient(app).get("/api/learn/campaign/learn-and-win-2027").json()["status"] == "DRAFT"
    assert c.get("/api/learn/campaign/learn-and-win-2027/me").json()["canEnter"] is False
    assert c.post("/api/learn/campaign/learn-and-win-2027/entry", json=ENTRY).status_code == 404  # still refused
    monkeypatch.setattr(s, "cookie_secure", True)  # production: the preview switch is ignored
    assert TestClient(app).get("/api/learn/campaign/learn-and-win-2027").status_code == 404
