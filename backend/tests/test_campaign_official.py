"""Learn & Win: official details (rules, prizes), judging, results, winners and prize fulfilment.

Campaign statuses and qualified entries are set up through the database (test setup only; the API refuses
those status changes without their blockers cleared, which is tested here too).
"""

from datetime import UTC, date, datetime, timedelta
from decimal import Decimal

import pytest
from fastapi.testclient import TestClient

from app.campaign import storage
from app.campaign.models import (
    Campaign,
    CampaignStatus,
    Consent,
    Entry,
    EntryStatus,
    Prize,
    RulesVersion,
    Submission,
    SubmissionStatus,
)
from app.config import get_settings
from app.db import SessionLocal
from app.learn_models import Student
from app.main import app
from tests.test_campaign import FakeR2
from tests.test_hub import client_for, make_staff

NOW = datetime.now(UTC)
BASE = "/api/hub/campaign"


@pytest.fixture
def owner() -> TestClient:
    make_staff("dolgion@steppeum.com", "owner", username="dolgion")
    return client_for("dolgion@steppeum.com")


@pytest.fixture
def r2(monkeypatch):
    s = get_settings()
    for k in ("campaign_r2_account_id", "campaign_r2_access_key_id", "campaign_r2_secret_access_key", "campaign_r2_bucket"):
        monkeypatch.setattr(s, k, "test")
    FakeR2.objects = {}
    monkeypatch.setattr(storage, "_factory", FakeR2)


def campaign(status: CampaignStatus, **over) -> int:
    with SessionLocal() as db:
        c = Campaign(slug="lw", name="LW", status=status, rules_version="v1", rules_effective_at=NOW - timedelta(days=30),
                     video_deadline=NOW - timedelta(days=1), **over)
        db.add(c)
        db.flush()
        db.add(RulesVersion(campaign_id=c.id, version="v1", body_en="Rules EN", body_mn="Дүрэм MN", created_by_name="test"))
        for pos in (1, 2, 3):
            db.add(Prize(campaign_id=c.id, position=pos, title_en=f"Prize {pos}", title_mn=f"Шагнал {pos}", description_en="d",
                         description_mn="д", estimated_value=Decimal("1234"), internal_notes="secret supplier note",
                         funding_confirmed_at=NOW, funding_confirmed_by="Owner"))
        db.commit()
        return c.id


def qualified_entries(cid: int, n: int, publicity: set[int] = frozenset()) -> list[int]:
    ids = []
    with SessionLocal() as db:
        for i in range(n):
            s = Student(email=f"p{i}@example.com", name=f"Person{i} Surname", password_hash="x")
            db.add(s)
            db.flush()
            e = Entry(campaign_id=cid, student_id=s.id, country_code="DE", date_of_birth=date(1990, 1, 1), status=EntryStatus.QUALIFIED)
            db.add(e)
            db.flush()
            db.add(Submission(entry_id=e.id, storage_key=f"k{i}", original_filename="v.mp4", mime_type="video/mp4",
                              declared_size=10, status=SubmissionStatus.VALID, duration_seconds=Decimal("70")))
            if i in publicity:
                db.add(Consent(entry_id=e.id, consent_type="publicity", policy_version="v1"))
            ids.append(e.id)
        db.commit()
    return ids


def judges(owner: TestClient, cid: int) -> list[TestClient]:
    clients = []
    for i, role in enumerate(["PANEL", "PANEL", "PANEL", "RESERVE"]):
        uid = make_staff(f"judge{i}@example.com", "judge")
        r = owner.post(f"{BASE}/{cid}/judges", json={"userId": uid, "role": role, "coiDeclaredAt": (NOW - timedelta(days=1)).isoformat(),
                                                     "coiNotes": "Signed declaration on file; nothing declared."})
        assert r.status_code == 201, r.text
        clients.append(client_for(f"judge{i}@example.com"))
    return clients


def set_status(cid: int, status: CampaignStatus) -> None:
    with SessionLocal() as db:
        db.get(Campaign, cid).status = status
        db.commit()


def score_all(judge: TestClient, values: dict[int, tuple[int, int, int, int]], by_entry: dict[int, int]) -> None:
    for task in judge.get(f"{BASE}/judge/tasks").json():
        if task["status"] != "ASSIGNED":
            continue
        la, p, c, cc = values[by_entry[task["id"]]]
        r = judge.post(f"{BASE}/judge/tasks/{task['id']}/score",
                       json={"languageAccuracy": la, "pronunciation": p, "creativity": c, "culturalCuriosity": cc})
        assert r.status_code == 200, r.text


def task_entries() -> dict[int, int]:
    from app.campaign.models import Assignment

    with SessionLocal() as db:
        return {a.id: a.entry_id for a in db.query(Assignment).all()}


