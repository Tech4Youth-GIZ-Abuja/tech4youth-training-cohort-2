# Week 6, Day 18: MNIST Digit Classifier

A Keras 3 (`Sequential` with `keras.Input`) neural network trained on the MNIST handwritten digits dataset, evaluated on unseen test data, saved to disk, and tested against a real-world handwritten photo.

## Folder Contents
- `day18_mnist.ipynb` — Google Colab notebook with setup, EDA, model building, training, error analysis, real-photo test, and model export
- `prompts.md` — AI prompt context (`Keras 3`, `keras.Input`) and per-step prompts/notes
- `README.md` — Project summary and results
- `screenshots/learning-curve.png` — Step 3 training vs. validation accuracy curve
- `screenshots/real-digit-test.png` — Step 5 real-photo test (`download (4).png`)
- `digits_tensorflow.keras` — Saved Keras model (if included in submission)

## Dataset & Preprocessing (Step 1)
- **Training set:** 60,000 grayscale images (`28 × 28`), including `6,265` images labeled `7`
- **Test set:** 10,000 grayscale images (`28 × 28`)
- **Scaling:** Pixel values normalized from `0–255` to `0.0–1.0`

## Model Architecture (Step 2)
Baseline shape: `784 → 128 → 10` (**101,770** trainable parameters)
- `Input(shape=(28, 28))`
- `Flatten()` (`0` params)
- `Dense(128, activation="relu")` (`100,480` params)
- `Dropout(0.2)` (`0` params)
- `Dense(10)` logits (`1,290` params)

### Architecture Stretch Checks
| Variant | Total Params | Notes |
|---|---:|---|
| Baseline (`128` units) | 101,770 | Used for Steps 3–5 |
| Smaller (`32` units) | 25,450 | ~75% fewer parameters |
| Deeper (added `Dense(64, relu)`) | 109,386 | +7,616 parameters over baseline |

## Training & Ablations (Step 3)
- **Optimizer / Loss:** `adam`, `SparseCategoricalCrossentropy(from_logits=True)`, metric: `accuracy`
- **5-epoch baseline (`validation_split=0.1`):** Final `val_accuracy` **0.9782** (`val_loss` **0.0726**, peak `val_accuracy` **0.9800** at Epoch 4)
- **10-epoch run (with Dropout):** Final `val_accuracy` **0.9817** (`55.24s`)
- **10-epoch run (no Dropout):** Training accuracy reached **0.9952**, while `val_loss` drifted up to **0.0902** (`val_accuracy` **0.9787**, `53.91s`), confirming Dropout reduces overfitting
- **Timing check:** `4.96s` for 1 epoch on active `['CPU', 'GPU']` runtime

## Evaluation & Mistake Analysis (Step 4)
- **Test accuracy:** **97.8%** (**223 mistakes** out of 10,000 unseen test images)
- **Most error-prone real digits:** `9` (35 mistakes), `8` (34), and `4` (29); cleanest were `1` (10) and `0` (11)
- **Typical patterns:** Stroke/loop collisions such as `4 ↔ 2/9`, `8 ↔ 2`, `6 ↔ 0`, and `5 ↔ 6/3`. Softmax inspection on the first 10 errors showed both close calls (e.g., `real 6 -> AI 0` at `50.9%` vs `48.8%`) and overconfident misses (e.g., `real 2 -> AI 7` at `99.5%`).

## Real-World Handwriting Test & Export (Step 5)
- Tested a cropped photo of a handwritten `8`; the model predicted `0` at **21%** confidence[cite: 2].
- **Main causes:** Right-edge border/noise artifacts, thinner strokes, and centering differences compared to MNIST[cite: 2].
- Saved trained model as `digits_tensorflow.keras`.