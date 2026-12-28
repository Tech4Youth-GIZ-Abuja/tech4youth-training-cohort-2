# Build it with AI: prompt cards for the Day 25 project
Run the ready notebook (`day25_ship_mama_model.ipynb`), type it from the manual, or build it with AI.

| Way | Where |
|---|---|
| **A · Gemini in Colab** | The Gemini button in Colab, or "Generate" in an empty code cell |
| **B · Any AI chat** | gemini.google.com, ChatGPT or Claude → copy the code into a new Colab code cell |
| **C · Coding agent** | Antigravity / Cursor with the day folder open: "add these cells to the notebook" |

After ANY AI code: run it, read every line, and compare the numbers with the manual.
Start every prompt with:
```text
I am a beginner. I use Google Colab with scikit-learn. My file mama_reviews.csv has columns review and sentiment
(positive / negative / neutral). I want to deploy a sentiment model as a Streamlit app from GitHub. Add short comments.
```

## Step 1 · Package the model
```text
Train TfidfVectorizer(ngram_range=(1, 2)) + LogisticRegression(max_iter=1000) on 75% of the reviews (stratified,
random_state=42). Save it with joblib as sentiment_model.joblib and write model_card.json with name, version 1.0.0, date,
training size, test accuracy, scikit-learn version, labels, intended use and limits. Load the file again and test it.
```
**Then check:** the loaded model gives the same answers; the card has honest limits.

## Step 2 · Test it
```text
Write run_tests(model): check 5 reviews with the expected sentiment (print ✅ or ❌), print known issues as ⚠️, and check
test accuracy is at least 0.85 (a quality gate). Return True only if everything passes.
```
**Then check:** what happens if you add a test the model fails?

## Step 3 · Build the app
```text
Write app.py for Streamlit: a title, a text area for a review, a button, then the label with an emoji, how sure the model
is, a bar chart of the probabilities, and a warning for negative reviews. Load the model with st.cache_resource. Then
test it in Colab with streamlit.testing.v1.AppTest and write requirements.txt with the exact scikit-learn version.
```
**Then check:** AppTest shows no errors and a sensible answer.

## Step 4 · Deploy
```text
Explain step by step, for a beginner, how to deploy app.py, requirements.txt and sentiment_model.joblib from a public
GitHub repository to Streamlit Community Cloud, and what to do if the app shows an error while installing.
```
**Then check:** your app has a public link that works on your phone.

## Step 5 · Monitor and retrain
```text
I have 24 new labelled reviews with new slang. Measure the model on them, retrain a v1.1 model with half of them, test
both models on the other half and on the old test set, run the same tests, and update model_card.json if v1.1 passes.
```
**Then check:** v1.1 must be better on new words AND not worse on the old reviews.

## Any time
- **Explain:** "What is MLOps? What is data drift? Explain with a restaurant example."
- **Fix:** "My Streamlit app shows this error in the logs: (paste it). Explain it simply and fix it."
- **Improve:** "How can I collect feedback from users of my Streamlit app to improve the model?"
