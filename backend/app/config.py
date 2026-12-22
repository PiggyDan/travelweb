from functools import lru_cache

from pydantic import AliasChoices, Field
from pydantic_settings import BaseSettings, SettingsConfigDict


DEV_SECRET_KEY = "dev-only-insecure-secret-change-me-before-deploying"


class Settings(BaseSettings):
    """Runtime configuration, read from environment variables or `backend/.env`."""

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    # SQLite keeps local development dependency-free. In production use Postgres:
    #   postgresql+psycopg://user:password@host:5432/eternal_sky
    # SUPABASE_DATABASE_URL wins when set (the 2026-12 move off the over-quota Neon free plan);
    # otherwise DATABASE_URL, which Vercel's Neon integration manages. Remove it to switch back.
    database_url: str = Field(
        default="sqlite:///./eternal_sky.db",
        validation_alias=AliasChoices("SUPABASE_DATABASE_URL", "DATABASE_URL"),
    )

    # Signs admin session tokens. MUST be set to a long random value in production.
    secret_key: str = DEV_SECRET_KEY
    admin_session_hours: int = 12

    # Set true when the site is served over HTTPS so cookies are marked Secure.
    cookie_secure: bool = False

    # How long a visitor's chat stays linked to their browser.
    chat_cookie_days: int = 180

    # --- AI chat assistant ---
    assistant_enabled: bool = True
    # Optional here: the Anthropic SDK also reads ANTHROPIC_API_KEY from the environment.
    anthropic_api_key: str | None = None
    assistant_model: str = "claude-opus-5-5"
    # Where the website runs; the assistant reads the tour catalog from {site_url}/catalog.json.
    site_url: str = "http://127.0.0.1:3000"

    # --- Business Hub internal assistant (app/hub_ai.py) ---
    # Off by default: no AI calls (and no cost) until the owner switches it on.
    hub_ai_enabled: bool = False
    # "anthropic" (Claude), or "mock" for a labelled development stub that never calls an API.
    hub_ai_provider: str = "anthropic"
    hub_ai_model: str = "claude-opus-5-5"

    # --- Email (app/mailer.py, Brevo transactional API) ---
    # Without a key nothing is sent: login alerts and reset emails are skipped (and logged), and
    # emailed sign-in codes stay off however `admin_email_2fa` is set, so nobody is locked out.
    brevo_api_key: str | None = None
    mail_from_email: str = "no-reply@steppeum.com"
    mail_from_name: str = "STEPPEUM"
    # Staff sign-in needs a 6-digit code emailed to the account's address. Switch on only once
    # email delivery is confirmed working (every staff account needs a real, reachable address).
    admin_email_2fa: bool = False

    # --- STEPPEUM Learn (app/routers/learn.py) ---
    learn_site_url: str = "http://127.0.0.1:3001"
    student_session_days: int = 30
    # Bank accounts for manual transfers. Set ONLY from verified details, as environment variables
    # (never in git). A currency is offered at checkout only once its account number/IBAN is set.
    learn_bank_usd_name: str | None = None
    learn_bank_usd_iban: str | None = None
    learn_bank_usd_holder: str | None = None
    learn_bank_usd_swift: str | None = None
    learn_bank_mnt_name: str | None = None
    learn_bank_mnt_account: str | None = None
    learn_bank_mnt_iban: str | None = None
    learn_bank_mnt_holder: str | None = None
    # Card payments through Polar (app/polar.py). Offered only when BOTH are set.
    polar_access_token: str | None = None
    polar_webhook_secret: str | None = None
    polar_api_url: str = "https://api.polar.sh/v1"
    # Tögrög prices follow the Bank of Mongolia's official USD rate (app/fx.py). Off = the fixed ₮ prices.
    fx_live: bool = True
    fx_url: str = "https://www.mongolbank.mn/mn/currency-rate-movement/data"

    # --- Learn & Win campaign (app/campaign/) ---
    # Hard kill switch: while false, NO campaign can move to ENROLLMENT_OPEN, whatever is approved in the
    # database. Set it to true only on the owner's explicit instruction to activate a campaign.
    campaign_enrollment_activation: bool = False
    # LOCAL DEVELOPMENT ONLY: lets the owner view a DRAFT campaign's public page and tracker. It only shows
    # pages (entries, exams and uploads stay refused) and is ignored whenever COOKIE_SECURE is true (production).
    campaign_local_preview: bool = False
    # Cloudflare R2 private bucket for campaign videos. Unset = uploads impossible.
    campaign_r2_account_id: str | None = None
    campaign_r2_access_key_id: str | None = None
    campaign_r2_secret_access_key: str | None = None
    campaign_r2_bucket: str | None = None
    campaign_upload_url_ttl: int = 900  # seconds a browser has to start its PUT
    campaign_view_url_ttl: int = 300  # seconds a reviewer's signed view link works
    # --- Tour catalogue (app/routers/tour_catalog.py) ---
    # LOCAL DEVELOPMENT ONLY: show draft tours on the public pages. Ignored whenever COOKIE_SECURE is true.
    catalog_local_preview: bool = False
    # --- Journey Builder (app/routers/journey.py) ---
    # Show "[DEV]" placeholder prices in the public builder. For the LOCAL preview only: leave it off in
    # production, where placeholder prices are withheld and shown as "on request".
    journey_dev_prices_public: bool = False
    # Public request limits per visitor network (and per email for submissions). 429 when exceeded.
    journey_plan_per_minute: int = 40
    journey_submit_per_ip_per_hour: int = 6
    journey_submit_per_email_per_hour: int = 3
    # Self-drive in the public builder (owner asked for it, 15 Dec 2026). Until self-drive rates are entered
    # the vehicle is priced on request, never with the with-driver rate. False: self-drive requests get 422.
    journey_self_drive_available: bool = True
    # Load the owner's standard prices (app.journey.seed.load_owner_rates) at start-up if they are missing.
    # Runs once: it never changes rates that already exist.
    journey_owner_rates_autoload: bool = True

    @property
    def mail_enabled(self) -> bool:
        return bool(self.brevo_api_key)


@lru_cache
def get_settings() -> Settings:
    return Settings()
