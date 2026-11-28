"""Internal AI assistant endpoints. See app/hub_ai.py for the security model."""

from datetime import datetime, timedelta
from typing import Literal

from fastapi import APIRouter, Depends, HTTPException, Request, status
from pydantic import Field
from sqlalchemy.orm import Session

from app.audit import audit
from app.db import get_db
from app.hub_ai import provider_status, run_chat
from app.hub_common import Body, aware, now
from app.hub_models import AiPendingAction, Priority
from app.rbac import Staff, require
from app.schemas import ApiModel, UtcDatetime

router = APIRouter(prefix="/api/admin/ai", tags=["hub: ai"])

ACTION_TTL = timedelta(hours=1)


class StatusOut(ApiModel):
    enabled: bool
    provider: str
    configured: bool
    model: str | None
    message: str


@router.get("/status", response_model=StatusOut)
def ai_status(_: Staff = Depends(require("ai.use"))) -> StatusOut:
    state, _provider = provider_status()
    return StatusOut(**state.__dict__)


class ChatTurn(ApiModel):
    role: Literal["user", "assistant"]
    content: Body


class ChatIn(ApiModel):
    messages: list[ChatTurn] = Field(min_length=1, max_length=30)


class ActionOut(ApiModel):
    id: int
    kind: str
    summary: str
    payload: dict
    status: str
    created_at: UtcDatetime


class ChatOut(ApiModel):
    reply: str
    tools_used: list[str]
    actions: list[ActionOut]
    provider: str


@router.post("/chat", response_model=ChatOut)
def chat(payload: ChatIn, request: Request, staff: Staff = Depends(require("ai.use")), db: Session = Depends(get_db)) -> ChatOut:
    state, provider = provider_status()
    if provider is None:
        raise HTTPException(status.HTTP_503_SERVICE_UNAVAILABLE, state.message)
    if payload.messages[-1].role != "user":
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, "The last message must be yours.")
    result = run_chat(db, staff, provider, [m.model_dump() for m in payload.messages])
    audit(db, staff.user, "ai.chat", f"{staff.user.name} used the AI assistant", entity_type="ai",
          meta={"tools": result.tools_used, "provider": result.provider}, request=request)
    db.commit()
    return ChatOut(reply=result.reply, tools_used=result.tools_used, provider=result.provider,
                   actions=[ActionOut.model_validate(a) for a in result.actions])


def _pending(db: Session, staff: Staff, action_id: int) -> AiPendingAction:
    action = db.get(AiPendingAction, action_id)
    if action is None or action.user_id != staff.id:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Action not found")
    if action.status != "pending":
        raise HTTPException(status.HTTP_409_CONFLICT, f"This action is already {action.status}.")
    if now() - aware(action.created_at) > ACTION_TTL:
        action.status = "expired"
        db.commit()
        raise HTTPException(status.HTTP_410_GONE, "This suggestion expired. Ask the assistant again.")
    return action


@router.post("/actions/{action_id}/confirm", response_model=ActionOut)
def confirm_action(action_id: int, request: Request, staff: Staff = Depends(require("ai.use")), db: Session = Depends(get_db)) -> ActionOut:
    from app.routers.hub_work import TaskIn, create_task_for

    action = _pending(db, staff, action_id)
    if action.kind == "create_task":
        staff.ensure("tasks.create")  # checked again now, not when the model proposed it
        data = dict(action.payload)
        due = data.get("due_at")
        try:
            data["due_at"] = datetime.fromisoformat(due) if due else None
        except ValueError:
            data["due_at"] = None
        data["priority"] = data.get("priority") if data.get("priority") in Priority.__members__ else "normal"
        task = create_task_for(db, staff, TaskIn(**data), request)
        action.result = {"task_id": task.id}
    else:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, "Unknown action.")
    action.status, action.decided_at = "done", now()
    audit(db, staff.user, "ai.action_confirm", f"{staff.user.name} confirmed an AI suggestion: {action.summary}",
          entity_type="ai_action", entity_id=action.id, request=request)
    db.commit()
    return ActionOut.model_validate(action)


@router.post("/actions/{action_id}/cancel", response_model=ActionOut)
def cancel_action(action_id: int, staff: Staff = Depends(require("ai.use")), db: Session = Depends(get_db)) -> ActionOut:
    action = _pending(db, staff, action_id)
    action.status, action.decided_at = "cancelled", now()
    db.commit()
    return ActionOut.model_validate(action)
