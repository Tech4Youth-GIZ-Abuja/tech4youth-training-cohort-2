"""Pydantic schemas for vendor leads and structured AI outreach decisions."""

from __future__ import annotations

from enum import Enum
from typing import List, Optional
from pydantic import BaseModel, Field


class LeadStage(str, Enum):
    """Pipeline classification assigned by the AI Outreach Agent."""

    HOT_CONVERSION = "Hot_Conversion"
    WARM = "Warm"
    NURTURE = "Nurture"
    SKIP = "Skip"


class VendorLead(BaseModel):
    """Structured vendor record extracted from scraped web content."""

    name: str = Field(..., description="Business or vendor name.")
    city: str = Field(default="", description="City or region, e.g. Lagos, Abuja.")
    website: str = Field(default="", description="Official website URL if found.")
    instagram: str = Field(default="", description="Instagram handle or URL.")
    facebook: str = Field(default="", description="Facebook page URL.")
    email: str = Field(default="", description="Contact email address if available.")
    phone: str = Field(default="", description="Contact phone or WhatsApp number.")
    notes: str = Field(
        default="",
        description="Short summary of products sold and why they fit as a vendor.",
    )
    source_url: str = Field(default="", description="URL where the vendor was found.")


class ExtractedVendorList(BaseModel):
    """Wrapper schema for batch vendor extraction from scraped markdown."""

    vendors: List[VendorLead] = Field(default_factory=list)


class OutreachDecision(BaseModel):
    """Structured output returned by the LangChain AI Outreach Agent."""

    lead_stage: LeadStage = Field(
        ...,
        description=(
            "Hot_Conversion if high-fit vendor with clear contact info/permission; "
            "Warm if good fit with email; Nurture if partial info; Skip if irrelevant or missing contact."
        ),
    )
    summary: str = Field(
        ...,
        description="2-3 sentence summary of the vendor's fit and readiness for partnership.",
    )
    email_subject: str = Field(
        ...,
        description="Personalized subject line for the supplier-to-vendor outreach email.",
    )
    email_body: str = Field(
        ...,
        description="Concise, personalized outreach email pitching our wholesale supply.",
    )
    safe_to_send: bool = Field(
        ...,
        description="True only if the vendor is a valid match and has a usable email address.",
    )
    skip_reason: Optional[str] = Field(
        default=None,
        description="Reason for skipping if safe_to_send is False.",
    )
