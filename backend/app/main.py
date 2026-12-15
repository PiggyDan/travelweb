import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI

from app.config import DEV_SECRET_KEY, get_settings
from app.db import Base, SessionLocal, engine
from app import hub_models  # noqa: F401  (registers the hub tables for create_all)
from app import auth_models  # noqa: F401  (registers the auth_* tables for create_all)
from app import learn_models  # noqa: F401  (registers the learn_* tables for create_all)
from app.campaign import models as campaign_models  # noqa: F401  (registers the campaign_* tables for create_all)
from app import prices  # registers catalog_prices for create_all; price routers
from app import shop  # registers the shop_* tables for create_all; store routers
from app.tour_catalog import models as tour_catalog_models  # noqa: F401  (registers the tc_* tables for create_all)
from app.journey import models as journey_models  # noqa: F401  (registers the jb_* tables for create_all)
from app.routers import admin, campaign, hub_ai, hub_crm, hub_ops, hub_staff, hub_learn, hub_work, journey, learn, learn_card, marketplace, public, tour_catalog


@asynccontextmanager
async def lifespan(_: FastAPI):
    settings = get_settings()
    if settings.cookie_secure and settings.secret_key == DEV_SECRET_KEY:
        raise RuntimeError("Set SECRET_KEY to a long random value before running in production.")
    # Creates missing tables on start-up. Introduce Alembic migrations before
    # changing columns on a database that already holds real data.
    Base.metadata.create_all(engine)
    if settings.journey_owner_rates_autoload:
        _load_owner_rates()
    _refresh_tour_photos()
    yield


def _load_owner_rates() -> None:
    """The owner's standard Journey Builder prices, if not loaded yet. Never blocks start-up."""
    from app.journey.seed import load_owner_rates, load_self_drive_fleet

    try:
        with SessionLocal() as db:
            if load_owner_rates(db)["loaded"]:
                log.info("Loaded the owner's standard journey prices")
            if load_self_drive_fleet(db)["loaded"]:
                log.info("Loaded the owner's self-drive fleet")
            db.commit()
    except Exception:  # noqa: BLE001
        log.exception("Could not load the owner's standard journey prices")


def _refresh_tour_photos() -> None:
    """Newer photos for catalogue tours that still show their original ones. Never blocks start-up."""
    from app.tour_catalog.seed import refresh_photos

    try:
        with SessionLocal() as db:
            if n := refresh_photos(db):
                log.info("Updated the photos of %d catalogue tours", n)
    except Exception:  # noqa: BLE001
        log.exception("Could not update the catalogue tour photos")


log = logging.getLogger(__name__)

app = FastAPI(title="Eternal Sky Tour API", version="1.0.0", lifespan=lifespan)

app.include_router(public.router)
app.include_router(admin.auth_router)
app.include_router(admin.router)
app.include_router(marketplace.public_router)
app.include_router(marketplace.admin_router)
app.include_router(hub_staff.router)
app.include_router(hub_staff.public_router)
app.include_router(hub_crm.router)
app.include_router(hub_ops.router)
app.include_router(hub_work.router)
app.include_router(hub_ai.router)
app.include_router(learn.router)
app.include_router(learn_card.router)
app.include_router(prices.public_router)
app.include_router(prices.router)
app.include_router(shop.public_router)
app.include_router(shop.router)
app.include_router(hub_learn.router)
app.include_router(campaign.student_router)
app.include_router(campaign.hub_router)
app.include_router(tour_catalog.public_router)
app.include_router(tour_catalog.router)
app.include_router(journey.public_router)
app.include_router(journey.router)


@app.get("/api/health", tags=["meta"])
def health() -> dict[str, str]:
    return {"status": "ok"}
