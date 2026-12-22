import os
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()  # reads your key from .env

client = OpenAI(base_url="https://openrouter.ai/api/v1",
                api_key=os.getenv("OPENROUTER_API_KEY"))

SYSTEM = "You are a patient tutor. Use simple English."
history = []  # memory

while True:
    user = input("You: ")
    if user.lower() == "bye":
        break
    history.append({"role": "user", "content": user})
    r = client.chat.completions.create(
        model="openrouter/free",
        messages=[{"role": "system", "content": SYSTEM}] + history)
    answer = r.choices[0].message.content
    history.append({"role": "assistant", "content": answer})
    print("Bot:", answer) 