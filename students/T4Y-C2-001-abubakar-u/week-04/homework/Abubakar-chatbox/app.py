from flask import Flask, render_template, request, jsonify
from groq import Groq
from tavily import TavilyClient
from dotenv import load_dotenv
from pypdf import PdfReader
from docx import Document
from werkzeug.exceptions import RequestEntityTooLarge
from io import BytesIO
import os
import sqlite3
import json

load_dotenv()

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 25 * 1024 * 1024

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
TAVILY_API_KEY = os.getenv("TAVILY_API_KEY")

groq_client = Groq(api_key=GROQ_API_KEY) if GROQ_API_KEY else None

search_client = (
    TavilyClient(api_key=TAVILY_API_KEY)
    if TAVILY_API_KEY else None
)

DATABASE = "abubakar_memory.db"


# Create memory database
def init_memory():
    with sqlite3.connect(DATABASE) as connection:
        connection.execute("""
            CREATE TABLE IF NOT EXISTS memories (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                fact TEXT UNIQUE NOT NULL
            )
        """)


# Retrieve saved memories
def get_memories():
    with sqlite3.connect(DATABASE) as connection:
        rows = connection.execute(
            "SELECT id, fact FROM memories ORDER BY id DESC LIMIT 40"
        ).fetchall()

    return [
        {"id": row[0], "fact": row[1]}
        for row in rows
    ]


# Automatically extract and save useful memories
def save_memories(message):
    if not groq_client:
        return

    try:
        response = groq_client.chat.completions.create(
            model="openai/gpt-oss-20b",
            messages=[
                {
                    "role": "system",
                    "content": (
                        "Extract useful long-term personal facts from the "
                        "user's latest message. Save stable information such "
                        "as their name, projects, career background, goals, "
                        "and preferences. Do not save ordinary questions, "
                        "temporary information, passwords, API keys, account "
                        "numbers, financial details, or health information. "
                        "Do not invent facts. Return only valid JSON in this "
                        'format: {"memories": ["fact 1", "fact 2"]}. '
                        "If there is nothing useful to remember, return "
                        '{"memories": []}.'
                    )
                },
                {
                    "role": "user",
                    "content": message
                }
            ],
            response_format={"type": "json_object"}
        )

        result = json.loads(response.choices[0].message.content)
        facts = result.get("memories", [])

        with sqlite3.connect(DATABASE) as connection:
            for fact in facts:
                if isinstance(fact, str) and fact.strip():
                    connection.execute(
                        "INSERT OR IGNORE INTO memories (fact) VALUES (?)",
                        (fact.strip()[:500],)
                    )

    except Exception as error:
        print("Memory saving error:", error)


@app.route("/")
def home():
    return render_template("index.html")


# View saved memories
@app.route("/memory", methods=["GET"])
def view_memory():
    return jsonify({"memories": get_memories()})


# Delete one memory
@app.route("/memory/<int:memory_id>", methods=["DELETE"])
def delete_memory(memory_id):
    with sqlite3.connect(DATABASE) as connection:
        cursor = connection.execute(
            "DELETE FROM memories WHERE id = ?",
            (memory_id,)
        )

    if cursor.rowcount == 0:
        return jsonify({"error": "Memory not found."}), 404

    return jsonify({"message": "Memory deleted successfully."})


# Delete all memories
@app.route("/memory", methods=["DELETE"])
def clear_memories():
    with sqlite3.connect(DATABASE) as connection:
        connection.execute("DELETE FROM memories")

    return jsonify({"message": "All memories cleared successfully."})


# Upload and read documents
@app.route("/upload", methods=["POST"])
def upload_file():
    try:
        if "file" not in request.files:
            return jsonify({"error": "No file selected."}), 400

        file = request.files["file"]

        if file.filename == "":
            return jsonify({"error": "Please select a file."}), 400

        filename = file.filename
        extension = filename.rsplit(".", 1)[-1].lower()

        if extension not in ["pdf", "docx", "txt"]:
            return jsonify({
                "error": "Only PDF, Word (.docx), and TXT files are supported."
            }), 400

        file_data = BytesIO(file.read())
        extracted_text = ""

        if extension == "pdf":
            reader = PdfReader(file_data)

            for page in reader.pages:
                extracted_text += page.extract_text() or ""

        elif extension == "docx":
            document = Document(file_data)

            for paragraph in document.paragraphs:
                extracted_text += paragraph.text + "\n"

        elif extension == "txt":
            extracted_text = file_data.read().decode(
                "utf-8", errors="replace"
            )

        if not extracted_text.strip():
            return jsonify({
                "error": "No readable text was found in this file."
            }), 400

        extracted_text = extracted_text[:12000]

        return jsonify({
            "message": "File uploaded and read successfully.",
            "filename": filename,
            "text": extracted_text
        })

    except RequestEntityTooLarge:
        return jsonify({
            "error": "File is too large. Maximum upload size is 25 MB."
        }), 413

    except Exception as error:
        print("File upload error:", repr(error))

        return jsonify({
            "error": "Could not read this file. Please try another file."
        }), 500


