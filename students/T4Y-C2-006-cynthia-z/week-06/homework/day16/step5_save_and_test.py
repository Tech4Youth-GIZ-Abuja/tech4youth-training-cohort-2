# Step 5 (Homework) · Cyhara Fashion RAG: save index + run custom tests
import os
from pathlib import Path
from dotenv import load_dotenv
from langchain_core.documents import Document
from langchain_core.vectorstores import InMemoryVectorStore
from langchain_google_genai import ChatGoogleGenerativeAI, GoogleGenerativeAIEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter

load_dotenv()
HERE = Path(__file__).parent
INDEX = HERE / "cyhara_index.json"

embeddings = GoogleGenerativeAIEmbeddings(
    model=os.getenv("EMBED_MODEL", "models/gemini-embedding-001")
)

if INDEX.exists():
    store = InMemoryVectorStore.load(str(INDEX), embeddings)
    print("Loaded the saved index from cyhara_index.json (no embedding needed)")
else:
    docs = [
        Document(page_content=p.read_text(encoding="utf-8"), metadata={"source": p.name})
        for p in sorted((HERE / "knowledge").glob("*.md"))
    ]
    chunks = RecursiveCharacterTextSplitter(
        chunk_size=500, chunk_overlap=80
    ).split_documents(docs)
    store = InMemoryVectorStore(embeddings)
    store.add_documents(chunks)
    store.dump(str(INDEX))
    print(f"Built and saved {len(chunks)} chunks in cyhara_index.json")

model = ChatGoogleGenerativeAI(
    model=os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")
)

SYSTEM = (
    "You are the customer care assistant for Cyhara Fashion. "
    "Answer ONLY from the context below. "
    "If the answer is not in the context, say you don't know and give the WhatsApp number 0800-000-0000. "
    "End with (Sources: ...).\n\nContext:\n{context}"
)

TESTS = [
    ("What are Cyhara Fashion's operating hours and currency?", "7:00"),
    ("Which files make up the storefront catalog setup?", "menu.json"),
    ("Which script runs the customer-care assistant?", "tolu_bot.py"),
    ("Which languages does tolu_bot.py support?", "Pidgin"),
    ("What is the capstone sizing and recommendation endpoint?", "/api/outfit-recommendation"),
    # Stretch: combines 01-storefront-catalog.md and 03-sizing-and-tailoring.md
    ("Name the three confirmed AI Fashion Capstone outfit-pairing items.", "Floral Organza Dress"),
    # Out-of-scope trick question: must NOT invent an answer
    ("Do you sell fresh jollof rice?", "0800-000-0000"),
]

passed = 0
for question, must_have in TESTS:
    found = store.similarity_search(question, k=4)
    context = "\n\n".join(f"[{d.metadata['source']}]\n{d.page_content}" for d in found)
    answer = model.invoke(
        [("system", SYSTEM.format(context=context)), ("human", question)]
    ).text
    ok = must_have.lower() in answer.lower()
    passed += ok
    print(f"{'✅' if ok else '❌'} {question}\n   {answer.strip()[:220]}\n")

print(f"Score: {passed}/{len(TESTS)}")
