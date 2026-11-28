"""Tasks, internal team chat and the customer-support inbox.

Visibility (server-side):
- Tasks: tasks.manage sees every task; managers (rank ≥ manager) see their own plus their department's;
  everyone else sees tasks assigned to or created by them. Assignees may change status and comment;
  creators and task managers may edit everything.
- Team chat: open channels are visible to everyone with chats.view whose role ranks high enough;
  private groups and direct messages only to their members. There is no public access at all.
- Support: support.view sees the inbox; assigning to someone else needs support.manage.

Updates use polling (the existing pattern on this serverless deployment): no realtime service to pay for.
"""

import re
from datetime import datetime
from typing import Literal

from fastapi import APIRouter, Depends, HTTPException, Query, Request, status
from sqlalchemy import func, or_, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.audit import audit, notify
from app.chat import add_message, last_messages, unread_counts
from app.db import get_db
from app.hub_common import Body, OptBody, Person, Short, aware, ensure_user, now, people_by_id, role_rank
from app.hub_models import (
    ChannelKind,
    Priority,
    StaffProfile,
    SupportNote,
    SupportStatus,
    SupportTicket,
    Task,
    TaskComment,
    TaskStatus,
    TeamChannel,
    TeamChannelMember,
    TeamMessage,
)
from app.models import AdminUser, Conversation, Message, Sender, TripPlanStatus
from app.rbac import Staff, require
from app.schemas import ApiModel, MessageOut, Ok, UtcDatetime

router = APIRouter(prefix="/api/admin", tags=["hub: work"])

MANAGER_RANK = role_rank("manager")


# --- Tasks ---------------------------------------------------------------------------------------


class TaskOut(ApiModel):
    id: int
    title: str
    description: str | None
    status: TaskStatus
    priority: Priority
    due_at: UtcDatetime | None
    assignee_id: int | None
    creator_id: int | None
    assignee: Person | None = None
    creator: Person | None = None
    related_type: str | None
    related_id: int | None
    position: float
    completed_at: UtcDatetime | None
    created_at: UtcDatetime
    updated_at: UtcDatetime
    comments: int = 0
    overdue: bool = False
    can_edit: bool = False


class TaskIn(ApiModel):
    title: Short
    description: OptBody = None
    status: TaskStatus = TaskStatus.todo
    priority: Priority = Priority.normal
    due_at: datetime | None = None
    assignee_id: int | None = None
    related_type: Literal["lead", "customer", "booking", "trip_plan", "conversation"] | None = None
    related_id: int | None = None


class TaskUpdate(ApiModel):
    title: Short | None = None
    description: OptBody = None
    status: TaskStatus | None = None
    priority: Priority | None = None
    due_at: datetime | None = None
    assignee_id: int | None = None
    position: float | None = None


class CommentOut(ApiModel):
    id: int
    body: str
    author: Person | None = None
    created_at: UtcDatetime


class TaskDetail(TaskOut):
    comment_list: list[CommentOut] = []


def _department_members(db: Session, department: str | None) -> list[int]:
    if not department:
        return []
    return list(db.scalars(select(StaffProfile.user_id).where(StaffProfile.department == department)))


def visible_tasks_query(db: Session, staff: Staff):
    query = select(Task).where(Task.deleted_at.is_(None))
    if staff.can("tasks.manage"):
        return query
    mine = or_(Task.assignee_id == staff.id, Task.creator_id == staff.id)
    if staff.role.rank >= MANAGER_RANK:
        team = _department_members(db, staff.department)
        if team:
            return query.where(or_(mine, Task.assignee_id.in_(team)))
    return query.where(mine)


def _can_full_edit(db: Session, staff: Staff, task: Task) -> bool:
    if staff.can("tasks.manage") or task.creator_id == staff.id:
        return True
    return staff.role.rank >= MANAGER_RANK and task.assignee_id in _department_members(db, staff.department)


def _can_assign(db: Session, staff: Staff, assignee_id: int | None) -> bool:
    if assignee_id in (None, staff.id) or staff.can("tasks.manage"):
        return True
    if staff.role.rank < MANAGER_RANK:
        return False
    team = _department_members(db, staff.department)
    return not staff.department or assignee_id in team


def _task_out(db: Session, staff: Staff, tasks: list[Task], model: type[TaskOut] = TaskOut) -> list[TaskOut]:
    people = people_by_id(db, {t.assignee_id for t in tasks} | {t.creator_id for t in tasks})
    counts = dict(db.execute(select(TaskComment.task_id, func.count()).where(TaskComment.task_id.in_([t.id for t in tasks])).group_by(TaskComment.task_id)).all()) if tasks else {}
    out = []
    for task in tasks:
        item = model.model_validate(task)
        item.assignee = people.get(task.assignee_id) if task.assignee_id else None
        item.creator = people.get(task.creator_id) if task.creator_id else None
        item.comments = counts.get(task.id, 0)
        item.overdue = bool(task.due_at and task.status is not TaskStatus.completed and aware(task.due_at) < now())
        item.can_edit = _can_full_edit(db, staff, task)
        out.append(item)
    return out