# Detect questions requiring internet search
def needs_search(message):
    keywords = [
        "current", "latest", "today", "now", "recent",
        "news", "president", "governor", "minister",
        "price", "weather", "football", "match",
        "score", "election", "2026", "2025"
    ]

    message = message.lower()

    return any(word in message for word in keywords)


# Chat with AI
@app.route("/chat", methods=["POST"])
def chat():
    try:
        data = request.get_json(silent=True) or {}

        message = data.get("message", "").strip()
        history = data.get("history", [])
        document_text = data.get("document_text", "")

        if not message:
            return jsonify({"reply": "Please enter a message."}), 400

        if not groq_client:
            return jsonify({
                "reply": "Groq API key is missing. Check your .env file."
            }), 500

        memories = get_memories()

        memory_context = "\n".join(
            "- " + item["fact"] for item in memories
        )

        search_context = ""

        if needs_search(message) and search_client:
            try:
                search_response = search_client.search(
                    query=message,
                    search_depth="basic",
                    max_results=5
                )

                for result in search_response.get("results", []):
                    search_context += (
                        f"\nTitle: {result.get('title', '')}"
                        f"\nContent: {result.get('content', '')}"
                        f"\nURL: {result.get('url', '')}\n"
                    )

            except Exception as search_error:
                print("Search error:", search_error)

        messages = [
            {
                "role": "system",
                "content": (
                    "You are Abubakar Chatbot, a friendly and helpful AI assistant. "
                    "Answer clearly and naturally. Remember conversation context. "
                    "Use supplied search results for current information. "
                    "When document text is provided, answer questions using it. "
                    "If the answer is not in the document, say so clearly. "
                    "Never invent facts or dates. "

                    "STRICT WORK EXPERIENCE CALCULATION RULES: "
                    "Only calculate an employment duration when both the "
                    "start date and end date provide enough information. "
                    "If exact months are missing, do not assume a job lasted "
                    "one full year or any other fixed duration. "
                    "Do not describe assumed durations as minimum durations. "
                    "Clearly separate confirmed durations from unknown periods. "
                    "If exact dates are missing, say the total cannot be "
                    "calculated accurately. "

                    "LONG-TERM MEMORY: Use the saved user memories below "
                    "to understand the user and provide relevant answers. "
                    "The latest user message overrides older memories. "
                    "Do not claim to remember information that is not saved. "

                    "\n\nSaved user memories:\n"
                    + (memory_context if memory_context else "No memories saved yet.")
                )
            }
        ]

        for item in history[-10:]:
            if item.get("role") in ["user", "assistant"]:
                messages.append({
                    "role": item["role"],
                    "content": item.get("content", "")
                })

        user_content = f"Question: {message}"

        if document_text:
            user_content += (
                "\n\nUploaded document content:\n"
                + document_text[:12000]
            )

        if search_context:
            user_content += (
                "\n\nInternet search results:\n" + search_context
            )

        messages.append({
            "role": "user",
            "content": user_content
        })

        response = groq_client.chat.completions.create(
            model="openai/gpt-oss-20b",
            messages=messages
        )

        answer = response.choices[0].message.content

        if not answer:
            answer = "I couldn't generate a response. Please try again."

        save_memories(message)

        return jsonify({"reply": answer})

    except Exception as error:
        print("Application error:", repr(error))

        return jsonify({
            "reply": "Sorry, an error occurred: " + str(error)
        }), 500


@app.errorhandler(413)
def file_too_large(error):
    return jsonify({
        "error": "File is too large. Maximum upload size is 25 MB."
    }), 413


init_memory()


if __name__ == "__main__":
    app.run(debug=True)