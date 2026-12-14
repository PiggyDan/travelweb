"""Judging, results, winners and prize fulfilment. Pure rules; the router adds permissions and the audit log.

Scoring: each judge scores 0-100 on four criteria; the server computes the weighted score
(0.40 language accuracy + 0.25 pronunciation + 0.20 creativity + 0.15 cultural curiosity).
Final score = mean of the panel's weighted scores (normally three judges; a reserve replaces a recused judge).
Tie-break order: higher mean language accuracy, then higher mean pronunciation, then a fresh score by the
reserve judge; anything still tied is reported as unresolved and blocks winner selection.
"""

from dataclasses import dataclass, field
from datetime import datetime, timedelta
from decimal import ROUND_HALF_UP, Decimal

from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.campaign.models import (
    Assignment,
    AssignmentStatus,
    Campaign,
    Entry,
    EntryStatus,
    Judge,
    JudgeRole,
    Prize,
    Score,
    Submission,
    SubmissionStatus,
    Winner,
    WinnerStatus,
)

WEIGHTS = {"language_accuracy": Decimal("0.40"), "pronunciation": Decimal("0.25"), "creativity": Decimal("0.20"),
           "cultural_curiosity": Decimal("0.15")}
PANEL_SIZE = 3
PRIZE_POSITIONS = (1, 2, 3)
RESERVES = 3
CENT = Decimal("0.01")


def http(code: int, message: str) -> HTTPException:
    return HTTPException(code, message)


def weighted(values: dict[str, int]) -> Decimal:
    return sum((Decimal(values[k]) * w for k, w in WEIGHTS.items()), Decimal(0)).quantize(CENT, rounding=ROUND_HALF_UP)


def live_judges(db: Session, campaign: Campaign, role: JudgeRole | None = None) -> list[Judge]:
    q = select(Judge).where(Judge.campaign_id == campaign.id, Judge.removed_at.is_(None))
    if role is not None:
        q = q.where(Judge.role == role)
    return list(db.scalars(q.order_by(Judge.id)))


def judgeable(db: Session, campaign: Campaign) -> list[tuple[Entry, Submission]]:
    """Qualified, unflagged entries with a server-verified video."""
    rows = db.execute(
        select(Entry, Submission).join(Submission, Submission.entry_id == Entry.id)
        .where(Entry.campaign_id == campaign.id, Entry.status == EntryStatus.QUALIFIED, Entry.flagged.is_(False),
               Submission.status == SubmissionStatus.VALID)
        .order_by(Entry.id)
    )
    return [(e, s) for e, s in rows]


def assign_all(db: Session, campaign: Campaign) -> int:
    """Gives every judgeable video to every panel judge (idempotent). Returns how many assignments were added."""
    panel = live_judges(db, campaign, JudgeRole.PANEL)
    if len(panel) < PANEL_SIZE:
        raise http(status.HTTP_409_CONFLICT, f"At least {PANEL_SIZE} panel judges must be appointed.")
    existing = {(a.judge_id, a.submission_id) for a in db.scalars(select(Assignment).where(Assignment.campaign_id == campaign.id))}
    added = 0
    for entry, sub in judgeable(db, campaign):
        for judge in panel:
            if (judge.id, sub.id) not in existing:
                db.add(Assignment(campaign_id=campaign.id, judge_id=judge.id, entry_id=entry.id, submission_id=sub.id))
                added += 1
    db.flush()
    return added


def _free_reserve(db: Session, campaign: Campaign, submission_id: int) -> Judge | None:
    taken = set(db.scalars(select(Assignment.judge_id).where(Assignment.submission_id == submission_id)))
    return next((j for j in live_judges(db, campaign, JudgeRole.RESERVE) if j.id not in taken), None)


