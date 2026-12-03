# Week 3 Lab — Cyhara Fashion AI Chatbots (`T4Y-C2-006-cynthia-z`)

Python scripts built during Week 3 covering environment verification, API calls (Google Gemini and OpenRouter), multi-turn conversation memory, and a domain-grounded customer-care assistant for **Cyhara Fashion** (an Abuja-based bespoke studio for women and little girls).

## Files in This Folder

| File | Description |
| :--- | :--- |
| `check_setup.py` | Verifies that required Python packages (`google-genai`, `openai`, `python-dotenv`) and environment variables are properly configured before running API scripts. |
| `list_models.py` | Queries the Google Gemini API (`google-genai`) and prints available Gemini models accessible with `GEMINI_API_KEY`. |
| `gemini_hello.py` | Connects to the Google Gemini API using `GEMINI_API_KEY` and tests multi-part prompts, Nigerian Pidgin copy, Markdown tables, and JSON output. |
| `openrouter_hello.py` | Calls free models on OpenRouter via the `openai` SDK (`OPENROUTER_API_KEY`) and prints which model served the response. |
| `chatbot.py` | Multi-turn CLI chatbot that preserves conversation history (`history` list), prints message count (`len(history)`), switches personas via `SYSTEM`, and catches `429` rate-limit errors. |
| `tolu_bot.py` | Customer-care bot (**Tolu**) for **Cyhara Fashion**. Answers questions strictly from `<facts>` and `<price_list>`, refuses to invent unlisted prices, calculates Naira (`₦`) order totals, and replies in Nigerian Pidgin when addressed in Pidgin. |
| `.env.example` | Template listing required environment variable names without real API keys. |
