from collections.abc import Iterator

from sqlalchemy import create_engine
from sqlalchemy.pool import NullPool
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


# Behind a transaction-mode pooler the pooler does the pooling: each serverless instance opens a
# connection per session and hands it straight back, so instances never sit on the pooler's slots.
_pooled_externally = ":6543" in settings.database_url

engine = create_engine(
    _sqlalchemy_url(settings.database_url),
    connect_args=_connect_args(settings.database_url),
    **({"poolclass": NullPool} if _pooled_externally else {"pool_pre_ping": True}),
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
