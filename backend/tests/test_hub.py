"""Business Hub: roles & permissions, owner protection, accounts, CRM, tasks, chat, support, audit, AI."""

from collections.abc import Callable
from datetime import UTC, datetime, timedelta

import pytest
from fastapi.testclient import TestClient

from app.db import SessionLocal
from app.hub_models import AuditLog, StaffProfile, StaffStatus
from app.main import app
from app.models import AdminUser, BookingKind, BookingRequest, BookingStatus, Conversation, TripPlan
from app.security import hash_password

PASSWORD = "a-long-test-password"


def make_staff(email: str, role: str, *, department: str | None = None, username: str | None = None) -> int:
    with SessionLocal() as db:
        user = AdminUser(email=email, name=email.split("@")[0].title(), password_hash=hash_password(PASSWORD))
        db.add(user)
        db.flush()
        db.add(StaffProfile(user_id=user.id, role=role, department=department, username=username or email.split("@")[0],
                            status=StaffStatus.active, muted_notifications=[]))
        db.commit()
        return user.id


def client_for(email: str) -> TestClient:
    client = TestClient(app)
    response = client.post("/api/admin/login", json={"email": email, "password": PASSWORD})
    assert response.status_code == 200, response.text
    return client


@pytest.fixture
def team() -> dict[str, int]:
    return {
        "owner": make_staff("dolgion@steppeum.com", "owner", username="dolgion"),
        "admin": make_staff("admin@steppeum.com", "administrator"),
        "manager": make_staff("manager@steppeum.com", "manager", department="Sales"),
        "sales": make_staff("sales@steppeum.com", "sales", department="Sales"),
        "sales2": make_staff("sales2@steppeum.com", "sales", department="Ops"),
        "support": make_staff("support@steppeum.com", "support"),
        "employee": make_staff("employee@steppeum.com", "employee", department="Sales"),
    }


@pytest.fixture
def as_(team: dict[str, int]) -> Callable[[str], TestClient]:
    clients: dict[str, TestClient] = {}

    def get(name: str) -> TestClient:
        if name not in clients:
            clients[name] = client_for("dolgion@steppeum.com" if name == "owner" else f"{name}@steppeum.com")
        return clients[name]

    return get


# --- Auth & sessions -----------------------------------------------------------------------------


def test_me_reports_role_and_permissions(team, as_):
    me = as_("owner").get("/api/admin/me").json()
    assert me["isOwner"] is True and me["role"] == "owner" and "system.manage" in me["permissions"]
    emp = as_("employee").get("/api/admin/me").json()
    assert emp["isOwner"] is False and "employees.view" not in emp["permissions"] and "tasks.view" in emp["permissions"]


def test_login_with_username(team):
    client = TestClient(app)
    assert client.post("/api/admin/login", json={"email": "dolgion", "password": PASSWORD}).status_code == 200


def test_failed_logins_are_rate_limited_and_audited(team):
    client = TestClient(app)
    for _ in range(8):
        assert client.post("/api/admin/login", json={"email": "sales@steppeum.com", "password": "wrong-password"}).status_code == 401
    # Even the right password is refused while the account is locked out.
    assert client.post("/api/admin/login", json={"email": "sales@steppeum.com", "password": PASSWORD}).status_code == 429
    with SessionLocal() as db:
        assert db.query(AuditLog).filter_by(action="auth.login_failed").count() == 8


def test_suspension_ends_existing_sessions_and_blocks_login(team, as_):
    sales = as_("sales")
    assert sales.get("/api/admin/me").status_code == 200
    r = as_("admin").post(f"/api/admin/staff/{team['sales']}/status", json={"status": "suspended"})
    assert r.status_code == 200, r.text
    assert sales.get("/api/admin/me").status_code == 401
    assert TestClient(app).post("/api/admin/login", json={"email": "sales@steppeum.com", "password": PASSWORD}).status_code == 403


# --- RBAC & owner protection ---------------------------------------------------------------------


