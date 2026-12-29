# Week 7 · Day 20 — Tolu Intent Chatbot (Cyhara Fashion)

A bilingual (English & Nigerian Pidgin) customer-care intent chatbot for **Cyhara Fashion**, built with Python, `scikit-learn` (`TfidfVectorizer` + `MLPClassifier`), and a custom `clean()` tokenizer.

## Files Included
- `day20_tolu_intent_chatbot.ipynb` — Full Colab notebook (Steps 1–5, Stretch Challenges, and Bonus)
- `intents_v2.json` — Updated dataset with **13 intents** and **156 example messages** (includes `location` and `out_of_scope`)
- `tolu_intents.joblib` — Saved trained model pipeline
- `tolu_location_chat.png` / `tolu_model_test.png` — Screenshots verifying `location`, `out_of_scope`, and `price` predictions

## Task 3 (Bonus): Fixing the Out-of-Scope Weather Question
Initially, Tolu had no `out_of_scope` intent, so it picked the closest known class with high confidence even when a question had nothing to do with Cyhara Fashion. Raising `THRESHOLD` from `0.35` to `0.6` did not catch it because the model was overconfident.

| Test Message | Before (`out_of_scope` not added) | After (`out_of_scope` intent added) |
| :--- | :--- | :--- |
| `"what is the weather in Lagos"` | `price` (**81% sure**) — *wrongly confident* | `out_of_scope` (**99% sure**) — *fixed* |

## Task 4: 3 Messages the Bot Got Wrong (and Why)
From the Step 3 evaluation on the unseen test split:

1. **`"abeg send aza"`**
   - **Real:** `payment` | **Predicted:** `greeting`
   - **Why:** Shared trigger word—`"abeg"` appears in both `greeting` and `payment` patterns, pulling the model toward `greeting` on a short message.
2. **`"when will my order arrive"`**
   - **Real:** `delivery` | **Predicted:** `order_status`
   - **Why:** Vocabulary overlap—words like `"when will"` and `"order"` appear heavily in both `delivery` and `order_status`, making them hard to separate on a small dataset.
3. **`"hello tolu"`**
   - **Real:** `greeting` | **Predicted:** `goodbye`
   - **Why:** Tiny vocabulary overlap—short greetings share very few unigrams/bigrams with the rest of the `greeting` training split, so the model fell back to low-confidence weights for `goodbye`.

## Model Experiment (Stretch Challenge)
Comparing vectorizers and hidden layer sizes on the initial test split:
- `TF-IDF (32,)`: **36%**
- `TF-IDF (64,)`: **42%**
- `CountVectorizer (32,)`: **45%**

## Standalone Model Verification
Loaded `tolu_intents.joblib` back from disk and verified:
- `"abeg where una shop dey?"` → `location` (**97% sure**)
- `"what is the weather in Lagos"` → `out_of_scope` (**99% sure**)
- `"abeg how much be ankara gown"` → `price` (**99% sure**)