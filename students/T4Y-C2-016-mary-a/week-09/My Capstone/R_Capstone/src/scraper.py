"""Stage 1: Scrape vendor profiles with Firecrawl + extract structured leads with Gemini."""

from __future__ import annotations

from typing import List

from firecrawl import FirecrawlApp
from firecrawl.v2.types import ScrapeOptions
from langchain_core.prompts import ChatPromptTemplate
from langchain_google_genai import ChatGoogleGenerativeAI

from src.config import Settings
from src.email_client import EmailClient
from src.schemas import ExtractedVendorList, VendorLead
from src.sheets_client import SheetsClient

EXTRACTION_PROMPT = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            "You are a B2B supply-chain data extractor. Extract real hair/beauty vendors "
            "from the provided web search/scrape content. Only include vendors that appear "
            "to be legitimate retailers, salons, or resellers who could buy wholesale supply. "
            "Never invent emails or phone numbers that are not in the text.",
        ),
        (
            "human",
            "Extract all vendor leads from this scraped content:\n\n{content}",
        ),
    ]
)


def extract_vendors_from_text(
    content: str, gemini_api_key: str, model_name: str
) -> List[VendorLead]:
    """Use Gemini structured output to parse raw markdown into VendorLead objects."""
    if not content.strip():
        return []

    llm = ChatGoogleGenerativeAI(
        model=model_name,
        google_api_key=gemini_api_key,
        temperature=0,
    ).with_structured_output(ExtractedVendorList)

    chain = EXTRACTION_PROMPT | llm
    result: ExtractedVendorList = chain.invoke({"content": content})
    return result.vendors


def _extract_search_items(search_response: object) -> List[object]:
    """Handle both Firecrawl v2 SearchData (.web) and legacy dict/object (.data)."""
    if isinstance(search_response, dict):
        data_field = search_response.get("data")
        nested_web = data_field.get("web") if isinstance(data_field, dict) else None
        return search_response.get("web") or nested_web or data_field or []
    return (
        getattr(search_response, "web", None)
        or getattr(search_response, "data", None)
        or []
    )


def run_scraper(settings: Settings) -> int:
    """Search for vendors with Firecrawl, extract leads, and upsert to Google Sheets."""
    if not settings.firecrawl_api_key:
        raise ValueError("FIRECRAWL_API_KEY is required for scraping.")
    if not settings.gemini_api_key:
        raise ValueError("GEMINI_API_KEY is required for vendor extraction.")

    app = FirecrawlApp(api_key=settings.firecrawl_api_key)
    search_response = app.search(
        query=settings.search_query,
        limit=settings.scrape_limit,
        scrape_options=ScrapeOptions(formats=["markdown"]),
    )

    raw_items = _extract_search_items(search_response)
    print(f"[scraper] Firecrawl returned {len(raw_items)} search result(s).")

    chunks: List[str] = []
    for item in raw_items:
        if isinstance(item, dict):
            url = item.get("url", "")
            title = item.get("title", "")
            markdown = item.get("markdown") or item.get("description") or ""
        else:
            metadata = getattr(item, "metadata", None)
            url = getattr(item, "url", "") or getattr(metadata, "source_url", "") or ""
            title = getattr(item, "title", "") or getattr(metadata, "title", "") or ""
            markdown = (
                getattr(item, "markdown", None)
                or getattr(item, "description", None)
                or ""
            )
        chunks.append(f"SOURCE_URL: {url}\nTITLE: {title}\nCONTENT:\n{markdown}\n---")

    combined_text = "\n".join(chunks)
    leads = extract_vendors_from_text(
        combined_text, settings.gemini_api_key, settings.gemini_model
    )
    print(f"[scraper] Gemini extracted {len(leads)} vendor lead(s).")

    sheets = SheetsClient(
        service_account_file=settings.google_service_account_file,
        sheet_name=settings.google_sheet_name,
        sheet_id=settings.google_sheet_id,
    )
    count = sheets.upsert_leads(leads, demo_flag=settings.demo_flag)
    print(f"[scraper] Upserted {count} vendor lead(s) to: {sheets.url}")

    if (
        settings.closer_email
        and settings.gmail_sender_email
        and settings.gmail_app_password
    ):
        mailer = EmailClient(settings.gmail_sender_email, settings.gmail_app_password)
        mailer.send_sheet_link(settings.closer_email, sheets.url, count)
        print(
            f"[scraper] Sent sheet link notification to {settings.closer_email}")

    return count
