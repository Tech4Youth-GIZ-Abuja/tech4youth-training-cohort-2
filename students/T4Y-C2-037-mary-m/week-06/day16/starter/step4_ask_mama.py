# Step 4 · RAG: Retrieve the best chunks, Augment the prompt with them, Generate an answer.
import os
from pathlib import Path

from dotenv import load_dotenv
from langchain_core.documents import Document
from langchain_core.vectorstores import InMemoryVectorStore
from langchain_google_genai import ChatGoogleGenerativeAI, GoogleGenerativeAIEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter

load_dotenv()
HERE = Path(__file__).parent

# ── 1. Index (once): load → split → embed → store
docs = [Document(page_content=p.read_text(encoding="utf-8"), metadata={"source": p.name})
        for p in sorted((HERE / "knowledge").glob("*.md"))]
chunks = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=80).split_documents(docs)
store = InMemoryVectorStore(GoogleGenerativeAIEmbeddings(model=os.getenv("EMBED_MODEL", "models/gemini-embedding-001")))
store.add_documents(chunks)

model = ChatGoogleGenerativeAI(model=os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite"), temperature=0)

SYSTEM = """You are Tolu, the assistant of Mama Put Kitchen in Wuse 2, Abuja.
Answer ONLY from the context below. If the answer is not in the context, say:
"Sorry, I don't have that information. Please ask the manager on WhatsApp: 0800-000-0000."
Keep answers short and friendly. At the end, list the sources you used like this: (Sources: file1, file2)

Context:
{context}"""


def ask(question: str) -> str:
    # ── 2. Retrieve: find the 4 chunks closest in meaning to the question
    found = store.similarity_search(question, k=4)
    context = "\n\n".join(f"[{d.metadata['source']}]\n{d.page_content}" for d in found)
    # ── 3. Augment + 4. Generate
    reply = model.invoke([("system", SYSTEM.format(context=context)), ("human", question)])
    return reply.text


if __name__ == "__main__":
    print(f"Tolu is ready ({len(chunks)} chunks indexed). Type 'bye' to stop.")
    while True:
        question = input("\nYou: ").strip()
        if question.lower() in ("bye", "exit", ""):
            break
        print("Tolu:", ask(question))
