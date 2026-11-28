"""Staff account management.

    python -m app.cli create-admin --email you@example.com --name "Your Name"
    python -m app.cli set-owner --email dolgion

`set-owner` makes an existing account the Business Hub owner (full, protected control). It refuses
if someone else already owns the hub; ownership then moves only through the owner's own
"Transfer ownership" action in the hub.

The password is prompted for (never passed on the command line). Running it
again for an existing email resets that account's password.
"""

import argparse
import getpass
import sys

from sqlalchemy import func, select

from app.db import Base, SessionLocal, engine
from app.models import AdminUser
from app.security import hash_password


def set_owner(identifier: str) -> None:
    from app import hub_models  # noqa: F401
    from app.hub_models import StaffProfile, StaffStatus

    Base.metadata.create_all(engine)
    with SessionLocal() as db:
        admin = db.scalar(select(AdminUser).where(func.lower(AdminUser.email) == identifier.lower()))
        if admin is None:
            profile = db.scalar(select(StaffProfile).where(func.lower(StaffProfile.username) == identifier.lower()))
            admin = db.get(AdminUser, profile.user_id) if profile else None
        if admin is None:
            sys.exit(f"No account with email or username {identifier!r}.")
        current = db.scalar(select(StaffProfile).where(StaffProfile.role == "owner"))
        if current and current.user_id != admin.id:
            sys.exit("The hub already has an owner. Use Transfer ownership in the hub instead.")
        profile = db.get(StaffProfile, admin.id)
        if profile is None:
            profile = StaffProfile(user_id=admin.id, muted_notifications=[])
            db.add(profile)
        profile.role, profile.status = "owner", StaffStatus.active
        if not profile.username and "@" not in admin.email:
            profile.username = admin.email.lower()
        db.commit()
    print(f"{admin.name} ({admin.email}) is now the owner.")


def create_admin(email: str, name: str) -> None:
    password = getpass.getpass("Password (min. 10 characters): ")
    if len(password) < 10:
        sys.exit("Password must be at least 10 characters.")
    if getpass.getpass("Repeat password: ") != password:
        sys.exit("Passwords do not match.")

    Base.metadata.create_all(engine)
    with SessionLocal() as db:
        admin = db.scalar(select(AdminUser).where(func.lower(AdminUser.email) == email.lower()))
        if admin:
            admin.password_hash = hash_password(password)
            admin.name = name
            action = "Updated"
        else:
            db.add(AdminUser(email=email.lower(), name=name, password_hash=hash_password(password)))
            action = "Created"
        db.commit()
    print(f"{action} admin {email}.")


def main() -> None:
    parser = argparse.ArgumentParser(prog="python -m app.cli")
    commands = parser.add_subparsers(dest="command", required=True)
    create = commands.add_parser("create-admin", help="Create an admin, or reset an existing admin's password")
    create.add_argument("--email", required=True)
    create.add_argument("--name", required=True)
    owner = commands.add_parser("set-owner", help="Make an existing account the Business Hub owner")
    owner.add_argument("--email", required=True, help="Email or hub username")
    args = parser.parse_args()
    if args.command == "create-admin":
        create_admin(args.email, args.name)
    elif args.command == "set-owner":
        set_owner(args.email)


if __name__ == "__main__":
    main()
