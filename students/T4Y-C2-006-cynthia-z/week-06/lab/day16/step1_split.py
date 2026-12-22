# Step 1 · LOAD the documents and SPLIT them into chunks. No API key needed.
from pathlib import Path
from langchain_core.documents import Document
from langchain_text_splitters import RecursiveCharacterTextSplitter

HERE = Path(__file__).parent

# 1. Load: read every .md file in knowledge/ and remember where it came from
docs = []
for path in sorted((HERE / "knowledge").glob("*.md")):
    docs.append(
        Document(
            page_content=path.read_text(encoding="utf-8"),
            metadata={"source": path.name},
        )
    )
print(f"Loaded {len(docs)} documents")

# 2. Split: cut long documents into small, overlapping pieces (chunks)
splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=80)
chunks = splitter.split_documents(docs)
print(f"Split into {len(chunks)} chunks\n")

# 3. Look at a few chunks
for chunk in chunks[:3]:
    print("──", chunk.metadata["source"], f"({len(chunk.page_content)} characters)")
    print(chunk.page_content[:200], "...\n")

# 4. Stretch: find and print the longest chunk
longest = max(chunks, key=lambda c: len(c.page_content))
print("LONGEST CHUNK:", longest.metadata["source"], f"({len(longest.page_content)} characters)")
print(longest.page_content)
