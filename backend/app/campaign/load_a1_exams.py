"""Loads the A1 final exams (a1_exam_bank.py) into a campaign and sends each for review. Never approves them:
approval names a qualified reviewer and is the owner's, in the Hub (Learn & Win → Exams).

    python -m app.campaign.load_a1_exams --owner-id <admin_users.id>            # dry run
    python -m app.campaign.load_a1_exams --owner-id <admin_users.id> --apply
"""

import argparse

from sqlalchemy import select

from app.audit import audit
from app.campaign.a1_exam_bank import EXAMS, options
from app.campaign.models import Campaign, Exam, ExamQuestion, ExamStatus
from app.campaign.rules import MIN_PASS_PERCENT
from app.db import SessionLocal
from app.models import AdminUser
from app.rbac import load_staff


def load(db, campaign: Campaign, user: AdminUser) -> list[str]:
    done = []
    for slug, (title, questions) in EXAMS.items():
        if db.scalar(select(Exam.id).where(Exam.campaign_id == campaign.id, Exam.course_slug == slug)):
            done.append(f"{slug}: already has an exam, left alone")
            continue
        exam = Exam(campaign_id=campaign.id, course_slug=slug, title=title, question_count=30, time_limit_minutes=45,
                    pass_percent=max(campaign.exam_pass_percent, MIN_PASS_PERCENT), max_attempts=2)
        db.add(exam)
        db.flush()
        for i, q in enumerate(questions):
            opts, right = options(i, q)
            db.add(ExamQuestion(exam_id=exam.id, prompt=q[0], options=opts, correct_index=right))
        exam.status = ExamStatus.IN_REVIEW
        audit(db, user, "campaign.exam.create", f"Exam for {slug} created with {len(questions)} questions and sent for review",
              entity_type="campaign_exam", entity_id=exam.id, meta={"source": "a1_exam_bank", "questions": len(questions)})
        done.append(f"{slug}: {len(questions)} questions, sent for review")
    return done


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--slug", default="learn-and-win-2027")
    ap.add_argument("--owner-id", type=int, required=True)
    ap.add_argument("--apply", action="store_true")
    args = ap.parse_args()
    with SessionLocal() as db:
        user = db.get(AdminUser, args.owner_id)
        if user is None or not load_staff(db, user).is_owner:
            print("Refusing: --owner-id must be an Owner account.")
            return 2
        campaign = db.scalar(select(Campaign).where(Campaign.slug == args.slug))
        if campaign is None:
            print("No such campaign.")
            return 2
        for line in load(db, campaign, user):
            print(line)
        if args.apply:
            db.commit()
            print("Saved.")
        else:
            db.rollback()
            print("Dry run: nothing saved (add --apply).")
    return 0


if __name__ == "__main__":
    import app.main  # noqa: F401  (registers every table)

    raise SystemExit(main())
