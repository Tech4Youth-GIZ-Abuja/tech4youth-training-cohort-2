# Build it with AI: prompt cards for the Day 14 project
Gemini Notebook (NotebookLM) has AI built in, so today "building with AI" means three things:
1. using an AI chat (gemini.google.com, ChatGPT or Claude) to **prepare good sources**,
2. writing **good questions and custom prompts** inside the notebook,
3. asking your **coding agent** (Antigravity) to collect and tidy files for you.
AI makes mistakes. After every prompt: open the source, find the sentence, check it yourself.

---

## Step 1 · Create the notebook and add sources
**Turn messy notes into a clean source (any AI chat)**
```text
Turn my notes below into a clear Markdown document for a knowledge base.
Use a title, short headings and bullet points. Keep every number, price and date exactly as written.
Do not add any facts that are not in my notes. At the end, list anything that looks unclear or missing.

My notes:
(paste your notes here)
```
**Then check:** every price and date is the same as in your notes, and nothing new was invented.

## Step 2 · Ask and check citations
**A strict question (inside the notebook chat)**
```text
Answer only from my sources. Quote the exact sentence you used and name the document.
If the sources do not say, reply "Not in the sources".
Question: Is there groundnut in your jollof rice?
```
**Then check:** click the citation number. Is the quoted sentence really in that document?

## Step 3 · The hallucination test
**Same question, no documents (normal AI chat)**
```text
I am a customer of Mama Put Kitchen in Wuse 2, Abuja. Is there groundnut in your jollof rice?
Are you open on Christmas Day? Do you sell shawarma?
```
**Then ask the AI to grade itself**
```text
Here is the true information from the shop's documents: (paste the correct answers from test-questions.md).
Compare it with your earlier answers. For each question say: correct, wrong or made up.
```
**Then check:** fill in the table in test-questions.md yourself. Don't just copy the AI's grading.

## Step 4 · Studio outputs (custom prompts)
In the Studio panel, many outputs have a pencil / customise box. Try:
**FAQ report for customers**
```text
Write an FAQ for WhatsApp customers of Mama Put Kitchen: 10 questions customers really ask,
each answered in 1–2 short sentences in simple English, using only the sources.
```
**Flashcards for new staff**
```text
Make flashcards to train a new staff member: hygiene rules, opening and closing checklist,
allergens and who handles complaints. One fact per card.
```
**Then check:** pick 3 facts from each output and find them in the sources.

## Step 5 · Your own notebook
**Coding agent (Antigravity) collects your sources**
```text
Make a folder called my-notebook-sources. Copy my Week 1–4 Tech4Youth manual PDFs into it
(they are in my Downloads folder). Then write sources-list.md: one line per file with its title
and the 3 main topics. Do not change or delete the original files.
```
**A study-buddy prompt (inside your own notebook)**
```text
I am a beginner. Make me a 10-question multiple-choice quiz on these sources,
then explain each answer in one sentence and say which document it comes from.
```
**Then check:** the files were copied (not moved), and every quiz answer has a real source.

---
## Any time
- **Explain:** "Explain this answer to me like I am new to the topic, in 3 bullet points."
- **Fix:** "Your answer says X but the source says Y. Correct your answer and quote the source."
- **Improve a source:** "Which questions from customers could my sources NOT answer? Suggest what document to add."