def _get_task(db: Session, staff: Staff, task_id: int) -> Task:
    task = db.scalar(visible_tasks_query(db, staff).where(Task.id == task_id))
    if task is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Task not found")
    return task


@router.get("/tasks", response_model=list[TaskOut])
def list_tasks(
    scope: Literal["mine", "team", "all", "created"] = "mine",
    status_filter: TaskStatus | None = Query(default=None, alias="status"),
    priority: Priority | None = None,
    assignee: int | None = None,
    due: Literal["overdue", "today", "upcoming"] | None = None,
    q: str | None = Query(default=None, max_length=120),
    limit: int = Query(default=200, ge=1, le=500),
    offset: int = Query(default=0, ge=0),
    staff: Staff = Depends(require("tasks.view")),
    db: Session = Depends(get_db),
) -> list[TaskOut]:
    query = visible_tasks_query(db, staff)
    if scope == "mine":
        query = query.where(Task.assignee_id == staff.id)
    elif scope == "created":
        query = query.where(Task.creator_id == staff.id)
    if status_filter:
        query = query.where(Task.status == status_filter)
    if priority:
        query = query.where(Task.priority == priority)
    if assignee:
        query = query.where(Task.assignee_id == assignee)
    if q:
        query = query.where(Task.title.ilike(f"%{q.strip()}%"))
    today = now().replace(hour=0, minute=0, second=0, microsecond=0)
    if due == "overdue":
        query = query.where(Task.status != TaskStatus.completed, Task.due_at < now())
    elif due == "today":
        from datetime import timedelta

        query = query.where(Task.due_at >= today, Task.due_at < today + timedelta(days=1))
    elif due == "upcoming":
        query = query.where(Task.status != TaskStatus.completed, Task.due_at >= now())
    rows = list(db.scalars(query.order_by(Task.position.asc(), Task.due_at.asc().nulls_last(), Task.id.desc()).offset(offset).limit(limit)))
    return _task_out(db, staff, rows)


@router.post("/tasks", response_model=TaskOut, status_code=status.HTTP_201_CREATED)
def create_task(payload: TaskIn, request: Request, staff: Staff = Depends(require("tasks.create")), db: Session = Depends(get_db)) -> TaskOut:
    task = create_task_for(db, staff, payload, request)
    db.commit()
    return _task_out(db, staff, [task])[0]


def create_task_for(db: Session, staff: Staff, payload: TaskIn, request: Request | None = None) -> Task:
    """Shared with the internal AI assistant's confirmed actions."""
    if not _can_assign(db, staff, payload.assignee_id):
        raise HTTPException(status.HTTP_403_FORBIDDEN, "You can only assign tasks to yourself (or your team, as a manager).")
    ensure_user(db, payload.assignee_id)
    task = Task(**payload.model_dump(), creator_id=staff.id, position=0)
    if task.status is TaskStatus.completed:
        task.completed_at = now()
    db.add(task)
    db.flush()
    notify(db, task.assignee_id, "task.assigned", f"New task: {task.title}", body=f"From {staff.user.name}", link=f"/admin/tasks?task={task.id}", actor_id=staff.id)
    audit(db, staff.user, "task.create", f"{staff.user.name} created task “{task.title}”", entity_type="task", entity_id=task.id,
          meta={"assignee": task.assignee_id}, request=request)
    return task


@router.get("/tasks/{task_id}", response_model=TaskDetail)
def get_task(task_id: int, staff: Staff = Depends(require("tasks.view")), db: Session = Depends(get_db)) -> TaskOut:
    task = _get_task(db, staff, task_id)
    detail = _task_out(db, staff, [task], TaskDetail)[0]
    comments = list(db.scalars(select(TaskComment).where(TaskComment.task_id == task.id).order_by(TaskComment.id)))
    people = people_by_id(db, {c.author_id for c in comments})
    detail.comment_list = [CommentOut(id=c.id, body=c.body, author=people.get(c.author_id), created_at=c.created_at) for c in comments]  # type: ignore[attr-defined]
    return detail