# --- official details --------------------------------------------------------------------------------


def test_official_details_are_public_only_after_launch_and_hide_internal_fields(owner):
    cid = campaign(CampaignStatus.ANNOUNCEMENT_ONLY)
    public = TestClient(app)
    assert public.get("/api/learn/campaign/lw").status_code == 200
    assert public.get("/api/learn/campaign/lw/official").status_code == 404
    assert public.get("/api/learn/campaign/lw/rules").status_code == 404
    set_status(cid, CampaignStatus.ENROLLMENT_OPEN)
    body = public.get("/api/learn/campaign/lw/official").json()
    assert [p["position"] for p in body["prizes"]] == [1, 2, 3] and body["winners"] == []
    text = str(body).lower()
    assert "1234" not in text and "secret" not in text and "funding" not in text
    assert public.get("/api/learn/campaign/lw/rules").json()["bodyMn"] == "Дүрэм MN"
    # Prizes are frozen after launch.
    r = owner.put(f"{BASE}/{cid}/prizes/1", json={"titleEn": "x", "titleMn": "x", "descriptionEn": "x", "descriptionMn": "x"})
    assert r.status_code == 409


def test_prize_and_rules_writes_are_owner_only_and_edits_reset_funding(owner):
    cid = campaign(CampaignStatus.DRAFT)
    make_staff("admin@steppeum.com", "administrator")
    admin = client_for("admin@steppeum.com")
    prize = {"titleEn": "Trip", "titleMn": "Аялал", "descriptionEn": "A trip", "descriptionMn": "Аялал"}
    assert admin.put(f"{BASE}/{cid}/prizes/1", json=prize).status_code == 403
    assert admin.post(f"{BASE}/{cid}/rules", json={"version": "v9", "bodyEn": "x" * 30, "bodyMn": "x" * 30}).status_code == 403
    assert owner.put(f"{BASE}/{cid}/prizes/4", json=prize).status_code == 422
    rows = owner.put(f"{BASE}/{cid}/prizes/1", json=prize).json()
    assert rows[0]["fundingConfirmedAt"] is None  # an edit needs funding confirmed again
    # Rules versions are never edited in place.
    assert owner.post(f"{BASE}/{cid}/rules", json={"version": "v1", "bodyEn": "y" * 30, "bodyMn": "y" * 30}).status_code == 409


def test_judges_must_have_the_judge_role_and_a_declaration(owner):
    cid = campaign(CampaignStatus.DRAFT)
    sales = make_staff("sales@steppeum.com", "sales")
    r = owner.post(f"{BASE}/{cid}/judges", json={"userId": sales, "coiDeclaredAt": NOW.isoformat(), "coiNotes": "signed"})
    assert r.status_code == 422
    uid = make_staff("judge@example.com", "judge")
    r = owner.post(f"{BASE}/{cid}/judges", json={"userId": uid, "coiDeclaredAt": (NOW + timedelta(days=2)).isoformat(), "coiNotes": "signed"})
    assert r.status_code == 422
    judge = client_for("judge@example.com")
    assert judge.get(f"{BASE}/{cid}").status_code == 403  # judges can't open the campaign admin
    assert judge.get(f"{BASE}/{cid}/entries").status_code == 403


def test_judging_needs_a_panel_and_a_reserve(owner):
    cid = campaign(CampaignStatus.LEARNING_IN_PROGRESS)
    text = " ".join(owner.get(f"{BASE}/{cid}").json()["blockers"]["JUDGING"])
    assert "Fewer than 3 panel judges" in text and "No reserve judge" in text
    judges(owner, cid)
    assert owner.post(f"{BASE}/{cid}/status", json={"to": "JUDGING", "reason": "videos closed"}).status_code == 200


# --- full judging -> winners -> fulfilment ---------------------------------------------------------------


