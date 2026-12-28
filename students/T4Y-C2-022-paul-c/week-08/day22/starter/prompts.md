# Build it with AI: prompt cards for the Day 22 project
Run the ready notebook (`day22_fake_news_detective.ipynb`), type it from the manual, or build it with AI.

| Way | Where |
|---|---|
| **A · Gemini in Colab** | The Gemini button in Colab, or "Generate" in an empty code cell |
| **B · Any AI chat** | gemini.google.com, ChatGPT or Claude → copy the code into a new Colab code cell |
| **C · Coding agent** | Antigravity / Cursor with the day folder open: "add these cells to the notebook" |

After ANY AI code: run it, read every line, and compare the numbers with the manual.
Start every prompt with:
```text
I am a beginner. I use Google Colab with pandas and scikit-learn. My data is the public Hugging Face file
https://huggingface.co/datasets/ErfanMoosaviMonazzah/fake-news-detection-dataset-English/resolve/main/test.tsv
(tab-separated; columns title, text, subject, date, label; label 0 = fake, 1 = real). Add short comments for a beginner.
```

## Step 1 · Look at the data
```text
Load the file with pandas (sep="\t"), drop rows without title or text, add a column kind ("fake"/"real") from label,
and show the counts, 8 random titles, and a bar chart of the median article length for fake and real.
```
**Then check:** about 8,000 articles, roughly half fake and half real.

## Step 2 · Train a classifier
```text
Join title and text. Split 80/20 (stratified, random_state=42). Use TfidfVectorizer(stop_words="english", max_df=0.7,
min_df=3) and LogisticRegression(max_iter=1000). Print the test accuracy and show a confusion matrix chart.
```
**Then check:** very high accuracy (about 97% in our run). Too good to be true?

## Step 3 · Detective work
```text
Show the 15 words that push most towards fake and towards real (logistic regression coefficients). Then count in how
many fake and real articles these words appear: "featured image", "getty", "wednesday", "reuters".
```
**Then check:** which words are about the SOURCE (image credits, days of the week) rather than the truth?

## Step 4 · Remove the shortcuts
```text
Remove these words from the text with a regular expression (whole words, any case): days of the week, reuters,
featured, image, images, getty, pic, video, via, watch, com, http, twitter. Retrain and compare the accuracy and top
words. Then count how many fake and real titles contain a word of 4 or more capital letters.
```
**Then check:** accuracy stays high; the top words are now about style and topic.

## Step 5 · Your own headlines
```text
Predict how likely each of these made-up headlines is "real" (predict_proba) and print it as a percentage:
(paste 5 headlines). Then write 3 short points about why a model that judges writing style cannot decide what is true.
```
**Then check:** does the fake "(Reuters)" headline fool it? Write your own conclusion, not the AI's.

## Any time
- **Explain:** "What is a shortcut (spurious correlation) in machine learning? Give a simple example."
- **Fix:** "Colab shows this error: (paste it). Explain it simply and fix the code."
- **Think:** "How do professional fact-checkers check a viral WhatsApp message? List the steps."