@router.patch("/tasks/{task_id}", response_model=TaskOut)
def update_task(task_id: int, payload: TaskUpdate, request: Request, staff: Staff = Depends(require("tasks.edit")), db: Session = Depends(get_db)) -> TaskOut:
    task = _get_task(db, staff, task_id)
    changes = payload.model_dump(exclude_unset=True)
    full = _can_full_edit(db, staff, task)
    if not full and set(changes) - {"status", "position"}:
        raise HTTPException(status.HTTP_403_FORBIDDEN, "You can update the status of tasks assigned to you; ask the creator to change the rest.")
    if not full and task.assignee_id != staff.id:
        raise HTTPException(status.HTTP_403_FORBIDDEN, "This task isn't assigned to you.")
    if "assignee_id" in changes and changes["assignee_id"] != task.assignee_id:
        if not _can_assign(db, staff, changes["assignee_id"]):
            raise HTTPException(status.HTTP_403_FORBIDDEN, "You can't assign tasks to that person.")
        ensure_user(db, changes["assignee_id"])
        notify(db, changes["assignee_id"], "task.assigned", f"Task assigned to you: {task.title}", body=f"From {staff.user.name}",
               link=f"/admin/tasks?task={task.id}", actor_id=staff.id)
    if changes.get("status") and changes["status"] != task.status:
        task.completed_at = now() if changes["status"] is TaskStatus.completed else None
        if changes["status"] is TaskStatus.completed and task.creator_id:
            notify(db, task.creator_id, "task.completed", f"Completed: {task.title}", body=f"By {staff.user.name}",
                   link=f"/admin/tasks?task={task.id}", actor_id=staff.id)
    for field, value in changes.items():
        if field in ("title", "status", "priority") and value is None:
            continue
        setattr(task, field, value)
    audit(db, staff.user, "task.update", f"{staff.user.name} updated task “{task.title}”", entity_type="task", entity_id=task.id,
          meta={"fields": sorted(changes)}, request=request)
    db.commit()
    return _task_out(db, staff, [task])[0]


@router.delete("/tasks/{task_id}", response_model=Ok)
def delete_task(task_id: int, request: Request, staff: Staff = Depends(require("tasks.delete")), db: Session = Depends(get_db)) -> Ok:
    task = _get_task(db, staff, task_id)
    if not (staff.can("tasks.manage") or task.creator_id == staff.id):
        raise HTTPException(status.HTTP_403_FORBIDDEN, "Only the creator or a task manager can delete this task.")
    task.deleted_at = now()
    audit(db, staff.user, "task.delete", f"{staff.user.name} deleted task “{task.title}”", entity_type="task", entity_id=task.id, request=request)
    db.commit()
    return Ok()


class CommentIn(ApiModel):
    body: Body


@router.post("/tasks/{task_id}/comments", response_model=CommentOut, status_code=status.HTTP_201_CREATED)
def comment_task(task_id: int, payload: CommentIn, staff: Staff = Depends(require("tasks.view")), db: Session = Depends(get_db)) -> CommentOut:
    task = _get_task(db, staff, task_id)
    row = TaskComment(task_id=task.id, author_id=staff.id, body=payload.body)
    db.add(row)
    for user_id in {task.assignee_id, task.creator_id} | set(_mentions(db, payload.body)):
        notify(db, user_id, "task.comment", f"{staff.user.name} commented on “{task.title}”", body=payload.body[:200],
               link=f"/admin/tasks?task={task.id}", actor_id=staff.id)
    db.commit()
    return CommentOut(id=row.id, body=row.body, author=people_by_id(db, {staff.id}).get(staff.id), created_at=row.created_at)


# --- Team chat -----------------------------------------------------------------------------------

DEFAULT_CHANNELS = [
    ("general", "General", "Company-wide announcements and conversation.", 0),
    ("sales", "Sales", "Leads, quotes and deals.", 0),
    ("operations", "Operations", "Tours, guides, vehicles and logistics.", 0),
    ("support", "Support", "Customer questions that need a second pair of eyes.", 0),
    ("management", "Management", "Managers and above.", MANAGER_RANK),
]
_MENTION = re.compile(r"@([a-z0-9._-]{3,40})", re.I)


def _mentions(db: Session, body: str) -> list[int]:
    names = {m.lower() for m in _MENTION.findall(body)}
    if not names:
        return []
    return list(db.scalars(select(StaffProfile.user_id).where(func.lower(StaffProfile.username).in_(names))))


def ensure_default_channels(db: Session) -> None:
    existing = set(db.scalars(select(TeamChannel.slug).where(TeamChannel.slug.is_not(None))))
    added = False
    for slug, name, description, rank in DEFAULT_CHANNELS:
        if slug not in existing:
            db.add(TeamChannel(kind=ChannelKind.channel, slug=slug, name=name, description=description, min_role_rank=rank))
            added = True
    if added:
        try:
            db.commit()
        except IntegrityError:  # another request seeded them at the same moment
            db.rollback()


