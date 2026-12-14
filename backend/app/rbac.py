"""Role-based access control for the Business Hub.

Permissions are "<category>.<action>" strings. A role is a default set of permissions; on top of it
each person can have individual grants or revokes (StaffPermissionOverride). Every hub endpoint
declares what it needs with `require(...)`, and record-level scope (e.g. "only my leads") is checked
in the endpoint with the helpers below. The frontend only *hides* what you can't use; the server decides.

Owner protection: the owner always holds every permission (overrides can't remove any), and nobody
else can change, suspend or remove the owner, assign the owner role, or transfer ownership.
"""

from dataclasses import dataclass, field
from datetime import UTC, datetime, timedelta

from fastapi import Depends, HTTPException, Request, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db import get_db
from app.hub_models import StaffPermissionOverride, StaffProfile, StaffStatus
from app.models import AdminUser
from app.security import get_current_admin

ACTIONS = ("view", "create", "edit", "delete", "manage", "export", "approve")

# Which actions mean something for each category (keeps the permission editor honest).
CATALOG: dict[str, tuple[str, ...]] = {
    "users": ("view", "manage"),  # account security: sessions, password resets, suspensions
    "employees": ("view", "create", "edit", "delete", "manage"),
    "customers": ("view", "create", "edit", "delete", "export", "manage"),
    "leads": ("view", "create", "edit", "delete", "export", "manage"),
    "crm": ("view", "manage"),
    "orders": ("view", "edit", "approve", "export", "manage"),
    "products": ("view", "edit"),  # edit = change tour and course prices
    "inventory": ("view",),
    "tasks": ("view", "create", "edit", "delete", "manage"),
    "chats": ("view", "create", "manage"),
    "support": ("view", "edit", "manage"),
    "reports": ("view", "export"),
    "financial": ("view", "edit"),
    "settings": ("view", "manage"),
    "audit": ("view",),
    "ai": ("use",),
    "education": ("view", "approve", "manage"),  # STEPPEUM Learn orders, payments, enrollments
    # Learn & Win campaign. Status changes, launch-gate approvals and exam approvals are additionally
    # OWNER-ONLY (checked in app/routers/campaign.py), so no other role can bypass them.
    "campaign": ("view", "manage", "judge"),
    "journeys": ("view", "edit", "manage"),  # custom journeys; manage = places, routes and planning rules
    "suppliers": ("view", "manage"),  # suppliers, vehicles and availability
    "pricing": ("view", "manage"),  # supplier costs, margins and rates (commercially sensitive)
    "system": ("manage",),
}
ALL_PERMISSIONS: frozenset[str] = frozenset(f"{c}.{a}" for c, actions in CATALOG.items() for a in actions)


def _p(*names: str) -> frozenset[str]:
    out = set()
    for name in names:
        category, _, action = name.partition(".")
        out |= {f"{category}.{a}" for a in CATALOG[category]} if action == "*" else {name}
    unknown = out - ALL_PERMISSIONS
    assert not unknown, unknown
    return frozenset(out)


@dataclass(frozen=True)
class Role:
    key: str
    label: str
    rank: int
    description: str
    permissions: frozenset[str]


ROLES: dict[str, Role] = {
    r.key: r
    for r in [
        Role("owner", "Owner", 100, "Full control of STEPPEUM, including owner-only security controls.", ALL_PERMISSIONS),
        Role(
            "administrator",
            "Administrator",
            80,
            "Runs day-to-day operations, staff and business data. Cannot touch the owner or ownership.",
            ALL_PERMISSIONS,
        ),
        Role(
            "manager",
            "Manager",
            60,
            "Leads a team: assigns work, manages customers, leads and orders, sees team reports.",
            _p(
                "employees.view", "customers.view", "customers.create", "customers.edit", "customers.export",
                "leads.view", "leads.create", "leads.edit", "leads.manage", "leads.export", "crm.view",
                "orders.view", "orders.edit", "products.view", "products.edit", "inventory.view",
                "tasks.view", "tasks.create", "tasks.edit", "chats.*", "support.view", "support.edit",
                "reports.view", "ai.use", "journeys.view", "journeys.edit", "suppliers.view",
            ),
        ),
        Role(
            "sales",
            "Sales",
            40,
            "Works leads and customers through the pipeline and follows up.",
            _p(
                "customers.view", "customers.create", "customers.edit", "leads.view", "leads.create", "leads.edit",
                "crm.view", "orders.view", "products.view", "inventory.view",
                "tasks.view", "tasks.create", "tasks.edit", "chats.view", "chats.create", "ai.use", "journeys.view",
            ),
        ),
        Role(
            "support",
            "Customer support",
            40,
            "Answers customer conversations, updates and escalates tickets.",
            _p(
                "support.view", "support.edit", "customers.view", "orders.view", "products.view",
                "tasks.view", "tasks.create", "tasks.edit", "chats.view", "chats.create", "ai.use",
            ),
        ),
        Role(
            "employee",
            "Employee",
            20,
            "Sees their own tasks and profile and takes part in team chat.",
            _p("tasks.view", "tasks.edit", "chats.view", "chats.create", "products.view", "ai.use"),
        ),
        # Learn & Win judges: nothing but judging. No account is created for anyone until the owner
        # appoints real judges; judging screens arrive in a later phase.
        Role(
            "judge",
            "Campaign judge",
            10,
            "Scores the campaign videos assigned to them. Sees no customer, order or staff data.",
            _p("campaign.judge"),
        ),
    ]
}
# Staff without a hub profile keep the full access every account had before roles existed.
LEGACY_ROLE = "administrator"


