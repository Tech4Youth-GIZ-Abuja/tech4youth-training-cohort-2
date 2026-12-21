import os
from pathlib import Path
from dotenv import load_dotenv
from langchain_core.documents import Document
from langchain_core.vectorstores import InMemoryVectorStore
from langchain_google_genai import ChatGoogleGenerativeAI, GoogleGenerativeAIEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter

load_dotenv()
HERE = Path(__file__).parent

docs = [
    Document(page_content=p.read_text(encoding="utf-8"), metadata={"source": p.name})
    for p in sorted((HERE / "knowledge").glob("*.md"))
]
embeddings = GoogleGenerativeAIEmbeddings(
    model=os.getenv("EMBED_MODEL", "models/gemini-embedding-001")
)
model = ChatGoogleGenerativeAI(
    model=os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")
)

BASE_SYSTEM = (
    "You are Tolu, the assistant of Mama Put Kitchen. Answer ONLY from the context. "
    "If it is not in the context, say you don't know and give the WhatsApp number 0800-000-0000. "
    "End with (Sources: ...).\n\nContext:\n{context}"
)
STRICT_SYSTEM = (
    "You are Tolu, the assistant of Mama Put Kitchen. Answer ONLY from the context. "
    "If unsure, say you don't know and give the WhatsApp number 0800-000-0000. "
    "End with (Sources: ...).\n\nContext:\n{context}"
)

TESTS = [
    ("How much is Smokey Party Jollof Rice with Chicken?", "4,000"),
    ("How much is delivery to Yaba?", "1,500"),
    ("What deposit do I pay for catering?", "60%"),
    ("Do you take cash on delivery for orders above 10,000?", "do not accept"),
    ("How many loyalty stamps get a free Zobo drink?", "5"),
    ("How much is one Smokey Party Jollof with Chicken delivered to Yaba?", "5,500"),
    ("Do you sell shawarma?", "0800-000-0000"),
]


def eval_config(label, chunk_size, chunk_overlap, k, system_prompt):
    chunks = RecursiveCharacterTextSplitter(
        chunk_size=chunk_size, chunk_overlap=chunk_overlap
    ).split_documents(docs)
    store = InMemoryVectorStore(embeddings)
    store.add_documents(chunks)
    passed = 0
    for q, must_have in TESTS:
        found = store.similarity_search(q, k=k)
        ctx = "\n\n".join(f"[{d.metadata['source']}]\n{d.page_content}" for d in found)
        ans = model.invoke([("system", system_prompt.format(context=ctx)), ("human", q)]).text
        if must_have.lower() in ans.lower():
            passed += 1
    print(f"{label:22s} | chunks={len(chunks):2d} | Score: {passed}/{len(TESTS)}")


eval_config("Baseline", 500, 80, 4, BASE_SYSTEM)
eval_config("Smaller chunks", 250, 40, 4, BASE_SYSTEM)
eval_config("Fewer chunks (k=2)", 500, 80, 2, BASE_SYSTEM)
eval_config("More chunks (k=8)", 500, 80, 8, BASE_SYSTEM)
eval_config("Stricter prompt", 500, 80, 4, STRICT_SYSTEM)