def _member(db: Session, channel_id: int, user_id: int) -> TeamChannelMember | None:
    return db.scalar(select(TeamChannelMember).where(TeamChannelMember.channel_id == channel_id, TeamChannelMember.user_id == user_id))


def _can_see(db: Session, staff: Staff, channel: TeamChannel) -> bool:
    if channel.archived_at:
        return False
    if channel.kind is ChannelKind.channel and not channel.is_private:
        return staff.role.rank >= channel.min_role_rank or staff.is_owner
    return _member(db, channel.id, staff.id) is not None


def _channel(db: Session, staff: Staff, channel_id: int) -> TeamChannel:
    channel = db.get(TeamChannel, channel_id)
    if channel is None or not _can_see(db, staff, channel):
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Conversation not found")
    return channel


class ChannelOut(ApiModel):
    id: int
    kind: ChannelKind
    name: str
    description: str | None
    is_private: bool
    members: list[Person] = []
    unread: int = 0
    last_message_at: UtcDatetime
    last_message: str | None = None


class TeamMessageOut(ApiModel):
    id: int
    channel_id: int
    author: Person | None = None
    body: str
    parent_id: int | None
    created_at: UtcDatetime
    edited_at: UtcDatetime | None
    deleted: bool = False
    replies: int = 0


def _channels_out(db: Session, staff: Staff, channels: list[TeamChannel]) -> list[ChannelOut]:
    ids = [c.id for c in channels]
    members = list(db.scalars(select(TeamChannelMember).where(TeamChannelMember.channel_id.in_(ids)))) if ids else []
    people = people_by_id(db, {m.user_id for m in members})
    mine = {m.channel_id: m for m in members if m.user_id == staff.id}
    out = []
    for c in channels:
        last_read = mine[c.id].last_read_id if c.id in mine else 0
        unread = db.scalar(select(func.count()).where(TeamMessage.channel_id == c.id, TeamMessage.id > last_read,
                                                      TeamMessage.author_id != staff.id, TeamMessage.deleted_at.is_(None))) or 0
        latest = db.scalar(select(TeamMessage).where(TeamMessage.channel_id == c.id, TeamMessage.deleted_at.is_(None)).order_by(TeamMessage.id.desc()).limit(1))
        member_people = [people[m.user_id] for m in members if m.channel_id == c.id and m.user_id in people]
        name = c.name
        if c.kind is ChannelKind.direct:
            other = next((p for p in member_people if p.id != staff.id), None)
            name = other.name if other else "Direct message"
        out.append(ChannelOut(id=c.id, kind=c.kind, name=name, description=c.description, is_private=c.is_private or c.kind is not ChannelKind.channel,
                              members=member_people if c.kind is not ChannelKind.channel else [], unread=unread,
                              last_message_at=c.last_message_at, last_message=latest.body[:120] if latest else None))
    return out


@router.get("/team/channels", response_model=list[ChannelOut])
def list_channels(staff: Staff = Depends(require("chats.view")), db: Session = Depends(get_db)) -> list[ChannelOut]:
    ensure_default_channels(db)
    member_of = select(TeamChannelMember.channel_id).where(TeamChannelMember.user_id == staff.id)
    channels = list(db.scalars(select(TeamChannel).where(TeamChannel.archived_at.is_(None), or_(
        (TeamChannel.kind == ChannelKind.channel) & (TeamChannel.is_private.is_(False)), TeamChannel.id.in_(member_of)
    )).order_by(TeamChannel.kind, TeamChannel.last_message_at.desc())))
    return _channels_out(db, staff, [c for c in channels if _can_see(db, staff, c)])


class GroupIn(ApiModel):
    name: Short
    member_ids: list[int]


@router.post("/team/groups", response_model=ChannelOut, status_code=status.HTTP_201_CREATED)
def create_group(payload: GroupIn, request: Request, staff: Staff = Depends(require("chats.create")), db: Session = Depends(get_db)) -> ChannelOut:
    ids = {staff.id, *payload.member_ids}
    if len(ids) > 50:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, "Groups can have up to 50 members.")
    for user_id in ids:
        ensure_user(db, user_id)
    channel = TeamChannel(kind=ChannelKind.group, name=payload.name, is_private=True, created_by=staff.id)
    db.add(channel)
    db.flush()
    for user_id in ids:
        db.add(TeamChannelMember(channel_id=channel.id, user_id=user_id))
        notify(db, user_id, "chat.added", f"{staff.user.name} added you to {payload.name}", link=f"/admin/chat?c={channel.id}", actor_id=staff.id)
    audit(db, staff.user, "chat.group_create", f"{staff.user.name} created group {payload.name}", entity_type="channel", entity_id=channel.id, request=request)
    db.commit()
    return _channels_out(db, staff, [channel])[0]


