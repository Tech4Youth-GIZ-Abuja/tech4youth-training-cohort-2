# Step 2 · EMBEDDINGS: turn text into numbers that capture its meaning.
import math
import os

from dotenv import load_dotenv
from langchain_google_genai import GoogleGenerativeAIEmbeddings

load_dotenv()
embeddings = GoogleGenerativeAIEmbeddings(model=os.getenv("EMBED_MODEL", "models/gemini-embedding-001"))

vector = embeddings.embed_query("jollof rice")
print(f"'jollof rice' became a list of {len(vector)} numbers. The first 5 are:")
print([round(x, 3) for x in vector[:5]])


def similarity(a, b):
    """Cosine similarity: close to 1 = similar meaning, lower = different."""
    dot = sum(x * y for x, y in zip(a, b))
    return dot / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))


question = "Is there peanut in your food?"
sentences = [
    "We do not cook with groundnut or groundnut oil.",
    "Delivery to Gwarinpa costs ₦3,000.",
    "Jollof rice costs ₦2,500.",
]
q = embeddings.embed_query(question)
print(f"\nQuestion: {question}")
for sentence, v in zip(sentences, embeddings.embed_documents(sentences)):
    print(f"  {similarity(q, v):.3f}  {sentence}")
print("\nThe highest score should be the groundnut sentence, even though the question says 'peanut'.")
