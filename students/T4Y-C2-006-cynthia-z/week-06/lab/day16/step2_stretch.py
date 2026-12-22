# Step 2 Stretch · Timing, Pidgin, and Word Ambiguity
import math
import os
import time
from dotenv import load_dotenv
from langchain_google_genai import GoogleGenerativeAIEmbeddings

load_dotenv()

embeddings = GoogleGenerativeAIEmbeddings(
    model=os.getenv("EMBED_MODEL", "models/gemini-embedding-001")
)


def similarity(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    return dot / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))


# 1. Time how long one embedding takes
start = time.perf_counter()
_ = embeddings.embed_query("jollof rice")
elapsed = time.perf_counter() - start
print(f"One embedding took {elapsed:.3f} seconds\n")

# 2. Pidgin question check
pidgin_q = "Abeg, una dey put groundnut inside una food?"
sentences = [
    "We do not cook with groundnut or groundnut oil.",
    "Delivery to Gwarinpa costs ₦3,000.",
    "Jollof rice costs ₦2,500.",
]
pq = embeddings.embed_query(pidgin_q)
print(f"Pidgin Question: {pidgin_q}")
for s, v in zip(sentences, embeddings.embed_documents(sentences)):
    print(f"  {similarity(pq, v):.3f}  {s}")

# 3. Compare "bank" (money) vs "river bank"
bank_q = "Where can I withdraw cash or make a transfer?"
bank_sentences = [
    "Please transfer your payment to our bank account.",
    "We sat by the river bank to eat our lunch.",
]
bq = embeddings.embed_query(bank_q)
print(f"\nBank Question: {bank_q}")
for s, v in zip(bank_sentences, embeddings.embed_documents(bank_sentences)):
    print(f"  {similarity(bq, v):.3f}  {s}")