class ChannelIn(ApiModel):
    name: Short
    description: OptBody = None
    min_role: str | None = None


@router.post("/team/channels", response_model=ChannelOut, status_code=status.HTTP_201_CREATED)
def create_channel(payload: ChannelIn, request: Request, staff: Staff = Depends(require("chats.manage")), db: Session = Depends(get_db)) -> ChannelOut:
    slug = re.sub(r"[^a-z0-9]+", "-", payload.name.lower()).strip("-")[:60] or "channel"
    if db.scalar(select(TeamChannel).where(TeamChannel.slug == slug)):
        raise HTTPException(status.HTTP_409_CONFLICT, "A channel with that name already exists.")
    channel = TeamChannel(kind=ChannelKind.channel, slug=slug, name=payload.name, description=payload.description,
                          min_role_rank=role_rank(payload.min_role) if payload.min_role else 0, created_by=staff.id)
    db.add(channel)
    audit(db, staff.user, "chat.channel_create", f"{staff.user.name} created channel #{slug}", entity_type="channel", request=request)
    db.commit()
    return _channels_out(db, staff, [channel])[0]


class DirectIn(ApiModel):
    user_id: int


@router.post("/team/direct", response_model=ChannelOut)
def open_direct(payload: DirectIn, staff: Staff = Depends(require("chats.create")), db: Session = Depends(get_db)) -> ChannelOut:
    if payload.user_id == staff.id:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, "Pick someone else to message.")
    other = ensure_user(db, payload.user_id)
    key = ":".join(str(i) for i in sorted((staff.id, payload.user_id)))
    channel = db.scalar(select(TeamChannel).where(TeamChannel.dm_key == key))
    if channel is None:
        channel = TeamChannel(kind=ChannelKind.direct, name=f"{staff.user.name} & {other.name}", dm_key=key, is_private=True, created_by=staff.id)
        db.add(channel)
        db.flush()
        db.add_all([TeamChannelMember(channel_id=channel.id, user_id=staff.id), TeamChannelMember(channel_id=channel.id, user_id=payload.user_id)])
        db.commit()
    return _channels_out(db, staff, [channel])[0]


def _messages_out(db: Session, rows: list[TeamMessage]) -> list[TeamMessageOut]:
    people = people_by_id(db, {r.author_id for r in rows})
    replies = dict(db.execute(select(TeamMessage.parent_id, func.count()).where(TeamMessage.parent_id.in_([r.id for r in rows]), TeamMessage.deleted_at.is_(None))
                              .group_by(TeamMessage.parent_id)).all()) if rows else {}
    return [TeamMessageOut(id=r.id, channel_id=r.channel_id, author=people.get(r.author_id), body="" if r.deleted_at else r.body,
                           parent_id=r.parent_id, created_at=r.created_at, edited_at=r.edited_at, deleted=r.deleted_at is not None,
                           replies=replies.get(r.id, 0)) for r in rows]


@router.get("/team/channels/{channel_id}/messages", response_model=list[TeamMessageOut])
def channel_messages(
    channel_id: int, after: int = Query(default=0, ge=0), before: int | None = Query(default=None, ge=1),
    thread: int | None = None, limit: int = Query(default=60, ge=1, le=200),
    staff: Staff = Depends(require("chats.view")), db: Session = Depends(get_db),
) -> list[TeamMessageOut]:
    channel = _channel(db, staff, channel_id)
    query = select(TeamMessage).where(TeamMessage.channel_id == channel.id)
    query = query.where(TeamMessage.parent_id == thread) if thread else query.where(TeamMessage.parent_id.is_(None))
    if after:
        rows = list(db.scalars(query.where(TeamMessage.id > after).order_by(TeamMessage.id).limit(limit)))
    else:
        if before:
            query = query.where(TeamMessage.id < before)
        rows = list(reversed(list(db.scalars(query.order_by(TeamMessage.id.desc()).limit(limit)))))
    return _messages_out(db, rows)


class TeamMessageIn(ApiModel):
    body: Body
    parent_id: int | None = None


