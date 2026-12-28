# Build it with AI: prompt cards for the Day 20 project
Run the ready notebook (`day20_tolu_intent_chatbot.ipynb`), type it from the manual, or build it with AI.

| Way | Where |
|---|---|
| **A · Gemini in Colab** | The Gemini button in Colab, or "Generate" in an empty code cell |
| **B · Any AI chat** | gemini.google.com, ChatGPT or Claude → copy the code into a new Colab code cell |
| **C · Coding agent** | Antigravity / Cursor with the day folder open: "add these cells to the notebook" |

After ANY AI code: run it, read every line, and compare the numbers with the manual.
Start every prompt with:
```text
I am a beginner. I use Google Colab with pandas and scikit-learn. My file intents.json has a list "intents";
each has "tag", "patterns" (example customer messages in English and Nigerian Pidgin) and "responses".
Add short comments for a beginner.
```

## Warm-up · Text preprocessing and encodings (unscored)
For the warm-up notebook `day20_warmup_nlp_basics.ipynb` (it follows the video "Complete NLP Machine Learning In One Shot").
```text
I am a beginner using Google Colab. Using NLTK, show me tokenization (sentences and words), stemming (Porter and
Snowball), lemmatization with WordNet, stopword removal and part-of-speech tags on this sentence: (your sentence).
Include the nltk.download lines. Then show one-hot encoding, bag of words, 2-grams and TF-IDF for these 3 sentences
as pandas tables: "the food is good", "the food is bad", "jollof is amazing". Add short comments for a beginner.
```
```text
Explain word vectors (the Word2Vec idea) for a beginner. Make up 5-number vectors for boy, girl, man, woman, king,
queen, jollof and rice, show the cosine similarity table, check that king - man + woman is closest to queen, and draw
the words in 2-D with PCA.
```
**Then check:** stems can be non-words ("history" → "histori"); "is" gets the smallest TF-IDF weight; king − man + woman → queen. If you get a `LookupError`, the AI used an old NLTK name: paste the error back.

## Step 1 · Look at the text
```text
Load intents.json into a pandas table with one row per pattern (columns message, intent). Show 8 random rows and a
bar chart of examples per intent. Then write a clean(text) function: lower case, remove punctuation (keep letters,
numbers and ₦), split into words.
```
**Then check:** 11 intents, 132 messages; clean("How much be Fried Rice??") gives ['how', 'much', 'be', 'fried', 'rice'].

## Step 2 · Words to numbers
```text
Show the difference between CountVectorizer (bag of words) and TfidfVectorizer on these 3 sentences:
"how much is jollof", "how much be chicken", "is jollof spicy". Show both as pandas tables and explain in 2 lines.
```
**Then check:** words in many sentences ("how", "much") get smaller TF-IDF weights.

## Step 3 · Train the neural network
```text
Split the messages 75/25 (stratified, random_state=42). Build a pipeline: TfidfVectorizer(tokenizer=clean,
token_pattern=None, ngram_range=(1, 2)) + MLPClassifier(hidden_layer_sizes=(32,), max_iter=2000, random_state=42).
Train, print the test accuracy, and show the test messages it got wrong.
```
**Then check:** it is tested on messages it never saw (about 75% in our run).

## Step 4 · The chatbot
```text
Retrain on all messages. Write tolu(message): use predict_proba, and if the highest probability is below THRESHOLD = 0.35
reply "Sorry, I didn't understand. Please message us on WhatsApp: 0800-000-0000"; otherwise reply with a random response
for that intent, showing the intent and how sure it was. Test 5 messages, then add a chat loop that stops on "bye".
```
**Then check:** try a question Tolu can't answer (weather). Is it wrongly "sure"?

## Step 5 · A new intent
```text
Add a new intent "location" with 10 example messages (English and Pidgin) and one response with the shop address
(Plot 14, Aminu Kano Crescent, Wuse 2, Abuja). Retrain and test it. Save the model with joblib and the new intents file.
```
**Then check:** "abeg where una shop dey?" → location.

## Any time
- **Explain:** "Explain this cell line by line for a beginner: (paste the code)."
- **Fix:** "Colab shows this error: (paste it). Explain it simply and fix the code."
- **Improve:** "My intent chatbot confuses these intents: (paste). Suggest new example messages to fix it."