def test_blind_judging_ranking_winners_and_fulfilment(owner, r2):
    cid = campaign(CampaignStatus.JUDGING, winner_announcement_at=NOW - timedelta(minutes=1))
    entries = qualified_entries(cid, 5, publicity={0})
    panel = judges(owner, cid)
    assert owner.post(f"{BASE}/{cid}/judging/assign").json() == {"added": 15}
    assert owner.post(f"{BASE}/{cid}/judging/assign").json() == {"added": 0}  # idempotent

    # Judges see only their own tasks, with no identity.
    tasks = panel[0].get(f"{BASE}/judge/tasks").json()
    assert len(tasks) == 5 and "Person" not in str(tasks) and "example.com" not in str(tasks)
    assert panel[3].get(f"{BASE}/judge/tasks").json() == []  # the reserve has nothing yet
    other_task = panel[1].get(f"{BASE}/judge/tasks").json()[0]["id"]
    assert panel[0].get(f"{BASE}/judge/tasks/{other_task}/video").status_code == 404
    assert panel[0].get(f"{BASE}/judge/tasks/{tasks[0]['id']}/video").json()["url"].startswith("https://fake.r2/")
    assert owner.get(f"{BASE}/judge/tasks").json() == []  # only appointed judges have tasks

    # Judge 2 recuses from one video; the reserve takes it.
    recused = panel[2].get(f"{BASE}/judge/tasks").json()[0]["id"]
    assert panel[2].post(f"{BASE}/judge/tasks/{recused}/recuse", json={"reason": "I know this person"}).json() == {"reassigned": True}
    assert len(panel[3].get(f"{BASE}/judge/tasks").json()) == 1

    # Scores: entry 0 best; entries 3 and 4 tie on everything.
    values = {entries[0]: (95, 90, 90, 90), entries[1]: (90, 85, 80, 80), entries[2]: (85, 80, 80, 80),
              entries[3]: (70, 70, 70, 70), entries[4]: (70, 70, 70, 70)}
    by_entry = task_entries()
    for j in panel:
        score_all(j, values, by_entry)
    first = panel[0].get(f"{BASE}/judge/tasks").json()[0]
    assert float(first["score"]["weighted"]) == 92.0  # 0.40*95 + 0.25*90 + 0.20*90 + 0.15*90
    again = panel[0].post(f"{BASE}/judge/tasks/{first['id']}/score",
                          json={"languageAccuracy": 1, "pronunciation": 1, "creativity": 1, "culturalCuriosity": 1})
    assert again.status_code == 409  # scores are final

    res = owner.get(f"{BASE}/{cid}/results").json()
    assert res["complete"] is True
    assert [r["entryId"] for r in res["results"][:3]] == entries[:3]
    assert res["unresolvedTies"] == [sorted(entries[3:5])]
    blockers = owner.get(f"{BASE}/{cid}").json()["blockers"]["WINNER_VERIFICATION"]
    assert any("Unresolved ties" in b for b in blockers)

    # Tie-break by the reserve judge.
    assert owner.post(f"{BASE}/{cid}/judging/tie-break", json={"entryIds": entries[3:5]}).json() == {"added": 2}
    # The only reserve is now busy with both tied videos: a second request has nobody free.
    assert owner.post(f"{BASE}/{cid}/judging/tie-break", json={"entryIds": entries[3:5]}).status_code == 409
    reserve2 = panel[3]
    by_entry = task_entries()
    score_all(reserve2, {entries[3]: (80, 80, 80, 80), entries[4]: (60, 60, 60, 60)}, by_entry)
    res = owner.get(f"{BASE}/{cid}/results").json()
    assert res["unresolvedTies"] == [] and res["results"][3]["entryId"] == entries[3]

    assert owner.post(f"{BASE}/{cid}/status", json={"to": "WINNER_VERIFICATION", "reason": "judging closed"}).status_code == 200
    winners = owner.post(f"{BASE}/{cid}/winners/select").json()
    assert [(w["rank"], w["prizePosition"], w["status"]) for w in winners] == [
        (1, 1, "PROVISIONAL"), (2, 2, "PROVISIONAL"), (3, 3, "PROVISIONAL"), (4, None, "RESERVE"), (5, None, "RESERVE")]
    assert owner.post(f"{BASE}/{cid}/winners/select").status_code == 409

    act = lambda w, a: owner.post(f"{BASE}/winners/{w}/action", json={"action": a, "notes": f"{a} recorded"})  # noqa: E731
    ids = [w["id"] for w in winners]
    assert act(ids[0], "verify").status_code == 409  # must be contacted and accept first
    # Winner 2 declines: the best-ranked reserve takes prize 2.
    act(ids[1], "contact")
    rows = act(ids[1], "decline").json()
    assert next(w for w in rows if w["id"] == ids[3])["prizePosition"] == 2
    for w in (ids[0], ids[2], ids[3]):
        for a in ("contact", "accept", "verify"):
            assert act(w, a).status_code == 200
    r = owner.post(f"{BASE}/winners/{ids[4]}/fulfilment", json={"status": "BOOKED", "notes": "x x x"})
    assert r.status_code == 409  # only verified winners
    assert owner.post(f"{BASE}/winners/{ids[0]}/fulfilment", json={"status": "BOOKED", "notes": "Flights booked"}).status_code == 200

    # Public winners: first name only with publicity consent.
    assert owner.post(f"{BASE}/{cid}/status", json={"to": "COMPLETED", "reason": "winners verified"}).status_code == 200
    pub = TestClient(app).get("/api/learn/campaign/lw/official").json()["winners"]
    assert pub[0] == {"position": 1, "firstName": "Person0", "countryCode": "DE"}
    assert all(w["firstName"] is None for w in pub[1:]) and len(pub) == 3
