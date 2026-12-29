"""Application configuration loaded from environment variables."""

from __future__ import annotations

import os
from dataclasses import dataclass
from dotenv import load_dotenv


def _as_bool(value: str | None, default: bool = False) -> bool:
    if value is None:
        return default
    return value.strip().lower() in {"1", "true", "yes", "on"}


@dataclass(frozen=True)
class Settings:
    """Runtime settings for scraping, Sheets, Gemini, and Gmail SMTP."""

    gemini_api_key: str
    gemini_model: str
    firecrawl_api_key: str
    search_query: str
    scrape_limit: int
    supplier_name: str
    supplier_offer: str
    google_service_account_file: str
    google_sheet_name: str
    google_sheet_id: str
    gmail_sender_email: str
    gmail_app_password: str
    closer_email: str
    dry_run: bool
    test_recipient_email: str
    demo_flag: str

    @classmethod
    def from_env(cls) -> "Settings":
        """Load settings from `.env` and process environment."""
        load_dotenv()
        return cls(
            gemini_api_key=os.getenv("GEMINI_API_KEY", "").strip(),
            gemini_model=os.getenv("GEMINI_MODEL", "gemini-2.5-flash").strip(),
            firecrawl_api_key=os.getenv("FIRECRAWL_API_KEY", "").strip(),
            search_query=os.getenv(
                "SEARCH_QUERY",
                "Nigerian hair vendors wigs human hair wholesale Lagos Abuja",
            ).strip(),
            scrape_limit=int(os.getenv("SCRAPE_LIMIT", "10")),
            supplier_name=os.getenv("SUPPLIER_NAME", "Your Supplier Brand").strip(),
            supplier_offer=os.getenv(
                "SUPPLIER_OFFER",
                "Wholesale raw & virgin human hair bundles and wigs with reliable supply",
            ).strip(),
            google_service_account_file=os.getenv(
                "GOOGLE_SERVICE_ACCOUNT_FILE", "service_account.json"
            ).strip(),
            google_sheet_name=os.getenv(
                "GOOGLE_SHEET_NAME", "Nigeria Hair Vendor Leads"
            ).strip(),
            google_sheet_id=os.getenv("GOOGLE_SHEET_ID", "").strip(),
            gmail_sender_email=os.getenv("GMAIL_SENDER_EMAIL", "").strip(),
            gmail_app_password=os.getenv("GMAIL_APP_PASSWORD", "").strip(),
            closer_email=os.getenv("CLOSER_EMAIL", "").strip(),
            dry_run=_as_bool(os.getenv("DRY_RUN"), default=True),
            test_recipient_email=os.getenv("TEST_RECIPIENT_EMAIL", "").strip(),
            demo_flag=os.getenv("DEMO_FLAG", "DEMO_SIMULATION").strip(),
        )
