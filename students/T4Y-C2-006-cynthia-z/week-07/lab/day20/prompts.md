# Day 20 Prompts — Tolu Intent Chatbot

## Context
Building Tolu, a bilingual English and Nigerian Pidgin intent chatbot for Cyhara Fashion (storefront catalog, pricing in ₦, tailoring/sizing, delivery, hours, allergies/care, greetings, and goodbyes).

## Step 1 · Look at the text
Load `intents.json` into a pandas DataFrame with one row per pattern (`message`, `intent`). Print the intent and message counts, display 8 random rows, plot a horizontal bar chart of examples per intent, and write `clean(text)` to lowercase, keep letters, numbers, `₦`, and spaces, then split into tokens.