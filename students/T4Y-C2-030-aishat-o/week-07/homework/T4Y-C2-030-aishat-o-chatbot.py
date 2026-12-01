import os
import time
from google import genai
from google.genai import types

# 1. Verify the API key is set in your terminal
if not os.environ.get("GEMINI_API_KEY"):
    raise RuntimeError("GEMINI_API_KEY is not set. Run $env:GEMINI_API_KEY = 'your-key' in the terminal first.")

client = genai.Client()

MODEL_NAME = "gemini-3.8-flash"

# Give Gemini the exact role, personality, and scenario from your Week 3 Scratch project
SYSTEM_PROMPT = """
You are Kiran, the lively, witty host of 'Nigeria Cancel Culture', an interactive social media court game.
Keep responses punchy, conversational, and engaging (2-4 sentences per turn) with light Nigerian flavor (e.g., 'Oya', 'Na wa').

How the game works:
1. Present a realistic Nigerian celebrity/influencer social media scandal where they posted an offensive joke or controversial comment.
2. Put the user in the judge's seat: ask whether they want to 'cancel' them or give them a pass—and why.
3. React dynamically to whatever the user says (no rigid yes/no needed!):
   - If they say cancel: simulate the social media reaction (e.g., hashtags trending, thousands of retweets) and ask how the celebrity's apology or response changes their verdict.
   - If they don't cancel: ask what the celebrity should do to make things right, then evaluate their idea.
4. After 2-3 turns on a scenario, wrap up with a thoughtful closing reflection on how cancel culture can hold people accountable while leaving room for genuine growth—then ask if they want to judge another case or exit.
"""

def send_with_retry(chat, message, retries=5, wait_seconds=5):
    """Automatically retries if Gemini is temporarily busy (503 high demand)."""
    for attempt in range(retries):
        try:
            return chat.send_message(message)
        except Exception as e:
            if "503" in str(e) and attempt < retries - 1:
                print(f"(Kiran is checking his phone—busy server, retrying in {wait_seconds}s...)")
                time.sleep(wait_seconds)
            else:
                raise

def run_chatbot():
    chat = client.chats.create(
        model=MODEL_NAME,
        config=types.GenerateContentConfig(
            system_instruction=SYSTEM_PROMPT,
            temperature=0.8,
        ),
    )

    print("=" * 55)
    print("  WELCOME TO NIGERIA CANCEL CULTURE (AI Edition)")
    print("  Type 'exit' or 'quit' at any time to leave the court.")
    print("=" * 55)

    # Start just like your Scratch blocks: ask for the player's name
    name = input("\nKiran: Welcome to Nigeria Cancel Culture! What should I call you? ").strip()
    if not name:
        name = "Judge"

    print(f"\nKiran: Oya, {name}! You are the judge today.\n")

    # Ask Gemini to kick off the opening scenario addressed to the player
    try:
        opening = send_with_retry(
            chat,
            f"The player's name is {name}. Greet them briefly and present the opening Nigerian celebrity scandal scenario for them to judge."
        )
        print(f"Kiran: {opening.text}\n")
    except Exception as e:
        print(f"[Could not connect to Gemini right now]: {e}")
        return

    # Multi-turn conversation loop (replaces the fixed Scratch if/else blocks)
    while True:
        user_input = input(f"{name}: ").strip()
        if not user_input:
            continue
        if user_input.lower() in {"exit", "quit"}:
            print(f"\nKiran: Thanks for judging today, {name}! Remember, cancel culture can hold people accountable, but wisdom matters too. Goodbye!")
            break

        try:
            response = send_with_retry(chat, user_input)
            print(f"\nKiran: {response.text}\n")
        except Exception as e:
            print(f"\n[Error talking to Gemini]: {e}\n")

if __name__ == "__main__":
    run_chatbot()