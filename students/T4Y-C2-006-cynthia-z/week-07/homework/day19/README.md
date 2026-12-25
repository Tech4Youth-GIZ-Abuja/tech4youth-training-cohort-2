# Week 7 · Day 19 Homework — Fashion-MNIST in PyTorch

## Training Results (3 Epochs)

| Epoch | Test Accuracy | Notes |
| :--- | :--- | :--- |
| 1 | 83.93% | `Adam(lr=1e-3)`, `CrossEntropyLoss`, `batch_size=64` |
| 2 | 85.54% | Steady climb |
| 3 | 86.54% | Completed in `23s` on CPU |

## Comparison vs. Day 18 Homework

| Metric | PyTorch (Day 19 Homework) | TensorFlow / Keras (Day 18) | Delta |
| :--- | :--- | :--- | :--- |
| Dataset | Fashion-MNIST | Fashion-MNIST | Same |
| Final Test Accuracy | 86.54% | 86.62% | -0.08% |
| Device / Runtime | CPU (`23s`) | — | — |

### Key Takeaway
Both frameworks land right around **86.5%–86.6%** on Fashion-MNIST, confirming that the ~10-point gap compared to MNIST digits (**97.0%** PyTorch / **97.8%** Keras) comes from overlapping garment silhouettes and textures rather than framework differences.

## Files in This Folder

- `fashion_mnist_pytorch.ipynb` — Fashion-MNIST PyTorch training notebook
- `README.md` — Summary and Day 18 comparison
- Screenshot of the 3-epoch training output (`83.93% -> 85.54% -> 86.54%`, `23s` on CPU)