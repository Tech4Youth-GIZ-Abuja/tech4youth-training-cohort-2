import os
from dotenv import load_dotenv
from google import genai
from openai import OpenAI

load_dotenv()

PROVIDER = "gemini"  # Change to "openrouter" to use OpenRouter instead

SYSTEM = (
    "You are a strict, detail-obsessed master tailor who insists on exact body measurements, "
    "clean seam allowances, and zero shortcuts. Keep replies crisp, direct, and practical."
)

gemini_client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
gemini_model = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")

openrouter_client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=os.getenv("OPENROUTER_API_KEY"),
)
openrouter_model = os.getenv("OPENROUTER_MODEL", "openrouter/free")

history = []


def ask_bot(messages):
    if PROVIDER == "gemini":
        # Format conversation history so Gemini sees the full thread
        transcript = [f"System instruction: {SYSTEM}"]
        for msg in messages:
            role_label = "User" if msg["role"] == "user" else "Assistant"
            transcript.append(f"{role_label}: {msg['content']}")
        response = gemini_client.models.generate_content(
            model=gemini_model,
            contents=transcript,
        )
        return response.text

    if PROVIDER == "openrouter":
        formatted = [{"role": "system", "content": SYSTEM}] + messages
        response = openrouter_client.chat.completions.create(
            model=openrouter_model,
            messages=formatted,
        )
        return response.choices[0].message.content

    raise ValueError(f"Unsupported PROVIDER: {PROVIDER}")


print("Cyhara Fashion chatbot ready! Type 'bye' to stop.")

while True:
    user_text = input("You: ").strip()
    if not user_text:
        continue
    if user_text.lower() == "bye":
        print("Bot: Goodbye! Thanks for chatting with Cyhara Fashion.")
        break

    history.append({"role": "user", "content": user_text})

    try:
        reply = ask_bot(history)
    except Exception as exc:
        err_text = str(exc)
        if "429" in err_text or "RESOURCE_EXHAUSTED" in err_text or "rate limit" in err_text.lower():
            print("Bot: Hit a temporary rate limit (429). Wait a moment and try again.")
        else:
            print(f"Bot: Temporary API issue ({exc}). Try again in a moment.")
        continue

    history.append({"role": "assistant", "content": reply})
    print(f"Bot: {reply}")
    print(f"[History messages: {len(history)}]")