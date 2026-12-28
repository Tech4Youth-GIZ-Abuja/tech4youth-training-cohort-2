# Step 3 · STORE the chunks in a vector store and SEARCH by meaning.
import os
from pathlib import Path

from dotenv import load_dotenv
from langchain_core.documents import Document
from langchain_core.vectorstores import InMemoryVectorStore
from langchain_google_genai import GoogleGenerativeAIEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter

load_dotenv()
HERE = Path(__file__).parent

docs = [Document(page_content=p.read_text(encoding="utf-8"), metadata={"source": p.name})
        for p in sorted((HERE / "knowledge").glob("*.md"))]
chunks = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=80).split_documents(docs)

embeddings = GoogleGenerativeAIEmbeddings(model=os.getenv("EMBED_MODEL", "models/gemini-embedding-001"))
store = InMemoryVectorStore(embeddings)
store.add_documents(chunks)                       # embeds every chunk (one API call per batch)
print(f"Stored {len(chunks)} chunks. Ask a question (or 'bye').")

while True:
    question = input("\nQuestion: ").strip()
    if question.lower() in ("bye", "exit", ""):
        break
    for doc, score in store.similarity_search_with_score(question, k=3):
        print(f"\n  score {score:.3f} · {doc.metadata['source']}")
        print("  " + doc.page_content[:220].replace("\n", " ") + " ...")
