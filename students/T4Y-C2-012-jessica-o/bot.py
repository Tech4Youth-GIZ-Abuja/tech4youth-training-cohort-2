import asyncio
import logging
import os
import sqlite3
from datetime import datetime, timedelta, timezone
from dotenv import load_dotenv
from telegram import InlineKeyboardButton, InlineKeyboardMarkup, Update
from telegram.ext import (
    ApplicationBuilder,
    CallbackQueryHandler,
    CommandHandler,
    ContextTypes,
    MessageHandler,
    filters,
)
from ai_extractor import extract_tasks, extract_tasks_from_audio

logging.basicConfig(level=logging.INFO)
load_dotenv()
TOKEN = os.getenv("TELEGRAM_BOT_TOKEN")
DB_PATH = "tasks.db"

MAX_TEXT_LENGTH = 2000
MAX_VOICE_SECONDS = 120


def init_db():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            chat_id INTEGER NOT NULL,
            title TEXT NOT NULL,
            remind_at TEXT,
            sent INTEGER DEFAULT 0
        )
    """)
    conn.commit()
    conn.close()


def save_task(chat_id: int, title: str, remind_at: str = None):
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO tasks (chat_id, title, remind_at) VALUES (?, ?, ?)",
        (chat_id, title, remind_at),
    )
    conn.commit()
    conn.close()


def get_due_tasks():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("""
        SELECT id, chat_id, title
        FROM tasks
        WHERE sent = 0
          AND remind_at IS NOT NULL
          AND remind_at <= datetime('now')
    """)
    rows = cursor.fetchall()
    conn.close()
    return rows


def mark_task_sent(task_id: int, chat_id: int = None):
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    if chat_id is not None:
        cursor.execute(
            "UPDATE tasks SET sent = 1 WHERE id = ? AND chat_id = ?",
            (task_id, chat_id),
        )
    else:
        cursor.execute("UPDATE tasks SET sent = 1 WHERE id = ?", (task_id,))
    conn.commit()
    conn.close()


def snooze_task(task_id: int, chat_id: int, hours: int = 1) -> str:
    new_utc = datetime.now(timezone.utc) + timedelta(hours=hours)
    new_utc_str = new_utc.strftime("%Y-%m-%d %H:%M:%S")

    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute(
        "UPDATE tasks SET remind_at = ?, sent = 0 WHERE id = ? AND chat_id = ?",
        (new_utc_str, task_id, chat_id),
    )
    conn.commit()
    conn.close()

    return new_utc.astimezone().strftime("%b %d at %I:%M %p")


def get_upcoming_tasks(chat_id: int):
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("""
        SELECT title, remind_at
        FROM tasks
        WHERE chat_id = ? AND sent = 0
        ORDER BY remind_at IS NULL, remind_at ASC
    """, (chat_id,))
    rows = cursor.fetchall()
    conn.close()
    return rows


async def save_and_reply(update: Update, tasks: list):
    chat_id = update.effective_chat.id

    if not tasks:
        await update.message.reply_text(
            "I didn't spot any tasks there. Try something like:\n"
            "'Remind me to call Sarah tomorrow at 9am'"
        )
        return

    reply_lines = ["Saved these tasks:"]
    for task in tasks:
        save_task(chat_id, task["title"], task["remind_at_utc"])
        reply_lines.append(f"- {task['title']} ({task['remind_display']})")

    await update.message.reply_text("\n".join(reply_lines))


async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await update.message.reply_text(
        "Hi! Send me a text message OR a voice note like:\n"
        "'Remind me to drink water in 2 minutes'\n\n"
        "Type /tasks to see your upcoming reminders."
    )


async def list_tasks(update: Update, context: ContextTypes.DEFAULT_TYPE):
    chat_id = update.effective_chat.id
    rows = get_upcoming_tasks(chat_id)

    if not rows:
        await update.message.reply_text("You have no upcoming tasks!")
        return

    lines = ["Your upcoming tasks:"]
    for title, remind_at in rows:
        if remind_at:
            dt_utc = datetime.strptime(remind_at, "%Y-%m-%d %H:%M:%S").replace(tzinfo=timezone.utc)
            when_str = dt_utc.astimezone().strftime("%b %d at %I:%M %p")
        else:
            when_str = "No reminder time"
        lines.append(f"- {title} ({when_str})")

    await update.message.reply_text("\n".join(lines))


async def handle_message(update: Update, context: ContextTypes.DEFAULT_TYPE):
    user_text = (update.message.text or "").strip()

    # Guardrail: skip blank or oversized messages
    if not user_text:
        return
    if len(user_text) > MAX_TEXT_LENGTH:
        await update.message.reply_text(
            f"That message is a bit too long! Please keep it under {MAX_TEXT_LENGTH} characters."
        )
        return

    await update.message.reply_text("Thinking...")

    try:
        tasks = extract_tasks(user_text)
    except Exception as e:
        logging.error(f"AI text extraction failed: {e}")
        await update.message.reply_text(
            "Sorry, the AI service is busy right now. Please try again in a moment."
        )
        return

    await save_and_reply(update, tasks)


async def handle_voice(update: Update, context: ContextTypes.DEFAULT_TYPE):
    voice = update.message.voice

    # Guardrail: reject overly long voice notes
    if voice.duration and voice.duration > MAX_VOICE_SECONDS:
        await update.message.reply_text(
            "That voice note is too long! Please keep voice notes under 2 minutes."
        )
        return

    await update.message.reply_text("Listening to your voice note...")

    try:
        tg_file = await context.bot.get_file(voice.file_id)
        audio_bytes = bytes(await tg_file.download_as_bytearray())
        mime_type = voice.mime_type or "audio/ogg"

        tasks = extract_tasks_from_audio(audio_bytes, mime_type)
    except Exception as e:
        logging.error(f"AI voice extraction failed: {e}")
        await update.message.reply_text(
            "Sorry, I couldn't hear that clearly right now. Please try again or type it."
        )
        return

    await save_and_reply(update, tasks)


async def handle_button(update: Update, context: ContextTypes.DEFAULT_TYPE):
    query = update.callback_query
    await query.answer()

    # Guardrail: safely parse button data
    try:
        action, task_id_str = query.data.split(":")
        task_id = int(task_id_str)
    except (ValueError, AttributeError):
        await query.edit_message_text("This button is no longer valid.")
        return

    chat_id = query.message.chat_id

    if action == "done":
        mark_task_sent(task_id, chat_id)
        await query.edit_message_text(f"{query.message.text}\n\n✅ Marked as done!")
    elif action == "snooze":
        new_time = snooze_task(task_id, chat_id, hours=1)
        await query.edit_message_text(f"{query.message.text}\n\n⏰ Snoozed until {new_time}")


async def check_and_send_reminders(bot):
    due_tasks = get_due_tasks()
    for task_id, chat_id, title in due_tasks:
        keyboard = InlineKeyboardMarkup([
            [
                InlineKeyboardButton("✅ Done", callback_data=f"done:{task_id}"),
                InlineKeyboardButton("⏰ Snooze 1h", callback_data=f"snooze:{task_id}"),
            ]
        ])
        try:
            await bot.send_message(
                chat_id=chat_id,
                text=f"⏰ Reminder:\n{title}",
                reply_markup=keyboard,
            )
            mark_task_sent(task_id)
        except Exception as e:
            logging.error(f"Failed to send reminder {task_id}: {e}")


async def reminder_loop(app):
    while True:
        try:
            await check_and_send_reminders(app.bot)
        except Exception as e:
            logging.error(f"Reminder loop error: {e}")
        await asyncio.sleep(30)


async def post_init(app):
    app.bot_data["reminder_task"] = asyncio.create_task(reminder_loop(app))


async def post_shutdown(app):
    task = app.bot_data.get("reminder_task")
    if task:
        task.cancel()


if __name__ == "__main__":
    if not TOKEN:
        raise ValueError("Missing TELEGRAM_BOT_TOKEN in .env file!")

    init_db()
    app = (
        ApplicationBuilder()
        .token(TOKEN)
        .post_init(post_init)
        .post_shutdown(post_shutdown)
        .build()
    )
    app.add_handler(CommandHandler("start", start))
    app.add_handler(CommandHandler("tasks", list_tasks))
    app.add_handler(CallbackQueryHandler(handle_button))
    app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, handle_message))
    app.add_handler(MessageHandler(filters.VOICE, handle_voice))

    print("Bot is running with guardrails... Press Ctrl+C to stop.")
    app.run_polling()