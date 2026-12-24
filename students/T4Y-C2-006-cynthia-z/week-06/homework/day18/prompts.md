# Week 6 Homework — Prompts Log

## Context Line
I am using Keras 3 in Google Colab with `keras.Input` (not `input_shape` inside `Dense`). Give me one runnable code cell at a time.

---

## Task 2 · Fashion-MNIST Baseline
**Prompt:**
Swap `keras.datasets.mnist` for `keras.datasets.fashion_mnist`, normalize pixel values to 0–1, build the same `784 -> 128 -> 10` Keras 3 `Sequential` model (`Flatten`, `Dense(128, relu)`, `Dropout(0.2)`, `Dense(10)` logits), train for 5 epochs with `validation_split=0.1`, and print the test accuracy.

**Result:**
- Final validation accuracy: `0.8740`
- Test accuracy: **86.62%**

---

## Task 3 · Tuning Table (4 Changes)

### Change 1 — Smaller (`Dense(32)`, 5 epochs)
**Prompt:**
Give me one Colab cell to train a smaller Fashion-MNIST model with `Dense(32, activation="relu")` and `Dropout(0.2)` for 5 epochs, then print the test accuracy.

**Result:** `85.29%` (`-1.33%` vs. baseline)

### Change 2 — Bigger (`Dense(256)`, 5 epochs)
**Prompt:**
Give me one Colab cell to train a bigger Fashion-MNIST model with `Dense(256, activation="relu")` and `Dropout(0.2)` for 5 epochs, then print the test accuracy.

**Result:** `86.42%` (`-0.20%` vs. baseline)

### Change 3 — Deeper (add `Dense(64, relu)`, 5 epochs)
**Prompt:**
Give me one Colab cell to train a deeper Fashion-MNIST model by adding a `Dense(64, activation="relu")` hidden layer after `Dropout(0.2)` for 5 epochs, then print the test accuracy.

**Result:** `87.32%` (`+0.70%` vs. baseline)

### Change 4 — Longer (`epochs=10`, `Dense(128)`)
**Prompt:**
Give me one Colab cell to train the baseline `Dense(128)` Fashion-MNIST model for `epochs=10` instead of 5, then print the test accuracy.

**Result:** `87.61%` (`+0.99%` vs. baseline)

---

## Task 4 · Explain How a Network Learns
**Prompt:**
Write a clear 5-sentence explanation of how a neural network learns, written for a friend with no ML background.