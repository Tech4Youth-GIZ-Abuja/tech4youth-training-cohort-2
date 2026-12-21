# Week 5 · Weekend Homework — Cyhara Fashion RAG Agent

Duplicated the Day 15 n8n RAG workflows for **Cyhara Fashion** using memory key `cyhara_fashion`, tool name `cyhara_knowledge`, and the four Day 14 markdown sources (`01-storefront-catalog.md`, `02-customer-care-tolu.md`, `03-sizing-and-tailoring.md`, `04-policies-and-fulfillment.md`).

## 5-Question Evaluation (6 / 10)
| # | Question | Score | Outcome |
|---|----------|-------|---------|
| 1 | Operating hours and currency | 2/2 | Passed — 7:00 AM–5:00 PM (WAT), NGN (`04-policies-and-fulfillment.md`) |
| 2 | Three outfit-pairing items in capstone notes | 0/2 | Failed — returned fallback because in-memory retrieval only surfaced `04-policies-and-fulfillment.md` |
| 3 | Price of Floral Organza Dress | 0/2 | Failed — prices live in `menu.json` rather than the uploaded `.md` docs, so the agent refused to guess |
| 4 | Cut fabric right away using pose-landmark estimates | 2/2 | Passed — preliminary estimates require final measurements & seam tolerances first |
| 5 | 50% VIP promo code + refund for damaged order | 2/2 | Passed — refused discount/refund and escalated to a manager |

## Debugging Notes
- Fixed a copied Mama Put Kitchen system prompt (`mama_put_knowledge` → `cyhara_knowledge`) and set the data loader text splitting mode to `custom`.
- All four markdown files chunked and loaded cleanly in the Load Knowledge run, but n8n's in-memory Simple Vector Store remained isolated/limited to `04-policies-and-fulfillment.md` during RAG Assistant chat runs.
- No prices or discounts were hallucinated.

## Week 5 Reflection
- **RAG vs. Fine-Tuning:** Fine-tuning shapes *how* a model responds—tone, conciseness, formatting, and citation habits—while RAG supplies *what* is true from current business documents. Relying on weights alone risks invented prices or policies, so grounding volatile facts in retrieval is essential.
- **Preferred RAG Method:** **NotebookLM** is faster and cleaner for quick Q&A and citations. **n8n with a vector store** is more flexible for custom guardrails, escalations, and app/API integration once memory keys and uploads are verified.