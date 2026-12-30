# Week 7 · Day 21 — Sentiment Analysis on Mama's Reviews

## Overview
Built, evaluated, inspected, and shipped a sentiment analysis pipeline for Mama Put's English and Nigerian Pidgin customer reviews—comparing a rule-based baseline (**VADER**), a custom **TF-IDF + Logistic Regression** model, and a pre-trained **RoBERTa Transformer**—then wired the weekly report to an **n8n Cloud Webhook + Gmail** workflow.

> **Note on data:** Because `mama_reviews.csv` wasn't stored locally, a balanced 30-row English/Pidgin starter dataset (8 original rows + 22 additional examples) was created inside the notebook for training and testing.

## Results Summary

### 1. Step 2 — VADER Baseline & Threshold Tuning
| Experiment | Scope | Accuracy |
| :--- | :--- | :---: |
| VADER (`±0.05`) | All 8 starter rows | **50%** |
| VADER (`±0.30`) | All 8 starter rows | **62%** |
| VADER (`±0.05`) | English-only (5 of 8) | **60%** |
| VADER (`±0.30`) | English-only (5 of 8) | **80%** |

Widening the neutral band helped plain English (`"Okay dodo, normal price, nothing special"`), but VADER still misclassified Nigerian Pidgin (`"E no bad, e no good o"` → `negative`).

### 2. Step 3 — Custom Model Comparison (75/25 Stratified Split, 8 Hidden Test Reviews)
| Model | Accuracy |
| :--- | :---: |
| `TfidfVectorizer(ngram_range=(1, 2))` + `LogisticRegression` | **62%** |
| `TfidfVectorizer(ngram_range=(1, 1))` + `LogisticRegression` | **62%** |
| `TfidfVectorizer(ngram_range=(1, 2))` + `MLPClassifier` | **50%** |
| `LogisticRegression` trained on 12 rows only | **38%** |

With the full `LogisticRegression (1, 2)` pipeline, **negative recall was 100%** (caught 2/2 real complaints, zero missed angry customers), while **precision was 50%** (2 neutral reviews flagged as negative).

### 3. Step 4 — Model Inspection & Shortcuts
* **Shortcuts discovered:** On a small dataset, non-emotional words picked up strong weights—e.g., `too`, `but`, `well the` (`negative`), `transfer`, `paid by` (`neutral`), and `and`, `was`, `well` (`positive`).
* **Sentences that fooled the model:** `"Not bad at all"` and `"The stew no bad, normal portion"` were initially flagged `negative` because of the word `bad`, and `"Abeg deliver to Wuse before 2pm"` was flagged `negative` because `abeg` appeared in a complaint.
* **Stretch — Adding 5 `"not bad"` examples:** Flipped `"Not bad at all"` from **`negative` → `positive`** (`not bad`: `+0.433`), though it also nudged standalone `bad` positive (`+0.252`).
* **Stretch — Local language test (Yoruba, Hausa, Igbo):** All 3 returned `positive` because none of those words were in the vocabulary, so the model defaulted to its class bias.

### 4. Step 5 — Weekly Report, Bonus Transformer & n8n Integration
* **Custom model on 10 new reviews:** `1 happy, 8 unhappy, 1 neutral` — caught all **3 truly unhappy** reviews (`rude rider/cold dodo`, `too expensive/small beef`, `forgot zobo`), but produced **5 false alarms** due to the small 30-row training set.
* **Bonus Transformer (`cardiffnlp/twitter-roberta-base-sentiment-latest`):** Used the English RoBERTa sibling to bypass Colab's `protobuf` / SentencePiece mismatch. Caught all **3 unhappy reviews cleanly with zero false alarms**, though confidence was lower on Pidgin (`"Jollof correct die 😋"` → `positive`, `0.52`).
* **Stretch — Customer names & n8n:** Added customer names to the call-back list and posted the JSON summary + callbacks payload to an n8n `POST` Webhook connected to Gmail (`200 {"message":"Workflow was started"}`).

## Files Included
* `day21_sentiment_reviews.ipynb` — Complete Colab notebook (Steps 1–5 + all stretch challenges)
* `sentiment_model.joblib` — Saved `LogisticRegression` pipeline (if uploaded)
* Report screenshots — Step 5 bar chart + `Message for Mama:` summary, customer call-back list, and n8n `200` confirmation