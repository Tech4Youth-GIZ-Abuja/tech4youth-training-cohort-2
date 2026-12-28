# Build it with AI: prompt cards for the Day 15 project
Every step can be built **from the ready-made file** (`workflows/`), **by hand** (the manual), or **with AI** (this file).

| Way | Where | Cost |
|---|---|---|
| **A · n8n Assistant** | Inside n8n: open the Assistant panel and type the prompt | Uses n8n Assistant credits (small amount on the trial) |
| **B · Any AI chat → paste** | gemini.google.com, ChatGPT or Claude writes JSON → click the empty n8n canvas → **Ctrl+V** (Mac **Cmd+V**) | Free |
| **C · Coding agent** | Antigravity / Cursor / Claude Code with the `day15` folder open → in n8n **… → Import from File** | Free (Antigravity) |

For way B, start with: *Write an n8n workflow as JSON that I can paste onto the n8n canvas (n8n version 3). Output only the JSON, no explanations.*

After ANY AI build, check:
1. No red warnings. Your **Google Gemini** credential is picked in EVERY Gemini node (chat model AND embeddings).
2. Both workflows use the **same memory key** (`mama_put_kitchen`) and the **same embedding model**.
3. Run it and read the **Logs**: did the agent call the knowledge tool? Which chunks came back?
4. Compare the system message with `tolu-rag-system-message.md`.

---

## Step 1 · Load the knowledge
```text
Build an n8n workflow "Load the knowledge" for Mama Put Kitchen.
1. n8n Form Trigger with one File field "Documents" (multiple files, accept .md,.txt, required).
2. A Code node "One item per file": output one item per uploaded file, with json.fileName = the file name
   and the file in binary "data" with mimeType set to "text/plain".
3. A Simple Vector Store node, mode "Insert Documents", memory key "mama_put_kitchen", Clear Store on.
   Connect: Embeddings Google Gemini (models/gemini-embedding-001), and a Default Data Loader
   (binary, text loader, metadata source = {{ $json.fileName }}) with a Recursive Character Text Splitter
   (chunk size 500, overlap 80).
```
**Then check:** after uploading the 8 files, open Simple Vector Store: about 26 chunks, each with a source file name.

## Step 2 · Tolu answers with RAG
```text
Build an n8n AI agent workflow "Tolu answers with RAG".
- Chat Trigger (public, hosted chat).
- AI Agent with Google Gemini Chat Model (models/gemini-flash-latest, temperature 0.2) and Simple Memory (10 messages).
- Tool: a Simple Vector Store node in mode "Retrieve Documents (As Tool for AI Agent)", named mama_put_knowledge,
  memory key "mama_put_kitchen", limit 4, with Embeddings Google Gemini (models/gemini-embedding-001).
  Tool description: Search Mama Put Kitchen's documents (menu, allergens, delivery, payment, refunds, catering,
  hours, holidays, FAQ). Use it for every question about the shop.
- System message: copy it from tolu-rag-system-message.md.
```
**Then check:** ask "Is there groundnut in your jollof?" → the Logs show a call to mama_put_knowledge.

## Step 3 · Test and tune
```text
Here is my RAG agent's system message and tool description: (paste both).
Here are 3 questions it answered badly, with the correct answers: (paste them).
Suggest small changes to the system message or tool description that would fix these answers.
Explain each change in one sentence. Do not add any new facts about the shop.
```
**Then check:** change ONE thing, re-run all test questions, and keep the change only if the score goes up.

## Step 4 · Fine-tuning examples
```text
Here are 5 example conversations from tolu-style-examples.jsonl: (paste 5 lines).
Write 10 NEW examples in exactly the same JSONL format (one JSON object per line, with system, user and
assistant messages). Same warm, short style. Mix English and Nigerian Pidgin. Include 2 complaints that
Tolu passes to the manager. Use only prices from this menu: (paste the menu). Output only the JSONL lines.
```
**Then check:** run `python finetune/check_dataset.py finetune/tolu-style-examples.jsonl`, and read every line:
no invented prices, no refunds promised.

## Step 5 · Showcase and hand in
```text
Write a short README.md for my Day 15 project: what my two n8n workflows do, the memory key,
my test score before and after tuning, and 3 things I learned about RAG vs fine-tuning.
Use simple English and headings. Leave [brackets] where I must add my own results.
```
**Then check:** fill in every [bracket] yourself with your real results.

---
## Any time
- **Explain:** "Explain this n8n workflow node by node for a beginner: (paste the JSON)."
- **Fix:** "My n8n AI agent shows this error: (paste it). What does it mean and how do I fix it?"
- **Debug RAG:** "My agent answered (answer) but the document says (fact). The Logs show these chunks: (paste). Why?"