def test_permissions_are_enforced_server_side(team, as_):
    emp = as_("employee")
    for path in ["/api/admin/staff", "/api/admin/crm/leads", "/api/admin/crm/customers", "/api/admin/orders",
                 "/api/admin/support/tickets", "/api/admin/reports", "/api/admin/trip-plans", "/api/admin/booking-requests"]:
        assert emp.get(path).status_code == 403, path
    assert as_("support").get("/api/admin/crm/leads").status_code == 403
    assert as_("sales").get("/api/admin/support/tickets").status_code == 403
    assert as_("manager").get("/api/admin/crm/leads").status_code == 200


def test_nobody_but_the_owner_can_touch_the_owner(team, as_):
    owner_id = team["owner"]
    admin = as_("admin")
    assert admin.post(f"/api/admin/staff/{owner_id}/status", json={"status": "suspended"}).status_code == 403
    assert admin.patch(f"/api/admin/staff/{owner_id}", json={"role": "employee"}).status_code == 403
    assert admin.put(f"/api/admin/staff/{owner_id}/permissions", json={"revokes": ["tasks.view"]}).status_code == 403
    assert admin.post(f"/api/admin/staff/{owner_id}/password-reset").status_code == 403
    assert admin.post(f"/api/admin/staff/{team['admin']}/transfer-ownership", json={"password": PASSWORD}).status_code == 403


def test_roles_can_only_be_assigned_below_your_own(team, as_):
    admin = as_("admin")
    # Administrators can't create other administrators or owners…
    assert admin.patch(f"/api/admin/staff/{team['sales']}", json={"role": "administrator"}).status_code == 403
    assert admin.patch(f"/api/admin/staff/{team['sales']}", json={"role": "owner"}).status_code == 403
    assert admin.post("/api/admin/invitations", json={"name": "X", "email": "x@steppeum.com", "role": "administrator"}).status_code == 403
    # …nor manage another administrator; the owner can.
    other_admin = make_staff("admin2@steppeum.com", "administrator")
    assert admin.post(f"/api/admin/staff/{other_admin}/status", json={"status": "suspended"}).status_code == 403
    assert as_("owner").patch(f"/api/admin/staff/{team['sales']}", json={"role": "manager"}).status_code == 200


def test_no_privilege_escalation_through_permission_grants(team, as_):
    # A manager with employees.manage still can't grant what they don't hold.
    owner = as_("owner")
    assert owner.put(f"/api/admin/staff/{team['manager']}/permissions", json={"grants": ["employees.manage"]}).status_code == 200
    manager = as_("manager")
    r = manager.put(f"/api/admin/staff/{team['employee']}/permissions", json={"grants": ["financial.view"]})
    assert r.status_code == 403
    assert manager.put(f"/api/admin/staff/{team['employee']}/permissions", json={"grants": ["leads.view"]}).status_code == 200
    assert as_("employee").get("/api/admin/crm/leads").status_code == 200
    # And nobody can edit their own permissions.
    assert manager.put(f"/api/admin/staff/{team['manager']}/permissions", json={"grants": ["leads.delete"]}).status_code == 403


def test_ownership_transfer_requires_owner_password(team, as_):
    owner = as_("owner")
    assert owner.post(f"/api/admin/staff/{team['admin']}/transfer-ownership", json={"password": "nope-nope-nope"}).status_code == 403
    assert owner.post(f"/api/admin/staff/{team['admin']}/transfer-ownership", json={"password": PASSWORD}).status_code == 200
    assert as_("admin").get("/api/admin/me").json()["isOwner"] is True
    assert owner.get("/api/admin/me").json()["role"] == "administrator"


# --- Invitations & resets ------------------------------------------------------------------------


def test_invitation_flow_is_single_use(team, as_):
    r = as_("admin").post("/api/admin/invitations", json={"name": "Bat", "email": "bat@steppeum.com", "role": "sales", "department": "Sales"})
    assert r.status_code == 201, r.text
    token = r.json()["url"].rsplit("/", 1)[-1]
    visitor = TestClient(app)
    assert visitor.get(f"/api/admin/invitations/by-token/{token}").json()["roleLabel"] == "Sales"
    assert visitor.post(f"/api/admin/invitations/by-token/{token}/accept", json={"name": "Bat", "username": "bat", "password": "short"}).status_code == 422
    assert visitor.post(f"/api/admin/invitations/by-token/{token}/accept", json={"name": "Bat", "username": "bat", "password": PASSWORD}).status_code == 200
    me = visitor.get("/api/admin/me").json()
    assert me["role"] == "sales" and me["username"] == "bat"
    assert TestClient(app).post(f"/api/admin/invitations/by-token/{token}/accept", json={"name": "B", "username": "bat2", "password": PASSWORD}).status_code == 410


