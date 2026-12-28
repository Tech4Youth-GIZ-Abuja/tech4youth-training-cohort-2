# Day 15: RAG in n8n + intro to fine-tuning: Tolu reads the documents

These are the starter files for the Day 15 project. Open them, run them and learn from them.

| File | What it is |
|---|---|
| `workflows/step1-load-knowledge.json` | n8n workflow that loads the documents |
| `workflows/step2-tolu-rag-agent.json` | n8n workflow for Tolu, the agent that answers from the documents |
| `tolu-rag-system-message.md` | Tolu's instructions |
| `knowledge/` | 8 documents about Mama Put Kitchen |
| `test-questions.md` | Questions with correct answers, to test Tolu |
| `finetune/` | Fine-tuning demo: training examples, a checker and a Colab notebook |
| `prompts.md` | Prompts to build each step with AI |

## How to start

1. In n8n, make a new workflow, then **… → Import from File**.
2. Choose `workflows/step1-load-knowledge.json`. Do the same for step 2 in a second workflow.
3. Add your own Gemini key as a credential in n8n.
4. Run step 1 first (upload the `knowledge/` files), then chat with Tolu in step 2.

## Hand in

Put your finished work in **`week-05/day15/`** (one level above this `starter` folder), on your branch `week-05/YOUR-ID`.
To change a file, make your own copy first. Keep the `starter` files as they are, so you always have a clean copy.
