# Build it with AI: prompt cards for the Day 23 project
Run the ready notebook (`day23_sign_letters_cnn.ipynb`), type it from the manual, or build it with AI.

| Way | Where |
|---|---|
| **A · Gemini in Colab** | The Gemini button in Colab, or "Generate" in an empty code cell |
| **B · Any AI chat** | gemini.google.com, ChatGPT or Claude → copy the code into a new Colab code cell |
| **C · Coding agent** | Antigravity / Cursor with the day folder open: "add these cells to the notebook" |

After ANY AI code: run it, read every line, and compare the numbers with the manual.
Start every prompt with:
```text
I am a beginner. I use Google Colab with Keras 3 (TensorFlow) and pandas. My data is the Sign Language MNIST CSV at
https://huggingface.co/datasets/Royi/AmericanSignLanguageMNIST/resolve/main/AmericanSignLanguageMNIST.csv
(columns: label 0–24 without 9, pixel1…pixel784, datasetType "Train" or "Test"). Add short comments for a beginner.
```

## Step 1 · Look at the hands
```text
Load the CSV with pandas. Split it into train and test using datasetType, reshape the pixels to (28, 28, 1) and divide
by 255. Print the shapes and show 12 training pictures in a grid with their letters (label 0 = A, 1 = B, ...).
```
**Then check:** about 27,000 training and 7,000 test pictures; J and Z are missing.

## Step 2 · What does a CNN look at?
```text
With NumPy only, apply a 3×3 vertical-edge filter and a horizontal-edge filter to one picture (sliding_window_view)
and show the original and both results side by side. Then show what 2×2 max pooling does to the size.
```
**Then check:** the edge pictures light up at the edges of the fingers; pooling halves the size.

## Step 3 · A normal network vs a CNN
```text
Train two Keras models for 5 epochs (batch 128, validation_split=0.1, Adam, sparse_categorical_crossentropy):
1) Flatten → Dense(128, relu) → Dense(25, softmax); 2) a CNN: Conv2D(32, 3) → MaxPooling2D → Conv2D(64, 3) →
MaxPooling2D → Flatten → Dropout(0.3) → Dense(128) → Dense(25, softmax). Print both test accuracies.
```
**Then check:** the CNN beats the normal network on the TEST pictures, not only on validation.

## Step 4 · Mistakes and augmentation
```text
Show the 6 most common mistakes of the CNN on the test set (real letter → predicted letter) and 12 wrong pictures.
Then add RandomRotation(0.03), RandomZoom(0.05) and RandomTranslation(0.05, 0.05) layers at the start of the CNN,
train for 10 epochs and print a table comparing the three models.
```
**Then check:** augmentation should raise the test accuracy. Did it in your run?

## Step 5 · Your own hand
```text
Let me upload a photo of my hand. Convert it to grey, crop the middle square, resize to 28×28, scale to 0–1, and print
the model's top 3 letters with percentages. Then save the model as sign_letters_cnn.keras.
```
**Then check:** does it work on your hand? If not, why might that be? (Think: who and what was in the training data?)

## Any time
- **Explain:** "Explain what Conv2D and MaxPooling2D do, with a simple picture example."
- **Fix:** "Colab shows this error: (paste it). Explain it simply and fix the code."
- **Improve:** "My CNN confuses these letters: (paste). How could I fix it?"
