# Mama Put Kitchen — RAG Chatbot (Day 15)

A two-branch Retrieval-Augmented Generation (RAG) workflow in n8n for **Mama Put Kitchen** (Wuse 2, Abuja).

## What It Does
1. **Load Branch (Form Trigger → One item per file → Simple Vector Store):** Splits 8 markdown knowledge files into 23 chunks (500 / 80) and embeds them using `openai/text-embedding-3-small` via OpenRouter into the `mama_put_kitchen` in-memory store.
2. **Chat Branch (Chat Trigger → AI Agent "Tolu"):** Answers customer questions using **Google Gemini Flash** (`models/gemini-flash-latest`), **Simple Memory** (10 messages), and the `mama_put_knowledge` vector store tool.

## Key Fix During Build
- **Problem:** Separate loader and agent workflows returned `[empty array]` because n8n scopes **Simple Vector Store** memory keys per workflow ID.
- **Fix:** Merged the load branch and chat branch into one workflow so both share the same `mama_put_kitchen` store, and enabled multiple-file upload on the form trigger.

## Test & Tune Results
- **Before Score (`limit = 4`):** **9 / 10** — Q6 (*"How much is extra ata din-din?"*) failed on the first try with the WhatsApp fallback.
- **Single Change:** Increased `mama_put_knowledge` **Limit** from `4` → `6` (system message and tool description unchanged).
- **After Score (`limit = 6`):** **10 / 10** — All 10 questions passed on the first try, including Q6 (`₦500 per small cup`), Chidi allergy/complaint escalations, source citations, and the shawarma fallback.
- **Decision:** Kept `limit = 6`.

## Known Limits
- Because **Simple Vector Store** is in-memory, the 8 `.md` files must be re-uploaded via the form trigger after any n8n restart, redeploy, or republish.

## Stretch Challenges
- **Shawarma & Christmas (Before 9th Doc):** Tolu called `mama_put_knowledge` and fell back to WhatsApp (`0800-000-0000`) for both shawarma and Christmas queries instead of guessing.
- **9th Document Added:** Added `09-holidays-and-festive-menu.md` and reloaded all 9 files in one batch (`Clear Store` ON). Tolu then answered Christmas Day pickup hours (10:00 AM – 1:00 PM) and the ₦65,000 Christmas Cooler Pack (50% deposit, Dec 22 cutoff) with `(from: holidays and festive menu)`.
- **vs. Day 14 NotebookLM:** n8n RAG gives tighter control over retrieval `limit`, strict fallback/escalation rules, and workflow integrations (at the cost of RAM resets), while NotebookLM is faster for persistent source management and study/ops artifacts.

### Colab LoRA Fine-Tuning (Qwen3-0.6B on T4 GPU)
- **Training:** Fine-tuned `Qwen/Qwen3-0.6B` with LoRA (`SFTTrainer`) on 30 validated examples in `tolu-style-examples.jsonl` for 4 epochs (~28s); training loss dropped from `4.63` to `0.95`.
- **Before vs. After:** Before tuning, the model rambled in `<think>` blocks and cut off mid-thought; after tuning, it replied concisely with no `<think>` rambling and consistently added `(from: ...)` tags.
- **Key Lesson:** Fine-tuning taught Tolu's *style and format*, not reliable facts (it still hallucinated `₦2,500`, `1000 TL`, and wrong filenames)—keep facts in RAG (`mama_put_knowledge`) and use fine-tuning for tone/habits.