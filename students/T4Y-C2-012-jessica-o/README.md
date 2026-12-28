# Personal AI Task Assistant (Telegram + Gemini + SQLite)

An Applied AI Engineering capstone project that converts unstructured **text messages and voice notes** into structured tasks with automated, interactive **Telegram reminders**.

## System Architecture

```text
┌────────────────────┐      ┌──────────────────────────┐      ┌───────────────┐
│   Telegram User    │ ───▶ │   bot.py (Python Bot)    │ ───▶ │ ai_extractor  │
│ (Text / Voice .ogg)│      │  • Input guardrails      │      │ (Gemini 3.5   │
└────────────────────┘      │  • Async reminder loop   │      │  Flash-Lite)  │
         ▲                  │  • Done / Snooze buttons │      │ • JSON schema │
         │                  └──────────────────────────┘      │ • Retry logic │
         │                               │                    └───────────────┘
         │                               ▼
         │                  ┌──────────────────────────┐
         └──────────────────│     tasks.db (SQLite)    │
          Reminder every    │  id, chat_id, title,     │
             30 seconds     │  remind_at (UTC), sent   │
                            └──────────────────────────┘
```

## Key Features
- **Multimodal input:** Handles both typed text and Telegram `.ogg` voice notes directly using Gemini (no separate transcription service required).
- **Structured extraction:** Uses Pydantic schemas (`TaskList`) to guarantee predictable JSON outputs, including multiple tasks per message and relative date/time resolution.
- **UTC-safe scheduling:** Converts extracted local times to UTC before saving to SQLite.
- **Interactive reminders:** Polls SQLite every 30 seconds and sends Telegram reminders with **Done** and **Snooze 1h** inline buttons, plus `/tasks` to view upcoming items.
- **Guardrails & reliability:** Filters casual chat, blocks past-time alarms, enforces text/voice size limits, validates button callbacks, and retries transient `503`/`429` API errors with exponential backoff.

## Evaluation Results (`eval.py` — 15 test cases)
Tests cover single tasks, relative dates, multiple tasks in one message, messy slang, missing times, casual chatter, mixed times, and past-time guardrails.

| Run | Engineering Change | Accuracy | Avg Latency | Root Cause of Failures |
|---|---|---|---|---|
| Baseline | Initial prompt + guardrails | 13/15 (86.7%) | 2.87s | 2 × temporary `503 UNAVAILABLE` API spikes (13/13 completed calls passed) |
| Improved | Added exponential-backoff retry (up to 3 attempts) | **15/15 (100.0%)** | **2.21s** | None |

## Setup & Run
1. Install dependencies: `pip install -r requirements.txt`
2. Copy `.env.example` to `.env` and add `TELEGRAM_BOT_TOKEN` and `GEMINI_API_KEY`.
3. Run the bot: `python bot.py`
4. Run evaluations: `python eval.py`

## Limitations & Future Work
- Local SQLite storage runs while the worker process is active; cloud deployment should use a persistent volume or hosted database (e.g., PostgreSQL).
- Planned upgrades: daily morning summary digest, clarification prompts for vague times, and personalized time preferences (e.g., "morning" = 8:00 AM).