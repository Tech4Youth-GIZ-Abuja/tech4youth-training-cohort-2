# Week 08 — Day 22: Sentiment Shortcuts, Error Analysis & Reporting

## Overview
Day 22 wraps up the sentiment-analysis workflow from Day 21 (`mama_reviews.csv`, 8 rows: 5 neutral, 2 positive, 1 negative), focusing on TF-IDF `(1,2)` + Logistic Regression feature inspection, shortcut hunting, and honest reporting.

## Shortcut Hunt: Find, Remove, Retrain & Explain
- **Shortcuts found:** Non-sentiment context cues on a tiny, imbalanced dataset—specifically `transfer` / `by transfer` on `neutral` rows and `abuja` (plus `best moi`) on the single `negative` row.
- **Intervention:** Masked `abuja` and `transfer` with regex and retrained the TF-IDF `(1,2)` + Logistic Regression pipeline.
- **What changed after retraining:**
  - **Neutral:** `transfer` and `by transfer` dropped out of the top 5; `paid` and `paid by` rose from `0.169` to `0.208` (`+0.039`).
  - **Negative:** `best moi` dropped out of the top 5; `moi` rose from `0.238` to `0.256` (`+0.018`), and `waited` / `two hours` moved from `0.170` to `0.181` (`+0.011`).
  - **Positive:** Stayed identical (`fantastic` / `was fantastic` at `0.212`), since neither removed token appeared in the positive reviews.
- **Why behavior barely improved:** With only **8 rows** (`5 neutral`, `2 positive`, `1 negative`), removing two shortcut words simply redistributes weights across neighboring n-grams rather than teaching true sentiment. The model still struggles with generalization and class imbalance.

## Bonus: Real Viral Message Test (Anonymized)
- **Sample message (no names, handles, or PII):** *"Nobody is talking about how fast that policy changed overnight—first they said it was optional, now everybody is panicking."*
- **Expected human read:** Skeptical / mixed-to-negative (alarm + distrust), not a clean product rating.
- **Why Day 21's model struggles here:**
  - Zero domain overlap with food/order reviews (`moi`, `transfer`, `chicken`), so TF-IDF weights are mostly uninformative or fall back to prior/neutral bias.
  - Sarcasm, framing, and rumor/urgency cues aren't captured by bag-of-ngrams counts.
- **Privacy note:** Names, `@handles`, timestamps, and quoted replies were stripped before testing.

## Limitations & Next Steps
- Evaluate on a larger, stratified split and report per-class precision/recall and macro-F1 alongside overall accuracy.
- Separate lexicon baselines (e.g., VADER with Pidgin/negation checks) from supervised models rather than mixing leaked/full-fit checkpoints into weekly reports.