# Day 19 Prompts Log

- **Step 2 (Stretch):** Configure `DataLoader` with `batch_size=128`, print `len(train_loader)` and batch shape, and plot an `8x16` grid of labels and images.
- **Step 3 (Model class):** Implement `DigitReader(nn.Module)` (`Flatten`, `Linear(784, 128)`, `ReLU`, `Dropout(0.2)`, `Linear(128, 10)`), verify `101,770` parameters, and test a `256 -> 64 -> 10` variant.
- **Step 4 (Training & ablation):** Train `DigitReader` for 3 epochs with `CrossEntropyLoss` and `Adam(lr=1e-3)`, plot the learning curve, run a 5-epoch logging pass (every 200 batches), and test 1 epoch with `optimizer.zero_grad()` removed.
- **Step 5 (Compare, save & bonus):** Benchmark `LogisticRegression(max_iter=200)` on 10,000 MNIST samples, build the comparison table with Day 18's `97.8%` MNIST accuracy and a `lines of code` column, save/reload `digits_pytorch.pth`, and compare `SGD` at `lr=0.1` and `lr=0.01`.