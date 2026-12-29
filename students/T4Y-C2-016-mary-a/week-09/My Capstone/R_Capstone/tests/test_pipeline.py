"""Unit tests for schemas, phone sanitization, Safe Send Gate, and outreach flow."""

from __future__ import annotations

from unittest.mock import MagicMock

from src.config import Settings
from src.outreach_agent import process_lead_row, resolve_outreach_recipient
from src.schemas import LeadStage, OutreachDecision
from src.scraper import _extract_search_items
from src.sheets_client import sanitize_phone_for_sheet


def _make_settings(**overrides) -> Settings:
    defaults = dict(
        gemini_api_key="test-key",
        gemini_model="gemini-2.5-flash",
        firecrawl_api_key="test-fc",
        search_query="test",
        scrape_limit=5,
        supplier_name="Test Supplier",
        supplier_offer="Wholesale hair",
        google_service_account_file="service_account.json",
        google_sheet_name="Test Sheet",
        google_sheet_id="",
        gmail_sender_email="sender@example.com",
        gmail_app_password="app-password",
        closer_email="closer@example.com",
        dry_run=True,
        test_recipient_email="",
        demo_flag="DEMO_SIMULATION",
    )
    defaults.update(overrides)
    return Settings(**defaults)


def test_sanitize_phone_prevents_formula_error() -> None:
    assert sanitize_phone_for_sheet("+2348117358419") == "'+2348117358419"
    assert sanitize_phone_for_sheet("0803 384 5944") == "0803 384 5944"
    assert sanitize_phone_for_sheet("") == ""


def test_safe_send_gate_respects_dry_run_and_test_inbox() -> None:
    dry = _make_settings(dry_run=True, test_recipient_email="")
    assert resolve_outreach_recipient("vendor@shop.com", dry) is None

    dry_with_test = _make_settings(dry_run=True, test_recipient_email="me@test.com")
    assert resolve_outreach_recipient("vendor@shop.com", dry_with_test) == "me@test.com"

    live = _make_settings(dry_run=False)
    assert resolve_outreach_recipient("vendor@shop.com", live) == "vendor@shop.com"
    assert resolve_outreach_recipient("invalid-email", live) is None


def test_process_lead_row_hot_conversion_sends_and_alerts() -> None:
    settings = _make_settings(dry_run=False)
    mock_sheets = MagicMock()
    mock_mailer = MagicMock()

    decision = OutreachDecision(
        lead_stage=LeadStage.HOT_CONVERSION,
        summary="High-fit Lagos hair vendor ready for wholesale partnership.",
        email_subject="Wholesale Raw Hair Supply for Naija Beauty",
        email_body="Hi, we would love to supply your store.",
        safe_to_send=True,
    )
    mock_chain = MagicMock()
    mock_chain.invoke.return_value = decision

    row = {
        "_row_number": 2,
        "Name": "Naija Beauty Hair",
        "City": "Lagos",
        "Email": "naija@example.com",
        "Phone": "'+2348012345678",
        "Instagram": "@naijabeautyhair",
    }

    result = process_lead_row(row, settings, mock_sheets, mock_mailer, llm_chain=mock_chain)

    assert result.lead_stage == LeadStage.HOT_CONVERSION
    mock_mailer.send_email.assert_called_once_with(
        "naija@example.com",
        "Wholesale Raw Hair Supply for Naija Beauty",
        "Hi, we would love to supply your store.",
    )
    mock_sheets.update_lead_outreach.assert_called_once_with(
        row_number=2,
        outreach_status="Sent",
        lead_stage="Hot_Conversion",
        ai_summary="High-fit Lagos hair vendor ready for wholesale partnership.",
    )
    mock_mailer.send_closer_alert.assert_called_once_with(
        "closer@example.com", row, decision
    )


def test_extract_search_items_supports_firecrawl_v2_and_dict() -> None:
    obj_resp = MagicMock(web=[{"url": "https://a.com"}], data=None)
    assert _extract_search_items(obj_resp) == [{"url": "https://a.com"}]
    assert _extract_search_items({"web": [{"url": "https://b.com"}]}) == [
        {"url": "https://b.com"}
    ]
    assert _extract_search_items({"data": [{"url": "https://c.com"}]}) == [
        {"url": "https://c.com"}
    ]


def test_dry_run_still_alerts_closer_for_hot_conversion() -> None:
    settings = _make_settings(dry_run=True, test_recipient_email="")
    mock_sheets = MagicMock()
    mock_mailer = MagicMock()
    decision = OutreachDecision(
        lead_stage=LeadStage.HOT_CONVERSION,
        summary="Strong match.",
        email_subject="Wholesale Supply",
        email_body="Hi there",
        safe_to_send=True,
    )
    mock_chain = MagicMock()
    mock_chain.invoke.return_value = decision

    row = {"_row_number": 3, "Name": "Hot Vendor", "Email": "hot@example.com"}
    process_lead_row(row, settings, mock_sheets, mock_mailer, llm_chain=mock_chain)

    mock_mailer.send_email.assert_not_called()
    mock_mailer.send_closer_alert.assert_called_once_with(
        "closer@example.com", row, decision
    )

