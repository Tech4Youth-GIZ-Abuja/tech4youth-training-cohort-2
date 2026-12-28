# Step 1 · Check that Python, the packages and your key are ready. Never prints your key.
import importlib
import os
import sys
from pathlib import Path

ok = True
print("Python", sys.version.split()[0])
if sys.version_info < (3, 11):
    print("❌ LangChain needs Python 3.11 or newer. Install a newer Python, or use Google Colab.")
    ok = False

for package in ["langchain_core", "langchain_text_splitters", "langchain_google_genai", "dotenv", "numpy"]:
    try:
        importlib.import_module(package)
        print("✅", package)
    except ImportError:
        print("❌", package, "missing: run  pip install -r requirements.txt")
        ok = False

try:
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:
    pass
key = os.getenv("GEMINI_API_KEY", "")
print("✅ GEMINI_API_KEY found" if key else "❌ GEMINI_API_KEY missing: copy .env.example to .env and paste your key")
ok = ok and bool(key)

docs = sorted((Path(__file__).parent / "knowledge").glob("*.md"))
print(f"✅ {len(docs)} documents in knowledge/" if docs else "❌ knowledge/ folder is empty or missing")
ok = ok and bool(docs)
print("\nAll good! 🎉" if ok else "\nFix the ❌ lines, then run this again.")
