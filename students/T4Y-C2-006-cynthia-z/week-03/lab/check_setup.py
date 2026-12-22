# Lab 1 · Check that your setup is ready (does NOT print your keys)
import importlib
import os
import sys

ok = sys.version_info >= (3, 10)
print(f"Python {sys.version.split()[0]}", "✅" if ok else "❌ need 3.10 or newer")

PACKAGES = [("openai", "openai"), ("google.genai", "google-genai"),
            ("dotenv", "python-dotenv"), ("requests", "requests")]

for module, name in PACKAGES:
    try:
        importlib.import_module(module)
        print(f"{name:14} ✅ installed")
    except ImportError:
        print(f"{name:14} ❌ missing pip install {name}")
    
try:
    from dotenv import load_dotenv
    if load_dotenv():
        print(".env file      ✅ found")
    else:
        print(".env file     ❌ not found (copy .env.example to .env)") 
except ImportError:
    pass

for key in ["GEMINI_API_KEY", "OPENROUTER_API_KEY", "OPENAI_API_KEY"]:
    value = os.getenv(key, "")
    if value:
        print(f"{key:19} ✅ set ({len(value)} characters)")
    else:
        print(f"{key:19} — empty")