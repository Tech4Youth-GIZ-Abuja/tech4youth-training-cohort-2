# Tech4Youth · Cohort 2 — Week 6 Homework: Fashion-MNIST & Tuning

Weekend homework comparing the `784 → 128 → 10` Keras 3 baseline on Fashion-MNIST (`keras.datasets.fashion_mnist`) and evaluating four tuning changes.

## Folder Contents
- `homework_week6.ipynb` — Colab notebook with Fashion-MNIST baseline and 4 tuning runs
- `README.md` — Results summary and 5-sentence explanation
- `prompts.md` — AI prompts and notes used during the homework

## Task 2 · Fashion-MNIST Baseline
- **Architecture:** `Input(shape=(28, 28))` → `Flatten()` → `Dense(128, relu)` → `Dropout(0.2)` → `Dense(10)` logits
- **Training:** 5 epochs (`validation_split=0.1`), Adam, `SparseCategoricalCrossentropy(from_logits=True)`
- **Test accuracy:** **86.62%** (lower than MNIST's 97.8% because clothing silhouettes and textures overlap more than digits)

## Task 3 · Tuning Table (4 Changes)
| Experiment | Change | Test Accuracy | vs. Baseline (`86.62%`) |
|---|---|---:|---:|
| Baseline | `128` neurons, `Dropout(0.2)`, 5 epochs | `86.62%` | — |
| Change 1 (Smaller) | `Dense(32)`, 5 epochs | `85.29%` | `-1.33%` |
| Change 2 (Bigger) | `Dense(256)`, 5 epochs | `86.42%` | `-0.20%` |
| Change 3 (Deeper) | Add `Dense(64, relu)`, 5 epochs | `87.32%` | `+0.70%` |
| Change 4 (Longer) | `epochs=10`, `Dense(128)` | `87.61%` | `+0.99%` |

## Task 4 · How a Network Learns (For a Friend)
Think of a neural network like a student learning to tell clothes or digits apart by flipping through flashcards. First, it turns a picture into numbers and makes a wild guess using random internal knobs called weights. Next, a scoring rule measures how far off that guess was from the real answer, and the network nudges those knobs backward to reduce the mistake. It repeats this guess-and-nudge loop thousands of times across batches, while tricks like Dropout keep it from lazily memorizing just one example. Finally, you test it on brand-new pictures it has never seen to prove it actually learned the pattern instead of cramming.