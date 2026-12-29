"""Gmail SMTP client for outreach, closer alerts, and sheet notifications."""

from __future__ import annotations

from email.message import EmailMessage
import smtplib
from typing import Any, Dict

from src.schemas import OutreachDecision


class EmailClient:
    """Send emails via Gmail SMTP using an App Password."""

    def __init__(self, sender_email: str, app_password: str) -> None:
        self.sender_email = sender_email
        self.app_password = app_password

    def send_email(self, to_email: str, subject: str, body: str) -> None:
        """Send a plain-text email via smtp.gmail.com:465."""
        if not self.sender_email or not self.app_password:
            raise ValueError(
                "GMAIL_SENDER_EMAIL and GMAIL_APP_PASSWORD must be configured to send email."
            )

        msg = EmailMessage()
        msg["From"] = self.sender_email
        msg["To"] = to_email
        msg["Subject"] = subject
        msg.set_content(body)

        with smtplib.SMTP_SSL("smtp.gmail.com", 465) as smtp:
            smtp.login(self.sender_email, self.app_password)
            smtp.send_message(msg)

    def send_sheet_link(self, to_email: str, sheet_url: str, count: int) -> None:
        """Notify the owner when a new batch of scraped leads is ready."""
        subject = f"Vendor Leads Updated ({count} leads processed)"
        body = (
            f"Hi,\n\n"
            f"The vendor scraper finished processing {count} lead(s).\n"
            f"Google Sheet link: {sheet_url}\n"
        )
        self.send_email(to_email, subject, body)

    def send_closer_alert(
        self,
        closer_email: str,
        lead_row: Dict[str, Any],
        decision: OutreachDecision,
    ) -> None:
        """Send a human-closer handoff email for Hot_Conversion leads."""
        handle = lead_row.get("Instagram") or lead_row.get("Facebook") or "N/A"
        subject = f"[Hot Lead] {lead_row.get('Name', 'Vendor')} ready for closer"
        body = (
            "A lead is ready for a human closer.\n\n"
            f"Name: {lead_row.get('Name', '')}\n"
            f"Handle/Page: {handle}\n"
            f"Email: {lead_row.get('Email', '')}\n"
            f"Phone: {str(lead_row.get('Phone', '')).lstrip(chr(39))}\n"
            f"Lead_Stage: {decision.lead_stage.value}\n\n"
            f"Summary: {decision.summary}\n\n"
            "Draft sent/prepared:\n"
            f"Subject: {decision.email_subject}\n\n"
            f"{decision.email_body}\n"
        )
        self.send_email(closer_email, subject, body)
