# Week 06 Homework — Cyhara Fashion RAG Assistant

A local RAG assistant built for **Cyhara Fashion** using LangChain (`RecursiveCharacterTextSplitter`, `InMemoryVectorStore`) and Gemini (`models/gemini-embedding-001` + `gemini-3.5-flash-lite`) over the Day 14 Cyhara Fashion markdown knowledge base.

## Files
- `step4_ask_cyhara.py` — Interactive Cyhara Fashion customer-care chatbot.
- `step5_save_and_test.py` — Persistent `cyhara_index.json` vector store cache and 7-question automated evaluation suite.
- `knowledge/` — Cyhara Fashion markdown documents (`01-storefront-catalog.md`, `02-customer-care-tolu.md`, `03-sizing-and-tailoring.md`, `04-policies-and-fulfillment.md`, `README.md`, `sources-list.md`, `test-questions.md`).

## Test Results
- **Initial Mama Put tests against Cyhara docs:** `1/7` (correctly refused all 5 out-of-scope food/delivery questions plus the shawarma trick question).
- **Tailored Cyhara Fashion tests (`cyhara_index.json` loaded, 18 chunks):** **`7/7`** (including the multi-document outfit-pairing query and the out-of-scope jollof rice refusal check).
