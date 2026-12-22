# Step 5 · SAVE the index to a file (no re-embedding next time) and TEST the bot with known questions.
import os
from pathlib import Path
from dotenv import load_dotenv
from langchain_core.documents import Document
from langchain_core.vectorstores import InMemoryVectorStore
from langchain_google_genai import ChatGoogleGenerativeAI, GoogleGenerativeAIEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter

load_dotenv()
HERE = Path(__file__).parent
INDEX = HERE / "mama_index.json"

embeddings = GoogleGenerativeAIEmbeddings(
    model=os.getenv("EMBED_MODEL", "models/gemini-embedding-001")
)

if INDEX.exists():
    store = InMemoryVectorStore.load(str(INDEX), embeddings)
    print("Loaded the saved index from mama_index.json (no embedding needed)")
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
    print(f"Built and saved {len(chunks)} chunks in mama_index.json")

model = ChatGoogleGenerativeAI(
    model=os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")
)

SYSTEM = (
    "You are Tolu, the assistant of Mama Put Kitchen. Answer ONLY from the context. "
    "If it is not in the context, say you don't know and give the WhatsApp number 0800-000-0000. "
    "End with (Sources: ...).\n\nContext:\n{context}"
)

TESTS = [
    ("How much is Smokey Party Jollof Rice with Chicken?", "3,500"),
    ("How much is delivery to Yaba?", "1,500"),
    ("What deposit do I pay for catering?", "60%"),
    ("Do you take cash on delivery for orders above 10,000?", "bank transfer"),
    ("How many loyalty stamps get a free Zobo drink?", "5"),
    # Stretch: needs TWO documents (02-menu-and-prices.md + 03-delivery-and-fees.md)
    ("How much is one Smokey Party Jollof with Chicken delivered to Yaba?", "5,000"),
    # Out-of-scope trick question
    ("Do you sell shawarma?", "0800-000-0000"),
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
