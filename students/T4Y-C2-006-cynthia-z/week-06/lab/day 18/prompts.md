# Tech4Youth · Week 6 · Day 18 — Prompts Log
Context: Use Keras 3 with TensorFlow backend and `keras.Input`.

## Step 1 Prompt
Load MNIST with `keras.datasets.mnist.load_data()`. Print the shapes, show the first 10 training pictures in a row with their labels as titles, then scale the pixels to 0–1.

## Step 2 Prompt
Build a `keras.Sequential` model: `Input(shape=(28, 28))`, `Flatten`, `Dense(128, relu)`, `Dropout(0.2)`, `Dense(10)`. Show `model.summary()` and explain what each layer does in one line.