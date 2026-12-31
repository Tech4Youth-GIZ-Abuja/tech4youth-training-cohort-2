# Week 9 · Homework — Deployed AI Apps & Reflection (Cyhara Fashion)

Two live Streamlit applications built and deployed for **Cyhara Fashion** as part of the **Tech4Youth Cohort 2 Applied AI Engineering** program (Week 9).

---

## Task 1: Review Checker (`week-09/day25`)

- **Live App:** [Cyhara Fashion · Review Checker (v1.1.0)](https://cyhara-review-checker.streamlit.app)
- **What it does:** Classifies customer reviews as **positive**, **neutral**, or **negative** using a scikit-learn NLP pipeline (`TfidfVectorizer` + `LogisticRegression`), displays a confidence bar chart, and tracks live model version metadata from `model_card.json`.
- **Update highlight:** Retrained from `v1.0.0` to `v1.1.0` (`2026-12-30`) on **43 labelled reviews** (English, Nigerian Pidgin, and custom slang) to fix data drift, passing 5/5 smoke tests and recovering slang accuracy from 33% to 92%.

![Cyhara Fashion Review Checker v1.1.0 on mobile](live-app-mobile2.png)

---

## Task 2: Ship Another Model — Tolu Intent Classifier (`week-09/homework/`)

- **Model:** Day 20 **Tolu Intent Classifier** (`tolu_intents.joblib` + `intents_v2.json`)
- **Version:** `1.0.0` (updated `2026-12-30`, tracked in `model_card.json`)
- **Pipeline:** `TfidfVectorizer(tokenizer=clean, ngram_range=(1, 2))` + `MLPClassifier` (`scikit-learn==1.6.1`)
- **Training data:** **156 labelled examples across 13 intents** (English & Nigerian Pidgin, including `location` and `out_of_scope`)
- **Repository files:** `app.py`, `requirements.txt`, `tolu_intents.joblib`, `intents_v2.json`, and `model_card.json`
- **Live App:** *[Add your `tolu-intent-checker` Streamlit URL here]*

---

## Task 3: User Feedback (3 Testers)

Tested on mobile (`Android / Chrome`) against the live **Tolu · Cyhara Fashion Intent Chatbot (`v1.0.0`)**:

- **Tester 1 — Delivery in Pidgin:**
  - **Prompt:** `"Abeg do you deliver to Kano?"`
  - **Result:** Detected `delivery` (98% confident) — *"Yes, we dey deliver and do waybill! Where you dey so I fit tell you the fee?"*
  - **What they said:** "It understood my Pidgin straight away and answered like a real shop attendant. It felt quick and easy to use on my phone."

- **Tester 2 — Out-of-Scope Question:**
  - **Prompt:** `"What's the highest currency in the world?"`
  - **Result:** Detected `out_of_scope` (20% confident) — *"I can only help with Cyhara Fashion: catalog, prices, tailoring, orders, delivery, and store info."*
  - **What they said:** "I tried to trick it with a random question and it stayed on topic instead of making up an answer. That made it feel more trustworthy, even though the percentage looked low."

- **Tester 3 — Pricing in Pidgin:**
  - **Prompt:** `"abeg how much be lace gown"`
  - **Result:** Detected `price` (89% confident) — *"Price dey depend on the style wey you want, starting from ₦15,000. Which outfit you wan price?"*
  - **What they said:** "I liked that it gave me a starting price in Naira right away without needing to message someone first. Very straightforward on mobile."

---

## Task 4: The Project I'm Proudest Of (and Why)

The project I'm proudest of is my **AI Fashion Capstone** for **Cyhara Fashion**—turning everyday tailoring, styling, and customer-care workflows into a real, usable AI-powered experience rather than leaving them as isolated class exercises.

- **What I built:** A connected set of tools around my brand, including the **Tolu** bilingual (English and Nigerian Pidgin) customer-care assistant and intent classifier, the **Cyhara Fashion Review Checker** (`v1.1.0`), and full-stack styling features such as measurement/fit support, outfit pairings, and quote/concierge workflows.
- **Challenge I solved:** Real customer messages are messy—mixing Pidgin, slang, and edge cases—so early versions either missed context or became overconfident on drift and out-of-scope prompts. Retraining with domain examples, adding guardrails, and shipping live Streamlit apps forced me to verify models end-to-end instead of trusting notebook scores alone.
- **Why it matters to me:** It shows I can bridge applied AI engineering with a business I actually care about, building tools that feel natural to real shoppers on their phones.