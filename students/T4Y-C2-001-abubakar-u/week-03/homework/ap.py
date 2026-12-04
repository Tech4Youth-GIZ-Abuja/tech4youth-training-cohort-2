
from flask import Flask, render_template, request, jsonify
from groq import Groq
from dotenv import load_dotenv
import os

# Load environment variables
load_dotenv()

# Create Flask application
app = Flask(__name__)

# Connect to Groq AI
api_key = os.getenv("GROQ_API_KEY")
client = Groq(api_key=api_key) if api_key else None


# Home page
@app.route("/")
def home():
    return render_template("index.html")


# Chat endpoint
@app.route("/chat", methods=["POST"])
def chat():

    if client is None:
        return jsonify({
            "reply": "AI connection is not configured yet."
        }), 503

    data = request.get_json(silent=True) or {}
    message = data.get("message", "").strip()
    history = data.get("history", [])

    if not message:
        return jsonify({
            "reply": "Please enter a message."
        }), 400

    # Prepare conversation history
    messages = [
        {
            "role": "system",
            "content": (
                "You are Usman AI, a helpful and friendly assistant. "
                "Remember the previous messages in this conversation. "
                "Your name is Usman AI."
            )
        }
    ]

    # Keep only the last 20 conversation messages
    for item in history[-20:]:
        if (
            isinstance(item, dict)
            and item.get("role") in ["user", "assistant"]
            and isinstance(item.get("content"), str)
        ):
            messages.append({
                "role": item["role"],
                "content": item["content"][:4000]
            })

    # Ensure the current message is included
    if not messages or messages[-1]["role"] != "user" or messages[-1]["content"] != message:
        messages.append({
            "role": "user",
            "content": message
        })

    try:
        response = client.chat.completions.create(
            model="openai/gpt-oss-20b",
            messages=messages,
            temperature=0.7,
            max_tokens=2000,
        )

        reply = response.choices[0].message.content

        return jsonify({"reply": reply})

    except Exception as error:
        print("AI Error:", error)

        return jsonify({
            "reply": "Sorry, something went wrong. Please try again later."
        }), 500


# Run application
if __name__ == "__main__":
    app.run(debug=True)
