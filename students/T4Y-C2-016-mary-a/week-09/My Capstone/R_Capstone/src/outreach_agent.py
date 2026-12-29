"""Stage 2: AI Outreach & Handoff Agent using LangChain + Gemini."""

from __future__ import annotations

from typing import Any, Dict, Optional

from langchain_core.prompts import ChatPromptTemplate
from langchain_google_genai import ChatGoogleGenerativeAI

from src.config import Settings
from src.email_client import EmailClient
from src.schemas import LeadStage, OutreachDecision
from src.sheets_client import SheetsClient

OUTREACH_PROMPT = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            "You are an AI B2B Outreach Agent representing a wholesale supplier: "
            "{supplier_name}.\n"
            "Supplier Offer: {supplier_offer}\n\n"
            "Evaluate the vendor lead below, classify their stage, write a concise "
            "personalized outreach email pitching us as their supplier, and decide "
            "if it is safe_to_send (True only if they are a relevant vendor AND have "
            "a valid email address).",
        ),
        (
            "human",
            "Vendor Name: {name}\n"
            "City: {city}\n"
            "Website: {website}\n"
            "Instagram: {instagram}\n"
            "Facebook: {facebook}\n"
            "Email: {email}\n"
            "Phone: {phone}\n"
            "Notes: {notes}\n"
            "Source URL: {source_url}\n",
        ),
    ]
)


def evaluate_lead(
    lead_row: Dict[str, Any],
    settings: Settings,
    llm_chain: Any = None,
) -> OutreachDecision:
    """Run the LangChain structured-output agent on a single vendor row."""
    if llm_chain is None:
        llm = ChatGoogleGenerativeAI(
            model=settings.gemini_model,
            google_api_key=settings.gemini_api_key,
            temperature=0.3,
        ).with_structured_output(OutreachDecision)
        llm_chain = OUTREACH_PROMPT | llm

    return llm_chain.invoke(
        {
            "supplier_name": settings.supplier_name,
            "supplier_offer": settings.supplier_offer,
            "name": lead_row.get("Name", ""),
            "city": lead_row.get("City", ""),
            "website": lead_row.get("Website", ""),
            "instagram": lead_row.get("Instagram", ""),
            "facebook": lead_row.get("Facebook", ""),
            "email": lead_row.get("Email", ""),
            "phone": lead_row.get("Phone", ""),
            "notes": lead_row.get("Notes", ""),
            "source_url": lead_row.get("Source_URL", ""),
        }
    )


def resolve_outreach_recipient(
    lead_email: str, settings: Settings
) -> Optional[str]:
    """Apply the Safe Send Gate: block real sends in DRY_RUN unless test inbox is set."""
    cleaned = (lead_email or "").strip()
    if not cleaned or "@" not in cleaned:
        return None
    if settings.dry_run:
        return settings.test_recipient_email or None
    return cleaned


def process_lead_row(
    lead_row: Dict[str, Any],
    settings: Settings,
    sheets: SheetsClient,
    mailer: Optional[EmailClient],
    llm_chain: Any = None,
) -> OutreachDecision:
    """Evaluate one lead, apply Safe Send Gate, update Sheet, and alert closer if hot."""
    decision = evaluate_lead(lead_row, settings, llm_chain=llm_chain)
    row_number = int(lead_row["_row_number"])
    lead_name = lead_row.get("Name", "Unknown")

    recipient = (
        resolve_outreach_recipient(str(lead_row.get("Email", "")), settings)
        if decision.safe_to_send
        else None
    )

    if recipient and mailer is not None:
        mailer.send_email(recipient, decision.email_subject, decision.email_body)
        status = "Test_Sent" if settings.dry_run else "Sent"
        print(f"[outreach] {status} email for '{lead_name}' -> {recipient}")
    elif decision.safe_to_send and settings.dry_run:
        status = "DryRun_Drafted"
        print(f"[outreach] DRY_RUN drafted email for '{lead_name}' (not sent)")
    else:
        status = "Skipped"
        print(
            f"[outreach] Skipped '{lead_name}': {decision.skip_reason or 'no valid email'}"
        )

    sheets.update_lead_outreach(
        row_number=row_number,
        outreach_status=status,
        lead_stage=decision.lead_stage.value,
        ai_summary=decision.summary,
    )

    if decision.lead_stage == LeadStage.HOT_CONVERSION and settings.closer_email:
        if mailer is not None:
            target = (
                settings.test_recipient_email
                if settings.dry_run and settings.test_recipient_email
                else settings.closer_email
            )
            mailer.send_closer_alert(target, lead_row, decision)
            print(f"[handoff] Sent Hot_Conversion alert for '{lead_name}' -> {target}")
        else:
            print(
                f"[handoff] Hot_Conversion detected for '{lead_name}' "
                "(Gmail credentials not set; alert logged only)"
            )

    return decision


def run_outreach(settings: Settings) -> int:
    """Process all Pending rows in the Google Sheet."""
    if not settings.gemini_api_key:
        raise ValueError("GEMINI_API_KEY is required for the AI Outreach Agent.")

    sheets = SheetsClient(
        service_account_file=settings.google_service_account_file,
        sheet_name=settings.google_sheet_name,
        sheet_id=settings.google_sheet_id,
    )
    pending = sheets.get_pending_leads()
    print(f"[outreach] Found {len(pending)} pending lead(s).")

    mailer = (
        EmailClient(settings.gmail_sender_email, settings.gmail_app_password)
        if settings.gmail_sender_email and settings.gmail_app_password
        else None
    )

    processed = 0
    for row in pending:
        process_lead_row(row, settings, sheets, mailer)
        processed += 1

    return processed