def test_password_reset_link_ends_old_sessions(team, as_):
    sales = as_("sales")
    r = as_("admin").post(f"/api/admin/staff/{team['sales']}/password-reset")
    token = r.json()["url"].rsplit("/", 1)[-1]
    assert TestClient(app).post(f"/api/admin/password-reset/{token}", json={"password": "brand-new-password-1"}).status_code == 200
    assert sales.get("/api/admin/me").status_code == 401
    assert TestClient(app).post("/api/admin/login", json={"email": "sales@steppeum.com", "password": "brand-new-password-1"}).status_code == 200
    assert TestClient(app).post(f"/api/admin/password-reset/{token}", json={"password": "another-password-2"}).status_code == 410


# --- CRM -----------------------------------------------------------------------------------------


def test_sales_can_view_all_leads_but_edit_only_their_own(team, as_):
    manager = as_("manager")
    lead = manager.post("/api/admin/crm/leads", json={"name": "Gobi Group", "assignedTo": team["sales2"], "estimatedValue": 5000}).json()
    sales = as_("sales")
    assert any(row["id"] == lead["id"] for row in sales.get("/api/admin/crm/leads").json())
    assert sales.patch(f"/api/admin/crm/leads/{lead['id']}", json={"status": "qualified"}).status_code == 403
    sales2 = as_("sales2")
    assert sales2.patch(f"/api/admin/crm/leads/{lead['id']}", json={"status": "qualified"}).status_code == 200
    # Handing it to someone else is a manager's call.
    assert sales2.patch(f"/api/admin/crm/leads/{lead['id']}", json={"assignedTo": team["sales"]}).status_code == 403
    notes = as_("sales2").get(f"/api/admin/crm/leads/{lead['id']}").json()["activities"]
    assert any(a["kind"] == "status" for a in notes)
    pipeline = manager.get("/api/admin/crm/pipeline").json()
    qualified = next(c for c in pipeline["columns"] if c["status"] == "qualified")
    assert qualified["count"] == 1 and qualified["value"] == 5000
    # The assignee was notified.
    assert as_("sales2").get("/api/admin/notifications").json()["unread"] >= 1


def test_customers_are_built_from_existing_records_without_duplicates(team, as_):
    with SessionLocal() as db:
        db.add(BookingRequest(reference="BK-222222", kind=BookingKind.tour, full_name="Anna Lee", email="Anna@Example.com", item_title="Gobi"))
        db.add(TripPlan(reference="ESK-333333", full_name="Anna Lee", email="anna@example.com", days=8, adults=2, activity_level="moderate",
                        accommodation_style="mix", budget="2000-3500", interests=[], destinations=[]))
        db.add(Conversation(token_hash="x" * 64, customer_name="Anna", customer_email="ANNA@example.com"))
        db.commit()
    rows = as_("manager").get("/api/admin/crm/customers").json()
    anna = [c for c in rows if c["email"] == "anna@example.com"]
    assert len(anna) == 1 and anna[0]["bookings"] == 1 and anna[0]["tripPlans"] == 1 and anna[0]["conversations"] == 1
    detail = as_("manager").get(f"/api/admin/crm/customers/{anna[0]['id']}").json()
    assert {item["kind"] for item in detail["timeline"]} >= {"booking", "trip_plan", "conversation"}
    assert as_("manager").post("/api/admin/crm/customers", json={"name": "Dup", "email": "anna@example.com"}).status_code == 409


# --- Orders & money ------------------------------------------------------------------------------


