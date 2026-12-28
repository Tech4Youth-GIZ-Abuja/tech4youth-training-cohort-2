# Build it with AI: prompt cards for the Day 16 project
Every step can be built **by hand** (type the code from the manual), **from the ready file** (`step1_split.py` …),
or **with AI** (this file). Use your coding agent (Antigravity, Cursor or Claude Code) with the `day16` folder open,
or paste the prompt into any AI chat and copy the code it writes.

After ANY AI build, check these 4 things:
1. Read the code. Can you say what each block does? If not, ask: "Explain this code line by line for a beginner."
2. Your key is read from `.env` with `load_dotenv()`. It is NEVER typed into the code.
3. It uses the packages in `requirements.txt` (no `langchain_community`: that package is archived).
4. Run it and compare the output with the manual.

Start every prompt with this context line:
```text
I am a beginner learning RAG. Python 3.11+, packages: langchain-core, langchain-text-splitters,
langchain-google-genai, python-dotenv, numpy. My Gemini key is GEMINI_API_KEY in a .env file.
My documents are .md files in a folder called knowledge/.
```

---

## Step 1 · Load and split
```text
Write step1_split.py: load every .md file in knowledge/ as a LangChain Document with metadata
{"source": file name}, using pathlib (not langchain_community). Split them with
RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=80). Print how many documents and chunks,
and show the first 3 chunks with their source. Add short comments for a beginner.
```
**Then check:** 8 documents; around 25 chunks; each chunk shows its file name.

## Step 2 · Embeddings
```text
Write step2_embeddings.py: use GoogleGenerativeAIEmbeddings(model="models/gemini-embedding-001").
Embed "jollof rice" and print how many numbers it has and the first 5.
Then embed the question "Is there peanut in your food?" and 3 sentences (one about groundnut,
one about delivery, one about the price of jollof) and print the cosine similarity for each,
using a small cosine function written in plain Python.
```
**Then check:** the groundnut sentence has the highest score.

## Step 3 · Vector store and search
```text
Write step3_search.py: load and split knowledge/ like step 1, put the chunks in an InMemoryVectorStore
(from langchain_core.vectorstores) with Gemini embeddings, then loop: ask me for a question and print
the top 3 chunks from similarity_search_with_score with their score and source. Stop when I type bye.
```
**Then check:** "Can I pay with card?" finds the payment chunk from 04-delivery-and-payment.md.

## Step 4 · Ask Mama (full RAG)
```text
Write step4_ask_mama.py: build the vector store like step 3. Then make a function ask(question) that
retrieves the 4 closest chunks, puts them in a system prompt as context (with the source name before
each chunk), and calls ChatGoogleGenerativeAI(model from .env GEMINI_MODEL, temperature=0).
The system prompt: you are Tolu of Mama Put Kitchen, answer ONLY from the context, if not there say you
don't know and give the WhatsApp number 0800-000-0000, end with (Sources: ...). Add a chat loop.
```
**Then check:** the shawarma question gets "I don't know", not an invented price.

## Step 5 · Save and test
```text
Write step5_save_and_test.py: build the InMemoryVectorStore once and save it with store.dump("mama_index.json");
on later runs load it with InMemoryVectorStore.load("mama_index.json", embeddings) so no embedding is needed.
Then run 6 test questions, each with a word the answer must contain, print ✅ or ❌ for each and a final score.
Include one question that is NOT in the documents.
```
**Then check:** the second run says "Loaded the saved index"; the score line appears.

---
## Any time
- **Explain:** "Explain step4_ask_mama.py line by line, like I am new to Python."
- **Fix an error:** "I ran step3_search.py and got this error: (paste the whole red text). What does it mean and how do I fix it? Don't change my .env."
- **Improve:** "My bot answered this question wrong: (question + answer). Look at which chunks were retrieved and suggest how to fix it (chunk size, k, the prompt, or the document)."
