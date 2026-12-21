# Mama Put Kitchen — RAG Tuning Log

## Before Score
- **Score:** 9 / 10 (Q6 "How much is extra ata din-din?" failed on the first try with the WhatsApp fallback, even though the answer is in `04-spice-and-heat-levels.md`: ₦500 per small cup).

## Log Check (Q6)
- **What likely happened:** With `limit = 4`, the top 4 retrieved chunks on the first run missed the `04-spice-and-heat-levels.md` chunk about extra ata din-din, so the agent correctly fell back instead of inventing a price.

## Single Change to Test
- **Change:** Increase `mama_put_knowledge` **Limit** from `4` → `6` (keeps system message and tool description untouched so we measure only one variable).

## After Score
- Re-run all 10 questions in `test-questions.md` and record the new score here: **10 / 10**
- Did Q6 pass on the first try? **Yes / No**
- Keep the change only if the score stays at **10 / 10** (or improves consistency without adding hallucinations).