def test_order_amounts_and_confirmation_need_their_own_permissions(team, as_):
    with SessionLocal() as db:
        db.add(BookingRequest(reference="BK-444444", kind=BookingKind.tour, full_name="Bo", email="bo@example.com",
                              created_at=datetime.now(UTC) - timedelta(days=2)))
        db.commit()
        order_id = db.query(BookingRequest).filter_by(reference="BK-444444").one().id
    manager = as_("manager")
    order = next(o for o in manager.get("/api/admin/orders").json() if o["id"] == order_id)
    assert order["needsAttention"] is True and order["paidAmount"] is None
    assert manager.patch(f"/api/admin/orders/{order_id}", json={"paidAmount": 1890}).status_code == 403  # no financial.edit
    assert manager.patch(f"/api/admin/orders/{order_id}", json={"status": "confirmed"}).status_code == 403  # no orders.approve
    admin = as_("admin")
    assert admin.patch(f"/api/admin/orders/{order_id}", json={"status": "confirmed", "paidAmount": 1890}).status_code == 200
    stats = {s["key"]: s["value"] for s in admin.get("/api/admin/overview").json()["stats"]}
    assert stats["sales"] == 1890
    # Without financial.view the dashboard has no sales figure at all.
    assert "sales" not in {s["key"] for s in manager.get("/api/admin/overview").json()["stats"]}
    with SessionLocal() as db:
        assert db.get(BookingRequest, order_id).status is BookingStatus.confirmed


# --- Tasks ---------------------------------------------------------------------------------------


def test_task_visibility_and_assignment_rules(team, as_):
    manager = as_("manager")
    # Managers assign within their department; employees can't assign to others.
    t1 = manager.post("/api/admin/tasks", json={"title": "Call Gobi Group", "assigneeId": team["employee"], "priority": "high"})
    assert t1.status_code == 201, t1.text
    assert manager.post("/api/admin/tasks", json={"title": "Not my team", "assigneeId": team["sales2"]}).status_code == 403
    assert as_("sales").post("/api/admin/tasks", json={"title": "For employee", "assigneeId": team["employee"]}).status_code == 403
    task_id = t1.json()["id"]
    emp = as_("employee")
    assert [t["id"] for t in emp.get("/api/admin/tasks").json()] == [task_id]
    # The assignee can move it, but not rewrite it.
    assert emp.patch(f"/api/admin/tasks/{task_id}", json={"status": "in_progress"}).status_code == 200
    assert emp.patch(f"/api/admin/tasks/{task_id}", json={"title": "Changed"}).status_code == 403
    # Someone outside the team can't see it at all.
    assert as_("sales2").get(f"/api/admin/tasks/{task_id}").status_code == 404
    assert as_("support").get("/api/admin/tasks?scope=all").json() == []
    assert emp.get("/api/admin/notifications").json()["unread"] >= 1


# --- Team chat -----------------------------------------------------------------------------------


def test_private_groups_and_role_channels_are_hidden(team, as_):
    emp = as_("employee")
    names = {c["name"] for c in emp.get("/api/admin/team/channels").json()}
    assert {"General", "Sales"} <= names and "Management" not in names
    assert "Management" in {c["name"] for c in as_("manager").get("/api/admin/team/channels").json()}
    group = as_("manager").post("/api/admin/team/groups", json={"name": "Deal room", "memberIds": [team["sales"]]}).json()
    assert as_("sales").post(f"/api/admin/team/channels/{group['id']}/messages", json={"body": "Hi @manager"}).status_code == 201
    assert as_("sales2").get(f"/api/admin/team/channels/{group['id']}/messages").status_code == 404
    assert as_("sales2").post(f"/api/admin/team/channels/{group['id']}/messages", json={"body": "let me in"}).status_code == 404
    assert as_("sales2").get("/api/admin/team/search?q=Hi").json() == []
    assert as_("manager").get("/api/admin/badges").json()["chat"] == 1


# --- Support -------------------------------------------------------------------------------------


def test_support_assignment_and_status_flow(team, as_):
    with SessionLocal() as db:
        db.add(Conversation(token_hash="y" * 64, customer_name="Ugi", customer_email="ugi@example.com"))
        db.commit()
        conversation_id = db.query(Conversation).filter_by(customer_email="ugi@example.com").one().id
    support = as_("support")
    tickets = support.get("/api/admin/support/tickets").json()
    assert tickets[0]["status"] == "new"
    assert support.patch(f"/api/admin/support/tickets/{conversation_id}", json={"assigneeId": team["admin"]}).status_code == 403
    assert support.patch(f"/api/admin/support/tickets/{conversation_id}", json={"assigneeId": team["support"], "labels": ["Visa"]}).status_code == 200
    assert support.post(f"/api/admin/support/tickets/{conversation_id}/reply", json={"body": "Hello Ugi!"}).status_code == 201
    ticket = support.get("/api/admin/support/tickets").json()[0]
    assert ticket["status"] == "waiting_customer" and ticket["labels"] == ["visa"] and ticket["aiEnabled"] is False
    assert support.post(f"/api/admin/support/tickets/{conversation_id}/notes", json={"body": "Internal only"}).status_code == 201


