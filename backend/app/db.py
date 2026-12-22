from collections.abc import Iterator

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

from app.config import get_settings

settings = get_settings()


def _sqlalchemy_url(url: str) -> str:
    """Hosted Postgres (e.g. Neon on Vercel) hands out `postgres://` or `postgresql://` URLs,
    which SQLAlchemy maps to psycopg2. This project ships psycopg 3, so name that driver."""
    for prefix in ("postgres://", "postgresql://"):
        if url.startswith(prefix):
            return "postgresql+psycopg://" + url[len(prefix):]
    return url


def _connect_args(url: str) -> dict:
    # SQLite connections are shared across FastAPI's threadpool.
    if url.startswith("sqlite"):
        return {"check_same_thread": False}
    # A transaction-mode pooler (Supabase/Supavisor on port 6543) cannot keep prepared statements.
    if ":6543" in url:
        return {"prepare_threshold": None}
    return {}


engine = create_engine(
    _sqlalchemy_url(settings.database_url),
    connect_args=_connect_args(settings.database_url),
    pool_pre_ping=True,
)
SessionLocal = sessionmaker(bind=engine, autoflush=False, expire_on_commit=False)


class Base(DeclarativeBase):
    pass


def get_db() -> Iterator[Session]:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