@router.post("/team/channels/{channel_id}/messages", response_model=TeamMessageOut, status_code=status.HTTP_201_CREATED)
def post_message(channel_id: int, payload: TeamMessageIn, staff: Staff = Depends(require("chats.create")), db: Session = Depends(get_db)) -> TeamMessageOut:
    channel = _channel(db, staff, channel_id)
    if payload.parent_id:
        parent = db.get(TeamMessage, payload.parent_id)
        if parent is None or parent.channel_id != channel.id:
            raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, "That message isn't in this conversation.")
    message = TeamMessage(channel_id=channel.id, author_id=staff.id, body=payload.body, parent_id=payload.parent_id)
    db.add(message)
    channel.last_message_at = now()
    db.flush()
    member = _member(db, channel.id, staff.id) or TeamChannelMember(channel_id=channel.id, user_id=staff.id)
    member.last_read_id = message.id
    db.add(member)
    label = channel.name if channel.kind is not ChannelKind.direct else "a direct message"
    link = f"/admin/chat?c={channel.id}"
    # Direct and group messages notify their members; channels only notify people who are @mentioned.
    if channel.kind is not ChannelKind.channel:
        for user_id in db.scalars(select(TeamChannelMember.user_id).where(TeamChannelMember.channel_id == channel.id)):
            notify(db, user_id, "chat.message", f"{staff.user.name} in {label}", body=payload.body[:200], link=link, actor_id=staff.id)
    for user_id in _mentions(db, payload.body):
        target = db.get(AdminUser, user_id)
        if target and _can_see(db, _staff_for(db, target), channel):
            notify(db, user_id, "chat.mention", f"{staff.user.name} mentioned you in {label}", body=payload.body[:200], link=link,
                   actor_id=staff.id, dedupe_key=f"mention:{message.id}")
    db.commit()
    return _messages_out(db, [message])[0]


def _staff_for(db: Session, user: AdminUser) -> Staff:
    from app.rbac import load_staff

    return load_staff(db, user)


class MessageEdit(ApiModel):
    body: Body


@router.patch("/team/messages/{message_id}", response_model=TeamMessageOut)
def edit_message(message_id: int, payload: MessageEdit, staff: Staff = Depends(require("chats.view")), db: Session = Depends(get_db)) -> TeamMessageOut:
    message = db.get(TeamMessage, message_id)
    if message is None or message.deleted_at:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Message not found")
    _channel(db, staff, message.channel_id)
    if message.author_id != staff.id:
        raise HTTPException(status.HTTP_403_FORBIDDEN, "You can only edit your own messages.")
    message.body, message.edited_at = payload.body, now()
    db.commit()
    return _messages_out(db, [message])[0]


@router.delete("/team/messages/{message_id}", response_model=Ok)
def delete_message(message_id: int, request: Request, staff: Staff = Depends(require("chats.view")), db: Session = Depends(get_db)) -> Ok:
    message = db.get(TeamMessage, message_id)
    if message is None or message.deleted_at:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Message not found")
    _channel(db, staff, message.channel_id)
    if message.author_id != staff.id and not staff.can("chats.manage"):
        raise HTTPException(status.HTTP_403_FORBIDDEN, "You can only delete your own messages.")
    message.deleted_at = now()
    if message.author_id != staff.id:
        audit(db, staff.user, "chat.message_remove", f"{staff.user.name} removed a message", entity_type="team_message", entity_id=message.id, request=request)
    db.commit()
    return Ok()


@router.post("/team/channels/{channel_id}/read", response_model=Ok)
def read_channel(channel_id: int, staff: Staff = Depends(require("chats.view")), db: Session = Depends(get_db)) -> Ok:
    channel = _channel(db, staff, channel_id)
    latest = db.scalar(select(func.max(TeamMessage.id)).where(TeamMessage.channel_id == channel.id)) or 0
    member = _member(db, channel.id, staff.id) or TeamChannelMember(channel_id=channel.id, user_id=staff.id)
    member.last_read_id = latest
    db.add(member)
    db.commit()
    return Ok()


@router.get("/team/search", response_model=list[TeamMessageOut])
def search_messages(q: str = Query(min_length=2, max_length=120), staff: Staff = Depends(require("chats.view")), db: Session = Depends(get_db)) -> list[TeamMessageOut]:
    visible = [c.id for c in db.scalars(select(TeamChannel)) if _can_see(db, staff, c)]
    rows = list(db.scalars(select(TeamMessage).where(TeamMessage.channel_id.in_(visible), TeamMessage.deleted_at.is_(None),
                                                     TeamMessage.body.ilike(f"%{q.strip()}%")).order_by(TeamMessage.id.desc()).limit(50)))
    return _messages_out(db, rows)


# --- Customer support ----------------------------------------------------------------------------


class TicketOut(ApiModel):
    conversation_id: int
    customer_name: str
    customer_email: str
    trip_reference: str | None = None
    status: SupportStatus
    priority: Priority
    assignee: Person | None = None
    assignee_id: int | None = None
    labels: list[str]
    escalated: bool
    ai_enabled: bool
    ai_pending: bool
    unread_count: int
    last_message: MessageOut | None = None
    last_message_at: UtcDatetime


