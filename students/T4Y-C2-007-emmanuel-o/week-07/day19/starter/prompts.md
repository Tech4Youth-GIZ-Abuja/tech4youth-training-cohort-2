# Build it with AI: prompt cards for the Day 19 project
Run the ready notebook (`day19_digits_pytorch.ipynb`), type it by hand from the manual, or build it with AI:
**A · Gemini in Colab** (✨ button), **B · any AI chat** (copy the code into a Colab cell), **C · a coding agent**.

Start every prompt with:
```text
I am a beginner. I use Google Colab with PyTorch and torchvision (use torchvision.transforms.v2).
Use the GPU if available, otherwise the CPU. Add short comments for a beginner.
```
After ANY AI code: run it, read it, and check the shapes it prints.

---

## Step 1 · Tensors
```text
Show me PyTorch tensor basics with small examples: create a 2×3 tensor, print its shape and dtype,
multiply it by 10, sum each column, reshape it to one line, and flatten a random 28×28 "picture".
```
**Then check:** a 28×28 picture flattened has 784 numbers.

## Step 2 · Data loader
```text
Load MNIST with torchvision.datasets.MNIST (train and test, download=True) and the transform
v2.Compose([v2.ToImage(), v2.ToDtype(torch.float32, scale=True)]). Make DataLoaders (batch 64, shuffle for training).
Show one batch's shape and the first 10 pictures with their labels.
```
**Then check:** one batch is [64, 1, 28, 28].

## Step 3 · The model class
```text
Write an nn.Module class DigitReader: Flatten, Linear(784, 128), ReLU, Dropout(0.2), Linear(128, 10), with a forward
method. Move it to the device, print it and count its parameters.
```
**Then check:** about 101,770 parameters, the same as the Day 18 Keras model.

## Step 4 · Training loop
```text
Train DigitReader for 3 epochs with CrossEntropyLoss and Adam(lr=1e-3). For every batch: predict, compute the loss,
zero_grad, backward, step. After each epoch print the test accuracy, then plot accuracy per epoch and print the time taken.
```
**Then check:** accuracy goes up each epoch and ends around 97%.

## Step 5 · Compare and save
```text
Train scikit-learn LogisticRegression(max_iter=200) on the first 10,000 MNIST training pictures (flattened, scaled 0–1)
and test it on the 10,000 test pictures. Make a pandas table comparing scikit-learn, TensorFlow (my Day 18 result)
and PyTorch: model, test accuracy, seconds to train, what you write. Then save the PyTorch model's state_dict.
```
**Then check:** the numbers in the table come from YOUR runs, not the AI's guesses.

## Model families
Use these with section 4 of the slides and manual (CNNs, RNNs, Transformers, diffusion models). Any AI chat works; no Colab needed for the first one.
```text
Explain CNNs, RNNs, Transformers and diffusion models to a beginner. For each: one everyday example from Nigeria,
what kind of data it is good at, and one AI tool I may have used that is built on it. Use a table, then give me
a 3-question quiz (one question at a time) to check I understood.
```
```text
In Colab with PyTorch, show me one layer from each family with random data and print the shapes:
nn.Conv2d(1, 16, kernel_size=3) on 64 pictures of 28×28, nn.LSTM(50, 64, batch_first=True) on 8 sentences of 12 words,
and nn.TransformerEncoderLayer(64, nhead=4, batch_first=True). Explain every shape in one sentence.
```
**Then check:** the CNN gives [64, 16, 26, 26], the LSTM and the Transformer give [8, 12, 64]. If the AI names an example tool, ask "how do you know?": it can be wrong.

---
## Any time
- **Explain:** "Explain loss.backward() and optimizer.step() like I'm learning to ride a bicycle."
- **Fix:** "Colab shows this error: (paste it). Explain it simply and fix the code."
- **Compare:** "What is the same and what is different between my Keras code and my PyTorch code? Make a table."