@dataclass
class Staff:
    """The signed-in staff member and what they may do."""

    user: AdminUser
    profile: StaffProfile | None
    role: Role
    permissions: frozenset[str] = field(default_factory=frozenset)

    @property
    def id(self) -> int:
        return self.user.id

    @property
    def is_owner(self) -> bool:
        return self.role.key == "owner"

    @property
    def department(self) -> str | None:
        return self.profile.department if self.profile else None

    def can(self, permission: str) -> bool:
        return permission in self.permissions

    def ensure(self, permission: str) -> None:
        if not self.can(permission):
            raise HTTPException(status.HTTP_403_FORBIDDEN, f"You don't have permission to do this ({permission}).")


def role_of(profile: StaffProfile | None) -> Role:
    if profile is None:
        return ROLES[LEGACY_ROLE]
    return ROLES.get(profile.role, ROLES["employee"])


def effective_permissions(db: Session, user_id: int, role: Role) -> frozenset[str]:
    if role.key == "owner":
        return ALL_PERMISSIONS
    perms = set(role.permissions)
    for override in db.scalars(select(StaffPermissionOverride).where(StaffPermissionOverride.user_id == user_id)):
        if override.permission not in ALL_PERMISSIONS:
            continue
        if override.allowed:
            perms.add(override.permission)
        else:
            perms.discard(override.permission)
    return frozenset(perms)


def load_staff(db: Session, user: AdminUser) -> Staff:
    profile = db.get(StaffProfile, user.id)
    role = role_of(profile)
    return Staff(user=user, profile=profile, role=role, permissions=effective_permissions(db, user.id, role))


_ACTIVE_WRITE_INTERVAL = timedelta(minutes=1)


def get_staff(request: Request, user: AdminUser = Depends(get_current_admin), db: Session = Depends(get_db)) -> Staff:
    staff = load_staff(db, user)
    if staff.profile:
        if staff.profile.status is not StaffStatus.active:
            raise HTTPException(status.HTTP_401_UNAUTHORIZED, "This account is not active.")
        # Presence ("last active"), written at most once a minute.
        now = datetime.now(UTC)
        last = staff.profile.last_active_at
        if last is None or now - _aware(last) > _ACTIVE_WRITE_INTERVAL:
            staff.profile.last_active_at = now
            db.commit()
    request.state.staff = staff
    return staff


def _aware(value: datetime) -> datetime:
    # SQLite returns naive datetimes; everything here is stored in UTC.
    return value if value.tzinfo else value.replace(tzinfo=UTC)


def require(*permissions: str):
    """FastAPI dependency: the signed-in staff member must hold every listed permission."""
    for permission in permissions:
        assert permission in ALL_PERMISSIONS, permission

    def dependency(staff: Staff = Depends(get_staff)) -> Staff:
        for permission in permissions:
            staff.ensure(permission)
        return staff

    return dependency


# --- Managing other people ------------------------------------------------------------------------


def can_manage(actor: Staff, target_role: Role, target_id: int) -> bool:
    """Whether `actor` may change someone with `target_role`. Never yourself through these paths,
    never the owner unless you are the owner, and otherwise only people ranked strictly below you."""
    if target_id == actor.id:
        return False
    if target_role.key == "owner":
        return False
    if actor.is_owner:
        return True
    return target_role.rank < actor.role.rank


def ensure_can_manage(actor: Staff, target_role: Role, target_id: int) -> None:
    if not can_manage(actor, target_role, target_id):
        if target_role.key == "owner":
            raise HTTPException(status.HTTP_403_FORBIDDEN, "Only the owner can change the owner's account.")
        raise HTTPException(status.HTTP_403_FORBIDDEN, "You can only manage people below your own role.")


def assignable_roles(actor: Staff) -> list[Role]:
    """Roles the actor may give someone: never owner (that is a transfer), and only below their own rank
    unless they are the owner."""
    return [
        r for r in ROLES.values() if r.key != "owner" and (actor.is_owner or r.rank < actor.role.rank)
    ]


def ensure_can_assign_role(actor: Staff, role_key: str) -> Role:
    role = ROLES.get(role_key)
    if role is None:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, "Unknown role.")
    if role not in assignable_roles(actor):
        raise HTTPException(status.HTTP_403_FORBIDDEN, f"You can't assign the {role.label} role.")
    return role


def ensure_can_grant(actor: Staff, permission: str) -> None:
    """No privilege escalation: you can only grant permissions you hold yourself."""
    if permission not in ALL_PERMISSIONS:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, f"Unknown permission {permission}.")
    if not actor.can(permission):
        raise HTTPException(status.HTTP_403_FORBIDDEN, f"You can't grant {permission}: you don't hold it yourself.")
