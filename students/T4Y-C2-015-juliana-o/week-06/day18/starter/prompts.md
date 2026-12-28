# Build it with AI: prompt cards for the Day 18 project
Run the ready notebook (`day18_digits_tensorflow.ipynb`), type it by hand from the manual, or build it with AI:
**A · Gemini in Colab** (✨ button), **B · any AI chat** (copy the code into a Colab cell), **C · a coding agent**.

Start every prompt with:
```text
I am a beginner. I use Google Colab with TensorFlow and Keras 3 (from tensorflow import keras).
Use keras.Input(shape=...) as the first layer. Add short comments for a beginner.
```
After ANY AI code: run it, read it, and check the shapes it prints (28×28 pictures, 10 classes).

---

## Step 1 · Look at the data
```text
Load MNIST with keras.datasets.mnist.load_data(). Print the shapes, show the first 10 training pictures in a row
with their labels as titles, then scale the pixels to 0–1.
```
**Then check:** 60,000 training and 10,000 test pictures; the titles match the digits.

## Step 2 · Build the network
```text
Build a keras.Sequential model: Input(shape=(28, 28)), Flatten, Dense(128, relu), Dropout(0.2), Dense(10).
Show model.summary() and explain what each layer does in one line.
```
**Then check:** the summary shows about 100,000 parameters.

## Step 3 · Train it
```text
Compile the model with the adam optimizer, SparseCategoricalCrossentropy(from_logits=True) and accuracy.
Train for 5 epochs with validation_split=0.1, then plot training and validation accuracy per epoch.
```
**Then check:** accuracy goes up every epoch and ends around 97–98%.

## Step 4 · Test and look at mistakes
```text
Evaluate the model on the test set and print the accuracy. Then find the test pictures it got wrong and show
10 of them with "AI: x / real: y" as titles.
```
**Then check:** the accuracy is close to the validation accuracy from Step 3.

## Step 5 · My own handwriting + save
```text
Write a function that opens a photo of one handwritten digit (dark ink on white paper) with PIL, makes it black
and white, inverts it, resizes it to 28×28 and scales it to 0–1. Upload a photo in Colab with files.upload(),
predict the digit with my model and show the picture with the prediction and how sure it is. Then save the model
as digits_tensorflow.keras.
```
**Then check:** try 3 photos. If it's wrong, is the digit centred and the ink thick enough?

---
## Any time
- **Explain:** "Explain epochs, loss, accuracy and dropout using a football training example."
- **Fix:** "Colab shows this error: (paste it). Explain it simply and fix the code."
- **Improve:** "My test accuracy is X%. Suggest one change to try (neurons, layers, epochs) and why."
