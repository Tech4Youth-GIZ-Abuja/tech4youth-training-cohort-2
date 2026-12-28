# Build it with AI: prompt cards for the Day 21 project
Run the ready notebook (`day21_sentiment_reviews.ipynb`), type it from the manual, or build it with AI.

| Way | Where |
|---|---|
| **A · Gemini in Colab** | The Gemini button in Colab, or "Generate" in an empty code cell |
| **B · Any AI chat** | gemini.google.com, ChatGPT or Claude → copy the code into a new Colab code cell |
| **C · Coding agent** | Antigravity / Cursor with the day folder open: "add these cells to the notebook" |

After ANY AI code: run it, read every line, and compare the numbers with the manual.
Start every prompt with:
```text
I am a beginner. I use Google Colab with pandas, nltk and scikit-learn. My file mama_reviews.csv has columns
review, stars, customer and sentiment (positive / negative / neutral); reviews are in English and Nigerian Pidgin.
Add short comments for a beginner.
```

## Step 1 · Look at the reviews
```text
Load mama_reviews.csv. Show how many reviews per sentiment, 8 random reviews, and a crosstab of sentiment vs stars.
```
**Then check:** about 150 reviews per sentiment; the stars mostly agree with the label.

## Step 2 · Rule-based (VADER)
```text
Use NLTK's VADER SentimentIntensityAnalyzer (download vader_lexicon). Label each review positive if the compound
score is above 0.05, negative if below -0.05, otherwise neutral. Print the accuracy and show 8 reviews it got wrong.
```
**Then check:** VADER struggles with Pidgin (about 55% in our run).

## Step 3 · Machine learning
```text
Split the reviews 75/25 (stratified, random_state=42). Train a pipeline TfidfVectorizer(ngram_range=(1, 2)) +
LogisticRegression(max_iter=1000). Print the accuracy, a classification report and a confusion matrix chart.
```
**Then check:** much better than VADER on Mama's reviews (about 93% in our run).

## Step 4 · Why did it decide that?
```text
Show the 8 words with the highest weight for each sentiment from the logistic regression coefficients.
Then predict the sentiment of 5 sentences of my own, including one with sarcasm and "Not bad at all".
```
**Then check:** do the top words make sense? Which of your sentences fooled it?

## Step 5 · Weekly report
```text
Classify a list of 10 new reviews, show a bar chart of how many are positive, negative and neutral, and print a short
message for Mama with the counts and the unhappy reviews to follow up. Save the model with joblib.
```
**Then check:** read the unhappy reviews yourself: are they really unhappy?

## Any time
- **Explain:** "What are precision and recall? Explain with Mama's reviews as the example."
- **Fix:** "Colab shows this error: (paste it). Explain it simply and fix the code."
- **Improve:** "My model gets these reviews wrong: (paste). Suggest new training examples to add."
