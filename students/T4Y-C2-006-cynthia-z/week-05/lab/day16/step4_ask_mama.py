# Step 4 + Stretch · RAG with chunk preview, 3-question memory, and swappable model.
import os
from collections import deque
from pathlib import Path
from dotenv import load_dotenv
from langchain_core.documents import Document
from langchain_core.vectorstores import InMemoryVectorStore
from langchain_google_genai import ChatGoogleGenerativeAI, GoogleGenerativeAIEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter

load_dotenv()
HERE = Path(__file__).parent

# ── 1. Index (once): load → split → embed → store
docs = [
    Document(page_content=p.read_text(encoding="utf-8"), metadata={"source": p.name})
    for p in sorted((HERE / "knowledge").glob("*.md"))
]
chunks = RecursiveCharacterTextSplitter(
    chunk_size=500, chunk_overlap=80
).split_documents(docs)

store = InMemoryVectorStore(
    GoogleGenerativeAIEmbeddings(
        model=os.getenv("EMBED_MODEL", "models/gemini-embedding-001")
    )
)
store.add_documents(chunks)

MODEL_NAME = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")
model = ChatGoogleGenerativeAI(model=MODEL_NAME)

# Keep only the last 3 (question, answer) turns
history = deque(maxlen=3)

SYSTEM = """You are Tolu, the assistant of Mama Put Kitchen in Lagos.
Answer ONLY from the context below. Always reply in warm, friendly Nigerian Pidgin.
If the answer is not in the context, say:
"Sorry o, I no get that information. Abeg ask our manager on WhatsApp: 0800-000-0000."
Keep answers short and clear. At the end, list the sources you used like this:
(Sources: file1, file2)

Context:
{context}"""


def ask(question: str) -> str:
    # ── 2. Retrieve: find the 4 chunks closest in meaning to the question
    found = store.similarity_search(question, k=4)

    # Stretch 1: print retrieved chunks before the answer
    print("\n--- Retrieved Chunks ---")
    for i, doc in enumerate(found, start=1):
        preview = doc.page_content[:140].replace("\n", " ")
        print(f"  [{i}] {doc.metadata['source']}: {preview}...")
    print("------------------------")

    context = "\n\n".join(f"[{d.metadata['source']}]\n{d.page_content}" for d in found)

    # ── 3. Augment (system prompt + last 3 turns) + 4. Generate
    messages = [("system", SYSTEM.format(context=context))]
    for prev_q, prev_a in history:
        messages.append(("human", prev_q))
        messages.append(("ai", prev_a))
    messages.append(("human", question))

    reply = model.invoke(messages)
    answer = reply.text

    # Stretch 2: save this turn in memory (automatically drops oldest after 3)
    history.append((question, answer))
    return answer


if __name__ == "__main__":
    print(f"Tolu is ready ({len(chunks)} chunks indexed · model={MODEL_NAME}). Type 'bye' to stop.")
    while True:
        question = input("\nYou: ").strip()
        if question.lower() in ("bye", "exit", ""):
            break
        print("Tolu:", ask(question))