def recuse(db: Session, campaign: Campaign, assignment: Assignment, reason: str) -> Assignment | None:
    """Marks the judge as recused and hands the video to a free reserve judge. Returns the new assignment, if any."""
    if assignment.status is not AssignmentStatus.ASSIGNED:
        raise http(status.HTTP_409_CONFLICT, "Only an unscored assignment can be recused.")
    assignment.status, assignment.recusal_reason = AssignmentStatus.RECUSED, reason
    reserve = _free_reserve(db, campaign, assignment.submission_id)
    if reserve is None:
        db.flush()
        return None
    new = Assignment(campaign_id=campaign.id, judge_id=reserve.id, entry_id=assignment.entry_id,
                     submission_id=assignment.submission_id, tie_break=assignment.tie_break)
    db.add(new)
    db.flush()
    return new


def record_score(db: Session, assignment: Assignment, values: dict[str, int], comment: str | None, at: datetime) -> Score:
    if assignment.status is not AssignmentStatus.ASSIGNED:
        raise http(status.HTTP_409_CONFLICT, "This assignment is already scored or recused.")
    for k in WEIGHTS:
        if not 0 <= int(values[k]) <= 100:
            raise http(422, "Each score must be between 0 and 100.")
    score = Score(assignment_id=assignment.id, comment=comment, submitted_at=at, weighted=weighted(values),
                  **{k: int(values[k]) for k in WEIGHTS})
    db.add(score)
    assignment.status = AssignmentStatus.SCORED
    db.flush()
    return score


@dataclass
class Result:
    entry_id: int
    scores: int
    pending: int
    final: Decimal | None
    language_accuracy: Decimal | None
    pronunciation: Decimal | None
    tie_break: Decimal | None
    rank: int | None = None
    tied_with: list[int] = field(default_factory=list)


def _mean(values: list[Decimal]) -> Decimal | None:
    return (sum(values, Decimal(0)) / len(values)).quantize(CENT, rounding=ROUND_HALF_UP) if values else None


def results(db: Session, campaign: Campaign) -> tuple[list[Result], bool]:
    """Ranked results and whether judging is complete (every judgeable video has a full panel of scores)."""
    rows = db.execute(
        select(Assignment, Score).outerjoin(Score, Score.assignment_id == Assignment.id)
        .where(Assignment.campaign_id == campaign.id)
    ).all()
    by_entry: dict[int, dict[str, list]] = {}
    for a, s in rows:
        d = by_entry.setdefault(a.entry_id, {"panel": [], "tie": [], "pending": 0})
        if a.status is AssignmentStatus.ASSIGNED:
            d["pending"] += 1
        elif s is not None:
            d["tie" if a.tie_break else "panel"].append(s)
    out: list[Result] = []
    complete = bool(by_entry)
    for entry, _ in judgeable(db, campaign):
        d = by_entry.get(entry.id, {"panel": [], "tie": [], "pending": 0})
        panel = d["panel"]
        if len(panel) < PANEL_SIZE or d["pending"]:
            complete = False
        out.append(Result(
            entry_id=entry.id, scores=len(panel), pending=d["pending"],
            final=_mean([s.weighted for s in panel]) if len(panel) >= PANEL_SIZE else None,
            language_accuracy=_mean([Decimal(s.language_accuracy) for s in panel]),
            pronunciation=_mean([Decimal(s.pronunciation) for s in panel]),
            tie_break=_mean([s.weighted for s in d["tie"]]),
        ))
    scored = [r for r in out if r.final is not None]

    def key(r: Result) -> tuple:
        return (r.final, r.language_accuracy, r.pronunciation, r.tie_break if r.tie_break is not None else Decimal(-1))

    scored.sort(key=key, reverse=True)
    for i, r in enumerate(scored, start=1):
        r.rank = i
    for r in scored:
        r.tied_with = [o.entry_id for o in scored if o is not r and key(o) == key(r)]
    return scored + [r for r in out if r.final is None], complete


def unresolved_ties(ranked: list[Result], top: int) -> list[list[int]]:
    """Ties that touch the first `top` places (prizes plus reserves)."""
    groups = []
    for r in ranked:
        if r.rank and r.rank <= top and r.tied_with:
            g = sorted([r.entry_id, *r.tied_with])
            if g not in groups:
                groups.append(g)
    return groups


