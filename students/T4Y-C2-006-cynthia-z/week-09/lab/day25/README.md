# Cyhara Fashion · Review Checker

A live Streamlit web app that classifies customer reviews as **positive**, **neutral**, or **negative** using a scikit-learn NLP pipeline (`TfidfVectorizer` + `LogisticRegression`). Built as part of the Tech4Youth Cohort 2 Applied AI Engineering program (Week 9, Day 25).

## Live App

[Open the live review checker](https://cyhara-review-checker.streamlit.app)

![Cyhara Fashion Review Checker v1.1.0 on mobile](live-app-mobile.png)

## Features

- **Instant sentiment prediction:** Paste any customer review to get a predicted label (`positive`, `neutral`, or `negative`) with an emoji indicator and confidence score.
- **Probability breakdown:** Displays a bar chart showing the model's predicted probabilities across all three classes.
- **One-click examples:** Includes **Example: positive** and **Example: complaint** buttons to test the app immediately.
- **Negative-review alert:** Flags unhappy customer feedback with a warning prompt to follow up.
- **Live model version & metadata:** Reads the model version, update date, and training summary directly from `model_card.json` and displays them at the top of the app and in the footer.

## Model Details

- **Model artifact:** `sentiment_model.joblib`
- **Pipeline:** `TfidfVectorizer(ngram_range=(1, 2))` + `LogisticRegression` (`scikit-learn==1.6.1`)
- **Version:** `1.1.0` (updated `2026-12-30`, tracked in `model_card.json`)
- **Training data:** 43 labelled reviews (English, Nigerian Pidgin, and custom slang)
- **Data drift update (v1.0.0 → v1.1.0):**
  - `v1.0.0` dropped to **33%** accuracy on new slang reviews (*"na fire"*, *"e choke"*, *"wahala"*, *"scam"*, *"mid"*).
  - Retrained as `v1.1.0` with labelled slang examples and custom Cyhara Fashion reviews, passing **5/5 smoke tests**, **100%** baseline test accuracy, and **92%** accuracy on the new month's slang reviews.
- **Python compatibility:** Deployed on Python 3.12 / 3.13 (`scikit-learn==1.6.1`).

## Repository Structure

```text
├── app.py                   # Streamlit web application
├── requirements.txt         # Pinned dependencies (scikit-learn==1.6.1, joblib, streamlit)
├── sentiment_model.joblib   # Trained sentiment classification pipeline (v1.1.0)
├── model_card.json          # Model version and metadata
└── live-app-mobile.png      # Mobile screenshot of the live v1.1.0 app