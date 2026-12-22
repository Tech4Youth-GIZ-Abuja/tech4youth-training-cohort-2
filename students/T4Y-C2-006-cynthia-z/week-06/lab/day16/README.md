# Week 05 / Day 16 — Mama Put Kitchen RAG Lab

A local RAG pipeline built with LangChain (`RecursiveCharacterTextSplitter`, `InMemoryVectorStore`) and Gemini (`models/gemini-embedding-001` + `gemini-3.5-flash-lite`) over 9 markdown documents in `knowledge/`.

## Scripts
- `step1_split.py` — Load and chunk markdown files from `knowledge/`.
- `step2_embeddings.py` & `step2_stretch.py` — Embedding dimensions (3072), cosine similarity, latency, Pidgin, and homonym checks.
- `step3_search.py` — Vector search with configurable `TOP_K`, `MIN_SCORE` cutoff, and `/probe` failure checks.
- `step4_ask_mama.py` — Conversational RAG bot (Tolu) with Nigerian Pidgin mode, chunk logging, and 3-turn memory.
- `step5_save_and_test.py` — Persistent `mama_index.json` cache and automated evaluation suite.
- `tune_rag.py` — Single-variable RAG tuning sweep comparing chunk size, `k`, and system prompt strictness.

## Bonus RAG Tuning Table (Change One Thing at a Time)

| Experiment | Setting Changed | Score Before | Score After | Takeaway |
| --- | --- | --- | --- | --- |
| Smaller chunks | `chunk_size=250, chunk_overlap=40` (31 chunks) | 7/7 | 6/7 | Smaller splits slightly hurt recall on at least one test. |
| Fewer chunks | `k=2` | 7/7 | 7/7 | Top 2 chunks were enough for all 7 eval checks. |
| More chunks | `k=8` | 7/7 | 7/7 | No accuracy gain over `k=2` or `k=4`, just more context tokens. |
| Stricter prompt | Add `"If unsure, say you don't know"` | 7/7 | 7/7 | Maintained full accuracy while reinforcing abstention behavior. |

## Test Scores (Before & After Changes)
| Run / Stage | Score | Notes |
| --- | --- | --- |
| Baseline Abuja tests (`mama_index.json` built) | 2/6 | Mismatched Abuja assertions (`3,000`, `50%`, `closed`, `4,200`); `"no"` false positive in `"know"`. |
| Lagos-aligned tests + 2-doc query | 5/7 | Retrieved both `02-menu-and-prices.md` (₦3,500) and `03-delivery-and-fees.md` (₦1,500), but assertion looked for `"5,000"`. |
| After price edit (`₦3,500` → `₦4,000`) & index rebuild | 4/7 | Rebuilt `mama_index.json` (17 chunks); answers showed `₦4,000` and `₦5,500`, while assertions still checked old values. |
| Aligned eval suite (`tune_rag.py` baseline) | 7/7 | Updated assertions to match `₦4,000`, `₦5,500`, and cash-on-delivery refusal phrasing. |

## How My RAG Works (5 Steps in My Own Words)
1. **Load & Split:** I read all 9 markdown files from `knowledge/` and break them into smaller overlapping chunks (`chunk_size=500`, `chunk_overlap=80`) so no policy or price gets cut in half.
2. **Embed:** I convert each chunk and the user's question into 3,072-number vectors using `models/gemini-embedding-001`, which lets the app match *meaning* instead of exact keywords (even across English and Nigerian Pidgin).
3. **Store & Search:** I save those vectors inside `InMemoryVectorStore` (using `numpy` for cosine similarity) and search for the top matching chunks (`k`) closest in meaning to the customer's question.
4. **Augment & Generate:** I paste the retrieved chunks—along with their source filenames—into Tolu's system prompt and ask `gemini-3.5-flash-lite` to answer strictly from that context, cite sources, and refuse anything not in the docs.
5. **Save & Test:** I dump the vector store to `mama_index.json` so later runs load instantly without re-embedding, and I run an automated test suite with expected keywords plus an out-of-scope question to catch mistakes and track tuning changes.