# --- Audit ---------------------------------------------------------------------------------------


def test_audit_log_is_read_only_and_scoped(team, as_):
    as_("manager").post("/api/admin/crm/leads", json={"name": "Audit me"})
    full = as_("owner").get("/api/admin/audit").json()
    assert any(e["action"] == "lead.create" for e in full)
    own = as_("employee").get("/api/admin/audit").json()
    assert own and all(e["actor"]["id"] == team["employee"] for e in own) and all(e["ip"] is None for e in own)
    entry = full[0]["id"]
    for method in ("delete", "patch", "put"):
        assert getattr(as_("owner"), method)(f"/api/admin/audit/{entry}").status_code in (404, 405)


# --- AI ------------------------------------------------------------------------------------------


def test_ai_is_off_until_configured(team, as_):
    status = as_("employee").get("/api/admin/ai/status").json()
    assert status["enabled"] is False and "HUB_AI_ENABLED" in status["message"]
    assert as_("employee").post("/api/admin/ai/chat", json={"messages": [{"role": "user", "content": "hi"}]}).status_code == 503


def test_ai_tools_respect_permissions_and_actions_need_confirmation(team, as_, monkeypatch):
    from app import hub_ai
    from app.hub_ai import ProviderTurn, ToolCall

    seen_tools: list[set[str]] = []

    class FakeProvider:
        name, configured = "fake", True

        def __init__(self, plan):
            self.plan = list(plan)

        def turn(self, system, messages, tools):
            seen_tools.append({t["name"] for t in tools})
            return self.plan.pop(0)

        def tool_results_message(self, results):
            return {"role": "user", "content": [{"type": "tool_result", "tool_use_id": c.id, "content": out} for c, out, _ in results]}

    plan = [
        # The model tries a tool the employee isn't offered: it must be refused at run time too.
        ProviderTurn(tool_calls=[ToolCall("1", "get_open_support_conversations", {})], raw_assistant=[], stop="tool"),
        ProviderTurn(tool_calls=[ToolCall("2", "propose_create_task", {"title": "Follow up with Ugi"})], raw_assistant=[], stop="tool"),
        ProviderTurn(text="I've suggested a task for you to confirm."),
    ]
    monkeypatch.setattr(hub_ai, "provider_status", lambda: (hub_ai.AiStatus(True, "fake", True, None, "ok"), FakeProvider(plan)))
    monkeypatch.setattr("app.routers.hub_ai.provider_status", hub_ai.provider_status)
    sales = as_("sales")
    r = sales.post("/api/admin/ai/chat", json={"messages": [{"role": "user", "content": "What orders need attention?"}]})
    assert r.status_code == 200, r.text
    body = r.json()
    assert "get_open_support_conversations" not in seen_tools[0]  # not offered…
    assert body["toolsUsed"] == ["propose_create_task"]  # …and refused when called anyway
    action = body["actions"][0]
    assert action["status"] == "pending"
    assert sales.get("/api/admin/tasks").json() == []  # nothing created yet
    # Only the person it was proposed to can confirm it.
    assert as_("sales2").post(f"/api/admin/ai/actions/{action['id']}/confirm").status_code == 404
    assert sales.post(f"/api/admin/ai/actions/{action['id']}/confirm").json()["status"] == "done"
    assert [t["title"] for t in sales.get("/api/admin/tasks").json()] == ["Follow up with Ugi"]
    assert sales.post(f"/api/admin/ai/actions/{action['id']}/confirm").status_code == 409


def test_employee_is_not_offered_tools_beyond_their_permissions(team):
    from app.hub_ai import tools_for
    from app.rbac import load_staff

    with SessionLocal() as db:
        names = {t.name for t in tools_for(load_staff(db, db.get(AdminUser, team["employee"])))}
        assert "get_orders_needing_attention" not in names and "get_open_support_conversations" not in names
        assert "get_my_tasks" in names
