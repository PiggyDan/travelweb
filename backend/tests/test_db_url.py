from app.db import _sqlalchemy_url


def test_hosted_postgres_urls_use_psycopg3():
    assert _sqlalchemy_url("postgres://u:p@host/db?sslmode=require") == "postgresql+psycopg://u:p@host/db?sslmode=require"
    assert _sqlalchemy_url("postgresql://u:p@host/db") == "postgresql+psycopg://u:p@host/db"


def test_explicit_drivers_and_sqlite_are_left_alone():
    assert _sqlalchemy_url("postgresql+psycopg://u:p@host/db") == "postgresql+psycopg://u:p@host/db"
    assert _sqlalchemy_url("sqlite:///./eternal_sky.db") == "sqlite:///./eternal_sky.db"
