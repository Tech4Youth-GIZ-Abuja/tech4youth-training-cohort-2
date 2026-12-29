"""CLI entrypoint for the SupplyChain AI Vendor Scraper & Outreach Agent."""

from __future__ import annotations

import argparse
import sys

from src.config import Settings
from src.outreach_agent import run_outreach
from src.scraper import run_scraper
from src.sheets_client import SheetsClient


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description="SupplyChain AI Vendor Scraper & Outreach Pipeline"
    )
    parser.add_argument(
        "stage",
        choices=["scrape", "outreach", "all", "fix-phones"],
        help="Which pipeline stage to run.",
    )
    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    settings = Settings.from_env()

    if args.stage == "fix-phones":
        sheets = SheetsClient(
            service_account_file=settings.google_service_account_file,
            sheet_name=settings.google_sheet_name,
            sheet_id=settings.google_sheet_id,
        )
        count = sheets.fix_phone_errors()
        print(f"[sheets] Fixed {count} phone cell(s) in {sheets.url}")
        return 0

    if args.stage in {"scrape", "all"}:
        run_scraper(settings)

    if args.stage in {"outreach", "all"}:
        run_outreach(settings)

    return 0


if __name__ == "__main__":
    sys.exit(main())
