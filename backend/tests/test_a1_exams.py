"""The A1 exam bank: well-formed questions, and the loader sends every exam for review without approving it."""

from collections import Counter

from sqlalchemy import select

from app.campaign.a1_exam_bank import EXAMS, options
from app.campaign.load_a1_exams import load
from app.campaign.models import Campaign, CampaignStatus, Exam, ExamQuestion, ExamStatus
from app.campaign.service import exam_ready_problems, level_courses
from app.db import SessionLocal
from app.learn_catalog import COURSES
from app.models import AdminUser


def test_bank_is_well_formed():
    assert len(EXAMS) == 5
    for slug, (_, questions) in EXAMS.items():
        assert slug in COURSES and level_courses(slug) == [slug]
        assert len(questions) >= 40, slug
        assert len({q[0] for q in questions}) == len(questions), f"{slug}: repeated prompt"
        positions = Counter()
        for i, q in enumerate(questions):
            opts, right = options(i, q)
            assert len(opts) == 4 and opts[right] == q[1]
            assert len({o.casefold() for o in opts}) == 4, f"{slug}: {q[0]} has repeated options"
            assert all(o.strip() and len(o) <= 300 for o in opts) and len(q[0]) <= 2000
            positions[right] += 1
        assert len(positions) == 4  # the right answer isn't always in the same place
    # Each whole-language pack's A1 is in the bank.
    for pack in ("mongolian", "english", "chinese", "korean", "russian"):
        assert level_courses(f"{pack}-all-levels")[0] in EXAMS


def test_loader_sends_for_review_and_never_approves():
    with SessionLocal() as db:
        owner = AdminUser(email="o@example.com", name="Owner", password_hash="x")
        db.add(owner)
        c = Campaign(slug="lw", name="LW", status=CampaignStatus.ENROLLMENT_OPEN)
        db.add(c)
        db.flush()
        assert all("sent for review" in line for line in load(db, c, owner))
        db.commit()
        exams = list(db.scalars(select(Exam).where(Exam.campaign_id == c.id)))
        assert len(exams) == 5 and all(e.status is ExamStatus.IN_REVIEW and e.reviewer_name is None for e in exams)
        assert all(exam_ready_problems(db, e) == [] and e.question_count == 30 and e.pass_percent >= 80 for e in exams)
        n = db.query(ExamQuestion).count()
        assert n == sum(len(q) for _, q in EXAMS.values())
        assert all("already" in line for line in load(db, c, owner))  # idempotent