class TicketUpdate(ApiModel):
    status: SupportStatus | None = None
    priority: Priority | None = None
    assignee_id: int | None = None
    labels: list[Short] | None = None
    escalated: bool | None = None


class NoteOut(ApiModel):
    id: int
    body: str
    author: Person | None = None
    created_at: UtcDatetime


def _ticket(db: Session, conversation: Conversation) -> SupportTicket:
    ticket = db.get(SupportTicket, conversation.id)
    if ticket is None:
        ticket = SupportTicket(conversation_id=conversation.id, status=SupportStatus.new, priority=Priority.normal, labels=[])
        db.add(ticket)
        db.flush()
    return ticket


def _sync_status(ticket: SupportTicket, last: Message | None) -> None:
    """A new customer message re-opens a ticket that was waiting on them or resolved."""
    if last is None or last.sender is not Sender.customer:
        return
    if ticket.status in (SupportStatus.waiting_customer, SupportStatus.resolved) and aware(last.created_at) > aware(ticket.updated_at):
        ticket.status = SupportStatus.waiting_staff
        ticket.resolved_at = None


def _tickets_out(db: Session, conversations: list[Conversation]) -> list[TicketOut]:
    tickets = {t.conversation_id: t for t in db.scalars(select(SupportTicket).where(SupportTicket.conversation_id.in_([c.id for c in conversations])))} if conversations else {}
    latest = last_messages(db, [c.id for c in conversations])
    unread = unread_counts(db, conversations, for_admin=True)
    changed = False
    for c in conversations:
        if c.id in tickets:
            before = tickets[c.id].status
            _sync_status(tickets[c.id], latest.get(c.id))
            changed |= before != tickets[c.id].status
    if changed:
        db.commit()
    people = people_by_id(db, {t.assignee_id for t in tickets.values()})
    out = []
    for c in conversations:
        t = tickets.get(c.id)
        out.append(TicketOut(
            conversation_id=c.id, customer_name=c.customer_name, customer_email=c.customer_email,
            trip_reference=c.trip_plan.reference if c.trip_plan else None,
            status=t.status if t else SupportStatus.new, priority=t.priority if t else Priority.normal,
            assignee=people.get(t.assignee_id) if t and t.assignee_id else None, assignee_id=t.assignee_id if t else None,
            labels=list(t.labels or []) if t else [], escalated=t.escalated if t else False,
            ai_enabled=c.ai_enabled, ai_pending=c.ai_pending, unread_count=unread.get(c.id, 0),
            last_message=MessageOut.model_validate(latest[c.id]) if c.id in latest else None, last_message_at=c.last_message_at,
        ))
    return out


@router.get("/support/tickets", response_model=list[TicketOut])
def list_tickets(
    status_filter: SupportStatus | Literal["open_all"] | None = Query(default="open_all", alias="status"),
    assigned: Literal["me", "unassigned"] | None = None,
    priority: Priority | None = None,
    label: str | None = Query(default=None, max_length=60),
    escalated: bool | None = None,
    q: str | None = Query(default=None, max_length=120),
    limit: int = Query(default=100, ge=1, le=300),
    staff: Staff = Depends(require("support.view")),
    db: Session = Depends(get_db),
) -> list[TicketOut]:
    query = select(Conversation).outerjoin(SupportTicket, SupportTicket.conversation_id == Conversation.id)
    if status_filter == "open_all":
        query = query.where(or_(SupportTicket.status.is_(None), SupportTicket.status != SupportStatus.resolved))
    elif status_filter is SupportStatus.new:
        query = query.where(or_(SupportTicket.status.is_(None), SupportTicket.status == SupportStatus.new))
    elif status_filter:
        query = query.where(SupportTicket.status == status_filter)
    if assigned == "me":
        query = query.where(SupportTicket.assignee_id == staff.id)
    elif assigned == "unassigned":
        query = query.where(SupportTicket.assignee_id.is_(None))
    if priority:
        query = query.where(SupportTicket.priority == priority)
    if escalated is not None:
        query = query.where(SupportTicket.escalated.is_(escalated))
    if q:
        like = f"%{q.strip()}%"
        query = query.where(or_(Conversation.customer_name.ilike(like), Conversation.customer_email.ilike(like),
                                Conversation.id.in_(select(Message.conversation_id).where(Message.body.ilike(like)))))
    rows = list(db.scalars(query.order_by(Conversation.last_message_at.desc()).limit(limit if not label else 300)))
    out = _tickets_out(db, rows)
    if label:
        out = [t for t in out if label in t.labels][:limit]
    return out


def _conversation(db: Session, conversation_id: int) -> Conversation:
    conversation = db.get(Conversation, conversation_id)
    if conversation is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Conversation not found")
    return conversation


