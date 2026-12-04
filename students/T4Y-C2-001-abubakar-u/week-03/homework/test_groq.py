
import os
from dotenv import load_dotenv
from groq import Groq

# Load API key from .env
load_dotenv()

api_key = os.getenv("GROQ_API_KEY")

if not api_key:
    print("ERROR: API key not found. Check your .env file.")
else:
    try:
        client = Groq(api_key=api_key)

        print("Connecting to Groq AI...")

        response = client.chat.completions.create(
            model="openai/gpt-oss-20b",
            messages=[
                {
                    "role": "user",
                    "content": "Hello Usman AI! Introduce yourself."
                }
            ],
            max_tokens=150
        )

        print("\nSUCCESS! Groq AI is connected.")
        print("\nAI RESPONSE:")
        print(response.choices[0].message.content)

    except Exception as error:
        print("\nCONNECTION FAILED!")
        print("Error:", error)