def select_winners(db: Session, campaign: Campaign) -> list[Winner]:
    if db.scalar(select(Winner.id).where(Winner.campaign_id == campaign.id).limit(1)):
        raise http(status.HTTP_409_CONFLICT, "Winners have already been selected.")
    ranked, complete = results(db, campaign)
    if not complete:
        raise http(status.HTTP_409_CONFLICT, "Judging is not complete.")
    top = len(PRIZE_POSITIONS) + RESERVES
    ties = unresolved_ties(ranked, top)
    if ties:
        raise http(status.HTTP_409_CONFLICT, f"Unresolved ties: {ties}. Ask the reserve judge for a tie-break score.")
    winners = []
    for r in [r for r in ranked if r.rank][:top]:
        prize = r.rank if r.rank in PRIZE_POSITIONS else None
        w = Winner(campaign_id=campaign.id, entry_id=r.entry_id, rank=r.rank, prize_position=prize, final_score=r.final,
                   status=WinnerStatus.PROVISIONAL if prize else WinnerStatus.RESERVE)
        db.add(w)
        winners.append(w)
    db.flush()
    return winners


# Allowed winner moves: action -> (from statuses, to status)
WINNER_ACTIONS: dict[str, tuple[tuple[WinnerStatus, ...], WinnerStatus]] = {
    "contact": ((WinnerStatus.PROVISIONAL,), WinnerStatus.CONTACTED),
    "accept": ((WinnerStatus.CONTACTED,), WinnerStatus.ACCEPTED),
    "verify": ((WinnerStatus.ACCEPTED,), WinnerStatus.VERIFIED),
    "decline": ((WinnerStatus.PROVISIONAL, WinnerStatus.CONTACTED, WinnerStatus.ACCEPTED), WinnerStatus.DECLINED),
    "forfeit": ((WinnerStatus.PROVISIONAL, WinnerStatus.CONTACTED, WinnerStatus.ACCEPTED, WinnerStatus.VERIFIED), WinnerStatus.FORFEITED),
}


def winner_action(db: Session, campaign: Campaign, winner: Winner, action: str, *, staff_name: str, notes: str,
                  at: datetime, response_days: int = 14) -> Winner | None:
    """Applies one step. When a prize holder declines or forfeits, the best-ranked reserve takes the prize
    (and is returned)."""
    if action not in WINNER_ACTIONS:
        raise http(422, "Unknown action.")
    allowed, target = WINNER_ACTIONS[action]
    if winner.status not in allowed:
        raise http(status.HTTP_409_CONFLICT, f"A {winner.status.value} winner can't be moved with '{action}'.")
    winner.status = target
    if action == "contact":
        winner.contacted_at, winner.response_due_at = at, at + timedelta(days=response_days)
    if action == "verify":
        winner.verified_at, winner.verified_by_name, winner.verification_notes = at, staff_name, notes
    if action in ("decline", "forfeit"):
        position, winner.prize_position = winner.prize_position, None
        winner.verification_notes = notes
        if position:
            reserve = db.scalar(select(Winner).where(Winner.campaign_id == campaign.id, Winner.status == WinnerStatus.RESERVE)
                                .order_by(Winner.rank).limit(1))
            if reserve is not None:
                reserve.prize_position, reserve.status = position, WinnerStatus.PROVISIONAL
                db.flush()
                return reserve
    db.flush()
    return None


def prizes_ready(db: Session, campaign: Campaign) -> list[str]:
    """Data checks for the three prizes (the human gates cover their legal terms)."""
    prizes = {p.position: p for p in db.scalars(select(Prize).where(Prize.campaign_id == campaign.id))}
    out = []
    for pos in PRIZE_POSITIONS:
        p = prizes.get(pos)
        if p is None:
            out.append(f"Prize {pos} is not defined.")
            continue
        if not (p.title_en and p.title_mn and p.description_en and p.description_mn):
            out.append(f"Prize {pos} needs a title and description in English and Mongolian.")
        if p.funding_confirmed_at is None:
            out.append(f"Prize {pos}: funding is not confirmed by the owner.")
    return out
