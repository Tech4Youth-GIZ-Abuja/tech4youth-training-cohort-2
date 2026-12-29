# SupplyChain AI Vendor Scraper & Outreach Agent

Python + LangChain replication of the two-stage n8n vendor lead pipeline:

1. **Stage 1 (`scrape`)**: Uses **Firecrawl** + **Gemini** structured output to find and extract vendor leads into **Google Sheets** (with phone-number sanitization so `+234...` doesn't show `#ERROR!`).
2. **Stage 2 (`outreach`)**: Reads `Pending` rows from Google Sheets, runs a **LangChain + Gemini** agent to classify (`Hot_Conversion`, `Warm`, `Nurture`, `Skip`) and draft a personalized pitch, applies a **Safe Send Gate** (`DRY_RUN` / `TEST_RECIPIENT_EMAIL`), updates the sheet, and emails `CLOSER_EMAIL` for hot leads.

## Setup

1. Create a virtual environment and install dependencies:
   ```powershell
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   pip install -r requirements.txt
   ```

2. Copy `.env.example` to `.env` and fill in your credentials:
   - `GEMINI_API_KEY` (Google AI Studio)
   - `FIRECRAWL_API_KEY` (Firecrawl)
   - `GOOGLE_SERVICE_ACCOUNT_FILE` (Google Cloud Service Account JSON with Sheets + Drive APIs enabled; share your target sheet with the service account email if using an existing `GOOGLE_SHEET_ID`)
   - `GMAIL_SENDER_EMAIL` & `GMAIL_APP_PASSWORD` (16-character Gmail App Password)
   - `CLOSER_EMAIL` (where `Hot_Conversion` handoff alerts are sent)

3. Run the pipeline:
   ```powershell
   # Scrape & write leads to Google Sheets
   python main.py scrape

   # Run AI outreach & hot-lead handoff
   python main.py outreach

   # Run both stages end-to-end
   python main.py all
   ```

> **Tip:** Keep `DRY_RUN=true` in `.env` while testing so you never accidentally email real vendors. Set `TEST_RECIPIENT_EMAIL` if you want to preview the emails in your own inbox.
