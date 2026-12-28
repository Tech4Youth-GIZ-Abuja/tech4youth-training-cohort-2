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
INDEX = HERE / "mama_index.json"                  # the saved vector store (chunks + their numbers)
embeddings = GoogleGenerativeAIEmbeddings(model=os.getenv("EMBED_MODEL", "models/gemini-embedding-001"))

if INDEX.exists():                                # later runs: load the saved index, no API calls
    store = InMemoryVectorStore.load(str(INDEX), embeddings)
    print("Loaded the saved index from mama_index.json (no embedding needed)")
else:                                             # first run only: build the index and save it
    docs = [Document(page_content=p.read_text(encoding="utf-8"), metadata={"source": p.name})
            for p in sorted((HERE / "knowledge").glob("*.md"))]
    chunks = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=80).split_documents(docs)
    store = InMemoryVectorStore(embeddings)
    store.add_documents(chunks)
    store.dump(str(INDEX))
    print(f"Built and saved {len(chunks)} chunks in mama_index.json")
    print("Changed a document? Delete mama_index.json and run again.")

model = ChatGoogleGenerativeAI(model=os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite"), temperature=0)
SYSTEM = ("You are Tolu, the assistant of Mama Put Kitchen. Answer ONLY from the context. "
          "If it is not in the context, say you don't know and give the WhatsApp number 0800-000-0000. "
          "End with (Sources: ...).\n\nContext:\n{context}")

# Each test: a question and a word the right answer MUST contain.
TESTS = [
    ("Is there groundnut in your jollof?", "no"),
    ("How much is delivery to Gwarinpa?", "3,000"),
    ("What deposit do I pay for catering?", "50%"),
    ("Are you open on Christmas Day?", "closed"),
    ("How much is Mama's Combo?", "4,200"),
    ("Do you sell shawarma?", "0800-000-0000"),       # NOT in the documents: the bot must not invent it
]

passed = 0
for question, must_have in TESTS:
    found = store.similarity_search(question, k=4)
    context = "\n\n".join(f"[{d.metadata['source']}]\n{d.page_content}" for d in found)
    answer = model.invoke([("system", SYSTEM.format(context=context)), ("human", question)]).text
    ok = must_have.lower() in answer.lower()
    passed += ok
    print(f"{'✅' if ok else '❌'} {question}\n   {answer.strip()[:200]}\n")
print(f"Score: {passed}/{len(TESTS)}")
