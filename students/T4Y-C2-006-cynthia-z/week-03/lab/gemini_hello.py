# Lab 2 · Your first call to Google Gemini (free key from aistudio.google.com)
import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

# Read GEMINI_API_KEY from .env
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
model = os.getenv("GEMINI_MODEL", "gemini-3.1-flash-lite")

response = client.models.generate_content(
    model=model,
    contents=[
    "Write 3 short Instagram captions in Nigerian Pidgin for Cyhara Fashion, a bespoke fashion brand making dresses for women and little girls.",
    "Create a Markdown table of 4 bespoke dress styles for Cyhara Fashion with columns: Style, Age Group, Best Occasion.",
    "Return valid JSON (no markdown fences) for 3 Cyhara Fashion outfits with keys: style, audience, price_ngn.",
    ],
)
print(response.text)