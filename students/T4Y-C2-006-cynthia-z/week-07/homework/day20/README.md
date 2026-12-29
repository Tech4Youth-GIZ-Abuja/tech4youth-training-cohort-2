# Week 7 · Day 20 Homework — Glow & Grace Salon Intent Chatbot

A bilingual (English & Nigerian Pidgin) customer-care intent chatbot for **Glow & Grace Salon**, built with Python, `scikit-learn` (`TfidfVectorizer` + `MLPClassifier`), and a custom `clean()` tokenizer.

## Files Included
- `homework_salon_chatbot.ipynb` — Full Colab notebook (dataset creation, train/test split, evaluation, and live testing)
- `intents.json` — Salon dataset with **7 intents** and **10 example messages each** (70 patterns total):
  - `greeting`
  - `services`
  - `price`
  - `booking`
  - `hours`
  - `location`
  - `out_of_scope`
- `salon_intents.joblib` — Saved trained model pipeline

## Live Test Results (Retrained on All Data)
| User Message | Predicted Intent | Confidence | Reply Language |
| :--- | :--- | :--- | :--- |
| `"abeg how much be knotless braids"` | `price` | **99%** | Pidgin |
| `"I want to book for Saturday"` | `booking` | **99%** | Pidgin* |
| `"where una salon dey"` | `location` | **98%** | Pidgin |
| `"una dey open on sunday?"` | `hours` | **99%** | Pidgin |
| `"what is the weather in Lagos"` | `out_of_scope` | **99%** | English |

*\*Note: `"I want to book for Saturday"` triggered the Pidgin reply because `"wan"` matched as a substring inside `"want"`. Switching `is_pidgin()` to whole-word matching fixes that edge case.*

## How It Works
1. **Preprocessing:** Custom `clean()` function lowercases text, strips punctuation, and splits into tokens.
2. **Vectorization & Model:** `TfidfVectorizer(ngram_range=(1, 2))` paired with `MLPClassifier(hidden_layer_sizes=(32,), max_iter=2000)`.
3. **Out-of-Scope Protection:** Includes a dedicated `out_of_scope` intent so off-topic questions like weather or trivia are handled gracefully instead of guessing a salon intent.
4. **Persistence:** Model is saved with `joblib.dump(model, "salon_intents.joblib")` for reuse.