# Step 3 + Stretch · STORE chunks, search with k/cutoff, and probe failures.
import os
from pathlib import Path
from dotenv import load_dotenv
from langchain_core.documents import Document
from langchain_core.vectorstores import InMemoryVectorStore
from langchain_google_genai import GoogleGenerativeAIEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter

load_dotenv()
HERE = Path(__file__).parent

TOP_K = int(os.getenv("TOP_K", "3"))
MIN_SCORE = float(os.getenv("MIN_SCORE", "0.62"))

docs = [
    Document(page_content=p.read_text(encoding="utf-8"), metadata={"source": p.name})
    for p in sorted((HERE / "knowledge").glob("*.md"))
]
chunks = RecursiveCharacterTextSplitter(
    chunk_size=500, chunk_overlap=80
).split_documents(docs)

embeddings = GoogleGenerativeAIEmbeddings(
    model=os.getenv("EMBED_MODEL", "models/gemini-embedding-001")
)
store = InMemoryVectorStore(embeddings)
store.add_documents(chunks)
print(
    f"Stored {len(chunks)} chunks · k={TOP_K} · cutoff={MIN_SCORE:.2f}. "
    "Ask a question, type '/probe', or 'bye'."
)

PROBE_QUESTIONS = [
    "Do you sell shawarma?",
    "What is the Wi-Fi password?",
    "Can I get a discount for my birthday?",
    "How do I apply to be a rider?",
]


def run_query(q: str) -> None:
    results = store.similarity_search_with_score(q, k=TOP_K)
    useful = [(d, s) for d, s in results if s >= MIN_SCORE]
    print(f"\nQuestion: {q}")
    print(f"  Useful chunks (>= {MIN_SCORE:.2f}): {len(useful)}/{len(results)}")
    for doc, score in results:
        tag = "USEFUL" if score >= MIN_SCORE else "BELOW CUTOFF"
        print(f"  score {score:.3f} [{tag}] · {doc.metadata['source']}")
        print("  " + doc.page_content[:180].replace("\n", " ") + " ...")


while True:
    question = input("\nQuestion: ").strip()
    if question.lower() in ("bye", "exit", ""):
        break
    if question.lower() == "/probe":
        for pq in PROBE_QUESTIONS:
            run_query(pq)
        continue
    run_query(question)
