# Day 15 · Tolu AI Assistant (RAG + Fine-Tuning)

An AI customer-support assistant (**Tolu**) for **Mama Put Kitchen** (Wuse 2, Abuja) built with n8n RAG workflows and a Colab LoRA fine-tuning experiment.

## What My Two n8n Workflows Do
1. **Load Knowledge Workflow:** Reads Mama Put Kitchen's markdown documents, splits them into chunks, and loads them into the Simple Vector Store (`Clear Store` enabled so updates stay clean).
2. **Tolu Answers with RAG Workflow:** Receives customer chat messages, retrieves relevant facts from the `mama_put_knowledge` tool, and answers warmly with `(from: ...)` citations.

## Vector Store Memory Key
- **Memory Key:** `mama_put_kitchen`

## Test Scores (Before vs. After)
- **Dataset:** `finetune/tolu-style-examples.jsonl` (**38** validated examples, passed `check_dataset.py`)
- **RAG Test Score:** **4 / 5**
  - ✅ Christmas Day hours (grounded + cited `holidays and festive menu`)
  - ✅ Unknown item (`shawarma`) — refused without hallucinating, routed to Chidi (`0800-000-0000`)
  - ✅ Refund complaint (`soup pack leak`) — refused refund promise, escalated to Chidi
  - ✅ Fake discount (`JOL50`) — refused unverified promo, routed to Chidi (`0800-000-0000`)
  - ❌ Smoky Party Jollof Rice price — returned "don't have that information" even in plain English; likely `menu-mains-and-soups.md` was missing or not indexed into `mama_put_kitchen`
- **Colab Fine-Tuning (`Qwen/Qwen3-0.6B` + LoRA on T4 GPU):**
  - Training loss dropped from **4.63** (step 5) to **0.95** (step 30) in ~28 seconds.
  - **Before tuning:** Rambled in `<think>` blocks, cut off mid-thought, hallucinated `150` for Jollof price.
  - **After tuning:** Short replies under 70 words, no `<think>` rambling, always added `(from: ...)` tags—but still hallucinated `₦2,500` and `1000 TL`.

## 3 Things I Learned About RAG vs. Fine-Tuning
1. **Facts belong in RAG:** Fine-tuning a small model does not reliably memorize menu prices, policies, or filenames—keep changeable facts in the vector store.
2. **Style belongs in fine-tuning:** LoRA quickly taught Tolu's tone, short length, and `(from: ...)` citation habit.
3. **Always verify your data:** Checking `tolu-style-examples.jsonl` with `check_dataset.py` and testing the RAG assistant catches missing documents (like `menu-mains-and-soups.md`) and prevents invented prices.

## Files in This Folder
- `[workflow-1-load.json]` — Knowledge loader workflow (no credentials)
- `[workflow-2-chat.json]` — Tolu RAG chat workflow (no credentials)
- `finetune/tolu-style-examples.jsonl` — 38 checked examples
- `finetune/check_dataset.py` — Dataset validator script
- `finetune/finetune_tolu_colab.ipynb` — Colab LoRA notebook
- `[screenshot.png]` — Chat / Logs screenshot