# SupplyChain AI Vendor Scraper & Outreach Agent (n8n Workflows)

This folder contains the exported **n8n** no-code workflows for the two-stage vendor lead generation and outreach pipeline. Originally built for hair suppliers sourcing vendor leads, both workflows can be easily modified and reused by other B2B businesses for automated lead discovery, qualification, and outreach.

## Included Workflows

1. **`01_Hair_Vendor_Scraper.json`** *(Stage 1 — Lead Discovery & Sync)*
   - Calls **Firecrawl** to discover and scrape vendor profiles (Name, City, Website, Instagram, Facebook, Email, Phone, Notes, Source_URL).
   - Deduplicates and normalizes contact details, assigns a `Lead_ID` (e.g., `NG-001`), sets `Demo_Flag` and `Outreach_Status = Pending`.
   - Upserts rows directly into **Google Sheets** and optionally emails the sheet link.

2. **`02_AI_Outreach_And_Handoff.json`** *(Stage 2 — AI Qualification & Outreach)*
   - Reads rows from **Google Sheets** where `Outreach_Status == Pending`.
   - Uses **Gemini** to classify each lead (`Hot_Conversion`, `Warm`, `Nurture`, `Skip`), summarize why they are a match, and draft a personalized outreach email.
   - **Safe Send Gate:** Only sends the email if `Demo_Flag` is off (or routes to a test inbox) and the lead has a valid email address.
   - Updates the Google Sheet row with the lead stage, summary, and `Sent` / `Drafted` status.
   - **Hot Lead Handoff:** Sends a closer alert email with the lead's details and drafted message whenever `lead_stage == "Hot_Conversion"`.

## Prerequisites

- An active **n8n** instance (Cloud or self-hosted)
- Accounts / API credentials for:
  - **Firecrawl** (API key)
  - **Google Gemini** (Google AI Studio API key)
  - **Google Sheets** (OAuth2 or Service Account)
  - **Gmail** (OAuth2 or App Password)

## How to Import & Run

1. Open your **n8n** dashboard and click **Add workflow**.
2. Click the **three-dots menu (`...`)** in the top-right corner → **Import from File**.
3. Upload `01_Hair_Vendor_Scraper.json` and save. Repeat for `02_AI_Outreach_And_Handoff.json`.
4. Open each node that shows a missing credential warning and reconnect your **Firecrawl**, **Gemini**, **Google Sheets**, and **Gmail** accounts.
5. Update your target **Google Sheet ID** and **closer email address** inside the respective nodes.
6. Run Stage 1 first to populate leads, then test Stage 2 with **`Demo_Flag` enabled** before activating any schedule triggers.

## Adapting for Other Businesses

To reuse these workflows for another industry (e.g., wholesalers, real estate, logistics, or SaaS):
- Update the search queries/target URLs in the **Firecrawl** node of `01_Hair_Vendor_Scraper.json`.
- Edit the system prompt and `lead_stage` criteria in the **Gemini** node of `02_AI_Outreach_And_Handoff.json` to match your product or service.
- Point the **Google Sheets** and **Gmail** nodes to your team's sheet and sales inbox.