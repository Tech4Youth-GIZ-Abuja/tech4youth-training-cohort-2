"""Google Sheets client for storing, reading, and updating vendor leads."""

from __future__ import annotations

from datetime import datetime, timezone
from typing import Any, Dict, List, Optional

import gspread
from google.oauth2.service_account import Credentials

from src.schemas import VendorLead

SCOPES = [
    "https://www.googleapis.com/auth/spreadsheets",
    "https://www.googleapis.com/auth/drive",
]

HEADERS = [
    "Lead_ID",
    "Name",
    "City",
    "Website",
    "Instagram",
    "Facebook",
    "Email",
    "Phone",
    "Notes",
    "Source_URL",
    "Demo_Flag",
    "Outreach_Status",
    "Lead_Stage",
    "AI_Summary",
    "Last_Updated",
]


def sanitize_phone_for_sheet(phone: str) -> str:
    """Prevent Google Sheets from treating leading '+' phone numbers as formulas."""
    cleaned = (phone or "").strip()
    if cleaned.startswith("+"):
        return f"'{cleaned}"
    return cleaned


class SheetsClient:
    """Wrapper around gspread for the vendor leads spreadsheet."""

    def __init__(
        self,
        service_account_file: str,
        sheet_name: str,
        sheet_id: str = "",
    ) -> None:
        creds = Credentials.from_service_account_file(
            service_account_file, scopes=SCOPES
        )
        self._gc = gspread.authorize(creds)
        self.sheet_name = sheet_name
        self.spreadsheet = self._open_or_create(sheet_id, sheet_name)
        self.worksheet = self.spreadsheet.sheet1
        self._ensure_headers()

    def _open_or_create(self, sheet_id: str, sheet_name: str) -> gspread.Spreadsheet:
        if sheet_id:
            return self._gc.open_by_key(sheet_id)
        try:
            return self._gc.open(sheet_name)
        except gspread.SpreadsheetNotFound:
            timestamp = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M")
            return self._gc.create(f"{sheet_name} - {timestamp}")

    def _ensure_headers(self) -> None:
        existing = self.worksheet.row_values(1)
        if existing != HEADERS:
            self.worksheet.update("A1", [HEADERS], value_input_option="USER_ENTERED")

    @property
    def url(self) -> str:
        """Return the shareable URL of the Google Spreadsheet."""
        return self.spreadsheet.url

    def get_all_rows(self) -> List[Dict[str, Any]]:
        """Return all rows as dictionaries keyed by header name, with `_row_number`."""
        records = self.worksheet.get_all_records()
        for idx, row in enumerate(records, start=2):
            row["_row_number"] = idx
        return records

    def get_pending_leads(self) -> List[Dict[str, Any]]:
        """Return rows whose Outreach_Status is Pending (or blank)."""
        rows = self.get_all_rows()
        return [
            r
            for r in rows
            if str(r.get("Outreach_Status", "")).strip().lower() in {"", "pending"}
        ]

    def upsert_leads(
        self, leads: List[VendorLead], demo_flag: str = "DEMO_SIMULATION"
    ) -> int:
        """Insert new vendor leads or update existing ones matched by Name or Email."""
        existing_rows = self.get_all_rows()
        by_key: Dict[str, int] = {}
        for row in existing_rows:
            name_key = str(row.get("Name", "")).strip().lower()
            if name_key:
                by_key[name_key] = row["_row_number"]

        next_index = len(existing_rows) + 1
        now = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
        written = 0

        for lead in leads:
            key = lead.name.strip().lower()
            if not key:
                continue

            if key in by_key:
                row_num = by_key[key]
                existing = next(
                    r for r in existing_rows if r["_row_number"] == row_num
                )
                lead_id = existing.get("Lead_ID") or f"NG-{row_num - 1:03d}"
                outreach_status = existing.get("Outreach_Status") or "Pending"
                lead_stage = existing.get("Lead_Stage") or ""
                ai_summary = existing.get("AI_Summary") or ""
            else:
                lead_id = f"NG-{next_index:03d}"
                next_index += 1
                row_num = None
                outreach_status = "Pending"
                lead_stage = ""
                ai_summary = ""

            row_values = [
                lead_id,
                lead.name.strip(),
                lead.city.strip(),
                lead.website.strip(),
                lead.instagram.strip(),
                lead.facebook.strip(),
                lead.email.strip(),
                sanitize_phone_for_sheet(lead.phone),
                lead.notes.strip(),
                lead.source_url.strip(),
                demo_flag,
                outreach_status,
                lead_stage,
                ai_summary,
                now,
            ]

            if row_num is not None:
                self.worksheet.update(
                    f"A{row_num}", [row_values], value_input_option="USER_ENTERED"
                )
            else:
                self.worksheet.append_row(row_values, value_input_option="USER_ENTERED")
                by_key[key] = len(existing_rows) + written + 2
            written += 1

        return written

    def update_lead_outreach(
        self,
        row_number: int,
        outreach_status: str,
        lead_stage: str,
        ai_summary: str,
    ) -> None:
        """Update outreach columns for a single lead row."""
        now = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
        # Columns L, M, N, O correspond to Outreach_Status, Lead_Stage, AI_Summary, Last_Updated
        self.worksheet.update(
            f"L{row_number}:O{row_number}",
            [[outreach_status, lead_stage, ai_summary, now]],
            value_input_option="USER_ENTERED",
        )

    def fix_phone_errors(self) -> int:
        """Rewrite formula-treated phone cells (e.g. =+234...) as plain text."""
        raw_col = self.worksheet.get("H2:H", value_render_option="FORMULA")
        fixed = 0
        for offset, row in enumerate(raw_col, start=2):
            if not row:
                continue
            val = str(row[0]).strip()
            if val.startswith("=+"):
                clean = val[1:]
            elif val.startswith("+"):
                clean = val
            else:
                continue
            self.worksheet.update(
                f"H{offset}", [[clean]], value_input_option="RAW"
            )
            fixed += 1
        return fixed