@router.patch("/support/tickets/{conversation_id}", response_model=TicketOut)
def update_ticket(conversation_id: int, payload: TicketUpdate, request: Request, staff: Staff = Depends(require("support.edit")), db: Session = Depends(get_db)) -> TicketOut:
    conversation = _conversation(db, conversation_id)
    ticket = _ticket(db, conversation)
    changes = payload.model_dump(exclude_unset=True)
    if "assignee_id" in changes and changes["assignee_id"] != ticket.assignee_id:
        if changes["assignee_id"] not in (None, staff.id):
            staff.ensure("support.manage")
        ensure_user(db, changes["assignee_id"])
        notify(db, changes["assignee_id"], "support.assigned", f"Conversation assigned to you: {conversation.customer_name}",
               link=f"/admin/support?c={conversation.id}", actor_id=staff.id)
        ticket.assignee_id = changes["assignee_id"]
        if ticket.status is SupportStatus.new:
            ticket.status = SupportStatus.open
    if changes.get("escalated") and not ticket.escalated:
        # Escalations go to everyone who manages support.
        from app.rbac import load_staff

        for user in db.scalars(select(AdminUser)):
            if user.id != staff.id and load_staff(db, user).can("support.manage"):
                notify(db, user.id, "support.escalated", f"Escalated: {conversation.customer_name}", body=f"By {staff.user.name}",
                       link=f"/admin/support?c={conversation.id}", dedupe_key=f"escalated:{conversation.id}:{int(now().timestamp() // 3600)}")
    if changes.get("status"):
        ticket.resolved_at = now() if changes["status"] is SupportStatus.resolved else None
    if changes.get("labels") is not None:
        changes["labels"] = sorted({label.lower() for label in changes["labels"]})[:12]
    for field, value in changes.items():
        if field == "assignee_id" or (field in ("status", "priority", "escalated") and value is None):
            continue
        setattr(ticket, field, value)
    ticket.updated_at = now()
    audit(db, staff.user, "support.update", f"{staff.user.name} updated the conversation with {conversation.customer_name}",
          entity_type="conversation", entity_id=conversation.id, meta={"fields": sorted(changes)}, request=request)
    db.commit()
    return _tickets_out(db, [conversation])[0]


class ReplyIn(ApiModel):
    body: Body


@router.post("/support/tickets/{conversation_id}/reply", response_model=MessageOut, status_code=status.HTTP_201_CREATED)
def reply_ticket(conversation_id: int, payload: ReplyIn, staff: Staff = Depends(require("support.edit")), db: Session = Depends(get_db)) -> MessageOut:
    """Reply to the customer (they see it in the website chat). Takes over from the AI assistant."""
    conversation = _conversation(db, conversation_id)
    message = add_message(db, conversation, Sender.admin, payload.body, author_name=staff.user.name)
    conversation.ai_enabled = False
    if conversation.trip_plan and conversation.trip_plan.status is TripPlanStatus.new:
        conversation.trip_plan.status = TripPlanStatus.contacted
    ticket = _ticket(db, conversation)
    ticket.status = SupportStatus.waiting_customer
    if ticket.assignee_id is None:
        ticket.assignee_id = staff.id
    ticket.updated_at = now()
    db.commit()
    return MessageOut.model_validate(message)


@router.get("/support/tickets/{conversation_id}/notes", response_model=list[NoteOut])
def list_notes(conversation_id: int, staff: Staff = Depends(require("support.view")), db: Session = Depends(get_db)) -> list[NoteOut]:
    _conversation(db, conversation_id)
    rows = list(db.scalars(select(SupportNote).where(SupportNote.conversation_id == conversation_id).order_by(SupportNote.id)))
    people = people_by_id(db, {r.author_id for r in rows})
    return [NoteOut(id=r.id, body=r.body, author=people.get(r.author_id), created_at=r.created_at) for r in rows]


@router.post("/support/tickets/{conversation_id}/notes", response_model=NoteOut, status_code=status.HTTP_201_CREATED)
def add_note(conversation_id: int, payload: ReplyIn, staff: Staff = Depends(require("support.edit")), db: Session = Depends(get_db)) -> NoteOut:
    conversation = _conversation(db, conversation_id)
    row = SupportNote(conversation_id=conversation.id, author_id=staff.id, body=payload.body)
    db.add(row)
    for user_id in _mentions(db, payload.body):
        notify(db, user_id, "support.mention", f"{staff.user.name} mentioned you on {conversation.customer_name}'s conversation",
               body=payload.body[:200], link=f"/admin/support?c={conversation.id}", actor_id=staff.id)
    db.commit()
    return NoteOut(id=row.id, body=row.body, author=people_by_id(db, {staff.id}).get(staff.id), created_at=row.created_at)
