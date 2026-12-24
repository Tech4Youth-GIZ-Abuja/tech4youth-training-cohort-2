# Week 7 · Day 19 — PyTorch Tensors & `DigitReader`

- **Student:** Cynthia (`Cyhara`) · ID: `T4Y-C2-006`
- **Environment:** Google Colab · PyTorch `2.14.1+cpu`
- **Model:** `DigitReader` (`784 -> 128 -> 10`, ReLU, Dropout `0.2`, `101,770` parameters)
- **Saved weights:** `digits_pytorch.pth` (reloaded and verified at `97.0%` test accuracy)

## Framework Comparison

| Framework | Model | Test Accuracy | Seconds | You Write | Lines of Code |
| :--- | :--- | :--- | :--- | :--- | :--- |
| scikit-learn | logistic regression (10k train) | 90.5% | 23 | fit / score | ~3 |
| TensorFlow + Keras | `784 -> 128 -> 10` | 97.8% | - | compile / fit | ~10 |
| PyTorch | `784 -> 128 -> 10` | 97.0% | 61 | the training loop | ~25 |

> **Day 18 note:** `97.8%` is my Day 18 TensorFlow/Keras MNIST digit benchmark (`86.62%` was my Fashion-MNIST run, where overlapping clothing shapes lower accuracy).

## Training & Stretch Findings

- **DataLoader & batching:** MNIST has 60,000 train and 10,000 test images (`[batch, 1, 28, 28]`). At `batch_size=128`, `len(train_loader)` is `469`.
- **Architecture stretch:** A `256 -> 64 -> 10` `DigitReader` variant still outputs `[64, 10]` and has `218,058` parameters.
- **Epoch scaling:** 3 epochs hit `97.0%` (`94.5% -> 96.2% -> 97.0%`); 5 epochs reached `97.5%`.
- **Removing `optimizer.zero_grad()`:** Gradients accumulated across batches, causing noisy loss and dropping 1-epoch test accuracy to `80.5%`.

### Optimizer Bonus (3 Epochs, Fresh `DigitReader`)

| Optimizer | Learning Rate | Test Accuracy | Time |
| :--- | :--- | :--- | :--- |
| Adam | `1e-3` | 97.0% | 61s |
| SGD | `0.1` | 95.7% | 51s |
| SGD | `0.01` | 90.4% | 51s |

## Framework Choices

- **Mama's sales (tabular / business data):** **scikit-learn** first for fast baselines, simple pipelines, and interpretable feature weights.
- **Digits (images / training control):** **PyTorch** when I want explicit control over the training loop and custom modules (or Keras for rapid prototyping).

## Files in This Folder

- `day19_tensors.ipynb` — Colab notebook with Steps 1–5 and stretch runs
- `comparison_table.png` — Screenshot of the final comparison table
- `README.md` — Summary, notes, and tables
- `digits_pytorch.pth` — Saved `state_dict` (if included by repo rules)